import type { StrandSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

export const dataHandling: StrandSeed = {
  slug: "data-handling-and-probability",
  title: "Data Handling and Probability",
  subStrands: [
    {
      slug: "data-interpretation-grouped-data",
      title: "Data Interpretation (Grouped Data)",
      description:
        "Interpret grouped frequency tables and estimate the mean, median and mode of grouped data.",
      concepts: [
        makeConcept({
          slug: "grouped-data-averages",
          title: "Mean, median and mode of grouped data",
          summary:
            "Use class midpoints and cumulative frequency to estimate averages and identify a modal class.",
          lesson: {
            objectives: [
              "Find class midpoints and estimate a grouped mean",
              "Use cumulative frequency to locate the median class",
              "Identify the modal class and distinguish it from the mode estimate",
            ],
            explanation: [
              "Grouped data places observations into class intervals, so the original individual values are not known. The mean is therefore estimated by assuming each observation in a class is near its midpoint.",
              "Calculate each midpoint, multiply it by its frequency, add these products, and divide by the total frequency. The result is an estimated mean, not necessarily the exact mean of the raw observations.",
              "For the median, find the cumulative frequencies and locate the class containing the middle observation (at position $N/2$ for an even total). The modal class is the interval with the greatest frequency. At this level, report the class unless a grouped-data estimate is specifically required.",
            ],
            keyFacts: [
              {
                title: "Grouped mean",
                statement:
                  "$\\bar{x}\\approx\\frac{\\sum fm}{\\sum f}$, where $m$ is class midpoint.",
              },
              {
                title: "Class midpoint",
                statement:
                  "$m=\\frac{\\text{lower class limit}+\\text{upper class limit}}{2}$",
              },
              {
                title: "Median class",
                statement:
                  "Use cumulative frequency to locate the middle observation.",
              },
            ],
            workedExample: {
              problem:
                "Estimate the mean for intervals 0–10, 10–20, 20–30 with frequencies 2, 3, 1.",
              steps: [
                "Midpoints are 5, 15, 25.",
                "$\\sum fm=2(5)+3(15)+1(25)=10+45+25=80$.",
                "$\\sum f=6$, so estimated mean $=80/6\\approx13.3$.",
              ],
              answer: "About 13.3",
            },
            commonMistakes: [
              "Using class limits in place of midpoints",
              "Dividing by the number of classes instead of total frequency",
              "Calling the midpoint of the modal class the exact mode",
            ],
            realLifeLink:
              "Grouped summaries are used to report test marks, household budgets, rainfall amounts and population data without listing every observation.",
          },
          principles: [
            {
              kind: "formula",
              title: "Estimated grouped mean",
              statement:
                "$\\bar{x}\\approx\\frac{\\sum fm}{\\sum f}$, with midpoint $m$.",
            },
            {
              kind: "definition",
              title: "Modal class",
              statement:
                "The modal class is the class interval with the greatest frequency.",
            },
            {
              kind: "principle",
              title: "Cumulative frequency",
              statement:
                "Cumulative frequency is the running total of frequencies used to locate positions in ordered data.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-data-1",
              difficulty: "foundation",
              prompt: "Find the midpoint of the class interval 20–30.",
              answer: {
                type: "mcq",
                options: ["5", "10", "25", "30"],
                correctIndex: 2,
              },
              finalAnswer: "25",
              workings: [
                {
                  working: "Midpoint $=(20+30)/2=25$",
                  reasoning:
                    "The midpoint is the average of the lower and upper class limits.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-data-2",
              difficulty: "standard",
              prompt:
                "Find the estimated mean for class midpoints 5, 15, 25 with frequencies 2, 3, 1 respectively.",
              answer: {
                type: "numeric",
                value: 13.3333333333,
                tolerance: 0.05,
              },
              finalAnswer: "$13.3$ (to 1 decimal place)",
              workings: [
                {
                  working: "$\\sum fm=2(5)+3(15)+1(25)=80$",
                  reasoning:
                    "Multiply each class midpoint by its frequency and add.",
                  marks: "M1",
                },
                {
                  working: "$\\sum f=2+3+1=6$",
                  reasoning:
                    "The denominator is the total number of observations.",
                  marks: "M1",
                },
                {
                  working: "$\\bar{x}\\approx80/6\\approx13.3$",
                  reasoning:
                    "Divide the weighted total by total frequency and round to 1 decimal place.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-data-3",
              difficulty: "standard",
              prompt:
                "A grouped table has class frequencies 4, 7, 12 and 5 for the intervals 0–10, 10–20, 20–30 and 30–40 respectively. State the modal class.",
              answer: {
                type: "text",
                accepted: ["20–30", "20-30", "20 to 30"],
              },
              finalAnswer: "20–30",
              workings: [
                {
                  working: "The greatest frequency is 12.",
                  reasoning:
                    "The modal class is the class interval with the largest frequency.",
                  marks: "M1",
                },
                {
                  working: "The interval with frequency 12 is 20–30.",
                  reasoning:
                    "Match the largest frequency to its class interval.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-data-4",
              difficulty: "advanced",
              prompt:
                "Grouped scores are 0–10: 3 learners, 10–20: 5 learners, 20–30: 8 learners, 30–40: 4 learners. Estimate the median using linear interpolation.",
              answer: { type: "numeric", value: 22.5, tolerance: 0.05 },
              finalAnswer: "$22.5$",
              workings: [
                {
                  working:
                    "$N=20$; the median class is 20–30 because cumulative frequencies are 3, 8, 16, 20.",
                  reasoning:
                    "The 10th observation lies in the class whose cumulative frequency first reaches or passes 10.",
                  marks: "M1",
                },
                {
                  working: "$\\text{Median}=20+\\frac{10-8}{8}\\times10$",
                  reasoning:
                    "Interpolate within the median class using lower boundary, previous cumulative frequency, class frequency and class width.",
                  marks: "M1",
                },
                {
                  working: "$\\text{Median}=20+2.5=22.5$",
                  reasoning:
                    "Evaluate the interpolation to estimate the median score.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "probability",
      title: "Probability",
      description:
        "Calculate probabilities of simple events, use complementary events and compare experimental and theoretical probability.",
      concepts: [
        makeConcept({
          slug: "simple-and-complementary-probability",
          title: "Simple and complementary probability",
          summary:
            "Express the likelihood of an event as a fraction, decimal or percentage and use the complement rule.",
          lesson: {
            objectives: [
              "Calculate probability from equally likely outcomes",
              "Use the complement of an event to find a probability",
              "Interpret probability values from 0 to 1",
            ],
            explanation: [
              "Probability measures how likely an event is. For equally likely outcomes, probability equals the number of favourable outcomes divided by the total number of possible outcomes.",
              "A probability is between 0 and 1 inclusive. An impossible event has probability 0 and a certain event has probability 1. The answer may be written as a fraction, decimal or percentage.",
              "The complement of an event is the event not occurring. Since an event and its complement cover all outcomes, $P(A')=1-P(A)$. This is useful when counting outcomes that are difficult to list directly.",
            ],
            keyFacts: [
              {
                title: "Equally likely outcomes",
                statement:
                  "$P(A)=\\frac{\\text{favourable outcomes}}{\\text{total possible outcomes}}$",
              },
              { title: "Complement", statement: "$P(A')=1-P(A)$" },
              { title: "Probability range", statement: "$0\\leq P(A)\\leq1$" },
            ],
            workedExample: {
              problem:
                "A fair six-sided die is rolled. Find the probability of not rolling a 6.",
              steps: ["$P(6)=1/6$.", "$P(\\text{not }6)=1-1/6=5/6$."],
              answer: "$\\frac56$",
            },
            commonMistakes: [
              "Using favourable outcomes as the denominator",
              "Giving a probability greater than 1",
              "Forgetting that the complement is 1 minus the event probability",
            ],
            realLifeLink:
              "Probability supports fair games, weather interpretation and reasoned decisions when outcomes are uncertain.",
          },
          principles: [
            {
              kind: "definition",
              title: "Probability",
              statement:
                "For equally likely outcomes, probability is favourable outcomes divided by total outcomes.",
            },
            {
              kind: "property",
              title: "Complement",
              statement: "$P(A)+P(A')=1$.",
            },
            {
              kind: "convention",
              title: "Range",
              statement: "Every probability lies from 0 to 1 inclusive.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-prob-1",
              difficulty: "foundation",
              prompt:
                "A fair coin is tossed once. What is the probability of getting a head?",
              answer: {
                type: "mcq",
                options: ["$0$", "$\\frac14$", "$\\frac12$", "$1$"],
                correctIndex: 2,
              },
              finalAnswer: "$\\frac12$",
              workings: [
                {
                  working: "$P(\\text{head})=1/2$",
                  reasoning:
                    "There is one favourable outcome among two equally likely outcomes.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-prob-2",
              difficulty: "standard",
              prompt:
                "A bag contains 3 red, 5 blue and 2 green counters. One counter is selected at random. Find the probability that it is blue.",
              answer: { type: "numeric", value: 0.5 },
              finalAnswer: "$\\frac{5}{10}=\\frac12$",
              workings: [
                {
                  working: "Total counters $=3+5+2=10$",
                  reasoning: "Count all possible equally likely selections.",
                  marks: "M1",
                },
                {
                  working: "$P(\\text{blue})=5/10=1/2$",
                  reasoning:
                    "There are five favourable blue counters out of ten counters.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-prob-3",
              difficulty: "standard",
              prompt:
                "A fair six-sided die is rolled. Find the probability of getting a number greater than 4.",
              answer: { type: "numeric", value: 1 / 3, tolerance: 0.001 },
              finalAnswer: "$\\frac{2}{6}=\\frac13$",
              workings: [
                {
                  working: "Favourable outcomes are 5 and 6: two outcomes.",
                  reasoning: "List the die results greater than 4.",
                  marks: "M1",
                },
                {
                  working: "$P=2/6=1/3$",
                  reasoning:
                    "Divide favourable outcomes by the six equally likely outcomes.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-prob-4",
              difficulty: "advanced",
              prompt:
                "The probability that a seed germinates is 0.82. Find the probability that it does not germinate, and state this as a percentage.",
              answer: { type: "numeric", value: 18, unit: "%" },
              finalAnswer: "$0.18=18\\%$",
              workings: [
                {
                  working: "$P(\\text{not germinating})=1-0.82$",
                  reasoning:
                    "Germinating and not germinating are complementary outcomes.",
                  marks: "M1",
                },
                {
                  working: "$=0.18$",
                  reasoning: "Subtract the stated event probability from 1.",
                  marks: "A1",
                },
                {
                  working: "$0.18\\times100\\%=18\\%$",
                  reasoning: "Convert the decimal probability to a percentage.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
