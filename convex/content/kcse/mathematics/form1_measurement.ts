import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, num, q1, text } from "../../_bulk.ts";

const perimeterAreaVolume = makeConcept({
  slug: "perimeter-area-and-volume",
  title: "Perimeter, area and volume",
  summary:
    "Measure length, find perimeter and area of plane figures, and calculate the volume of cuboids.",
  lesson: {
    objectives: [
      "Calculate perimeter of rectangles and squares",
      "Find area of rectangles, squares and triangles",
      "Calculate volume of cuboids",
      "Choose correct metric units",
    ],
    explanation: [
      "Perimeter is the total distance around a shape. For a rectangle, $P=2(l+w)$; for a square of side $s$, $P=4s$. Area is the surface covered inside the shape: rectangle $A=lw$, square $A=s^2$, and triangle $A=\\frac12bh$ where $b$ is the base and $h$ the perpendicular height.",
      "Volume measures the space inside a solid. For a cuboid, $V=lwh$. Metric units follow powers of ten: length in mm, cm, m or km; area in cm² or m²; volume in cm³, m³ or litres, where $1\\text{ m}^3=1\\,000$ litres.",
      "Always check that the units in the answer match the units asked for. Perimeter uses length units, area uses square units and volume uses cubic units or litres.",
    ],
    keyFacts: [
      {
        title: "Rectangle",
        statement: "Perimeter $=2(l+w)$; area $=lw$.",
      },
      {
        title: "Triangle",
        statement: "Area $=\\frac12bh$.",
      },
      {
        title: "Cuboid",
        statement: "Volume $=lwh$; $1\\text{ m}^3=1\\,000$ litres.",
      },
    ],
    workedExample: {
      problem:
        "Find the area of a triangle with base $10$ cm and height $8$ cm.",
      steps: [
        "Use $A=\\frac12bh$.",
        "$A=\\frac12\\times10\\times8$.",
        "$A=40$ cm².",
      ],
      answer: "$40$ cm²",
    },
    commonMistakes: [
      "Using the slant side instead of the perpendicular height for a triangle",
      "Giving perimeter units when area is asked for",
      "Multiplying only two dimensions for a cuboid volume",
    ],
    realLifeLink:
      "Perimeter, area and volume are used for fencing fields, tiling floors, painting walls and measuring tanks and rooms.",
  },
  principles: [
    {
      kind: "formula",
      title: "Perimeter of a rectangle",
      statement: "$P=2(l+w)$.",
    },
    {
      kind: "formula",
      title: "Area of a triangle",
      statement: "$A=\\frac12bh$.",
    },
    {
      kind: "formula",
      title: "Volume of a cuboid",
      statement: "$V=lwh$.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-measurement-1",
      "foundation",
      "Find the perimeter of a rectangle $8$ cm long and $5$ cm wide.",
      num(26, "cm"),
      "$26$ cm",
      ["$P=2(l+w)=2(8+5)=2\\times13=26$ cm."],
    ),
    q1(
      "kcse-f1-math-measurement-2",
      "standard",
      "Find the area of a triangle with base $10$ cm and perpendicular height $8$ cm.",
      num(40, "cm²"),
      "$40$ cm²",
      ["$A=\\frac12bh=\\frac12\\times10\\times8=40$ cm²."],
    ),
    bq({
      key: "kcse-f1-math-measurement-3",
      difficulty: "standard",
      prompt:
        "A rectangular tank measures $5$ m by $4$ m by $3$ m. Find its volume in m³ and its capacity in litres.",
      answer: text([
        "60 m³ = 60\\,000 litres",
        "60 cubic metres and 60,000 litres",
      ]),
      finalAnswer: "$60$ m³ $= 60\\,000$ litres",
      steps: [
        ["Calculate the volume", "$V=lwh=5\\times4\\times3=60$ m³.", "M1"],
        [
          "Convert to litres",
          "$1\\text{ m}^3=1\\,000$ litres, so $60\\times1\\,000=60\\,000$ litres.",
          "A1",
        ],
      ],
    }),
  ],
});

const massTimeSpeed = makeConcept({
  slug: "mass-time-and-speed",
  title: "Mass, time and speed",
  summary:
    "Convert metric units of mass, length and time, find durations and use speed $=$ distance $\\div$ time.",
  lesson: {
    objectives: [
      "Convert between g and kg, mm/cm/m/km and time units",
      "Find elapsed time between two clock times",
      "Use speed, distance and time formulae",
      "Solve simple problems involving average speed",
    ],
    explanation: [
      "Metric conversions use powers of ten. For mass, $1\\text{ kg}=1\\,000\\text{ g}$; for length, $1\\text{ km}=1\\,000\\text{ m}$, $1\\text{ m}=100\\text{ cm}$ and $1\\text{ cm}=10\\text{ mm}$; for time, $1\\text{ hour}=60\\text{ minutes}$ and $1\\text{ minute}=60\\text{ seconds}$.",
      "Speed is the distance covered per unit time: $\\text{speed}=\\text{distance}\\div\\text{time}$. The related formulae are $\\text{distance}=\\text{speed}\\times\\text{time}$ and $\\text{time}=\\text{distance}\\div\\text{speed}$. Always keep the units consistent, for example km and hours for km/h.",
      "When finding elapsed time, count to the next hour or half hour first, then add the remaining minutes. For average speed, use total distance travelled divided by total time taken, including any stops.",
    ],
    keyFacts: [
      {
        title: "Conversions",
        statement:
          "$1\\text{ kg}=1\\,000\\text{ g}$, $1\\text{ km}=1\\,000\\text{ m}$, $1\\text{ h}=60\\text{ min}$.",
      },
      {
        title: "Speed",
        statement: "$\\text{speed}=\\text{distance}\\div\\text{time}$.",
      },
      {
        title: "Average speed",
        statement:
          "Average speed $=\\dfrac{\\text{total distance}}{\\text{total time}}$.",
      },
    ],
    workedExample: {
      problem: "A car travels $180$ km in $3$ hours. Find its average speed.",
      steps: [
        "Use speed $=$ distance $\\div$ time.",
        "$180 \\div 3 = 60$.",
        "The speed is $60$ km/h.",
      ],
      answer: "$60$ km/h",
    },
    commonMistakes: [
      "Converting km to m by multiplying by $100$ instead of $1\\,000$",
      "Using minutes with kilometres without converting to hours",
      "Dividing time by distance when finding speed",
    ],
    realLifeLink:
      "Mass, time and speed are used in buying and selling, travel planning, sports timing and delivery schedules.",
  },
  principles: [
    {
      kind: "formula",
      title: "Speed",
      statement: "$\\text{speed}=\\text{distance}\\div\\text{time}$.",
    },
    {
      kind: "convention",
      title: "Metric prefixes",
      statement:
        "Each step up a metric prefix multiplies by $10$; each step down divides by $10$.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-measurement-4",
      "foundation",
      "Convert $3.5$ km to metres.",
      num(3500, "m"),
      "$3\\,500$ m",
      ["$1\\text{ km}=1\\,000\\text{ m}$, so $3.5\\times1\\,000=3\\,500$ m."],
    ),
    q1(
      "kcse-f1-math-measurement-5",
      "standard",
      "Find the time from $9{:}45$ a.m. to $12{:}15$ p.m.",
      text(["2 hours 30 minutes", "2 h 30 min", "150 minutes"]),
      "$2$ h $30$ min",
      [
        "From $9{:}45$ to $12{:}15$: $15$ min to $10{:}00$, then $2$ h to $12{:}00$, then $15$ min to $12{:}15$.",
        "Total $= 15+120+15 = 150$ minutes $= 2$ h $30$ min.",
      ],
    ),
    bq({
      key: "kcse-f1-math-measurement-6",
      difficulty: "standard",
      prompt:
        "A lorry travels $240$ km in $4$ hours. Find its average speed and the time it will take to travel $300$ km at the same speed.",
      answer: text(["60 km/h; 5 hours", "60 km/h and 5 h"]),
      finalAnswer: "$60$ km/h; $5$ hours",
      steps: [
        ["Find the speed", "$240 \\div 4 = 60$ km/h.", "M1"],
        ["Find the time", "$300 \\div 60 = 5$ hours.", "A1"],
      ],
    }),
  ],
});

export const kcseMathF1MeasurementStrands: StrandSeed[] = [
  {
    slug: "measurement",
    title: "Measurement",
    subStrands: [
      {
        slug: "length-area-and-volume",
        title: "Length, area and volume",
        description:
          "Perimeter, area of plane figures and volume of cuboids with metric units.",
        concepts: [perimeterAreaVolume],
      },
      {
        slug: "mass-time-and-speed",
        title: "Mass, time and speed",
        description:
          "Metric conversions, elapsed time and speed-distance-time problems.",
        concepts: [massTimeSpeed],
      },
    ],
  },
];
