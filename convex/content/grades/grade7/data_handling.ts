import type { StrandSeed } from "../../types.ts";

export const dataHandling: StrandSeed = {
  slug: "data-handling",
  title: "Data Handling",
  subStrands: [
    {
      slug: "data-presentation-and-interpretation",
      title: "Data presentation and interpretation",
      description:
        "Organise, display and interpret data using tables, bar graphs and simple averages.",
      concepts: [
        {
          slug: "present-and-interpret-data",
          title: "Presenting and interpreting data",
          summary:
            "Read and construct suitable data displays and use totals, mode and range to interpret results.",
          lesson: {
            objectives: [
              "Organise information in a frequency table",
              "Choose and read an appropriate bar graph",
              "Interpret data using totals, mode and range",
            ],
            explanation: [
              "Data are pieces of information collected to answer a question. A frequency table organises categories and records how often each response occurs. The total frequency is the number of observations collected.",
              "A bar graph compares frequencies for distinct categories. Bars have equal widths and spaces between them, and the vertical scale must be labelled with a consistent interval. A title and axis labels make the display clear.",
              "The mode is the category or value with the greatest frequency. The range for numerical data is the greatest value minus the least value. Always refer to the graph or table when making a conclusion and do not claim more than the data show.",
            ],
            keyFacts: [
              {
                title: "Total frequency",
                statement:
                  "The total frequency is the sum of the frequencies in all categories.",
              },
              {
                title: "Mode",
                statement:
                  "The mode is the value or category that occurs most often.",
              },
              {
                title: "Range",
                statement:
                  "Range = greatest numerical value $-$ least numerical value.",
              },
            ],
            workedExample: {
              problem:
                "A class records the number of books read by learners: 1 book: 4 learners, 2 books: 7 learners, 3 books: 5 learners. Find the total number of learners and the modal number of books.",
              steps: [
                "Total learners $=4+7+5=16$.",
                "The greatest frequency is 7, corresponding to 2 books.",
              ],
              answer: "16 learners; mode is 2 books",
            },
            commonMistakes: [
              "Confusing the category with its frequency",
              "Using unequal intervals on an axis without clear labels",
              "Finding the mode from the largest category value instead of its frequency",
            ],
            realLifeLink:
              "Schools can use data displays to compare attendance, favourite sports or results from a class survey.",
          },
          questions: [
            {
              key: "g7-dh-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A class survey shows: football 12 learners, netball 8 learners, athletics 5 learners. Which sport is the mode?",
              answer: {
                type: "mcq",
                options: [
                  "Football",
                  "Netball",
                  "Athletics",
                  "There is no mode",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Mode",
                    statement:
                      "The mode is the category with the greatest frequency.",
                  },
                ],
                steps: [
                  {
                    working: "The greatest frequency is 12, for football.",
                    reasoning:
                      "Compare the frequencies rather than the category names.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Football",
              },
            },
            {
              key: "g7-dh-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A book-read table has frequencies 6, 9, 4 and 3 for four classes. How many learners were surveyed altogether?",
              answer: { type: "numeric", value: 22, unit: "learners" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total frequency",
                    statement:
                      "Add category frequencies to find the total number of observations.",
                  },
                ],
                steps: [
                  {
                    working: "$6+9+4+3$",
                    reasoning:
                      "Each frequency counts learners in one distinct category.",
                    marks: "M1",
                  },
                  {
                    working: "$6+9+4+3=22$",
                    reasoning: "The sum gives the number of learners surveyed.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "22 learners",
              },
            },
            {
              key: "g7-dh-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The daily rainfall over five days was 4 mm, 0 mm, 7 mm, 3 mm and 6 mm. Find the range.",
              answer: { type: "numeric", value: 7, unit: "mm" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Range",
                    statement:
                      "Range equals the greatest value minus the least value.",
                  },
                ],
                steps: [
                  {
                    working: "Greatest value $=7$ mm; least value $=0$ mm.",
                    reasoning:
                      "Identify the extreme recorded amounts, including the zero-rainfall day.",
                    marks: "M1",
                  },
                  {
                    working: "$7-0=7$ mm",
                    reasoning:
                      "Subtracting the minimum from the maximum gives the spread.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "7 mm",
              },
            },
            {
              key: "g7-dh-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school survey records the number of learners choosing each club: science 18, music 24, environment 15 and drama 21. How many learners were surveyed, which club is the mode, and how many more learners chose music than environment?",
              answer: {
                type: "text",
                accepted: [
                  "78 learners; music; 9 learners",
                  "78, music, 9",
                  "78 learners, music club, 9 learners",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total frequency",
                    statement:
                      "The total number surveyed is the sum of all category frequencies.",
                  },
                  {
                    kind: "definition",
                    title: "Mode",
                    statement:
                      "The mode is the category with the highest frequency.",
                  },
                  {
                    kind: "principle",
                    title: "Difference",
                    statement:
                      "The difference between two frequencies is found by subtraction.",
                  },
                ],
                steps: [
                  {
                    working: "$18+24+15+21=78$",
                    reasoning:
                      "Adding every club frequency counts all surveyed learners.",
                    marks: "M1",
                  },
                  {
                    working:
                      "The greatest frequency is 24, so music is the mode.",
                    reasoning:
                      "The most frequently selected category is the modal club.",
                    marks: "M1",
                  },
                  {
                    working: "$24-15=9$",
                    reasoning:
                      "Subtract the environment count from the music count to compare them.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "78 learners; music; 9 more learners chose music than environment.",
              },
            },
          ],
        },
      ],
    },
  ],
};
