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

const metric: Principle[] = [
  {
    kind: "convention",
    title: "Metric conversion",
    statement:
      "Convert between metric units using the fixed relationships between units; convert to a smaller unit by multiplying and to a larger unit by dividing.",
  },
];

export const measurement: StrandSeed = {
  slug: "measurement",
  title: "Measurement",
  subStrands: [
    {
      slug: "length",
      title: "Length",
      description:
        "Estimate, measure and convert lengths using metric units in practical contexts.",
      concepts: [
        {
          slug: "convert-and-calculate-lengths",
          title: "Convert and calculate lengths",
          summary:
            "Choose suitable metric units and convert between millimetres, centimetres, metres and kilometres.",
          lesson: {
            objectives: [
              "Select an appropriate metric unit for a length",
              "Convert between common metric units of length",
              "Solve problems involving combined lengths",
            ],
            explanation: [
              "Length measures distance from one point to another. Millimetres and centimetres suit small objects, metres suit room or field dimensions, and kilometres suit distances between places.",
              "There are 10 millimetres in a centimetre, 100 centimetres in a metre and 1,000 metres in a kilometre. Converting to a smaller unit makes the numerical value larger; converting to a larger unit makes it smaller.",
              "For a practical problem, first express all lengths in the same unit. Then add or subtract and include the correct unit in the final answer.",
            ],
            keyFacts: [
              {
                title: "Length relationships",
                statement: "10 mm = 1 cm; 100 cm = 1 m; 1,000 m = 1 km.",
              },
              {
                title: "Unit choice",
                statement:
                  "Choose a unit that gives a sensible-sized number for the length being measured.",
              },
            ],
            workedExample: {
              problem:
                "A 2.4 m rope is cut by 65 cm. How much rope remains in centimetres?",
              steps: [
                "Convert 2.4 m to centimetres: 2.4 \u00d7 100 = 240 cm.",
                "Subtract the cut length: 240 - 65 = 175 cm.",
                "State the remainder in the requested unit.",
              ],
              answer: "175 cm",
            },
            commonMistakes: [
              "Multiplying when changing from a smaller unit to a larger unit",
              "Adding lengths before converting them to the same unit",
            ],
            realLifeLink:
              "Length conversions are useful when measuring a school field or planning travel between Kenyan towns.",
          },
          questions: [
            q(
              "g6-meas-length-1",
              "foundation",
              1,
              "How many centimetres are in 3 m?",
              { type: "numeric", value: 300, unit: "cm" },
              metric,
              [
                {
                  working: "3 \u00d7 100 = 300",
                  reasoning:
                    "Each metre contains 100 centimetres, so multiply by 100 to convert metres to centimetres.",
                  marks: "B1",
                },
              ],
              "300 cm",
            ),
            q(
              "g6-meas-length-2",
              "standard",
              2,
              "A matatu travels 4 km 250 m. How many metres is this?",
              { type: "numeric", value: 4250, unit: "m" },
              metric,
              [
                {
                  working: "4 km = 4,000 m",
                  reasoning: "One kilometre contains 1,000 metres.",
                  marks: "M1",
                },
                {
                  working: "4,000 m + 250 m = 4,250 m",
                  reasoning: "Both parts are now in metres and can be added.",
                  marks: "A1",
                },
              ],
              "4,250 m",
            ),
            q(
              "g6-meas-length-3",
              "standard",
              2,
              "A carpenter has a 5 m board and cuts off 175 cm. How many centimetres remain?",
              { type: "numeric", value: 325, unit: "cm" },
              metric,
              [
                {
                  working: "5 m = 500 cm",
                  reasoning:
                    "Convert to centimetres so both lengths have the same unit.",
                  marks: "M1",
                },
                {
                  working: "500 - 175 = 325 cm",
                  reasoning: "Subtract the cut piece from the original length.",
                  marks: "A1",
                },
              ],
              "325 cm",
            ),
            q(
              "g6-meas-length-4",
              "advanced",
              3,
              "A rectangular shamba boundary has sides of 125 m, 85 m, 125 m and 85 m. Find the total boundary length in metres and then in kilometres.",
              { type: "numeric", value: 0.42, unit: "km" },
              [
                {
                  kind: "formula",
                  title: "Perimeter",
                  statement:
                    "The perimeter is the total distance around a shape, found by adding all its side lengths.",
                },
                ...metric,
              ],
              [
                {
                  working: "125 + 85 + 125 + 85 = 420 m",
                  reasoning:
                    "Add the four sides to find the complete boundary length.",
                  marks: "M1",
                },
                {
                  working: "420 m \u00f7 1,000 = 0.42 km",
                  reasoning:
                    "Convert metres to kilometres by dividing by 1,000.",
                  marks: "M1",
                },
                {
                  working: "0.42 km",
                  reasoning:
                    "The perimeter expressed in kilometres is the requested final measure.",
                  marks: "A1",
                },
              ],
              "420 m or 0.42 km",
            ),
          ],
        },
      ],
    },
    {
      slug: "area",
      title: "Area",
      description:
        "Calculate area of rectangles and squares using square units and apply it to real settings.",
      concepts: [
        {
          slug: "area-of-rectangles-and-squares",
          title: "Area of rectangles and squares",
          summary:
            "Find the surface covered by a rectangle or square using multiplication and appropriate square units.",
          lesson: {
            objectives: [
              "Explain area as the number of square units covering a surface",
              "Calculate the area of a rectangle or square",
              "Solve problems involving area and unit choice",
            ],
            explanation: [
              "Area measures the surface inside a flat shape. It can be understood by counting equal square units that cover the surface without gaps or overlaps.",
              "For a rectangle, multiply its length by its width. For a square, multiply the side by itself. Since both dimensions are lengths, area is stated in square units such as $cm^2$ or $m^2$.",
              "Before calculating, check that the two dimensions use the same unit. The answer uses that unit squared; a boundary length is not an area.",
            ],
            keyFacts: [
              { title: "Rectangle", statement: "Area = length \u00d7 width." },
              {
                title: "Square",
                statement: "Area = side \u00d7 side, written in square units.",
              },
            ],
            workedExample: {
              problem:
                "A rectangular garden is 9 m long and 4 m wide. Find its area.",
              steps: [
                "Use area = length \u00d7 width.",
                "Area = 9 \u00d7 4 = 36.",
                "The dimensions are in metres, so state the area in square metres.",
              ],
              answer: "36 m$^2$",
            },
            commonMistakes: [
              "Adding length and width instead of multiplying",
              "Writing metres rather than square metres for area",
            ],
            realLifeLink:
              "Area helps a family estimate how much seed, carpet or paving is needed to cover a rectangular space.",
          },
          questions: [
            q(
              "g6-meas-area-1",
              "foundation",
              1,
              "A square mat has a side of 5 m. What is its area?",
              { type: "numeric", value: 25, unit: "m^2" },
              [
                {
                  kind: "formula",
                  title: "Area of a square",
                  statement: "Area of a square = side \u00d7 side.",
                },
              ],
              [
                {
                  working: "5 \u00d7 5 = 25",
                  reasoning:
                    "The square has five rows of five square metres, so multiply its equal sides.",
                  marks: "B1",
                },
              ],
              "25 m$^2$",
            ),
            q(
              "g6-meas-area-2",
              "standard",
              2,
              "A classroom floor is 8 m long and 6 m wide. Find its area.",
              { type: "numeric", value: 48, unit: "m^2" },
              [
                {
                  kind: "formula",
                  title: "Area of a rectangle",
                  statement: "Area = length \u00d7 width.",
                },
              ],
              [
                {
                  working: "Area = 8 \u00d7 6",
                  reasoning:
                    "The rectangular floor is covered by equal square metres arranged in 8 by 6 rows.",
                  marks: "M1",
                },
                {
                  working: "Area = 48 m$^2$",
                  reasoning:
                    "Multiplying gives the number of square metres covering the floor.",
                  marks: "A1",
                },
              ],
              "48 m$^2$",
            ),
            q(
              "g6-meas-area-3",
              "standard",
              2,
              "A rectangular shamba plot measures 25 m by 12 m. What is its area?",
              {
                type: "mcq",
                options: ["74 m$^2$", "300 m$^2$", "300 m", "37 m$^2$"],
                correctIndex: 1,
              },
              [
                {
                  kind: "formula",
                  title: "Area of a rectangle",
                  statement:
                    "Area = length \u00d7 width and is expressed in square units.",
                },
              ],
              [
                {
                  working: "25 \u00d7 12 = 300",
                  reasoning:
                    "Multiply the length by the width to count square metres in the plot.",
                  marks: "M1",
                },
                {
                  working: "300 m$^2$",
                  reasoning:
                    "Both measurements are in metres, so the area unit is square metres.",
                  marks: "A1",
                },
              ],
              "300 m$^2$",
              [
                "74 comes from adding the sides; 300 m gives a length unit rather than area.",
              ],
            ),
            q(
              "g6-meas-area-4",
              "advanced",
              3,
              "A rectangular classroom is 9 m long and 7 m wide. A square carpet of side 3 m covers part of the floor. How much floor area is not covered?",
              { type: "numeric", value: 54, unit: "m^2" },
              [
                {
                  kind: "formula",
                  title: "Rectangle area",
                  statement: "Area of a rectangle = length \u00d7 width.",
                },
                {
                  kind: "formula",
                  title: "Square area",
                  statement: "Area of a square = side \u00d7 side.",
                },
              ],
              [
                {
                  working: "Classroom area = 9 \u00d7 7 = 63 m$^2$",
                  reasoning: "Find the whole floor area first.",
                  marks: "M1",
                },
                {
                  working: "Carpet area = 3 \u00d7 3 = 9 m$^2$",
                  reasoning:
                    "The carpet is square, so multiply its side by itself.",
                  marks: "M1",
                },
                {
                  working: "63 - 9 = 54 m$^2$",
                  reasoning:
                    "Subtract the carpet-covered area from the total floor area.",
                  marks: "A1",
                },
              ],
              "54 m$^2$",
            ),
          ],
        },
      ],
    },
    {
      slug: "capacity",
      title: "Capacity",
      description:
        "Measure and convert capacities in litres and millilitres and solve practical problems.",
      concepts: [
        {
          slug: "litres-and-millilitres",
          title: "Litres and millilitres",
          summary:
            "Convert between litres and millilitres and calculate totals or differences in capacity.",
          lesson: {
            objectives: [
              "Recognise suitable units for capacity",
              "Convert litres to millilitres and millilitres to litres",
              "Add or subtract capacities after converting to a common unit",
            ],
            explanation: [
              "Capacity describes how much liquid a container can hold. Litres suit larger quantities such as a jerrycan; millilitres suit small quantities such as a cup or medicine measure.",
              "One litre equals 1,000 millilitres. Multiply litres by 1,000 to convert to millilitres; divide millilitres by 1,000 to convert to litres.",
              "When combining amounts, express them in one unit first. Record the unit with the final answer so that the quantity is clear.",
            ],
            keyFacts: [
              { title: "Capacity relationship", statement: "1 L = 1,000 mL." },
              {
                title: "Addition",
                statement:
                  "Only add or subtract capacities expressed in the same unit.",
              },
            ],
            workedExample: {
              problem:
                "A water container holds 2 L 350 mL. Express this in millilitres.",
              steps: [
                "2 L = 2,000 mL.",
                "Add the remaining 350 mL.",
                "2,000 + 350 = 2,350 mL.",
              ],
              answer: "2,350 mL",
            },
            commonMistakes: [
              "Multiplying by 100 instead of 1,000",
              "Adding litres directly to millilitres without conversion",
            ],
            realLifeLink:
              "Capacity conversions help families measure drinking water and cooking ingredients accurately.",
          },
          questions: [
            q(
              "g6-meas-cap-1",
              "foundation",
              1,
              "How many millilitres are in 4 L?",
              { type: "numeric", value: 4000, unit: "mL" },
              [
                {
                  kind: "convention",
                  title: "Litre conversion",
                  statement: "1 L = 1,000 mL.",
                },
              ],
              [
                {
                  working: "4 \u00d7 1,000 = 4,000",
                  reasoning: "Each litre contains 1,000 millilitres.",
                  marks: "B1",
                },
              ],
              "4,000 mL",
            ),
            q(
              "g6-meas-cap-2",
              "standard",
              2,
              "A bottle contains 1 L 250 mL of juice. How many millilitres is this?",
              { type: "numeric", value: 1250, unit: "mL" },
              metric,
              [
                {
                  working: "1 L = 1,000 mL",
                  reasoning: "Convert the litre amount to millilitres first.",
                  marks: "M1",
                },
                {
                  working: "1,000 + 250 = 1,250 mL",
                  reasoning:
                    "Add the remaining millilitres to the converted capacity.",
                  marks: "A1",
                },
              ],
              "1,250 mL",
            ),
            q(
              "g6-meas-cap-3",
              "standard",
              2,
              "A family uses 750 mL of water in the morning and 1 L 500 mL in the afternoon. How much water do they use altogether in litres?",
              { type: "numeric", value: 2.25, unit: "L" },
              metric,
              [
                {
                  working: "1 L 500 mL = 1,500 mL",
                  reasoning:
                    "Convert the mixed capacity to millilitres to use a common unit.",
                  marks: "M1",
                },
                {
                  working: "750 + 1,500 = 2,250 mL = 2.25 L",
                  reasoning:
                    "Add the capacities and divide by 1,000 to express the total in litres.",
                  marks: "A1",
                },
              ],
              "2.25 L",
            ),
            q(
              "g6-meas-cap-4",
              "advanced",
              3,
              "A 5 L container is full. Wanjiru pours 1 L 750 mL into one bucket and 2 L 400 mL into another. How much water remains in the container in millilitres?",
              { type: "numeric", value: 850, unit: "mL" },
              metric,
              [
                {
                  working:
                    "5 L = 5,000 mL; 1 L 750 mL = 1,750 mL; 2 L 400 mL = 2,400 mL.",
                  reasoning:
                    "Convert every capacity to millilitres before calculating.",
                  marks: "M1",
                },
                {
                  working: "1,750 + 2,400 = 4,150 mL",
                  reasoning:
                    "Add the two poured quantities to find the amount removed.",
                  marks: "M1",
                },
                {
                  working: "5,000 - 4,150 = 850 mL",
                  reasoning:
                    "Subtract the removed water from the original full capacity.",
                  marks: "A1",
                },
              ],
              "850 mL",
            ),
          ],
        },
      ],
    },
    {
      slug: "mass",
      title: "Mass",
      description:
        "Measure and convert mass in grams and kilograms and solve everyday problems.",
      concepts: [
        {
          slug: "kilograms-and-grams",
          title: "Kilograms and grams",
          summary:
            "Use the relationship between kilograms and grams to compare, add and subtract masses.",
          lesson: {
            objectives: [
              "Choose grams or kilograms for a given object",
              "Convert between kilograms and grams",
              "Solve mass problems using a common unit",
            ],
            explanation: [
              "Mass tells how heavy an object is. Small items are often measured in grams, while sacks of maize or a person's mass are usually measured in kilograms.",
              "One kilogram equals 1,000 grams. Multiply kilograms by 1,000 to write grams; divide grams by 1,000 to write kilograms.",
              "For addition or subtraction, convert all masses to the same unit. Estimate the result to check that it is reasonable for the objects described.",
            ],
            keyFacts: [
              { title: "Mass relationship", statement: "1 kg = 1,000 g." },
              {
                title: "Common unit",
                statement:
                  "Masses must be expressed in the same unit before adding or subtracting.",
              },
            ],
            workedExample: {
              problem:
                "A 3 kg sack of beans is joined by 750 g. Find the total mass in grams.",
              steps: [
                "3 kg = 3,000 g.",
                "3,000 g + 750 g = 3,750 g.",
                "Keep the unit in grams as requested.",
              ],
              answer: "3,750 g",
            },
            commonMistakes: [
              "Using 100 rather than 1,000 grams in a kilogram",
              "Subtracting mixed units without converting first",
            ],
            realLifeLink:
              "Market traders use grams and kilograms to weigh rice, beans, vegetables and maize flour.",
          },
          questions: [
            q(
              "g6-meas-mass-1",
              "foundation",
              1,
              "How many grams are in 2 kg?",
              { type: "numeric", value: 2000, unit: "g" },
              metric,
              [
                {
                  working: "2 \u00d7 1,000 = 2,000",
                  reasoning: "One kilogram is equal to 1,000 grams.",
                  marks: "B1",
                },
              ],
              "2,000 g",
            ),
            q(
              "g6-meas-mass-2",
              "standard",
              2,
              "A bag of rice has a mass of 4 kg 250 g. Express the mass in grams.",
              { type: "numeric", value: 4250, unit: "g" },
              metric,
              [
                {
                  working: "4 kg = 4,000 g",
                  reasoning: "Convert the kilogram part using 1 kg = 1,000 g.",
                  marks: "M1",
                },
                {
                  working: "4,000 + 250 = 4,250 g",
                  reasoning: "Add the remaining grams to the converted mass.",
                  marks: "A1",
                },
              ],
              "4,250 g",
            ),
            q(
              "g6-meas-mass-3",
              "standard",
              2,
              "A shop sells 1.25 kg of beans in the morning and 850 g in the afternoon. What total mass is sold in grams?",
              { type: "numeric", value: 2100, unit: "g" },
              metric,
              [
                {
                  working: "1.25 kg = 1,250 g",
                  reasoning: "Express both masses in grams before adding.",
                  marks: "M1",
                },
                {
                  working: "1,250 + 850 = 2,100 g",
                  reasoning: "The sum is the mass sold in both periods.",
                  marks: "A1",
                },
              ],
              "2,100 g",
            ),
            q(
              "g6-meas-mass-4",
              "advanced",
              3,
              "A farmer harvests 12 kg 500 g of beans and packs them into 750 g bags. How many full bags can be filled?",
              { type: "numeric", value: 16, unit: "bags" },
              [
                {
                  kind: "convention",
                  title: "Mass conversion",
                  statement: "1 kg = 1,000 g.",
                },
                {
                  kind: "principle",
                  title: "Number of groups",
                  statement:
                    "The number of full equal groups is the total quantity divided by the size of one group.",
                },
              ],
              [
                {
                  working: "12 kg 500 g = 12,500 g",
                  reasoning:
                    "Convert the harvest to grams so it matches the bag mass unit.",
                  marks: "M1",
                },
                {
                  working: "12,500 \u00f7 750 = 16 remainder 500",
                  reasoning:
                    "Division counts complete bags and identifies any leftover mass.",
                  marks: "M1",
                },
                {
                  working: "16 full bags",
                  reasoning:
                    "Only complete 750 g bags count; 500 g is not enough to fill another.",
                  marks: "A1",
                },
              ],
              "16 full bags; 500 g remains",
            ),
          ],
        },
      ],
    },
    {
      slug: "time",
      title: "Time",
      description:
        "Read and convert time, calculate elapsed time and solve timetable problems.",
      concepts: [
        {
          slug: "elapsed-time-and-timetables",
          title: "Elapsed time and timetables",
          summary:
            "Read time using the 12-hour or 24-hour clock and find durations across hours and days.",
          lesson: {
            objectives: [
              "Read and write time in the 12-hour and 24-hour clock",
              "Convert hours and minutes",
              "Calculate elapsed time in journeys and daily schedules",
            ],
            explanation: [
              "Time can be shown on a 12-hour clock using a.m. and p.m., or on a 24-hour clock from 00:00 to 23:59. The 24-hour form avoids confusion between morning and evening.",
              "There are 60 minutes in an hour and 24 hours in a day. To find elapsed time, count forward from the start time to the end time, or split the interval at a convenient hour.",
              "For a journey, subtracting the departure time from arrival time gives the duration. Keep track of a.m. and p.m. or use 24-hour times when crossing midday or midnight.",
            ],
            keyFacts: [
              {
                title: "Time units",
                statement: "1 hour = 60 minutes; 1 day = 24 hours.",
              },
              {
                title: "Elapsed time",
                statement:
                  "Elapsed time = finishing time - starting time, with correct handling of the clock period.",
              },
            ],
            workedExample: {
              problem:
                "A bus leaves at 09:35 and arrives at 11:10. Find the journey time.",
              steps: [
                "09:35 to 10:00 is 25 minutes.",
                "10:00 to 11:00 is 1 hour.",
                "11:00 to 11:10 is 10 minutes.",
                "25 min + 1 h + 10 min = 1 h 35 min.",
              ],
              answer: "1 hour 35 minutes",
            },
            commonMistakes: [
              "Treating 100 minutes as 1 hour",
              "Subtracting clock digits without regrouping 1 hour as 60 minutes",
            ],
            realLifeLink:
              "Time calculations help pupils plan matatu journeys, school routines and sports events.",
          },
          questions: [
            q(
              "g6-meas-time-1",
              "foundation",
              1,
              "How many minutes are in 3 hours?",
              { type: "numeric", value: 180, unit: "minutes" },
              [
                {
                  kind: "convention",
                  title: "Time conversion",
                  statement: "1 hour = 60 minutes.",
                },
              ],
              [
                {
                  working: "3 \u00d7 60 = 180",
                  reasoning: "Each of the three hours contains 60 minutes.",
                  marks: "B1",
                },
              ],
              "180 minutes",
            ),
            q(
              "g6-meas-time-2",
              "standard",
              2,
              "A lesson starts at 10:20 and ends at 11:05. How long is the lesson?",
              { type: "numeric", value: 45, unit: "minutes" },
              [
                {
                  kind: "principle",
                  title: "Elapsed time",
                  statement:
                    "Elapsed time is the interval from a start time to an end time.",
                },
              ],
              [
                {
                  working: "10:20 to 11:00 = 40 minutes",
                  reasoning:
                    "Count forward to the next hour to find part of the interval.",
                  marks: "M1",
                },
                {
                  working: "40 + 5 = 45 minutes",
                  reasoning: "Add the remaining 5 minutes after 11:00.",
                  marks: "A1",
                },
              ],
              "45 minutes",
            ),
            q(
              "g6-meas-time-3",
              "standard",
              2,
              "A matatu leaves Nakuru at 13:45 and arrives in Nairobi at 16:20. Find the journey time.",
              {
                type: "text",
                accepted: [
                  "2 hours 35 minutes",
                  "2 h 35 min",
                  "2 hours and 35 minutes",
                ],
              },
              [
                {
                  kind: "convention",
                  title: "24-hour clock",
                  statement:
                    "In the 24-hour clock, times after midday continue from 12:00 up to 23:59.",
                },
                {
                  kind: "principle",
                  title: "Elapsed time",
                  statement:
                    "Count the time interval from departure to arrival.",
                },
              ],
              [
                {
                  working:
                    "13:45 to 14:00 = 15 minutes; 14:00 to 16:00 = 2 hours; 16:00 to 16:20 = 20 minutes.",
                  reasoning:
                    "Split the journey at whole hours to count accurately.",
                  marks: "M1",
                },
                {
                  working: "2 hours and 35 minutes",
                  reasoning: "15 + 20 = 35 minutes, in addition to 2 hours.",
                  marks: "A1",
                },
              ],
              "2 hours 35 minutes",
            ),
            q(
              "g6-meas-time-4",
              "advanced",
              3,
              "A school trip leaves at 21:35 and takes 4 hours 50 minutes. At what time does it arrive, using the 24-hour clock?",
              {
                type: "text",
                accepted: ["02:25", "02.25", "2:25 am", "02:25 the next day"],
              },
              [
                {
                  kind: "convention",
                  title: "Clock units",
                  statement:
                    "60 minutes make 1 hour, and the 24-hour clock restarts at 00:00 after 23:59.",
                },
                {
                  kind: "principle",
                  title: "Elapsed time",
                  statement:
                    "Add the duration to the starting time, carrying 60 minutes as 1 hour.",
                },
              ],
              [
                {
                  working:
                    "21:35 + 4 h = 25:35, which crosses midnight to 01:35.",
                  reasoning:
                    "Adding four hours passes 24:00, so continue from 00:00 on the next day.",
                  marks: "M1",
                },
                {
                  working: "01:35 + 50 min = 02:25",
                  reasoning:
                    "The 50-minute addition remains within the next hour.",
                  marks: "M1",
                },
                {
                  working: "Arrival time = 02:25",
                  reasoning:
                    "State the result in 24-hour notation on the following day.",
                  marks: "A1",
                },
              ],
              "02:25 the next day",
            ),
          ],
        },
      ],
    },
    {
      slug: "money",
      title: "Money",
      description:
        "Calculate with Kenyan shillings and cents, including totals, change and simple budgets.",
      concepts: [
        {
          slug: "money-calculations-and-change",
          title: "Money calculations and change",
          summary:
            "Add and subtract prices, multiply item costs and calculate change in KSh and cents.",
          lesson: {
            objectives: [
              "Add and subtract money amounts",
              "Find the cost of several identical items",
              "Calculate change and check whether a budget is sufficient",
            ],
            explanation: [
              "Kenya's currency is the Kenyan shilling (KSh), divided into 100 cents. Write amounts consistently so that shillings and cents are aligned when adding or subtracting.",
              "For several identical items, multiply the price by the number of items. To find change, subtract the total cost from the amount paid.",
              "Estimate a total before calculating to check that a budget is enough. State money answers in KSh and include cents where needed.",
            ],
            keyFacts: [
              { title: "Kenyan currency", statement: "KSh 1 = 100 cents." },
              {
                title: "Change",
                statement: "Change = amount paid - total cost.",
              },
            ],
            workedExample: {
              problem:
                "A pupil buys a ruler for KSh 35.50 and a pencil for KSh 18.25. How much does the pupil spend?",
              steps: [
                "Align the decimal points in KSh 35.50 and KSh 18.25.",
                "Add cents and shillings: 35.50 + 18.25 = 53.75.",
                "State the total in Kenyan shillings.",
              ],
              answer: "KSh 53.75",
            },
            commonMistakes: [
              "Adding shillings and cents in mismatched columns",
              "Finding the total correctly but forgetting to subtract it to calculate change",
            ],
            realLifeLink:
              "Money calculations help families compare prices and check change at a Kenyan market or shop.",
          },
          questions: [
            q(
              "g6-meas-money-1",
              "foundation",
              1,
              "A banana costs KSh 12. How much do 3 bananas cost?",
              { type: "numeric", value: 36, unit: "KSh" },
              [
                {
                  kind: "principle",
                  title: "Equal prices",
                  statement:
                    "Total cost = cost of one item \u00d7 number of items.",
                },
              ],
              [
                {
                  working: "12 \u00d7 3 = 36",
                  reasoning: "Three bananas cost three equal groups of KSh 12.",
                  marks: "B1",
                },
              ],
              "KSh 36",
            ),
            q(
              "g6-meas-money-2",
              "standard",
              2,
              "Asha buys bread for KSh 68.50 and milk for KSh 72. Find the total cost.",
              { type: "numeric", value: 140.5, unit: "KSh" },
              [
                {
                  kind: "convention",
                  title: "Money addition",
                  statement:
                    "Align decimal points when adding shillings and cents.",
                },
              ],
              [
                {
                  working: "KSh 72 = KSh 72.00",
                  reasoning:
                    "Writing two decimal places aligns shillings and cents.",
                  marks: "M1",
                },
                {
                  working: "68.50 + 72.00 = 140.50",
                  reasoning: "Add the amounts in matching place-value columns.",
                  marks: "A1",
                },
              ],
              "KSh 140.50",
            ),
            q(
              "g6-meas-money-3",
              "standard",
              2,
              "Kevin pays KSh 500 for a school bag costing KSh 367.50. How much change should he receive?",
              { type: "numeric", value: 132.5, unit: "KSh" },
              [
                {
                  kind: "principle",
                  title: "Change",
                  statement:
                    "Change is the amount paid minus the cost of the goods.",
                },
              ],
              [
                {
                  working: "KSh 500.00 - KSh 367.50",
                  reasoning:
                    "Subtract the price from the money paid to find the amount returned.",
                  marks: "M1",
                },
                {
                  working: "500.00 - 367.50 = 132.50",
                  reasoning: "Regroup one shilling as 100 cents where needed.",
                  marks: "A1",
                },
              ],
              "KSh 132.50",
            ),
            q(
              "g6-meas-money-4",
              "advanced",
              3,
              "A class buys 18 exercise books at KSh 42.50 each. They have KSh 800. Is this enough? If so, how much remains?",
              { type: "numeric", value: 35, unit: "KSh remaining" },
              [
                {
                  kind: "principle",
                  title: "Cost of equal items",
                  statement:
                    "Total cost = price per item \u00d7 number of items.",
                },
                {
                  kind: "principle",
                  title: "Remaining budget",
                  statement:
                    "Amount remaining = budget - total cost, provided the budget is at least the cost.",
                },
              ],
              [
                {
                  working: "18 \u00d7 42.50 = 765.00",
                  reasoning:
                    "Multiply the unit price by the number of books to find the total cost.",
                  marks: "M1",
                },
                {
                  working: "800.00 - 765.00 = 35.00",
                  reasoning:
                    "Subtract the cost from the available budget to find the balance.",
                  marks: "M1",
                },
                {
                  working: "Yes; KSh 35 remains.",
                  reasoning:
                    "The positive balance shows the KSh 800 budget is sufficient.",
                  marks: "A1",
                },
              ],
              "Yes; KSh 35 remains",
            ),
          ],
        },
      ],
    },
  ],
};
