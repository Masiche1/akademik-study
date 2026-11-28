import type { GradeExtras } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, type MarkStep, type QuestionDraft } from "./_shared.ts";

type Diff = QuestionDraft["difficulty"];

/** Step helper: [working, reasoning, marks]. */
export const s = (
  working: string,
  reasoning: string,
  marks: string,
): MarkStep => ({ working, reasoning, marks });

/** Total marks = sum of the numbers in the KNEC codes (e.g. "M1 A1" = 2). */
export function markTotal(steps: MarkStep[]): number {
  return steps.reduce(
    (sum, st) =>
      sum + (st.marks.match(/\d+/g) ?? []).reduce((a, n) => a + Number(n), 0),
    0,
  );
}

export function qd(
  key: string,
  difficulty: Diff,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  steps: MarkStep[],
  examinerNotes?: string[],
): QuestionDraft {
  return {
    key,
    difficulty,
    prompt,
    answer,
    finalAnswer,
    steps,
    marks: markTotal(steps),
    ...(examinerNotes ? { examinerNotes } : {}),
  };
}

const areaPyramidCone = makeConcept({
  slug: "surface-area-pyramids-cones",
  title: "Surface area of pyramids and cones",
  summary:
    "Find the curved and total surface area of cones and square-based pyramids using slant height.",
  lesson: {
    objectives: [
      "Distinguish vertical height from slant height",
      "Calculate the curved and total surface area of a cone",
      "Calculate the total surface area of a square-based pyramid",
    ],
    explanation: [
      "The surface area of a solid is the total area of all its faces. A cone has one flat circular base and one curved surface. When opened out, the curved surface becomes part of a circle (a sector), and its area is $\\pi r l$ where $l$ is the slant height, the distance from the apex down the sloping side to the rim.",
      "Slant height is not the vertical height $h$. The vertical height, the radius and the slant height form a right-angled triangle, so $l=\\sqrt{r^2+h^2}$. Using $h$ instead of $l$ in the area formula underestimates the area, because the sloping side is longer than the straight-up height.",
      "A square-based pyramid has a square base and four identical triangles. Each triangle has area $\\frac12\\times\\text{base}\\times\\text{slant height}$. Total surface area is the base plus the four triangles. Always check whether the question needs the curved surface only (for example a tent with no floor) or the total.",
    ],
    keyFacts: [
      {
        title: "Cone",
        statement:
          "Curved area $=\\pi r l$; total area $=\\pi r^2+\\pi r l=\\pi r(r+l)$.",
      },
      { title: "Slant height of a cone", statement: "$l=\\sqrt{r^2+h^2}$" },
      {
        title: "Square pyramid",
        statement:
          "Total area $=a^2+4\\times\\frac12 a s=a^2+2as$, with slant height $s$ of each triangular face.",
      },
    ],
    workedExample: {
      problem:
        "A cone has radius 5 cm and vertical height 12 cm. Find its total surface area in terms of $\\pi$.",
      steps: [
        "Slant height $l=\\sqrt{5^2+12^2}=\\sqrt{169}=13$ cm.",
        "Total area $=\\pi r(r+l)=\\pi\\times5\\times(5+13)$.",
        "$=90\\pi$ cm².",
      ],
      answer: "$90\\pi$ cm² (about 282.7 cm²)",
    },
    commonMistakes: [
      "Using vertical height instead of slant height in $\\pi r l$",
      "Forgetting to add the base when the total surface area is required",
      "Using the diameter in place of the radius",
    ],
    realLifeLink:
      "Tent makers, roofing contractors and people painting conical grain stores or pyramid-shaped roofs need surface area to estimate material and cost.",
  },
  principles: [
    {
      kind: "formula",
      title: "Curved surface of a cone",
      statement:
        "Curved surface area $=\\pi r l$, where $l$ is the slant height.",
    },
    {
      kind: "law",
      title: "Pythagoras' theorem",
      statement:
        "$l^2=r^2+h^2$ in the right-angled triangle formed by height, radius and slant height.",
    },
    {
      kind: "formula",
      title: "Pyramid triangular faces",
      statement:
        "Each triangular face has area $\\frac12\\times\\text{base}\\times\\text{slant height}$.",
    },
  ],
  questions: [
    qd(
      "g9xb-sapc-1",
      "foundation",
      "A cone has base radius 7 cm and slant height 10 cm. Using $\\pi=\\frac{22}{7}$, what is its curved surface area?",
      {
        type: "mcq",
        options: ["154 cm²", "220 cm²", "440 cm²", "70 cm²"],
        correctIndex: 1,
      },
      "220 cm²",
      [
        s(
          "$\\pi r l=\\frac{22}{7}\\times7\\times10$",
          "Curved surface area of a cone is $\\pi r l$.",
          "M1",
        ),
        s("$=220$ cm²", "The 7 cancels with the denominator 7.", "A1"),
      ],
      ["154 is the base area $\\pi r^2$; 440 doubles the formula."],
    ),
    qd(
      "g9xb-sapc-2",
      "standard",
      "A square-based pyramid has a base of side 10 cm. Each triangular face has slant height 13 cm. Find the total surface area.",
      { type: "numeric", value: 360, unit: "cm²" },
      "360 cm²",
      [
        s("Base area $=10\\times10=100$", "The base is a square.", "B1"),
        s(
          "One triangle $=\\frac12\\times10\\times13=65$; four triangles $=260$",
          "Four identical triangular faces, each with area half base times slant height.",
          "M1",
        ),
        s(
          "Total $=100+260=360$ cm²",
          "Total surface area is base plus lateral faces.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-sapc-3",
      "standard",
      "A cone has base radius 6 cm and vertical height 8 cm. Calculate its total surface area, using $\\pi=3.142$, to 1 decimal place.",
      { type: "numeric", value: 301.6, tolerance: 0.5, unit: "cm²" },
      "About 301.6 cm²",
      [
        s(
          "$l=\\sqrt{6^2+8^2}=10$ cm",
          "Slant height from Pythagoras' theorem.",
          "M1 A1",
        ),
        s(
          "Total area $=\\pi r(r+l)=3.142\\times6\\times16$",
          "Total area includes the curved surface and the circular base.",
          "M1",
        ),
        s("$=301.6$ cm²", "Evaluate and round.", "A1"),
      ],
      [
        "Candidates who use $h=8$ instead of $l=10$ lose the method and accuracy marks.",
      ],
    ),
    qd(
      "g9xb-sapc-4",
      "advanced",
      "A conical tent with no floor has base radius 1.8 m and vertical height 2.4 m. Canvas costs KSh 400 per square metre. Find the cost of the canvas, to the nearest shilling. (Use $\\pi=3.142$.)",
      { type: "numeric", value: 6787, tolerance: 15, unit: "KSh" },
      "About KSh 6,787",
      [
        s(
          "$l=\\sqrt{1.8^2+2.4^2}=\\sqrt{9}=3$ m",
          "Slant height by Pythagoras' theorem.",
          "M1",
        ),
        s(
          "Curved area $=\\pi r l=3.142\\times1.8\\times3=16.97$ m²",
          "No floor, so only the curved surface is needed.",
          "M1 A1",
        ),
        s(
          "Cost $=16.97\\times400\\approx6787$",
          "Multiply area by price per square metre.",
          "M1 A1",
        ),
      ],
      ["The floor is not covered, so the base area must not be added."],
    ),
  ],
});

const volumePyramidCone = makeConcept({
  slug: "volume-of-pyramids-and-cones",
  title: "Volume of pyramids and cones",
  summary:
    "Use one third of base area times height to find the volume of pyramids and cones.",
  lesson: {
    objectives: [
      "State the volume formulas for pyramids and cones",
      "Use perpendicular height, not slant height, for volume",
      "Solve practical problems involving heaps and containers",
    ],
    explanation: [
      "A pyramid or a cone with the same base and height as a prism or cylinder holds exactly one third as much. That is why the volume formulas have a factor of $\\frac13$: $V=\\frac13\\times\\text{base area}\\times h$.",
      "For a cone the base is a circle, so $V=\\frac13\\pi r^2h$. For a square-based pyramid with side $a$, $V=\\frac13a^2h$. In both cases $h$ is the perpendicular (vertical) height from the apex to the base, never the slanting side.",
      "In word problems, first find the radius (half of any diameter given) and make sure all lengths are in the same unit. Leave the answer in cubic units, and use the stated value of $\\pi$.",
    ],
    keyFacts: [
      {
        title: "Pyramid",
        statement: "$V=\\frac13\\times\\text{base area}\\times h$",
      },
      { title: "Cone", statement: "$V=\\frac13\\pi r^2h$" },
      {
        title: "Height",
        statement: "Use the perpendicular height, not the slant height.",
      },
    ],
    workedExample: {
      problem:
        "Find the volume of a cone of radius 3 cm and height 7 cm, using $\\pi=\\frac{22}{7}$.",
      steps: [
        "$V=\\frac13\\pi r^2h=\\frac13\\times\\frac{22}{7}\\times9\\times7$.",
        "$=\\frac13\\times22\\times9=66$ cm³.",
      ],
      answer: "66 cm³",
    },
    commonMistakes: [
      "Omitting the factor $\\frac13$",
      "Using slant height as $h$",
      "Using the diameter as the radius",
    ],
    realLifeLink:
      "Estimating the amount of maize, sand or ballast in a conical heap, or the capacity of a funnel, relies on these formulas.",
  },
  principles: [
    {
      kind: "formula",
      title: "Volume of a pyramid",
      statement:
        "$V=\\frac13Ah$ where $A$ is the base area and $h$ the perpendicular height.",
    },
    {
      kind: "formula",
      title: "Volume of a cone",
      statement: "$V=\\frac13\\pi r^2h$.",
    },
    {
      kind: "convention",
      title: "Radius",
      statement: "The radius is half the diameter.",
    },
  ],
  questions: [
    qd(
      "g9xb-vpc-1",
      "foundation",
      "A pyramid has a base area of 36 cm² and a height of 9 cm. What is its volume?",
      {
        type: "mcq",
        options: ["324 cm³", "54 cm³", "108 cm³", "45 cm³"],
        correctIndex: 2,
      },
      "108 cm³",
      [
        s(
          "$V=\\frac13\\times36\\times9$",
          "Volume of a pyramid is one third of base area times height.",
          "M1",
        ),
        s("$=108$ cm³", "Evaluate.", "A1"),
      ],
      ["324 results from forgetting the one third."],
    ),
    qd(
      "g9xb-vpc-2",
      "standard",
      "A cone has base radius 3.5 cm and height 12 cm. Using $\\pi=\\frac{22}{7}$, find its volume.",
      { type: "numeric", value: 154, unit: "cm³" },
      "154 cm³",
      [
        s(
          "$V=\\frac13\\times\\frac{22}{7}\\times3.5^2\\times12$",
          "Substitute into $V=\\frac13\\pi r^2h$.",
          "M1",
        ),
        s(
          "$=\\frac{22}{7}\\times12.25\\times4=154$ cm³",
          "$\\frac13\\times12=4$ and $\\frac{12.25}{7}\\times22=38.5$, then $\\times4$.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-vpc-3",
      "standard",
      "A square-based pyramid has a base of side 8 m and a vertical height of 15 m. Find its volume.",
      { type: "numeric", value: 320, unit: "m³" },
      "320 m³",
      [
        s("Base area $=8\\times8=64$ m²", "The base is a square.", "B1"),
        s(
          "$V=\\frac13\\times64\\times15=320$ m³",
          "Apply the pyramid formula with perpendicular height.",
          "M1 A1",
        ),
      ],
    ),
    qd(
      "g9xb-vpc-4",
      "advanced",
      "A heap of maize is in the shape of a cone with diameter 6 m and height 2.5 m. Find the volume of the heap, using $\\pi=3.142$, to 2 decimal places.",
      { type: "numeric", value: 23.57, tolerance: 0.05, unit: "m³" },
      "About 23.57 m³",
      [
        s("Radius $=6\\div2=3$ m", "The radius is half the diameter.", "B1"),
        s(
          "$V=\\frac13\\times3.142\\times3^2\\times2.5$",
          "Substitute into the cone formula.",
          "M1",
        ),
        s(
          "$=23.57$ m³",
          "$\\frac13\\times9\\times2.5=7.5$, and $7.5\\times3.142=23.565$.",
          "A1",
        ),
      ],
      ["Using 6 as the radius gives a volume four times too large."],
    ),
  ],
});

const densityMixtures = makeConcept({
  slug: "density-of-mixtures-and-weight",
  title: "Density of mixtures and weight",
  summary:
    "Find the density of a mixture from total mass and total volume, and convert mass to weight using W = mg.",
  lesson: {
    objectives: [
      "Calculate the density of a mixture or alloy",
      "Distinguish mass (kg) from weight (N)",
      "Use $W=mg$ with $g=10$ N/kg",
    ],
    explanation: [
      "Density is mass per unit volume, $\\rho=\\frac{m}{V}$. When two substances are mixed and the volumes simply add, the density of the mixture is the total mass divided by the total volume. It is not the average of the two densities unless the volumes are equal.",
      "To find each mass use $m=\\rho V$; to find a volume use $V=\\frac{m}{\\rho}$. Then add all masses and all volumes before dividing. Keep units consistent, for example g with cm³ or kg with m³.",
      "Mass is the amount of matter and is measured in kilograms. Weight is the pull of gravity on that mass and is a force measured in newtons: $W=mg$. In this course we use $g=10$ N/kg.",
    ],
    keyFacts: [
      {
        title: "Mixture density",
        statement: "$\\rho=\\frac{m_1+m_2}{V_1+V_2}$ when volumes add.",
      },
      { title: "Weight", statement: "$W=mg$, with $g=10$ N/kg." },
      {
        title: "Units",
        statement: "Mass is in kg or g; weight is in newtons (N).",
      },
    ],
    workedExample: {
      problem:
        "100 cm³ of liquid of density 0.9 g/cm³ is mixed with 100 cm³ of liquid of density 1.1 g/cm³. Find the density of the mixture.",
      steps: [
        "Masses: $0.9\\times100=90$ g and $1.1\\times100=110$ g; total 200 g.",
        "Total volume $=200$ cm³.",
        "Density $=200\\div200=1$ g/cm³.",
      ],
      answer: "1 g/cm³",
    },
    commonMistakes: [
      "Averaging the two densities when volumes are unequal",
      "Using mass in kilograms as if it were weight in newtons",
      "Mixing units such as g with m³",
    ],
    realLifeLink:
      "Jewellers test alloys, dairies check milk mixed with water and engineers estimate loads on water tanks using these ideas.",
  },
  principles: [
    {
      kind: "formula",
      title: "Density",
      statement: "$\\rho=\\frac{m}{V}$, so $m=\\rho V$.",
    },
    { kind: "formula", title: "Weight", statement: "$W=mg$ with $g=10$ N/kg." },
    {
      kind: "principle",
      title: "Additivity",
      statement:
        "For a mixture, total mass and total volume are added before computing density.",
    },
  ],
  questions: [
    qd(
      "g9xb-dmw-1",
      "foundation",
      "Taking $g=10$ N/kg, what is the weight of a 5 kg bag of sugar?",
      {
        type: "mcq",
        options: ["0.5 N", "5 N", "50 N", "500 N"],
        correctIndex: 2,
      },
      "50 N",
      [
        s(
          "$W=mg=5\\times10$",
          "Weight is mass times gravitational field strength.",
          "M1",
        ),
        s("$=50$ N", "Weight is measured in newtons.", "A1"),
      ],
    ),
    qd(
      "g9xb-dmw-2",
      "standard",
      "200 cm³ of a liquid of density 0.8 g/cm³ is mixed with 300 cm³ of a liquid of density 1.2 g/cm³. Find the density of the mixture.",
      { type: "numeric", value: 1.04, tolerance: 0.005, unit: "g/cm³" },
      "1.04 g/cm³",
      [
        s(
          "Masses: $0.8\\times200=160$ g; $1.2\\times300=360$ g",
          "Use $m=\\rho V$ for each liquid.",
          "M1",
        ),
        s(
          "Total mass $=520$ g; total volume $=500$ cm³",
          "Masses and volumes add.",
          "B1",
        ),
        s(
          "$\\rho=520\\div500=1.04$ g/cm³",
          "Divide total mass by total volume.",
          "A1",
        ),
      ],
      ["Averaging 0.8 and 1.2 to get 1.0 is a common error."],
    ),
    qd(
      "g9xb-dmw-3",
      "standard",
      "A tank holds 1.5 m³ of water. Water has a density of 1000 kg/m³. Taking $g=10$ N/kg, find the weight of the water.",
      { type: "numeric", value: 15000, unit: "N" },
      "15 000 N",
      [
        s("Mass $=1000\\times1.5=1500$ kg", "Use $m=\\rho V$.", "M1"),
        s("$W=1500\\times10=15000$ N", "Use $W=mg$.", "M1 A1"),
      ],
    ),
    qd(
      "g9xb-dmw-4",
      "advanced",
      "An alloy is made from 90 g of copper (density 9 g/cm³) and 70 g of zinc (density 7 g/cm³). Find the density of the alloy.",
      { type: "numeric", value: 8, tolerance: 0.01, unit: "g/cm³" },
      "8 g/cm³",
      [
        s(
          "Copper volume $=90\\div9=10$ cm³; zinc volume $=70\\div7=10$ cm³",
          "Use $V=\\frac{m}{\\rho}$ for each metal.",
          "M1 A1",
        ),
        s(
          "Total mass $=160$ g; total volume $=20$ cm³",
          "Add masses and add volumes.",
          "B1",
        ),
        s("$\\rho=160\\div20=8$ g/cm³", "Total mass over total volume.", "A1"),
      ],
    ),
  ],
});

const averageSpeed = makeConcept({
  slug: "average-speed-multi-stage-journeys",
  title: "Average speed over multi-stage journeys",
  summary:
    "Find average speed as total distance divided by total time, including stops and different speeds.",
  lesson: {
    objectives: [
      "Define average speed correctly",
      "Calculate total time over several stages",
      "Explain why average speed is not the mean of the speeds",
    ],
    explanation: [
      "Average speed is the total distance travelled divided by the total time taken: $\\text{average speed}=\\frac{\\text{total distance}}{\\text{total time}}$. It describes the constant speed that would cover the same distance in the same time.",
      "For a journey in stages, find the distance and time of each stage. If a speed and a distance are given, the time is $t=\\frac{d}{v}$. Add all distances and all times (including any rest stops if the question asks for the whole journey) before dividing.",
      "Averaging the speeds, such as $\\frac{60+40}{2}$, only works when equal times are spent at each speed. If equal distances are covered at different speeds, more time is spent at the slower speed, so the true average is lower.",
    ],
    keyFacts: [
      {
        title: "Average speed",
        statement: "Total distance $\\div$ total time.",
      },
      { title: "Time for a stage", statement: "$t=\\frac{d}{v}$" },
      {
        title: "Stops",
        statement:
          "Waiting time counts in the total time for the whole journey.",
      },
    ],
    workedExample: {
      problem:
        "A bus travels 100 km in 2 hours and then 80 km in 2 hours. Find its average speed.",
      steps: [
        "Total distance $=180$ km.",
        "Total time $=4$ h.",
        "Average speed $=180\\div4=45$ km/h.",
      ],
      answer: "45 km/h",
    },
    commonMistakes: [
      "Adding the speeds and dividing by the number of stages",
      "Leaving out stop time",
      "Mixing minutes and hours",
    ],
    realLifeLink:
      "Matatu and bus operators between Nairobi and Mombasa plan timetables using average speed that includes stops at Mtito Andei and Voi.",
  },
  principles: [
    {
      kind: "definition",
      title: "Average speed",
      statement: "Average speed is total distance divided by total time.",
    },
    { kind: "formula", title: "Time", statement: "$t=\\frac{d}{v}$" },
    {
      kind: "convention",
      title: "Units",
      statement: "Use km with hours for km/h.",
    },
  ],
  questions: [
    qd(
      "g9xb-asp-1",
      "foundation",
      "A car travels 120 km in 2 hours and then 30 km in 1 hour. What is its average speed for the whole journey?",
      {
        type: "mcq",
        options: ["45 km/h", "50 km/h", "90 km/h", "75 km/h"],
        correctIndex: 1,
      },
      "50 km/h",
      [
        s(
          "Total distance $=150$ km; total time $=3$ h",
          "Add the stages.",
          "M1",
        ),
        s(
          "$150\\div3=50$ km/h",
          "Average speed is total distance over total time.",
          "A1",
        ),
      ],
      ["45 comes from averaging 60 and 30."],
    ),
    qd(
      "g9xb-asp-2",
      "standard",
      "A matatu leaves Nairobi at 7:00 a.m. and reaches Mombasa, 480 km away, at 2:00 p.m., including a 1-hour stop. Find its average speed for the whole journey, to 2 decimal places.",
      { type: "numeric", value: 68.57, tolerance: 0.02, unit: "km/h" },
      "68.57 km/h",
      [
        s(
          "Total time $=7$ hours",
          "7:00 a.m. to 2:00 p.m. is 7 hours, and the stop is included.",
          "B1",
        ),
        s(
          "$480\\div7=68.57$ km/h",
          "Total distance divided by total time.",
          "M1 A1",
        ),
      ],
    ),
    qd(
      "g9xb-asp-3",
      "standard",
      "A driver covers 90 km at 60 km/h and then another 90 km at 90 km/h. Find the average speed for the 180 km.",
      { type: "numeric", value: 72, unit: "km/h" },
      "72 km/h",
      [
        s(
          "Times: $90\\div60=1.5$ h and $90\\div90=1$ h",
          "Use $t=\\frac{d}{v}$ for each stage.",
          "M1 A1",
        ),
        s("Total time $=2.5$ h", "Add the times.", "B1"),
        s("$180\\div2.5=72$ km/h", "Total distance over total time.", "A1"),
      ],
    ),
    qd(
      "g9xb-asp-4",
      "advanced",
      "Mary cycles 24 km from home to the market at 12 km/h and returns by the same route at 8 km/h. Find her average speed for the round trip.",
      { type: "numeric", value: 9.6, tolerance: 0.01, unit: "km/h" },
      "9.6 km/h",
      [
        s(
          "Going: $24\\div12=2$ h; returning: $24\\div8=3$ h",
          "Use $t=\\frac{d}{v}$.",
          "M1 A1",
        ),
        s(
          "Total distance $=48$ km; total time $=5$ h",
          "Round trip distance and total time.",
          "B1",
        ),
        s("$48\\div5=9.6$ km/h", "Not 10 km/h, the mean of the speeds.", "A1"),
      ],
      ["Candidates who answer 10 km/h average the speeds."],
    ),
  ],
});

const vatPaye = makeConcept({
  slug: "vat-and-paye-tax",
  title: "VAT and PAYE",
  summary:
    "Calculate VAT on prices, work back to the price before VAT, and find PAYE and net pay from banded tax rates.",
  lesson: {
    objectives: [
      "Add VAT to a price and work backwards from a VAT-inclusive price",
      "Calculate income tax (PAYE) using tax bands and personal relief",
      "Find net pay after deductions",
    ],
    explanation: [
      "Value Added Tax (VAT) is charged on goods and services. At a rate of 16%, the price including VAT is $116\\%$ of the price before VAT, so multiply by $1.16$. To go backwards, divide the inclusive price by $1.16$. Subtracting 16% of the inclusive price is wrong because the 16% was taken from the smaller original amount.",
      "Pay As You Earn (PAYE) is income tax deducted from salaries. Taxable pay is split into bands and each band is taxed at its own rate. Add the tax from the bands, then subtract the monthly personal relief to get the tax payable. Tax cannot be negative.",
      "Net pay is gross pay minus all deductions such as PAYE, NSSF and health contributions. Work in an organised table so each band is calculated separately.",
    ],
    keyFacts: [
      {
        title: "VAT forward",
        statement: "Price with VAT $=$ price $\\times1.16$ (at 16%).",
      },
      {
        title: "VAT backward",
        statement: "Price before VAT $=$ inclusive price $\\div1.16$.",
      },
      {
        title: "PAYE",
        statement: "Tax payable $=$ tax from bands $-$ personal relief.",
      },
    ],
    workedExample: {
      problem:
        "A TV costs KSh 20,000 before VAT at 16%. Find the price including VAT.",
      steps: [
        "VAT $=0.16\\times20000=3200$.",
        "Price including VAT $=20000+3200=23200$.",
      ],
      answer: "KSh 23,200",
    },
    commonMistakes: [
      "Finding 16% of the inclusive price when working backwards",
      "Taxing all income at the top rate",
      "Forgetting to subtract personal relief",
    ],
    realLifeLink:
      "Every shop receipt shows VAT, and every payslip shows PAYE, so these calculations help you check what you pay and what you take home.",
  },
  principles: [
    {
      kind: "principle",
      title: "VAT multiplier",
      statement:
        "A price with VAT at 16% is $116\\%$ of the original price, a multiplier of $1.16$.",
    },
    {
      kind: "principle",
      title: "Banded tax",
      statement: "Each portion of income is taxed at the rate of its own band.",
    },
    {
      kind: "formula",
      title: "Net pay",
      statement: "Net pay $=$ gross pay $-$ total deductions.",
    },
  ],
  questions: [
    qd(
      "g9xb-vat-1",
      "foundation",
      "A pair of shoes costs KSh 5,000 before VAT. How much VAT at 16% is charged?",
      {
        type: "mcq",
        options: ["KSh 80", "KSh 5,800", "KSh 800", "KSh 4,200"],
        correctIndex: 2,
      },
      "KSh 800",
      [
        s(
          "VAT $=\\frac{16}{100}\\times5000$",
          "VAT is a percentage of the price before VAT.",
          "M1",
        ),
        s("$=800$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xb-vat-2",
      "standard",
      "A sofa costs KSh 11,600 including 16% VAT. Find its price before VAT.",
      { type: "numeric", value: 10000, unit: "KSh" },
      "KSh 10,000",
      [
        s(
          "$116\\%\\ \\text{of original}=11600$",
          "The inclusive price is 116% of the original.",
          "M1",
        ),
        s("$11600\\div1.16=10000$", "Divide to reverse the increase.", "A1"),
      ],
      ["Taking 16% off 11,600 gives 9,744, which is wrong."],
    ),
    qd(
      "g9xb-vat-3",
      "standard",
      "Kamau earns a gross salary of KSh 50,000. His deductions are PAYE KSh 6,000, health contribution KSh 1,700 and NSSF KSh 1,080. Find his net pay.",
      { type: "numeric", value: 41220, unit: "KSh" },
      "KSh 41,220",
      [
        s(
          "Total deductions $=6000+1700+1080=8780$",
          "Add all deductions.",
          "M1 A1",
        ),
        s(
          "Net pay $=50000-8780=41220$",
          "Subtract deductions from gross pay.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-vat-4",
      "advanced",
      "Monthly tax bands: the first KSh 24,000 is taxed at 10%; the next KSh 8,333 at 25%; anything above KSh 32,333 at 30%. Personal relief is KSh 2,400 per month. Find the PAYE payable on a taxable pay of KSh 40,000.",
      { type: "numeric", value: 4383.35, tolerance: 0.5, unit: "KSh" },
      "KSh 4,383.35",
      [
        s(
          "First band: $0.10\\times24000=2400$",
          "Tax the first band at 10%.",
          "B1",
        ),
        s(
          "Second band: $0.25\\times8333=2083.25$",
          "Tax the next band at 25%.",
          "M1 A1",
        ),
        s(
          "Third band: $0.30\\times(40000-32333)=0.30\\times7667=2300.10$",
          "Only the excess above 32,333 is taxed at 30%.",
          "M1 A1",
        ),
        s(
          "$6783.35-2400=4383.35$",
          "Add the bands and subtract personal relief.",
          "A1",
        ),
      ],
      ["Taxing the whole KSh 40,000 at 30% is a serious error."],
    ),
  ],
});

const hirePurchase = makeConcept({
  slug: "hire-purchase-and-instalments",
  title: "Hire purchase",
  summary:
    "Compare cash price with hire purchase price made of a deposit and instalments, and find the extra cost.",
  lesson: {
    objectives: [
      "Calculate hire purchase price from deposit and instalments",
      "Find the extra cost of buying on credit",
      "Work out monthly instalments when interest is charged",
    ],
    explanation: [
      "Hire purchase lets a buyer take an item after paying a deposit, then pay the balance in equal instalments. The hire purchase price is the deposit plus all instalments: $\\text{HP price}=\\text{deposit}+n\\times\\text{instalment}$.",
      "The extra cost of credit is the HP price minus the cash price. It can be compared with the cash price as a percentage, which helps a buyer decide whether credit is worth it.",
      "Sometimes interest is charged on the balance. Find the balance (cash price minus deposit), calculate simple interest $I=\\frac{PRT}{100}$, add it to the balance and divide by the number of instalments. Always count the number of instalments carefully, for example 24 months for 2 years.",
    ],
    keyFacts: [
      { title: "HP price", statement: "Deposit $+$ all instalments." },
      { title: "Extra cost", statement: "HP price $-$ cash price." },
      { title: "Balance", statement: "Cash price $-$ deposit." },
    ],
    workedExample: {
      problem:
        "A radio has a cash price of KSh 8,000. On hire purchase, the deposit is KSh 2,000 and there are 6 instalments of KSh 1,200. Find the extra cost.",
      steps: [
        "Instalments total $=6\\times1200=7200$.",
        "HP price $=2000+7200=9200$.",
        "Extra cost $=9200-8000=1200$.",
      ],
      answer: "KSh 1,200",
    },
    commonMistakes: [
      "Forgetting to add the deposit",
      "Dividing by the wrong number of instalments",
      "Computing percentage extra on the HP price instead of the cash price",
    ],
    realLifeLink:
      "Furniture shops, phone dealers and bicycle sellers in Kenyan towns offer hire purchase, so understanding the real cost helps buyers choose wisely.",
  },
  principles: [
    {
      kind: "formula",
      title: "HP price",
      statement:
        "HP price $=$ deposit $+$ number of instalments $\\times$ instalment.",
    },
    {
      kind: "formula",
      title: "Simple interest",
      statement: "$I=\\frac{PRT}{100}$ with $T$ in years.",
    },
    {
      kind: "definition",
      title: "Extra cost",
      statement: "Extra cost is the HP price minus the cash price.",
    },
  ],
  questions: [
    qd(
      "g9xb-hp-1",
      "foundation",
      "A cooker has a cash price of KSh 28,000. On hire purchase the deposit is KSh 6,000 and there are 12 instalments of KSh 2,500. What is the hire purchase price?",
      {
        type: "mcq",
        options: ["KSh 28,000", "KSh 30,000", "KSh 36,000", "KSh 8,000"],
        correctIndex: 2,
      },
      "KSh 36,000",
      [
        s(
          "Instalments total $=12\\times2500=30000$",
          "Multiply instalment by number of months.",
          "M1",
        ),
        s("HP price $=6000+30000=36000$", "Add the deposit.", "A1"),
      ],
      ["KSh 30,000 omits the deposit."],
    ),
    qd(
      "g9xb-hp-2",
      "standard",
      "A fridge has a cash price of KSh 45,000. On hire purchase, the deposit is 20% of the cash price and the buyer pays 24 monthly instalments of KSh 2,000. How much more than the cash price does the buyer pay?",
      { type: "numeric", value: 12000, unit: "KSh" },
      "KSh 12,000",
      [
        s(
          "Deposit $=0.20\\times45000=9000$; instalments $=24\\times2000=48000$",
          "Find both parts of the HP price.",
          "M1 A1",
        ),
        s(
          "HP price $=57000$; extra $=57000-45000=12000$",
          "Extra cost is HP price minus cash price.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-hp-3",
      "standard",
      "A bed has a cash price of KSh 50,000. A buyer pays a deposit of KSh 10,000. The balance is charged simple interest at 15% per year for 2 years, and the total is repaid in 24 equal monthly instalments. Find each instalment, to the nearest cent.",
      { type: "numeric", value: 2166.67, tolerance: 0.01, unit: "KSh" },
      "KSh 2,166.67",
      [
        s(
          "Balance $=50000-10000=40000$",
          "Interest is charged on the balance only.",
          "B1",
        ),
        s(
          "$I=\\frac{40000\\times15\\times2}{100}=12000$",
          "Simple interest formula.",
          "M1 A1",
        ),
        s(
          "$(40000+12000)\\div24=2166.67$",
          "Divide the total owed by 24 months.",
          "M1 A1",
        ),
      ],
    ),
    qd(
      "g9xb-hp-4",
      "advanced",
      "A laptop has a cash price of KSh 80,000. On hire purchase the deposit is 25% of the cash price and there are 18 instalments of KSh 4,000. Express the extra cost as a percentage of the cash price.",
      { type: "numeric", value: 15, unit: "%" },
      "15%",
      [
        s("Deposit $=0.25\\times80000=20000$", "Find the deposit.", "B1"),
        s(
          "Instalments $=18\\times4000=72000$; HP price $=92000$",
          "Add deposit to instalments.",
          "M1 A1",
        ),
        s(
          "Extra $=12000$; $\\frac{12000}{80000}\\times100=15\\%$",
          "Express extra cost as a percentage of the cash price.",
          "M1 A1",
        ),
      ],
    ),
  ],
});

const limitsAccuracy = makeConcept({
  slug: "limits-of-accuracy-and-error",
  title: "Limits of accuracy",
  summary:
    "Find lower and upper bounds of rounded measurements and use them to find maximum and minimum calculated values.",
  lesson: {
    objectives: [
      "State the lower and upper bounds of a rounded measurement",
      "Use bounds to find maximum and minimum areas and speeds",
      "Distinguish absolute error from relative error",
    ],
    explanation: [
      "A rounded measurement hides the true value. If a length is 8.4 cm to the nearest 0.1 cm, the true value lies within half a unit of accuracy either side: $8.35\\leq L<8.45$. The half-unit is the maximum absolute error.",
      "To find the greatest possible result of a calculation, use the values that make it largest. For the area of a rectangle, multiply the two upper bounds. For a minimum area, multiply the lower bounds. For a speed $\\frac{d}{t}$, the maximum uses the upper bound of $d$ and the lower bound of $t$.",
      "Absolute error is the size of the difference between the measured and true values, $|\\text{measured}-\\text{true}|$. Relative error divides the absolute error by the true value and shows how serious the error is compared with the size of the measurement.",
    ],
    keyFacts: [
      {
        title: "Bounds",
        statement:
          "Lower and upper bounds are the measurement minus and plus half the unit of rounding.",
      },
      {
        title: "Maximum speed",
        statement: "Use upper bound of distance and lower bound of time.",
      },
      {
        title: "Relative error",
        statement: "$\\frac{\\text{absolute error}}{\\text{true value}}$",
      },
    ],
    workedExample: {
      problem: "A rod is 25 cm long to the nearest cm. State its bounds.",
      steps: [
        "Rounded to the nearest 1 cm, so half-unit is 0.5 cm.",
        "Lower bound $=24.5$ cm; upper bound $=25.5$ cm.",
      ],
      answer: "$24.5\\leq L<25.5$",
    },
    commonMistakes: [
      "Adding the whole unit instead of half a unit",
      "Using lower bounds for both numbers when finding a maximum",
      "Mixing up the bounds of the numerator and the denominator",
    ],
    realLifeLink:
      "Timing sprinters, measuring plots with a tape and calculating fertiliser or paint all involve rounded measurements whose limits affect the result.",
  },
  principles: [
    {
      kind: "principle",
      title: "Half-unit rule",
      statement:
        "A value rounded to a given unit lies within half that unit either side.",
    },
    {
      kind: "definition",
      title: "Relative error",
      statement: "Relative error is absolute error divided by the true value.",
    },
    {
      kind: "principle",
      title: "Extreme values",
      statement:
        "For a quotient, the maximum uses the largest numerator and the smallest denominator.",
    },
  ],
  questions: [
    qd(
      "g9xb-loa-1",
      "foundation",
      "A length is 8.4 cm, measured to the nearest 0.1 cm. Which statement gives the limits of the true length $L$?",
      {
        type: "mcq",
        options: [
          "$8.3\\leq L<8.5$",
          "$8.35\\leq L<8.45$",
          "$8.40\\leq L<8.50$",
          "$8.39\\leq L<8.41$",
        ],
        correctIndex: 1,
      },
      "$8.35\\leq L<8.45$",
      [
        s(
          "Half of $0.1=0.05$",
          "Bounds are half a unit of accuracy either side.",
          "M1",
        ),
        s(
          "$8.4-0.05=8.35$ and $8.4+0.05=8.45$",
          "Subtract and add the half-unit.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-loa-2",
      "standard",
      "A rectangle measures 12 cm by 8 cm, each to the nearest cm. Find the greatest possible area.",
      { type: "numeric", value: 106.25, unit: "cm²" },
      "106.25 cm²",
      [
        s("Upper bounds: 12.5 cm and 8.5 cm", "Half-unit is 0.5 cm.", "B1"),
        s(
          "$12.5\\times8.5=106.25$ cm²",
          "Maximum area uses both upper bounds.",
          "M1 A1",
        ),
      ],
    ),
    qd(
      "g9xb-loa-3",
      "standard",
      "The side of a square plot is 20 m to the nearest metre. Find the least possible area of the plot.",
      { type: "numeric", value: 380.25, unit: "m²" },
      "380.25 m²",
      [
        s("Lower bound of side $=19.5$ m", "Half-unit is 0.5 m.", "B1"),
        s(
          "$19.5^2=380.25$ m²",
          "Minimum area uses the lower bound of the side.",
          "M1 A1",
        ),
      ],
    ),
    qd(
      "g9xb-loa-4",
      "advanced",
      "A sprinter runs 100 m (to the nearest metre) in 12.5 s (to the nearest 0.1 s). Calculate the greatest possible average speed, to 2 decimal places.",
      { type: "numeric", value: 8.07, tolerance: 0.01, unit: "m/s" },
      "8.07 m/s",
      [
        s("Upper bound of distance $=100.5$ m", "Half-unit is 0.5 m.", "B1"),
        s("Lower bound of time $=12.45$ s", "Half-unit is 0.05 s.", "B1"),
        s(
          "$100.5\\div12.45=8.07$ m/s",
          "Largest distance over smallest time gives the maximum speed.",
          "M1 A1",
        ),
      ],
      [
        "Using the upper bound of the time gives the minimum, not the maximum, speed.",
      ],
    ),
  ],
});

export const measurementsExtras: GradeExtras = {
  measurements: {
    concepts: {
      area: [areaPyramidCone],
      "volume-of-solids": [volumePyramidCone],
      "mass-volume-weight-and-density": [densityMixtures],
      "time-distance-and-speed": [averageSpeed],
      money: [vatPaye, hirePurchase],
      "approximations-and-errors": [limitsAccuracy],
    },
  },
};
