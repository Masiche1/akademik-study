import type { GradeExtras } from "../../types.ts";
import { makeConcept } from "./_shared.ts";
import { qd, s } from "./extras_b_measurements.ts";

const simultaneousGraphs = makeConcept({
  slug: "simultaneous-equations-graphically",
  title: "Solving simultaneous equations graphically",
  summary:
    "Find where two straight lines meet to solve a pair of linear equations, and interpret the meeting point.",
  lesson: {
    objectives: [
      "Draw two lines from their equations using a table of values",
      "Read the coordinates of the intersection as the solution",
      "Interpret the intersection in a real-life situation",
    ],
    explanation: [
      "Every point on the line of an equation has coordinates that satisfy that equation. A point lying on both lines therefore satisfies both equations at once. This is why the coordinates $(x,y)$ of the intersection are the solution of the simultaneous equations.",
      "To draw a line, find at least two (preferably three) points from a table of values, plot them and join with a ruler. For $x+y=10$, for example, $(0,10)$ and $(10,0)$ are on the line. The third point is a check, since a mistake would make it fall off the line.",
      "Check an answer by substituting it into both equations. If the lines are parallel they never meet, so there is no solution. In word problems, the intersection tells you when two quantities, such as two cost plans, are equal.",
    ],
    keyFacts: [
      {
        title: "Solution",
        statement: "The solution is the point where the two lines intersect.",
      },
      {
        title: "Check",
        statement: "Substitute $x$ and $y$ in both equations.",
      },
      {
        title: "Parallel lines",
        statement:
          "Lines with equal gradients and different intercepts have no solution.",
      },
    ],
    workedExample: {
      problem: "Solve $y=x+1$ and $y=7-x$ graphically.",
      steps: [
        "Points on $y=x+1$: $(0,1)$, $(2,3)$, $(3,4)$.",
        "Points on $y=7-x$: $(0,7)$, $(3,4)$, $(7,0)$.",
        "Both lines pass through $(3,4)$.",
      ],
      answer: "$x=3,\\ y=4$",
    },
    commonMistakes: [
      "Giving only one coordinate of the intersection",
      "Plotting only two points and not checking",
      "Reading the scale incorrectly",
    ],
    realLifeLink:
      "Comparing two mobile data plans or two matatu hire charges by plotting cost against distance shows exactly when they cost the same.",
  },
  principles: [
    {
      kind: "principle",
      title: "Point on a line",
      statement:
        "A point lies on a line if its coordinates satisfy the line's equation.",
    },
    {
      kind: "principle",
      title: "Intersection",
      statement:
        "The intersection point satisfies both equations, so it is the solution of the pair.",
    },
    {
      kind: "convention",
      title: "Coordinates",
      statement: "A point is written as $(x,y)$, with $x$ first.",
    },
  ],
  questions: [
    qd(
      "g9xb-sim-1",
      "foundation",
      "The lines $y=x+1$ and $y=7-x$ are drawn on the same axes. At which point do they meet?",
      {
        type: "mcq",
        options: ["$(1,6)$", "$(4,3)$", "$(3,4)$", "$(0,1)$"],
        correctIndex: 2,
      },
      "$(3,4)$",
      [
        s(
          "Test $(3,4)$: $4=3+1$ and $4=7-3$",
          "Both equations are satisfied.",
          "M1",
        ),
        s(
          "The lines meet at $(3,4)$",
          "A point on both lines is the intersection.",
          "A1",
        ),
      ],
      ["$(4,3)$ has the coordinates the wrong way round."],
    ),
    qd(
      "g9xb-sim-2",
      "standard",
      "Lines $y=2x-1$ and $y=x+3$ are drawn on the same axes. State the coordinates of their intersection.",
      {
        type: "text",
        accepted: ["(4,7)", "(4, 7)", "x=4,y=7", "x=4, y=7", "4,7"],
      },
      "$(4,7)$",
      [
        s(
          "Table: $y=2x-1$ gives $(0,-1),(2,3),(4,7)$; $y=x+3$ gives $(0,3),(2,5),(4,7)$",
          "Plot points for each line.",
          "M1",
        ),
        s(
          "Both lines pass through $(4,7)$",
          "The common point is the intersection.",
          "A1",
        ),
        s(
          "Check: $2(4)-1=7$ and $4+3=7$",
          "Substitute into both equations.",
          "B1",
        ),
      ],
    ),
    qd(
      "g9xb-sim-3",
      "standard",
      "The lines $x+y=10$ and $y=2x+1$ are drawn on the same axes. Find the $y$-coordinate of the point where they meet.",
      { type: "numeric", value: 7 },
      "$y=7$ (the lines meet at $(3,7)$)",
      [
        s(
          "Points on $x+y=10$: $(0,10),(3,7),(10,0)$",
          "Find points by choosing $x$ and computing $y=10-x$.",
          "M1",
        ),
        s(
          "Points on $y=2x+1$: $(0,1),(3,7)$",
          "Table of values for the second line.",
          "M1",
        ),
        s(
          "Common point $(3,7)$, so $y=7$",
          "The intersection gives the solution.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-sim-4",
      "advanced",
      "Company A hires a tent for a total cost $y=50+20x$ (KSh hundreds) and Company B for $y=150+10x$, where $x$ is the number of days. After how many days do the two companies charge the same amount?",
      { type: "numeric", value: 10, unit: "days" },
      "10 days (cost KSh 25,000 for each company)",
      [
        s(
          "Line A passes through $(0,50)$ and $(10,250)$",
          "Table of values for A.",
          "B1",
        ),
        s(
          "Line B passes through $(0,150)$ and $(10,250)$",
          "Table of values for B.",
          "B1",
        ),
        s(
          "They intersect at $(10,250)$, so $x=10$ days",
          "Equal cost where the lines meet.",
          "M1 A1",
        ),
      ],
      ["The cost is in hundreds of shillings: 250 means KSh 25,000."],
    ),
  ],
});

const bearings = makeConcept({
  slug: "bearings-and-scale-drawings",
  title: "Bearings and scale drawings",
  summary:
    "Use three-figure bearings measured clockwise from north together with a scale to locate points and find distances.",
  lesson: {
    objectives: [
      "Write and measure three-figure bearings",
      "Find a back bearing",
      "Combine bearings with a scale to find real distances",
    ],
    explanation: [
      "A bearing is the direction from one point to another, measured clockwise from north and written with three figures, such as $045^\\circ$ or $090^\\circ$. East is $090^\\circ$, south $180^\\circ$ and west $270^\\circ$. Always start at the 'from' point and place the protractor with its zero line on the north line there.",
      "The back bearing is the bearing of the first point from the second. Since the two north lines are parallel, co-interior angles add to $180^\\circ$. So if the bearing is less than $180^\\circ$, add $180^\\circ$; if it is $180^\\circ$ or more, subtract $180^\\circ$.",
      "In a scale drawing, measure the distance in centimetres and multiply by the scale. With a scale of $1:50\\,000$, 1 cm on the map is 50 000 cm = 0.5 km on the ground. Convert units carefully: 100 000 cm = 1 km.",
    ],
    keyFacts: [
      {
        title: "Bearing",
        statement: "Measured clockwise from north, with three figures.",
      },
      { title: "Back bearing", statement: "Add or subtract $180^\\circ$." },
      {
        title: "Scale",
        statement: "Real distance $=$ drawing distance $\\times$ scale factor.",
      },
    ],
    workedExample: {
      problem:
        "The bearing of B from A is $065^\\circ$. Find the bearing of A from B.",
      steps: [
        "$065^\\circ<180^\\circ$, so add $180^\\circ$.",
        "$65^\\circ+180^\\circ=245^\\circ$.",
      ],
      answer: "$245^\\circ$",
    },
    commonMistakes: [
      "Measuring anticlockwise",
      "Leaving out the leading zero",
      "Measuring the angle at the wrong point",
    ],
    realLifeLink:
      "Pilots, sailors on Lake Victoria and hikers on Mount Kenya use bearings and scaled maps to navigate.",
  },
  principles: [
    {
      kind: "convention",
      title: "Three-figure bearing",
      statement:
        "Bearings are measured clockwise from north and written with three figures.",
    },
    {
      kind: "property",
      title: "Co-interior angles",
      statement:
        "North lines are parallel, so the bearing and back bearing differ by $180^\\circ$.",
    },
    {
      kind: "formula",
      title: "Scale",
      statement: "Real distance $=$ map distance $\\times$ scale denominator.",
    },
  ],
  questions: [
    qd(
      "g9xb-bear-1",
      "foundation",
      "What is the three-figure bearing of due east?",
      {
        type: "mcq",
        options: [
          "$009^\\circ$",
          "$180^\\circ$",
          "$270^\\circ$",
          "$090^\\circ$",
        ],
        correctIndex: 3,
      },
      "$090^\\circ$",
      [
        s(
          "East is a quarter turn clockwise from north: $90^\\circ$",
          "Bearings are measured clockwise from north.",
          "M1",
        ),
        s(
          "Written with three figures: $090^\\circ$",
          "Convention for bearings.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-bear-2",
      "standard",
      "The bearing of town B from town A is $065^\\circ$. Find the bearing of A from B.",
      { type: "numeric", value: 245, unit: "°" },
      "$245^\\circ$",
      [
        s(
          "Back bearing $=65^\\circ+180^\\circ$",
          "Co-interior angles between parallel north lines add to $180^\\circ$.",
          "M1",
        ),
        s("$=245^\\circ$", "The bearing of A from B.", "A1"),
      ],
    ),
    qd(
      "g9xb-bear-3",
      "standard",
      "On a map with scale $1:50\\,000$, Nanyuki is 6 cm from Isiolo on a bearing of $120^\\circ$. Find the real distance in kilometres.",
      { type: "numeric", value: 3, unit: "km" },
      "3 km",
      [
        s(
          "Real distance $=6\\times50000=300000$ cm",
          "Multiply by the scale denominator.",
          "M1",
        ),
        s("$300000\\div100000=3$ km", "100 000 cm make 1 km.", "A1"),
      ],
    ),
    qd(
      "g9xb-bear-4",
      "advanced",
      "A boat sails 8 km due north and then 6 km due east. Find the bearing of its final position from the starting point, to the nearest degree, as a three-figure bearing (give the number only).",
      { type: "numeric", value: 37, tolerance: 0.6, unit: "°" },
      "$037^\\circ$",
      [
        s(
          "The angle east of north: $\\tan\\theta=\\frac{6}{8}$",
          "North and east legs form a right angle; the angle is measured from north.",
          "M1",
        ),
        s(
          "$\\theta=\\tan^{-1}(0.75)=36.87^\\circ$",
          "Use inverse tangent.",
          "M1",
        ),
        s("Bearing $=037^\\circ$", "Round and write with three figures.", "A1"),
      ],
      [
        "Using $\\frac{8}{6}$ gives $053^\\circ$, the angle from east instead of from north.",
      ],
    ),
  ],
});

const areaVolumeSF = makeConcept({
  slug: "area-and-volume-scale-factors",
  title: "Area and volume scale factors",
  summary:
    "Use the square and cube of the linear scale factor to compare areas and volumes of similar figures.",
  lesson: {
    objectives: [
      "Relate area scale factor to linear scale factor",
      "Relate volume scale factor to linear scale factor",
      "Solve problems on similar solids and containers",
    ],
    explanation: [
      "If a figure is enlarged with a linear scale factor $k$, every length is multiplied by $k$. Area involves two lengths, so it is multiplied by $k^2$. Volume involves three lengths, so it is multiplied by $k^3$.",
      "To compare similar shapes, first find $k$ from a pair of corresponding lengths (for instance, heights of two bottles). Then square it for areas, or cube it for volumes. If you are given an area or volume ratio, take the square root or cube root to find $k$.",
      "A common error is to double the volume when the lengths double. Doubling every length gives $2^3=8$ times the volume. The same idea explains why a bottle only slightly taller can hold much more.",
    ],
    keyFacts: [
      { title: "Lengths", statement: "Multiply by $k$." },
      { title: "Areas", statement: "Multiply by $k^2$." },
      { title: "Volumes", statement: "Multiply by $k^3$." },
    ],
    workedExample: {
      problem:
        "Two similar triangles have corresponding sides 4 cm and 6 cm. The smaller has area 10 cm². Find the area of the larger.",
      steps: [
        "$k=\\frac{6}{4}=1.5$.",
        "Area factor $=1.5^2=2.25$.",
        "Area $=10\\times2.25=22.5$ cm².",
      ],
      answer: "22.5 cm²",
    },
    commonMistakes: [
      "Multiplying areas by $k$ instead of $k^2$",
      "Using $k^2$ for volume",
      "Inverting the ratio",
    ],
    realLifeLink:
      "Comparing sizes of similar water tanks, pizza or paint tins uses these factors to compare cost and capacity.",
  },
  principles: [
    {
      kind: "property",
      title: "Area ratio",
      statement:
        "For similar figures with linear ratio $k$, the area ratio is $k^2$.",
    },
    {
      kind: "property",
      title: "Volume ratio",
      statement:
        "For similar solids with linear ratio $k$, the volume ratio is $k^3$.",
    },
    {
      kind: "principle",
      title: "Finding k",
      statement: "$k$ is the ratio of corresponding lengths.",
    },
  ],
  questions: [
    qd(
      "g9xb-asf-1",
      "foundation",
      "A shape is enlarged with linear scale factor 3. By what factor is its area multiplied?",
      { type: "mcq", options: ["3", "6", "9", "27"], correctIndex: 2 },
      "9",
      [
        s(
          "Area factor $=k^2=3^2$",
          "Areas scale by the square of the linear factor.",
          "M1",
        ),
        s("$=9$", "Evaluate.", "A1"),
      ],
      ["27 is the volume factor."],
    ),
    qd(
      "g9xb-asf-2",
      "standard",
      "A small photo frame has area 20 cm². A similar frame is enlarged with linear scale factor 2.5. Find the area of the enlarged frame.",
      { type: "numeric", value: 125, unit: "cm²" },
      "125 cm²",
      [
        s("Area factor $=2.5^2=6.25$", "Square the linear scale factor.", "M1"),
        s("$20\\times6.25=125$ cm²", "Multiply the original area.", "A1"),
      ],
    ),
    qd(
      "g9xb-asf-3",
      "standard",
      "Two similar bottles have heights 10 cm and 15 cm. The smaller holds 200 ml. How much does the larger hold?",
      { type: "numeric", value: 675, unit: "ml" },
      "675 ml",
      [
        s("$k=\\frac{15}{10}=1.5$", "Ratio of corresponding heights.", "B1"),
        s(
          "Volume factor $=1.5^3=3.375$",
          "Cube the linear scale factor.",
          "M1",
        ),
        s("$200\\times3.375=675$ ml", "Multiply the volume.", "A1"),
      ],
    ),
    qd(
      "g9xb-asf-4",
      "advanced",
      "Two similar cones have base areas 16 cm² and 49 cm². The larger has volume 686 cm³. Find the volume of the smaller cone.",
      { type: "numeric", value: 128, unit: "cm³" },
      "128 cm³",
      [
        s(
          "Linear ratio $=\\sqrt{16}:\\sqrt{49}=4:7$",
          "Square root of the area ratio gives the linear ratio.",
          "M1 A1",
        ),
        s("Volume ratio $=4^3:7^3=64:343$", "Cube the linear ratio.", "M1"),
        s(
          "$686\\times\\frac{64}{343}=128$ cm³",
          "Multiply the larger volume by the ratio.",
          "A1",
        ),
      ],
    ),
  ],
});

const inverseTrig = makeConcept({
  slug: "finding-angles-inverse-trig",
  title: "Finding angles with inverse trigonometry",
  summary:
    "Use $\\sin^{-1}$, $\\cos^{-1}$ and $\\tan^{-1}$ to find an unknown angle in a right-angled triangle.",
  lesson: {
    objectives: [
      "Choose the correct ratio from the sides known",
      "Use inverse trigonometric functions on a calculator",
      "Find angles in practical right-angled triangles",
    ],
    explanation: [
      "In a right-angled triangle, $\\sin\\theta=\\frac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}}$ and $\\tan\\theta=\\frac{\\text{opp}}{\\text{adj}}$. If two sides are known and the angle is unknown, choose the ratio that uses those two sides, form the ratio as a number, then use the inverse function to get the angle.",
      "For example, if $\\sin\\theta=0.5$, then $\\theta=\\sin^{-1}(0.5)=30^\\circ$. The inverse key asks: which angle has this ratio? Make sure your calculator is in degree mode.",
      "Label the sides from the angle's point of view: the hypotenuse is opposite the right angle, the opposite side faces the angle, and the adjacent side touches the angle (not the hypotenuse). A wrong label leads to the wrong ratio.",
    ],
    keyFacts: [
      { title: "Ratios", statement: "SOH CAH TOA." },
      {
        title: "Inverse",
        statement: "If $\\tan\\theta=r$ then $\\theta=\\tan^{-1}r$.",
      },
      { title: "Mode", statement: "Use degree mode." },
    ],
    workedExample: {
      problem:
        "In a right-angled triangle the side opposite $\\theta$ is 5 cm and the hypotenuse is 10 cm. Find $\\theta$.",
      steps: [
        "$\\sin\\theta=\\frac{5}{10}=0.5$.",
        "$\\theta=\\sin^{-1}(0.5)=30^\\circ$.",
      ],
      answer: "$30^\\circ$",
    },
    commonMistakes: [
      "Using the wrong ratio for the given sides",
      "Calculator in radian mode",
      "Writing the ratio upside down",
    ],
    realLifeLink:
      "Builders set roof pitch and ramp angles using inverse trigonometry from measured lengths.",
  },
  principles: [
    {
      kind: "definition",
      title: "Trig ratios",
      statement:
        "$\\sin=\\frac{\\text{opp}}{\\text{hyp}}$, $\\cos=\\frac{\\text{adj}}{\\text{hyp}}$, $\\tan=\\frac{\\text{opp}}{\\text{adj}}$.",
    },
    {
      kind: "principle",
      title: "Inverse functions",
      statement:
        "$\\sin^{-1}$, $\\cos^{-1}$ and $\\tan^{-1}$ return the angle for a given ratio.",
    },
    {
      kind: "law",
      title: "Angle sum",
      statement: "Angles of a triangle add to $180^\\circ$.",
    },
  ],
  questions: [
    qd(
      "g9xb-inv-1",
      "foundation",
      "In a right-angled triangle, $\\tan\\theta=1$. What is $\\theta$?",
      {
        type: "mcq",
        options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
        correctIndex: 1,
      },
      "$45^\\circ$",
      [
        s("$\\theta=\\tan^{-1}(1)$", "Apply the inverse tangent.", "M1"),
        s("$=45^\\circ$", "Opposite and adjacent are equal.", "A1"),
      ],
    ),
    qd(
      "g9xb-inv-2",
      "standard",
      "A right-angled triangle has a hypotenuse of 10 cm and a side of 5 cm opposite angle $\\theta$. Find $\\theta$.",
      { type: "numeric", value: 30, tolerance: 0.1, unit: "°" },
      "$30^\\circ$",
      [
        s(
          "$\\sin\\theta=\\frac{5}{10}=0.5$",
          "Opposite and hypotenuse are involved, so use sine.",
          "M1",
        ),
        s("$\\theta=\\sin^{-1}(0.5)=30^\\circ$", "Inverse sine.", "A1"),
      ],
    ),
    qd(
      "g9xb-inv-3",
      "standard",
      "In a right-angled triangle the side opposite angle $\\theta$ is 6 cm and the adjacent side is 8 cm. Find $\\theta$ to 1 decimal place.",
      { type: "numeric", value: 36.9, tolerance: 0.1, unit: "°" },
      "$36.9^\\circ$",
      [
        s(
          "$\\tan\\theta=\\frac{6}{8}=0.75$",
          "Opposite and adjacent give tangent.",
          "M1",
        ),
        s("$\\theta=\\tan^{-1}(0.75)$", "Apply the inverse function.", "M1"),
        s("$=36.9^\\circ$", "Round to 1 decimal place.", "A1"),
      ],
    ),
    qd(
      "g9xb-inv-4",
      "advanced",
      "A 5 m ladder leans against a vertical wall with its foot 2 m from the wall on level ground. Find the angle the ladder makes with the ground, to 1 decimal place.",
      { type: "numeric", value: 66.4, tolerance: 0.1, unit: "°" },
      "$66.4^\\circ$",
      [
        s(
          "The foot distance is adjacent to the angle; the ladder is the hypotenuse",
          "Label the sides from the ground angle.",
          "B1",
        ),
        s(
          "$\\cos\\theta=\\frac{2}{5}=0.4$",
          "Adjacent and hypotenuse give cosine.",
          "M1",
        ),
        s("$\\theta=\\cos^{-1}(0.4)=66.4^\\circ$", "Inverse cosine.", "A1"),
      ],
    ),
  ],
});

const elevationDepression = makeConcept({
  slug: "angles-of-elevation-and-depression",
  title: "Angles of elevation and depression",
  summary:
    "Solve height and distance problems using angles measured above or below the horizontal.",
  lesson: {
    objectives: [
      "Distinguish angle of elevation from angle of depression",
      "Draw a right-angled triangle from a description",
      "Calculate heights and distances",
    ],
    explanation: [
      "An angle of elevation is measured upward from the horizontal to the line of sight when you look up at an object. An angle of depression is measured downward from the horizontal when you look down at an object.",
      "Because the horizontal line at the top is parallel to the ground, the angle of depression from the top equals the angle of elevation from the bottom (alternate angles). Draw a sketch with the horizontal, the line of sight and the vertical, and mark the right angle.",
      "Then choose the trigonometric ratio that connects the known side and the unknown side. If the observer's eye is above the ground, add that height at the end when the total height is required.",
    ],
    keyFacts: [
      { title: "Elevation", statement: "Angle above the horizontal." },
      { title: "Depression", statement: "Angle below the horizontal." },
      {
        title: "Equal angles",
        statement:
          "Angle of depression equals the angle of elevation from the other point.",
      },
    ],
    workedExample: {
      problem:
        "From a point 40 m from the foot of a tower the angle of elevation of its top is $30^\\circ$. Find the height of the tower.",
      steps: ["$\\tan30^\\circ=\\frac{h}{40}$.", "$h=40\\times0.5774=23.1$ m."],
      answer: "23.1 m",
    },
    commonMistakes: [
      "Measuring the angle from the vertical",
      "Mixing up elevation and depression",
      "Forgetting to add the eye height",
    ],
    realLifeLink:
      "Surveyors, lighthouse keepers and drone operators find heights and distances without measuring directly.",
  },
  principles: [
    {
      kind: "definition",
      title: "Elevation and depression",
      statement: "Both are measured from the horizontal line of sight.",
    },
    {
      kind: "property",
      title: "Alternate angles",
      statement:
        "Parallel horizontals make the angle of depression equal to the angle of elevation.",
    },
    {
      kind: "definition",
      title: "Trig ratios",
      statement:
        "$\\tan=\\frac{\\text{opp}}{\\text{adj}}$, $\\sin=\\frac{\\text{opp}}{\\text{hyp}}$.",
    },
  ],
  questions: [
    qd(
      "g9xb-eld-1",
      "foundation",
      "From the top of a cliff, the angle of depression of a boat is $20^\\circ$. What is the angle of elevation of the top of the cliff from the boat?",
      {
        type: "mcq",
        options: ["$70^\\circ$", "$20^\\circ$", "$160^\\circ$", "$110^\\circ$"],
        correctIndex: 1,
      },
      "$20^\\circ$",
      [
        s(
          "Horizontals at the top and at the boat are parallel",
          "The two horizontals are parallel lines.",
          "M1",
        ),
        s(
          "Alternate angles are equal: $20^\\circ$",
          "Alternate angles property.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-eld-2",
      "standard",
      "From a point 40 m from the foot of a tower the angle of elevation of its top is $30^\\circ$. Find the height of the tower to 1 decimal place.",
      { type: "numeric", value: 23.1, tolerance: 0.1, unit: "m" },
      "23.1 m",
      [
        s(
          "$\\tan30^\\circ=\\frac{h}{40}$",
          "Opposite is the height and adjacent is the distance.",
          "M1",
        ),
        s("$h=40\\tan30^\\circ=23.1$ m", "Multiply and round.", "A1"),
      ],
    ),
    qd(
      "g9xb-eld-3",
      "standard",
      "From the top of a 50 m building the angle of depression of a car on level ground is $25^\\circ$. Find the horizontal distance of the car from the building, to 1 decimal place.",
      { type: "numeric", value: 107.2, tolerance: 0.3, unit: "m" },
      "107.2 m",
      [
        s(
          "Angle of elevation from the car $=25^\\circ$",
          "Alternate angles.",
          "B1",
        ),
        s(
          "$\\tan25^\\circ=\\frac{50}{d}$",
          "Opposite is 50 m, adjacent is the distance.",
          "M1",
        ),
        s(
          "$d=\\frac{50}{\\tan25^\\circ}=107.2$ m",
          "Rearrange and evaluate.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-eld-4",
      "advanced",
      "A boy holds the end of a kite string at a point 1.5 m above the ground. The string is 60 m long and straight, and makes an angle of elevation of $40^\\circ$. Find the height of the kite above the ground, to 2 decimal places.",
      { type: "numeric", value: 40.07, tolerance: 0.05, unit: "m" },
      "40.07 m",
      [
        s(
          "$\\sin40^\\circ=\\frac{h}{60}$",
          "The string is the hypotenuse and the height above his hand is opposite.",
          "M1",
        ),
        s(
          "$h=60\\sin40^\\circ=38.57$ m",
          "Evaluate using $\\sin40^\\circ=0.6428$.",
          "A1",
        ),
        s(
          "Height above ground $=38.57+1.5=40.07$ m",
          "Add the height of the hand.",
          "B1",
        ),
      ],
    ),
  ],
});

const groupedMedian = makeConcept({
  slug: "class-boundaries-and-grouped-median",
  title: "Class boundaries and grouped median",
  summary:
    "Use class boundaries and cumulative frequency to estimate the median and quartiles of grouped data.",
  lesson: {
    objectives: [
      "Find class boundaries for whole-number classes",
      "Identify the median class",
      "Estimate the median and quartiles by interpolation",
    ],
    explanation: [
      "For whole-number classes such as 11–20 and 21–30, there is a gap between 20 and 21, but a value like 20.6 would round to 21. The true class boundaries are halfway through the gaps: 10.5–20.5 and 20.5–30.5. Interpolation always uses boundaries, not the printed class limits.",
      "Build a cumulative frequency column. The median is at position $\\frac N2$. The median class is the first class whose cumulative frequency reaches that position. Then $\\text{Median}=L+\\frac{\\frac N2-F}{f}\\times w$, where $L$ is the lower boundary of the class, $F$ the cumulative frequency before it, $f$ its frequency and $w$ its width.",
      "This assumes the values in the class are spread evenly, so it is an estimate. The same method gives the lower quartile with $\\frac N4$ and upper quartile with $\\frac{3N}{4}$.",
    ],
    keyFacts: [
      {
        title: "Boundaries",
        statement:
          "Halfway between the upper limit of one class and the lower limit of the next.",
      },
      { title: "Median", statement: "$L+\\frac{N/2-F}{f}\\times w$" },
      {
        title: "Position",
        statement: "Quartiles at $\\frac N4$ and $\\frac{3N}{4}$.",
      },
    ],
    workedExample: {
      problem: "State the class boundaries of the class 10–19 (whole numbers).",
      steps: [
        "The previous class ends at 9 and the next begins at 20.",
        "Boundaries are halfway: 9.5 and 19.5.",
      ],
      answer: "9.5 to 19.5",
    },
    commonMistakes: [
      "Interpolating with class limits instead of boundaries",
      "Using $N$ instead of $\\frac N2$",
      "Using the cumulative frequency of the median class as $F$",
    ],
    realLifeLink:
      "Exam analysts and county planners estimate median marks, ages or incomes from grouped tables.",
  },
  principles: [
    {
      kind: "definition",
      title: "Class boundary",
      statement:
        "A boundary lies midway between the upper limit of one class and the lower limit of the next.",
    },
    {
      kind: "formula",
      title: "Grouped median",
      statement: "Median $=L+\\frac{N/2-F}{f}\\times w$.",
    },
    {
      kind: "definition",
      title: "Cumulative frequency",
      statement: "A running total of frequencies.",
    },
  ],
  questions: [
    qd(
      "g9xb-gm-1",
      "foundation",
      "Learners' marks are grouped in whole-number classes 1–10, 11–20, 21–30. What are the class boundaries of the class 11–20?",
      {
        type: "mcq",
        options: ["11 and 20", "10 and 21", "10.5 and 20.5", "11.5 and 19.5"],
        correctIndex: 2,
      },
      "10.5 and 20.5",
      [
        s(
          "The gap between 10 and 11 has midpoint 10.5",
          "Boundaries are midway between classes.",
          "M1",
        ),
        s(
          "The gap between 20 and 21 has midpoint 20.5",
          "Same rule for the upper boundary.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-gm-2",
      "standard",
      "Marks of 40 learners: 1–10: 4, 11–20: 9, 21–30: 15, 31–40: 8, 41–50: 4. State the median class.",
      { type: "text", accepted: ["21–30", "21-30", "21 to 30"] },
      "21–30",
      [
        s(
          "Cumulative frequencies: 4, 13, 28, 36, 40",
          "Running total of frequencies.",
          "M1",
        ),
        s(
          "$\\frac N2=20$ lies in the class with cumulative frequency 28: 21–30",
          "The first class reaching position 20.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-gm-3",
      "standard",
      "Using the table (1–10: 4, 11–20: 9, 21–30: 15, 31–40: 8, 41–50: 4), estimate the median mark to 1 decimal place.",
      { type: "numeric", value: 25.2, tolerance: 0.1 },
      "25.2",
      [
        s(
          "$L=20.5$, $F=13$, $f=15$, $w=10$",
          "Read from the median class 21–30 using boundaries.",
          "B1",
        ),
        s(
          "$20.5+\\frac{20-13}{15}\\times10$",
          "Substitute in the median formula.",
          "M1",
        ),
        s("$=20.5+4.67=25.2$", "Evaluate and round.", "A1"),
      ],
    ),
    qd(
      "g9xb-gm-4",
      "advanced",
      "For the same table (1–10: 4, 11–20: 9, 21–30: 15, 31–40: 8, 41–50: 4), estimate the lower quartile mark to 1 decimal place.",
      { type: "numeric", value: 17.2, tolerance: 0.1 },
      "17.2",
      [
        s(
          "$\\frac N4=10$, and the cumulative frequencies 4, 13 put it in class 11–20",
          "Locate the quartile position.",
          "M1 A1",
        ),
        s("$L=10.5$, $F=4$, $f=9$, $w=10$", "Values for this class.", "B1"),
        s(
          "$10.5+\\frac{10-4}{9}\\times10=17.17\\approx17.2$",
          "Interpolate.",
          "M1 A1",
        ),
      ],
    ),
  ],
});

const independentEvents = makeConcept({
  slug: "independent-events-multiplication",
  title: "Independent events",
  summary:
    "Multiply probabilities for independent events and use complements for 'at least one'.",
  lesson: {
    objectives: [
      "Recognise independent events",
      "Use $P(A\\text{ and }B)=P(A)\\times P(B)$",
      "Use complements to find 'at least one'",
    ],
    explanation: [
      "Two events are independent when the outcome of one does not change the probability of the other, such as a coin toss and a die roll. For independent events, the probability that both happen is the product: $P(A\\text{ and }B)=P(A)\\times P(B)$.",
      "Out of 12 equally likely outcomes of a coin and a die, only one is a head with a 6, so $\\frac12\\times\\frac16=\\frac1{12}$ confirms the rule. Say 'and' means multiply.",
      "For 'at least one', it is easier to use the complement: $P(\\text{at least one})=1-P(\\text{none})$. For repeated independent trials where each has probability $p$ of the event, $P(\\text{none in }n)=(1-p)^n$.",
    ],
    keyFacts: [
      {
        title: "And rule",
        statement:
          "$P(A\\text{ and }B)=P(A)\\times P(B)$ for independent events.",
      },
      { title: "At least one", statement: "$1-P(\\text{none})$." },
      {
        title: "Independence",
        statement: "One event does not affect the other.",
      },
    ],
    workedExample: {
      problem:
        "A fair coin is tossed and a fair die rolled. Find P(head and 6).",
      steps: [
        "$P(\\text{head})=\\frac12$, $P(6)=\\frac16$.",
        "Multiply: $\\frac12\\times\\frac16=\\frac1{12}$.",
      ],
      answer: "$\\frac{1}{12}$",
    },
    commonMistakes: [
      "Adding instead of multiplying",
      "Treating dependent events as independent",
      "Computing 'at least one' by adding probabilities",
    ],
    realLifeLink:
      "Insurance, weather forecasting and planning repeated trips depend on combining chances of independent events.",
  },
  principles: [
    {
      kind: "law",
      title: "Multiplication law",
      statement: "For independent events, $P(A\\text{ and }B)=P(A)P(B)$.",
    },
    { kind: "property", title: "Complement", statement: "$P(A')=1-P(A)$." },
    {
      kind: "definition",
      title: "Independent events",
      statement: "Events where the outcome of one does not affect the other.",
    },
  ],
  questions: [
    qd(
      "g9xb-ind-1",
      "foundation",
      "A fair coin is tossed and a fair six-sided die is rolled. What is the probability of a head and a 6?",
      {
        type: "mcq",
        options: [
          "$\\frac{2}{3}$",
          "$\\frac{1}{12}$",
          "$\\frac{1}{8}$",
          "$\\frac{7}{12}$",
        ],
        correctIndex: 1,
      },
      "$\\frac{1}{12}$",
      [
        s("$\\frac12\\times\\frac16$", "Independent events multiply.", "M1"),
        s("$=\\frac1{12}$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xb-ind-2",
      "standard",
      "Events A and B are independent, with $P(A)=0.3$ and $P(B)=0.5$. Find $P(A\\text{ and }B)$.",
      { type: "numeric", value: 0.15, tolerance: 0.001 },
      "0.15",
      [
        s(
          "$0.3\\times0.5$",
          "Multiplication law for independent events.",
          "M1",
        ),
        s("$=0.15$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xb-ind-3",
      "standard",
      "Two fair six-sided dice are rolled. Find the probability that both show prime numbers.",
      { type: "numeric", value: 0.25, tolerance: 0.001 },
      "$\\frac14$",
      [
        s(
          "Primes on a die: 2, 3, 5, so $P=\\frac36=\\frac12$",
          "Count favourable outcomes on one die.",
          "B1",
        ),
        s(
          "$\\frac12\\times\\frac12=\\frac14$",
          "Independent dice multiply.",
          "M1 A1",
        ),
      ],
    ),
    qd(
      "g9xb-ind-4",
      "advanced",
      "The probability that a matatu is late on any day is 0.2, independently each day. Find the probability that it is late on at least one of 3 days.",
      { type: "numeric", value: 0.488, tolerance: 0.001 },
      "0.488",
      [
        s("$P(\\text{not late})=0.8$", "Complement of being late.", "B1"),
        s(
          "$P(\\text{never late})=0.8^3=0.512$",
          "Independent days multiply.",
          "M1 A1",
        ),
        s(
          "$P(\\text{at least one})=1-0.512=0.488$",
          "Use the complement.",
          "A1",
        ),
      ],
    ),
  ],
});

const treeDiagrams = makeConcept({
  slug: "tree-diagrams-with-and-without-replacement",
  title: "Tree diagrams",
  summary:
    "Use a tree of branches to find probabilities of two-stage events, with or without replacement.",
  lesson: {
    objectives: [
      "Describe a two-stage tree with branch probabilities",
      "Multiply along branches and add between branches",
      "Adjust probabilities when there is no replacement",
    ],
    explanation: [
      "A tree diagram shows every possible outcome of a two-stage experiment. Each branch carries a probability, and the probabilities leaving any point add to 1. To find the probability of a path, multiply along its branches; to find the probability of an event made of several paths, add those path probabilities.",
      "If an item is replaced before the second stage, the second-stage probabilities are the same as the first. Without replacement the total number of items falls, so the second-stage probabilities change. For example, with 3 red and 2 blue counters, after a red is removed the chance of red becomes $\\frac24$.",
      "Sometimes the second stage depends on the first, as with the weather on consecutive days. Then each second-stage branch is conditional, and the numbers are given in the problem.",
    ],
    keyFacts: [
      { title: "Along branches", statement: "Multiply." },
      { title: "Between paths", statement: "Add." },
      {
        title: "Without replacement",
        statement: "Reduce the numerator and the total for the second stage.",
      },
    ],
    workedExample: {
      problem:
        "A bag has 3 red and 2 blue counters. Two are drawn without replacement. Find P(both red).",
      steps: [
        "$P(\\text{first red})=\\frac35$.",
        "$P(\\text{second red})=\\frac24$.",
        "$\\frac35\\times\\frac24=\\frac{6}{20}=\\frac3{10}$.",
      ],
      answer: "$\\frac{3}{10}$",
    },
    commonMistakes: [
      "Not changing the second-stage probabilities without replacement",
      "Adding along a branch",
      "Forgetting to include all matching paths",
    ],
    realLifeLink:
      "Quality checks at a factory, raffle draws and risk planning rely on tree diagrams.",
  },
  principles: [
    {
      kind: "principle",
      title: "Branch rule",
      statement: "Probabilities from any branching point add to 1.",
    },
    {
      kind: "law",
      title: "Multiply along paths",
      statement:
        "The probability of a path is the product of its branch probabilities.",
    },
    {
      kind: "law",
      title: "Add paths",
      statement:
        "Mutually exclusive paths for an event have their probabilities added.",
    },
  ],
  questions: [
    qd(
      "g9xb-tree-1",
      "foundation",
      "A bag has 3 red and 2 blue counters. A counter is drawn, replaced, and a second is drawn. What is the probability both are red?",
      {
        type: "mcq",
        options: [
          "$\\frac{6}{25}$",
          "$\\frac{9}{25}$",
          "$\\frac{3}{10}$",
          "$\\frac{3}{5}$",
        ],
        correctIndex: 1,
      },
      "$\\frac{9}{25}$",
      [
        s(
          "$P(\\text{red})=\\frac35$ each time",
          "The counter is replaced, so the probabilities are unchanged.",
          "M1",
        ),
        s(
          "$\\frac35\\times\\frac35=\\frac9{25}$",
          "Multiply along the branch.",
          "A1",
        ),
      ],
      ["$\\frac3{10}$ is the answer without replacement."],
    ),
    qd(
      "g9xb-tree-2",
      "standard",
      "A bag has 3 red and 2 blue counters. Two counters are drawn without replacement. Find the probability that both are red.",
      { type: "numeric", value: 0.3, tolerance: 0.001 },
      "$\\frac{3}{10}=0.3$",
      [
        s("$P(\\text{first red})=\\frac35$", "3 red out of 5.", "B1"),
        s(
          "$P(\\text{second red})=\\frac24$",
          "One red and one counter are gone.",
          "M1",
        ),
        s(
          "$\\frac35\\times\\frac24=\\frac3{10}$",
          "Multiply along the branch.",
          "A1",
        ),
      ],
    ),
    qd(
      "g9xb-tree-3",
      "standard",
      "The probability of rain on Monday is 0.4. If it rains on Monday, the probability of rain on Tuesday is 0.7. If it does not rain on Monday, the probability of rain on Tuesday is 0.2. Find the probability that it rains on Tuesday.",
      { type: "numeric", value: 0.4, tolerance: 0.001 },
      "0.4",
      [
        s(
          "Rain Mon and Tue: $0.4\\times0.7=0.28$",
          "Multiply along the first path.",
          "M1",
        ),
        s(
          "No rain Mon, rain Tue: $0.6\\times0.2=0.12$",
          "Multiply along the second path.",
          "M1",
        ),
        s("$0.28+0.12=0.40$", "Add the paths that give rain on Tuesday.", "A1"),
      ],
    ),
    qd(
      "g9xb-tree-4",
      "advanced",
      "A bag has 4 green and 6 yellow balls. Two are drawn without replacement. Find the probability that they are different colours, to 3 decimal places.",
      { type: "numeric", value: 0.533, tolerance: 0.001 },
      "$\\frac{8}{15}\\approx0.533$",
      [
        s(
          "Green then yellow: $\\frac4{10}\\times\\frac69=\\frac{24}{90}$",
          "Second-stage totals are 9 balls.",
          "M1 A1",
        ),
        s(
          "Yellow then green: $\\frac6{10}\\times\\frac49=\\frac{24}{90}$",
          "The second path with different colours.",
          "M1",
        ),
        s("$\\frac{48}{90}=\\frac8{15}=0.533$", "Add both paths.", "A1"),
      ],
    ),
  ],
});

export const geometryDataExtras: GradeExtras = {
  geometry: {
    concepts: {
      "coordinates-and-graphs": [simultaneousGraphs],
      "scale-drawing": [bearings],
      "similarity-and-enlargement": [areaVolumeSF],
      trigonometry: [inverseTrig, elevationDepression],
    },
  },
  "data-handling-and-probability": {
    concepts: {
      "data-interpretation-grouped-data": [groupedMedian],
      probability: [independentEvents, treeDiagrams],
    },
  },
};
