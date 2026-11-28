import type { StrandSeed } from "../../types.ts";
import { concept } from "./_shared.ts";

const tables = concept({
  slug: "tables-reading-and-interpreting",
  title: "Tables: organising and interpreting data",
  summary:
    "Read, complete and interpret simple frequency tables to answer questions about collected data.",
  principles: [
    {
      kind: "definition",
      title: "Frequency table",
      statement:
        "A frequency table lists each category or value and the number of times it occurs.",
    },
    {
      kind: "principle",
      title: "Frequency total",
      statement:
        "The total frequency is the sum of the frequencies for all categories.",
    },
  ],
  lesson: {
    objectives: [
      "Read information in a simple frequency table",
      "Complete totals and missing frequencies",
      "Use table data to compare categories and answer questions",
    ],
    explanation: [
      "A table organises information into rows and columns so that it is easy to find and compare. A frequency table shows categories and how often each category occurs.",
      "Read the heading of each column before using the numbers. A frequency is a count, so add the category frequencies to find the total number of observations.",
      "To find a missing frequency, subtract the known frequencies from the total. Check that all category counts add back to the stated total.",
    ],
    keyFacts: [
      {
        title: "Frequency",
        statement: "Frequency is the number of observations in a category.",
      },
      {
        title: "Total",
        statement: "Total observations = sum of all category frequencies.",
      },
    ],
    workedExample: {
      problem:
        "A class recorded 8 learners who walk to school, 12 who use a matatu and 5 who cycle. How many learners were recorded?",
      steps: [
        "Add the three frequencies: 8 + 12 + 5.",
        "8 + 12 + 5 = 25 learners.",
        "Check that each travel category was included once.",
      ],
      answer: "25 learners",
    },
    commonMistakes: [
      "Reading a category label as a frequency",
      "Leaving out one row when finding the total",
      "Adding the stated total to category counts instead of checking against it",
    ],
    realLifeLink:
      "A class can organise a survey of how learners travel to school and use the table to plan safe routes.",
  },
  questions: [
    {
      key: "g5-data-table-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "A class table shows 7 learners chose mangoes and 5 chose bananas. How many learners chose fruit in these two categories?",
      answer: { type: "mcq", options: ["2", "12", "35", "7"], correctIndex: 1 },
      steps: [
        {
          working: "7 + 5 = 12.",
          reasoning:
            "The two category frequencies are added to find their combined count.",
          marks: "A1",
        },
      ],
      finalAnswer: "12 learners",
    },
    {
      key: "g5-data-table-2",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A school recorded 18 learners who walk, 24 who travel by matatu and 13 who cycle. How many learners were recorded altogether?",
      answer: { type: "numeric", value: 55, unit: "learners" },
      steps: [
        {
          working: "18 + 24 + 13.",
          reasoning: "Add the frequencies for all three travel categories.",
          marks: "M1",
        },
        {
          working: "18 + 24 + 13 = 55.",
          reasoning: "The sum gives the total number of learners recorded.",
          marks: "A1",
        },
      ],
      finalAnswer: "55 learners",
    },
    {
      key: "g5-data-table-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A market survey recorded 42 customers buying tomatoes, 35 buying onions and 19 buying potatoes. How many more customers bought tomatoes than potatoes?",
      answer: { type: "numeric", value: 23, unit: "customers" },
      steps: [
        {
          working: "42 - 19.",
          reasoning:
            "The question asks for how many more, so find the difference between the frequencies.",
          marks: "M1",
        },
        {
          working: "42 - 19 = 23.",
          reasoning: "The tomato frequency exceeds the potato frequency by 23.",
          marks: "A1",
        },
      ],
      finalAnswer: "23 customers",
    },
    {
      key: "g5-data-table-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A class of 60 learners has this travel frequency table: walk—17, matatu—22, cycle—9. The remaining learners come by school bus. How many use the school bus, and which travel method is most common?",
      answer: {
        type: "text",
        accepted: [
          "12; matatu",
          "12 learners; matatu",
          "12 use the school bus; matatu is most common",
        ],
      },
      steps: [
        {
          working: "17 + 22 + 9 = 48 learners.",
          reasoning:
            "Add the three known frequencies before finding the missing category.",
          marks: "M1",
        },
        {
          working: "60 - 48 = 12 learners use the school bus.",
          reasoning:
            "Subtract the known learners from the class total to find the missing frequency.",
          marks: "A1",
        },
        {
          working: "Compare 17, 22, 9 and 12; the greatest is 22.",
          reasoning:
            "Matatu is the most common method because its frequency is the largest.",
          marks: "B1",
        },
      ],
      finalAnswer:
        "12 learners use the school bus; matatu is the most common method.",
    },
  ],
});

const barGraphs = concept({
  slug: "bar-graphs-reading-and-constructing",
  title: "Bar graphs: reading and interpreting",
  summary:
    "Read and interpret bar graphs with labelled axes and regular scales to compare categories and find totals.",
  principles: [
    {
      kind: "definition",
      title: "Bar graph",
      statement:
        "A bar graph uses separate bars of equal width to represent values for distinct categories.",
    },
    {
      kind: "convention",
      title: "Scale and axes",
      statement:
        "The horizontal and vertical axes must be labelled; read each bar using the scale marked on the value axis.",
    },
    {
      kind: "property",
      title: "Bar height",
      statement:
        "The height or length of a bar represents the frequency or value for its category.",
    },
  ],
  lesson: {
    objectives: [
      "Read categories and values from a bar graph",
      "Use the graph scale accurately",
      "Compare values and calculate totals or differences from a bar graph",
    ],
    explanation: [
      "A bar graph displays information using separate rectangular bars. Each bar represents one category, and its height or length shows the category's value.",
      "Read the category along one axis and the numerical scale along the other. If a scale counts in twos, each grid interval represents two units, not one.",
      "You can compare bars, find how many more or fewer one category has, and add bar values to find a total. Use the labels and scale rather than judging bar heights by eye alone.",
    ],
    keyFacts: [
      {
        title: "Bar graph",
        statement: "Separate bars show values for separate categories.",
      },
      {
        title: "Scale",
        statement:
          "Each interval represents the amount stated by the numerical scale.",
      },
    ],
    workedExample: {
      problem:
        "On a graph with a scale of 1 square representing 2 learners, the maize bar is 6 squares high. How many learners chose maize?",
      steps: [
        "Each square represents 2 learners.",
        "The bar is 6 squares high, so calculate 6 $\\times$ 2.",
        "6 $\\times$ 2 = 12 learners.",
      ],
      answer: "12 learners",
    },
    commonMistakes: [
      "Reading each grid square as one when the scale counts in twos or fives",
      "Mixing up the category and value axes",
      "Comparing bars without reading their exact values",
    ],
    realLifeLink:
      "A class can display favourite sports or crops grown in the county as a bar graph and quickly compare the results.",
  },
  questions: [
    {
      key: "g5-data-bar-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "On a bar graph, the bar for oranges reaches 14 and the bar for bananas reaches 9. Which fruit has the greater value?",
      answer: {
        type: "mcq",
        options: [
          "Bananas",
          "Oranges",
          "They are equal",
          "Cannot be determined",
        ],
        correctIndex: 1,
      },
      steps: [
        {
          working: "Compare 14 and 9; 14 is greater.",
          reasoning: "The category with the taller bar has the greater value.",
          marks: "A1",
        },
      ],
      finalAnswer: "Oranges",
    },
    {
      key: "g5-data-bar-2",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A bar graph of crops uses a scale where each division represents 5 bags. The maize bar reaches 6 divisions. How many bags of maize are shown?",
      answer: { type: "numeric", value: 30, unit: "bags" },
      steps: [
        {
          working: "6 divisions, with 5 bags in each division.",
          reasoning:
            "Multiply the number of divisions by the value of each division.",
          marks: "M1",
        },
        {
          working: "6 $\\times$ 5 = 30 bags.",
          reasoning: "The bar therefore represents thirty bags, not six.",
          marks: "A1",
        },
      ],
      finalAnswer: "30 bags",
    },
    {
      key: "g5-data-bar-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A bar graph shows 28 learners chose football and 17 chose netball. How many more learners chose football?",
      answer: { type: "numeric", value: 11, unit: "learners" },
      steps: [
        {
          working: "28 - 17.",
          reasoning:
            "Find the difference between the two bar values to answer how many more.",
          marks: "M1",
        },
        {
          working: "28 - 17 = 11.",
          reasoning: "Eleven more learners chose football than netball.",
          marks: "A1",
        },
      ],
      finalAnswer: "11 learners",
    },
    {
      key: "g5-data-bar-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A bar graph shows the number of bags of maize sold at a market: Monday 18, Tuesday 24, Wednesday 15 and Thursday 27. Find the total number of bags sold and the difference between the greatest and least daily sales.",
      answer: {
        type: "text",
        accepted: [
          "84 bags total; 12 bags difference",
          "84; 12",
          "84 bags and 12 bags",
        ],
      },
      steps: [
        {
          working: "18 + 24 + 15 + 27.",
          reasoning: "Add the value of each day's bar to find total sales.",
          marks: "M1",
        },
        {
          working: "18 + 24 + 15 + 27 = 84 bags.",
          reasoning:
            "The four daily values together give the total for the market period.",
          marks: "A1",
        },
        {
          working: "Greatest 27 - least 15 = 12 bags.",
          reasoning:
            "Subtract the smallest daily bar value from the greatest to find the difference.",
          marks: "B1",
        },
      ],
      finalAnswer: "84 bags in total; the difference is 12 bags.",
    },
  ],
});

export const dataHandling: StrandSeed = {
  slug: "data-handling",
  title: "Data handling",
  subStrands: [
    {
      slug: "tables",
      title: "Tables",
      description: "Organise and interpret data in simple frequency tables.",
      concepts: [tables],
    },
    {
      slug: "bar-graphs",
      title: "Bar graphs",
      description:
        "Read and interpret bar graphs using axes, labels and scales.",
      concepts: [barGraphs],
    },
  ],
};
