import type { StrandSeed } from "../../types.ts";
import { concept } from "./_shared.ts";

const length = concept({
  slug: "length-units-and-conversion",
  title: "Length: measuring and converting units",
  summary:
    "Select suitable metric units and convert between millimetres, centimetres, metres and kilometres.",
  principles: [
    {
      kind: "convention",
      title: "Metric length units",
      statement: "$10$ mm $= 1$ cm; $100$ cm $= 1$ m; $1,000$ m $= 1$ km.",
    },
    {
      kind: "principle",
      title: "Conversion",
      statement:
        "Convert to a smaller unit by multiplying; convert to a larger unit by dividing by the relevant conversion factor.",
    },
  ],
  lesson: {
    objectives: [
      "Choose a suitable metric unit for a length",
      "Convert between mm, cm, m and km",
      "Solve practical problems involving lengths",
    ],
    explanation: [
      "Length tells how far apart two points are or how long an object is. Use millimetres for small thicknesses, centimetres for hand-sized objects, metres for rooms and kilometres for journeys.",
      "Metric units are related by powers of ten. For example, there are 100 centimetres in one metre and 1,000 metres in one kilometre.",
      "When changing from a larger unit to a smaller unit, the numerical measure becomes larger. When changing to a larger unit, it becomes smaller. Include the unit in every answer.",
    ],
    keyFacts: [
      {
        title: "Length equivalences",
        statement: "$10$ mm $= 1$ cm; $100$ cm $= 1$ m; $1,000$ m $= 1$ km",
      },
      {
        title: "Choosing a unit",
        statement:
          "Use a unit that gives a sensible number for the object or distance being measured.",
      },
    ],
    workedExample: {
      problem: "Convert 3 m 45 cm to centimetres.",
      steps: [
        "1 m = 100 cm, so 3 m = 300 cm.",
        "Add the remaining 45 cm: 300 + 45 = 345 cm.",
      ],
      answer: "345 cm",
    },
    commonMistakes: [
      "Multiplying when converting to a larger unit",
      "Using 10 instead of 100 for metres to centimetres",
      "Omitting or changing the unit in the answer",
    ],
    realLifeLink:
      "A learner can compare the length of a classroom in metres with the distance from home to school in kilometres.",
  },
  questions: [
    {
      key: "g5-meas-len-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "How many centimetres are in 4 metres?",
      answer: {
        type: "mcq",
        options: ["40 cm", "400 cm", "4,000 cm", "104 cm"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "4 $\\times$ 100 = 400.",
          reasoning: "Each metre contains 100 centimetres.",
          marks: "A1",
        },
      ],
      finalAnswer: "400 cm",
    },
    {
      key: "g5-meas-len-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Convert 2 km 350 m to metres.",
      answer: { type: "numeric", value: 2350, unit: "m" },
      steps: [
        {
          working: "2 km = 2,000 m.",
          reasoning: "Each kilometre contains 1,000 metres.",
          marks: "M1",
        },
        {
          working: "2,000 + 350 = 2,350 m.",
          reasoning: "Add the remaining metres to the converted kilometres.",
          marks: "A1",
        },
      ],
      finalAnswer: "2,350 m",
    },
    {
      key: "g5-meas-len-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A length of ribbon is 5 m. Wanjiku cuts off 185 cm. How many centimetres of ribbon remain?",
      answer: { type: "numeric", value: 315, unit: "cm" },
      steps: [
        {
          working: "5 m = 500 cm.",
          reasoning:
            "Convert both lengths to the same unit before subtracting.",
          marks: "M1",
        },
        {
          working: "500 - 185 = 315 cm.",
          reasoning: "The difference is the length left after the cut.",
          marks: "A1",
        },
      ],
      finalAnswer: "315 cm",
    },
    {
      key: "g5-meas-len-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A matatu route is 18 km 600 m long. The driver has travelled 12,850 m. How many metres remain, and what is this distance in kilometres and metres?",
      answer: {
        type: "text",
        accepted: ["5,750 m; 5 km 750 m", "5750 m; 5 km 750 m", "5 km 750 m"],
      },
      steps: [
        {
          working: "18 km 600 m = 18,600 m.",
          reasoning: "Use metres for both distances so they can be subtracted.",
          marks: "M1",
        },
        {
          working: "18,600 - 12,850 = 5,750 m.",
          reasoning:
            "Subtract the distance already travelled from the whole route.",
          marks: "A1",
        },
        {
          working: "5,750 m = 5 km 750 m.",
          reasoning: "5,000 m is 5 km and 750 m remains.",
          marks: "B1",
        },
      ],
      finalAnswer: "5,750 m, or 5 km 750 m",
    },
  ],
});

const area = concept({
  slug: "area-square-units-rectangles",
  title: "Area: square units and rectangles",
  summary:
    "Measure area by counting square units and calculate the area of rectangles using length times width.",
  principles: [
    {
      kind: "definition",
      title: "Area",
      statement:
        "Area is the amount of surface covered by a flat shape and is expressed in square units.",
    },
    {
      kind: "formula",
      title: "Rectangle area",
      statement: "$Area = length \\times width$.",
    },
  ],
  lesson: {
    objectives: [
      "Explain area as surface covered",
      "Find area by counting square units",
      "Calculate and compare areas of rectangles",
    ],
    explanation: [
      "Area measures the surface inside a flat shape. We use square units, such as square centimetres or square metres, because each unit covers a square patch.",
      "For a rectangle, rows and columns of equal squares form an array. Multiplying the number of squares along the length by the number along the width gives the total number of square units.",
      "Use the same unit for both dimensions before calculating. The answer is in square units, not ordinary units of length.",
    ],
    keyFacts: [
      { title: "Rectangle", statement: "$Area = length \\times width$" },
      {
        title: "Square unit",
        statement:
          "A rectangle measured in metres has area in square metres ($m^2$).",
      },
    ],
    workedExample: {
      problem: "Find the area of a rectangular shamba 9 m long and 4 m wide.",
      steps: [
        "Use area = length $\\times$ width.",
        "9 $\\times$ 4 = 36.",
        "The dimensions are in metres, so express area in square metres.",
      ],
      answer: "36 m$^2$",
    },
    commonMistakes: [
      "Adding length and width instead of multiplying",
      "Writing m instead of m$^2$",
      "Using measurements in different units without converting first",
    ],
    realLifeLink:
      "A farmer can estimate the area of a rectangular kitchen garden to plan where to plant vegetables.",
  },
  questions: [
    {
      key: "g5-meas-area-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "A rectangle is 6 cm long and 3 cm wide. What is its area?",
      answer: {
        type: "mcq",
        options: ["9 cm$^2$", "18 cm$^2$", "18 cm", "36 cm$^2$"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "6 $\\times$ 3 = 18.",
          reasoning:
            "Multiply the rectangle's length by its width to count square units.",
          marks: "A1",
        },
      ],
      finalAnswer: "18 cm$^2$",
    },
    {
      key: "g5-meas-area-2",
      difficulty: "standard",
      marks: 2,
      prompt: "A classroom floor is 8 m long and 5 m wide. Find its area.",
      answer: { type: "numeric", value: 40, unit: "m^2" },
      steps: [
        {
          working: "Area = length $\\times$ width.",
          reasoning:
            "The floor is rectangular, so use the rectangle area rule.",
          marks: "M1",
        },
        {
          working: "8 $\\times$ 5 = 40 m$^2$.",
          reasoning:
            "Both dimensions are in metres; area is measured in square metres.",
          marks: "A1",
        },
      ],
      finalAnswer: "40 m$^2$",
    },
    {
      key: "g5-meas-area-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A rectangular shamba is 12 m long and 7 m wide. What area does it cover?",
      answer: { type: "numeric", value: 84, unit: "m^2" },
      steps: [
        {
          working: "Area = 12 $\\times$ 7.",
          reasoning:
            "The rectangle can be viewed as 12 rows of 7 square metres (or 7 rows of 12).",
          marks: "M1",
        },
        {
          working: "12 $\\times$ 7 = 84 m$^2$.",
          reasoning: "Multiply the side lengths and retain square units.",
          marks: "A1",
        },
      ],
      finalAnswer: "84 m$^2$",
    },
    {
      key: "g5-meas-area-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A rectangular garden has an area of 72 m$^2$ and a width of 8 m. Find its length. A 9 m by 7 m garden is also available; which garden has the greater area?",
      answer: {
        type: "text",
        accepted: [
          "9 m; the 72 m2 garden is greater",
          "9 m; 72 m2 is greater than 63 m2",
          "9 m; first garden",
          "length 9 m; first garden has the greater area",
        ],
      },
      steps: [
        {
          working: "Length = area $\\div$ width = 72 $\\div$ 8.",
          reasoning:
            "Rearrange the rectangle rule by dividing area by known width.",
          marks: "M1",
        },
        {
          working: "72 $\\div$ 8 = 9 m.",
          reasoning: "The length is 9 m because 9 $\\times$ 8 = 72.",
          marks: "A1",
        },
        {
          working: "9 $\\times$ 7 = 63 m$^2$; compare 72 m$^2$ and 63 m$^2$.",
          reasoning:
            "The first garden has the greater area since 72 is greater than 63.",
          marks: "B1",
        },
      ],
      finalAnswer:
        "Length 9 m; the first garden is larger (72 m$^2$ compared with 63 m$^2$).",
    },
  ],
});

const volume = concept({
  slug: "volume-cuboids-cubic-units",
  title: "Volume: cuboids and cubic units",
  summary:
    "Understand volume as space occupied and find cuboid volume in cubic units.",
  principles: [
    {
      kind: "definition",
      title: "Volume",
      statement:
        "Volume is the amount of three-dimensional space occupied by an object.",
    },
    {
      kind: "formula",
      title: "Cuboid volume",
      statement:
        "$Volume = length \\times width \\times height$, expressed in cubic units.",
    },
  ],
  lesson: {
    objectives: [
      "Describe volume using cubic units",
      "Find the volume of a cuboid",
      "Solve simple capacity and packing situations involving volume",
    ],
    explanation: [
      "Volume describes the space inside or occupied by a three-dimensional object. Small unit cubes can be arranged in layers to fill a cuboid.",
      "The number of cubes in one layer is length multiplied by width. Multiplying by the number of layers, or height, gives volume.",
      "All three dimensions must use the same unit. If lengths are measured in centimetres, the volume is in cubic centimetres, written cm$^3$.",
    ],
    keyFacts: [
      {
        title: "Cuboid",
        statement: "$Volume = length \\times width \\times height$",
      },
      {
        title: "Cubic unit",
        statement:
          "A cuboid measured in centimetres has volume in cubic centimetres (cm$^3$).",
      },
    ],
    workedExample: {
      problem: "Find the volume of a box 5 cm long, 3 cm wide and 2 cm high.",
      steps: [
        "Volume = length $\\times$ width $\\times$ height.",
        "5 $\\times$ 3 $\\times$ 2 = 15 $\\times$ 2.",
        "15 $\\times$ 2 = 30 cubic centimetres.",
      ],
      answer: "30 cm$^3$",
    },
    commonMistakes: [
      "Multiplying only two dimensions",
      "Writing square units instead of cubic units",
      "Adding dimensions instead of multiplying",
    ],
    realLifeLink:
      "A shopkeeper can estimate how much space a carton of cooking oil occupies before arranging cartons in a store.",
  },
  questions: [
    {
      key: "g5-meas-vol-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "A cuboid is 4 cm long, 2 cm wide and 3 cm high. What is its volume?",
      answer: {
        type: "mcq",
        options: ["9 cm$^3$", "24 cm$^3$", "24 cm$^2$", "18 cm$^3$"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "4 $\\times$ 2 $\\times$ 3 = 24.",
          reasoning: "Multiply all three dimensions to count cubic units.",
          marks: "A1",
        },
      ],
      finalAnswer: "24 cm$^3$",
    },
    {
      key: "g5-meas-vol-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Find the volume of a carton measuring 10 cm by 6 cm by 4 cm.",
      answer: { type: "numeric", value: 240, unit: "cm^3" },
      steps: [
        {
          working: "Volume = 10 $\\times$ 6 $\\times$ 4.",
          reasoning:
            "The carton is a cuboid, so use length times width times height.",
          marks: "M1",
        },
        {
          working: "60 $\\times$ 4 = 240 cm$^3$.",
          reasoning:
            "The three lengths are in centimetres, so the answer is cubic centimetres.",
          marks: "A1",
        },
      ],
      finalAnswer: "240 cm$^3$",
    },
    {
      key: "g5-meas-vol-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A storage box has a base 8 cm long and 5 cm wide. It is 3 cm high. Find its volume.",
      answer: { type: "numeric", value: 120, unit: "cm^3" },
      steps: [
        {
          working: "Base layer contains 8 $\\times$ 5 = 40 unit cubes.",
          reasoning:
            "Length times width gives the number of cubes in one layer.",
          marks: "M1",
        },
        {
          working: "40 $\\times$ 3 = 120 cm$^3$.",
          reasoning: "Three equal layers fill the box.",
          marks: "A1",
        },
      ],
      finalAnswer: "120 cm$^3$",
    },
    {
      key: "g5-meas-vol-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A cuboid has a volume of 180 cm$^3$, a length of 9 cm and a width of 5 cm. Find its height.",
      answer: { type: "numeric", value: 4, unit: "cm" },
      steps: [
        {
          working: "Base area = 9 $\\times$ 5 = 45 cm$^2$.",
          reasoning: "The base contains 45 square centimetres per layer.",
          marks: "M1",
        },
        {
          working: "Height = 180 $\\div$ 45.",
          reasoning:
            "Divide the total volume by the volume of one centimetre-high layer.",
          marks: "M1",
        },
        {
          working: "180 $\\div$ 45 = 4 cm.",
          reasoning: "Four layers of 45 cm$^3$ make 180 cm$^3$.",
          marks: "A1",
        },
      ],
      finalAnswer: "4 cm",
    },
  ],
});

const capacity = concept({
  slug: "capacity-litres-millilitres",
  title: "Capacity: litres and millilitres",
  summary:
    "Measure liquid capacity and convert between litres and millilitres in everyday contexts.",
  principles: [
    {
      kind: "convention",
      title: "Capacity units",
      statement: "$1$ litre ($L$) $= 1,000$ millilitres ($mL$).",
    },
    {
      kind: "principle",
      title: "Converting capacity",
      statement:
        "Multiply litres by 1,000 to express them in millilitres; divide millilitres by 1,000 to express them in litres.",
    },
  ],
  lesson: {
    objectives: [
      "Distinguish litres and millilitres",
      "Convert between litres and millilitres",
      "Add or compare liquid capacities",
    ],
    explanation: [
      "Capacity tells how much liquid a container can hold. A small medicine spoon is measured in millilitres; a jerrycan may be measured in litres.",
      "One litre is equal to 1,000 millilitres. To convert litres to millilitres, multiply by 1,000; to convert millilitres to litres, divide by 1,000.",
      "When adding or subtracting capacities, first express them in the same unit. Check that the answer is sensible for the container described.",
    ],
    keyFacts: [
      { title: "Capacity equivalence", statement: "$1 L = 1,000 mL$" },
      {
        title: "Unit choice",
        statement:
          "Use litres for larger amounts and millilitres for smaller amounts of liquid.",
      },
    ],
    workedExample: {
      problem: "Convert 2 L 350 mL to millilitres.",
      steps: ["2 L = 2,000 mL.", "2,000 mL + 350 mL = 2,350 mL."],
      answer: "2,350 mL",
    },
    commonMistakes: [
      "Using 100 instead of 1,000",
      "Adding values with different units without converting",
      "Confusing capacity with mass",
    ],
    realLifeLink:
      "Families use litres and millilitres when buying milk, water and cooking oil.",
  },
  questions: [
    {
      key: "g5-meas-cap-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "How many millilitres are in 3 L?",
      answer: {
        type: "mcq",
        options: ["300 mL", "3,000 mL", "30,000 mL", "1,003 mL"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "3 $\\times$ 1,000 = 3,000.",
          reasoning: "Each litre contains 1,000 millilitres.",
          marks: "A1",
        },
      ],
      finalAnswer: "3,000 mL",
    },
    {
      key: "g5-meas-cap-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Convert 4,650 mL to litres and millilitres.",
      answer: {
        type: "text",
        accepted: ["4 l 650 ml", "4 litres 650 millilitres"],
      },
      steps: [
        {
          working: "4,000 mL = 4 L.",
          reasoning: "Every group of 1,000 millilitres makes one litre.",
          marks: "M1",
        },
        {
          working: "4,650 mL = 4 L 650 mL.",
          reasoning: "The remaining 650 millilitres are less than a litre.",
          marks: "A1",
        },
      ],
      finalAnswer: "4 L 650 mL",
    },
    {
      key: "g5-meas-cap-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A 5 L container has 1,750 mL of juice poured out. How much juice remains in millilitres?",
      answer: { type: "numeric", value: 3250, unit: "mL" },
      steps: [
        {
          working: "5 L = 5,000 mL.",
          reasoning:
            "Convert the full capacity to millilitres before subtracting.",
          marks: "M1",
        },
        {
          working: "5,000 - 1,750 = 3,250 mL.",
          reasoning: "Subtract the amount poured out from the starting amount.",
          marks: "A1",
        },
      ],
      finalAnswer: "3,250 mL",
    },
    {
      key: "g5-meas-cap-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A water tank contains 12 L 500 mL. A family uses 3 L 750 mL in the morning and 2 L 900 mL in the evening. How much water remains?",
      answer: { type: "text", accepted: ["5 l 850 ml", "5850 ml", "5,850 ml"] },
      steps: [
        {
          working:
            "12 L 500 mL = 12,500 mL; 3 L 750 mL = 3,750 mL; 2 L 900 mL = 2,900 mL.",
          reasoning:
            "Convert all amounts to millilitres to make subtraction straightforward.",
          marks: "M1",
        },
        {
          working: "3,750 + 2,900 = 6,650 mL.",
          reasoning: "Add the water used in both periods.",
          marks: "M1",
        },
        {
          working: "12,500 - 6,650 = 5,850 mL = 5 L 850 mL.",
          reasoning:
            "Subtract total use from the starting amount, then express the remainder in mixed units.",
          marks: "A1",
        },
      ],
      finalAnswer: "5 L 850 mL",
    },
  ],
});

const mass = concept({
  slug: "mass-grams-kilograms",
  title: "Mass: grams and kilograms",
  summary:
    "Measure and convert mass in grams and kilograms and solve practical problems.",
  principles: [
    {
      kind: "convention",
      title: "Mass equivalence",
      statement: "$1$ kilogram ($kg$) $= 1,000$ grams ($g$).",
    },
    {
      kind: "principle",
      title: "Converting mass",
      statement:
        "Multiply kilograms by 1,000 to get grams; divide grams by 1,000 to get kilograms.",
    },
  ],
  lesson: {
    objectives: [
      "Choose grams or kilograms for a mass",
      "Convert between kilograms and grams",
      "Add and subtract masses in practical situations",
    ],
    explanation: [
      "Mass describes how much matter an object contains. A small packet of tea may be measured in grams, while a bag of maize is commonly measured in kilograms.",
      "One kilogram is 1,000 grams. Convert all masses to one unit before combining or comparing them.",
      "After calculating, check the size and unit of the answer. A result of 4,500 g is the same mass as 4 kg 500 g.",
    ],
    keyFacts: [
      { title: "Mass equivalence", statement: "$1 kg = 1,000 g$" },
      { title: "Mixed units", statement: "$2 kg 300 g = 2,300 g$" },
    ],
    workedExample: {
      problem: "Convert 3 kg 250 g to grams.",
      steps: ["3 kg = 3,000 g.", "3,000 g + 250 g = 3,250 g."],
      answer: "3,250 g",
    },
    commonMistakes: [
      "Using 100 instead of 1,000 for kg to g",
      "Adding kilograms and grams as if they were the same unit",
      "Writing g when the answer is requested in kg",
    ],
    realLifeLink:
      "Market traders weigh beans, potatoes and maize in kilograms and smaller food portions in grams.",
  },
  questions: [
    {
      key: "g5-meas-mass-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "How many grams are in 2 kg?",
      answer: {
        type: "mcq",
        options: ["200 g", "2,000 g", "20,000 g", "1,002 g"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "2 $\\times$ 1,000 = 2,000.",
          reasoning: "Each kilogram contains 1,000 grams.",
          marks: "A1",
        },
      ],
      finalAnswer: "2,000 g",
    },
    {
      key: "g5-meas-mass-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Convert 5,600 g to kilograms and grams.",
      answer: {
        type: "text",
        accepted: ["5 kg 600 g", "5 kilograms 600 grams"],
      },
      steps: [
        {
          working: "5,000 g = 5 kg.",
          reasoning: "Five groups of 1,000 grams make 5 kilograms.",
          marks: "M1",
        },
        {
          working: "5,600 g = 5 kg 600 g.",
          reasoning: "600 g remain after taking out the five full kilograms.",
          marks: "A1",
        },
      ],
      finalAnswer: "5 kg 600 g",
    },
    {
      key: "g5-meas-mass-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A bag contains 2 kg 750 g of beans. Another bag contains 1 kg 600 g. What is their total mass in grams?",
      answer: { type: "numeric", value: 4350, unit: "g" },
      steps: [
        {
          working: "2 kg 750 g = 2,750 g and 1 kg 600 g = 1,600 g.",
          reasoning: "Convert both masses to grams so like units can be added.",
          marks: "M1",
        },
        {
          working: "2,750 + 1,600 = 4,350 g.",
          reasoning: "Add the two bag masses to find their combined mass.",
          marks: "A1",
        },
      ],
      finalAnswer: "4,350 g",
    },
    {
      key: "g5-meas-mass-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A trader has 10 kg of rice. She sells 2 kg 750 g in the morning and 3 kg 850 g in the afternoon. How much rice remains?",
      answer: {
        type: "text",
        accepted: ["3 kg 400 g", "3,400 g", "3 kilograms 400 grams"],
      },
      steps: [
        {
          working:
            "10 kg = 10,000 g; 2 kg 750 g = 2,750 g; 3 kg 850 g = 3,850 g.",
          reasoning:
            "Express every mass in grams before adding and subtracting.",
          marks: "M1",
        },
        {
          working: "2,750 + 3,850 = 6,600 g sold.",
          reasoning: "The total sold is the sum of both amounts.",
          marks: "M1",
        },
        {
          working: "10,000 - 6,600 = 3,400 g = 3 kg 400 g.",
          reasoning:
            "Subtract the amount sold from the starting stock and convert back to mixed units.",
          marks: "A1",
        },
      ],
      finalAnswer: "3 kg 400 g",
    },
  ],
});

const time = concept({
  slug: "time-clocks-calendars-duration",
  title: "Time: clocks, calendars and duration",
  summary:
    "Read analogue and digital time, use 12-hour and 24-hour notation, and calculate simple durations.",
  principles: [
    {
      kind: "convention",
      title: "Time units",
      statement:
        "$60$ seconds $= 1$ minute; $60$ minutes $= 1$ hour; $24$ hours $= 1$ day.",
    },
    {
      kind: "convention",
      title: "24-hour time",
      statement:
        "In 24-hour notation, times after midday continue from 12:00 to 23:59; for times after midday, add 12 to the 12-hour hour number (except 12 p.m.).",
    },
  ],
  lesson: {
    objectives: [
      "Read time to the nearest minute",
      "Convert common 12-hour and 24-hour times",
      "Find duration using hours and minutes",
    ],
    explanation: [
      "A clock face has 60 minutes in one hour. The minute hand moves through 60 equal divisions, while the hour hand moves from one hour mark to the next.",
      "The 24-hour clock avoids confusion between morning and evening. For example, 3:20 p.m. is 15:20; 12:00 noon stays 12:00. A calendar organises dates into weeks and months; 1 week has 7 days.",
      "To find duration, count forward from the start time to the end time, or subtract in hours and minutes. Regroup one hour as 60 minutes when needed.",
    ],
    keyFacts: [
      {
        title: "Time facts",
        statement: "$1$ hour $= 60$ minutes; $1$ day $= 24$ hours",
      },
      {
        title: "Afternoon conversion",
        statement: "3:20 p.m. $= 15{:}20$ in 24-hour time.",
      },
    ],
    workedExample: {
      problem:
        "A bus leaves at 08:35 and arrives at 10:10. Find the journey time.",
      steps: [
        "From 08:35 to 09:35 is 1 hour.",
        "From 09:35 to 10:10 is 35 minutes.",
        "Add the intervals: 1 hour 35 minutes.",
      ],
      answer: "1 h 35 min",
    },
    commonMistakes: [
      "Treating 1 hour as 100 minutes",
      "Adding 12 to 12 p.m. when converting",
      "Subtracting the minutes without regrouping an hour as 60 minutes",
    ],
    realLifeLink:
      "Learners use time calculations to plan school journeys, lessons and matatu departure times.",
  },
  questions: [
    {
      key: "g5-meas-time-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "A school trip is planned 3 weeks from today. How many days are in 3 weeks?",
      answer: {
        type: "mcq",
        options: ["10 days", "21 days", "24 days", "30 days"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "3 $\\times$ 7 = 21.",
          reasoning:
            "Each week has 7 days, so multiply the number of weeks by 7.",
          marks: "A1",
        },
      ],
      finalAnswer: "21 days",
    },
    {
      key: "g5-meas-time-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Write 4:25 p.m. using 24-hour time.",
      answer: { type: "text", accepted: ["16:25", "1625"] },
      steps: [
        {
          working: "4 + 12 = 16.",
          reasoning:
            "For an afternoon time other than 12 p.m., add 12 to the hour number.",
          marks: "M1",
        },
        {
          working: "4:25 p.m. = 16:25.",
          reasoning: "Keep the minutes unchanged in 24-hour notation.",
          marks: "A1",
        },
      ],
      finalAnswer: "16:25",
    },
    {
      key: "g5-meas-time-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A lesson starts at 10:20 a.m. and ends at 11:05 a.m. How long is it?",
      answer: { type: "text", accepted: ["45 minutes", "45 min"] },
      steps: [
        {
          working: "10:20 to 11:00 is 40 minutes.",
          reasoning: "Count forward to the next hour first.",
          marks: "M1",
        },
        {
          working: "11:00 to 11:05 is 5 minutes; 40 + 5 = 45.",
          reasoning: "Combine the two intervals to get the full duration.",
          marks: "A1",
        },
      ],
      finalAnswer: "45 minutes",
    },
    {
      key: "g5-meas-time-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A matatu leaves Nakuru at 21:45 and reaches Nairobi at 00:20 the next day. Find the journey duration.",
      answer: {
        type: "text",
        accepted: ["2 hours 35 minutes", "2 h 35 min", "155 minutes"],
      },
      steps: [
        {
          working: "21:45 to 24:00 is 2 h 15 min.",
          reasoning: "Count to midnight because arrival is after midnight.",
          marks: "M1",
        },
        {
          working: "00:00 to 00:20 is 20 min.",
          reasoning: "The second part is measured on the next calendar day.",
          marks: "M1",
        },
        {
          working: "2 h 15 min + 20 min = 2 h 35 min.",
          reasoning: "Add the intervals on either side of midnight.",
          marks: "A1",
        },
      ],
      finalAnswer: "2 hours 35 minutes",
    },
  ],
});

const money = concept({
  slug: "money-kenyan-shillings",
  title: "Money: Kenyan shillings and change",
  summary:
    "Add and subtract amounts of money, compare prices and calculate change in Kenyan shillings.",
  principles: [
    {
      kind: "convention",
      title: "Money notation",
      statement:
        "Write Kenyan currency as KSh and align decimal points when combining amounts with cents.",
    },
    {
      kind: "principle",
      title: "Change",
      statement: "Change $= amount paid - total cost$.",
    },
  ],
  lesson: {
    objectives: [
      "Read and write amounts in Kenyan shillings",
      "Add and subtract money amounts",
      "Find totals and change in simple shopping situations",
    ],
    explanation: [
      "Kenyan money is counted in shillings and cents. An amount such as KSh 24.50 means 24 shillings and 50 cents.",
      "To add or subtract money, align decimal points so shillings and cents are placed correctly. Add item prices to find a total, then subtract the total from the amount paid to find change.",
      "Estimate the total first to check that the exact answer is reasonable. Use KSh in written answers and do not confuse the currency amount with a count of items.",
    ],
    keyFacts: [
      {
        title: "Decimal alignment",
        statement:
          "Align decimal points when adding or subtracting money amounts.",
      },
      { title: "Change", statement: "$Change = amount paid - total cost$." },
    ],
    workedExample: {
      problem:
        "Njeri buys a book for KSh 85.50 and pays KSh 100. Find her change.",
      steps: [
        "Subtract the price from the amount paid: 100.00 - 85.50.",
        "Regroup 1 shilling as 100 cents if needed.",
        "100.00 - 85.50 = 14.50.",
      ],
      answer: "KSh 14.50",
    },
    commonMistakes: [
      "Adding cents without aligning decimal points",
      "Subtracting the amount paid from the cost",
      "Forgetting to include the currency unit",
    ],
    realLifeLink:
      "A learner can check the total cost and change when buying fruit or stationery at a local shop.",
  },
  questions: [
    {
      key: "g5-meas-money-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "A mango costs KSh 15 and an orange costs KSh 10. What is their total cost?",
      answer: {
        type: "mcq",
        options: ["KSh 5", "KSh 25", "KSh 150", "KSh 20"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "15 + 10 = 25.",
          reasoning: "Add the two prices to find the total cost.",
          marks: "A1",
        },
      ],
      finalAnswer: "KSh 25",
    },
    {
      key: "g5-meas-money-2",
      difficulty: "standard",
      marks: 2,
      prompt:
        "Asha buys a ruler for KSh 35.50 and a pen for KSh 24.75. Find the total cost.",
      answer: { type: "numeric", value: 60.25, unit: "KSh" },
      steps: [
        {
          working: "35.50 + 24.75.",
          reasoning: "Align the decimal points so cents are added to cents.",
          marks: "M1",
        },
        {
          working: "35.50 + 24.75 = 60.25.",
          reasoning: "Add with regrouping to get the total price.",
          marks: "A1",
        },
      ],
      finalAnswer: "KSh 60.25",
    },
    {
      key: "g5-meas-money-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A customer pays KSh 200 for vegetables costing KSh 137.50. How much change does the customer receive?",
      answer: { type: "numeric", value: 62.5, unit: "KSh" },
      steps: [
        {
          working: "200.00 - 137.50.",
          reasoning: "Change is the amount paid minus the cost.",
          marks: "M1",
        },
        {
          working: "200.00 - 137.50 = 62.50.",
          reasoning:
            "Subtract shillings and cents with decimal points aligned.",
          marks: "A1",
        },
      ],
      finalAnswer: "KSh 62.50",
    },
    {
      key: "g5-meas-money-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A family buys 3 kg of beans at KSh 160 per kilogram and a cooking oil bottle for KSh 275. They pay KSh 1,000. Find the change.",
      answer: { type: "numeric", value: 245, unit: "KSh" },
      steps: [
        {
          working: "Beans cost 3 $\\times$ 160 = KSh 480.",
          reasoning:
            "Multiply the price per kilogram by the number of kilograms.",
          marks: "M1",
        },
        {
          working: "Total cost = 480 + 275 = KSh 755.",
          reasoning: "Add the beans and cooking oil prices.",
          marks: "M1",
        },
        {
          working: "1,000 - 755 = KSh 245.",
          reasoning: "Subtract the total cost from the amount paid.",
          marks: "A1",
        },
      ],
      finalAnswer: "KSh 245",
    },
  ],
});

export const measurement: StrandSeed = {
  slug: "measurement",
  title: "Measurement",
  subStrands: [
    {
      slug: "length",
      title: "Length",
      description: "Metric units of length, measurement and conversion.",
      concepts: [length],
    },
    {
      slug: "area",
      title: "Area",
      description: "Area measured in square units and area of rectangles.",
      concepts: [area],
    },
    {
      slug: "volume",
      title: "Volume",
      description: "Volume of cuboids measured in cubic units.",
      concepts: [volume],
    },
    {
      slug: "capacity",
      title: "Capacity",
      description: "Capacity of containers measured in litres and millilitres.",
      concepts: [capacity],
    },
    {
      slug: "mass",
      title: "Mass",
      description: "Mass measured in grams and kilograms.",
      concepts: [mass],
    },
    {
      slug: "time",
      title: "Time",
      description: "Reading time, 24-hour notation and calculating duration.",
      concepts: [time],
    },
    {
      slug: "money",
      title: "Money",
      description: "Calculations with Kenyan shillings in shopping contexts.",
      concepts: [money],
    },
  ],
};
