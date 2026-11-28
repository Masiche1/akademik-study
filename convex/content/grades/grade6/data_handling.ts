import type { QuestionSeed, StrandSeed } from "../../types.ts";

type Step = QuestionSeed["markscheme"]["steps"][number];
type Principle = QuestionSeed["markscheme"]["principles"][number];

function q(
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes?: string[],
): QuestionSeed {
  return {
    key,
    difficulty,
    marks,
    prompt,
    answer,
    markscheme: {
      principles,
      steps,
      finalAnswer,
      ...(examinerNotes === undefined ? {} : { examinerNotes }),
    },
  };
}

const graphPrinciples: Principle[] = [
  {
    kind: "definition",
    title: "Bar graph",
    statement:
      "A bar graph uses separate bars to represent categories; bar heights show values on a labelled scale.",
  },
  {
    kind: "convention",
    title: "Graph reading",
    statement:
      "Read the category and its bar height using the scale and axis labels.",
  },
];

export const dataHandling: StrandSeed = {
  slug: "data-handling",
  title: "Data handling",
  subStrands: [
    {
      slug: "bar-graphs",
      title: "Bar graphs",
      description:
        "Read, interpret and construct bar graphs to compare and communicate category data.",
      concepts: [
        {
          slug: "read-and-interpret-bar-graphs",
          title: "Read and interpret bar graphs",
          summary:
            "Use titles, labels and scales to read bar graphs, compare categories and find totals or differences.",
          lesson: {
            objectives: [
              "Identify a bar graph's title, axes, categories and scale",
              "Read values accurately from a bar graph",
              "Compare categories and calculate totals or differences from graph data",
            ],
            explanation: [
              "A bar graph represents data in categories. Each bar corresponds to one category, and its height or length gives the category's value.",
              "Read the title to understand the data, the category axis to identify what is being compared, and the value axis to see the scale. A scale may increase by 1, 2, 5, 10 or another equal interval.",
              "To compare categories, read each bar from the same scale. Subtract to find how many more or fewer; add values to find a total. Check that the chosen bars and scale match the question.",
            ],
            keyFacts: [
              {
                title: "Bar graph features",
                statement:
                  "A bar graph has a title, labelled axes, categories and a value scale.",
              },
              {
                title: "Comparing values",
                statement: "Difference = larger value - smaller value.",
              },
            ],
            workedExample: {
              problem:
                "A bar graph shows 35 pupils choosing football and 25 choosing netball. How many more choose football?",
              steps: [
                "Read the football bar: 35 pupils.",
                "Read the netball bar: 25 pupils.",
                "Subtract: 35 - 25 = 10.",
              ],
              answer: "10 pupils",
            },
            commonMistakes: [
              "Reading a bar against the wrong scale interval",
              "Adding values when the question asks for the difference",
            ],
            realLifeLink:
              "Bar graphs can help a school compare favourite sports, library books borrowed or crops harvested by class.",
          },
          questions: [
            q(
              "g6-data-bar-1",
              "foundation",
              1,
              "A bar graph shows that 18 pupils prefer football and 12 prefer netball. How many pupils prefer football?",
              { type: "numeric", value: 18, unit: "pupils" },
              graphPrinciples,
              [
                {
                  working: "Read the football bar: 18.",
                  reasoning:
                    "The category named in the question is football, so use its bar value.",
                  marks: "B1",
                },
              ],
              "18 pupils",
            ),
            q(
              "g6-data-bar-2",
              "standard",
              2,
              "A bar graph of fruit sold shows 46 mangoes and 29 oranges. How many more mangoes than oranges were sold?",
              { type: "numeric", value: 17, unit: "mangoes" },
              graphPrinciples,
              [
                {
                  working: "Mangoes = 46; oranges = 29.",
                  reasoning:
                    "Read both category values from the graph before comparing.",
                  marks: "M1",
                },
                {
                  working: "46 - 29 = 17",
                  reasoning:
                    "Subtract the smaller count from the larger to find how many more mangoes were sold.",
                  marks: "A1",
                },
              ],
              "17 more mangoes",
            ),
            q(
              "g6-data-bar-3",
              "standard",
              2,
              "A bar graph shows the number of books borrowed by four classes: Class 6A, 35; Class 6B, 40; Class 6C, 25; Class 6D, 30. How many books were borrowed altogether?",
              { type: "numeric", value: 130, unit: "books" },
              graphPrinciples,
              [
                {
                  working: "35 + 40 + 25 + 30",
                  reasoning:
                    "A total is found by adding the values for all four classes.",
                  marks: "M1",
                },
                {
                  working: "35 + 40 + 25 + 30 = 130",
                  reasoning:
                    "The sum gives the total number of books borrowed.",
                  marks: "A1",
                },
              ],
              "130 books",
            ),
            q(
              "g6-data-bar-4",
              "advanced",
              3,
              "A bar graph uses a scale of 5 pupils per interval. In a school vote, the bar for Akinyi's suggestion reaches 7 intervals and the bar for Barasa's suggestion reaches 5 intervals. How many more pupils voted for Akinyi's suggestion?",
              { type: "numeric", value: 10, unit: "pupils" },
              graphPrinciples,
              [
                {
                  working:
                    "Akinyi: 7 \u00d7 5 = 35 pupils; Barasa: 5 \u00d7 5 = 25 pupils.",
                  reasoning:
                    "Each interval represents 5 pupils, so multiply intervals by 5 to read the actual values.",
                  marks: "M1",
                },
                {
                  working: "35 - 25",
                  reasoning:
                    "Subtract the smaller category value from the larger to find the difference.",
                  marks: "M1",
                },
                {
                  working: "35 - 25 = 10 pupils",
                  reasoning: "Akinyi's suggestion received 10 more votes.",
                  marks: "A1",
                },
              ],
              "10 pupils",
            ),
          ],
        },
        {
          slug: "construct-bar-graphs",
          title: "Construct bar graphs",
          summary:
            "Organise a small frequency table and choose a clear scale, title, axis labels and bar heights to present the data.",
          lesson: {
            objectives: [
              "Organise categorical data in a frequency table",
              "Choose an even scale that includes the greatest value",
              "Draw and label separate bars accurately",
            ],
            explanation: [
              "A bar graph makes category data easy to compare. First list each category and its frequency in a table, then find the largest frequency so the graph's scale can include every value.",
              "Choose an even scale that is convenient for the data, such as counting in twos, fives or tens. Label the category axis and the value axis, and write a title that tells what the graph shows.",
              "Draw bars of equal width with equal spaces between them. Each bar must reach the correct value on the scale; unlike a histogram, bar-graph bars for categories do not touch.",
            ],
            keyFacts: [
              {
                title: "Bar graph scale",
                statement:
                  "Use equal intervals on the value axis and choose a scale that reaches at least the greatest frequency.",
              },
              {
                title: "Bar graph bars",
                statement:
                  "Bars have equal widths and spaces between them; their heights represent category frequencies.",
              },
            ],
            workedExample: {
              problem:
                "Draw a bar graph for the number of pupils who chose football (12), netball (8) and volleyball (4).",
              steps: [
                "Write the title 'Pupils' favourite sports'; label the category axis 'Sport' and the value axis 'Number of pupils'.",
                "Use a scale from 0 to 12, counting in twos, so all three frequencies can be shown exactly.",
                "Draw separate equal-width bars to heights 12, 8 and 4 for football, netball and volleyball.",
              ],
              answer:
                "A correctly titled and labelled bar graph with bars at 12, 8 and 4 pupils.",
            },
            commonMistakes: [
              "Using unequal intervals on the value scale",
              "Drawing bars that touch or have different widths",
              "Choosing a scale that does not reach the largest frequency",
            ],
            realLifeLink:
              "A class can record favourite games or crops grown in the school garden and present the results clearly in a bar graph.",
          },
          questions: [
            q(
              "g6-data-graph-1",
              "foundation",
              1,
              "A graph is to show pupils' favourite fruits: mango, 14; banana, 10; orange, 6. Which title is most suitable?",
              {
                type: "mcq",
                options: [
                  "A graph",
                  "Favourite fruits of pupils",
                  "Mangoes only",
                  "How to grow fruit",
                ],
                correctIndex: 1,
              },
              [
                {
                  kind: "convention",
                  title: "Graph title",
                  statement:
                    "A graph title states the subject of the data being represented.",
                },
              ],
              [
                {
                  working: "The categories are pupils' favourite fruits.",
                  reasoning:
                    "A suitable title identifies what the graph's data is about.",
                  marks: "B1",
                },
              ],
              "Favourite fruits of pupils",
            ),
            q(
              "g6-data-graph-2",
              "standard",
              2,
              "A class records 7 pupils choosing chess, 11 choosing draughts and 15 choosing skipping. Which scale is suitable for the vertical axis?",
              {
                type: "mcq",
                options: [
                  "0, 1, 2, 3, 4",
                  "0, 2, 4, 6, 8, 10, 12, 14, 16",
                  "0, 3, 7, 11, 15",
                  "15, 14, 13, 12, 11",
                ],
                correctIndex: 1,
              },
              [
                {
                  kind: "convention",
                  title: "Even scale intervals",
                  statement:
                    "A graph scale uses equal intervals and extends to at least the largest data value.",
                },
              ],
              [
                {
                  working: "The greatest frequency is 15.",
                  reasoning: "The vertical scale must include every bar value.",
                  marks: "M1",
                },
                {
                  working: "Count by 2 from 0 to 16.",
                  reasoning:
                    "This scale has equal intervals and extends beyond 15.",
                  marks: "A1",
                },
              ],
              "0, 2, 4, 6, 8, 10, 12, 14, 16",
              [
                "Option 0 to 4 does not reach the data; the other distractors use unequal or descending intervals.",
              ],
            ),
            q(
              "g6-data-graph-3",
              "standard",
              2,
              "A bar graph shows the numbers of seedlings planted by three groups: A, 8; B, 12; C, 6. What height should the bar for group B reach on a scale marked 0, 2, 4, 6, 8, 10, 12?",
              { type: "numeric", value: 12, unit: "seedlings" },
              [
                {
                  kind: "convention",
                  title: "Bar height",
                  statement:
                    "A bar reaches the scale mark equal to its category's frequency.",
                },
              ],
              [
                {
                  working: "Group B planted 12 seedlings.",
                  reasoning: "Use the frequency assigned to category B.",
                  marks: "M1",
                },
                {
                  working: "The bar reaches 12.",
                  reasoning:
                    "The graph's scale includes a 12 mark, so the bar ends at that value.",
                  marks: "A1",
                },
              ],
              "12 seedlings",
            ),
            q(
              "g6-data-graph-4",
              "advanced",
              3,
              "Class 6 records the number of books borrowed by four groups: Red, 18; Blue, 12; Green, 24; Yellow, 6. State a suitable vertical scale and the correct bar height for each group.",
              {
                type: "text",
                accepted: [
                  "scale 0 to 24 in intervals of 6; red 18, blue 12, green 24, yellow 6",
                  "0, 6, 12, 18, 24; red 18, blue 12, green 24, yellow 6",
                  "scale 0 to 24 counting by 6; red 18, blue 12, green 24, yellow 6",
                ],
              },
              [
                {
                  kind: "convention",
                  title: "Even scale intervals",
                  statement:
                    "A graph's value scale uses equal intervals and reaches at least the largest value.",
                },
                {
                  kind: "convention",
                  title: "Bar height",
                  statement:
                    "Each bar height represents its category's frequency.",
                },
              ],
              [
                {
                  working:
                    "The largest frequency is 24; a scale from 0 to 24 in equal intervals of 6 is suitable.",
                  reasoning:
                    "This scale reaches the maximum and marks every data value: 6, 12, 18 and 24.",
                  marks: "M1",
                },
                {
                  working: "Red 18; Blue 12; Green 24; Yellow 6.",
                  reasoning:
                    "Each category's bar must reach the value recorded for that group.",
                  marks: "M1",
                },
                {
                  working:
                    "Scale 0, 6, 12, 18, 24 with bars at 18, 12, 24 and 6 respectively.",
                  reasoning:
                    "The stated scale and heights represent every category accurately.",
                  marks: "A1",
                },
              ],
              "Scale 0 to 24 in intervals of 6; bar heights: Red 18, Blue 12, Green 24, Yellow 6.",
            ),
          ],
        },
      ],
    },
  ],
};
