import type { StrandSeed } from "../../types.ts";

export const dataHandling: StrandSeed = {
  slug: "data-handling-and-probability",
  title: "Data Handling and Probability",
  subStrands: [
    {
      slug: "data-presentation",
      title: "Data presentation",
      description:
        "Organise data in tables and represent or interpret it using appropriate statistical diagrams.",
      concepts: [
        {
          slug: "tables-and-statistical-diagrams",
          title: "Tables, bar charts and pie charts",
          summary:
            "Present categorical and numerical data clearly and interpret values, totals and proportions.",
          lesson: {
            objectives: [
              "Organise observations in a frequency table",
              "Choose an appropriate diagram for a data set",
              "Interpret bar charts and pie charts",
            ],
            explanation: [
              "Data should be organised before it is presented. A frequency table records how often each category or value occurs. A bar chart compares categories using separate bars, while a pie chart shows how a whole is divided into proportional sectors.",
              "A complete diagram has a clear title, labelled axes or categories, a sensible scale and accurately plotted values. In a pie chart, the angle for a category is its fraction of the total multiplied by 360 degrees. Check that all frequencies add to the stated total.",
            ],
            keyFacts: [
              {
                title: "Pie-chart angle",
                statement:
                  "$\\text{sector angle}=\\frac{\\text{category frequency}}{\\text{total frequency}} \\times 360^\\circ$",
              },
              {
                title: "Frequency total",
                statement:
                  "The sum of all category frequencies equals the number of observations.",
              },
            ],
            workedExample: {
              problem:
                "In a class of 40 learners, 10 choose football. Find the angle for football in a pie chart.",
              steps: [
                "Fraction choosing football $=\\frac{10}{40}=\\frac{1}{4}$",
                "Sector angle $=\\frac{1}{4} \\times 360^\\circ$",
                "Calculate $90^\\circ$",
              ],
              answer: "$90^\\circ$",
            },
            commonMistakes: [
              "Using the total as the category frequency",
              "Drawing bars that touch in a bar chart of categories",
              "Forgetting that a complete pie chart totals 360 degrees",
            ],
            realLifeLink:
              "Schools can use tables and charts to summarise attendance, transport choices or participation in clubs.",
          },
          questions: [
            {
              key: "g8-data-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A class survey records how learners travel to school. Which display is most suitable for comparing the number using each transport type?",
              answer: {
                type: "mcq",
                options: [
                  "Bar chart",
                  "Line graph of unrelated categories",
                  "Number line",
                  "Compass diagram",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Choosing a display",
                    statement:
                      "A bar chart compares frequencies across discrete categories.",
                  },
                ],
                steps: [
                  {
                    working: "Identify transport types as categories",
                    reasoning: "Walking, bus and bicycle are separate groups.",
                    marks: "B1",
                  },
                  {
                    working: "Select a bar chart",
                    reasoning:
                      "Separate bars make category frequencies easy to compare.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Bar chart",
              },
            },
            {
              key: "g8-data-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The frequencies for four clubs are 8, 12, 5 and 15 learners. Find the total number of learners represented.",
              answer: { type: "numeric", value: 40, unit: "learners" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total frequency",
                    statement:
                      "The total number of observations is the sum of all category frequencies.",
                  },
                ],
                steps: [
                  {
                    working: "$8+12+5+15$",
                    reasoning: "Add the frequencies for all four clubs.",
                    marks: "M1",
                  },
                  {
                    working: "$40$ learners",
                    reasoning: "The sum gives the total number represented.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "40 learners",
              },
            },
            {
              key: "g8-data-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "In a group of 30 learners, 6 prefer volleyball. Find the angle representing volleyball in a pie chart.",
              answer: { type: "numeric", value: 72, unit: "degrees" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Pie-chart sector",
                    statement:
                      "$\\text{angle}=\\frac{\\text{frequency}}{\\text{total}} \\times 360^\\circ$",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{6}{30} \\times 360^\\circ$",
                    reasoning:
                      "The sector is the fraction of the group choosing volleyball multiplied by a full turn.",
                    marks: "M1",
                  },
                  {
                    working: "$72^\\circ$",
                    reasoning: "Calculate the angle for the category.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$72^\\circ$",
              },
            },
            {
              key: "g8-data-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A pie chart shows that 90 degrees out of 360 degrees represent learners who walk to school. If 240 learners were surveyed, how many walk?",
              answer: { type: "numeric", value: 60, unit: "learners" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Sector fraction",
                    statement:
                      "The fraction represented by a sector is its angle divided by 360 degrees.",
                  },
                  {
                    kind: "principle",
                    title: "Frequency",
                    statement:
                      "Category frequency is the sector fraction multiplied by the total.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{90}{360}=\\frac{1}{4}$",
                    reasoning:
                      "Find what fraction of all learners is represented by the sector.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{1}{4} \\times 240$",
                    reasoning:
                      "Apply this fraction to the total number surveyed.",
                    marks: "M1",
                  },
                  {
                    working: "$60$ learners",
                    reasoning: "A quarter of 240 learners is 60.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "60 learners",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "probability",
      title: "Probability",
      description:
        "Describe the likelihood of events and calculate probabilities for equally likely outcomes.",
      concepts: [
        {
          slug: "probability-of-simple-events",
          title: "Probability of simple events",
          summary:
            "Count favourable and total equally likely outcomes and express probability between zero and one.",
          lesson: {
            objectives: [
              "Use probability language from impossible to certain",
              "Calculate probability for equally likely outcomes",
              "Find the probability of an event not occurring",
            ],
            explanation: [
              "Probability measures the chance that an event occurs. For equally likely outcomes, divide the number of favourable outcomes by the total number of possible outcomes. Probabilities range from 0 for impossible to 1 for certain.",
              "The complement of an event is the event not happening. Its probability is one minus the probability of the event. A probability may be written as a fraction, decimal or percentage; use the form requested and simplify fractions where possible.",
            ],
            keyFacts: [
              {
                title: "Classical probability",
                statement:
                  "$P(E)=\\frac{\\text{number of favourable outcomes}}{\\text{number of equally likely outcomes}}$",
              },
              { title: "Complement", statement: "$P(E')=1-P(E)$" },
            ],
            workedExample: {
              problem:
                "A fair six-sided die is rolled. Find the probability of rolling a number greater than 4.",
              steps: [
                "Outcomes greater than 4 are 5 and 6: 2 favourable outcomes",
                "There are 6 equally likely outcomes",
                "$P=\\frac{2}{6}=\\frac{1}{3}$",
              ],
              answer: "$\\frac{1}{3}$",
            },
            commonMistakes: [
              "Counting the total outcomes incorrectly",
              "Using the number of unfavourable outcomes as the numerator",
              "Giving a probability greater than 1 or less than 0",
            ],
            realLifeLink:
              "Probability describes uncertainty in games, weather forecasts and everyday decisions, but does not guarantee a particular outcome.",
          },
          questions: [
            {
              key: "g8-prob-1",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A fair coin is tossed once. What is the probability of getting heads?",
              answer: {
                type: "mcq",
                options: ["$0$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$1$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Equally likely outcomes",
                    statement:
                      "$P(E)=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$",
                  },
                ],
                steps: [
                  {
                    working: "One favourable outcome: heads",
                    reasoning: "Only one coin face is heads.",
                    marks: "B1",
                  },
                  {
                    working: "Two equally likely outcomes, so $P=\\frac{1}{2}$",
                    reasoning:
                      "Divide one favourable outcome by the two possible outcomes.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{1}{2}$",
              },
            },
            {
              key: "g8-prob-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A bag contains 3 red, 5 blue and 2 green counters. One counter is chosen at random. Find the probability it is green.",
              answer: { type: "numeric", value: 0.2 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Probability",
                    statement:
                      "$P(E)=\\frac{\\text{favourable outcomes}}{\\text{total equally likely outcomes}}$",
                  },
                ],
                steps: [
                  {
                    working: "Total counters $=3+5+2=10$",
                    reasoning: "Count all possible equally likely counters.",
                    marks: "M1",
                  },
                  {
                    working: "$P(\\text{green})=\\frac{2}{10}=\\frac{1}{5}$",
                    reasoning:
                      "There are two green counters out of ten; the decimal is 0.2.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{1}{5}$",
              },
            },
            {
              key: "g8-prob-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A fair six-sided die is rolled. Find the probability of not rolling a 6.",
              answer: { type: "numeric", value: 5 / 6, tolerance: 0.000000001 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Complementary events",
                    statement:
                      "The probability of an event not occurring is one minus the probability that it occurs.",
                  },
                ],
                steps: [
                  {
                    working: "$P(6)=\\frac{1}{6}$",
                    reasoning:
                      "There is one six among six equally likely outcomes.",
                    marks: "M1",
                  },
                  {
                    working: "$P(\\text{not }6)=1-\\frac{1}{6}=\\frac{5}{6}$",
                    reasoning: "Five outcomes are not six.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{5}{6}$",
              },
            },
            {
              key: "g8-prob-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A spinner has equal sectors numbered 1 to 8. It is spun once. Find the probability of getting a prime number or a number greater than 6.",
              answer: { type: "numeric", value: 5 / 8 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Prime numbers",
                    statement:
                      "A prime number has exactly two positive factors, 1 and itself.",
                  },
                  {
                    kind: "principle",
                    title: "Union of events",
                    statement:
                      "Count distinct outcomes satisfying either condition, without double-counting.",
                  },
                ],
                steps: [
                  {
                    working: "Primes from 1 to 8 are 2, 3, 5, 7",
                    reasoning:
                      "Identify all prime outcomes in the sample space.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Numbers greater than 6 are 7 and 8; union is $2,3,5,7,8$",
                    reasoning:
                      "Include outcomes in either set once only; 7 is shared.",
                    marks: "M1",
                  },
                  {
                    working: "$P=\\frac{5}{8}$",
                    reasoning:
                      "Five of the eight equally likely outcomes satisfy the condition.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{5}{8}$",
              },
            },
          ],
        },
      ],
    },
  ],
};
