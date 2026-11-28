import type { StrandSeed } from "../../types.ts";

export const measurements: StrandSeed = {
  slug: "measurements",
  title: "Measurements",
  subStrands: [
    {
      slug: "pythagorean-relationship",
      title: "Pythagorean relationship",
      description:
        "Use the Pythagorean relationship to find a missing side in a right-angled triangle.",
      concepts: [
        {
          slug: "pythagorean-relationship-in-context",
          title: "Applying the Pythagorean relationship",
          summary:
            "Identify the hypotenuse and calculate a missing side in a right-angled triangle.",
          lesson: {
            objectives: [
              "Identify the hypotenuse of a right-angled triangle",
              "Use the Pythagorean relationship to find a missing side",
              "Apply the result to a practical right-triangle problem",
            ],
            explanation: [
              "In a right-angled triangle, the hypotenuse is the side opposite the right angle and is the longest side. The Pythagorean relationship links the squares of the three side lengths.",
              "If the legs have lengths $a$ and $b$ and the hypotenuse has length $c$, then $a^2+b^2=c^2$. To find the hypotenuse, add the squares and take the square root. To find a leg, subtract the known leg's square from the hypotenuse's square before taking the square root.",
              "Use consistent length units throughout. Check that the proposed hypotenuse is longer than either leg and that the answer is reasonable for the context.",
            ],
            keyFacts: [
              {
                title: "Pythagorean relationship",
                statement:
                  "For a right-angled triangle, $a^2+b^2=c^2$, where $c$ is the hypotenuse.",
              },
              {
                title: "Finding a leg",
                statement:
                  "If $c$ and $a$ are known, then $b=\\sqrt{c^2-a^2}$.",
              },
            ],
            workedExample: {
              problem:
                "A right-angled triangle has perpendicular sides 6 cm and 8 cm. Find the hypotenuse.",
              steps: [
                "$c^2=6^2+8^2$",
                "$c^2=36+64=100$",
                "$c=\\sqrt{100}=10$ cm",
              ],
              answer: "10 cm",
            },
            commonMistakes: [
              "Using the relationship on a triangle that is not right-angled",
              "Treating a leg as the hypotenuse",
              "For a missing leg, adding squares instead of subtracting from the hypotenuse square",
            ],
            realLifeLink:
              "A builder can estimate the diagonal across a rectangular floor to check a right angle or plan a ramp.",
          },
          questions: [
            {
              key: "g7-py-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "In a right-angled triangle, which side is the hypotenuse?",
              answer: {
                type: "mcq",
                options: [
                  "The shortest side",
                  "The side opposite the right angle",
                  "Either side meeting the right angle",
                  "The side next to the smallest angle",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Hypotenuse",
                    statement:
                      "The hypotenuse is the side opposite the right angle and is the longest side.",
                  },
                ],
                steps: [
                  {
                    working: "Identify the side opposite the 90° angle.",
                    reasoning:
                      "The right angle determines which side is the hypotenuse.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "The side opposite the right angle",
              },
            },
            {
              key: "g7-py-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A right-angled triangle has shorter sides 5 cm and 12 cm. Find the hypotenuse.",
              answer: { type: "numeric", value: 13, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Pythagorean relationship",
                    statement:
                      "$a^2+b^2=c^2$ for a right-angled triangle, with c the hypotenuse.",
                  },
                ],
                steps: [
                  {
                    working: "$c^2=5^2+12^2=25+144=169$",
                    reasoning:
                      "The squares of the two perpendicular sides add to the hypotenuse square.",
                    marks: "M1",
                  },
                  {
                    working: "$c=\\sqrt{169}=13$ cm",
                    reasoning:
                      "Take the positive square root because a side length is positive.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "13 cm",
              },
            },
            {
              key: "g7-py-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A right-angled triangle has hypotenuse 10 cm and one shorter side 6 cm. Find the other shorter side.",
              answer: { type: "numeric", value: 8, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Pythagorean relationship",
                    statement:
                      "For legs a and b and hypotenuse c, $a^2+b^2=c^2$.",
                  },
                ],
                steps: [
                  {
                    working: "$b^2=10^2-6^2=100-36=64$",
                    reasoning:
                      "Subtract the known leg's square from the hypotenuse square.",
                    marks: "M1",
                  },
                  {
                    working: "$b=\\sqrt{64}=8$ cm",
                    reasoning:
                      "The positive square root gives the missing length.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "8 cm",
              },
            },
            {
              key: "g7-py-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A 13 m ladder rests against a vertical wall. Its foot is 5 m from the wall. How high up the wall does the ladder reach?",
              answer: { type: "numeric", value: 12, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Right-angle model",
                    statement:
                      "A vertical wall and horizontal ground meet at a right angle.",
                  },
                  {
                    kind: "formula",
                    title: "Pythagorean relationship",
                    statement:
                      "$a^2+b^2=c^2$, where the ladder is the hypotenuse.",
                  },
                ],
                steps: [
                  {
                    working: "$h^2+5^2=13^2$",
                    reasoning:
                      "The ladder is opposite the right angle, so it is the hypotenuse.",
                    marks: "M1",
                  },
                  {
                    working: "$h^2=169-25=144$",
                    reasoning:
                      "Subtract the horizontal distance square to isolate the height square.",
                    marks: "M1",
                  },
                  {
                    working: "$h=\\sqrt{144}=12$ m",
                    reasoning:
                      "The positive root is the height above the ground.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "12 m",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "length",
      title: "Length",
      description:
        "Choose suitable units and convert between common metric units of length.",
      concepts: [
        {
          slug: "metric-length-conversion",
          title: "Metric length and unit conversion",
          summary:
            "Convert between millimetres, centimetres, metres and kilometres and use the correct units.",
          lesson: {
            objectives: [
              "Choose an appropriate metric unit for a length",
              "Convert between mm, cm, m and km",
              "Solve a practical problem involving lengths in different units",
            ],
            explanation: [
              "Length is measured using metric units. One centimetre is 10 millimetres, one metre is 100 centimetres, and one kilometre is 1,000 metres.",
              "When converting to a smaller unit, multiply by the number of smaller units in one larger unit. When converting to a larger unit, divide by that number. Keep track of units at every step.",
              "Before adding or comparing lengths, express them in the same unit. A reasonable estimate helps detect a conversion error, such as confusing metres and centimetres.",
            ],
            keyFacts: [
              {
                title: "Metric relationships",
                statement:
                  "$10$ mm $=1$ cm; $100$ cm $=1$ m; $1,000$ m $=1$ km.",
              },
              {
                title: "Unit consistency",
                statement:
                  "Convert measurements to a common unit before combining them.",
              },
            ],
            workedExample: {
              problem: "Convert 3.45 km to metres.",
              steps: ["$1$ km $=1,000$ m.", "$3.45 \\times 1,000=3,450$."],
              answer: "3,450 m",
            },
            commonMistakes: [
              "Multiplying when converting to a larger unit",
              "Using an incorrect factor of 10 or 100",
              "Adding measurements in different units without converting",
            ],
            realLifeLink:
              "Metric conversions are used to read road distances, measure fabric and communicate lengths clearly in construction.",
          },
          questions: [
            {
              key: "g7-len-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "How many centimetres are in 4 metres?",
              answer: {
                type: "mcq",
                options: ["40 cm", "400 cm", "4,000 cm", "0.4 cm"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Metre conversion",
                    statement: "$1$ m $=100$ cm.",
                  },
                ],
                steps: [
                  {
                    working: "$4 \\times 100=400$",
                    reasoning: "Each metre contains 100 centimetres.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "400 cm",
              },
            },
            {
              key: "g7-len-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Convert 2,750 m to kilometres.",
              answer: { type: "numeric", value: 2.75, unit: "km" },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Kilometre conversion",
                    statement: "$1$ km $=1,000$ m.",
                  },
                ],
                steps: [
                  {
                    working: "$2,750 \\div 1,000$",
                    reasoning:
                      "Converting metres to the larger kilometre unit requires division by 1,000.",
                    marks: "M1",
                  },
                  {
                    working: "$2,750$ m $=2.75$ km",
                    reasoning:
                      "The conversion preserves the length while changing its unit.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "2.75 km",
              },
            },
            {
              key: "g7-len-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A tailor has 2 m 35 cm of fabric and cuts off 78 cm. How many centimetres remain?",
              answer: { type: "numeric", value: 157, unit: "cm" },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Metric conversion",
                    statement: "$1$ m $=100$ cm.",
                  },
                  {
                    kind: "principle",
                    title: "Subtraction",
                    statement:
                      "Convert quantities to a common unit before subtracting.",
                  },
                ],
                steps: [
                  {
                    working: "$2$ m $35$ cm $=235$ cm",
                    reasoning:
                      "Writing both lengths in centimetres allows direct subtraction.",
                    marks: "M1",
                  },
                  {
                    working: "$235-78=157$ cm",
                    reasoning:
                      "Subtracting the cut length gives the remaining fabric.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "157 cm",
              },
            },
            {
              key: "g7-len-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A marked walking route is 1.8 km long. A pupil walks 650 m in the morning and 725 m in the afternoon. How many metres of the route remain?",
              answer: { type: "numeric", value: 425, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Kilometre conversion",
                    statement: "$1$ km $=1,000$ m.",
                  },
                  {
                    kind: "principle",
                    title: "Remaining distance",
                    statement:
                      "Subtract the total distance already walked from the full route length.",
                  },
                ],
                steps: [
                  {
                    working: "$1.8$ km $=1,800$ m",
                    reasoning:
                      "Convert the route to metres to match the walks.",
                    marks: "M1",
                  },
                  {
                    working: "$650+725=1,375$ m",
                    reasoning: "Add the morning and afternoon distances.",
                    marks: "M1",
                  },
                  {
                    working: "$1,800-1,375=425$ m",
                    reasoning:
                      "The difference is the length of the route not yet walked.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "425 m",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "area",
      title: "Area",
      description:
        "Calculate and compare areas of rectangles, squares and compound rectilinear shapes.",
      concepts: [
        {
          slug: "area-of-rectangles-and-compound-shapes",
          title: "Area of rectangles and compound shapes",
          summary:
            "Apply area formulae and decompose a compound rectilinear region into simpler shapes.",
          lesson: {
            objectives: [
              "Calculate the area of rectangles and squares",
              "Use square units correctly",
              "Find a compound area by splitting or subtracting rectangles",
            ],
            explanation: [
              "Area measures the surface enclosed by a two-dimensional shape. It is measured in square units, such as cm$^2$ or m$^2$. The area of a rectangle is length multiplied by width.",
              "A square is a rectangle with equal side lengths, so its area is side multiplied by side. For a compound rectilinear shape, split the shape into rectangles that do not overlap, or subtract a missing rectangle from a larger one.",
              "Check that all lengths use the same unit before calculating. Label the final answer in square units, not ordinary length units.",
            ],
            keyFacts: [
              { title: "Rectangle", statement: "$A=l \\times w$." },
              {
                title: "Square",
                statement: "$A=s^2$. Area is expressed in square units.",
              },
            ],
            workedExample: {
              problem:
                "A rectangular classroom floor is 9 m long and 6 m wide. Find its area.",
              steps: ["$A=l \\times w$", "$A=9 \\times 6=54$"],
              answer: "$54$ m$^2$",
            },
            commonMistakes: [
              "Adding side lengths when asked for area",
              "Writing area in m instead of m$^2$",
              "Counting overlapping regions twice when splitting a shape",
            ],
            realLifeLink:
              "Area calculations help estimate floor tiles, paint coverage or the space available for a school garden.",
          },
          questions: [
            {
              key: "g7-ar-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Find the area of a rectangle 8 cm long and 3 cm wide.",
              answer: {
                type: "mcq",
                options: ["11 cm$^2$", "22 cm$^2$", "24 cm$^2$", "48 cm$^2$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a rectangle",
                    statement: "$A=l \\times w$.",
                  },
                ],
                steps: [
                  {
                    working: "$8 \\times 3=24$",
                    reasoning:
                      "Multiplying the side lengths gives the number of square centimetres covered.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "24 cm$^2$",
              },
            },
            {
              key: "g7-ar-2",
              difficulty: "standard",
              marks: 2,
              prompt: "A square plot has side length 15 m. Find its area.",
              answer: { type: "numeric", value: 225, unit: "m^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a square",
                    statement: "$A=s \\times s=s^2$.",
                  },
                ],
                steps: [
                  {
                    working: "$A=15 \\times 15$",
                    reasoning: "A square's two side lengths are equal.",
                    marks: "M1",
                  },
                  {
                    working: "$A=225$ m$^2$",
                    reasoning:
                      "The product is expressed in square metres because it measures area.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "225 m$^2$",
              },
            },
            {
              key: "g7-ar-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A rectangular classroom is 12 m long and 8 m wide. How much more area does it have than a 9 m by 8 m store room?",
              answer: { type: "numeric", value: 24, unit: "m^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a rectangle",
                    statement: "$A=l \\times w$.",
                  },
                  {
                    kind: "principle",
                    title: "Difference",
                    statement:
                      "Subtract the smaller area from the larger area to find how much more.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Classroom $=12 \\times 8=96$ m$^2$; store $=9 \\times 8=72$ m$^2$",
                    reasoning:
                      "Calculate each rectangular area using its length and width.",
                    marks: "M1",
                  },
                  {
                    working: "$96-72=24$ m$^2$",
                    reasoning: "The difference compares their covered areas.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "24 m$^2$",
              },
            },
            {
              key: "g7-ar-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "An L-shaped garden is made from a 12 m by 10 m rectangle with a 4 m by 3 m rectangular corner removed. Find the area of the garden.",
              answer: { type: "numeric", value: 108, unit: "m^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Rectangle area",
                    statement: "$A=l \\times w$.",
                  },
                  {
                    kind: "principle",
                    title: "Removing a region",
                    statement:
                      "Subtract the area removed from the area of the original whole rectangle.",
                  },
                ],
                steps: [
                  {
                    working: "Whole rectangle: $12 \\times 10=120$ m$^2$",
                    reasoning:
                      "The outer dimensions give the full enclosing rectangle.",
                    marks: "M1",
                  },
                  {
                    working: "Removed corner: $4 \\times 3=12$ m$^2$",
                    reasoning: "The cut-out is itself a rectangle.",
                    marks: "M1",
                  },
                  {
                    working: "$120-12=108$ m$^2$",
                    reasoning:
                      "Subtracting the missing corner leaves the L-shaped area.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "108 m$^2$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "money",
      title: "Money",
      description:
        "Use Kenyan shillings in calculations involving prices, change, budgets and unit costs.",
      concepts: [
        {
          slug: "money-budgets-and-change",
          title: "Money, budgets and change",
          summary:
            "Calculate totals, change and affordable quantities in familiar Kenyan shopping contexts.",
          lesson: {
            objectives: [
              "Add and subtract amounts of money",
              "Calculate the cost of several items",
              "Solve budget and change problems",
            ],
            explanation: [
              "Money calculations use the same place-value principles as decimal calculations. Align decimal points when amounts include cents, and write Kenyan currency as KSh rather than using a dollar sign.",
              "For a set of identical items, multiply the price of one item by the number bought. Add different item costs to find a total, then subtract that total from the amount paid to find change.",
              "A budget question may ask for the greatest number of items that can be bought. Divide the available amount by the unit price and use only whole items; check that the total does not exceed the budget.",
            ],
            keyFacts: [
              {
                title: "Total cost",
                statement:
                  "For identical items, total cost = number of items $\\times$ cost per item.",
              },
              {
                title: "Change",
                statement: "Change = amount paid $-$ total cost.",
              },
            ],
            workedExample: {
              problem:
                "A learner buys 3 pens at KSh 45 each and pays with KSh 200. Find the change.",
              steps: ["Cost $=3 \\times 45=135$", "Change $=200-135=65$"],
              answer: "KSh 65",
            },
            commonMistakes: [
              "Adding the unit price only once when several items are bought",
              "Subtracting the amount paid from the cost",
              "Allowing a fractional number of items in a whole-item budget",
            ],
            realLifeLink:
              "Money arithmetic supports responsible shopping at a dukka, market or school bookshop.",
          },
          questions: [
            {
              key: "g7-mon-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "A mandazi costs KSh 25. What is the cost of 4 mandazi?",
              answer: {
                type: "mcq",
                options: ["KSh 29", "KSh 75", "KSh 100", "KSh 125"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equal-item cost",
                    statement:
                      "Total cost equals the number of items multiplied by the price per item.",
                  },
                ],
                steps: [
                  {
                    working: "$4 \\times 25=100$",
                    reasoning:
                      "Four identical items cost four times the price of one.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "KSh 100",
              },
            },
            {
              key: "g7-mon-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A learner buys a ruler for KSh 38 and a notebook for KSh 125. How much change is received from KSh 200?",
              answer: { type: "numeric", value: 37, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total cost",
                    statement:
                      "Add the prices of all items to find the total spent.",
                  },
                  {
                    kind: "principle",
                    title: "Change",
                    statement:
                      "Change is the amount paid minus the total cost.",
                  },
                ],
                steps: [
                  {
                    working: "$38+125=163$",
                    reasoning: "Add the two item prices to find the bill.",
                    marks: "M1",
                  },
                  {
                    working: "$200-163=37$",
                    reasoning:
                      "Subtract the bill from the amount paid to find change.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 37",
              },
            },
            {
              key: "g7-mon-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school buys 15 exercise books at KSh 48 each. Find the total cost.",
              answer: { type: "numeric", value: 720, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Total cost",
                    statement:
                      "Total cost = quantity $\\times$ price per item.",
                  },
                ],
                steps: [
                  {
                    working: "$15 \\times 48$",
                    reasoning:
                      "Multiplication accounts for the same price paid for each of the 15 books.",
                    marks: "M1",
                  },
                  {
                    working: "$15 \\times 48=720$",
                    reasoning:
                      "The product is the full cost in Kenyan shillings.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 720",
              },
            },
            {
              key: "g7-mon-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A community group has KSh 2,500 for sugar costing KSh 185 per kilogram and must keep at least KSh 280 for transport. What is the greatest whole number of kilograms it can buy?",
              answer: { type: "numeric", value: 12, unit: "kg" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Budget constraint",
                    statement:
                      "The purchase cost plus money reserved cannot exceed the available amount.",
                  },
                  {
                    kind: "convention",
                    title: "Whole quantities",
                    statement:
                      "A quantity of whole kilograms must be a whole number.",
                  },
                ],
                steps: [
                  {
                    working: "$2,500-280=2,220$ available for sugar",
                    reasoning:
                      "Reserve the required transport money before determining the purchase budget.",
                    marks: "M1",
                  },
                  {
                    working: "$2,220 \\div 185=12$",
                    reasoning:
                      "Divide the purchase budget by the price per kilogram.",
                    marks: "M1",
                  },
                  {
                    working: "$12 \\times 185=2,220$",
                    reasoning:
                      "Twelve kilograms use the available purchase budget exactly, so this is the greatest possible number.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "12 kg",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "time-distance-and-speed",
      title: "Time, distance and speed",
      description:
        "Relate distance, time and speed and convert common time and speed units.",
      concepts: [
        {
          slug: "speed-distance-time-problems",
          title: "Speed, distance and time",
          summary:
            "Use the relationship between speed, distance and time to solve travel problems.",
          lesson: {
            objectives: [
              "Use speed = distance divided by time",
              "Find distance or time when speed is known",
              "Use consistent units in travel calculations",
            ],
            explanation: [
              "Speed describes distance travelled per unit of time. The relationship is speed $=$ distance $\\div$ time, so distance $=$ speed $\\times$ time and time $=$ distance $\\div$ speed.",
              "Choose units that match: kilometres with hours gives kilometres per hour, while metres with seconds gives metres per second. Convert before using the relationship when units do not match.",
              "For a journey at a constant speed, multiply speed by elapsed time to find distance. For travel time, divide distance by speed and then express the answer in a suitable time unit.",
            ],
            keyFacts: [
              {
                title: "Speed formula",
                statement:
                  "$v=\\frac{d}{t}$, where $v$ is speed, $d$ is distance and $t$ is time.",
              },
              {
                title: "Rearrangements",
                statement: "$d=vt$ and $t=\\frac{d}{v}$.",
              },
            ],
            workedExample: {
              problem:
                "A cyclist travels 36 km in 3 hours at a constant speed. Find the speed.",
              steps: ["$v=\\frac{d}{t}$", "$v=\\frac{36}{3}=12$"],
              answer: "12 km/h",
            },
            commonMistakes: [
              "Multiplying distance by time to find speed",
              "Mixing minutes with hours without converting",
              "Giving a speed without its distance-per-time unit",
            ],
            realLifeLink:
              "Speed calculations help estimate travel times between towns or compare walking and matatu journeys.",
          },
          questions: [
            {
              key: "g7-tds-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A bus travels 120 km in 2 hours at a constant speed. What is its speed?",
              answer: {
                type: "mcq",
                options: ["60 km/h", "122 km/h", "240 km/h", "0.6 km/h"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Speed",
                    statement: "$v=\\frac{d}{t}$.",
                  },
                ],
                steps: [
                  {
                    working: "$120 \\div 2=60$",
                    reasoning:
                      "Divide distance by time to obtain distance travelled each hour.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "60 km/h",
              },
            },
            {
              key: "g7-tds-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A matatu travels at 70 km/h for 3 hours. How far does it travel?",
              answer: { type: "numeric", value: 210, unit: "km" },
              markscheme: {
                principles: [
                  { kind: "formula", title: "Distance", statement: "$d=vt$." },
                ],
                steps: [
                  {
                    working: "$d=70 \\times 3$",
                    reasoning:
                      "Distance is speed multiplied by time when the speed is constant.",
                    marks: "M1",
                  },
                  {
                    working: "$d=210$ km",
                    reasoning:
                      "The units are kilometres per hour multiplied by hours, leaving kilometres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "210 km",
              },
            },
            {
              key: "g7-tds-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A runner covers 1,500 m at 5 m/s. How many seconds does the run take?",
              answer: { type: "numeric", value: 300, unit: "s" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Time",
                    statement: "$t=\\frac{d}{v}$.",
                  },
                ],
                steps: [
                  {
                    working: "$t=1,500 \\div 5$",
                    reasoning: "Divide distance by speed to find elapsed time.",
                    marks: "M1",
                  },
                  {
                    working: "$t=300$ s",
                    reasoning:
                      "Metres divided by metres per second gives seconds.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "300 seconds",
              },
            },
            {
              key: "g7-tds-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school van travels 90 km at 60 km/h, then another 60 km at 40 km/h. Find its total travel time, excluding stops.",
              answer: { type: "numeric", value: 3, unit: "h" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Travel time",
                    statement: "$t=\\frac{d}{v}$.",
                  },
                  {
                    kind: "principle",
                    title: "Total time",
                    statement:
                      "Add the separate elapsed times for consecutive journey stages.",
                  },
                ],
                steps: [
                  {
                    working: "First stage: $90 \\div 60=1.5$ h",
                    reasoning:
                      "Find the time for the first distance at its stated speed.",
                    marks: "M1",
                  },
                  {
                    working: "Second stage: $60 \\div 40=1.5$ h",
                    reasoning:
                      "Calculate the second stage separately because its speed differs.",
                    marks: "M1",
                  },
                  {
                    working: "$1.5+1.5=3$ h",
                    reasoning:
                      "Adding both stage times gives total travel time.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "3 hours",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "temperature",
      title: "Temperature",
      description:
        "Read and compare temperatures and calculate changes in temperature using degrees Celsius.",
      concepts: [
        {
          slug: "temperature-reading-and-change",
          title: "Reading temperatures and temperature changes",
          summary:
            "Interpret temperatures on a scale and calculate increases and decreases in degrees Celsius.",
          lesson: {
            objectives: [
              "Read temperatures in degrees Celsius",
              "Calculate a temperature rise or fall",
              "Find an unknown temperature after a stated change",
            ],
            explanation: [
              "Temperature is commonly recorded in degrees Celsius, written °C. A temperature rise means the later temperature is greater; a fall means it is smaller.",
              "The change in temperature is the difference between the final and initial readings. For a rise, add the change to the initial reading. For a fall, subtract the change.",
              "Temperatures below zero are possible. Moving from $-2$°C to $4$°C is a rise of 6°C, because the readings are six degrees apart on the number line.",
            ],
            keyFacts: [
              {
                title: "Temperature rise",
                statement: "Final temperature = initial temperature + rise.",
              },
              {
                title: "Temperature fall",
                statement: "Final temperature = initial temperature - fall.",
              },
            ],
            workedExample: {
              problem:
                "The morning temperature is 18°C. It rises by 7°C. Find the new temperature.",
              steps: ["New temperature $=18+7$", "New temperature $=25$°C"],
              answer: "25°C",
            },
            commonMistakes: [
              "Adding when the temperature falls",
              "Confusing a temperature reading with a temperature change",
              "Ignoring negative values on a thermometer scale",
            ],
            realLifeLink:
              "Temperature readings help farmers, health workers and learners describe weather changes accurately.",
          },
          questions: [
            {
              key: "g7-temp-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "The temperature is 21°C and falls by 6°C. What is the new temperature?",
              answer: {
                type: "mcq",
                options: ["15°C", "27°C", "-15°C", "6°C"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Temperature decrease",
                    statement:
                      "A fall in temperature is subtracted from the initial reading.",
                  },
                ],
                steps: [
                  {
                    working: "$21-6=15$",
                    reasoning:
                      "Subtract the fall from the starting temperature.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "15°C",
              },
            },
            {
              key: "g7-temp-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A freezer is at -4°C. Its temperature rises by 9°C. What is the new temperature?",
              answer: { type: "numeric", value: 5, unit: "°C" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Temperature rise",
                    statement:
                      "Add a temperature rise to the initial reading, including when it is negative.",
                  },
                ],
                steps: [
                  {
                    working: "$-4+9$",
                    reasoning:
                      "A rise means move 9 degrees upward from -4 on the number line.",
                    marks: "M1",
                  },
                  {
                    working: "$-4+9=5$°C",
                    reasoning:
                      "Moving 4 degrees reaches zero, with 5 more degrees remaining.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "5°C",
              },
            },
            {
              key: "g7-temp-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "At 6 a.m. the temperature is 13°C. By midday it is 24°C. By how many degrees did it rise?",
              answer: { type: "numeric", value: 11, unit: "°C" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Temperature change",
                    statement:
                      "For an increase, change = final reading - initial reading.",
                  },
                ],
                steps: [
                  {
                    working: "$24-13$",
                    reasoning:
                      "Subtract the earlier reading from the later reading to find the increase.",
                    marks: "M1",
                  },
                  {
                    working: "$24-13=11$°C",
                    reasoning:
                      "The difference between the readings is the rise.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "11°C",
              },
            },
            {
              key: "g7-temp-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A town's temperature is -3°C before dawn. It rises by 8°C during the morning, then falls by 11°C by evening. What is the evening temperature?",
              answer: { type: "numeric", value: -6, unit: "°C" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Temperature rise",
                    statement: "Add a rise to the current temperature.",
                  },
                  {
                    kind: "principle",
                    title: "Temperature fall",
                    statement: "Subtract a fall from the current temperature.",
                  },
                ],
                steps: [
                  {
                    working: "$-3+8=5$°C",
                    reasoning:
                      "Apply the morning increase to the dawn reading.",
                    marks: "M1",
                  },
                  {
                    working: "$5-11$",
                    reasoning:
                      "Subtract the evening fall from the midday temperature.",
                    marks: "M1",
                  },
                  {
                    working: "$5-11=-6$°C",
                    reasoning:
                      "The negative result is below zero on the Celsius scale.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "-6°C",
              },
            },
          ],
        },
      ],
    },
  ],
};
