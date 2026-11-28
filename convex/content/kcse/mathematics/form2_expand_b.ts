import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Mathematics expansion B.
 * Extends the existing strands with: trigonometric ratios;
 * bearings and scales in depth; loci; circle theorems;
 * transformations; deeper probability; and cumulative frequency.
 * Question keys use the prefix kcmath2-b-. */

const trigRatios = makeConcept({
  slug: "trigonometric-ratios",
  title: "Trigonometric ratios",
  summary:
    "Define sine, cosine and tangent in a right-angled triangle, evaluate them for standard angles, and use them to find missing sides and angles.",
  lesson: {
    objectives: [
      "Label opposite, adjacent and hypotenuse in a right-angled triangle",
      "Write down $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$ as ratios",
      "Evaluate trig ratios for $30^\\circ$, $45^\\circ$ and $60^\\circ$",
      "Use trig ratios to find a missing side or angle",
    ],
    explanation: [
      "For an acute angle $\\theta$ in a right-angled triangle, name the sides relative to $\\theta$: the hypotenuse is always opposite the right angle; the opposite side faces $\\theta$; the adjacent side is next to $\\theta$ and the right angle. Then $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$ — remembered by SOH CAH TOA.",
      "Standard values: $\\sin 30^\\circ = \\frac12$, $\\cos 60^\\circ = \\frac12$, $\\tan 45^\\circ = 1$, $\\sin 45^\\circ = \\frac{\\sqrt2}{2} \\approx 0.707$, $\\cos 30^\\circ = \\frac{\\sqrt3}{2} \\approx 0.866$. The calculator gives the same values in degrees.",
      "To find a missing side, set up the ratio and solve. To find a missing angle, compute the ratio (e.g. $\\tan\\theta = \\frac{3}{4}$) and use the inverse function $\\tan^{-1}$ on a calculator.",
    ],
    keyFacts: [
      {
        title: "Definitions",
        statement:
          "$\\sin\\theta=\\frac{opp}{hyp}$; $\\cos\\theta=\\frac{adj}{hyp}$; $\\tan\\theta=\\frac{opp}{adj}$.",
      },
      {
        title: "SOH CAH TOA",
        statement: "Mnemonic for the three ratio definitions.",
      },
      {
        title: "Inverse ratios",
        statement:
          "$\\theta = \\sin^{-1}(\\text{ratio})$, $\\cos^{-1}$, $\\tan^{-1}$ give the angle.",
      },
    ],
    workedExample: {
      problem:
        "In a right-angled triangle, the side opposite angle $\\theta$ is $3$ cm and the hypotenuse is $5$ cm. Find $\\sin\\theta$ and $\\theta$.",
      steps: [
        "$\\sin\\theta = \\frac{3}{5} = 0.6$.",
        "$\\theta = \\sin^{-1}(0.6) \\approx 36.9^\\circ$.",
      ],
      answer: "$\\sin\\theta = 0.6$, $\\theta \\approx 36.9^\\circ$",
    },
    commonMistakes: [
      "Swapping opposite and adjacent when the angle changes",
      "Using degrees where the calculator is in radian mode",
      "Writing $\\tan\\theta = \\frac{adj}{opp}$ instead of $\\frac{opp}{adj}$",
    ],
    realLifeLink:
      "Trig ratios measure heights of buildings, distances across rivers, slopes of roofs and ramps, and angles of elevation and depression.",
  },
  principles: [
    {
      kind: "definition",
      title: "Trigonometric ratios",
      statement:
        "$\\sin\\theta=\\frac{opp}{hyp}$, $\\cos\\theta=\\frac{adj}{hyp}$, $\\tan\\theta=\\frac{opp}{adj}$.",
    },
    {
      kind: "formula",
      title: "Inverse ratios",
      statement:
        "If $\\sin\\theta = r$ then $\\theta = \\sin^{-1} r$ (similarly for cos and tan).",
    },
    {
      kind: "property",
      title: "Pythagoras link",
      statement:
        "The three sides satisfy $a^2+b^2=c^2$, so the ratios are interrelated.",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-trig-01",
      "foundation",
      "In a right-angled triangle, $\\sin\\theta$ equals which ratio?",
      mcq(
        [
          "$\\frac{adj}{hyp}$",
          "$\\frac{opp}{hyp}$",
          "$\\frac{opp}{adj}$",
          "$\\frac{hyp}{opp}$",
        ],
        1,
      ),
      "$\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
      ["SOH: sine is opposite over hypotenuse."],
    ),
    q1(
      "kcmath2-b-trig-02",
      "foundation",
      "$\\cos\\theta$ equals which ratio?",
      mcq(
        [
          "$\\frac{opp}{hyp}$",
          "$\\frac{opp}{adj}$",
          "$\\frac{adj}{hyp}$",
          "$\\frac{hyp}{adj}$",
        ],
        2,
      ),
      "$\\frac{\\text{adjacent}}{\\text{hypotenuse}}$",
      ["CAH: cosine is adjacent over hypotenuse."],
    ),
    q1(
      "kcmath2-b-trig-03",
      "foundation",
      "$\\tan\\theta$ equals which ratio?",
      mcq(
        [
          "$\\frac{opp}{hyp}$",
          "$\\frac{opp}{adj}$",
          "$\\frac{adj}{hyp}$",
          "$\\frac{hyp}{opp}$",
        ],
        1,
      ),
      "$\\frac{\\text{opposite}}{\\text{adjacent}}$",
      ["TOA: tangent is opposite over adjacent."],
    ),
    q1(
      "kcmath2-b-trig-04",
      "foundation",
      "The hypotenuse is the side opposite which angle?",
      mcq(
        [
          "the acute angle",
          "the right angle",
          "the obtuse angle",
          "the largest angle other than right",
        ],
        1,
      ),
      "The right angle",
      ["By definition the hypotenuse faces the right angle."],
    ),
    q1(
      "kcmath2-b-trig-05",
      "foundation",
      "What is $\\sin 30^\\circ$?",
      mcq(
        ["$\\frac{\\sqrt3}{2}$", "$\\frac12$", "$\\frac{\\sqrt2}{2}$", "$1$"],
        1,
      ),
      "$\\frac12$",
      ["Standard value: $\\sin 30^\\circ = 0.5$."],
    ),
    q1(
      "kcmath2-b-trig-06",
      "foundation",
      "What is $\\tan 45^\\circ$?",
      num(1),
      "$1$",
      ["At $45^\\circ$ opposite equals adjacent, so $\\tan = 1$."],
    ),
    q1(
      "kcmath2-b-trig-07",
      "foundation",
      "In SOH CAH TOA, what does TOA stand for?",
      mcq(
        [
          "tangent = opposite / hypotenuse",
          "tangent = opposite / adjacent",
          "tangent = adjacent / opposite",
          "total of angles",
        ],
        1,
      ),
      "Tangent = opposite / adjacent",
      ["TOA: tangent is opposite over adjacent."],
    ),
    q1(
      "kcmath2-b-trig-08",
      "foundation",
      "What is $\\cos 60^\\circ$?",
      num(0.5),
      "$0.5$",
      ["$\\cos 60^\\circ = \\frac12 = 0.5$."],
    ),
    bq({
      key: "kcmath2-b-trig-09",
      difficulty: "standard",
      prompt:
        "In a right-angled triangle, the side opposite $\\theta$ is $4$ cm, the adjacent side is $3$ cm. Find $\\tan\\theta$ and $\\theta$.",
      answer: text([
        "$\\tan\\theta = \\frac{4}{3}$, $\\theta \\approx 53.1^\\circ$",
        "tan = 4/3, 53.1 degrees",
      ]),
      finalAnswer:
        "$\\tan\\theta = \\frac{4}{3}$, $\\theta \\approx 53.1^\\circ$",
      steps: [
        [
          "Write ratio",
          "$\\tan\\theta = \\frac{opp}{adj} = \\frac{4}{3}$.",
          "M1",
        ],
        [
          "Invert",
          "$\\theta = \\tan^{-1}(\\frac{4}{3}) \\approx 53.1^\\circ$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-trig-10",
      "standard",
      "The hypotenuse of a right-angled triangle is $10$ cm and angle $\\theta$ has $\\sin\\theta = 0.6$. Find the side opposite $\\theta$.",
      num(6, "cm"),
      "$6$ cm",
      ["$\\sin\\theta = \\frac{opp}{10} = 0.6$, so opposite $= 6$ cm."],
    ),
    q1(
      "kcmath2-b-trig-11",
      "standard",
      "What is $\\sin 45^\\circ$ approximately?",
      num(0.707, "", 0.01),
      "$\\approx 0.707$",
      ["$\\sin 45^\\circ = \\frac{\\sqrt2}{2} \\approx 0.707$."],
    ),
    bq({
      key: "kcmath2-b-trig-12",
      difficulty: "standard",
      prompt:
        "A ladder $5$ m long leans against a wall, making angle $\\theta$ with the ground where $\\cos\\theta = 0.8$. How far is the foot of the ladder from the wall?",
      answer: num(4, "m"),
      finalAnswer: "$4$ m",
      steps: [
        [
          "Identify ratio",
          "Adjacent (distance to wall) over hypotenuse: $\\cos\\theta = \\frac{d}{5}$.",
          "M1",
        ],
        ["Solve", "$d = 5 \\times 0.8 = 4$ m.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-trig-13",
      "standard",
      "If $\\tan\\theta = 1$, what is the acute angle $\\theta$?",
      num(45),
      "$45^\\circ$",
      ["$\\tan 45^\\circ = 1$, so $\\theta = 45^\\circ$."],
    ),
    q1(
      "kcmath2-b-trig-14",
      "standard",
      "In a $3$-$4$-$5$ triangle, what is $\\sin$ of the angle opposite the side $3$?",
      num(0.6),
      "$0.6$",
      ["$\\sin = \\frac{opp}{hyp} = \\frac{3}{5} = 0.6$."],
    ),
    bq({
      key: "kcmath2-b-trig-15",
      difficulty: "standard",
      prompt:
        "Find the value of $x$ in the right-angled triangle where the hypotenuse is $13$ cm and the side adjacent to $\\theta$ is $5$ cm, using $\\cos\\theta$.",
      answer: text(["$\\cos\\theta = \\frac{5}{13}$", "cos = 5/13"]),
      finalAnswer: "$\\cos\\theta = \\frac{5}{13}$",
      steps: [
        [
          "Apply definition",
          "$\\cos\\theta = \\frac{adj}{hyp} = \\frac{5}{13}$.",
          "M1",
        ],
        [
          "State answer",
          "If $x$ denotes the ratio, $x = \\frac{5}{13}$.",
          "A1",
        ],
      ],
      notes: ["Accept $\\frac{5}{13} \\approx 0.385$."],
    }),
    q1(
      "kcmath2-b-trig-16",
      "standard",
      "Which is the largest of $\\sin 30^\\circ$, $\\cos 30^\\circ$, $\\tan 30^\\circ$?",
      mcq(
        [
          "$\\sin 30^\\circ$",
          "$\\cos 30^\\circ$",
          "$\\tan 30^\\circ$",
          "all equal",
        ],
        1,
      ),
      "$\\cos 30^\\circ$",
      [
        "$\\cos 30^\\circ \\approx 0.866$; $\\sin 30^\\circ = 0.5$; $\\tan 30^\\circ \\approx 0.577$.",
      ],
    ),
    bq({
      key: "kcmath2-b-trig-17",
      difficulty: "advanced",
      prompt:
        "From a point $20$ m from the base of a tree, the angle of elevation to the top is $\\theta$ with $\\tan\\theta = 0.75$. Find the height of the tree.",
      answer: num(15, "m"),
      finalAnswer: "$15$ m",
      steps: [
        ["Set up ratio", "$\\tan\\theta = \\frac{height}{20} = 0.75$.", "M1"],
        ["Solve", "Height $= 20 \\times 0.75 = 15$ m.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-trig-18",
      "standard",
      "If $\\sin\\theta = \\frac{5}{13}$ in a right-angled triangle, what is the hypotenuse when the opposite side is $5$ cm?",
      num(13, "cm"),
      "$13$ cm",
      ["$\\frac{5}{hyp}=\\frac{5}{13}$ gives hypotenuse $=13$ cm."],
    ),
    bq({
      key: "kcmath2-b-trig-19",
      difficulty: "advanced",
      prompt:
        "A right-angled triangle has sides $x$, $x+7$ and hypotenuse $x+8$ (legs $x$ and $x+7$). Find $x$.",
      answer: num(5),
      finalAnswer: "$x = 5$",
      steps: [
        ["Apply Pythagoras", "$x^2 + (x+7)^2 = (x+8)^2$.", "M1"],
        [
          "Expand and solve",
          "$2x^2+14x+49 = x^2+16x+64$; $x^2-2x-15=0$; $(x-5)(x+3)=0$; $x=5$ (reject $-3$).",
          "A1",
        ],
      ],
      notes: ["Check: $5^2+12^2 = 25+144=169=13^2$."],
    }),
    bq({
      key: "kcmath2-b-trig-20",
      difficulty: "advanced",
      prompt:
        "Find $\\theta$ if $\\cos\\theta = 0.28$, giving your answer to 1 decimal place.",
      answer: num(73.7, "degrees", 0.1),
      finalAnswer: "$\\theta \\approx 73.7^\\circ$",
      steps: [
        ["Apply inverse cosine", "$\\theta = \\cos^{-1}(0.28)$.", "M1"],
        [
          "Evaluate",
          "$\\theta \\approx 73.74^\\circ \\approx 73.7^\\circ$.",
          "A1",
        ],
      ],
      notes: ["Ensure calculator is in degree mode."],
    }),
  ],
});

const bearingsScales = makeConcept({
  slug: "bearings-and-scales-deeper",
  title: "Bearings and scales in depth",
  summary:
    "Use three-figure bearings to describe directions, find back bearings, and apply map scales to convert map distances to real distances.",
  lesson: {
    objectives: [
      "Write a three-figure bearing for a direction",
      "Find the back bearing and bearing between two points",
      "Apply a map scale to convert map measurements to real distances",
      "Solve multi-step bearing and scale problems",
    ],
    explanation: [
      "A bearing is measured clockwise from north and written as a three-figure angle, e.g. $060^\\circ$ or $240^\\circ$. The back bearing (the bearing from B back to A when the bearing from A to B is known) is found by adding or subtracting $180^\\circ$ so the result stays between $000^\\circ$ and $360^\\circ$.",
      "A scale such as $1:50\\,000$ means $1$ cm on the map represents $50\\,000$ cm $= 500$ m $= 0.5$ km on the ground. To convert, multiply the map distance by the scale factor in the required unit.",
      "In problems, draw a north line at each point, measure bearings clockwise, and combine with scale conversions to find real distances and directions.",
    ],
    keyFacts: [
      {
        title: "Three-figure bearing",
        statement:
          "Angle measured clockwise from north, written with three digits e.g. $045^\\circ$.",
      },
      {
        title: "Back bearing",
        statement:
          "Back bearing $=$ bearing $\\pm 180^\\circ$, adjusted into $[0^\\circ, 360^\\circ)$.",
      },
      {
        title: "Map scale",
        statement:
          "Scale $1:n$ means $1$ unit on map $= n$ units on ground; convert units carefully.",
      },
    ],
    workedExample: {
      problem:
        "The bearing of B from A is $070^\\circ$. Find the bearing of A from B.",
      steps: ["Back bearing $= 070^\\circ + 180^\\circ = 250^\\circ$."],
      answer: "$250^\\circ$",
    },
    commonMistakes: [
      "Measuring bearings anticlockwise instead of clockwise from north",
      "Writing two-figure bearings instead of three figures",
      "Forgetting to convert cm to m/km when using the scale",
    ],
    realLifeLink:
      "Bearings guide ships, aircraft and hikers; map scales are used in orienteering, navigation and town planning.",
  },
  principles: [
    {
      kind: "definition",
      title: "Bearing",
      statement:
        "The angle measured clockwise from north to the line joining two points.",
    },
    {
      kind: "convention",
      title: "Three figures",
      statement:
        "Bearings are always written with three digits, e.g. $060^\\circ$ not $60^\\circ$.",
    },
    {
      kind: "property",
      title: "Back bearing",
      statement:
        "The back bearing differs from the forward bearing by $180^\\circ$.",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-bear-01",
      "foundation",
      "A bearing is measured clockwise from which direction?",
      mcq(["north", "south", "east", "the positive x-axis"], 0),
      "North",
      ["Bearings are always measured clockwise from north."],
    ),
    q1(
      "kcmath2-b-bear-02",
      "foundation",
      "How is a bearing of exactly east written?",
      mcq(["$090^\\circ$", "$90^\\circ$", "$180^\\circ$", "$270^\\circ$"], 0),
      "$090^\\circ$",
      ["East is $90^\\circ$ clockwise from north, written with three figures."],
    ),
    q1(
      "kcmath2-b-bear-03",
      "foundation",
      "The bearing of B from A is $100^\\circ$. What is the back bearing (A from B)?",
      num(280),
      "$280^\\circ$",
      ["$100 + 180 = 280^\\circ$."],
    ),
    q1(
      "kcmath2-b-bear-04",
      "foundation",
      "A map has scale $1:10\\,000$. What real distance does $1$ cm on the map represent?",
      num(100, "m"),
      "$100$ m",
      ["$1$ cm $= 10\\,000$ cm $= 100$ m."],
    ),
    q1(
      "kcmath2-b-bear-05",
      "foundation",
      "The bearing of a point directly south of you is:",
      num(180),
      "$180^\\circ$",
      ["South is $180^\\circ$ clockwise from north."],
    ),
    q1(
      "kcmath2-b-bear-06",
      "foundation",
      "The bearing of a point due west is:",
      num(270),
      "$270^\\circ$",
      ["West is $270^\\circ$ clockwise from north."],
    ),
    q1(
      "kcmath2-b-bear-07",
      "foundation",
      "What does a scale of $1:50\\,000$ mean?",
      mcq(
        [
          "1 cm on map is 50 000 cm on ground",
          "1 m on map is 50 000 m on ground",
        ],
        0,
      ),
      "1 cm on the map represents 50\\,000 cm (500 m) on the ground",
      ["The ratio relates the same units on map and ground."],
    ),
    q1(
      "kcmath2-b-bear-08",
      "foundation",
      "On a map of scale $1:25\\,000$, two towns are $4$ cm apart. What is the real distance?",
      num(1, "km"),
      "$1$ km",
      ["$4 \\times 25\\,000 = 100\\,000$ cm $= 1$ km."],
    ),
    bq({
      key: "kcmath2-b-bear-09",
      difficulty: "standard",
      prompt:
        "The bearing of P from Q is $050^\\circ$. Find the bearing of Q from P.",
      answer: num(230),
      finalAnswer: "$230^\\circ$",
      steps: [
        ["Add 180 to get back bearing", "$050 + 180 = 230^\\circ$.", "M1"],
        [
          "Check range",
          "$230^\\circ$ is between $0^\\circ$ and $360^\\circ$. Correct.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-bear-10",
      "standard",
      "A ship sails on a bearing of $120^\\circ$. In which compass direction is it heading?",
      mcq(["southeast", "southwest", "northeast", "northwest"], 0),
      "Southeast",
      ["$120^\\circ$ is between east ($90^\\circ$) and south ($180^\\circ$)."],
    ),
    q1(
      "kcmath2-b-bear-11",
      "standard",
      "The bearing of B from A is $300^\\circ$. What is the bearing of A from B?",
      num(120),
      "$120^\\circ$",
      ["$300 - 180 = 120^\\circ$."],
    ),
    bq({
      key: "kcmath2-b-bear-12",
      difficulty: "standard",
      prompt:
        "On a map of scale $1:20\\,000$, the distance between two schools is $3.5$ cm. Find the real distance in km.",
      answer: num(0.7, "km"),
      finalAnswer: "$0.7$ km",
      steps: [
        ["Multiply by scale", "$3.5 \\times 20\\,000 = 70\\,000$ cm.", "M1"],
        ["Convert to km", "$70\\,000$ cm $= 700$ m $= 0.7$ km.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-bear-13",
      "standard",
      "A bearing must be written with how many figures?",
      num(3),
      "$3$ figures",
      ["Three-figure bearings are the convention."],
    ),
    bq({
      key: "kcmath2-b-bear-14",
      difficulty: "standard",
      prompt:
        "From point A, B is on a bearing of $045^\\circ$ and 8 km away. From B, A is on a bearing of $225^\\circ$. Is the back bearing correct? Explain.",
      answer: text(["Yes, $045 + 180 = 225$", "correct"]),
      finalAnswer: "Yes — back bearing $= 225^\\circ$",
      steps: [
        [
          "Compute back bearing",
          "$045^\\circ + 180^\\circ = 225^\\circ$.",
          "M1",
        ],
        [
          "Compare",
          "Matches the given bearing of A from B, so it is correct.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-bear-15",
      "standard",
      "A map distance of $2$ cm represents how many metres on a $1:5\\,000$ map?",
      num(100, "m"),
      "$100$ m",
      ["$2 \\times 5\\,000 = 10\\,000$ cm $= 100$ m."],
    ),
    bq({
      key: "kcmath2-b-bear-16",
      difficulty: "advanced",
      prompt:
        "A hiker walks 6 km from camp on a bearing of $060^\\circ$ to a lake, then returns on a different route. What is the bearing of camp from the lake if the hiker walks directly back?",
      answer: num(240),
      finalAnswer: "$240^\\circ$",
      steps: [
        [
          "Identify back bearing",
          "Walking directly back reverses the direction.",
          "M1",
        ],
        ["Compute", "$060^\\circ + 180^\\circ = 240^\\circ$.", "A1"],
      ],
      notes: ["Back bearing of $060^\\circ$ is $240^\\circ$."],
    }),
    q1(
      "kcmath2-b-bear-17",
      "standard",
      "Two towns are $5$ cm apart on a map of scale $1:40\\,000$. Find the real distance in metres.",
      num(2000, "m"),
      "$2\\,000$ m",
      ["$5 \\times 40\\,000 = 200\\,000$ cm $= 2\\,000$ m."],
    ),
    bq({
      key: "kcmath2-b-bear-18",
      difficulty: "advanced",
      prompt:
        "On a map, point X is 4 cm north of point Y. Using scale $1:10\\,000$, find the real distance between them.",
      answer: num(400, "m"),
      finalAnswer: "$400$ m",
      steps: [
        ["Apply scale", "$4 \\times 10\\,000 = 40\\,000$ cm.", "M1"],
        ["Convert", "$40\\,000$ cm $= 400$ m.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-bear-19",
      "standard",
      "The bearing of the sun at noon is approximately:",
      num(180),
      "$180^\\circ$",
      [
        "At noon the sun is due south (in the northern hemisphere), bearing $180^\\circ$.",
      ],
    ),
    bq({
      key: "kcmath2-b-bear-20",
      difficulty: "advanced",
      prompt:
        "A pilot flies from airport P on bearing $090^\\circ$ for 10 km to Q, then from Q on bearing $000^\\circ$ for 10 km to R. What is the bearing of P from R?",
      answer: num(225),
      finalAnswer: "$225^\\circ$",
      steps: [
        [
          "Set coordinates",
          "Take P at the origin; Q is 10 km due east of P, and R is 10 km due north of Q, so R is at (10, 10) relative to P.",
          "M1",
        ],
        [
          "Find bearing RP",
          "Vector RP points southwest at $45^\\circ$ to the south of west; the bearing is $180^\\circ + 45^\\circ = 225^\\circ$.",
          "A1",
        ],
      ],
      notes: [
        "PQ and QR are perpendicular and equal, so triangle PQR is an isosceles right triangle.",
      ],
    }),
  ],
});

const loci = makeConcept({
  slug: "loci-and-constructions",
  title: "Loci",
  summary:
    "Describe loci equidistant from points and lines, draw regions defined by distance inequalities, and find intersections of loci.",
  lesson: {
    objectives: [
      "State the locus equidistant from two points (perpendicular bisector)",
      "State the locus equidistant from two lines (angle bisector)",
      "Describe the locus of points a fixed distance from a point",
      "Shade regions defined by compound distance conditions",
    ],
    explanation: [
      "A locus is the set of all points satisfying a given condition. The locus of points equidistant from two fixed points A and B is the perpendicular bisector of AB. The locus of points equidistant from two intersecting lines is the pair of angle bisectors.",
      "The locus of points a fixed distance $r$ from a point is a circle of radius $r$; from a line it is a pair of parallel lines at distance $r$ on each side.",
      "Compound loci combine conditions: e.g. points within 4 cm of A and within 3 cm of B lie in the overlap of two circles — often a lens-shaped region or its boundary points.",
    ],
    keyFacts: [
      {
        title: "Two points",
        statement:
          "Locus equidistant from A and B = perpendicular bisector of AB.",
      },
      {
        title: "Two lines",
        statement:
          "Locus equidistant from two intersecting lines = angle bisectors.",
      },
      {
        title: "Fixed distance",
        statement:
          "Distance $r$ from a point = circle radius $r$; from a line = two parallels.",
      },
    ],
    workedExample: {
      problem:
        "Describe the locus of points equidistant from A and B, two points 6 cm apart.",
      steps: [
        "It is the perpendicular bisector of AB.",
        "It passes through the midpoint of AB at right angles.",
      ],
      answer: "The perpendicular bisector of AB",
    },
    commonMistakes: [
      "Drawing a circle when the condition is equidistance from two points",
      "Forgetting both angle bisectors for two intersecting lines",
      "Not shading the correct overlap for 'within' conditions",
    ],
    realLifeLink:
      "Loci model coverage areas for phone masts, fire station response zones, and regions accessible within a time or distance limit.",
  },
  principles: [
    {
      kind: "definition",
      title: "Locus",
      statement:
        "The set of all points satisfying a stated geometric condition.",
    },
    {
      kind: "property",
      title: "Perpendicular bisector",
      statement:
        "Points equidistant from two points lie on the perpendicular bisector of the segment joining them.",
    },
    {
      kind: "property",
      title: "Angle bisector",
      statement:
        "Points equidistant from two intersecting lines lie on the angle bisectors.",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-locus-01",
      "foundation",
      "What is a locus?",
      text([
        "the set of all points satisfying a condition",
        "a type of circle",
      ]),
      "The set of all points satisfying a condition",
      ["Locus describes all positions meeting a rule."],
    ),
    q1(
      "kcmath2-b-locus-02",
      "foundation",
      "The locus of points equidistant from two points A and B is:",
      mcq(
        [
          "a circle",
          "the perpendicular bisector of AB",
          "a parallel line",
          "the line AB itself",
        ],
        1,
      ),
      "The perpendicular bisector of AB",
      ["Equidistant points form the perpendicular bisector."],
    ),
    q1(
      "kcmath2-b-locus-03",
      "foundation",
      "The locus of points 5 cm from a fixed point P is:",
      mcq(
        [
          "a straight line",
          "a circle of radius 5 cm centred at P",
          "a square",
          "two parallel lines",
        ],
        1,
      ),
      "A circle of radius 5 cm centred at P",
      ["Fixed distance from a point gives a circle."],
    ),
    q1(
      "kcmath2-b-locus-04",
      "foundation",
      "The locus of points equidistant from two intersecting lines is:",
      mcq(
        [
          "a circle",
          "the angle bisectors",
          "a perpendicular line",
          "a single parallel line",
        ],
        1,
      ),
      "The angle bisectors",
      ["Points equally distant from two lines lie on the bisectors."],
    ),
    q1(
      "kcmath2-b-locus-05",
      "foundation",
      "The locus of points 3 cm from a straight line is:",
      mcq(
        [
          "a circle",
          "two parallel lines 3 cm away",
          "a single line",
          "a square",
        ],
        1,
      ),
      "Two parallel lines 3 cm away",
      ["Fixed distance from a line gives two parallels, one each side."],
    ),
    q1(
      "kcmath2-b-locus-06",
      "foundation",
      "Where does the perpendicular bisector of AB cross AB?",
      mcq(
        ["at A", "at B", "at the midpoint of AB", "at right angles only at A"],
        2,
      ),
      "At the midpoint of AB",
      ["By definition it passes through the midpoint at 90 degrees."],
    ),
    q1(
      "kcmath2-b-locus-07",
      "foundation",
      "If M is the midpoint of AB and AB = 10 cm, what is the distance MA?",
      num(5, "cm"),
      "$5$ cm",
      ["The midpoint divides AB into two equal parts: $10/2 = 5$ cm."],
    ),
    q1(
      "kcmath2-b-locus-08",
      "foundation",
      "The locus of points inside a rectangle and 2 cm from one side is a strip parallel to that side. True or false?",
      text(["true", "false"]),
      "True",
      ["Fixed distance from a line gives parallel lines bounding a strip."],
    ),
    bq({
      key: "kcmath2-b-locus-09",
      difficulty: "standard",
      prompt:
        "Describe fully the locus of points equidistant from two parallel lines 8 cm apart.",
      answer: text([
        "the line midway between them",
        "a line parallel to both, 4 cm from each",
      ]),
      finalAnswer:
        "The line parallel to both lines, midway between them (4 cm from each)",
      steps: [
        [
          "Apply equidistance",
          "Points must be the same distance from each parallel line.",
          "M1",
        ],
        [
          "Locate",
          "That is the single parallel line midway between them, 4 cm from each.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-locus-10",
      "standard",
      "A point P is 6 cm from A and 6 cm from B. What can you say about P?",
      mcq(
        [
          "P lies on the perpendicular bisector of AB",
          "P lies on AB",
          "P is the midpoint",
        ],
        0,
      ),
      "P lies on the perpendicular bisector of AB",
      ["Equidistant from A and B means P is on the perpendicular bisector."],
    ),
    q1(
      "kcmath2-b-locus-11",
      "standard",
      "Two circles centred at A and B both have radius 4 cm. The intersection points of the circles lie on what locus relative to A and B?",
      mcq(["the perpendicular bisector of AB", "line AB", "a circle"], 0),
      "The perpendicular bisector of AB",
      [
        "Points 4 cm from both A and B are equidistant, hence on the perpendicular bisector.",
      ],
    ),
    bq({
      key: "kcmath2-b-locus-12",
      difficulty: "standard",
      prompt:
        "Describe the region of points that are within 5 cm of point A AND within 5 cm of point B, where AB = 8 cm.",
      answer: text([
        "the overlap (lens) of two circles radius 5 cm centred at A and B",
        "intersection of two circles",
      ]),
      finalAnswer:
        "The overlapping region of two circles of radius 5 cm centred at A and B",
      steps: [
        [
          "Translate conditions",
          "Within 5 cm of A: inside circle at A; within 5 cm of B: inside circle at B.",
          "M1",
        ],
        [
          "Combine",
          "The region satisfying both is the lens-shaped overlap of the two circles.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-locus-13",
      "standard",
      "A ship must stay at least 3 km from a lighthouse L. Describe the forbidden region.",
      mcq(
        [
          "inside a circle of radius 3 km centred at L",
          "outside the circle",
          "a square around L",
        ],
        0,
      ),
      "Inside a circle of radius 3 km centred at L",
      ["Within 3 km of L is the disc of radius 3 km."],
    ),
    q1(
      "kcmath2-b-locus-14",
      "standard",
      "The locus of points equidistant from a point and a line (not through the point) is a:",
      mcq(["circle", "parabola", "straight line", "ellipse"], 1),
      "A parabola",
      [
        "Equal distance from a focus (point) and directrix (line) defines a parabola.",
      ],
    ),
    bq({
      key: "kcmath2-b-locus-15",
      difficulty: "advanced",
      prompt:
        "A and B are 10 cm apart. Find all points that are 5 cm from A and 5 cm from B, and describe their locus.",
      answer: text(["the midpoint of AB", "one point, the midpoint"]),
      finalAnswer: "The midpoint of AB",
      steps: [
        [
          "Set up circles",
          "Circle centre A radius 5 and circle centre B radius 5.",
          "M1",
        ],
        [
          "Intersections",
          "Since AB = 10 = 5 + 5, the two circles touch externally at the midpoint of AB — exactly one point.",
          "A1",
        ],
      ],
      notes: [
        "When AB = 2r the circles touch at the midpoint: a single point.",
      ],
    }),
    q1(
      "kcmath2-b-locus-16",
      "standard",
      "Which locus describes points at a fixed distance from a corner of a rectangular field?",
      mcq(
        [
          "perpendicular bisector",
          "circle centred at the corner",
          "angle bisector",
          "diagonal",
        ],
        1,
      ),
      "A circle centred at the corner",
      ["Fixed distance from one point gives a circle."],
    ),
    bq({
      key: "kcmath2-b-locus-17",
      difficulty: "advanced",
      prompt:
        "A rectangular compound has corners at (0,0), (8,0), (8,6), (0,6) in metres. Describe the locus of points inside the compound at least 1 m from every wall.",
      answer: text([
        "a smaller rectangle from (1,1) to (7,5)",
        "inner rectangle",
      ]),
      finalAnswer:
        "The rectangle with corners $(1,1)$, $(7,1)$, $(7,5)$, $(1,5)$",
      steps: [
        [
          "Apply distance from walls",
          "At least 1 m from each wall means inside all four offset boundaries.",
          "M1",
        ],
        [
          "Find bounds",
          "x from 1 to 7, y from 1 to 5 — an inner rectangle.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-locus-18",
      "standard",
      "To construct the perpendicular bisector of AB you draw arcs of equal radius from A and B. What must be true of the radius?",
      mcq(
        [
          "greater than AB",
          "greater than half of AB",
          "equal to AB",
          "any radius works",
        ],
        1,
      ),
      "Greater than half of AB",
      ["Arcs must intersect, so radius must exceed half of AB."],
    ),
    bq({
      key: "kcmath2-b-locus-19",
      difficulty: "advanced",
      prompt:
        "Two roads leave junction O along bearings $000^\\circ$ (north) and $090^\\circ$ (east). At what bearing does the bisector of the angle between them (in the first quadrant) lie?",
      answer: num(45),
      finalAnswer: "$045^\\circ$",
      steps: [
        [
          "Find the two directions",
          "Roads along north ($000^\\circ$) and east ($090^\\circ$).",
          "M1",
        ],
        [
          "Bisect",
          "The bisector is halfway: $\\frac{0+90}{2} = 45^\\circ$, written $045^\\circ$.",
          "A1",
        ],
      ],
      notes: ["The other bisector is perpendicular at $225^\\circ$."],
    }),
    q1(
      "kcmath2-b-locus-20",
      "standard",
      "A point equidistant from all three vertices of a triangle is its:",
      mcq(["incentre", "circumcentre", "centroid", "orthocentre"], 1),
      "Circumcentre",
      ["The circumcentre is equidistant from all vertices."],
    ),
  ],
});

const circleTheorems = makeConcept({
  slug: "circle-theorems",
  title: "Circle theorems",
  summary:
    "Apply theorems about angles at the centre and circumference, angles in the same segment, semicircles, cyclic quadrilaterals, tangents and chord properties.",
  lesson: {
    objectives: [
      "State that the angle at the centre is twice the angle at the circumference",
      "Use angles in the same segment and the semicircle theorem",
      "Use properties of cyclic quadrilaterals",
      "Apply tangent and chord theorems",
    ],
    explanation: [
      "The angle subtended by an arc at the centre is twice the angle subtended at any point on the circumference: $\\angle AOB = 2\\angle ACB$ when both subtend arc AB. Angles in the same segment are equal.",
      "The angle in a semicircle is a right angle ($90^\\circ$). In a cyclic quadrilateral, opposite angles sum to $180^\\circ$. The tangent at a point is perpendicular to the radius at that point, and the two tangents from an external point are equal in length.",
      "The angle between a tangent and a chord equals the angle in the alternate segment.",
    ],
    keyFacts: [
      {
        title: "Centre theorem",
        statement:
          "Angle at centre $= 2 \\times$ angle at circumference for the same arc.",
      },
      {
        title: "Same segment",
        statement:
          "Angles subtended by the same chord in the same segment are equal.",
      },
      {
        title: "Semicircle",
        statement: "Angle in a semicircle is $90^\\circ$.",
      },
      {
        title: "Cyclic quadrilateral",
        statement:
          "Opposite angles of a cyclic quadrilateral sum to $180^\\circ$.",
      },
      {
        title: "Tangent",
        statement:
          "Tangent is perpendicular to radius; tangents from an external point are equal.",
      },
    ],
    workedExample: {
      problem:
        "Angle AOB at the centre is $80^\\circ$. Find angle ACB at the circumference subtending the same arc AB.",
      steps: [
        "Circumference angle is half the centre angle: $80/2$.",
        "$= 40^\\circ$.",
      ],
      answer: "$40^\\circ$",
    },
    commonMistakes: [
      "Using the wrong arc (the major arc gives the reflex/large angle)",
      "Forgetting that cyclic quadrilateral opposite angles sum to $180^\\circ$, not $90^\\circ$",
      "Assuming any angle in a circle is $90^\\circ$ — only semicircle angles are",
    ],
    realLifeLink:
      "Circle theorems explain gear design, bridge arches, satellite coverage zones and any curved structural geometry.",
  },
  principles: [
    {
      kind: "law",
      title: "Angle at centre",
      statement:
        "The angle subtended by an arc at the centre is twice the angle at the circumference.",
    },
    {
      kind: "law",
      title: "Angles in same segment",
      statement:
        "Angles subtended by the same chord in the same segment are equal.",
    },
    {
      kind: "law",
      title: "Semicircle angle",
      statement: "The angle in a semicircle is a right angle.",
    },
    {
      kind: "law",
      title: "Cyclic quadrilateral",
      statement: "Opposite angles of a cyclic quadrilateral are supplementary.",
    },
    {
      kind: "law",
      title: "Tangent properties",
      statement:
        "Tangent perpendicular to radius; tangents from external point equal.",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-circ-01",
      "foundation",
      "The angle subtended by an arc at the centre is ___ the angle at the circumference.",
      mcq(["equal to", "twice", "half", "four times"], 1),
      "Twice",
      ["Centre angle = 2 x circumference angle."],
    ),
    q1(
      "kcmath2-b-circ-02",
      "foundation",
      "The angle in a semicircle is:",
      num(90),
      "$90^\\circ$",
      ["Semicircle theorem: always a right angle."],
    ),
    q1(
      "kcmath2-b-circ-03",
      "foundation",
      "Opposite angles of a cyclic quadrilateral sum to:",
      num(180),
      "$180^\\circ$",
      ["They are supplementary."],
    ),
    q1(
      "kcmath2-b-circ-04",
      "foundation",
      "A tangent to a circle is perpendicular to:",
      mcq(
        [
          "the chord",
          "the radius at the point of contact",
          "the diameter anywhere",
          "the circumference",
        ],
        1,
      ),
      "The radius at the point of contact",
      ["Tangent-radius perpendicularity holds at the contact point."],
    ),
    q1(
      "kcmath2-b-circ-05",
      "foundation",
      "Angles in the same segment are:",
      mcq(["supplementary", "equal", "perpendicular", "always 90 degrees"], 1),
      "Equal",
      ["Same chord, same segment, equal angles."],
    ),
    q1(
      "kcmath2-b-circ-06",
      "foundation",
      "Two tangents drawn from an external point to a circle are:",
      mcq(
        ["perpendicular", "equal in length", "parallel", "always diameters"],
        1,
      ),
      "Equal in length",
      ["Tangents from the same external point are congruent."],
    ),
    bq({
      key: "kcmath2-b-circ-07",
      difficulty: "standard",
      prompt:
        "Angle AOB at the centre is $120^\\circ$. Find angle ACB at the circumference on the minor arc AB.",
      answer: num(60),
      finalAnswer: "$60^\\circ$",
      steps: [
        ["Apply centre theorem", "$\\angle ACB = \\frac{120}{2}$.", "M1"],
        ["Evaluate", "$= 60^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-circ-08",
      "standard",
      "In a cyclic quadrilateral ABCD, angle A = $85^\\circ$. Find angle C.",
      num(95),
      "$95^\\circ$",
      ["Opposite angles sum to $180^\\circ$: $180 - 85 = 95^\\circ$."],
    ),
    q1(
      "kcmath2-b-circ-09",
      "standard",
      "Angle at circumference subtending an arc is $35^\\circ$. Find the angle at the centre for the same arc.",
      num(70),
      "$70^\\circ$",
      ["Centre angle is double: $35 \\times 2 = 70^\\circ$."],
    ),
    bq({
      key: "kcmath2-b-circ-10",
      difficulty: "standard",
      prompt:
        "AB is a diameter of a circle and C is on the circumference. Angle CAB = $30^\\circ$. Find angle ABC.",
      answer: num(60),
      finalAnswer: "$60^\\circ$",
      steps: [
        ["Apply semicircle theorem", "$\\angle ACB = 90^\\circ$.", "M1"],
        ["Triangle sum", "$\\angle ABC = 180 - 90 - 30 = 60^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-circ-11",
      "standard",
      "Two angles in the same segment subtending chord PQ are $48^\\circ$ and $x$. Find $x$.",
      num(48),
      "$48^\\circ$",
      ["Angles in the same segment are equal."],
    ),
    bq({
      key: "kcmath2-b-circ-12",
      difficulty: "standard",
      prompt:
        "A tangent touches a circle at T. The radius OT is drawn. What is the angle between tangent and OT?",
      answer: num(90),
      finalAnswer: "$90^\\circ$",
      steps: [
        [
          "State theorem",
          "Tangent is perpendicular to radius at contact.",
          "M1",
        ],
        ["Give angle", "$90^\\circ$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-circ-13",
      "standard",
      "In cyclic quadrilateral ABCD, angle A = $110^\\circ$. Find angle C.",
      num(70),
      "$70^\\circ$",
      [
        "Opposite angles of a cyclic quadrilateral sum to $180^\\circ$: $180 - 110 = 70^\\circ$.",
      ],
    ),
    q1(
      "kcmath2-b-circ-14",
      "standard",
      "The angle between a tangent and a chord equals the angle in the:",
      mcq(
        [
          "same segment",
          "alternate segment",
          "opposite segment",
          "major segment",
        ],
        1,
      ),
      "Alternate segment",
      ["Alternate segment theorem."],
    ),
    bq({
      key: "kcmath2-b-circ-15",
      difficulty: "advanced",
      prompt:
        "In a circle, chord AB subtends $40^\\circ$ at the circumference and angle AOB at the centre on the major arc. Find the reflex angle AOB.",
      answer: num(280),
      finalAnswer: "$280^\\circ$ (reflex)",
      steps: [
        [
          "Minor angle at centre",
          "Minor $\\angle AOB = 2 \\times 40 = 80^\\circ$.",
          "M1",
        ],
        ["Reflex", "Reflex angle $= 360 - 80 = 280^\\circ$.", "A1"],
      ],
      notes: ["Distinguish minor and reflex centre angles."],
    }),
    q1(
      "kcmath2-b-circ-16",
      "standard",
      "A quadrilateral is cyclic if:",
      mcq(
        [
          "its sides are equal",
          "all four vertices lie on a circle",
          "its diagonals bisect",
          "opposite sides parallel",
        ],
        1,
      ),
      "All four vertices lie on a circle",
      ["Cyclic means inscribed in a circle."],
    ),
    bq({
      key: "kcmath2-b-circ-17",
      difficulty: "advanced",
      prompt:
        "Two tangents from point P touch a circle at A and B. If angle APB = $50^\\circ$, find angle AOB where O is the centre.",
      answer: num(130),
      finalAnswer: "$\\angle AOB = 130^\\circ$",
      steps: [
        [
          "Quadrilateral OAPB angles",
          "Angles at A and B are $90^\\circ$ each (tangent-radius).",
          "M1",
        ],
        [
          "Sum to 360",
          "$\\angle AOB = 360 - 90 - 90 - 50 = 130^\\circ$.",
          "A1",
        ],
      ],
      notes: ["Equivalently, tangent-chord angles give the same result."],
    }),
    q1(
      "kcmath2-b-circ-18",
      "standard",
      "If angle ACB = $28^\\circ$ subtends arc AB, the angle subtended by the SAME arc at another point D on the major arc is:",
      num(28),
      "$28^\\circ$",
      ["Angles in the same segment are equal."],
    ),
    bq({
      key: "kcmath2-b-circ-19",
      difficulty: "advanced",
      prompt:
        "ABCD is a cyclic quadrilateral with angle A = $2x$, angle C = $x+30$, angle B = $3x$, angle D = $y$. Find x and y.",
      answer: text(["$x=50$, $y=30$", "x=50 y=30"]),
      finalAnswer: "$x = 50$, $y = 30$",
      steps: [
        [
          "Opposite angles sum to 180",
          "A and C are opposite: $2x + (x+30) = 180$, so $3x = 150$, $x = 50$.",
          "M1",
        ],
        [
          "Solve y",
          "B = $3(50) = 150$; D is opposite B: $y = 180 - 150 = 30$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-circ-20",
      "standard",
      "A radius is drawn to the point where a tangent touches the circle. The angle formed is:",
      num(90),
      "$90^\\circ$",
      ["Tangent-radius perpendicular."],
    ),
    bq({
      key: "kcmath2-b-circ-21",
      difficulty: "advanced",
      prompt:
        "Chords AB and CD intersect at P inside a circle. Given angle APC relates to arcs: state the relationship between angle APC and the arcs AC and BD.",
      answer: text([
        "angle APC = half the sum of arcs AC and BD",
        "half sum of intercepted arcs",
      ]),
      finalAnswer:
        "$\\angle APC = \\frac{1}{2}(\\text{arc } AC + \\text{arc } BD)$",
      steps: [
        [
          "Intersecting chords theorem",
          "The angle formed by two intersecting chords equals half the sum of the intercepted arcs.",
          "M1",
        ],
        [
          "State formula",
          "$\\angle APC = \\frac{\\text{arc }AC + \\text{arc }BD}{2}$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath2-b-circ-22",
      difficulty: "advanced",
      prompt:
        "In a circle, angle ACB = $x$ and angle ADB = $x$ where C and D are on the circumference on the same side of chord AB. Name the theorem used.",
      answer: text(["angles in the same segment", "same segment theorem"]),
      finalAnswer: "Angles in the same segment are equal",
      steps: [
        [
          "Identify condition",
          "Both angles subtend chord AB from the same segment.",
          "M1",
        ],
        ["Name theorem", "Angles in the same segment theorem.", "A1"],
      ],
    }),
  ],
});

const transformations = makeConcept({
  slug: "transformations",
  title: "Transformations",
  summary:
    "Describe and perform reflections, rotations, translations and enlargements, identify combined transformations, and find images of points and shapes.",
  lesson: {
    objectives: [
      "Reflect a shape in a mirror line and find image coordinates",
      "Rotate a shape about a centre by a given angle",
      "Translate a shape by a vector",
      "Enlarge a shape from a centre with a scale factor",
      "Identify single or combined transformations mapping one shape to another",
    ],
    explanation: [
      "A reflection flips a shape over a mirror line: each point and its image are equidistant from the line on opposite sides. On a grid, reflecting in the x-axis changes the sign of the y-coordinate; reflecting in the y-axis changes the sign of the x-coordinate.",
      "A rotation turns a shape about a centre through an angle, clockwise or anticlockwise; a $180^\\circ$ rotation about a point is equivalent to a point reflection through that centre. A translation slides every point by the same vector, e.g. $\\begin{pmatrix}2\\\\-1\\end{pmatrix}$ moves 2 right and 1 down.",
      "An enlargement scales distances from a centre by a scale factor $k$: $k>1$ enlarges, $0<k<1$ reduces, and negative $k$ enlarges with a half-turn. Lengths scale by $|k|$ and areas by $k^2$.",
    ],
    keyFacts: [
      {
        title: "Reflection",
        statement:
          "Image is mirror image across the mirror line; distances preserved.",
      },
      {
        title: "Rotation",
        statement: "Turn about a centre through an angle and direction.",
      },
      {
        title: "Translation",
        statement: "Slide by a vector; every point moves identically.",
      },
      {
        title: "Enlargement",
        statement: "Scale by factor $k$ from a centre; area scales by $k^2$.",
      },
    ],
    workedExample: {
      problem:
        "Point $A(3,4)$ is reflected in the x-axis. Find the image $A'$.",
      steps: [
        "Reflection in x-axis negates the y-coordinate.",
        "$A' = (3, -4)$.",
      ],
      answer: "$A'(3,-4)$",
    },
    commonMistakes: [
      "Reflecting in the wrong axis or forgetting which coordinate changes sign",
      "Rotating anticlockwise when clockwise is required (or wrong centre)",
      "Using scale factor $k$ instead of $k^2$ for areas",
    ],
    realLifeLink:
      "Transformations describe symmetry in nature and design, movements in video games and engineering drawings, and map projections.",
  },
  principles: [
    {
      kind: "definition",
      title: "Isometry",
      statement:
        "Reflections, rotations and translations preserve size and shape.",
    },
    {
      kind: "property",
      title: "Enlargement scaling",
      statement: "Lengths multiply by $|k|$, areas by $k^2$ under enlargement.",
    },
    {
      kind: "convention",
      title: "Rotation description",
      statement:
        "Rotations are described by centre, angle and direction (clockwise/anticlockwise).",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-trans-01",
      "foundation",
      "Reflecting point $(2,5)$ in the x-axis gives:",
      mcq(["$(-2,5)$", "$(2,-5)$", "$(-2,-5)$", "$(5,2)$"], 1),
      "$(2,-5)$",
      ["Reflection in x-axis negates the y-coordinate."],
    ),
    q1(
      "kcmath2-b-trans-02",
      "foundation",
      "Reflecting point $(3,-1)$ in the y-axis gives:",
      mcq(["$(-3,-1)$", "$(3,1)$", "$(-3,1)$", "$(1,-3)$"], 0),
      "$(-3,-1)$",
      ["Reflection in y-axis negates the x-coordinate."],
    ),
    q1(
      "kcmath2-b-trans-03",
      "foundation",
      "A translation by vector $\\begin{pmatrix}2\\\\0\\end{pmatrix}$ moves point $(1,4)$ to:",
      mcq(["$(3,4)$", "$(1,6)$", "$(-1,4)$", "$(3,6)$"], 0),
      "$(3,4)$",
      ["Add 2 to x, 0 to y."],
    ),
    q1(
      "kcmath2-b-trans-04",
      "foundation",
      "A rotation of $180^\\circ$ about the origin maps $(3,-2)$ to:",
      mcq(["$(-3,2)$", "$(3,2)$", "$(-3,-2)$", "$(2,-3)$"], 0),
      "$(-3,2)$",
      ["Half-turn negates both coordinates."],
    ),
    q1(
      "kcmath2-b-trans-05",
      "foundation",
      "An enlargement with scale factor $2$ centred at the origin maps $(3,1)$ to:",
      mcq(["$(6,2)$", "$(1.5,0.5)$", "$(-6,-2)$", "$(3,2)$"], 0),
      "$(6,2)$",
      ["Multiply both coordinates by 2."],
    ),
    q1(
      "kcmath2-b-trans-06",
      "foundation",
      "Which transformation preserves the size and shape of a figure?",
      mcq(["enlargement", "reflection", "dilation with k=3", "projection"], 1),
      "Reflection",
      ["Reflection is an isometry; enlargement changes size."],
    ),
    q1(
      "kcmath2-b-trans-07",
      "foundation",
      "A translation by $\\begin{pmatrix}-1\\\\3\\end{pmatrix}$ moves $(4,2)$ to:",
      mcq(["$(5,5)$", "$(3,5)$", "$(3,-1)$", "$(5,-1)$"], 1),
      "$(3,5)$",
      ["$4-1=3$, $2+3=5$."],
    ),
    q1(
      "kcmath2-b-trans-08",
      "foundation",
      "Under enlargement scale factor $-1$ about the origin, $(2,3)$ maps to:",
      mcq(["$(-2,-3)$", "$(2,-3)$", "$(-2,3)$", "$(0,0)$"], 0),
      "$(-2,-3)$",
      [
        "Scale factor $-1$ negates both coordinates (equivalent to $180^\\circ$ rotation).",
      ],
    ),
    bq({
      key: "kcmath2-b-trans-09",
      difficulty: "standard",
      prompt:
        "Triangle ABC has vertices A(1,1), B(4,1), C(1,3). Find the image of C after reflection in the x-axis.",
      answer: text(["$(1,-3)$", "C'(1, -3)"]),
      finalAnswer: "$C'(1,-3)$",
      steps: [
        ["Apply reflection rule", "Negate y-coordinate: $(1,-3)$.", "M1"],
        ["State image", "$C'(1,-3)$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-trans-10",
      "standard",
      "A shape is rotated $90^\\circ$ clockwise about the origin. Where does $(2,1)$ go?",
      mcq(["$(-1,2)$", "$(1,-2)$", "$(-2,-1)$", "$(1,2)$"], 1),
      "$(1,-2)$",
      ["Clockwise $90^\\circ$: $(x,y) \\to (y,-x)$, so $(2,1) \\to (1,-2)$."],
    ),
    q1(
      "kcmath2-b-trans-11",
      "standard",
      "An enlargement scale factor $3$ centred at origin maps a segment of length $4$ cm to length:",
      num(12, "cm"),
      "$12$ cm",
      ["Lengths scale by the factor: $4 \\times 3 = 12$ cm."],
    ),
    bq({
      key: "kcmath2-b-trans-12",
      difficulty: "standard",
      prompt:
        "Describe the single transformation mapping $(0,0)$, $(2,0)$, $(0,1)$ to $(0,0)$, $(-2,0)$, $(0,-1)$.",
      answer: text([
        "rotation of $180^\\circ$ about origin",
        "half-turn about origin",
      ]),
      finalAnswer: "A $180^\\circ$ rotation about the origin",
      steps: [
        [
          "Compare coordinates",
          "Both coordinates change sign: $(x,y) \\to (-x,-y)$.",
          "M1",
        ],
        [
          "Identify",
          "This is a $180^\\circ$ rotation (half-turn) about the origin.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-trans-13",
      "standard",
      "A square of area $9$ cm² is enlarged with scale factor $2$. Find the new area.",
      num(36, "cm²"),
      "$36$ cm²",
      ["Area scales by $k^2 = 4$: $9 \\times 4 = 36$ cm²."],
    ),
    q1(
      "kcmath2-b-trans-14",
      "standard",
      "Which transformation is NOT an isometry?",
      mcq(["translation", "rotation", "reflection", "enlargement"], 3),
      "Enlargement",
      ["Enlargement changes size unless $k=1$."],
    ),
    bq({
      key: "kcmath2-b-trans-15",
      difficulty: "standard",
      prompt:
        "Point P(5,3) is translated by vector $\\begin{pmatrix}-2\\\\4\\end{pmatrix}$ then reflected in the x-axis. Find the final image.",
      answer: text(["$(3,-7)$", "P' = (3, -7)"]),
      finalAnswer: "$(3,-7)$",
      steps: [
        ["Translate", "$(5-2, 3+4) = (3,7)$.", "M1"],
        ["Reflect in x-axis", "Negate y: $(3,-7)$.", "A1"],
      ],
      notes: ["Order matters: translation first, then reflection."],
    }),
    q1(
      "kcmath2-b-trans-16",
      "standard",
      "Reflecting twice in the same mirror line returns the shape to its:",
      mcq(["original position", "enlarged position", "rotated position"], 0),
      "Original position",
      ["Two identical reflections cancel out."],
    ),
    bq({
      key: "kcmath2-b-trans-17",
      difficulty: "advanced",
      prompt:
        "A triangle with vertices (1,1), (3,1), (1,4) is enlarged with scale factor $-2$ about the origin. Find the image vertices.",
      answer: text([
        "$(-2,-2)$, $(-6,-2)$, $(-2,-8)$",
        "(-2,-2), (-6,-2), (-2,-8)",
      ]),
      finalAnswer: "$(-2,-2)$, $(-6,-2)$, $(-2,-8)$",
      steps: [
        ["Apply scale factor -2", "Multiply each coordinate by $-2$.", "M1"],
        [
          "List images",
          "$(1,1)\\to(-2,-2)$; $(3,1)\\to(-6,-2)$; $(1,4)\\to(-2,-8)$.",
          "A1",
        ],
      ],
      notes: ["Negative factor also rotates the image $180^\\circ$."],
    }),
    q1(
      "kcmath2-b-trans-18",
      "standard",
      "A rotation needs three pieces of information. Which is NOT one of them?",
      mcq(["centre", "angle", "colour of shape", "direction"], 2),
      "Colour of shape",
      ["Rotations are described by centre, angle and direction."],
    ),
    bq({
      key: "kcmath2-b-trans-19",
      difficulty: "advanced",
      prompt:
        "Shape A maps to shape B by reflection in the line $y=x$, then to shape C by translation $\\begin{pmatrix}1\\\\0\\end{pmatrix}$. Point (2,5) in A maps to which point in C?",
      answer: text(["$(6,2)$", "(6, 2)"]),
      finalAnswer: "$(6,2)$",
      steps: [
        ["Reflect in y=x", "Swaps coordinates: $(2,5) \\to (5,2)$.", "M1"],
        ["Translate", "Add $(1,0)$: $(5+1, 2+0) = (6,2)$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-trans-20",
      "advanced",
      "The image of a point under enlargement scale factor $k$ and the original are collinear with:",
      mcq(
        ["the centre of enlargement", "the origin only", "the mirror line"],
        0,
      ),
      "The centre of enlargement",
      ["Centre, original and image lie on one straight line."],
    ),
  ],
});

const probabilityDeep = makeConcept({
  slug: "probability-deeper",
  title: "Probability — deeper concepts",
  summary:
    "Apply probability of mutually exclusive and independent events, use complements for 'at least one' problems, and solve two-stage probability problems.",
  lesson: {
    objectives: [
      "Distinguish mutually exclusive from independent events",
      "Apply $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ and independence $P(A \\cap B) = P(A)P(B)$",
      "Solve 'at least one' problems using complements",
      "Handle two-stage experiments with replacement",
    ],
    explanation: [
      "Events are mutually exclusive if they cannot happen together (e.g. rolling a 3 or a 5 on one die); then $P(A \\text{ or } B) = P(A) + P(B)$. Independent events do not affect each other (e.g. two coin tosses); then $P(A \\text{ and } B) = P(A) \\times P(B)$.",
      "For 'at least one' problems, it is often easier to find $1 - P(\\text{none})$. For two-stage experiments with replacement, multiply probabilities along branches of a tree diagram.",
      "Without replacement, probabilities change after each selection — multiply successive conditional probabilities instead.",
    ],
    keyFacts: [
      {
        title: "Mutually exclusive",
        statement:
          "$P(A \\text{ or } B) = P(A) + P(B)$ when A and B cannot co-occur.",
      },
      {
        title: "Independent events",
        statement: "$P(A \\text{ and } B) = P(A) \\times P(B)$.",
      },
      {
        title: "Complement",
        statement: "$P(\\text{at least one}) = 1 - P(\\text{none})$.",
      },
      {
        title: "Tree diagrams",
        statement:
          "Multiply along branches; add the required branch probabilities.",
      },
    ],
    workedExample: {
      problem:
        "A die is rolled twice. Find the probability of at least one six.",
      steps: [
        "P(no six in one roll) = 5/6; for two rolls $(5/6)^2 = 25/36$.",
        "P(at least one) = $1 - 25/36 = 11/36$.",
      ],
      answer: "$\\frac{11}{36}$",
    },
    commonMistakes: [
      "Adding probabilities for 'and' instead of multiplying for independent events",
      "Forgetting to square probabilities for two rolls",
      "Using complement incorrectly (forgetting the '1 minus')",
    ],
    realLifeLink:
      "Probability models insurance risk, quality control, games of chance, weather forecasting and medical testing.",
  },
  principles: [
    {
      kind: "law",
      title: "Addition rule",
      statement: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
    },
    {
      kind: "law",
      title: "Multiplication rule for independent events",
      statement: "$P(A \\cap B) = P(A) \\times P(B)$ when independent.",
    },
    {
      kind: "property",
      title: "Complement rule",
      statement: "$P(A') = 1 - P(A)$.",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-prob-01",
      "foundation",
      "A fair die is rolled. What is P(rolling a 6)?",
      mcq(["$\\frac16$", "$\\frac15$", "$\\frac{1}{7}$", "$\\frac{1}{36}$"], 0),
      "$\\frac{1}{6}$",
      ["One favourable outcome out of six."],
    ),
    q1(
      "kcmath2-b-prob-02",
      "foundation",
      "Two coins are tossed. What is P(both heads) if independent?",
      mcq(["$\\frac12$", "$\\frac14$", "$\\frac13$", "$\\frac{1}{8}$"], 1),
      "$\\frac{1}{4}$",
      ["$\\frac12 \\times \\frac12 = \\frac14$."],
    ),
    q1(
      "kcmath2-b-prob-03",
      "foundation",
      "What is P(rolling an even number) on a fair die?",
      num(0.5),
      "$0.5$",
      ["Even numbers 2,4,6: three out of six = 0.5."],
    ),
    q1(
      "kcmath2-b-prob-04",
      "foundation",
      "Events that cannot happen together are called:",
      mcq(["independent", "mutually exclusive", "certain", "complementary"], 1),
      "Mutually exclusive",
      ["Mutually exclusive means they cannot co-occur."],
    ),
    q1(
      "kcmath2-b-prob-05",
      "foundation",
      "P(at least one six in two rolls) is easiest found by:",
      mcq(
        [
          "adding probabilities",
          "1 minus P(no sixes)",
          "multiplying by 2",
          "subtracting from 2",
        ],
        1,
      ),
      "1 minus P(no sixes)",
      ["Complement method: $1 - P(\\text{none})$."],
    ),
    q1(
      "kcmath2-b-prob-06",
      "foundation",
      "A bag has 3 red and 7 blue balls. P(drawing red) is:",
      mcq(
        [
          "$\\frac{3}{10}$",
          "$\\frac{7}{10}$",
          "$\\frac{3}{7}$",
          "$\\frac{10}{3}$",
        ],
        0,
      ),
      "$\\frac{3}{10}$",
      ["3 favourable out of 10 total."],
    ),
    q1(
      "kcmath2-b-prob-07",
      "foundation",
      "If P(A) = 0.4, what is P(not A)?",
      num(0.6),
      "$0.6$",
      ["Complement: $1 - 0.4 = 0.6$."],
    ),
    q1(
      "kcmath2-b-prob-08",
      "foundation",
      "Two independent events have P(A)=0.5, P(B)=0.3. P(A and B) =",
      num(0.15),
      "$0.15$",
      ["Multiply: $0.5 \\times 0.3 = 0.15$."],
    ),
    bq({
      key: "kcmath2-b-prob-09",
      difficulty: "standard",
      prompt: "A die is rolled once. Find P(rolling a prime number).",
      answer: num(0.5),
      finalAnswer: "$\\frac{1}{2}$",
      steps: [
        [
          "List primes on die",
          "Prime numbers: 2, 3, 5 — three outcomes.",
          "M1",
        ],
        ["Compute probability", "$\\frac{3}{6} = \\frac12 = 0.5$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-prob-10",
      "standard",
      "P(A) = 0.3 and P(B) = 0.4 with A, B mutually exclusive. P(A or B) =",
      num(0.7),
      "$0.7$",
      ["Add for mutually exclusive: $0.3 + 0.4 = 0.7$."],
    ),
    bq({
      key: "kcmath2-b-prob-11",
      difficulty: "standard",
      prompt: "Two coins are tossed. Find P(exactly one head).",
      answer: num(0.5),
      finalAnswer: "$\\frac12$",
      steps: [
        [
          "List outcomes",
          "HT, TH give exactly one head — 2 of 4 outcomes.",
          "M1",
        ],
        ["Compute", "$\\frac{2}{4} = 0.5$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-prob-12",
      "standard",
      "A spinner has 8 equal sections, 3 are red. P(red) =",
      mcq(
        [
          "$\\frac{3}{8}$",
          "$\\frac{8}{3}$",
          "$\\frac{3}{5}$",
          "$\\frac{1}{3}$",
        ],
        0,
      ),
      "$\\frac{3}{8}$",
      ["3 favourable out of 8 equal sections."],
    ),
    bq({
      key: "kcmath2-b-prob-13",
      difficulty: "standard",
      prompt: "A die is rolled twice. Find P(both rolls are even).",
      answer: num(0.25),
      finalAnswer: "$\\frac14$",
      steps: [
        [
          "P(even) one roll",
          "Even numbers 2,4,6: $\\frac{3}{6}=\\frac12$.",
          "M1",
        ],
        [
          "Independent rolls",
          "$\\frac12 \\times \\frac12 = \\frac14 = 0.25$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-prob-14",
      "standard",
      "P(at least one head in two coin tosses) =",
      num(0.75),
      "$0.75$",
      ["$1 - P(\\text{two tails}) = 1 - \\frac14 = \\frac34 = 0.75$."],
    ),
    bq({
      key: "kcmath2-b-prob-15",
      difficulty: "standard",
      prompt:
        "A bag contains 4 green and 6 yellow counters. Two are drawn WITH replacement. Find P(both green).",
      answer: num(0.16),
      finalAnswer: "$\\frac{4}{25}$",
      steps: [
        [
          "P(green) each draw",
          "$\\frac{4}{10} = \\frac25$; with replacement it stays the same.",
          "M1",
        ],
        [
          "Multiply",
          "$\\frac25 \\times \\frac25 = \\frac{4}{25} = 0.16$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-prob-16",
      "standard",
      "A number is chosen from 1 to 20. P(it is divisible by 4) =",
      num(0.25),
      "$\\frac14$",
      ["Multiples of 4 up to 20: 4,8,12,16,20 — 5 out of 20 = 0.25."],
    ),
    bq({
      key: "kcmath2-b-prob-17",
      difficulty: "advanced",
      prompt:
        "A die is rolled. Find P(rolling a number greater than 4 OR an even number).",
      answer: num(0.6667, "", 0.001),
      finalAnswer: "$\\frac23$",
      steps: [
        [
          "List favourable",
          "Greater than 4: 5,6; even: 2,4,6. Union: 2,4,5,6 — 4 outcomes.",
          "M1",
        ],
        ["Compute", "$\\frac{4}{6} = \\frac23 \\approx 0.667$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-prob-18",
      "standard",
      "Two events A and B are independent with P(A)=0.6, P(B)=0.5. P(A and B) =",
      num(0.3),
      "$0.3$",
      ["$0.6 \\times 0.5 = 0.3$."],
    ),
    bq({
      key: "kcmath2-b-prob-19",
      difficulty: "advanced",
      prompt: "A coin is tossed 3 times. Find P(all three tails).",
      answer: num(0.125),
      finalAnswer: "$\\frac18$",
      steps: [
        ["P(tail) each toss", "$\\frac12$; three independent tosses.", "M1"],
        ["Multiply", "$\\left(\\frac12\\right)^3 = \\frac18 = 0.125$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-prob-20",
      "advanced",
      "In a class, P(pass maths)=0.8 and P(pass English)=0.7, assumed independent. P(pass both) =",
      num(0.56),
      "$0.56$",
      ["$0.8 \\times 0.7 = 0.56$."],
    ),
  ],
});

const cumulativeFrequency = makeConcept({
  slug: "cumulative-frequency",
  title: "Cumulative frequency",
  summary:
    "Build cumulative frequency tables and curves (ogives), and use them to estimate median, quartiles, percentiles and interquartile range.",
  lesson: {
    objectives: [
      "Construct a cumulative frequency table from grouped data",
      "Plot a cumulative frequency curve (ogive)",
      "Read the median, quartiles and percentiles from an ogive",
      "Compute the interquartile range",
    ],
    explanation: [
      "Cumulative frequency is the running total of frequencies up to and including each class. For grouped data, it is plotted against the upper class boundary to give a cumulative frequency curve (ogive).",
      "From the curve: the median is the value at cumulative frequency $\\frac{n}{2}$; lower quartile $Q_1$ at $\\frac{n}{4}$; upper quartile $Q_3$ at $\\frac{3n}{4}$. The interquartile range is $Q_3 - Q_1$, and percentiles are read at the corresponding cumulative frequency.",
      "Estimates are approximate because grouped data loses exact values; always read to the nearest unit on the ogive axes.",
    ],
    keyFacts: [
      {
        title: "Cumulative frequency",
        statement: "Running total of frequencies up to each class boundary.",
      },
      {
        title: "Median from ogive",
        statement: "Read x-value where cumulative frequency $= n/2$.",
      },
      {
        title: "Quartiles",
        statement: "$Q_1$ at $n/4$, $Q_3$ at $3n/4$; IQR $= Q_3 - Q_1$.",
      },
    ],
    workedExample: {
      problem:
        "30 values have cumulative frequencies reaching 15 at x = 42. Estimate the median.",
      steps: [
        "Median corresponds to cumulative frequency $30/2 = 15$.",
        "Read x-value at cf = 15 on the curve: about 42.",
      ],
      answer: "Median $\\approx 42$",
    },
    commonMistakes: [
      "Plotting cumulative frequency against class midpoints instead of upper boundaries",
      "Reading the median at cf = n instead of n/2",
      "Forgetting the ogive must start at the lower boundary of the first class",
    ],
    realLifeLink:
      "Cumulative frequency curves analyse exam marks, birth weights, delivery times and any grouped measurement data in business and medicine.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cumulative frequency",
      statement: "The total frequency of all classes up to a given boundary.",
    },
    {
      kind: "formula",
      title: "Quartiles and IQR",
      statement:
        "$Q_1$ at cf $= n/4$, median at $n/2$, $Q_3$ at $3n/4$; IQR $= Q_3-Q_1$.",
    },
    {
      kind: "property",
      title: "Ogive",
      statement:
        "Cumulative frequency plotted against upper class boundary gives a smooth curve.",
    },
  ],
  questions: [
    q1(
      "kcmath2-b-cf-01",
      "foundation",
      "Cumulative frequency is:",
      mcq(
        [
          "the frequency of each class",
          "the running total of frequencies",
          "the number of classes",
          "the range",
        ],
        1,
      ),
      "The running total of frequencies",
      ["Each entry adds all previous frequencies."],
    ),
    q1(
      "kcmath2-b-cf-02",
      "foundation",
      "Frequencies are 4, 7, 9. What are the cumulative frequencies?",
      mcq(["4, 11, 20", "4, 11, 18", "7, 16, 25", "4, 7, 9"], 0),
      "4, 11, 20",
      ["Running totals: 4; 4+7=11; 11+9=20."],
    ),
    q1(
      "kcmath2-b-cf-03",
      "foundation",
      "The median of grouped data is read at cumulative frequency:",
      mcq(["n", "n/2", "n/4", "3n/4"], 1),
      "n/2",
      ["Median is the middle value."],
    ),
    q1(
      "kcmath2-b-cf-04",
      "foundation",
      "The lower quartile Q1 is read at cumulative frequency:",
      mcq(["n/2", "n/4", "3n/4", "n"], 1),
      "n/4",
      ["First quartile is one-quarter of the way."],
    ),
    q1(
      "kcmath2-b-cf-05",
      "foundation",
      "An ogive is a plot of cumulative frequency against:",
      mcq(
        [
          "class midpoints",
          "upper class boundaries",
          "frequencies",
          "lower boundaries only",
        ],
        1,
      ),
      "Upper class boundaries",
      ["Points are plotted at upper class boundaries."],
    ),
    q1(
      "kcmath2-b-cf-06",
      "foundation",
      "The interquartile range is:",
      mcq(
        [
          "$Q_1 + Q_3$",
          "$Q_3 - Q_1$",
          "$\\frac{Q_1+Q_3}{2}$",
          "$Q_3 \\times Q_1$",
        ],
        1,
      ),
      "$Q_3 - Q_1$",
      ["IQR is the difference of the quartiles."],
    ),
    q1(
      "kcmath2-b-cf-07",
      "foundation",
      "If n = 60, at what cumulative frequency is the median read?",
      num(30),
      "$30$",
      ["$60/2 = 30$."],
    ),
    q1(
      "kcmath2-b-cf-08",
      "foundation",
      "If n = 80, at what cumulative frequency is Q3 read?",
      num(60),
      "$60$",
      ["$3 \\times 80/4 = 60$."],
    ),
    bq({
      key: "kcmath2-b-cf-09",
      difficulty: "standard",
      prompt:
        "Class frequencies are 5, 8, 12, 5 (total n=30). Write the cumulative frequencies.",
      answer: text(["5, 13, 25, 30", "5 13 25 30"]),
      finalAnswer: "$5, 13, 25, 30$",
      steps: [
        ["Add running totals", "5; 5+8=13; 13+12=25; 25+5=30.", "M1"],
        ["State result", "Cumulative frequencies: 5, 13, 25, 30.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-cf-10",
      "standard",
      "On an ogive, the 90th percentile is read at cumulative frequency:",
      mcq(["0.9n", "n/2", "0.9", "n"], 0),
      "0.9n",
      ["Percentile p is read at cumulative frequency $\\frac{p}{100}n$."],
    ),
    q1(
      "kcmath2-b-cf-11",
      "standard",
      "If Q1 = 30 and Q3 = 50 from an ogive, the IQR is:",
      num(20),
      "$20$",
      ["$50 - 30 = 20$."],
    ),
    bq({
      key: "kcmath2-b-cf-12",
      difficulty: "standard",
      prompt:
        "n = 40. At what cumulative frequencies are Q1, the median and Q3 read?",
      answer: text(["10, 20, 30", "cf 10, 20, 30"]),
      finalAnswer: "cf $= 10$, $20$, $30$",
      steps: [
        [
          "Apply fractions of n",
          "$Q_1$ at $40/4=10$; median at $40/2=20$; $Q_3$ at $3(40)/4=30$.",
          "M1",
        ],
        ["State", "cf values 10, 20, 30 respectively.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-cf-13",
      "standard",
      "The median estimated from an ogive is approximate because:",
      mcq(
        [
          "the curve is curved",
          "grouped data loses exact values",
          "n is odd",
          "boundaries are unknown",
        ],
        1,
      ),
      "Grouped data loses exact values",
      ["Only estimates can be read from grouped data."],
    ),
    bq({
      key: "kcmath2-b-cf-14",
      difficulty: "standard",
      prompt:
        "On an ogive for $n=100$, the x-value at cf = 25 is 38 and at cf = 75 is 52. Find $Q_1$ and $Q_3$.",
      answer: text(["$Q_1 = 38$, $Q_3 = 52$", "38 and 52"]),
      finalAnswer: "$Q_1 \\approx 38$, $Q_3 \\approx 52$",
      steps: [
        [
          "Identify cf positions",
          "$Q_1$ is read at cf $= n/4 = 25$; $Q_3$ at cf $= 3n/4 = 75$.",
          "M1",
        ],
        [
          "Read values",
          "$Q_1 \\approx 38$ and $Q_3 \\approx 52$ from the ogive.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-b-cf-15",
      "standard",
      "Cumulative frequency curves are also called:",
      mcq(["frequency polygons", "ogives", "histograms", "bar charts"], 1),
      "Ogives",
      ["An ogive is the cumulative frequency curve."],
    ),
    bq({
      key: "kcmath2-b-cf-16",
      difficulty: "advanced",
      prompt:
        "Scores of 50 students are grouped. The ogive shows Q1 = 45, median = 55, Q3 = 68. Find the IQR and comment on spread.",
      answer: num(23),
      finalAnswer: "IQR $= 23$ marks",
      steps: [
        ["Compute IQR", "$Q_3 - Q_1 = 68 - 45 = 23$.", "M1"],
        ["Interpret", "The middle 50% of scores span 23 marks.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-cf-17",
      "standard",
      "To estimate how many values are below a certain x from an ogive, read:",
      mcq(
        [
          "the y-value at that x",
          "the x-value at cf",
          "the slope",
          "the total n",
        ],
        0,
      ),
      "The cumulative frequency (y-value) at that x",
      ["The ogive gives cumulative frequency directly."],
    ),
    bq({
      key: "kcmath2-b-cf-18",
      difficulty: "advanced",
      prompt:
        "In a cumulative frequency table for masses (g) of 80 chicks: cf at 40 g is 12, at 45 g is 30, at 50 g is 55. Estimate the number of chicks with mass below 45 g.",
      answer: num(30),
      finalAnswer: "$30$ chicks",
      steps: [
        [
          "Read cumulative frequency",
          "Below 45 g means cumulative frequency up to 45 g.",
          "M1",
        ],
        ["State", "cf = 30 chicks.", "A1"],
      ],
    }),
    q1(
      "kcmath2-b-cf-19",
      "advanced",
      "If the ogive is S-shaped (sigmoid), the data is likely:",
      mcq(
        [
          "uniformly distributed",
          "normally distributed",
          "all equal",
          "skewed only left",
        ],
        1,
      ),
      "Normally distributed",
      ["A symmetric S-shaped ogive suggests a normal distribution."],
    ),
  ],
});

export const kcseMathF2ExpandB: StrandSeed[] = [
  {
    slug: "trigonometry",
    title: "Trigonometry",
    subStrands: [
      {
        slug: "trig-ratios",
        title: "Trigonometric ratios",
        description:
          "Sine, cosine and tangent ratios in right-angled triangles.",
        concepts: [trigRatios],
      },
    ],
  },
  {
    slug: "measurement-and-data",
    title: "Measurement and Data",
    subStrands: [
      {
        slug: "bearings-and-maps",
        title: "Bearings and maps",
        description: "Three-figure bearings, back bearings and map scales.",
        concepts: [bearingsScales],
      },
      {
        slug: "data-handling",
        title: "Data handling",
        description: "Cumulative frequency tables and ogives.",
        concepts: [cumulativeFrequency],
      },
      {
        slug: "probability",
        title: "Probability",
        description: "Mutually exclusive, independent events and complements.",
        concepts: [probabilityDeep],
      },
    ],
  },
  {
    slug: "geometry-work",
    title: "Geometry",
    subStrands: [
      {
        slug: "loci-and-circles",
        title: "Loci and circles",
        description: "Loci of points and circle theorems.",
        concepts: [loci, circleTheorems],
      },
      {
        slug: "transformations",
        title: "Transformations",
        description: "Reflection, rotation, translation and enlargement.",
        concepts: [transformations],
      },
    ],
  },
];
