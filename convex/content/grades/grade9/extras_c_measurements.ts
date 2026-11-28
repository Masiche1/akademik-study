import { makeConcept } from "./_shared.ts";
import { qd, s } from "./extras_b_measurements.ts";

export const sectorsSegments = makeConcept({
  slug: "area-of-sectors-and-segments",
  title: "Area of sectors and segments",
  summary:
    "Find the area of a sector from its angle and radius, and the area of a segment by subtracting the triangle from the sector.",
  lesson: {
    objectives: [
      "Find the area of a sector using the angle at the centre",
      "Find the area of the triangle formed by two radii",
      "Find the area of a minor segment",
    ],
    explanation: [
      "A sector is a 'slice' of a circle bounded by two radii and an arc. The angle at the centre, $\\theta$, tells us what fraction of the full turn the slice is, so the sector area is $\\frac{\\theta}{360}\\times\\pi r^2$.",
      "A segment is the region between a chord and its arc. The sector is made of the segment plus the triangle formed by the two radii and the chord. Therefore, segment area $=$ sector area $-$ triangle area.",
      "The triangle area is $\\frac12r^2\\sin\\theta$. When $\\theta=90^\\circ$ this is simply $\\frac12r^2$, and when $\\theta=60^\\circ$ the triangle is equilateral.",
    ],
    keyFacts: [
      { title: "Sector", statement: "$A=\\frac{\\theta}{360}\\pi r^2$" },
      { title: "Triangle", statement: "$A=\\frac12r^2\\sin\\theta$" },
      { title: "Segment", statement: "Sector $-$ triangle." },
    ],
    workedExample: {
      problem:
        "Find the area of a sector of angle $90^\\circ$ and radius 14 cm. Use $\\pi=\\frac{22}{7}$.",
      steps: [
        "$\\frac{90}{360}=\\frac14$ of the circle.",
        "$\\frac14\\times\\frac{22}{7}\\times14^2=\\frac14\\times616=154$.",
      ],
      answer: "$154\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the diameter instead of the radius",
      "Forgetting to subtract the triangle for a segment",
      "Using $\\frac{\\theta}{180}$ instead of $\\frac{\\theta}{360}$",
    ],
    realLifeLink:
      "Irrigation sprinklers water sector-shaped areas, and arched windows and gates contain segments.",
  },
  principles: [
    {
      kind: "formula",
      title: "Area of a sector",
      statement:
        "$A=\\frac{\\theta}{360}\\times\\pi r^2$, where $\\theta$ is the angle at the centre.",
    },
    {
      kind: "formula",
      title: "Area of a triangle",
      statement:
        "$A=\\frac12ab\\sin C$, so the triangle of two radii is $\\frac12r^2\\sin\\theta$.",
    },
    {
      kind: "principle",
      title: "Segment",
      statement: "Segment area $=$ sector area $-$ triangle area.",
    },
  ],
  questions: [
    qd(
      "g9xc-sec-1",
      "foundation",
      "Find the area of a sector of angle $90^\\circ$ cut from a circle of radius 14 cm. Use $\\pi=\\frac{22}{7}$.",
      {
        type: "mcq",
        options: [
          "$44\\ \\mathrm{cm}^2$",
          "$154\\ \\mathrm{cm}^2$",
          "$308\\ \\mathrm{cm}^2$",
          "$616\\ \\mathrm{cm}^2$",
        ],
        correctIndex: 1,
      },
      "$154\\ \\mathrm{cm}^2$",
      [
        s(
          "$\\frac{90}{360}\\times\\frac{22}{7}\\times14^2$",
          "Sector formula.",
          "M1",
        ),
        s("$=\\frac14\\times616=154$", "Evaluate.", "A1"),
      ],
      ["$616$ is the area of the whole circle."],
    ),
    qd(
      "g9xc-sec-2",
      "standard",
      "A sector has angle $60^\\circ$ and radius 21 cm. Find its area in $\\mathrm{cm}^2$. Use $\\pi=\\frac{22}{7}$.",
      { type: "numeric", value: 231, unit: "cm²" },
      "$231\\ \\mathrm{cm}^2$",
      [
        s(
          "$\\frac{60}{360}\\times\\frac{22}{7}\\times21^2$",
          "Sector formula.",
          "M1",
        ),
        s("$=\\frac16\\times1386=231$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-sec-3",
      "standard",
      "A chord subtends an angle of $90^\\circ$ at the centre of a circle of radius 14 cm. Find the area of the minor segment. Use $\\pi=\\frac{22}{7}$.",
      { type: "numeric", value: 56, unit: "cm²" },
      "$56\\ \\mathrm{cm}^2$",
      [
        s(
          "Sector $=\\frac14\\times\\frac{22}{7}\\times196=154$",
          "Area of the sector.",
          "M1",
        ),
        s(
          "Triangle $=\\frac12\\times14\\times14=98$",
          "The radii are perpendicular.",
          "B1",
        ),
        s("Segment $=154-98=56$", "Sector minus triangle.", "A1"),
      ],
    ),
    qd(
      "g9xc-sec-4",
      "advanced",
      "A chord subtends an angle of $60^\\circ$ at the centre of a circle of radius 12 cm. Find the area of the minor segment to 2 decimal places. Use $\\pi=3.142$.",
      { type: "numeric", value: 13.05, tolerance: 0.02, unit: "cm²" },
      "$13.05\\ \\mathrm{cm}^2$",
      [
        s(
          "Sector $=\\frac{60}{360}\\times3.142\\times144$",
          "Sector formula.",
          "M1",
        ),
        s("$=75.41$", "Evaluate.", "A1"),
        s(
          "Triangle $=\\frac12\\times12\\times12\\times\\sin60^\\circ$",
          "Area of the triangle formed by the radii.",
          "M1",
        ),
        s("$=72\\times0.8660=62.35$", "Evaluate.", "A1"),
        s("Segment $=75.41-62.35=13.05$", "Sector minus triangle.", "A1"),
      ],
    ),
  ],
});

export const regularPolygons = makeConcept({
  slug: "area-of-regular-pentagons-and-hexagons",
  title: "Area of regular pentagons and hexagons",
  summary:
    "Split a regular polygon into identical triangles from its centre to find its area.",
  lesson: {
    objectives: [
      "Find the angle at the centre of a regular polygon",
      "Split a regular polygon into congruent triangles",
      "Calculate areas of regular pentagons and hexagons",
    ],
    explanation: [
      "Joining the centre of a regular $n$-sided polygon to each vertex makes $n$ identical isosceles triangles. Each has angle $\\frac{360^\\circ}{n}$ at the centre: $72^\\circ$ for a pentagon and $60^\\circ$ for a hexagon.",
      "Each triangle has base equal to the side $s$ and height equal to the apothem $a$, which is the perpendicular distance from the centre to a side. So the polygon's area is $n\\times\\frac12sa$.",
      "In a regular hexagon the six triangles are equilateral, each of area $\\frac{\\sqrt3}{4}s^2$. For a pentagon, find the apothem by trigonometry: $a=\\frac{s/2}{\\tan36^\\circ}$.",
    ],
    keyFacts: [
      { title: "Centre angle", statement: "$\\frac{360^\\circ}{n}$" },
      { title: "Area", statement: "$n\\times\\frac12\\times s\\times a$" },
      { title: "Hexagon", statement: "Six equilateral triangles." },
    ],
    workedExample: {
      problem:
        "A regular pentagon has side 8 cm and apothem 5.5 cm. Find its area.",
      steps: [
        "One triangle: $\\frac12\\times8\\times5.5=22$.",
        "Five triangles: $5\\times22=110$.",
      ],
      answer: "$110\\ \\mathrm{cm}^2$",
    },
    commonMistakes: [
      "Using the side from the centre to a vertex as the height",
      "Using the interior angle instead of the angle at the centre",
      "Forgetting to multiply by the number of triangles",
    ],
    realLifeLink:
      "Hexagonal paving blocks, honeycombs and pentagonal garden beds are measured this way.",
  },
  principles: [
    {
      kind: "property",
      title: "Angle at the centre",
      statement:
        "A regular $n$-gon has angle $\\frac{360^\\circ}{n}$ at the centre for each triangle.",
    },
    {
      kind: "formula",
      title: "Regular polygon area",
      statement:
        "$A=n\\times\\frac12\\times s\\times a$, where $a$ is the apothem.",
    },
    {
      kind: "formula",
      title: "Equilateral triangle",
      statement: "$A=\\frac{\\sqrt3}{4}s^2$.",
    },
  ],
  questions: [
    qd(
      "g9xc-poly-1",
      "foundation",
      "Lines are drawn from the centre of a regular hexagon to each vertex. How many equilateral triangles are formed?",
      { type: "mcq", options: ["4", "5", "6", "8"], correctIndex: 2 },
      "6",
      [
        s(
          "A hexagon has 6 vertices, so 6 triangles",
          "One triangle per side.",
          "B1",
        ),
        s(
          "Each centre angle is $\\frac{360^\\circ}{6}=60^\\circ$, so each triangle is equilateral",
          "Isosceles with a $60^\\circ$ apex.",
          "B1",
        ),
      ],
    ),
    qd(
      "g9xc-poly-2",
      "standard",
      "Find the area of a regular hexagon of side 6 cm, to 1 decimal place.",
      { type: "numeric", value: 93.5, tolerance: 0.1, unit: "cm²" },
      "$93.5\\ \\mathrm{cm}^2$",
      [
        s(
          "One triangle $=\\frac{\\sqrt3}{4}\\times36=15.59$",
          "Equilateral triangle formula.",
          "M1",
        ),
        s("$6\\times15.59$", "Six triangles.", "M1"),
        s("$=93.5$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-poly-3",
      "standard",
      "A regular pentagon has side 8 cm. The perpendicular distance from its centre to each side is 5.5 cm. Find its area.",
      { type: "numeric", value: 110, unit: "cm²" },
      "$110\\ \\mathrm{cm}^2$",
      [
        s(
          "One triangle $=\\frac12\\times8\\times5.5=22$",
          "Base is the side, height is the apothem.",
          "M1",
        ),
        s("$5\\times22$", "Five triangles.", "M1"),
        s("$=110$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-poly-4",
      "advanced",
      "Find the area of a regular pentagon of side 10 cm, to 1 decimal place.",
      { type: "numeric", value: 172, tolerance: 0.1, unit: "cm²" },
      "$172.0\\ \\mathrm{cm}^2$",
      [
        s(
          "Centre angle $72^\\circ$; half of each triangle has angle $36^\\circ$ and base 5 cm",
          "Bisect a triangle into right-angled halves.",
          "B1",
        ),
        s(
          "$a=\\frac{5}{\\tan36^\\circ}$",
          "Tangent in the right-angled half.",
          "M1",
        ),
        s("$a=6.882$", "Evaluate.", "A1"),
        s(
          "$5\\times\\frac12\\times10\\times6.882$",
          "Area of five triangles.",
          "M1",
        ),
        s("$=172.0$", "Evaluate.", "A1"),
      ],
    ),
  ],
});

export const localTime = makeConcept({
  slug: "local-time-and-longitudes",
  title: "Local time and time zones",
  summary:
    "Use longitude and time zones to find the local time in different cities of the world.",
  lesson: {
    objectives: [
      "Relate $15^\\circ$ of longitude to 1 hour",
      "Find time differences between places",
      "Find local arrival times for flights",
    ],
    explanation: [
      "The Earth turns $360^\\circ$ in 24 hours, so it turns $15^\\circ$ every hour, or $1^\\circ$ every 4 minutes. Places further east see the sun earlier, so their local time is ahead.",
      "To find a time difference from longitudes, subtract if both places are on the same side of the Greenwich meridian and add if they are on opposite sides. Then divide by 15 to get hours.",
      "Countries use time zones written relative to GMT. Kenya uses East Africa Time, GMT$+3$. For a flight, add the flight time to the departure time first, then convert to the destination's local time.",
    ],
    keyFacts: [
      { title: "Rate", statement: "$15^\\circ=1$ hour; $1^\\circ=4$ minutes." },
      { title: "East", statement: "East is ahead; west is behind." },
      { title: "Kenya", statement: "GMT$+3$." },
    ],
    workedExample: {
      problem:
        "Town A is at $30^\\circ$E and town B at $75^\\circ$E. Find the time difference.",
      steps: ["Same side: $75-30=45^\\circ$.", "$45\\div15=3$ hours."],
      answer: "3 hours (B is ahead)",
    },
    commonMistakes: [
      "Subtracting longitudes on opposite sides of Greenwich",
      "Moving the clock the wrong way",
      "Converting time zones before adding the flight time and then mixing them",
    ],
    realLifeLink:
      "Travellers, airlines and people calling relatives abroad must work out local times.",
  },
  principles: [
    {
      kind: "property",
      title: "Earth's rotation",
      statement:
        "The Earth rotates $360^\\circ$ in 24 hours, so $15^\\circ$ per hour.",
    },
    {
      kind: "principle",
      title: "Direction",
      statement: "Local time is ahead to the east and behind to the west.",
    },
    {
      kind: "convention",
      title: "Time zones",
      statement: "Time zones are given relative to GMT; Kenya is GMT$+3$.",
    },
  ],
  questions: [
    qd(
      "g9xc-time-1",
      "foundation",
      "How many degrees of longitude correspond to a time difference of 1 hour?",
      {
        type: "mcq",
        options: ["$4^\\circ$", "$15^\\circ$", "$24^\\circ$", "$360^\\circ$"],
        correctIndex: 1,
      },
      "$15^\\circ$",
      [
        s(
          "$360^\\circ\\div24$",
          "The Earth turns $360^\\circ$ in 24 hours.",
          "M1",
        ),
        s("$=15^\\circ$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-time-2",
      "standard",
      "Town A is at longitude $30^\\circ$E and town B at $75^\\circ$E. Find the difference in their local times, in hours.",
      { type: "numeric", value: 3, unit: "hours" },
      "3 hours",
      [
        s(
          "Difference $=75^\\circ-30^\\circ=45^\\circ$",
          "Both are east, so subtract.",
          "B1",
        ),
        s("$45\\div15=3$ hours", "$15^\\circ$ per hour.", "M1 A1"),
      ],
    ),
    qd(
      "g9xc-time-3",
      "standard",
      "It is 12:00 noon in Nairobi (GMT$+3$). What is the local time in London (GMT$+0$)?",
      {
        type: "text",
        accepted: [
          "9:00 am",
          "9:00 a.m.",
          "9:00",
          "09:00",
          "9 am",
          "9.00 am",
          "0900",
          "9:00am",
          "9am",
        ],
      },
      "9:00 a.m.",
      [
        s("London is 3 hours behind Nairobi", "Compare the GMT offsets.", "B1"),
        s("$12{:}00-3\\text{ h}=9{:}00$ a.m.", "Move the clock back.", "A1"),
      ],
    ),
    qd(
      "g9xc-time-4",
      "advanced",
      "A plane leaves Nairobi (GMT$+3$) at 22:15 local time. The flight to London (GMT$+0$) takes 8 h 30 min. Find the local time in London when it lands, using the 24-hour clock.",
      {
        type: "text",
        accepted: [
          "03:45",
          "3:45",
          "0345",
          "03:45 am",
          "3:45 am",
          "3.45 am",
          "03:45am",
          "3:45am",
        ],
      },
      "03:45 (the next day)",
      [
        s(
          "$22{:}15+8\\text{ h }30\\text{ min}$",
          "Add the flight time in Nairobi time.",
          "M1",
        ),
        s(
          "$=06{:}45$ the next day, Nairobi time",
          "Evaluate past midnight.",
          "A1",
        ),
        s("$06{:}45-3\\text{ h}$", "London is 3 hours behind.", "M1"),
        s("$=03{:}45$", "Local arrival time.", "A1"),
      ],
    ),
  ],
});

const TIMETABLE =
  "A bus timetable reads: Nairobi dep 07:30, Machakos 08:45, Kibwezi 11:05, Voi 12:50, Mombasa arr 15:20.";

export const travelTimetables = makeConcept({
  slug: "reading-travel-timetables",
  title: "Reading travel timetables",
  summary:
    "Read and interpret travel timetables to find journey times and average speeds.",
  lesson: {
    objectives: [
      "Convert between the 12-hour and 24-hour clocks",
      "Find journey durations from a timetable",
      "Find average speeds between stops",
    ],
    explanation: [
      "Timetables use the 24-hour clock. Times before 12:00 are a.m.; for times from 13:00, subtract 12 to get p.m. times.",
      "Duration $=$ arrival $-$ departure. Count up to the next full hour, then add the whole hours and the remaining minutes. Do not subtract as decimals, because one hour has 60 minutes, not 100.",
      "Average speed $=\\frac{\\text{distance}}{\\text{time}}$, with time in hours. Convert minutes to hours by dividing by 60, so 30 minutes is 0.5 h.",
    ],
    keyFacts: [
      { title: "Duration", statement: "Arrival $-$ departure." },
      { title: "Minutes to hours", statement: "Divide by 60." },
      { title: "Speed", statement: "$\\frac{d}{t}$" },
    ],
    workedExample: {
      problem: "Find the time from 07:30 to 15:20.",
      steps: [
        "07:30 to 08:00 is 30 min.",
        "08:00 to 15:00 is 7 h.",
        "15:00 to 15:20 is 20 min.",
        "Total: 7 h 50 min.",
      ],
      answer: "7 h 50 min",
    },
    commonMistakes: [
      "Subtracting times as decimals (15.20 $-$ 7.30 $=$ 7.90)",
      "Using minutes instead of hours for speed",
      "Confusing a.m. and p.m.",
    ],
    realLifeLink:
      "Bus, SGR and flight schedules are read like this to plan trips.",
  },
  principles: [
    {
      kind: "convention",
      title: "24-hour clock",
      statement:
        "Times run from 00:00 to 23:59; subtract 12 from hours above 12 for p.m.",
    },
    {
      kind: "formula",
      title: "Duration",
      statement: "Duration $=$ arrival time $-$ departure time.",
    },
    {
      kind: "formula",
      title: "Average speed",
      statement:
        "Average speed $=\\frac{\\text{total distance}}{\\text{total time}}$.",
    },
  ],
  questions: [
    qd(
      "g9xc-tt-1",
      "foundation",
      `${TIMETABLE} At what time does the bus reach Kibwezi in 12-hour clock time?`,
      {
        type: "mcq",
        options: ["11:05 p.m.", "1:05 p.m.", "11:05 a.m.", "10:05 a.m."],
        correctIndex: 2,
      },
      "11:05 a.m.",
      [
        s("11:05 is before 12:00", "Morning times are a.m.", "B1"),
        s("11:05 a.m.", "Write the time.", "B1"),
      ],
    ),
    qd(
      "g9xc-tt-2",
      "standard",
      `${TIMETABLE} How long does the whole journey from Nairobi to Mombasa take? Give your answer in minutes.`,
      { type: "numeric", value: 470, unit: "min" },
      "470 minutes (7 h 50 min)",
      [
        s("$15{:}20-07{:}30$", "Arrival minus departure.", "M1"),
        s("$=7$ h 50 min", "Count up through the hours.", "A1"),
        s("$7\\times60+50=470$ min", "Convert to minutes.", "B1"),
      ],
    ),
    qd(
      "g9xc-tt-3",
      "standard",
      `${TIMETABLE} The distance from Voi to Mombasa is 160 km. Find the average speed of the bus on this section, in km/h.`,
      { type: "numeric", value: 64, unit: "km/h" },
      "64 km/h",
      [
        s("Time $=12{:}50$ to $15{:}20=2.5$ h", "Duration in hours.", "B1"),
        s("$160\\div2.5$", "Speed $=\\frac{d}{t}$.", "M1"),
        s("$=64$ km/h", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-tt-4",
      "advanced",
      `${TIMETABLE} The times shown are arrival times, and the bus stops for 10 minutes at each of Machakos, Kibwezi and Voi. The total distance is 480 km. Find the average speed while the bus is moving, to 1 decimal place.`,
      { type: "numeric", value: 65.5, tolerance: 0.05, unit: "km/h" },
      "65.5 km/h",
      [
        s("Total time $=7$ h 50 min", "From 07:30 to 15:20.", "M1"),
        s(
          "Moving time $=7$ h 50 min $-30$ min $=7\\frac13$ h",
          "Subtract three 10-minute stops.",
          "M1",
        ),
        s("$480\\div7.333$", "Speed $=\\frac{d}{t}$.", "M1"),
        s("$=65.5$ km/h", "Evaluate.", "A1"),
      ],
    ),
  ],
});

export const velocityAcceleration = makeConcept({
  slug: "velocity-and-acceleration",
  title: "Velocity and acceleration",
  summary:
    "Distinguish speed from velocity and calculate uniform acceleration and deceleration.",
  lesson: {
    objectives: [
      "Define velocity and acceleration",
      "Calculate acceleration from a change in velocity",
      "Use $v=u+at$ and average velocity to find distance",
    ],
    explanation: [
      "Speed tells us how fast something moves. Velocity is speed in a stated direction. Acceleration is the rate of change of velocity: $a=\\frac{v-u}{t}$, where $u$ is the initial velocity and $v$ the final velocity. Its unit is metres per second per second, $\\mathrm{m/s^2}$.",
      "A negative acceleration is called a deceleration (retardation): the body is slowing down. Always convert km/h to m/s first by dividing by 3.6.",
      "Rearranging gives $v=u+at$. With uniform acceleration the average velocity is $\\frac{u+v}{2}$, so the distance covered is $\\frac{u+v}{2}\\times t$.",
    ],
    keyFacts: [
      { title: "Acceleration", statement: "$a=\\frac{v-u}{t}$" },
      { title: "Final velocity", statement: "$v=u+at$" },
      { title: "Conversion", statement: "km/h $\\div3.6=$ m/s." },
    ],
    workedExample: {
      problem:
        "A car accelerates from rest to 20 m/s in 8 s. Find its acceleration.",
      steps: ["$a=\\frac{20-0}{8}$.", "$a=2.5\\ \\mathrm{m/s^2}$."],
      answer: "$2.5\\ \\mathrm{m/s^2}$",
    },
    commonMistakes: [
      "Mixing km/h and m/s",
      "Writing $\\frac{u-v}{t}$",
      "Forgetting that 'from rest' means $u=0$",
    ],
    realLifeLink:
      "Road safety engineers use deceleration to set safe braking distances for matatus and lorries.",
  },
  principles: [
    {
      kind: "definition",
      title: "Velocity",
      statement: "Velocity is speed in a given direction.",
    },
    {
      kind: "formula",
      title: "Acceleration",
      statement: "$a=\\frac{v-u}{t}$, measured in $\\mathrm{m/s^2}$.",
    },
    {
      kind: "formula",
      title: "Distance with uniform acceleration",
      statement: "$s=\\frac{u+v}{2}\\times t$.",
    },
  ],
  questions: [
    qd(
      "g9xc-acc-1",
      "foundation",
      "Which of these is the unit of acceleration?",
      {
        type: "mcq",
        options: ["m/s", "$\\mathrm{m/s^2}$", "km", "s"],
        correctIndex: 1,
      },
      "$\\mathrm{m/s^2}$",
      [
        s(
          "$a=\\frac{\\text{change in velocity}}{\\text{time}}$",
          "Definition of acceleration.",
          "B1",
        ),
        s(
          "$\\frac{\\mathrm{m/s}}{\\mathrm{s}}=\\mathrm{m/s^2}$",
          "Divide the units.",
          "B1",
        ),
      ],
    ),
    qd(
      "g9xc-acc-2",
      "standard",
      "A car starts from rest and reaches 20 m/s in 8 seconds. Find its acceleration.",
      { type: "numeric", value: 2.5, unit: "m/s²" },
      "$2.5\\ \\mathrm{m/s^2}$",
      [
        s("$a=\\frac{20-0}{8}$", "From rest means $u=0$.", "M1"),
        s("$=2.5\\ \\mathrm{m/s^2}$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-acc-3",
      "standard",
      "A matatu travelling at 72 km/h brakes uniformly and stops in 10 seconds. Find its deceleration in $\\mathrm{m/s^2}$.",
      { type: "numeric", value: 2, unit: "m/s²" },
      "$2\\ \\mathrm{m/s^2}$",
      [
        s("$72\\div3.6=20$ m/s", "Convert km/h to m/s.", "B1"),
        s("$a=\\frac{0-20}{10}=-2$", "Final velocity is 0.", "M1"),
        s(
          "Deceleration $=2\\ \\mathrm{m/s^2}$",
          "A negative acceleration is a deceleration.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xc-acc-4",
      "advanced",
      "A cyclist moving at 4 m/s accelerates uniformly at $1.5\\ \\mathrm{m/s^2}$ for 6 seconds. Find the distance covered in these 6 seconds.",
      { type: "numeric", value: 51, unit: "m" },
      "51 m",
      [
        s("$v=u+at=4+1.5\\times6$", "Final velocity.", "M1"),
        s("$v=13$ m/s", "Evaluate.", "A1"),
        s("$s=\\frac{4+13}{2}\\times6$", "Average velocity times time.", "M1"),
        s("$=51$ m", "Evaluate.", "A1"),
      ],
    ),
  ],
});
