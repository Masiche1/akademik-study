import type { ConceptSeed, GradeExtras, QuestionSeed } from "../../types.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];

const principle = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const question = (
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

const linesInEnvironment: ConceptSeed = {
  slug: "drawing-parallel-and-perpendicular-lines",
  title: "Drawing parallel and perpendicular lines",
  summary:
    "Draw and identify parallel and perpendicular line pairs using a ruler and a right-angle corner.",
  lesson: {
    objectives: [
      "Identify parallel and perpendicular lines in familiar objects",
      "Draw a pair of parallel lines with a ruler",
      "Draw a pair of perpendicular lines that meet at a right angle",
    ],
    explanation: [
      "Parallel lines stay the same distance apart and do not meet. To draw them, use a ruler to make one straight line, then draw a second straight line beside it so the gap is equal all along. Ruled exercise-book lines are a familiar example.",
      "Perpendicular lines meet at a right angle. A right angle can be checked using the square corner of a set square, book or paper. Draw one straight line, then use the corner as a guide to draw a second line crossing it at the square corner.",
      "A pair of lines is not perpendicular just because it crosses. Check that the crossing angle is a right angle. In the environment, window frames and door corners often show perpendicular lines, while opposite sides of a rectangular board are parallel.",
    ],
    keyFacts: [
      {
        title: "Parallel",
        statement:
          "Parallel lines remain the same distance apart and do not meet.",
      },
      {
        title: "Perpendicular",
        statement: "Perpendicular lines meet at a right angle.",
      },
      {
        title: "Checking a right angle",
        statement:
          "Use a set-square corner or the square corner of a sheet of paper as a reference.",
      },
    ],
    workedExample: {
      problem:
        "How would you draw two perpendicular lines and check that they are perpendicular?",
      steps: [
        "Draw a straight line using a ruler.",
        "Place the square corner of a set square on the line and draw another line along its other edge.",
        "Check that the lines meet exactly at the square corner.",
      ],
      answer:
        "Draw two straight lines meeting at a right angle, checked with a set square.",
    },
    commonMistakes: [
      "Drawing lines that cross but do not make a right angle and calling them perpendicular",
      "Drawing parallel lines that gradually get closer together",
      "Using a freehand crooked line when a ruler is required",
    ],
    realLifeLink:
      "Learners can find parallel lines on ruled paper and perpendicular lines at the corners of desks, windows and classroom boards.",
  },
  questions: [
    question(
      "g4xb-geo-lines-draw-1",
      "foundation",
      1,
      "The opposite long edges of a rectangular desk stay the same distance apart. What type of lines do they show?",
      {
        type: "mcq",
        options: [
          "Curved",
          "Parallel",
          "Perpendicular",
          "Intersecting at a right angle",
        ],
        correctIndex: 1,
      },
      [
        principle(
          "definition",
          "Parallel lines",
          "Parallel lines stay the same distance apart and do not meet.",
        ),
      ],
      [
        {
          working: "The opposite desk edges keep a constant gap.",
          reasoning: "This is the defining property of parallel lines.",
          marks: "B1",
        },
      ],
      "Parallel lines",
    ),
    question(
      "g4xb-geo-lines-draw-2",
      "standard",
      2,
      "Name the tool or corner you can use to check that two drawn lines meet at a right angle.",
      {
        type: "text",
        accepted: [
          "set square",
          "a set square",
          "square corner of a book",
          "corner of a sheet of paper",
        ],
      },
      [
        principle(
          "convention",
          "Right-angle checking",
          "A known square corner can be placed against a pair of lines to check for a right angle.",
        ),
      ],
      [
        {
          working: "Use a set square or another square corner as a reference.",
          reasoning: "The tool's corner has the same size as a right angle.",
          marks: "M1",
        },
        {
          working: "For example, a set square.",
          reasoning:
            "If the line pair matches the square corner, they meet at a right angle.",
          marks: "A1",
        },
      ],
      "A set square (or another square corner)",
    ),
    question(
      "g4xb-geo-lines-draw-3",
      "standard",
      2,
      "A ruler is used to draw two straight lines that cross. Their crossing is not the same shape as a book corner. Are the lines perpendicular? Give a reason.",
      {
        type: "text",
        accepted: [
          "No; they do not meet at a right angle",
          "No, because the crossing is not a right angle",
          "No; perpendicular lines must meet at a right angle",
        ],
      },
      [
        principle(
          "definition",
          "Perpendicular lines",
          "Perpendicular lines meet at a right angle.",
        ),
      ],
      [
        {
          working: "The crossing does not match a book's square corner.",
          reasoning: "A book corner is a reference for a right angle.",
          marks: "M1",
        },
        {
          working: "The lines are not perpendicular.",
          reasoning:
            "Crossing alone is not sufficient; the angle must be right.",
          marks: "A1",
        },
      ],
      "No; they are not perpendicular because they do not meet at a right angle.",
    ),
    question(
      "g4xb-geo-lines-draw-4",
      "advanced",
      3,
      "Describe how to draw a pair of parallel lines and a pair of perpendicular lines, and name one familiar example of each.",
      {
        type: "text",
        accepted: [
          "Draw two straight lines equally far apart for parallel, like ruled paper; draw two lines meeting at a square corner for perpendicular, like a window corner",
          "Parallel: same gap, ruled lines; perpendicular: right angle, book corner",
        ],
      },
      [
        principle(
          "definition",
          "Parallel lines",
          "Parallel lines stay the same distance apart and do not meet.",
        ),
        principle(
          "definition",
          "Perpendicular lines",
          "Perpendicular lines meet at a right angle.",
        ),
      ],
      [
        {
          working:
            "For parallel lines, draw two straight lines with an equal gap throughout; an example is ruled paper.",
          reasoning:
            "Keeping the gap equal preserves the defining property of parallel lines.",
          marks: "M1",
        },
        {
          working:
            "For perpendicular lines, draw two straight lines crossing at a square corner; an example is a window corner.",
          reasoning: "A square corner shows the required right angle.",
          marks: "M1",
        },
        {
          working: "Both descriptions and examples are provided.",
          reasoning:
            "The method and familiar example distinguish the two line relationships.",
          marks: "A1",
        },
      ],
      "Parallel: equal gap, like ruled lines; perpendicular: right-angle crossing, like a window corner.",
    ),
  ],
};

const angleComparison: ConceptSeed = {
  slug: "classifying-angles-by-comparison",
  title: "Classifying angles by comparison",
  summary:
    "Compare angles with a right angle to distinguish acute, right and obtuse turns without relying on orientation.",
  lesson: {
    objectives: [
      "Use a right angle as a comparison benchmark",
      "Classify acute, right and obtuse angles",
      "Explain why rotating an angle does not change its type",
    ],
    explanation: [
      "A right angle is the square-corner turn seen at the corner of a book. It is a useful benchmark for comparing other angles, even when no protractor is used.",
      "An acute angle is smaller than a right angle. A right angle is equal to the benchmark. An obtuse angle is wider than a right angle but smaller than a straight angle. Compare the opening between the arms, not the length of the arms.",
      "An angle may point in any direction and keep the same size. Turn or rotate the page if needed, then compare its opening with a right-angle corner. This helps avoid classifying an angle by its position on the page.",
    ],
    keyFacts: [
      {
        title: "Acute",
        statement: "An acute angle is smaller than a right angle.",
      },
      {
        title: "Right",
        statement:
          "A right angle equals the square corner of a book or set square.",
      },
      {
        title: "Obtuse",
        statement:
          "An obtuse angle is greater than a right angle but less than a straight angle.",
      },
    ],
    workedExample: {
      problem:
        "A gate opens to an angle wider than the square corner of a book but less than a straight line. Classify the angle.",
      steps: [
        "Compare the gate opening with the book's square corner.",
        "The opening is wider than a right angle and less than a straight angle.",
        "An angle in this range is obtuse.",
      ],
      answer: "An obtuse angle",
    },
    commonMistakes: [
      "Classifying by how long the arms are rather than by the opening",
      "Thinking a rotated right angle stops being a right angle",
      "Calling every angle larger than a right angle a straight angle",
    ],
    realLifeLink:
      "Door openings, clock hands and road turns can be compared with the square corner of a book.",
  },
  questions: [
    question(
      "g4xb-geo-angle-compare-1",
      "foundation",
      1,
      "An angle is smaller than the square corner of a book. What type of angle is it?",
      {
        type: "mcq",
        options: ["Acute", "Right", "Obtuse", "Straight"],
        correctIndex: 0,
      },
      [
        principle(
          "definition",
          "Acute angle",
          "An acute angle is smaller than a right angle.",
        ),
      ],
      [
        {
          working: "The angle is smaller than a square-corner reference.",
          reasoning:
            "A square corner is a right angle, and a smaller angle is acute.",
          marks: "B1",
        },
      ],
      "An acute angle",
    ),
    question(
      "g4xb-geo-angle-compare-2",
      "standard",
      2,
      "An angle is equal to a square corner and is drawn pointing downwards. What type of angle is it?",
      { type: "text", accepted: ["right angle", "right", "a right angle"] },
      [
        principle(
          "property",
          "Angle orientation",
          "Rotating an angle changes its direction on the page but not its size or classification.",
        ),
      ],
      [
        {
          working: "The angle equals a square corner.",
          reasoning: "A square corner is a right angle.",
          marks: "M1",
        },
        {
          working: "It is a right angle.",
          reasoning: "Pointing downwards does not change the angle's size.",
          marks: "A1",
        },
      ],
      "A right angle",
    ),
    question(
      "g4xb-geo-angle-compare-3",
      "standard",
      2,
      "A pair of scissors opens wider than a right angle but not as far as a straight line. Classify the opening.",
      {
        type: "mcq",
        options: ["Acute", "Right", "Obtuse", "A full turn"],
        correctIndex: 2,
      },
      [
        principle(
          "definition",
          "Obtuse angle",
          "An obtuse angle is greater than a right angle and less than a straight angle.",
        ),
      ],
      [
        {
          working:
            "The opening is greater than a right angle and less than a straight angle.",
          reasoning: "The prompt states both boundaries of the obtuse range.",
          marks: "M1",
        },
        {
          working: "It is obtuse.",
          reasoning: "An angle within that range is classified as obtuse.",
          marks: "A1",
        },
      ],
      "An obtuse angle",
    ),
    question(
      "g4xb-geo-angle-compare-4",
      "advanced",
      3,
      "Angle A is smaller than a right angle. Angle B is larger than a right angle but smaller than a straight angle. Name each angle and state which one is larger.",
      {
        type: "text",
        accepted: [
          "A is acute; B is obtuse; B is larger",
          "acute, obtuse; B",
          "A acute, B obtuse, so B is larger",
        ],
      },
      [
        principle(
          "definition",
          "Acute angle",
          "An acute angle is smaller than a right angle.",
        ),
        principle(
          "definition",
          "Obtuse angle",
          "An obtuse angle is greater than a right angle and less than a straight angle.",
        ),
      ],
      [
        {
          working: "A is acute; B is obtuse.",
          reasoning:
            "Classify each by its stated comparison with the right angle.",
          marks: "M1",
        },
        {
          working: "B is larger than A.",
          reasoning:
            "Every obtuse angle is greater than a right angle, while every acute angle is smaller than one.",
          marks: "M1",
        },
        {
          working: "A is acute, B is obtuse, and B is larger.",
          reasoning:
            "The classification and comparison follow from their positions relative to the right angle.",
          marks: "A1",
        },
      ],
      "A is acute; B is obtuse; B is larger.",
    ),
  ],
};

const shapePatterns: ConceptSeed = {
  slug: "patterns-and-tiling-with-2d-shapes",
  title: "Patterns and tiling with 2D shapes",
  summary:
    "Recognise repeating patterns and arrange familiar 2D shapes to cover a flat surface without gaps or overlaps.",
  lesson: {
    objectives: [
      "Identify the repeating unit in a simple shape pattern",
      "Continue a repeating sequence of 2D shapes",
      "Recognise when shapes tile a surface without gaps or overlaps",
    ],
    explanation: [
      "A shape pattern repeats a group of shapes in the same order. The smallest group that repeats is called the repeating unit. Find it first, then continue the same order to predict the next shape.",
      "Tiling means covering a flat surface with shapes so there are no gaps and no overlaps. Squares and rectangles can tile a surface because their straight edges fit together. Some other shapes also tile when arranged carefully.",
      "When checking a tiling, look where the corners meet and along the edges. A gap means some surface is uncovered; an overlap means part of the surface is covered twice. A pattern can repeat without being a tiling, and a tiling can use more than one shape.",
    ],
    keyFacts: [
      {
        title: "Repeating unit",
        statement:
          "A repeating unit is the smallest group of shapes that repeats in the same order.",
      },
      {
        title: "Tiling",
        statement: "A tiling covers a surface without gaps or overlaps.",
      },
      {
        title: "Shape fit",
        statement:
          "Straight sides that meet exactly can help shapes fit together to tile a surface.",
      },
    ],
    workedExample: {
      problem:
        "The pattern is square, triangle, square, triangle, square, ____. What shape comes next?",
      steps: [
        "The repeating unit is square, triangle.",
        "The last shape shown is a square, so the next shape in the unit is a triangle.",
      ],
      answer: "Triangle",
    },
    commonMistakes: [
      "Repeating only one shape when the repeating unit contains two or more",
      "Assuming any repeated pattern covers a surface without gaps",
      "Ignoring overlaps where two shapes cover the same part",
    ],
    realLifeLink:
      "Floor tiles and woven baskets in Kenya often use repeated shapes and patterns.",
  },
  questions: [
    question(
      "g4xb-geo-pattern-1",
      "foundation",
      1,
      "A shape pattern repeats: square, triangle, square, triangle, square, ____. Which shape comes next?",
      {
        type: "mcq",
        options: ["Circle", "Square", "Triangle", "Rectangle"],
        correctIndex: 2,
      },
      [
        principle(
          "principle",
          "Repeating unit",
          "In a repeating sequence, continue the repeating unit in the same order.",
        ),
      ],
      [
        {
          working: "The repeating unit is square, triangle.",
          reasoning:
            "After the square, the next shape in the unit is triangle.",
          marks: "B1",
        },
      ],
      "Triangle",
    ),
    question(
      "g4xb-geo-pattern-2",
      "standard",
      2,
      "What does it mean if square tiles cover a floor without any uncovered spaces and no tile lies on top of another?",
      {
        type: "text",
        accepted: [
          "They form a tiling",
          "a tiling",
          "the floor is tiled without gaps or overlaps",
        ],
      },
      [
        principle(
          "definition",
          "Tiling",
          "A tiling covers a flat surface completely without gaps or overlaps.",
        ),
      ],
      [
        {
          working: "The tiles cover the surface and do not overlap.",
          reasoning:
            "There are no uncovered spaces and no part is covered twice.",
          marks: "M1",
        },
        {
          working: "They form a tiling.",
          reasoning: "That is the meaning of tiling.",
          marks: "A1",
        },
      ],
      "They form a tiling.",
    ),
    question(
      "g4xb-geo-pattern-3",
      "standard",
      2,
      "A learner arranges square tiles but leaves small spaces between them. Does the arrangement tile the floor? Explain.",
      {
        type: "text",
        accepted: [
          "No, because there are gaps",
          "No; a tiling must cover the surface without gaps or overlaps",
          "No, gaps mean it is not a tiling",
        ],
      },
      [
        principle(
          "definition",
          "Tiling",
          "A tiling covers the surface without gaps or overlaps.",
        ),
      ],
      [
        {
          working: "The arrangement has uncovered spaces.",
          reasoning: "The gaps mean the surface is not completely covered.",
          marks: "M1",
        },
        {
          working: "It is not a tiling.",
          reasoning: "A tiling cannot have gaps or overlaps.",
          marks: "A1",
        },
      ],
      "No; it is not a tiling because there are gaps.",
    ),
    question(
      "g4xb-geo-pattern-4",
      "advanced",
      3,
      "A repeating design uses the unit triangle, square, square. Write the next three shapes after this sequence: triangle, square, square, triangle, square, square.",
      {
        type: "text",
        accepted: [
          "triangle, square, square",
          "triangle square square",
          "triangle; square; square",
        ],
      },
      [
        principle(
          "principle",
          "Repeating unit",
          "Repeat the given group of shapes in the same order to continue a pattern.",
        ),
      ],
      [
        {
          working: "The repeating unit is triangle, square, square.",
          reasoning: "The six shapes show the unit twice in the same order.",
          marks: "M1",
        },
        {
          working:
            "After the second unit, begin again with triangle, then square, square.",
          reasoning:
            "Continuing the repeating unit gives the next three positions.",
          marks: "M1",
        },
        {
          working: "Triangle, square, square.",
          reasoning:
            "The stated sequence is continued without changing its order.",
          marks: "A1",
        },
      ],
      "Triangle, square, square.",
    ),
  ],
};

const drawPictographs: ConceptSeed = {
  slug: "drawing-pictographs-with-a-key",
  title: "Drawing pictographs with a key",
  summary:
    "Organise category counts into a pictograph by choosing and applying a clear symbol key consistently.",
  lesson: {
    objectives: [
      "Choose a symbol key that suits a small data set",
      "Represent each category count with the correct number of symbols",
      "Include a title, category labels and a clear key",
    ],
    explanation: [
      "A pictograph displays counts using repeated pictures or symbols. Its title tells what the data show, and its category labels tell which groups are being compared. The key explains the number represented by one full symbol.",
      "Choose a key that makes the counts manageable. If all counts are multiples of 2, for example, one symbol may represent 2 items. Divide each category count by the key value to find how many symbols to draw. A half-symbol may be used only when the key and counts make it clear.",
      "Use the same symbol size and key for every category. Check each row by multiplying its number of symbols by the key value; the result should match the original count.",
    ],
    keyFacts: [
      {
        title: "Key",
        statement:
          "$\\text{number of symbols}=\\text{category count}\\div\\text{value of one symbol}$",
      },
      {
        title: "Consistency",
        statement:
          "Use the same symbol value and symbol design for every category in one pictograph.",
      },
      {
        title: "Labels",
        statement: "A pictograph needs a title, category labels and a key.",
      },
    ],
    workedExample: {
      problem:
        "Draw a text pictograph for 6 learners choosing football and 4 choosing netball, using one ball symbol for 2 learners.",
      steps: [
        "Give the display a title: Favourite sport.",
        "Use the key: one ball symbol represents 2 learners.",
        "Football: $6\\div2=3$ symbols. Netball: $4\\div2=2$ symbols.",
        "Label both categories and write the key beside the display.",
      ],
      answer:
        "Favourite sport; key: one ball symbol = 2 learners; Football: 3 symbols; Netball: 2 symbols.",
    },
    commonMistakes: [
      "Drawing one symbol for every item when the key represents more than one",
      "Using different symbol values for different categories",
      "Leaving out the key or category labels",
    ],
    realLifeLink:
      "A Grade 4 class can create a pictograph of favourite fruits or school transport choices.",
  },
  questions: [
    question(
      "g4xb-data-picto-draw-1",
      "foundation",
      1,
      "A pictograph key says one seedling symbol represents 2 seedlings. How many symbols should be drawn for 6 seedlings?",
      { type: "mcq", options: ["2", "3", "4", "6"], correctIndex: 1 },
      [
        principle(
          "formula",
          "Pictograph symbol count",
          "$\\text{symbols}=\\text{count}\\div\\text{value per symbol}$.",
        ),
      ],
      [
        {
          working: "$6\\div2=3$ symbols.",
          reasoning:
            "Each symbol stands for two seedlings, so three symbols show six.",
          marks: "B1",
        },
      ],
      "3 symbols",
    ),
    question(
      "g4xb-data-picto-draw-2",
      "standard",
      2,
      "A class has 8 learners choosing mango and 6 choosing banana. If one fruit symbol represents 2 learners, how many symbols should each category have?",
      {
        type: "text",
        accepted: [
          "Mango 4 symbols; banana 3 symbols",
          "4 mango symbols and 3 banana symbols",
          "Mango: 4; banana: 3",
        ],
      },
      [
        principle(
          "formula",
          "Pictograph symbol count",
          "Divide each category count by the number represented by one symbol.",
        ),
      ],
      [
        {
          working: "Mango: $8\\div2=4$ symbols; banana: $6\\div2=3$ symbols.",
          reasoning: "Apply the same key value separately to each category.",
          marks: "M1",
        },
        {
          working: "Mango has 4 symbols and banana has 3 symbols.",
          reasoning:
            "The symbol counts represent the original category frequencies using the stated key.",
          marks: "A1",
        },
      ],
      "Mango: 4 symbols; banana: 3 symbols.",
    ),
    question(
      "g4xb-data-picto-draw-3",
      "standard",
      2,
      "A tally survey records 5 learners choosing football and 10 choosing netball. If one symbol represents 5 learners, how many symbols are needed altogether?",
      { type: "numeric", value: 3, unit: "symbols" },
      [
        principle(
          "formula",
          "Pictograph key",
          "Find symbol counts by dividing category counts by the key value, then add the symbols used.",
        ),
      ],
      [
        {
          working:
            "Football: $5\\div5=1$ symbol; netball: $10\\div5=2$ symbols.",
          reasoning: "Apply the same key separately to each frequency.",
          marks: "M1",
        },
        {
          working: "$1+2=3$ symbols altogether.",
          reasoning:
            "Add the two category symbol counts to find the total symbols used.",
          marks: "A1",
        },
      ],
      "3 symbols altogether",
    ),
    question(
      "g4xb-data-picto-draw-4",
      "advanced",
      3,
      "A class records 12 learners choosing a matatu, 8 walking and 4 using a school bus. Write a suitable pictograph key and the number of symbols needed for each category. Include a title.",
      {
        type: "text",
        accepted: [
          "Learners' transport; key 1 symbol = 4 learners; matatu 3, walking 2, bus 1",
          "Title: School transport; key: one symbol represents 4 learners; matatu 3 symbols, walking 2, bus 1",
          "School transport: matatu 3; walking 2; bus 1; key 1 symbol = 4 learners",
        ],
      },
      [
        principle(
          "principle",
          "Pictograph design",
          "A useful key represents an equal number of items per symbol, and every category must use it consistently.",
        ),
        principle(
          "convention",
          "Display labels",
          "A pictograph should have a title, category labels and a stated key.",
        ),
      ],
      [
        {
          working: "Choose a key of 1 symbol = 4 learners.",
          reasoning:
            "All three category counts are multiples of four, so this key gives whole symbols.",
          marks: "M1",
        },
        {
          working:
            "Matatu: $12\\div4=3$; walking: $8\\div4=2$; school bus: $4\\div4=1$ symbol.",
          reasoning: "Divide each frequency by the same key value.",
          marks: "M1",
        },
        {
          working:
            "Title: School transport; key and category counts are stated.",
          reasoning:
            "The title, key and labelled category values make the pictograph interpretable.",
          marks: "A1",
        },
      ],
      "Title: School transport; key: 1 symbol = 4 learners; matatu 3 symbols, walking 2, school bus 1.",
    ),
  ],
};

const drawBarGraphs: ConceptSeed = {
  slug: "drawing-bar-graphs-from-data",
  title: "Drawing bar graphs from data",
  summary:
    "Represent category data in a bar graph with a title, labelled axes, even scale and separate bars.",
  lesson: {
    objectives: [
      "Choose a suitable even number scale for a set of counts",
      "Draw bars whose heights match category frequencies",
      "Label a bar graph so another learner can read it",
    ],
    explanation: [
      "A bar graph compares categories using rectangular bars. Write a clear title, place categories along one axis and numbers along the other. Leave spaces between bars because each bar represents a separate category.",
      "Choose an even scale that reaches at least the greatest frequency. If the largest value is 18, a scale counting in twos, fives or tens may work, provided each value can be placed accurately. The marks on the number axis must be equally spaced and labelled consistently.",
      "Draw each bar from the category axis up to its frequency. Read it back by checking where its top meets the number scale. This final check catches bars that are too tall, too short or placed over the wrong category.",
    ],
    keyFacts: [
      {
        title: "Graph labels",
        statement:
          "A bar graph needs a title and labelled category and number axes.",
      },
      {
        title: "Even scale",
        statement:
          "Equal spaces on the number axis must represent equal number intervals.",
      },
      {
        title: "Bars",
        statement:
          "Bar height represents the category frequency; separate categories have separate bars.",
      },
    ],
    workedExample: {
      problem:
        "A class records 4 learners choosing football, 6 choosing netball and 2 choosing athletics. Describe how to draw a bar graph.",
      steps: [
        "Title the graph Favourite sport.",
        "Label the category axis Football, Netball and Athletics; label the number axis Learners.",
        "Use an even scale from 0 to 6, counting in ones.",
        "Draw separate bars reaching 4, 6 and 2.",
      ],
      answer: "A labelled bar graph with bars of heights 4, 6 and 2 learners.",
    },
    commonMistakes: [
      "Using unequal spaces for equal intervals on the number axis",
      "Forgetting to leave spaces between category bars",
      "Drawing bars that do not reach the correct frequencies",
    ],
    realLifeLink:
      "Learners can graph class survey results such as favourite games, fruits or types of transport to school.",
  },
  questions: [
    question(
      "g4xb-data-bar-draw-1",
      "foundation",
      1,
      "Which information must a bar graph include so a reader knows what the data are about?",
      {
        type: "mcq",
        options: [
          "A title",
          "A photograph",
          "A story paragraph",
          "A map scale only",
        ],
        correctIndex: 0,
      },
      [
        principle(
          "convention",
          "Graph title",
          "A title tells the reader the subject of the data displayed in a graph.",
        ),
      ],
      [
        {
          working: "The graph needs a title naming its subject.",
          reasoning:
            "Without a title, a reader may not know what the bars represent.",
          marks: "B1",
        },
      ],
      "A title",
    ),
    question(
      "g4xb-data-bar-draw-2",
      "standard",
      2,
      "A survey has category counts of 2, 4 and 6 learners. If the number axis is marked 0, 2, 4, 6, what value does each equal interval represent?",
      { type: "numeric", value: 2, unit: "learners" },
      [
        principle(
          "property",
          "Even graph scale",
          "The difference between consecutive labels gives the value represented by each equal interval.",
        ),
      ],
      [
        {
          working: "$2-0=2$ learners.",
          reasoning: "The first two equally spaced labels differ by two.",
          marks: "M1",
        },
        {
          working: "Each interval represents 2 learners.",
          reasoning:
            "The same difference applies to every equal step on the scale.",
          marks: "A1",
        },
      ],
      "2 learners per interval",
    ),
    question(
      "g4xb-data-bar-draw-3",
      "standard",
      2,
      "A class survey shows 7 learners chose football and 5 chose netball. What heights should the football and netball bars reach on a scale marked in ones?",
      {
        type: "text",
        accepted: [
          "Football 7; netball 5",
          "7 learners and 5 learners",
          "Football bar to 7 and netball bar to 5",
        ],
      },
      [
        principle(
          "property",
          "Bar height",
          "Each bar reaches the number-axis value equal to its category frequency.",
        ),
      ],
      [
        {
          working: "Football frequency is 7; netball frequency is 5.",
          reasoning: "The category counts are the heights shown by the bars.",
          marks: "M1",
        },
        {
          working: "Draw football to 7 and netball to 5.",
          reasoning:
            "The scale in ones allows each bar to end at the exact count.",
          marks: "A1",
        },
      ],
      "Football bar to 7; netball bar to 5 learners.",
    ),
    question(
      "g4xb-data-bar-draw-4",
      "advanced",
      3,
      "A class planted 12 beans, 18 maize seeds and 6 tomato seeds. State a suitable even number-axis scale, the height of each bar and a suitable graph title.",
      {
        type: "text",
        accepted: [
          "Scale by 2s to 18; beans 12, maize 18, tomato 6; Seeds planted",
          "Title Seeds planted; scale 0,2,4,...,18; bars 12, 18, 6",
          "Scale in twos from 0 to 18; beans 12, maize 18, tomato 6",
        ],
      },
      [
        principle(
          "principle",
          "Suitable graph scale",
          "A number-axis scale must be evenly spaced and extend to at least the largest value.",
        ),
        principle(
          "property",
          "Bar height",
          "Each bar height equals its category frequency.",
        ),
      ],
      [
        {
          working: "Use a scale of 0, 2, 4, ... 18.",
          reasoning: "The scale is even and reaches the largest count of 18.",
          marks: "M1",
        },
        {
          working: "Beans 12; maize 18; tomato 6.",
          reasoning: "Each bar must reach its category's recorded frequency.",
          marks: "M1",
        },
        {
          working: "Title the graph Seeds planted.",
          reasoning:
            "The title communicates what the category counts represent.",
          marks: "A1",
        },
      ],
      "Use the title Seeds planted, an even scale from 0 to 18 in twos, and bars of 12, 18 and 6.",
    ),
  ],
};

const surveyCategories: ConceptSeed = {
  slug: "planning-categories-for-tally-surveys",
  title: "Planning categories for tally surveys",
  summary:
    "Set up clear, non-overlapping categories so each survey response can be recorded once and checked against the total surveyed.",
  lesson: {
    objectives: [
      "Choose categories that answer a simple survey question",
      "Make categories clear so a response belongs in one place",
      "Check that the tally total matches the number of responses collected",
    ],
    explanation: [
      "Before collecting tally data, decide what question the survey will answer and what categories can be used. For a question about how learners travel to school, categories might be walking, matatu, school bus and bicycle.",
      "Categories should be easy to understand and should not overlap. If one learner could be counted in two categories, explain which response to record, such as the main way the learner travels. Categories should also cover the possible responses so that no answer is left out.",
      "As each answer is collected, record one tally in exactly one category. At the end, add the frequencies. The total should equal the number of answers collected; if it does not, recount the marks and check whether an answer was missed or counted twice.",
    ],
    keyFacts: [
      {
        title: "Clear categories",
        statement:
          "Each response should fit one clear category and be counted once.",
      },
      {
        title: "Check the total",
        statement:
          "The sum of all category frequencies should equal the number of responses collected.",
      },
      {
        title: "Tally group",
        statement: "A complete group of tally marks represents 5 observations.",
      },
    ],
    workedExample: {
      problem:
        "A class asks 12 learners for their main way of travelling to school. The tally frequencies are walking 5, matatu 4 and school bus 3. Check the survey total.",
      steps: [
        "Add the category frequencies: $5+4+3=12$.",
        "Compare the sum with the 12 learners asked.",
        "The totals match, so every response appears to have been counted once.",
      ],
      answer: "The tally total is 12, matching the 12 learners surveyed.",
    },
    commonMistakes: [
      "Making categories that overlap, so a response could be counted twice",
      "Leaving out a likely response category",
      "Not checking the frequency total against the number of people asked",
    ],
    realLifeLink:
      "A class can plan a clear tally survey about favourite fruits, transport to school or sports before asking classmates.",
  },
  questions: [
    question(
      "g4xb-data-tally-plan-1",
      "foundation",
      1,
      "A class is surveying learners about their main way of travelling to school. Which set gives clear categories?",
      {
        type: "mcq",
        options: [
          "Walking, matatu, school bus",
          "Fast, slow, noisy",
          "Monday, short, bicycle",
          "Likes school, wears shoes, tall",
        ],
        correctIndex: 0,
      },
      [
        principle(
          "principle",
          "Survey categories",
          "Categories should describe possible answers to the survey question clearly.",
        ),
      ],
      [
        {
          working:
            "Walking, matatu and school bus are ways of travelling to school.",
          reasoning: "Each category answers the stated question directly.",
          marks: "B1",
        },
      ],
      "Walking, matatu and school bus",
    ),
    question(
      "g4xb-data-tally-plan-2",
      "standard",
      2,
      "A survey asks 15 learners to name their favourite fruit. Frequencies are mango 6, banana 5 and orange 4. Does the total match the number asked?",
      {
        type: "mcq",
        options: [
          "Yes; the total is 15",
          "No; the total is 14",
          "No; the total is 16",
          "There is no way to check",
        ],
        correctIndex: 0,
      },
      [
        principle(
          "principle",
          "Check survey frequency",
          "Add the category frequencies and compare their sum with the number of responses collected.",
        ),
      ],
      [
        {
          working: "$6+5+4=15$.",
          reasoning:
            "Adding all category frequencies gives the number of responses recorded.",
          marks: "M1",
        },
        {
          working: "The total matches 15 learners.",
          reasoning:
            "Since the sum equals the number asked, the recorded total is consistent.",
          marks: "A1",
        },
      ],
      "Yes; the total is 15.",
    ),
    question(
      "g4xb-data-tally-plan-3",
      "standard",
      2,
      "A learner records one response both under walking and under matatu. What is the problem with this tally method?",
      {
        type: "text",
        accepted: [
          "The response is counted twice",
          "One response should be tallied once in one category",
          "The categories overlap and the learner is counted twice",
        ],
      },
      [
        principle(
          "principle",
          "One response, one tally",
          "Each response should be recorded once in one clear category so the frequency total remains accurate.",
        ),
      ],
      [
        {
          working: "The same learner has been recorded in two categories.",
          reasoning: "A tally must count each response exactly once.",
          marks: "M1",
        },
        {
          working: "The response is counted twice.",
          reasoning:
            "Overlapping category recording makes the total too large and categories unclear.",
          marks: "A1",
        },
      ],
      "The response is counted twice; each learner should be tallied once.",
    ),
    question(
      "g4xb-data-tally-plan-4",
      "advanced",
      3,
      "A survey asks 20 learners for their main transport to school. Tallies show walking 7, matatu 6, school bus 4 and bicycle 2. What should the survey checker conclude, and what should be checked?",
      {
        type: "text",
        accepted: [
          "The tallies total 19, one short of 20; recount and check for a missing response",
          "19, so one response is missing; check the tallies",
          "One response may be missing or miscounted; recount the categories",
        ],
      },
      [
        principle(
          "principle",
          "Frequency total check",
          "The sum of category frequencies must equal the number of survey responses when every response is counted once.",
        ),
        principle(
          "law",
          "Addition",
          "Add all category frequencies to find their total.",
        ),
      ],
      [
        {
          working: "$7+6+4+2=19$.",
          reasoning: "Add the frequencies for every transport category.",
          marks: "M1",
        },
        {
          working: "$20-19=1$ response is unaccounted for.",
          reasoning:
            "The expected number surveyed is 20, one greater than the tally sum.",
          marks: "M1",
        },
        {
          working: "Recount and check for a missing or misrecorded response.",
          reasoning:
            "A mismatch signals that the tally record should be checked before drawing conclusions.",
          marks: "A1",
        },
      ],
      "The tally total is 19, one short of 20; recount and check for a missing or misrecorded response.",
    ),
  ],
};

export const extras: GradeExtras = {
  geometry: {
    concepts: {
      lines: [linesInEnvironment],
      angles: [angleComparison],
      "two-dimensional-shapes": [shapePatterns],
    },
  },
  "data-handling": {
    concepts: {
      "collecting-and-tallying-data": [surveyCategories],
      pictographs: [drawPictographs],
      "bar-graphs": [drawBarGraphs],
    },
  },
};
