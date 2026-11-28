import type { StrandSeed } from "../../types.ts";

export const statisticsAndProbability: StrandSeed = {
  slug: "statistics-and-probability",
  title: "Statistics and Probability",
  subStrands: [
    {
      slug: "statistics-i",
      title: "Statistics I",
      description:
        "Represent and interpret data, organise continuous observations into classes, and estimate statistics from grouped data.",
      concepts: [
        {
          slug: "representation-and-grouped-data",
          title: "Data representation and grouped data",
          summary:
            "Select appropriate data displays, interpret their scales, and estimate the mean from grouped observations using class midpoints.",
          lesson: {
            objectives: [
              "Choose a suitable representation for categorical, discrete or continuous data",
              "Read frequencies, scales and pie-chart angles",
              "Find class midpoints and estimate a grouped mean",
            ],
            explanation: [
              "A statistical display should match the type of data and the question. Bar charts compare categories or discrete values and have gaps; histograms display continuous grouped data with adjoining bars. Pie charts compare categories as sectors of one whole.",
              "A pie-chart sector angle is the category frequency divided by the total frequency, multiplied by 360°. When class widths in a histogram are unequal, use frequency density (frequency divided by class width) for bar height so each bar's area represents its frequency.",
              "Grouped tables do not show each individual observation. Estimate the mean by representing every value in a class by its midpoint $x$, then calculate $\\frac{\\sum fx}{\\sum f}$. The result is an estimate, not an exact mean, because individual values within each interval are unknown.",
            ],
            keyFacts: [
              {
                title: "Pie chart angle",
                statement:
                  "$\\text{angle}=\\frac{f}{N}\\times360°$, where $f$ is category frequency and $N$ is total frequency.",
              },
              {
                title: "Frequency density",
                statement:
                  "$\\text{frequency density}=\\frac{\\text{frequency}}{\\text{class width}}$ for unequal-width histogram classes.",
              },
              {
                title: "Estimated mean",
                statement:
                  "$\\bar{x}\\approx\\frac{\\sum fx}{\\sum f}$, where $x$ is a class midpoint.",
              },
            ],
            workedExample: {
              problem:
                "Journey times are grouped as 0–10 min (frequency 2) and 10–20 min (frequency 4). Estimate the mean journey time.",
              steps: [
                "Class midpoints are 5 and 15 min",
                "$\\sum fx=2(5)+4(15)=70$ and $\\sum f=6$",
                "Estimated mean $=70\\div6\\approx11.67$ min",
              ],
              answer: "Estimated mean $\\approx11.67$ min",
            },
            commonMistakes: [
              "Using a bar chart rather than a histogram for continuous grouped data",
              "Using frequency instead of frequency density when histogram class widths differ",
              "Using class limits rather than midpoints to estimate a grouped mean",
              "Calling a grouped-data mean exact",
            ],
            realLifeLink:
              "Schools can display learner transport surveys in charts and estimate typical journey times from grouped records without listing every observation.",
          },
          questions: [
            {
              key: "g10-stat-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Which display is most suitable for comparing the number of learners choosing each of four different school clubs?",
              answer: {
                type: "mcq",
                options: [
                  "Bar chart",
                  "Histogram",
                  "Cumulative frequency curve",
                  "Line of best fit",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Choosing a display",
                    statement:
                      "A bar chart compares frequencies in distinct categories.",
                  },
                ],
                steps: [
                  {
                    working: "Choose a bar chart.",
                    reasoning:
                      "Club membership choices are discrete categories whose frequencies are compared.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Bar chart",
              },
            },
            {
              key: "g10-stat-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "In a class of 36 learners, 9 use a matatu to get to school. Find the angle of the matatu sector in a pie chart.",
              answer: { type: "numeric", value: 90, unit: "°" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Pie chart angle",
                    statement: "$\\text{angle}=\\frac{f}{N}\\times360°$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{9}{36}=\\frac14$.",
                    reasoning:
                      "The matatu users form one quarter of the class.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac14\\times360°=90°$.",
                    reasoning:
                      "The sector must occupy the same fraction of 360° as its frequency is of the total.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$90°$",
              },
            },
            {
              key: "g10-stat-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Grouped values have classes 0–10 with frequency 3 and 10–20 with frequency 5. Find $\\sum fx$ using class midpoints.",
              answer: { type: "numeric", value: 90 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Grouped product total",
                    statement:
                      "$\\sum fx$ is the sum of each class frequency multiplied by its midpoint.",
                  },
                ],
                steps: [
                  {
                    working: "Midpoints are 5 and 15.",
                    reasoning:
                      "Use the centre of each class as its representative value.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sum fx=3(5)+5(15)=15+75=90$.",
                    reasoning:
                      "Multiply each midpoint by its frequency, then add the products.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$90$",
              },
            },
            {
              key: "g10-stat-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Journey times for 16 learners are grouped as 0–10 min (frequency 4), 10–20 min (frequency 7), and 20–30 min (frequency 5). Estimate the mean journey time to 1 decimal place.",
              answer: {
                type: "numeric",
                value: 15.6,
                tolerance: 0.05,
                unit: "min",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Estimated grouped mean",
                    statement:
                      "$\\bar{x}\\approx\\frac{\\sum fx}{\\sum f}$ using class midpoints.",
                  },
                  {
                    kind: "definition",
                    title: "Class midpoint",
                    statement:
                      "The midpoint is the average of the class boundaries.",
                  },
                ],
                steps: [
                  {
                    working: "Midpoints are 5, 15 and 25 min.",
                    reasoning:
                      "Each observation in a class is represented by that class's midpoint for an estimate.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sum fx=4(5)+7(15)+5(25)=250$; $\\sum f=16$.",
                    reasoning:
                      "Find the weighted total and the total number of observations.",
                    marks: "M1",
                  },
                  {
                    working: "$250\\div16=15.625\\approx15.6$ min.",
                    reasoning:
                      "Divide by total frequency and round the estimated mean to one decimal place.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Estimated mean $15.6\\text{ min}$",
              },
            },
          ],
        },
        {
          slug: "measures-of-central-tendency",
          title: "Measures of central tendency",
          summary:
            "Calculate and interpret the mean, median and mode, and select a representative measure for a data set.",
          lesson: {
            objectives: [
              "Calculate the mean, median and mode of ungrouped data",
              "Find the median when the number of observations is odd or even",
              "Explain how an extreme value affects the mean and median",
            ],
            explanation: [
              "The arithmetic mean is the total of the observations divided by their number. It uses every value, but a very high or low observation can pull the mean away from where most data lie.",
              "The median is the middle observation after arranging the data in order. With an even number of observations, average the two middle values. The mode is the value or category that occurs most often; a data set can have more than one mode or no mode.",
              "Choose the measure that best describes the data and purpose. The median is often more representative when an extreme observation is present; the mean is useful when each value should contribute to an overall average. Include units when appropriate.",
            ],
            keyFacts: [
              { title: "Mean", statement: "$\\bar{x}=\\frac{\\sum x}{n}$." },
              {
                title: "Median",
                statement:
                  "Order the observations; for even $n$, average the observations in positions $\\frac n2$ and $\\frac n2+1$.",
              },
              {
                title: "Mode",
                statement:
                  "The mode is the observation or category with the greatest frequency.",
              },
            ],
            workedExample: {
              problem: "Find the mean, median and mode of 2, 4, 4, 6, 9.",
              steps: [
                "Mean $=(2+4+4+6+9)\\div5=5$",
                "The ordered middle observation is 4, so median $=4$",
                "The most frequent value is 4, so mode $=4$",
              ],
              answer: "Mean $=5$, median $=4$, mode $=4$",
            },
            commonMistakes: [
              "Finding the median before arranging data in order",
              "Using one middle value rather than averaging the middle pair for even $n$",
              "Assuming mean, median and mode always have the same value",
            ],
            realLifeLink:
              "A school may compare test results or daily water collection using a measure that represents the data fairly, especially when one observation is unusually large.",
          },
          questions: [
            {
              key: "g10-cent-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Find the mean of 4, 6 and 8.",
              answer: {
                type: "mcq",
                options: ["6", "5", "18", "7"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Arithmetic mean",
                    statement: "$\\bar{x}=\\frac{\\sum x}{n}$.",
                  },
                ],
                steps: [
                  {
                    working: "$(4+6+8)\\div3=18\\div3=6$.",
                    reasoning: "Add the values and divide by their number.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$6$",
              },
            },
            {
              key: "g10-cent-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Find the median of 3, 11, 5, 7, 9, 4.",
              answer: { type: "numeric", value: 6 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Median",
                    statement:
                      "For an even number of observations, the median is the mean of the two central values after ordering.",
                  },
                ],
                steps: [
                  {
                    working: "Order: 3, 4, 5, 7, 9, 11.",
                    reasoning:
                      "The data must be ordered before the central positions are selected.",
                    marks: "M1",
                  },
                  {
                    working: "Median $=(5+7)\\div2=6$.",
                    reasoning:
                      "There are six observations, so average the third and fourth values.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6$",
              },
            },
            {
              key: "g10-cent-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The numbers of books read by five learners in a month are 1, 2, 2, 3 and 12. Find the mean number of books.",
              answer: { type: "numeric", value: 4, unit: "books" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Arithmetic mean",
                    statement: "$\\bar{x}=\\frac{\\sum x}{n}$.",
                  },
                ],
                steps: [
                  {
                    working: "$1+2+2+3+12=20$.",
                    reasoning: "The mean uses the sum of every observation.",
                    marks: "M1",
                  },
                  {
                    working: "$20\\div5=4$ books.",
                    reasoning: "Divide the total by the number of learners.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "4 books",
              },
            },
            {
              key: "g10-cent-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Daily water collection amounts for five households are 12, 13, 13, 14 and 48 litres. State the median and explain why it is more representative of a typical household than the mean.",
              answer: {
                type: "text",
                accepted: [
                  "13 litres; 48 is an extreme value that raises the mean",
                  "13; the outlier 48 raises the mean",
                  "13 litres because the high extreme value affects the mean",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Median",
                    statement:
                      "The median is the central observation after the values are ordered.",
                  },
                  {
                    kind: "property",
                    title: "Effect of extreme values",
                    statement:
                      "The mean is affected by every observation's magnitude; the median is resistant to extreme observations.",
                  },
                ],
                steps: [
                  {
                    working: "The values are ordered; the middle value is 13.",
                    reasoning:
                      "There are five observations, so the third is the median.",
                    marks: "M1",
                  },
                  {
                    working: "Mean $=(12+13+13+14+48)\\div5=20$ litres.",
                    reasoning:
                      "The very high observation raises the mean above most households' values.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Median $=13$ litres is the more representative typical value.",
                    reasoning: "The median is not pulled upwards by 48 litres.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "Median $=13$ litres; it is less affected by the extreme value 48 than the mean.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "probability-1",
      title: "Probability 1",
      description:
        "Describe likelihood, calculate probabilities for equally likely outcomes, and use complementary events and simple sample spaces.",
      concepts: [
        {
          slug: "simple-probability-and-complements",
          title: "Simple probability and complementary events",
          summary:
            "Represent chance numerically and calculate simple probabilities using equally likely outcomes and complements.",
          lesson: {
            objectives: [
              "Express probability as a fraction, decimal or percentage between 0 and 1",
              "Calculate theoretical probability for equally likely outcomes",
              "Use the complement rule to find the probability that an event does not occur",
            ],
            explanation: [
              "Probability measures how likely an event is. An impossible event has probability 0 and a certain event has probability 1. For equally likely outcomes, probability is the number of favourable outcomes divided by the total number of possible outcomes.",
              "A sample space lists all possible outcomes of an experiment. Identify the outcomes that satisfy the event, then form the ratio. A probability may be written as a simplified fraction, decimal or percentage, but it must lie between 0 and 1 inclusive.",
              "An event and its complement cover all outcomes and cannot happen simultaneously. Therefore $P(A')=1-P(A)$. This is useful when it is simpler to count outcomes that do not satisfy the event.",
            ],
            keyFacts: [
              {
                title: "Equally likely outcomes",
                statement:
                  "$P(A)=\\frac{n(A)}{n(S)}$, where $n(A)$ is the number of favourable outcomes and $n(S)$ is the sample-space size.",
              },
              {
                title: "Probability bounds",
                statement: "$0\\leq P(A)\\leq1$.",
              },
              { title: "Complement rule", statement: "$P(A')=1-P(A)$." },
            ],
            workedExample: {
              problem:
                "A fair six-sided die is rolled. Find the probability of obtaining a number greater than 4.",
              steps: [
                "Sample space is $\\{1,2,3,4,5,6\\}$",
                "Favourable outcomes are 5 and 6, so there are 2",
                "$P(>4)=\\frac26=\\frac13$",
              ],
              answer: "$\\frac13$",
            },
            commonMistakes: [
              "Counting the number of favourable outcomes but forgetting to divide by the total",
              "Including an endpoint that does not satisfy a strict inequality",
              "Giving a probability greater than 1 or less than 0",
            ],
            realLifeLink:
              "Probability helps learners describe uncertainty in fair games, weather forecasts and simple quality checks, while distinguishing chance from certainty.",
          },
          questions: [
            {
              key: "g10-prob-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A fair coin is tossed once. What is the probability of getting a head?",
              answer: {
                type: "mcq",
                options: ["$\\frac12$", "$1$", "$0$", "$\\frac14$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Equally likely outcomes",
                    statement: "$P(A)=\\frac{n(A)}{n(S)}$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "There is 1 favourable outcome out of 2 equally likely outcomes: $P(H)=\\frac12$.",
                    reasoning:
                      "A fair coin has the outcomes head and tail, each equally likely.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$\\frac12$",
              },
            },
            {
              key: "g10-prob-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A fair six-sided die is rolled once. Find the probability of rolling a prime number.",
              answer: { type: "numeric", value: 0.5 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Prime number",
                    statement:
                      "A prime number has exactly two positive factors.",
                  },
                  {
                    kind: "formula",
                    title: "Equally likely outcomes",
                    statement: "$P(A)=\\frac{n(A)}{n(S)}$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Prime outcomes are 2, 3 and 5: three favourable outcomes.",
                    reasoning:
                      "Identify the prime numbers in the die's sample space $\\{1,2,3,4,5,6\\}$.",
                    marks: "M1",
                  },
                  {
                    working: "$P(\\text{prime})=\\frac36=\\frac12=0.5$.",
                    reasoning:
                      "Divide the favourable outcomes by the six equally likely outcomes.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac12$",
              },
            },
            {
              key: "g10-prob-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A bag contains 5 red, 3 blue and 2 green counters. One counter is selected at random. Find the probability that it is not blue.",
              answer: { type: "numeric", value: 0.7 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Complement rule",
                    statement: "$P(A')=1-P(A)$.",
                  },
                  {
                    kind: "principle",
                    title: "Total outcomes",
                    statement:
                      "The total number of counters is the sum of the counts of each colour.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Total counters $=5+3+2=10$; not-blue counters $=5+2=7$.",
                    reasoning:
                      "Red and green are exactly the outcomes that are not blue.",
                    marks: "M1",
                  },
                  {
                    working: "$P(\\text{not blue})=\\frac7{10}=0.7$.",
                    reasoning:
                      "Divide the favourable count by the total equally likely counters.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac7{10}$",
              },
            },
            {
              key: "g10-prob-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Two fair six-sided dice are rolled. Find the probability that their total is at least 10.",
              answer: {
                type: "text",
                accepted: ["1/6", "\\frac{1}{6}", "one sixth"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Ordered outcomes",
                    statement:
                      "Two independent six-sided dice have $6\\times6=36$ equally likely ordered outcomes.",
                  },
                  {
                    kind: "formula",
                    title: "Equally likely outcomes",
                    statement: "$P(A)=\\frac{n(A)}{n(S)}$.",
                  },
                ],
                steps: [
                  {
                    working: "Totals at least 10 are 10, 11 and 12.",
                    reasoning:
                      "List only sums satisfying the inclusive condition.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Favourable pairs: $(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$, giving 6 outcomes.",
                    reasoning:
                      "Count distinct ordered results, because the first and second dice are distinguishable outcomes.",
                    marks: "M1",
                  },
                  {
                    working: "$P=\\frac6{36}=\\frac16$.",
                    reasoning:
                      "Divide the six favourable outcomes by all 36 equally likely ordered outcomes.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac16$",
              },
            },
          ],
        },
      ],
    },
  ],
};
