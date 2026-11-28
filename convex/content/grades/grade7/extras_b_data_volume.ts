import type { ConceptSeed, QuestionSeed, SubStrandSeed } from "../../types.ts";

const makeQuestion = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: QuestionSeed["markscheme"]["principles"],
  steps: QuestionSeed["markscheme"]["steps"],
  finalAnswer: string,
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: {
    principles,
    steps,
    finalAnswer,
    examinerNotes: [
      "Check that the graph scale or whole-group total is used consistently.",
    ],
  },
});

const frequencyTables: ConceptSeed = {
  slug: "constructing-and-reading-frequency-tables",
  title: "Constructing and reading frequency tables",
  summary:
    "Organise observations in a frequency table and calculate totals and missing frequencies.",
  lesson: {
    objectives: [
      "Tally categorical observations accurately",
      "Record frequencies in a table",
      "Use totals to find a missing frequency",
    ],
    explanation: [
      "A frequency table lists each category and the number of observations in that category. Tally marks are grouped in fives to make counting easier: four vertical marks are crossed by the fifth mark. Each observation must be recorded once and in the correct category.",
      "The total frequency is the sum of all category counts. If the total number surveyed is known, a missing frequency can be found by subtracting the known frequencies from that total.",
      "A clear table needs a heading for each column and categories written consistently. Check that the grand total matches the number of observations collected.",
    ],
    keyFacts: [
      {
        title: "Frequency",
        statement: "Frequency is the number of observations in a category.",
      },
      {
        title: "Total frequency",
        statement:
          "Total frequency equals the sum of the frequencies in all categories.",
      },
    ],
    workedExample: {
      problem:
        "A class of 24 learners chooses football (9), netball (7), or volleyball. Find the volleyball frequency.",
      steps: [
        "Known frequency total $=9+7=16$.",
        "Volleyball frequency $=24-16=8$.",
      ],
      answer: "8 learners",
    },
    commonMistakes: [
      "Counting a tally group of five as four",
      "Leaving an observation out or counting it twice",
      "Forgetting to check that frequencies total the survey count",
    ],
    realLifeLink:
      "Schools use frequency tables to summarise attendance, transport choices and favourite activities.",
  },
  questions: [
    makeQuestion(
      "g7xb-data-freq-1",
      "foundation",
      1,
      "In a frequency table, the tally marks for one category are |||| with a diagonal line across them. What frequency do they represent?",
      { type: "mcq", options: ["4", "5", "6", "10"], correctIndex: 1 },
      [
        {
          kind: "convention",
          title: "Tally grouping",
          statement:
            "A group of four vertical tally marks crossed by a fifth mark represents five observations.",
        },
      ],
      [
        {
          working: "The crossed tally group represents 5.",
          reasoning: "The diagonal fifth mark completes the group of five.",
          marks: "B1",
        },
      ],
      "Frequency 5",
    ),
    makeQuestion(
      "g7xb-data-freq-2",
      "standard",
      2,
      "A survey records 11 learners choosing football, 8 choosing netball and 6 choosing athletics. How many learners were surveyed?",
      { type: "numeric", value: 25, unit: "learners" },
      [
        {
          kind: "principle",
          title: "Total frequency",
          statement:
            "Add frequencies for all categories to find the total number of observations.",
        },
      ],
      [
        {
          working: "$11+8+6$.",
          reasoning:
            "Each category frequency counts a separate group of learners.",
          marks: "M1",
        },
        {
          working: "$11+8+6=25$ learners.",
          reasoning: "The sum gives the total number surveyed.",
          marks: "A1",
        },
      ],
      "25 learners",
    ),
    makeQuestion(
      "g7xb-data-freq-3",
      "standard",
      2,
      "A class has 32 learners. A table shows 12 chose football, 9 netball and the rest athletics. Find the athletics frequency.",
      { type: "numeric", value: 11, unit: "learners" },
      [
        {
          kind: "principle",
          title: "Missing frequency",
          statement:
            "Subtract the known category frequencies from the total frequency.",
        },
      ],
      [
        {
          working: "Known learners $=12+9=21$.",
          reasoning: "Add the categories whose counts are known.",
          marks: "M1",
        },
        {
          working: "Athletics $=32-21=11$ learners.",
          reasoning: "The remainder of the class chose athletics.",
          marks: "A1",
        },
      ],
      "11 learners",
    ),
    makeQuestion(
      "g7xb-data-freq-4",
      "advanced",
      3,
      "A school survey of 40 learners records: walking 14, matatu 12, bicycle 5 and other transport. Find the missing frequency, then state what fraction of the learners use matatu.",
      {
        type: "text",
        accepted: ["other 9 learners; 3/10", "9 learners; 3/10", "9; 0.3"],
      },
      [
        {
          kind: "principle",
          title: "Total frequency",
          statement: "The category frequencies must sum to the total surveyed.",
        },
        {
          kind: "principle",
          title: "Fraction of a group",
          statement:
            "A fraction of a group is category frequency divided by the total frequency.",
        },
      ],
      [
        {
          working: "Known total $=14+12+5=31$; other $=40-31=9$.",
          reasoning: "Subtract the known counts from the survey total.",
          marks: "M1",
        },
        {
          working: "Matatu fraction $=\\frac{12}{40}$.",
          reasoning:
            "The numerator is the matatu count and denominator is the total surveyed.",
          marks: "M1",
        },
        {
          working: "$\\frac{12}{40}=\\frac{3}{10}$.",
          reasoning: "Divide numerator and denominator by 4 to simplify.",
          marks: "A1",
        },
      ],
      "Other transport: 9 learners; matatu users: $\\frac{3}{10}$ of the class.",
    ),
  ],
};

const lineGraphs: ConceptSeed = {
  slug: "reading-and-drawing-line-graphs",
  title: "Reading and drawing line graphs",
  summary:
    "Plot ordered data points, join them in sequence and read changes from a line graph.",
  lesson: {
    objectives: [
      "Read values from axes on a line graph",
      "Plot time-ordered data points accurately",
      "Describe increases, decreases and intervals of no change",
    ],
    explanation: [
      "A line graph is useful when data change in order, often over time. The horizontal axis usually shows time and the vertical axis shows the quantity measured. Read the scale before plotting; a labelled interval may represent more than one unit.",
      "Plot each pair of values at the correct position, then join consecutive points with straight line segments. The line makes it easier to see the pattern between observations, but it does not mean that measurements were necessarily taken at every point between them.",
      "To describe a change, compare the starting and ending values. An upward segment shows an increase, a downward segment shows a decrease, and a horizontal segment shows no change. State units and time interval when interpreting.",
    ],
    keyFacts: [
      {
        title: "Axes",
        statement:
          "The horizontal axis commonly shows the ordered variable such as time; the vertical axis shows the measured quantity.",
      },
      {
        title: "Change",
        statement:
          "An upward line shows an increase; a downward line shows a decrease.",
      },
    ],
    workedExample: {
      problem:
        "A water tank holds 10 L at 8:00, 16 L at 9:00 and 14 L at 10:00. State the change from 8:00 to 10:00.",
      steps: [
        "Starting amount = 10 L; final amount = 14 L.",
        "Change $=14-10=4$ L.",
      ],
      answer: "An increase of 4 L",
    },
    commonMistakes: [
      "Ignoring the scale on an axis",
      "Plotting a category value on the wrong axis",
      "Describing a decrease as an increase because the line is read backwards",
    ],
    realLifeLink:
      "Line graphs help track rainfall, water levels, temperatures and distance during a school trip.",
  },
  questions: [
    makeQuestion(
      "g7xb-data-line-1",
      "foundation",
      1,
      "On a line graph, the plotted quantity rises from 12 to 18. What happened to the quantity?",
      {
        type: "mcq",
        options: [
          "It increased by 6",
          "It decreased by 6",
          "It stayed the same",
          "It increased by 30",
        ],
        correctIndex: 0,
      },
      [
        {
          kind: "property",
          title: "Line graph trend",
          statement:
            "An upward line segment represents an increase in the plotted value.",
        },
      ],
      [
        {
          working: "$18-12=6$.",
          reasoning:
            "The final value is greater than the starting value, so the quantity increased by 6.",
          marks: "B1",
        },
      ],
      "It increased by 6 units",
    ),
    makeQuestion(
      "g7xb-data-line-2",
      "standard",
      2,
      "A line graph shows a school's water tank level as 38 L at 9:00 and 25 L at 11:00. By how many litres did the level decrease?",
      { type: "numeric", value: 13, unit: "L" },
      [
        {
          kind: "principle",
          title: "Decrease",
          statement:
            "A decrease is the starting value minus the smaller ending value.",
        },
      ],
      [
        {
          working: "Starting level = 38 L; ending level = 25 L.",
          reasoning: "Read both values from the graph at the stated times.",
          marks: "M1",
        },
        {
          working: "$38-25=13$ L.",
          reasoning: "The difference is the amount of water lost.",
          marks: "A1",
        },
      ],
      "13 L",
    ),
    makeQuestion(
      "g7xb-data-line-3",
      "standard",
      2,
      "A line graph shows temperatures of 18°C at 8:00, 22°C at 10:00 and 22°C at 12:00. During which interval was there no change?",
      {
        type: "text",
        accepted: [
          "10:00 to 12:00",
          "between 10 am and 12 pm",
          "from 10:00 until 12:00",
        ],
      },
      [
        {
          kind: "property",
          title: "Horizontal line segment",
          statement:
            "A horizontal line segment means the plotted value has not changed over that interval.",
        },
      ],
      [
        {
          working: "The values at 10:00 and 12:00 are both 22°C.",
          reasoning: "Compare the values at the endpoints of the interval.",
          marks: "M1",
        },
        {
          working: "No change occurred from 10:00 to 12:00.",
          reasoning: "Equal readings produce a horizontal segment.",
          marks: "A1",
        },
      ],
      "There was no change from 10:00 to 12:00.",
    ),
    makeQuestion(
      "g7xb-data-line-4",
      "advanced",
      3,
      "A matatu trip distance-from-school line graph gives: 8:00 = 0 km, 8:30 = 18 km, 9:00 = 18 km, 9:30 = 42 km. State when the vehicle was stopped, and how far it travelled from 9:00 to 9:30.",
      {
        type: "text",
        accepted: [
          "stopped from 8:30 to 9:00; travelled 24 km",
          "8:30–9:00; 24 km",
          "30 minutes; 24 km",
        ],
      },
      [
        {
          kind: "principle",
          title: "Constant value",
          statement:
            "A horizontal segment on a distance-time graph indicates no change in distance, so the vehicle is stationary.",
        },
        {
          kind: "principle",
          title: "Distance change",
          statement:
            "Distance travelled over an interval is the ending distance minus the starting distance.",
        },
      ],
      [
        {
          working: "Distance remains 18 km from 8:30 to 9:00.",
          reasoning:
            "A constant distance from school means no movement during that interval.",
          marks: "M1",
        },
        {
          working: "$42-18=24$ km.",
          reasoning: "Subtract the distance at 9:00 from the distance at 9:30.",
          marks: "M1",
        },
        {
          working: "Stopped 8:30–9:00; travelled 24 km after 9:00.",
          reasoning:
            "Combine the graph interpretation and the computed change.",
          marks: "A1",
        },
      ],
      "The vehicle stopped from 8:30 to 9:00 and travelled 24 km from 9:00 to 9:30.",
    ),
  ],
};

const pieCharts: ConceptSeed = {
  slug: "reading-pie-charts",
  title: "Reading pie charts",
  summary:
    "Interpret sectors of a pie chart as fractions or percentages of a whole data set.",
  lesson: {
    objectives: [
      "Interpret a pie chart sector as a fraction of the whole",
      "Convert between sector fraction and percentage",
      "Use a chart total to calculate category counts",
    ],
    explanation: [
      "A pie chart represents a whole data set as a circle of 360°. Each sector is a share of the whole. A sector of 90° is one quarter because $90\\div360=\\frac14$.",
      "To find the percentage represented by a sector, divide its angle by 360° and multiply by 100%. To find a category count from a sector, multiply the total number of observations by the sector fraction.",
      "All pie-chart sector angles together must add to 360°, and the category percentages must add to 100%. Use the chart's legend and read the sector angle or percentage carefully.",
    ],
    keyFacts: [
      {
        title: "Whole circle",
        statement: "A full pie chart is 360° and represents 100% of the data.",
      },
      {
        title: "Sector share",
        statement:
          "Sector fraction = sector angle $\\div360°$; category count = total $\\times$ sector fraction.",
      },
    ],
    workedExample: {
      problem:
        "In a survey of 40 learners, the music sector is 90°. How many chose music?",
      steps: [
        "Fraction $=90\\div360=\\frac14$.",
        "Music learners $=40\\times\\frac14=10$.",
      ],
      answer: "10 learners",
    },
    commonMistakes: [
      "Treating the sector angle as a percentage without dividing by 360°",
      "Forgetting the chart represents the whole group",
      "Adding a sector count to the angle rather than using a proportion",
    ],
    realLifeLink:
      "Pie charts help show how a class divides its choices among clubs, sports or transport methods.",
  },
  questions: [
    makeQuestion(
      "g7xb-data-pie-1",
      "foundation",
      1,
      "A sector in a pie chart measures 90°. What fraction of the whole circle is it?",
      {
        type: "mcq",
        options: [
          "$\\frac{1}{2}$",
          "$\\frac{1}{3}$",
          "$\\frac{1}{4}$",
          "$\\frac{1}{8}$",
        ],
        correctIndex: 2,
      },
      [
        {
          kind: "principle",
          title: "Pie chart whole",
          statement:
            "A complete pie chart represents 360° and the entire data set.",
        },
      ],
      [
        {
          working: "$90\\div360=\\frac{1}{4}$.",
          reasoning: "Compare the sector angle with the full circle angle.",
          marks: "B1",
        },
      ],
      "$\\frac{1}{4}$ of the whole",
    ),
    makeQuestion(
      "g7xb-data-pie-2",
      "standard",
      2,
      "A pie chart sector for netball measures 72°. What percentage of the learners chose netball?",
      { type: "numeric", value: 20, unit: "%" },
      [
        {
          kind: "principle",
          title: "Sector percentage",
          statement:
            "Percentage = sector angle divided by 360°, multiplied by 100%.",
        },
      ],
      [
        {
          working: "$\\frac{72}{360}\\times100\\%$.",
          reasoning:
            "The sector is 72 degrees out of the whole 360-degree circle.",
          marks: "M1",
        },
        {
          working: "$20\\%$.",
          reasoning: "$72\\div360=0.2$, which is 20 percent.",
          marks: "A1",
        },
      ],
      "20%",
    ),
    makeQuestion(
      "g7xb-data-pie-3",
      "standard",
      2,
      "A pie chart of 48 learners has an athletics sector of 120°. How many learners chose athletics?",
      { type: "numeric", value: 16, unit: "learners" },
      [
        {
          kind: "principle",
          title: "Sector count",
          statement:
            "Category count equals total observations multiplied by sector angle divided by 360°.",
        },
      ],
      [
        {
          working: "Sector fraction $=120\\div360=\\frac{1}{3}$.",
          reasoning: "The 120-degree sector is one third of a full circle.",
          marks: "M1",
        },
        {
          working: "$48\\times\\frac{1}{3}=16$ learners.",
          reasoning: "One third of the surveyed 48 learners chose athletics.",
          marks: "A1",
        },
      ],
      "16 learners",
    ),
    makeQuestion(
      "g7xb-data-pie-4",
      "advanced",
      3,
      "A pie chart shows 25% of 80 learners chose music and 30% chose drama. Find the number choosing each of these two categories and the number choosing neither music nor drama.",
      {
        type: "text",
        accepted: [
          "music 20; drama 24; neither 36",
          "20 music, 24 drama, 36 neither",
          "20; 24; 36 learners",
        ],
      },
      [
        {
          kind: "principle",
          title: "Percentage of a total",
          statement:
            "A category count is its percentage multiplied by the total, expressed as a fraction of 100.",
        },
        {
          kind: "principle",
          title: "Remaining count",
          statement:
            "The count in remaining categories is total minus the counts already identified.",
        },
      ],
      [
        {
          working: "Music: $\\frac{25}{100}\\times80=20$.",
          reasoning: "Calculate 25 percent of all 80 learners.",
          marks: "M1",
        },
        {
          working: "Drama: $\\frac{30}{100}\\times80=24$.",
          reasoning: "Calculate 30 percent of the same total.",
          marks: "M1",
        },
        {
          working: "Neither $=80-20-24=36$ learners.",
          reasoning:
            "Subtract both known category counts from the whole group.",
          marks: "A1",
        },
      ],
      "Music: 20 learners; drama: 24 learners; neither: 36 learners.",
    ),
  ],
};

const cubeCuboidVolume: ConceptSeed = {
  slug: "volume-of-cubes-and-cuboids",
  title: "Volume of cubes and cuboids",
  summary:
    "Calculate the volume of a cube or cuboid by multiplying its three perpendicular dimensions.",
  lesson: {
    objectives: [
      "Distinguish volume from area",
      "Find cube and cuboid volumes",
      "Use cubic units and consistent dimensions",
    ],
    explanation: [
      "Volume measures the three-dimensional space occupied by a solid. A cuboid can be filled with unit cubes arranged in layers. The number of cubes in one layer is length multiplied by width, and the number of layers is the height, giving $V=lwh$.",
      "A cube has equal length, width and height, so its volume is $V=s^3$. All three dimensions must be in the same unit before multiplying. The answer uses cubic units such as cm$^3$ or m$^3$.",
      "A useful check is to make sure the volume is larger than the area of one face when dimensions are whole numbers greater than one, and that three dimensions—not just two—were multiplied.",
    ],
    keyFacts: [
      { title: "Cuboid", statement: "$V=lwh$." },
      {
        title: "Cube",
        statement: "$V=s^3$. Volume is written in cubic units.",
      },
    ],
    workedExample: {
      problem:
        "A cuboid box is 8 cm long, 5 cm wide and 3 cm high. Find its volume.",
      steps: ["$V=lwh$", "$V=8\\times5\\times3=120$ cm$^3$"],
      answer: "120 cm$^3$",
    },
    commonMistakes: [
      "Multiplying only length and width, which gives area",
      "Using square units for volume",
      "Mixing centimetres and metres within the same product",
    ],
    realLifeLink:
      "Volume helps determine how much a box, classroom storage container or water tank can hold.",
  },
  questions: [
    makeQuestion(
      "g7xb-vol-cuboid-1",
      "foundation",
      1,
      "Find the volume of a cube with side length 4 cm.",
      {
        type: "mcq",
        options: ["16 cm$^3$", "48 cm$^3$", "64 cm$^3$", "12 cm$^3$"],
        correctIndex: 2,
      },
      [{ kind: "formula", title: "Cube volume", statement: "$V=s^3$." }],
      [
        {
          working: "$4\\times4\\times4=64$ cm$^3$.",
          reasoning:
            "A cube has three equal dimensions, so multiply the side by itself three times.",
          marks: "B1",
        },
      ],
      "64 cm$^3$",
    ),
    makeQuestion(
      "g7xb-vol-cuboid-2",
      "standard",
      2,
      "A cuboid storage box is 12 cm long, 8 cm wide and 5 cm high. Find its volume.",
      { type: "numeric", value: 480, unit: "cm^3" },
      [{ kind: "formula", title: "Cuboid volume", statement: "$V=lwh$." }],
      [
        {
          working: "$V=12\\times8\\times5$.",
          reasoning:
            "Multiply the three perpendicular dimensions of the cuboid.",
          marks: "M1",
        },
        {
          working: "$V=480$ cm$^3$.",
          reasoning:
            "The product is in cubic centimetres because all three dimensions are in centimetres.",
          marks: "A1",
        },
      ],
      "480 cm$^3$",
    ),
    makeQuestion(
      "g7xb-vol-cuboid-3",
      "standard",
      2,
      "A cuboid has volume 360 cm$^3$, length 10 cm and width 6 cm. Find its height.",
      { type: "numeric", value: 6, unit: "cm" },
      [
        {
          kind: "formula",
          title: "Cuboid volume",
          statement:
            "$V=lwh$; divide the volume by the product of known dimensions to find a missing dimension.",
        },
      ],
      [
        {
          working: "$h=360\\div(10\\times6)$.",
          reasoning: "Rearrange the cuboid formula to isolate height.",
          marks: "M1",
        },
        {
          working: "$h=360\\div60=6$ cm.",
          reasoning: "The missing perpendicular dimension is 6 centimetres.",
          marks: "A1",
        },
      ],
      "6 cm",
    ),
    makeQuestion(
      "g7xb-vol-cuboid-4",
      "advanced",
      3,
      "A rectangular water tank measures 1.5 m by 80 cm by 50 cm. Find its volume in cm$^3$.",
      { type: "numeric", value: 600000, unit: "cm^3" },
      [
        {
          kind: "convention",
          title: "Consistent dimensions",
          statement:
            "Convert all dimensions to the same unit before multiplying.",
        },
        { kind: "formula", title: "Cuboid volume", statement: "$V=lwh$." },
      ],
      [
        {
          working: "1.5 m $=150$ cm.",
          reasoning:
            "Convert metres to centimetres so all three dimensions match.",
          marks: "M1",
        },
        {
          working: "$V=150\\times80\\times50$.",
          reasoning: "Multiply the three dimensions of the cuboid.",
          marks: "M1",
        },
        {
          working: "$V=600,000$ cm$^3$.",
          reasoning: "Three dimensions in centimetres give cubic centimetres.",
          marks: "A1",
        },
      ],
      "600,000 cm$^3$",
    ),
  ],
};

const cubicCentimetresAndLitres: ConceptSeed = {
  slug: "converting-cubic-centimetres-and-litres",
  title: "Converting cubic centimetres and litres",
  summary:
    "Convert between cubic centimetres, millilitres and litres using equivalent capacity relationships.",
  lesson: {
    objectives: [
      "Use the relationship between cubic centimetres and millilitres",
      "Convert between millilitres and litres",
      "Convert a volume expressed in cm$^3$ to litres",
    ],
    explanation: [
      "Capacity tells how much liquid a container can hold, while volume measures three-dimensional space. For everyday metric measures, $1$ cm$^3$ occupies the same volume as $1$ mL, and $1,000$ mL make $1$ L. Therefore, $1,000$ cm$^3=1$ L.",
      "To convert cm$^3$ to litres, divide by 1,000. To convert litres to cm$^3$, multiply by 1,000. You can also convert cm$^3$ to mL first because the numbers are equal, then convert mL to litres.",
      "Keep the scale factor clear: moving from a smaller unit to a larger unit makes the number smaller. Check whether the answer is reasonable for the size of the container.",
    ],
    keyFacts: [
      {
        title: "Cubic centimetres and millilitres",
        statement: "$1$ cm$^3=1$ mL.",
      },
      { title: "Litres", statement: "$1$ L $=1,000$ mL $=1,000$ cm$^3$." },
    ],
    workedExample: {
      problem: "Convert 2,500 cm$^3$ to litres.",
      steps: ["$1,000$ cm$^3=1$ L.", "$2,500\\div1,000=2.5$ L."],
      answer: "2.5 L",
    },
    commonMistakes: [
      "Multiplying instead of dividing when converting cm$^3$ to litres",
      "Confusing cm$^2$ with cm$^3$",
      "Assuming 1 cm$^3$ equals 1 litre rather than 1 millilitre",
    ],
    realLifeLink:
      "These conversions help compare the capacity of bottles and containers labelled in litres with their dimensions in centimetres.",
  },
  questions: [
    makeQuestion(
      "g7xb-vol-convert-1",
      "foundation",
      1,
      "How many millilitres are equal to 1 cm$^3$?",
      {
        type: "mcq",
        options: ["0.001 mL", "1 mL", "100 mL", "1,000 mL"],
        correctIndex: 1,
      },
      [
        {
          kind: "convention",
          title: "Volume-capacity equivalence",
          statement: "$1$ cm$^3=1$ mL.",
        },
      ],
      [
        {
          working: "$1$ cm$^3=1$ mL.",
          reasoning:
            "A cubic centimetre and a millilitre are equivalent metric measures of volume.",
          marks: "B1",
        },
      ],
      "1 mL",
    ),
    makeQuestion(
      "g7xb-vol-convert-2",
      "standard",
      2,
      "Convert 3,600 cm$^3$ to litres.",
      { type: "numeric", value: 3.6, unit: "L" },
      [
        {
          kind: "convention",
          title: "Cubic centimetres to litres",
          statement: "$1,000$ cm$^3=1$ L.",
        },
      ],
      [
        {
          working: "$3,600\\div1,000$.",
          reasoning: "Divide by 1,000 to convert from cm$^3$ to litres.",
          marks: "M1",
        },
        {
          working: "$3,600$ cm$^3=3.6$ L.",
          reasoning: "The volume is expressed in the larger litre unit.",
          marks: "A1",
        },
      ],
      "3.6 L",
    ),
    makeQuestion(
      "g7xb-vol-convert-3",
      "standard",
      2,
      "How many cubic centimetres are equal to 1.25 L?",
      { type: "numeric", value: 1250, unit: "cm^3" },
      [
        {
          kind: "convention",
          title: "Litres to cubic centimetres",
          statement: "$1$ L $=1,000$ cm$^3$.",
        },
      ],
      [
        {
          working: "$1.25\\times1,000$.",
          reasoning: "Multiply litres by 1,000 to obtain cubic centimetres.",
          marks: "M1",
        },
        {
          working: "$1.25$ L $=1,250$ cm$^3$.",
          reasoning:
            "The equivalence gives the same volume in cubic centimetres.",
          marks: "A1",
        },
      ],
      "1,250 cm$^3$",
    ),
    makeQuestion(
      "g7xb-vol-convert-4",
      "advanced",
      3,
      "A container holds 750 cm$^3$ of juice. How many full 250 mL cups can be filled, and how much juice remains?",
      {
        type: "text",
        accepted: [
          "3 cups; 0 mL remains",
          "3 full cups; none remains",
          "3 cups and no remainder",
        ],
      },
      [
        {
          kind: "convention",
          title: "Volume-capacity equivalence",
          statement: "$1$ cm$^3=1$ mL.",
        },
        {
          kind: "principle",
          title: "Equal portions",
          statement:
            "Divide the total capacity by the capacity of one cup to find the number of equal cups.",
        },
      ],
      [
        {
          working: "750 cm$^3=750$ mL.",
          reasoning:
            "Convert the container volume to millilitres using the equivalence.",
          marks: "M1",
        },
        {
          working: "$750\\div250=3$ cups.",
          reasoning: "Divide the available juice by the volume in each cup.",
          marks: "M1",
        },
        {
          working: "Remainder $=750-3\\times250=0$ mL.",
          reasoning: "Three cups use all 750 mL, leaving none.",
          marks: "A1",
        },
      ],
      "3 full cups can be filled, with 0 mL remaining.",
    ),
  ],
};

const volumeOfLiquidContainers: ConceptSeed = {
  slug: "volume-and-capacity-of-liquid-containers",
  title: "Volume and capacity of liquid containers",
  summary:
    "Find the volume or capacity of liquid in rectangular containers and calculate changes in liquid level.",
  lesson: {
    objectives: [
      "Use base area and liquid height to calculate liquid volume",
      "Calculate capacity of a rectangular container",
      "Find liquid added, removed or remaining",
    ],
    explanation: [
      "For a rectangular container with a flat base, the volume occupied by liquid is base area multiplied by the vertical liquid depth. If the base is a rectangle, its area is length multiplied by width, so liquid volume is $lwh$ when the liquid fills a cuboid-shaped region.",
      "A container's full capacity is the volume up to its brim, but the amount of liquid inside may be less. Read the stated liquid height rather than using the container's full height when the container is partly filled.",
      "When liquid is poured in or removed, add or subtract volumes using the same units. If capacity is required in litres, use $1,000$ cm$^3=1$ L.",
    ],
    keyFacts: [
      {
        title: "Liquid in a rectangular container",
        statement: "Liquid volume = base area $\\times$ liquid depth.",
      },
      { title: "Capacity conversion", statement: "$1,000$ cm$^3=1$ L." },
    ],
    workedExample: {
      problem:
        "A rectangular tank has a base 40 cm by 25 cm and contains water to a depth of 30 cm. Find the water volume.",
      steps: [
        "Base area $=40\\times25=1,000$ cm$^2$.",
        "Water volume $=1,000\\times30=30,000$ cm$^3$.",
        "$30,000$ cm$^3=30$ L.",
      ],
      answer: "30,000 cm$^3$ or 30 L",
    },
    commonMistakes: [
      "Using the full container height instead of the water depth",
      "Using the perimeter of the base instead of its area",
      "Adding volumes expressed in different units without conversion",
    ],
    realLifeLink:
      "This method helps estimate water in a rectangular tank or measure liquid used for a school experiment.",
  },
  questions: [
    makeQuestion(
      "g7xb-vol-liquid-1",
      "foundation",
      1,
      "A rectangular container has a base area of 20 cm$^2$ and a liquid depth of 5 cm. What volume of liquid does it contain?",
      {
        type: "mcq",
        options: ["25 cm$^3$", "100 cm$^3$", "4 cm$^3$", "100 cm$^2$"],
        correctIndex: 1,
      },
      [
        {
          kind: "formula",
          title: "Liquid volume",
          statement: "Volume = base area multiplied by liquid depth.",
        },
      ],
      [
        {
          working: "$20\\times5=100$ cm$^3$.",
          reasoning: "Multiply the container base area by the liquid depth.",
          marks: "B1",
        },
      ],
      "100 cm$^3$",
    ),
    makeQuestion(
      "g7xb-vol-liquid-2",
      "standard",
      2,
      "A cuboid tank is 50 cm long and 30 cm wide. Water is 20 cm deep. Find the volume of water in cm$^3$.",
      { type: "numeric", value: 30000, unit: "cm^3" },
      [
        {
          kind: "formula",
          title: "Cuboid liquid volume",
          statement:
            "For a rectangular base, liquid volume = length $\\times$ width $\\times$ liquid depth.",
        },
      ],
      [
        {
          working: "$V=50\\times30\\times20$.",
          reasoning:
            "Use the actual water depth, not a different or unprovided tank height.",
          marks: "M1",
        },
        {
          working: "$V=30,000$ cm$^3$.",
          reasoning: "Three centimetre dimensions produce cubic centimetres.",
          marks: "A1",
        },
      ],
      "30,000 cm$^3$",
    ),
    makeQuestion(
      "g7xb-vol-liquid-3",
      "standard",
      2,
      "A tank contains 45 L of water. A family uses 12 L. How many litres remain?",
      { type: "numeric", value: 33, unit: "L" },
      [
        {
          kind: "principle",
          title: "Remaining capacity",
          statement:
            "Subtract the amount removed from the amount initially present.",
        },
      ],
      [
        {
          working: "Remaining water $=45-12$ L.",
          reasoning: "The used water is removed from the starting amount.",
          marks: "M1",
        },
        {
          working: "Remaining water $=33$ L.",
          reasoning: "The difference is the quantity still in the tank.",
          marks: "A1",
        },
      ],
      "33 L",
    ),
    makeQuestion(
      "g7xb-vol-liquid-4",
      "advanced",
      3,
      "A cuboid tank has a base 60 cm by 40 cm and is filled with water to a depth of 25 cm. Water is poured into 5 L jerrycans. How many full jerrycans can be filled, and how much water is left?",
      {
        type: "text",
        accepted: [
          "12 full jerrycans; 0 L left",
          "12 jerrycans, no water left",
          "12 full; 0 litres remaining",
        ],
      },
      [
        { kind: "formula", title: "Cuboid volume", statement: "$V=lwh$." },
        {
          kind: "convention",
          title: "Capacity conversion",
          statement: "$1,000$ cm$^3=1$ L.",
        },
        {
          kind: "principle",
          title: "Full portions",
          statement:
            "Divide the total volume by the capacity of one jerrycan; the remainder is leftover liquid.",
        },
      ],
      [
        {
          working: "$V=60\\times40\\times25=60,000$ cm$^3$.",
          reasoning:
            "The tank's liquid fills a cuboid region with the stated base and depth.",
          marks: "M1",
        },
        {
          working: "$60,000$ cm$^3=60$ L; $60\\div5=12$.",
          reasoning:
            "Convert the liquid amount into litres and divide by the capacity per jerrycan.",
          marks: "M1",
        },
        {
          working: "Remainder $=60-12\\times5=0$ L.",
          reasoning: "Twelve full jerrycans use all the available water.",
          marks: "A1",
        },
      ],
      "12 full 5 L jerrycans can be filled, with 0 L remaining.",
    ),
  ],
};

const volumeCapacitySubStrand: SubStrandSeed = {
  slug: "volume-and-capacity",
  title: "Volume and capacity",
  description:
    "Measure three-dimensional space and liquid capacity using cubes, cuboids and metric volume-capacity conversions.",
  concepts: [
    cubeCuboidVolume,
    cubicCentimetresAndLitres,
    volumeOfLiquidContainers,
  ],
};

export const dataHandlingConcepts = {
  "data-presentation-and-interpretation": [
    frequencyTables,
    lineGraphs,
    pieCharts,
  ],
} satisfies Record<string, ConceptSeed[]>;

export const measurementSubStrands = [
  volumeCapacitySubStrand,
] satisfies SubStrandSeed[];
