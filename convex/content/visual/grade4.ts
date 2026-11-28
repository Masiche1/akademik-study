import type { GradeExtras } from "../types.ts";
import { makeConcept, p, rect, s, vq } from "./_helpers.ts";

const gridArea = makeConcept({
  slug: "area-and-perimeter-on-a-grid",
  title: "Area and perimeter on a square grid",
  summary:
    "Count squares to find area and count unit edges around a shape to find perimeter.",
  lesson: {
    objectives: [
      "Find the area of a shape by counting squares",
      "Find the perimeter by counting the edges around a shape",
      "Tell the difference between area and perimeter",
    ],
    explanation: [
      "Area is the amount of surface a shape covers. On a square grid, each small square is 1 square unit, so we count the squares inside the shape.",
      "Perimeter is the distance all the way around the outside of a shape. On a grid, count the edges of the squares along the border, going right round until you get back to the start.",
      "For a rectangle you can multiply instead of counting: area $=$ length $\\times$ width, and perimeter $=$ length $+$ width $+$ length $+$ width.",
    ],
    keyFacts: [
      {
        title: "Area",
        statement:
          "Count the squares inside. Units: square units, e.g. $\\mathrm{cm}^2$.",
      },
      {
        title: "Perimeter",
        statement: "Count the edges around the outside. Units: units, e.g. cm.",
      },
      {
        title: "Rectangle",
        statement: "Area $=l\\times w$; perimeter $=2(l+w)$.",
      },
    ],
    workedExample: {
      problem:
        "The shaded rectangle is 4 squares long and 3 squares wide. Each square is 1 cm by 1 cm. Find its area and perimeter.",
      diagram: {
        type: "squareGrid",
        rows: 5,
        cols: 7,
        shaded: [rect(1, 1, 4, 3)],
        unitLabel: "Each square is 1 cm by 1 cm",
      },
      steps: [
        "Area: $4\\times3=12$ squares.",
        "Perimeter: $4+3+4+3=14$ edges.",
      ],
      answer: "Area $12\\ \\mathrm{cm}^2$, perimeter 14 cm",
    },
    commonMistakes: [
      "Counting the squares along the edge instead of the edges themselves for perimeter",
      "Forgetting to count the inside squares for area",
      "Writing cm for area instead of square cm",
    ],
    realLifeLink: "Tiling a floor uses area; fencing a shamba uses perimeter.",
    diagrams: [
      {
        type: "squareGrid",
        rows: 4,
        cols: 8,
        shaded: [rect(1, 1, 3, 2), rect(1, 5, 2, 2)],
        caption:
          "Count the squares inside each shape: the left has area 6, the right has area 4.",
      },
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Area",
      statement: "The number of unit squares that cover a shape.",
    },
    {
      kind: "definition",
      title: "Perimeter",
      statement: "The total length of the boundary of a shape.",
    },
    {
      kind: "formula",
      title: "Rectangle",
      statement: "Area $=l\\times w$, perimeter $=2(l+w)$.",
    },
  ],
  questions: [
    vq({
      key: "v4-grid-1",
      difficulty: "foundation",
      prompt:
        "Each square is 1 cm by 1 cm. What is the area of the shaded rectangle?",
      diagram: {
        type: "squareGrid",
        rows: 5,
        cols: 7,
        shaded: [rect(1, 1, 5, 2)],
        unitLabel: "Each square is 1 cm by 1 cm",
      },
      answer: { type: "numeric", value: 10, unit: "cm²" },
      finalAnswer: "$10\\ \\mathrm{cm}^2$",
      steps: [
        s(
          "5 squares long, 2 squares wide",
          "Read the sides from the grid.",
          "M1",
        ),
        s("$5\\times2=10$", "Count or multiply.", "A1"),
      ],
    }),
    vq({
      key: "v4-grid-2",
      difficulty: "standard",
      prompt:
        "Each square is 1 cm by 1 cm. What is the perimeter of the shaded rectangle?",
      diagram: {
        type: "squareGrid",
        rows: 6,
        cols: 8,
        shaded: [rect(1, 2, 4, 3)],
        unitLabel: "Each square is 1 cm by 1 cm",
      },
      answer: { type: "numeric", value: 14, unit: "cm" },
      finalAnswer: "14 cm",
      steps: [
        s("Length 4 cm, width 3 cm", "Read the sides from the grid.", "M1"),
        s("$4+3+4+3=14$", "Add all four sides.", "A1"),
      ],
      notes: ["12 is the area, not the perimeter."],
    }),
    vq({
      key: "v4-grid-3",
      difficulty: "standard",
      prompt:
        "The shaded L-shape is made of two rectangles. Each square is 1 cm by 1 cm. What is its area?",
      diagram: {
        type: "squareGrid",
        rows: 6,
        cols: 7,
        shaded: [rect(1, 1, 2, 4), rect(3, 3, 3, 2)],
        unitLabel: "Each square is 1 cm by 1 cm",
      },
      answer: { type: "numeric", value: 14, unit: "cm²" },
      finalAnswer: "$14\\ \\mathrm{cm}^2$",
      steps: [
        s("Tall part: $2\\times4=8$", "First rectangle.", "M1"),
        s("Bottom part: $3\\times2=6$", "Second rectangle.", "M1"),
        s("$8+6=14$", "Add the parts.", "A1"),
      ],
    }),
    vq({
      key: "v4-grid-4",
      difficulty: "advanced",
      prompt:
        "Which shaded shape has the larger perimeter, and by how many cm? Each square is 1 cm by 1 cm. Enter the difference.",
      diagram: {
        type: "squareGrid",
        rows: 5,
        cols: 10,
        shaded: [rect(1, 1, 3, 3), rect(2, 5, 4, 1)],
        unitLabel: "Each square is 1 cm by 1 cm",
      },
      answer: { type: "numeric", value: 2, unit: "cm" },
      finalAnswer:
        "The square has the larger perimeter by 2 cm (12 cm against 10 cm)",
      steps: [
        s("Square: $3+3+3+3=12$", "Perimeter of the 3 by 3 square.", "B1"),
        s(
          "Rectangle: $4+1+4+1=10$",
          "Perimeter of the 4 by 1 rectangle.",
          "B1",
        ),
        s("$12-10=2$", "Find the difference.", "B1"),
      ],
    }),
  ],
});

const angleTypes = makeConcept({
  slug: "recognising-angles-in-diagrams",
  title: "Recognising angles in diagrams",
  summary:
    "Name right, acute, obtuse and straight angles by looking at their size.",
  lesson: {
    objectives: [
      "Recognise a right angle",
      "Tell acute and obtuse angles apart",
      "Recognise a straight angle",
    ],
    explanation: [
      "An angle is the amount of turn between two lines that meet at a point called the vertex.",
      "A right angle is a quarter turn, $90^\\circ$, like the corner of a book. We mark it with a small square.",
      "An acute angle is smaller than a right angle. An obtuse angle is bigger than a right angle but smaller than a straight line. A straight angle is half a turn, $180^\\circ$.",
    ],
    keyFacts: [
      { title: "Acute", statement: "Less than $90^\\circ$." },
      { title: "Right", statement: "Exactly $90^\\circ$." },
      { title: "Obtuse", statement: "Between $90^\\circ$ and $180^\\circ$." },
      { title: "Straight", statement: "Exactly $180^\\circ$." },
    ],
    workedExample: {
      problem: "What type of angle is shown?",
      diagram: {
        type: "geometry",
        points: [p("O", 0, 0, "s"), p("A", 4, 0, "e"), p("B", -2, 3, "n")],
        segments: [
          { from: "O", to: "A" },
          { from: "O", to: "B" },
        ],
        angles: [{ vertex: "O", from: "A", to: "B" }],
      },
      steps: [
        "The opening is wider than the corner of a book.",
        "It is less than a straight line.",
      ],
      answer: "Obtuse",
    },
    commonMistakes: [
      "Judging an angle by the length of its arms",
      "Calling a right angle acute",
      "Forgetting that the square mark means exactly $90^\\circ$",
    ],
    realLifeLink:
      "Builders check right angles at the corners of houses; a door opens through acute and obtuse angles.",
    diagrams: [
      {
        type: "geometry",
        caption: "A right angle is marked with a small square.",
        points: [p("O", 0, 0, "sw"), p("A", 4, 0, "e"), p("B", 0, 4, "n")],
        segments: [
          { from: "O", to: "A" },
          { from: "O", to: "B" },
        ],
        angles: [{ vertex: "O", from: "A", to: "B", right: true }],
      },
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Right angle",
      statement: "A quarter turn, $90^\\circ$.",
    },
    {
      kind: "definition",
      title: "Acute and obtuse",
      statement:
        "Acute $<90^\\circ$; obtuse is between $90^\\circ$ and $180^\\circ$.",
    },
  ],
  questions: [
    vq({
      key: "v4-ang-1",
      difficulty: "foundation",
      prompt: "What type of angle is marked in the diagram?",
      diagram: {
        type: "geometry",
        points: [p("O", 0, 0, "sw"), p("A", 4, 0, "e"), p("B", 3, 2.2, "ne")],
        segments: [
          { from: "O", to: "A" },
          { from: "O", to: "B" },
        ],
        angles: [{ vertex: "O", from: "A", to: "B" }],
      },
      answer: {
        type: "mcq",
        options: ["Acute", "Right", "Obtuse", "Straight"],
        correctIndex: 0,
      },
      finalAnswer: "Acute",
      steps: [
        s(
          "The angle is smaller than a right angle",
          "Compare with a quarter turn.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v4-ang-2",
      difficulty: "foundation",
      prompt: "What type of angle is marked at B?",
      diagram: {
        type: "geometry",
        points: [p("A", 0, 4, "nw"), p("B", 0, 0, "sw"), p("C", 5, 0, "se")],
        polygons: [{ points: ["A", "B", "C"] }],
        angles: [{ vertex: "B", from: "C", to: "A", right: true }],
      },
      answer: {
        type: "mcq",
        options: ["Acute", "Right", "Obtuse", "Straight"],
        correctIndex: 1,
      },
      finalAnswer: "Right angle",
      steps: [
        s(
          "The small square marks a right angle",
          "Convention for $90^\\circ$.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v4-ang-3",
      difficulty: "standard",
      prompt: "How many right angles does this rectangle have?",
      diagram: {
        type: "geometry",
        points: [
          p("A", 0, 0, "sw"),
          p("B", 6, 0, "se"),
          p("C", 6, 3, "ne"),
          p("D", 0, 3, "nw"),
        ],
        polygons: [{ points: ["A", "B", "C", "D"] }],
        angles: [
          { vertex: "A", from: "B", to: "D", right: true },
          { vertex: "B", from: "C", to: "A", right: true },
          { vertex: "C", from: "D", to: "B", right: true },
          { vertex: "D", from: "A", to: "C", right: true },
        ],
      },
      answer: { type: "numeric", value: 4 },
      finalAnswer: "4",
      steps: [
        s(
          "Each corner is marked with a square",
          "Every corner of a rectangle is a right angle.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v4-ang-4",
      difficulty: "advanced",
      prompt: "In the triangle, which angle is obtuse?",
      diagram: {
        type: "geometry",
        points: [p("P", 0, 0, "sw"), p("Q", 7, 0, "se"), p("R", 1.5, 2, "n")],
        polygons: [{ points: ["P", "Q", "R"] }],
        angles: [
          { vertex: "P", from: "Q", to: "R" },
          { vertex: "Q", from: "R", to: "P" },
          { vertex: "R", from: "P", to: "Q" },
        ],
      },
      answer: {
        type: "mcq",
        options: ["Angle P", "Angle Q", "Angle R", "None of them"],
        correctIndex: 2,
      },
      finalAnswer: "Angle R",
      steps: [
        s(
          "The angle at R opens wider than a right angle",
          "Compare each angle with a quarter turn.",
          "B1",
        ),
        s(
          "P and Q are acute",
          "A triangle can have at most one obtuse angle.",
          "B1",
        ),
      ],
    }),
  ],
});

const barGraphs = makeConcept({
  slug: "reading-bar-graphs-visually",
  title: "Reading values from bar graphs",
  summary: "Read the height of each bar against the scale and compare bars.",
  lesson: {
    objectives: [
      "Read a value from a bar graph using the scale",
      "Find the most and least popular items",
      "Find differences and totals from a bar graph",
    ],
    explanation: [
      "A bar graph shows data using bars. The taller the bar, the bigger the number.",
      "Read across from the top of a bar to the scale on the side. Check how much each line on the scale stands for before you read.",
      "To compare, subtract the smaller bar from the bigger bar. To find a total, add all the bars.",
    ],
    keyFacts: [
      {
        title: "Scale",
        statement: "Check the step between the numbers on the side axis.",
      },
      { title: "Most popular", statement: "The tallest bar." },
    ],
    workedExample: {
      problem:
        "The bar graph shows the fruit learners in Class 4 like. How many more learners like mangoes than oranges?",
      diagram: {
        type: "barChart",
        categories: ["Mango", "Orange", "Banana", "Pawpaw"],
        values: [12, 6, 8, 4],
        yStep: 2,
        xLabel: "Fruit",
        yLabel: "Learners",
      },
      steps: ["Mango bar: 12.", "Orange bar: 6.", "$12-6=6$."],
      answer: "6 more learners",
    },
    commonMistakes: [
      "Assuming each line on the scale is 1",
      "Reading the bar from the bottom edge of the label",
      "Adding when the question asks for a difference",
    ],
    realLifeLink:
      "Schools use bar graphs to show attendance, and shops use them to show sales.",
  },
  principles: [
    {
      kind: "convention",
      title: "Reading a bar",
      statement: "Read across from the top of the bar to the vertical scale.",
    },
  ],
  questions: [
    vq({
      key: "v4-bar-1",
      difficulty: "foundation",
      prompt:
        "The graph shows how learners travel to school. Which way is the most popular?",
      diagram: {
        type: "barChart",
        categories: ["Walk", "Bus", "Bicycle", "Matatu"],
        values: [14, 8, 4, 10],
        yStep: 2,
        xLabel: "Way of travel",
        yLabel: "Learners",
      },
      answer: {
        type: "mcq",
        options: ["Walk", "Bus", "Bicycle", "Matatu"],
        correctIndex: 0,
      },
      finalAnswer: "Walk",
      steps: [
        s(
          "The Walk bar is the tallest",
          "Most popular means the greatest value.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v4-bar-2",
      difficulty: "standard",
      prompt: "How many learners travel by matatu?",
      diagram: {
        type: "barChart",
        categories: ["Walk", "Bus", "Bicycle", "Matatu"],
        values: [14, 8, 4, 10],
        yStep: 2,
        xLabel: "Way of travel",
        yLabel: "Learners",
      },
      answer: { type: "numeric", value: 10 },
      finalAnswer: "10",
      steps: [
        s(
          "Read across from the top of the Matatu bar",
          "Each line on the scale is 2.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "v4-bar-3",
      difficulty: "standard",
      prompt:
        "The graph shows bags of maize sold each day. How many bags were sold altogether?",
      diagram: {
        type: "barChart",
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [15, 20, 10, 25, 30],
        yStep: 5,
        xLabel: "Day",
        yLabel: "Bags",
      },
      answer: { type: "numeric", value: 100 },
      finalAnswer: "100 bags",
      steps: [
        s("15, 20, 10, 25, 30", "Read each bar; each line is 5.", "M1"),
        s("$15+20+10+25+30=100$", "Add all the bars.", "A1"),
      ],
    }),
    vq({
      key: "v4-bar-4",
      difficulty: "advanced",
      prompt:
        "Using the same maize graph, how many more bags were sold on Friday than on Wednesday?",
      diagram: {
        type: "barChart",
        categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [15, 20, 10, 25, 30],
        yStep: 5,
        xLabel: "Day",
        yLabel: "Bags",
      },
      answer: { type: "numeric", value: 20 },
      finalAnswer: "20 bags",
      steps: [
        s("Friday 30, Wednesday 10", "Read both bars.", "M1"),
        s("$30-10=20$", "Subtract.", "A1"),
      ],
    }),
  ],
});

const clocks = makeConcept({
  slug: "reading-analogue-clocks",
  title: "Reading analogue clocks",
  summary: "Tell the time from the hour and minute hands of a clock face.",
  lesson: {
    objectives: [
      "Read the hour from the short hand",
      "Read the minutes from the long hand",
      "Find how long it is between two times",
    ],
    explanation: [
      "A clock has a short hand for hours and a long hand for minutes. The long hand moves 5 minutes from one number to the next.",
      "When the long hand points at 12 it is 'o'clock'. At 3 it is quarter past, at 6 it is half past, and at 9 it is quarter to the next hour.",
      "The short hand moves slowly between numbers. At half past 4 it is halfway between 4 and 5.",
    ],
    keyFacts: [
      { title: "Minute hand", statement: "Each number is 5 minutes." },
      { title: "Hour", statement: "60 minutes." },
    ],
    workedExample: {
      problem: "What time does the clock show?",
      diagram: { type: "clock", hours: 3, minutes: 30 },
      steps: [
        "The long hand points at 6: 30 minutes.",
        "The short hand is between 3 and 4.",
      ],
      answer: "Half past 3 (3:30)",
    },
    commonMistakes: [
      "Mixing up the hour and minute hands",
      "Reading the number the minute hand points to as minutes (e.g. 6 as 6 minutes)",
      "Reading the next hour when the hour hand is only past halfway",
    ],
    realLifeLink:
      "Knowing the time helps you catch the school bus and plan your day.",
  },
  principles: [
    {
      kind: "convention",
      title: "Clock hands",
      statement:
        "Short hand shows hours; long hand shows minutes, 5 minutes per number.",
    },
  ],
  questions: [
    vq({
      key: "v4-clk-1",
      difficulty: "foundation",
      prompt: "What time does the clock show?",
      diagram: { type: "clock", hours: 7, minutes: 0 },
      answer: {
        type: "mcq",
        options: ["12 o'clock", "7 o'clock", "Half past 7", "Quarter past 7"],
        correctIndex: 1,
      },
      finalAnswer: "7 o'clock",
      steps: [s("Long hand at 12, short hand at 7", "O'clock time.", "B1")],
    }),
    vq({
      key: "v4-clk-2",
      difficulty: "standard",
      prompt: "What time does the clock show?",
      diagram: { type: "clock", hours: 9, minutes: 15 },
      answer: {
        type: "mcq",
        options: ["Quarter to 9", "Quarter past 9", "Quarter past 3", "9:03"],
        correctIndex: 1,
      },
      finalAnswer: "Quarter past 9 (9:15)",
      steps: [
        s("Long hand at 3: 15 minutes", "$3\\times5=15$.", "B1"),
        s("Short hand just past 9", "The hour.", "B1"),
      ],
    }),
    vq({
      key: "v4-clk-3",
      difficulty: "standard",
      prompt: "How many minutes past 2 does the clock show?",
      diagram: { type: "clock", hours: 2, minutes: 40 },
      answer: { type: "numeric", value: 40, unit: "minutes" },
      finalAnswer: "40 minutes past 2 (2:40)",
      steps: [
        s("Long hand at 8", "Read the minute hand.", "M1"),
        s("$8\\times5=40$", "Each number is 5 minutes.", "A1"),
      ],
    }),
    vq({
      key: "v4-clk-4",
      difficulty: "advanced",
      prompt:
        "The clock shows when a lesson started. The lesson lasted 35 minutes. At how many minutes past 11 did it end?",
      diagram: { type: "clock", hours: 11, minutes: 10 },
      answer: { type: "numeric", value: 45, unit: "minutes" },
      finalAnswer: "11:45 (quarter to 12)",
      steps: [
        s("Start: 11:10", "Long hand at 2.", "B1"),
        s("$10+35=45$", "Add the minutes.", "M1"),
        s("11:45", "End time.", "A1"),
      ],
    }),
  ],
});

/** Grade 4 visual practice: grids, angles, bar graphs and clocks. */
export const visual4: GradeExtras = {
  measurement: { concepts: { area: [gridArea], time: [clocks] } },
  geometry: { concepts: { angles: [angleTypes] } },
  "data-handling": { concepts: { "bar-graphs": [barGraphs] } },
};
