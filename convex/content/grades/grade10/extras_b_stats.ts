import type { GradeExtras } from "../../types.ts";
import { q } from "./extras_b_geometry.ts";

export const statsExtras: GradeExtras = {
  "statistics-and-probability": {
    concepts: {
      "statistics-i": [
        {
          slug: "quartiles-and-cumulative-frequency",
          title: "Quartiles and cumulative frequency",
          summary:
            "Find quartiles, the median and the interquartile range from ordered data and cumulative frequency.",
          lesson: {
            objectives: [
              "Find the lower quartile, median and upper quartile of a data set",
              "Calculate the interquartile range",
              "Build a cumulative frequency table and locate the median class",
            ],
            explanation: [
              "Quartiles divide ordered data into four equal parts. The median is $Q_2$, the lower quartile $Q_1$ is the median of the lower half and the upper quartile $Q_3$ is the median of the upper half. The interquartile range is $Q_3-Q_1$, a measure of spread that ignores extreme values.",
              "A cumulative frequency is a running total of the frequencies. The last cumulative frequency equals the total number of observations $n$. The median is at position $\\frac{n+1}{2}$, the lower quartile near $\\frac{n}{4}$ and the upper quartile near $\\frac{3n}{4}$.",
              "For grouped data, locate the class whose cumulative frequency first reaches the required position. That class contains the quartile.",
            ],
            keyFacts: [
              { title: "IQR", statement: "Interquartile range $=Q_3-Q_1$." },
              {
                title: "Cumulative frequency",
                statement: "A running total ending at $n$.",
              },
              {
                title: "Quartile positions",
                statement:
                  "Roughly $\\frac n4$, $\\frac n2$, $\\frac{3n}{4}$ in the ordered data.",
              },
            ],
            workedExample: {
              problem: "Find the median and IQR of 2, 4, 5, 7, 8, 9, 12, 14.",
              steps: [
                "Median $=\\frac{7+8}{2}=7.5$",
                "Lower half 2, 4, 5, 7 gives $Q_1=\\frac{4+5}{2}=4.5$",
                "Upper half 8, 9, 12, 14 gives $Q_3=\\frac{9+12}{2}=10.5$",
                "IQR $=10.5-4.5=6$",
              ],
              answer: "Median 7.5; IQR 6",
            },
            commonMistakes: [
              "Not ordering the data first",
              "Including the median in both halves incorrectly",
              "Reading a frequency instead of a cumulative frequency",
            ],
            realLifeLink:
              "Schools compare the middle 50% of KCSE marks across classes using the interquartile range.",
          },
          questions: [
            q(
              "g10xb-qcf-1",
              "foundation",
              1,
              "What does the interquartile range measure?",
              {
                type: "mcq",
                options: [
                  "The mean of the data",
                  "The spread of the middle half of the data",
                  "The most common value",
                  "The largest minus the smallest value",
                ],
                correctIndex: 1,
              },
              [
                [
                  "definition",
                  "IQR",
                  "$Q_3-Q_1$ measures the spread of the middle 50% of the data.",
                ],
              ],
              [["IQR $=Q_3-Q_1$.", "It covers the middle half.", "B1"]],
              "Spread of the middle half of the data",
              ["The last option is the range."],
            ),
            q(
              "g10xb-qcf-2",
              "standard",
              2,
              "Find the interquartile range of 3, 5, 6, 8, 10, 11, 13, 15.",
              { type: "numeric", value: 6.5 },
              [
                [
                  "definition",
                  "Quartiles",
                  "$Q_1$ and $Q_3$ are medians of the lower and upper halves.",
                ],
              ],
              [
                [
                  "$Q_1=\\frac{5+6}{2}=5.5$ and $Q_3=\\frac{11+13}{2}=12$.",
                  "Medians of each half of eight ordered values.",
                  "M1",
                ],
                ["IQR $=12-5.5=6.5$.", "Subtract.", "A1"],
              ],
              "$6.5$",
              ["Each half of the eight ordered values has four numbers."],
            ),
            q(
              "g10xb-qcf-3",
              "standard",
              2,
              "The frequencies of marks in classes 0-10, 10-20, 20-30, 30-40 are 4, 9, 15, 12. Find the cumulative frequency at the end of the class 20-30.",
              { type: "numeric", value: 28 },
              [
                [
                  "definition",
                  "Cumulative frequency",
                  "A running total of frequencies.",
                ],
              ],
              [
                ["$4+9+15$.", "Add frequencies up to the class.", "M1"],
                ["$=28$.", "Evaluate.", "A1"],
              ],
              "$28$",
              ["Do not include 30-40."],
            ),
            q(
              "g10xb-qcf-4",
              "advanced",
              3,
              "A set of 40 marks has cumulative frequencies 6, 15, 29, 40 at the end of classes 0-20, 20-40, 40-60, 60-80. In which class does the median lie, and what is the cumulative frequency before that class?",
              {
                type: "text",
                accepted: [
                  "40-60; 15",
                  "40-60, 15",
                  "40 - 60; 15",
                  "40-60 class; 15",
                ],
              },
              [
                [
                  "principle",
                  "Median position",
                  "The median is at about $\\frac n2$ in the ordered data.",
                ],
              ],
              [
                ["$\\frac{40}{2}=20$.", "Median position.", "M1"],
                [
                  "Cumulative frequency reaches 20 only within 40-60 (15 < 20 ≤ 29).",
                  "Find the first class where the total passes 20.",
                  "M1",
                ],
                [
                  "Median class 40-60; preceding cumulative frequency 15.",
                  "State both parts.",
                  "A1",
                ],
              ],
              "Class 40-60; 15",
              ["Both items required."],
            ),
          ],
        },
      ],
      "probability-1": [
        {
          slug: "mutually-exclusive-and-independent-events",
          title: "Mutually exclusive and independent events",
          summary:
            "Use the addition rule for mutually exclusive events and the multiplication rule for independent events.",
          lesson: {
            objectives: [
              "Distinguish mutually exclusive from independent events",
              "Apply $P(A\\text{ or }B)=P(A)+P(B)$ for exclusive events",
              "Apply $P(A\\text{ and }B)=P(A)\\times P(B)$ for independent events",
            ],
            explanation: [
              "Events are mutually exclusive if they cannot happen at the same time, for example rolling a 2 and rolling a 5 on one die. For such events $P(A\\text{ or }B)=P(A)+P(B)$.",
              "Events are independent if one does not affect the probability of the other, such as two separate coin tosses. Then $P(A\\text{ and }B)=P(A)\\times P(B)$. Do not confuse the two: mutually exclusive events with non-zero probabilities are never independent, because if one occurs the other cannot.",
              "Look for the words 'or' (add, exclusive events) and 'and' (multiply, independent events).",
            ],
            keyFacts: [
              {
                title: "Exclusive",
                statement: "$P(A\\text{ or }B)=P(A)+P(B)$.",
              },
              {
                title: "Independent",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$.",
              },
              {
                title: "Range",
                statement: "Probabilities lie between 0 and 1.",
              },
            ],
            workedExample: {
              problem:
                "A fair die is rolled. Find the probability of a 2 or a 5.",
              steps: [
                "Events are mutually exclusive",
                "$\\frac16+\\frac16=\\frac13$",
              ],
              answer: "$\\frac13$",
            },
            commonMistakes: [
              "Adding probabilities of independent 'and' events",
              "Treating exclusive events as independent",
              "Getting a probability above 1",
            ],
            realLifeLink:
              "Insurers and weather forecasters combine probabilities of separate, independent events such as two days of rain.",
          },
          questions: [
            q(
              "g10xb-mei-1",
              "foundation",
              1,
              "Which pair of events is mutually exclusive when one die is rolled?",
              {
                type: "mcq",
                options: [
                  "An even number and a prime number",
                  "A number above 3 and an even number",
                  "A 1 and a 6",
                  "An odd number and a number below 4",
                ],
                correctIndex: 2,
              },
              [
                [
                  "definition",
                  "Mutually exclusive",
                  "Events that cannot occur together.",
                ],
              ],
              [
                [
                  "A single roll cannot be both 1 and 6.",
                  "No common outcome.",
                  "B1",
                ],
              ],
              "A 1 and a 6",
              ["Even and prime share 2."],
            ),
            q(
              "g10xb-mei-2",
              "standard",
              2,
              "A fair coin is tossed and a fair die is rolled. Find the probability of a head and a six.",
              {
                type: "text",
                accepted: ["1/12", "\\frac{1}{12}", "0.0833", "0.083"],
              },
              [
                [
                  "law",
                  "Multiplication rule",
                  "For independent events $P(A\\text{ and }B)=P(A)P(B)$.",
                ],
              ],
              [
                [
                  "$\\frac12\\times\\frac16$.",
                  "Coin and die are independent.",
                  "M1",
                ],
                ["$=\\frac{1}{12}$.", "Multiply.", "A1"],
              ],
              "$\\frac1{12}$",
              ["Multiply, not add."],
            ),
            q(
              "g10xb-mei-3",
              "standard",
              2,
              "A bag has 5 red, 3 blue and 2 green beads. One bead is drawn. Find the probability that it is red or green.",
              { type: "numeric", value: 0.7, tolerance: 0.001 },
              [
                [
                  "law",
                  "Addition rule",
                  "For mutually exclusive events $P(A\\text{ or }B)=P(A)+P(B)$.",
                ],
              ],
              [
                [
                  "$\\frac{5}{10}+\\frac{2}{10}$.",
                  "A bead cannot be both colours.",
                  "M1",
                ],
                ["$=\\frac{7}{10}=0.7$.", "Add.", "A1"],
              ],
              "$0.7$",
              ["Equivalent to $1-\\frac3{10}$."],
            ),
            q(
              "g10xb-mei-4",
              "advanced",
              3,
              "Events A and B are independent with $P(A)=0.4$ and $P(B)=0.5$. Find the probability that A or B (or both) occurs.",
              { type: "numeric", value: 0.7, tolerance: 0.001 },
              [
                [
                  "law",
                  "Multiplication rule",
                  "Independent: $P(A\\cap B)=P(A)P(B)$.",
                ],
                [
                  "law",
                  "General addition",
                  "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
                ],
              ],
              [
                ["$P(A\\cap B)=0.4\\times0.5=0.2$.", "Independence.", "M1"],
                [
                  "$P(A\\cup B)=0.4+0.5-0.2$.",
                  "Subtract the overlap, as the events are not exclusive.",
                  "M1",
                ],
                ["$=0.7$.", "Evaluate.", "A1"],
              ],
              "$0.7$",
              ["Adding alone gives 0.9, a common error."],
            ),
          ],
        },
        {
          slug: "tree-diagrams",
          title: "Tree diagrams",
          summary:
            "Use tree diagrams, described in words, to find probabilities of combined events with and without replacement.",
          lesson: {
            objectives: [
              "Describe the branches of a tree diagram with probabilities",
              "Multiply along branches and add between branches",
              "Handle selection without replacement",
            ],
            explanation: [
              "A tree diagram lists the outcomes of a first event as branches, with each branch followed by the branches of the second event. The probabilities on branches from one point add up to 1.",
              "To find the probability of a path, multiply the probabilities along its branches. To find the probability of an outcome that can happen along several paths, add the path probabilities.",
              "If items are drawn without replacement, the second-stage probabilities change because the numbers left have changed. With replacement, the second stage is the same as the first.",
            ],
            keyFacts: [
              { title: "Along branches", statement: "Multiply." },
              { title: "Between paths", statement: "Add." },
              {
                title: "Without replacement",
                statement:
                  "Reduce the total (and the chosen colour) for the next draw.",
              },
            ],
            workedExample: {
              problem:
                "A bag has 3 red and 2 blue balls. Two are drawn without replacement. Find P(both red).",
              steps: [
                "First red: $\\frac35$",
                "Second red: $\\frac24$",
                "$\\frac35\\times\\frac24=\\frac{6}{20}=\\frac{3}{10}$",
              ],
              answer: "$\\frac3{10}$",
            },
            commonMistakes: [
              "Not changing the denominator after a draw without replacement",
              "Adding along branches",
              "Forgetting a path that gives the required result",
            ],
            realLifeLink:
              "Quality inspectors sampling items from a batch use trees to find the chance of finding defective items.",
          },
          questions: [
            q(
              "g10xb-td-1",
              "foundation",
              1,
              "On a tree diagram, how do you find the probability of one complete path?",
              {
                type: "mcq",
                options: [
                  "Add the branch probabilities",
                  "Multiply the branch probabilities",
                  "Subtract them",
                  "Take the largest branch",
                ],
                correctIndex: 1,
              },
              [
                [
                  "principle",
                  "Path rule",
                  "Multiply probabilities along the branches of a path.",
                ],
              ],
              [["Multiply along the path.", "Both events must occur.", "B1"]],
              "Multiply the branch probabilities",
              ["Adding is for separate paths."],
            ),
            q(
              "g10xb-td-2",
              "standard",
              2,
              "The probability that it rains on Monday is 0.3 and, independently, on Tuesday is 0.4. Find the probability that it rains on both days.",
              { type: "numeric", value: 0.12, tolerance: 0.001 },
              [
                [
                  "law",
                  "Multiplication rule",
                  "Independent events: multiply along the path.",
                ],
              ],
              [
                ["$0.3\\times0.4$.", "Path 'rain, rain'.", "M1"],
                ["$=0.12$.", "Evaluate.", "A1"],
              ],
              "$0.12$",
              ["Independent events."],
            ),
            q(
              "g10xb-td-3",
              "standard",
              2,
              "A bag has 4 red and 6 blue balls. Two are drawn without replacement. Find the probability that both are blue.",
              {
                type: "text",
                accepted: [
                  "1/3",
                  "\\frac{1}{3}",
                  "0.333",
                  "0.33",
                  "6/18",
                  "30/90",
                ],
              },
              [
                [
                  "principle",
                  "Without replacement",
                  "The total and the number of the chosen colour fall after each draw.",
                ],
              ],
              [
                [
                  "$\\frac{6}{10}\\times\\frac{5}{9}$.",
                  "After one blue, 5 blue remain out of 9.",
                  "M1",
                ],
                ["$=\\frac{30}{90}=\\frac13$.", "Simplify.", "A1"],
              ],
              "$\\frac13$",
              ["Do not keep denominator 10."],
            ),
            q(
              "g10xb-td-4",
              "advanced",
              3,
              "A bag has 4 red and 6 blue balls. Two are drawn without replacement. Find the probability that the balls are of different colours.",
              {
                type: "text",
                accepted: ["8/15", "\\frac{8}{15}", "0.533", "0.53", "24/45"],
              },
              [
                [
                  "principle",
                  "Path rules",
                  "Multiply along paths, then add the paths giving the outcome.",
                ],
              ],
              [
                [
                  "RB: $\\frac4{10}\\times\\frac69=\\frac{24}{90}$; BR: $\\frac6{10}\\times\\frac49=\\frac{24}{90}$.",
                  "Two paths give different colours.",
                  "M1",
                ],
                ["Add: $\\frac{48}{90}$.", "Add between paths.", "M1"],
                ["$=\\frac{8}{15}$.", "Simplify.", "A1"],
              ],
              "$\\frac8{15}$",
              ["Missing the second path gives $\\frac4{15}$."],
            ),
          ],
        },
      ],
    },
  },
};
