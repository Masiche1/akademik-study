import type { QuestionSeed, StrandSeed } from "../../types.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];
const principle = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles, steps, finalAnswer, examinerNotes },
});
const dataPrinciple = principle(
  "principle",
  "Reading data",
  "Read the title, categories, scale and key before comparing or interpreting values in a data display.",
);

export const dataHandling: StrandSeed = {
  slug: "data-handling",
  title: "Data Handling",
  subStrands: [
    {
      slug: "collecting-and-tallying-data",
      title: "Collecting and tallying data",
      description:
        "Organise information into categories using tally marks and frequency tables.",
      concepts: [
        {
          slug: "tally-marks-and-frequency-tables",
          title: "Tally marks and frequency tables",
          summary:
            "Record observations with tally marks and use a frequency table to find totals and comparisons.",
          lesson: {
            objectives: [
              "Sort information into clear categories",
              "Record counts using tally marks grouped in fives",
              "Read frequencies and compare category totals",
            ],
            explanation: [
              "Data are facts or observations collected to answer a question. Categories should be clear and non-overlapping so each observation can be recorded once.",
              "Tally marks make counting easy to check. Four marks are drawn separately and the fifth crosses them to form a group of five.",
              "A frequency table lists each category and its count. Add frequencies to find the total, or subtract two frequencies to find how many more are in one category.",
            ],
            keyFacts: [
              {
                title: "Tally groups",
                statement: "A complete tally group represents 5 observations.",
              },
              {
                title: "Frequency",
                statement:
                  "The frequency is the number of observations recorded in a category.",
              },
            ],
            workedExample: {
              problem:
                "A class records 7 learners choosing mangoes and 4 choosing bananas. How many learners chose fruit altogether?",
              steps: [
                "Record mangoes as one group of five and two extra tally marks: 7.",
                "Record bananas as four tally marks: 4.",
                "Add frequencies: $7+4=11$.",
              ],
              answer: "11 learners",
            },
            commonMistakes: [
              "Counting the fifth tally mark twice",
              "Leaving an observation out when transferring tallies into frequencies",
              "Comparing categories without subtracting their frequencies correctly",
            ],
            realLifeLink:
              "A class can tally favourite fruits, transport used to reach school or seedlings planted by groups.",
          },
          questions: [
            q(
              "g4-data-tally-1",
              "foundation",
              1,
              "A tally table shows four marks crossed by one diagonal mark. What number does this tally group represent?",
              { type: "mcq", options: ["4", "5", "6", "10"], correctIndex: 1 },
              [
                principle(
                  "convention",
                  "Tally marks",
                  "A group of four tally marks crossed by a fifth mark represents five observations.",
                ),
              ],
              [
                {
                  working:
                    "Four marks plus the crossing fifth mark make one complete group.",
                  reasoning:
                    "Each full tally group represents five observations.",
                  marks: "B1",
                },
              ],
              "5 observations",
            ),
            q(
              "g4-data-tally-2",
              "standard",
              2,
              "A class tallies 8 learners choosing matatu, 6 choosing walking and 5 choosing a school bus. How many learners were asked?",
              { type: "numeric", value: 19, unit: "learners" },
              [
                principle(
                  "principle",
                  "Total frequency",
                  "The total number of observations is the sum of the frequencies in all categories.",
                ),
              ],
              [
                {
                  working: "$8+6+5=19$.",
                  reasoning:
                    "Each learner is counted in one of the three transport categories.",
                  marks: "M1",
                },
                {
                  working: "19 learners",
                  reasoning: "The sum gives the total number surveyed.",
                  marks: "A1",
                },
              ],
              "19 learners",
            ),
            q(
              "g4-data-tally-3",
              "standard",
              2,
              "In a survey, 12 learners prefer sukuma wiki and 9 prefer cabbage. How many more learners prefer sukuma wiki?",
              { type: "numeric", value: 3, unit: "learners" },
              [
                principle(
                  "principle",
                  "Compare frequencies",
                  "To find how many more, subtract the smaller frequency from the larger frequency.",
                ),
              ],
              [
                {
                  working: "$12-9=3$.",
                  reasoning:
                    "The difference between the category counts gives how many more chose sukuma wiki.",
                  marks: "M1",
                },
                {
                  working: "3 learners",
                  reasoning:
                    "The result is a difference in the number of learners.",
                  marks: "A1",
                },
              ],
              "3 learners",
            ),
            q(
              "g4-data-tally-4",
              "advanced",
              3,
              "A tally record of fruit sold shows 17 bananas, 13 oranges and 8 mangoes. How many pieces of fruit were sold, and how many more bananas than mangoes were sold?",
              {
                type: "text",
                accepted: [
                  "38 fruit; 9 more bananas",
                  "38 pieces; 9 more",
                  "38; 9",
                ],
              },
              [
                principle(
                  "principle",
                  "Frequency table",
                  "Add category frequencies to find the total and subtract two frequencies to compare categories.",
                ),
              ],
              [
                {
                  working: "$17+13+8=38$.",
                  reasoning:
                    "The total sold combines all three fruit categories.",
                  marks: "M1",
                },
                {
                  working: "$17-8=9$.",
                  reasoning:
                    "Subtract mangoes from bananas to find how many more bananas were sold.",
                  marks: "M1",
                },
                {
                  working: "38 pieces of fruit; 9 more bananas than mangoes.",
                  reasoning:
                    "Both the total and the comparison are given with their meaning.",
                  marks: "A1",
                },
              ],
              "38 pieces of fruit; 9 more bananas than mangoes",
            ),
          ],
        },
      ],
    },
    {
      slug: "pictographs",
      title: "Pictographs",
      description:
        "Read and interpret pictographs, including displays where a symbol represents more than one item.",
      concepts: [
        {
          slug: "reading-pictographs",
          title: "Reading pictographs",
          summary:
            "Use a pictograph key to find category totals, compare quantities and answer questions.",
          lesson: {
            objectives: [
              "Read a pictograph title, categories and symbol key",
              "Use the key to calculate quantities represented by symbols",
              "Compare categories and find totals from a pictograph",
            ],
            explanation: [
              "A pictograph presents data using pictures or symbols. Its title and category labels explain what the information is about and how it is grouped.",
              "The key states how many items one symbol represents. Multiply the number of symbols by the value of the key; a half-symbol represents half of that value when the key allows it.",
              "To find a total, calculate each category's quantity and add. To compare two categories, subtract their quantities. Always check the key before counting symbols as individual items.",
            ],
            keyFacts: [
              {
                title: "Pictograph key",
                statement:
                  "$\\text{quantity}=\\text{number of symbols} \\times \\text{value of each symbol}$",
              },
              {
                title: "Half symbol",
                statement:
                  "If one symbol represents an even number of items, a half-symbol represents half that number.",
              },
            ],
            workedExample: {
              problem:
                "A pictograph uses one maize symbol for 5 sacks. A farmer has 4 symbols. How many sacks are shown?",
              steps: [
                "One symbol represents 5 sacks.",
                "There are 4 symbols, so calculate $4 \\times 5=20$.",
                "The pictograph shows 20 sacks.",
              ],
              answer: "20 sacks",
            },
            commonMistakes: [
              "Counting symbols instead of multiplying by the key value",
              "Forgetting that a half-symbol represents half of the key",
              "Adding symbol counts from categories before applying the key",
            ],
            realLifeLink:
              "A school can show the number of books donated by each class using a pictograph that is easy to compare.",
          },
          questions: [
            q(
              "g4-data-picto-1",
              "foundation",
              1,
              "In a pictograph, one book symbol represents 2 books. What do 3 symbols represent?",
              {
                type: "mcq",
                options: ["3 books", "5 books", "6 books", "8 books"],
                correctIndex: 2,
              },
              [
                principle(
                  "convention",
                  "Pictograph key",
                  "Multiply the number of symbols by the number represented by each symbol.",
                ),
              ],
              [
                {
                  working: "$3 \\times 2=6$ books.",
                  reasoning: "Each of the three symbols stands for two books.",
                  marks: "B1",
                },
              ],
              "6 books",
            ),
            q(
              "g4-data-picto-2",
              "standard",
              2,
              "A pictograph key says one water-drop symbol represents 4 jerrycans. How many jerrycans do 5 symbols represent?",
              { type: "numeric", value: 20, unit: "jerrycans" },
              [
                principle(
                  "formula",
                  "Pictograph quantity",
                  "$\\text{quantity}=\\text{symbols} \\times \\text{items per symbol}$.",
                ),
              ],
              [
                {
                  working: "$5 \\times 4=20$.",
                  reasoning:
                    "Each of the five symbols represents four jerrycans.",
                  marks: "M1",
                },
                {
                  working: "20 jerrycans",
                  reasoning: "The total is labelled using the category's unit.",
                  marks: "A1",
                },
              ],
              "20 jerrycans",
            ),
            q(
              "g4-data-picto-3",
              "standard",
              2,
              "A pictograph key shows one maize symbol represents 6 sacks. How many sacks are shown by 2 full symbols and one half-symbol?",
              { type: "numeric", value: 15, unit: "sacks" },
              [
                principle(
                  "convention",
                  "Half-symbol",
                  "A half-symbol represents half of the quantity named by the full-symbol key.",
                ),
              ],
              [
                {
                  working: "Two full symbols represent $2 \\times 6=12$ sacks.",
                  reasoning: "Apply the key to each full symbol.",
                  marks: "M1",
                },
                {
                  working:
                    "Half a symbol represents $6 \\div 2=3$; $12+3=15$ sacks.",
                  reasoning:
                    "Add the half-symbol's value to the two full-symbol total.",
                  marks: "A1",
                },
              ],
              "15 sacks",
            ),
            q(
              "g4-data-picto-4",
              "advanced",
              3,
              "A pictograph of books donated uses one book symbol for 5 books. Class 4A has 6 symbols and Class 4B has 4 symbols. How many books were donated altogether, and how many more did Class 4A donate?",
              {
                type: "text",
                accepted: [
                  "50 books; 10 more",
                  "50 books altogether; 10 more books",
                  "50; 10",
                ],
              },
              [
                principle(
                  "formula",
                  "Pictograph totals",
                  "Apply the key to each category; add quantities for a total and subtract to compare.",
                ),
              ],
              [
                {
                  working:
                    "Class 4A: $6 \\times 5=30$ books; Class 4B: $4 \\times 5=20$ books.",
                  reasoning:
                    "Each symbol represents five books, so calculate category quantities first.",
                  marks: "M1",
                },
                {
                  working: "$30+20=50$ books; $30-20=10$ books.",
                  reasoning:
                    "Addition gives the combined donation and subtraction gives the difference.",
                  marks: "M1",
                },
                {
                  working: "50 books altogether; Class 4A donated 10 more.",
                  reasoning:
                    "Both results are interpreted using the pictograph categories.",
                  marks: "A1",
                },
              ],
              "50 books altogether; Class 4A donated 10 more",
            ),
          ],
        },
      ],
    },
    {
      slug: "bar-graphs",
      title: "Bar graphs",
      description:
        "Read and interpret bar graphs with labelled axes and scales to answer data questions.",
      concepts: [
        {
          slug: "reading-bar-graphs",
          title: "Reading bar graphs",
          summary:
            "Read bar heights using an axis scale and find totals, differences and category comparisons.",
          lesson: {
            objectives: [
              "Read the title, category axis, number axis and scale on a bar graph",
              "Find the value represented by a bar",
              "Use bar-graph data to compare categories and calculate totals",
            ],
            explanation: [
              "A bar graph displays values with rectangular bars. The categories are named on one axis, and the other axis has a number scale.",
              "The height or length of each bar shows its value. Read the scale carefully: each grid interval may represent one, two, five or another stated number of items.",
              "Questions may ask for one category's value, the total of several categories or the difference between two bars. Use the axis scale before doing any calculation.",
            ],
            keyFacts: [
              {
                title: "Bar value",
                statement:
                  "Read a bar's value from the labelled number axis and its scale.",
              },
              {
                title: "Difference",
                statement:
                  "The difference between two categories is the greater value minus the smaller value.",
              },
            ],
            workedExample: {
              problem:
                "A bar graph shows 14 trees planted by Grade 4A and 19 by Grade 4B. How many trees were planted in total?",
              steps: [
                "Read the bars: Grade 4A planted 14 and Grade 4B planted 19.",
                "Add the two values: $14+19=33$.",
                "Together the grades planted 33 trees.",
              ],
              answer: "33 trees",
            },
            commonMistakes: [
              "Reading the bar height without checking the number-axis scale",
              "Confusing the category axis with the value axis",
              "Using addition when asked how many more, or subtraction when asked for a total",
            ],
            realLifeLink:
              "Bar graphs can compare rainfall, sports scores or the number of seedlings planted by different classes.",
          },
          questions: [
            q(
              "g4-data-bar-1",
              "foundation",
              1,
              "A bar graph's number axis is labelled in twos: 0, 2, 4, 6, 8. A bar reaches 6. What value does it show?",
              { type: "mcq", options: ["3", "6", "8", "12"], correctIndex: 1 },
              [dataPrinciple],
              [
                {
                  working: "The bar reaches the tick labelled 6.",
                  reasoning:
                    "The axis labels give the value directly; the interval scale must be read as marked.",
                  marks: "B1",
                },
              ],
              "6",
            ),
            q(
              "g4-data-bar-2",
              "standard",
              2,
              "A bar graph shows that 17 learners chose football and 12 chose netball. How many learners chose a sport altogether?",
              { type: "numeric", value: 29, unit: "learners" },
              [
                principle(
                  "principle",
                  "Total from a graph",
                  "Add the category values read from the graph to find a combined total.",
                ),
              ],
              [
                {
                  working: "$17+12=29$.",
                  reasoning:
                    "The question asks for the combined number choosing either sport.",
                  marks: "M1",
                },
                {
                  working: "29 learners",
                  reasoning: "The sum is labelled as a number of learners.",
                  marks: "A1",
                },
              ],
              "29 learners",
            ),
            q(
              "g4-data-bar-3",
              "standard",
              2,
              "A bar graph shows 24 mm of rain on Monday and 16 mm on Tuesday. How much more rain fell on Monday?",
              { type: "numeric", value: 8, unit: "mm" },
              [
                principle(
                  "principle",
                  "Compare graph values",
                  "To find how much more, subtract the smaller value from the larger value.",
                ),
              ],
              [
                {
                  working: "$24-16=8$.",
                  reasoning:
                    "The difference in rainfall is Monday's amount minus Tuesday's amount.",
                  marks: "M1",
                },
                {
                  working: "8 mm",
                  reasoning:
                    "The difference uses the same unit as the graph values.",
                  marks: "A1",
                },
              ],
              "8 mm",
            ),
            q(
              "g4-data-bar-4",
              "advanced",
              3,
              "A bar graph shows seedlings planted: Grade 4A planted 28, Grade 4B planted 35 and Grade 4C planted 19. How many seedlings were planted altogether, and how many more did Grade 4B plant than Grade 4C?",
              {
                type: "text",
                accepted: [
                  "82 seedlings; 16 more",
                  "82 altogether; 16 more",
                  "82; 16",
                ],
              },
              [
                principle(
                  "principle",
                  "Interpret graph data",
                  "Add category values for a total and subtract the smaller category value from the larger to compare.",
                ),
              ],
              [
                {
                  working: "$28+35+19=82$ seedlings.",
                  reasoning:
                    "The total combines the values for all three grades.",
                  marks: "M1",
                },
                {
                  working: "$35-19=16$ seedlings.",
                  reasoning: "The difference compares Grade 4B with Grade 4C.",
                  marks: "M1",
                },
                {
                  working:
                    "82 seedlings altogether; Grade 4B planted 16 more than Grade 4C.",
                  reasoning:
                    "The total and comparison are both interpreted correctly.",
                  marks: "A1",
                },
              ],
              "82 seedlings altogether; Grade 4B planted 16 more than Grade 4C",
            ),
          ],
        },
      ],
    },
  ],
};
