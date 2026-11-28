import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 4 Mathematics — old 8-4-4 syllabus.
 * Covers: differentiation, probability, correlation and regression,
 * mensuration of 3-D shapes, circle geometry and trigonometric
 * identities. */

/* ------------------------------------------------------------------ */
/* Calculus: differentiation                                            */
/* ------------------------------------------------------------------ */

const differentiation = makeConcept({
  slug: "differentiation",
  title: "Differentiation",
  summary:
    "Differentiate polynomial functions, interpret the derivative as a gradient, and find equations of tangents and normals.",
  lesson: {
    objectives: [
      "Apply the power rule to differentiate polynomials",
      "Interpret dy/dx as the gradient of a curve",
      "Find equations of tangents and normals",
    ],
    explanation: [
      "Differentiation measures how fast a function changes. For y = ax^n, the derivative is dy/dx = anx^(n−1) — the power comes down and reduces by one. For example, if y = 3x^4, then dy/dx = 12x^3.",
      "The derivative dy/dx gives the gradient of the tangent to the curve at any point. Setting dy/dx = 0 finds stationary points — maximum points (curve bends down), minimum points (curve bends up), or points of inflection.",
      "The equation of a tangent at point (x₁, y₁) uses the gradient m = dy/dx there: y − y₁ = m(x − x₁). The normal is perpendicular to the tangent, so its gradient is −1/m.",
    ],
    keyFacts: [
      {
        title: "Power rule",
        statement: "d/dx(ax^n) = anx^(n−1).",
      },
      {
        title: "Constant rule",
        statement: "d/dx(c) = 0.",
      },
      {
        title: "Sum rule",
        statement: "Differentiate term by term.",
      },
      {
        title: "Stationary points",
        statement: "dy/dx = 0 → maximum, minimum or inflection.",
      },
      {
        title: "Normal",
        statement: "Perpendicular to tangent; gradient = −1/m.",
      },
    ],
    workedExample: {
      problem: "Find dy/dx for y = 4x^3 − 2x^2 + 5.",
      steps: [
        "Differentiate term by term: 12x^2 − 4x + 0.",
        "dy/dx = 12x^2 − 4x.",
      ],
      answer: "dy/dx = 12x^2 − 4x.",
    },
    commonMistakes: [
      "Forgetting to reduce the power by one",
      "Differentiating the constant term (it becomes 0)",
      "Using m instead of −1/m for the normal's gradient",
    ],
    realLifeLink:
      "Calculus models rates of change — velocity from position, marginal cost in economics, population growth rates.",
  },
  principles: [
    {
      kind: "formula",
      title: "Power rule",
      statement: "If y = ax^n then dy/dx = anx^(n−1).",
    },
    {
      kind: "principle",
      title: "Gradient of tangent",
      statement:
        "dy/dx at a point gives the gradient of the tangent to the curve there.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-math-diff-01",
      difficulty: "foundation",
      prompt: "Differentiate y = 5x^3.",
      answer: { type: "text", accepted: ["15x^2", "dy/dx = 15x^2"] },
      finalAnswer: "dy/dx = 15x^2.",
      steps: [
        s("Power rule: 3 × 5x^(3−1) = 15x^2.", "Apply power rule.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-diff-02",
      difficulty: "foundation",
      prompt: "Differentiate y = 7 (a constant).",
      answer: { type: "text", accepted: ["0", "dy/dx = 0"] },
      finalAnswer: "dy/dx = 0.",
      steps: [
        s("The derivative of a constant is zero.", "Constant rule.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-diff-03",
      difficulty: "standard",
      prompt: "Differentiate y = 2x^4 − 3x^2 + 8.",
      answer: {
        type: "text",
        accepted: ["8x^3 − 6x", "dy/dx = 8x^3 − 6x"],
      },
      finalAnswer: "dy/dx = 8x^3 − 6x.",
      steps: [
        s("Term by term: 8x^3 − 6x + 0.", "Differentiate each term.", "M1"),
        s("dy/dx = 8x^3 − 6x.", "State result.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-diff-04",
      difficulty: "standard",
      prompt: "Find the gradient of y = x^2 at the point where x = 3.",
      answer: { type: "numeric", value: 6 },
      finalAnswer: "Gradient = 6.",
      steps: [
        s(
          "dy/dx = 2x; at x = 3 → 2(3) = 6.",
          "Differentiate then substitute.",
          "M1",
        ),
        s("Gradient = 6.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-diff-05",
      difficulty: "advanced",
      prompt:
        "Find the equation of the tangent to y = x^2 at the point (2, 4).",
      answer: {
        type: "text",
        accepted: ["y = 4x - 4", "y=4x-4", "4x - y - 4 = 0"],
      },
      finalAnswer: "y = 4x − 4.",
      steps: [
        s("dy/dx = 2x; at x = 2 → m = 4.", "Find gradient.", "M1"),
        s("y − 4 = 4(x − 2) → y = 4x − 4.", "Point-gradient form.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-diff-06",
      difficulty: "advanced",
      prompt:
        "Find the coordinates of the stationary point of y = x^2 − 4x + 3.",
      answer: {
        type: "text",
        accepted: ["(2, -1)", "(2,-1)", "x=2, y=-1"],
      },
      finalAnswer: "Stationary point at (2, −1) — a minimum.",
      steps: [
        s("dy/dx = 2x − 4 = 0 → x = 2.", "Set derivative to zero.", "M1"),
        s("y = 4 − 8 + 3 = −1 → point (2, −1).", "Substitute back.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Probability                                                          */
/* ------------------------------------------------------------------ */

const probability = makeConcept({
  slug: "probability",
  title: "Probability",
  summary:
    "Calculate probabilities of combined events using tree diagrams, addition and multiplication rules.",
  lesson: {
    objectives: [
      "Apply the addition rule for mutually exclusive events",
      "Apply the multiplication rule for independent events",
      "Use tree diagrams for sequential events",
    ],
    explanation: [
      "Probability measures likelihood from 0 (impossible) to 1 (certain): P(event) = favourable outcomes / total outcomes. Mutually exclusive events cannot happen together — use the addition rule: P(A or B) = P(A) + P(B).",
      "Independent events do not affect each other — use the multiplication rule: P(A and B) = P(A) × P(B). For example, the probability of two heads in two coin tosses = ½ × ½ = ¼.",
      "Tree diagrams display all possible outcomes of sequential events. Multiply along branches for 'and' probabilities; add across branches for 'or' probabilities. They are essential for problems involving two or more stages.",
    ],
    keyFacts: [
      {
        title: "Probability range",
        statement: "0 (impossible) to 1 (certain); P = favourable/total.",
      },
      {
        title: "Mutually exclusive",
        statement: "Cannot co-occur; P(A or B) = P(A) + P(B).",
      },
      {
        title: "Independent events",
        statement: "Unaffected by each other; P(A and B) = P(A) × P(B).",
      },
      {
        title: "Tree diagrams",
        statement: "Show all outcomes; multiply along, add across.",
      },
      {
        title: "Complement",
        statement: "P(not A) = 1 − P(A).",
      },
    ],
    workedExample: {
      problem:
        "A bag has 3 red and 2 blue balls. Two are drawn without replacement. Find P(both red).",
      steps: [
        "P(first red) = 3/5; P(second red | first red) = 2/4 = ½.",
        "P(both red) = 3/5 × 1/2 = 3/10.",
      ],
      answer: "P(both red) = 3/10.",
    },
    commonMistakes: [
      "Using multiplication for mutually exclusive events",
      "Forgetting to adjust probabilities when sampling without replacement",
      "Adding probabilities that don't sum correctly on tree diagrams",
    ],
    realLifeLink:
      "Insurance, gambling and risk assessment all rely on probability calculations.",
  },
  principles: [
    {
      kind: "formula",
      title: "Probability rules",
      statement:
        "P(A or B) = P(A) + P(B) for exclusive; P(A and B) = P(A) × P(B) for independent.",
    },
    {
      kind: "principle",
      title: "Tree diagrams",
      statement: "Multiply along branches ('and'), add across branches ('or').",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-math-prob-01",
      difficulty: "foundation",
      prompt: "A die is rolled. What is P(rolling a 6)?",
      answer: { type: "text", accepted: ["1/6", "0.167", "one sixth"] },
      finalAnswer: "P(6) = 1/6.",
      steps: [
        s("1 favourable outcome out of 6 → 1/6.", "Apply definition.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-prob-02",
      difficulty: "foundation",
      prompt: "Two coins are tossed. What is P(both heads)?",
      answer: { type: "text", accepted: ["1/4", "0.25", "one quarter"] },
      finalAnswer: "P(both heads) = 1/4.",
      steps: [
        s("Independent: ½ × ½ = ¼.", "Multiply probabilities.", "M1"),
        s("= 1/4.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-prob-03",
      difficulty: "standard",
      prompt:
        "A bag has 4 red and 6 blue balls. One ball is drawn. Find P(red).",
      answer: { type: "text", accepted: ["0.4", "2/5", "4/10", "40%"] },
      finalAnswer: "P(red) = 4/10 = 0.4.",
      steps: [
        s("4 favourable out of 10 total → 4/10 = 0.4.", "Apply formula.", "M1"),
        s("P(red) = 0.4.", "State result.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-prob-04",
      difficulty: "standard",
      prompt: "A card is drawn from a pack of 52. Find P(king or ace).",
      answer: {
        type: "text",
        accepted: ["8/52", "2/13", "0.154", "4/52+4/52"],
      },
      finalAnswer: "P(king or ace) = 8/52 = 2/13.",
      steps: [
        s(
          "4 kings + 4 aces = 8 favourable; mutually exclusive → add.",
          "Apply addition rule.",
          "M1",
        ),
        s("P = 8/52 = 2/13.", "Simplify.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-prob-05",
      difficulty: "advanced",
      prompt:
        "A bag has 5 red and 3 blue balls. Two are drawn without replacement. Find P(both blue).",
      answer: { type: "text", accepted: ["3/28", "0.107", "3/8 × 2/7"] },
      finalAnswer: "P(both blue) = 3/28.",
      steps: [
        s(
          "P(first blue) = 3/8; P(second blue) = 2/7.",
          "Adjust for no replacement.",
          "M1",
        ),
        s("P = 3/8 × 2/7 = 6/56 = 3/28.", "Multiply.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-prob-06",
      difficulty: "advanced",
      prompt:
        "The probability of rain tomorrow is 0.3. What is the probability it does NOT rain?",
      answer: { type: "numeric", value: 0.7 },
      finalAnswer: "P(no rain) = 0.7.",
      steps: [
        s("P(not A) = 1 − P(A) = 1 − 0.3 = 0.7.", "Use complement rule.", "B1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Statistics: correlation and regression                               */
/* ------------------------------------------------------------------ */

const statistics = makeConcept({
  slug: "correlation-and-regression",
  title: "Correlation and regression",
  summary:
    "Interpret scatter diagrams, distinguish correlation types, and use the line of best fit for prediction.",
  lesson: {
    objectives: [
      "Identify positive, negative and zero correlation on scatter diagrams",
      "Distinguish correlation from causation",
      "Use the line of best fit to estimate values",
    ],
    explanation: [
      "A scatter diagram plots paired data points. Positive correlation: points trend upward (both increase together). Negative correlation: points trend downward (one increases as other decreases). Zero/no correlation: no pattern. Strong correlation means points cluster tightly around a line; weak correlation means scattered.",
      "Correlation does NOT prove causation — two variables may correlate because both depend on a third factor. For example, ice cream sales and drowning incidents both correlate with temperature, not with each other.",
      "The line of best fit passes through the 'centre of gravity' of the points. It can be used to estimate unknown values by reading off the graph — but only within the range of the data (interpolation). Extrapolation beyond the data range is unreliable.",
    ],
    keyFacts: [
      {
        title: "Positive correlation",
        statement: "Both variables increase together — points trend up.",
      },
      {
        title: "Negative correlation",
        statement: "One increases as other decreases — points trend down.",
      },
      {
        title: "No correlation",
        statement: "No discernible pattern.",
      },
      {
        title: "Correlation ≠ causation",
        statement: "A third variable may cause both.",
      },
      {
        title: "Line of best fit",
        statement: "Estimate values within data range only (interpolation).",
      },
    ],
    workedExample: {
      problem:
        "Study hours vs exam marks show an upward trend. What type of correlation is this?",
      steps: [
        "Both variables increase together.",
        "This is positive correlation.",
      ],
      answer: "Positive correlation.",
    },
    commonMistakes: [
      "Assuming correlation proves one variable causes the other",
      "Extrapolating beyond the data range for predictions",
      "Forgetting that the line of best fit doesn't have to pass through every point",
    ],
    realLifeLink:
      "Scientists use correlation to find relationships — but must prove causation through controlled experiments.",
  },
  principles: [
    {
      kind: "definition",
      title: "Correlation",
      statement:
        "A statistical relationship between two variables — positive, negative or zero.",
    },
    {
      kind: "principle",
      title: "Correlation vs causation",
      statement:
        "Correlation shows association; causation requires evidence that one causes the other.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-math-stat-01",
      difficulty: "foundation",
      prompt:
        "A scatter diagram shows points trending upward from left to right. What type of correlation is this?",
      answer: {
        type: "mcq",
        options: ["Negative", "Positive", "Zero", "None"],
        correctIndex: 1,
      },
      finalAnswer: "Positive correlation.",
      steps: [s("Both variables increase together.", "Identify trend.", "B1")],
    }),
    vq({
      key: "kcse-f4-math-stat-02",
      difficulty: "foundation",
      prompt: "What does a negative correlation on a scatter diagram indicate?",
      answer: {
        type: "text",
        accepted: [
          "as one variable increases, the other decreases",
          "one goes up while other goes down",
          "inverse relationship",
        ],
      },
      finalAnswer: "One variable increases as the other decreases.",
      steps: [s("Points trend downward.", "Interpret pattern.", "B1")],
    }),
    vq({
      key: "kcse-f4-math-stat-03",
      difficulty: "standard",
      prompt:
        "Ice cream sales and drowning incidents both increase in summer. Does this prove ice cream causes drowning? Explain.",
      answer: {
        type: "text",
        accepted: [
          "no — correlation doesn't prove causation; both increase due to hot weather (a third variable)",
          "no, correlation ≠ causation; temperature causes both",
          "no — a third factor (heat) causes both variables to rise",
        ],
      },
      finalAnswer:
        "No — both correlate because hot weather increases both, not because one causes the other.",
      steps: [
        s(
          "Correlation shows association, not causation.",
          "Key principle.",
          "M1",
        ),
        s(
          "A third variable (temperature) drives both.",
          "Identify confounding factor.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-math-stat-04",
      difficulty: "standard",
      prompt:
        "A line of best fit on a scatter diagram is used to estimate a value beyond the range of the data. Is this reliable?",
      answer: {
        type: "text",
        accepted: [
          "no — extrapolation beyond data range is unreliable",
          "not reliable; only interpolation within data range is safe",
          "no, predictions outside data range are unreliable",
        ],
      },
      finalAnswer: "No — extrapolation beyond the data range is unreliable.",
      steps: [
        s(
          "The line of best fit is only valid within the observed data range.",
          "Interpolation vs extrapolation.",
          "M1",
        ),
        s(
          "Beyond the range, the relationship may not hold.",
          "Why unreliable.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-math-stat-05",
      difficulty: "advanced",
      prompt:
        "Explain the difference between positive and negative correlation with an example of each.",
      answer: {
        type: "text",
        accepted: [
          "positive: both increase together (study time vs marks); negative: one increases as other decreases (exercise vs weight)",
          "positive = both rise; negative = one rises other falls; examples needed",
          "positive correlation: variables move same direction; negative: opposite directions",
        ],
      },
      finalAnswer:
        "Positive: both variables increase together; negative: one increases as the other decreases.",
      steps: [
        s(
          "Positive correlation: points trend upward — both increase together.",
          "Define positive.",
          "M1",
        ),
        s(
          "Negative correlation: points trend downward — one increases as other decreases.",
          "Define negative.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Mensuration: 3-D shapes                                              */
/* ------------------------------------------------------------------ */

const mensuration3D = makeConcept({
  slug: "mensuration-of-3d-shapes",
  title: "Mensuration of 3-D shapes",
  summary:
    "Calculate surface areas and volumes of spheres, cones, pyramids and frustums.",
  lesson: {
    objectives: [
      "Calculate volume and surface area of a sphere",
      "Calculate volume and curved surface area of a cone",
      "Calculate volume of pyramids and frustums",
    ],
    explanation: [
      "A sphere has volume V = (4/3)πr³ and surface area A = 4πr². A cone has volume V = (1/3)πr²h and curved surface area = πrl, where l is the slant height (l = √(r² + h²)).",
      "A pyramid has volume V = (1/3) × base area × height. A frustum (truncated cone/pyramid) has volume V = (1/3)πh(R² + Rr + r²) for a conical frustum.",
      "For composite solids, break them into standard shapes, calculate each volume, and add or subtract as needed. Always ensure units are consistent (cm³ for volume, cm² for area).",
    ],
    keyFacts: [
      {
        title: "Sphere",
        statement: "V = (4/3)πr³; A = 4πr².",
      },
      {
        title: "Cone",
        statement: "V = (1/3)πr²h; curved SA = πrl.",
      },
      {
        title: "Pyramid",
        statement: "V = (1/3) × base area × height.",
      },
      {
        title: "Frustum",
        statement: "V = (1/3)πh(R² + Rr + r²).",
      },
      {
        title: "Composite solids",
        statement: "Break into standard shapes; add/subtract volumes.",
      },
    ],
    workedExample: {
      problem: "Find the volume of a sphere of radius 3 cm.",
      steps: ["V = (4/3)π(3)³ = (4/3)π(27) = 36π ≈ 113.1 cm³."],
      answer: "V ≈ 113.1 cm³.",
    },
    commonMistakes: [
      "Using diameter instead of radius",
      "Confusing slant height with perpendicular height in cones",
      "Forgetting the 1/3 factor in cone and pyramid volumes",
    ],
    realLifeLink:
      "These formulas design water tanks (cylinders/cones), packaging (spheres) and construction materials.",
  },
  principles: [
    {
      kind: "formula",
      title: "Sphere and cone",
      statement:
        "Sphere: V = (4/3)πr³, A = 4πr². Cone: V = (1/3)πr²h, CSA = πrl.",
    },
    {
      kind: "formula",
      title: "Pyramid and frustum",
      statement: "Pyramid: V = (1/3)Bh. Frustum: V = (1/3)πh(R² + Rr + r²).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-math-mens-01",
      difficulty: "foundation",
      prompt: "Write the formula for the volume of a sphere of radius r.",
      answer: {
        type: "text",
        accepted: ["(4/3)πr³", "4/3 πr^3", "4πr³/3"],
      },
      finalAnswer: "V = (4/3)πr³.",
      steps: [s("Volume of sphere = (4/3)πr³.", "Recall formula.", "B1")],
    }),
    vq({
      key: "kcse-f4-math-mens-02",
      difficulty: "foundation",
      prompt: "Find the volume of a cone with radius 3 cm and height 4 cm.",
      answer: {
        type: "text",
        accepted: ["12π", "37.7 cm³", "12π cm³"],
      },
      finalAnswer: "V = 12π ≈ 37.7 cm³.",
      steps: [
        s("V = (1/3)π(3)²(4) = (1/3)π(36) = 12π.", "Apply cone formula.", "M1"),
        s("≈ 37.7 cm³.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-mens-03",
      difficulty: "standard",
      prompt: "A sphere has surface area 100π cm². Find its radius.",
      answer: { type: "numeric", value: 5, unit: "cm" },
      finalAnswer: "r = 5 cm.",
      steps: [
        s("4πr² = 100π → r² = 25 → r = 5.", "Solve for r.", "M1"),
        s("r = 5 cm.", "State result.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-mens-04",
      difficulty: "standard",
      prompt:
        "A pyramid has a square base of side 6 cm and height 10 cm. Find its volume.",
      answer: { type: "numeric", value: 120, unit: "cm³" },
      finalAnswer: "V = 120 cm³.",
      steps: [
        s(
          "Base area = 36 cm²; V = (1/3)(36)(10) = 120 cm³.",
          "Apply pyramid formula.",
          "M1",
        ),
        s("V = 120 cm³.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-mens-05",
      difficulty: "advanced",
      prompt:
        "A conical frustum has radii 4 cm and 2 cm and height 6 cm. Find its volume.",
      answer: {
        type: "text",
        accepted: ["56π", "56π cm³", "175.9 cm³"],
      },
      finalAnswer: "V = 56π ≈ 175.9 cm³.",
      steps: [
        s(
          "V = (1/3)π(6)(16 + 8 + 4) = (1/3)π(6)(28) = 56π.",
          "Apply frustum formula.",
          "M1",
        ),
        s("≈ 175.9 cm³.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Circle geometry                                                      */
/* ------------------------------------------------------------------ */

const circleGeometry = makeConcept({
  slug: "circle-geometry",
  title: "Circle geometry",
  summary:
    "Use circle theorems — angles in the same segment, angle at centre, tangent properties — and the equation of a circle.",
  lesson: {
    objectives: [
      "Apply key circle theorems to find angles",
      "Use the equation of a circle in coordinate geometry",
      "Find equations of tangents to circles",
    ],
    explanation: [
      "Key circle theorems: the angle at the centre is twice the angle at the circumference standing on the same arc; angles in the same segment are equal; the angle in a semicircle is 90°; a tangent is perpendicular to the radius at the point of contact; tangents from an external point are equal in length.",
      "The equation of a circle with centre (a, b) and radius r is (x − a)² + (y − b)² = r². The general form x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c).",
      "The equation of a tangent to a circle at point (x₁, y₁) on the circle is (x₁ − a)(x − a) + (y₁ − b)(y − b) = r², or for the general form, xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0.",
    ],
    keyFacts: [
      {
        title: "Angle at centre",
        statement: "Twice the angle at the circumference on the same arc.",
      },
      {
        title: "Same segment",
        statement: "Angles subtended by the same chord are equal.",
      },
      {
        title: "Semicircle",
        statement: "Angle in a semicircle = 90°.",
      },
      {
        title: "Tangent",
        statement: "Perpendicular to radius at point of contact.",
      },
      {
        title: "Circle equation",
        statement: "(x−a)² + (y−b)² = r²; general: x²+y²+2gx+2fy+c=0.",
      },
    ],
    workedExample: {
      problem: "A circle has centre (3, −1) and radius 5. Write its equation.",
      steps: ["(x − 3)² + (y − (−1))² = 25 → (x−3)² + (y+1)² = 25."],
      answer: "(x−3)² + (y+1)² = 25.",
    },
    commonMistakes: [
      "Using diameter instead of radius",
      "Forgetting to square both binomials in the circle equation",
      "Misidentifying which angles are in the same segment",
    ],
    realLifeLink:
      "GPS circles of position, radar ranges and circular motion problems all use circle geometry.",
  },
  principles: [
    {
      kind: "law",
      title: "Circle theorems",
      statement:
        "Angle at centre = 2 × angle at circumference; angles in same segment equal; angle in semicircle = 90°.",
    },
    {
      kind: "formula",
      title: "Circle equation",
      statement: "(x−a)² + (y−b)² = r²; centre (−g, −f) from general form.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-math-circle-01",
      difficulty: "foundation",
      prompt:
        "What is the angle at the centre of a circle if the angle at the circumference standing on the same arc is 40°?",
      answer: { type: "numeric", value: 80, unit: "°" },
      finalAnswer: "80°.",
      steps: [
        s(
          "Angle at centre = 2 × angle at circumference = 2 × 40 = 80°.",
          "Apply theorem.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-math-circle-02",
      difficulty: "foundation",
      prompt: "What is the angle in a semicircle?",
      answer: { type: "numeric", value: 90, unit: "°" },
      finalAnswer: "90°.",
      steps: [
        s(
          "The angle subtended by a diameter is always 90°.",
          "Circle theorem.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-math-circle-03",
      difficulty: "standard",
      prompt:
        "A circle has equation x² + y² − 6x + 4y − 12 = 0. Find its centre and radius.",
      answer: {
        type: "text",
        accepted: [
          "centre (3, -2), radius 5",
          "(3,-2) r=5",
          "centre (3,-2), r=5",
        ],
      },
      finalAnswer: "Centre (3, −2), radius 5.",
      steps: [
        s(
          "Complete the square: (x−3)² + (y+2)² = 12 + 9 + 4 = 25.",
          "Rewrite in standard form.",
          "M1",
        ),
        s("Centre (3, −2), r = 5.", "Read centre and radius.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-circle-04",
      difficulty: "standard",
      prompt:
        "A tangent touches a circle at point P. What is the relationship between the tangent and the radius OP?",
      answer: {
        type: "text",
        accepted: [
          "they are perpendicular (90°)",
          "tangent is perpendicular to radius",
          "90 degrees",
        ],
      },
      finalAnswer: "The tangent is perpendicular to the radius (90°).",
      steps: [
        s(
          "Radius to tangent point is always perpendicular to the tangent.",
          "Tangent property.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-math-circle-05",
      difficulty: "advanced",
      prompt:
        "Two tangents are drawn from an external point T to a circle, touching at A and B. What can you say about TA and TB?",
      answer: {
        type: "text",
        accepted: [
          "they are equal in length",
          "TA = TB",
          "tangents from same external point are equal",
        ],
      },
      finalAnswer: "TA = TB — tangents from the same external point are equal.",
      steps: [
        s(
          "Tangents from an external point to a circle are equal in length.",
          "Tangent theorem.",
          "M1",
        ),
        s(
          "Both touch the circle and are perpendicular to radii at A and B.",
          "Corollary.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Trigonometric identities                                             */
/* ------------------------------------------------------------------ */

const trigIdentities = makeConcept({
  slug: "trigonometric-identities",
  title: "Trigonometric identities",
  summary:
    "Use the Pythagorean identities and sine/cosine rules to solve triangles and prove identities.",
  lesson: {
    objectives: [
      "Apply the Pythagorean identity sin²θ + cos²θ = 1",
      "Use the sine and cosine rules for non-right-angled triangles",
      "Solve triangles given partial information",
    ],
    explanation: [
      "The fundamental Pythagorean identity is sin²θ + cos²θ = 1, derived from the unit circle. Dividing by cos²θ gives 1 + tan²θ = sec²θ; dividing by sin²θ gives 1 + cot²θ = cosec²θ.",
      "The sine rule (a/sin A = b/sin B = c/sin C) solves triangles when given two angles and a side (AAS/ASA) or two sides and a non-included angle (SSA). The cosine rule (a² = b² + c² − 2bc cos A) solves SAS and SSS cases.",
      "To solve a triangle, first identify which rule applies: right-angled → SOH CAH TOA; two angles + side → sine rule; two sides + included angle or three sides → cosine rule. Then use identities to simplify expressions.",
    ],
    keyFacts: [
      {
        title: "Pythagorean identity",
        statement: "sin²θ + cos²θ = 1.",
      },
      {
        title: "Derived identities",
        statement: "1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.",
      },
      {
        title: "Sine rule",
        statement: "a/sin A = b/sin B = c/sin C.",
      },
      {
        title: "Cosine rule",
        statement: "a² = b² + c² − 2bc cos A.",
      },
      {
        title: "When to use",
        statement: "Sine: AAS/ASA/SSA. Cosine: SAS/SSS.",
      },
    ],
    workedExample: {
      problem: "In a triangle, a = 8 cm, b = 6 cm, C = 60°. Find side c.",
      steps: [
        "SAS case → cosine rule: c² = 64 + 36 − 2(8)(6)cos 60° = 100 − 48 = 52.",
        "c = √52 ≈ 7.21 cm.",
      ],
      answer: "c ≈ 7.21 cm.",
    },
    commonMistakes: [
      "Using sine rule for SAS cases — use cosine rule",
      "Confusing included angle with non-included angle",
      "Forgetting to take the square root after applying cosine rule",
    ],
    realLifeLink:
      "Navigation, surveying and engineering use sine/cosine rules for non-right-angled measurements.",
  },
  principles: [
    {
      kind: "formula",
      title: "Pythagorean identity",
      statement: "sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ.",
    },
    {
      kind: "formula",
      title: "Sine and cosine rules",
      statement: "a/sin A = b/sin B; a² = b² + c² − 2bc cos A.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-math-trig-01",
      difficulty: "foundation",
      prompt: "State the Pythagorean identity.",
      answer: {
        type: "text",
        accepted: ["sin²θ + cos²θ = 1", "sin^2 + cos^2 = 1", "sin² + cos² = 1"],
      },
      finalAnswer: "sin²θ + cos²θ = 1.",
      steps: [
        s(
          "Fundamental identity from the unit circle.",
          "State identity.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-math-trig-02",
      difficulty: "foundation",
      prompt: "If sin θ = 3/5 and θ is acute, find cos θ.",
      answer: { type: "text", accepted: ["4/5", "0.8", "cos θ = 4/5"] },
      finalAnswer: "cos θ = 4/5.",
      steps: [
        s(
          "cos²θ = 1 − 9/25 = 16/25 → cos θ = 4/5 (acute → positive).",
          "Apply identity.",
          "M1",
        ),
        s("cos θ = 4/5.", "State result.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-trig-03",
      difficulty: "standard",
      prompt:
        "In a triangle, A = 40°, B = 60°, b = 8 cm. Find side a using the sine rule.",
      answer: { type: "numeric", value: 5.95, unit: "cm", tolerance: 0.1 },
      finalAnswer: "a ≈ 5.95 cm.",
      steps: [
        s(
          "C = 80°; a/sin 40° = 8/sin 60° → a = 8 sin 40°/sin 60°.",
          "Apply sine rule.",
          "M1",
        ),
        s("a ≈ 5.95 cm.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-trig-04",
      difficulty: "standard",
      prompt:
        "A triangle has sides a = 5, b = 7, c = 8. Find angle C using the cosine rule.",
      answer: { type: "numeric", value: 81.8, unit: "°", tolerance: 0.5 },
      finalAnswer: "C ≈ 81.8°.",
      steps: [
        s(
          "c² = a² + b² − 2ab cos C → 64 = 25 + 49 − 70 cos C → cos C = 10/70.",
          "Apply cosine rule.",
          "M1",
        ),
        s("C = cos⁻¹(1/7) ≈ 81.8°.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-math-trig-05",
      difficulty: "advanced",
      prompt: "Prove the identity: (1 − cos²θ)/sin θ = sin θ.",
      answer: {
        type: "text",
        accepted: [
          "LHS = sin²θ/sin θ = sin θ = RHS",
          "since 1−cos²θ=sin²θ, LHS = sin²θ/sinθ = sinθ",
          "proven using sin²+cos²=1",
        ],
      },
      finalAnswer: "LHS = sin²θ/sin θ = sin θ = RHS. QED.",
      steps: [
        s(
          "1 − cos²θ = sin²θ (from sin²θ + cos²θ = 1).",
          "Apply identity.",
          "M1",
        ),
        s("LHS = sin²θ/sin θ = sin θ = RHS.", "Simplify to match.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 4 Mathematics seed, kept separate from CBE grades. */
export const kcseMathematicsForm4: GradeSeed = {
  subject: "kcse-mathematics",
  grade: 4,
  strands: [
    {
      slug: "calculus",
      title: "Calculus",
      subStrands: [
        {
          slug: "differentiation",
          title: "Differentiation",
          description: "Power rule, gradients of curves and tangents/normals.",
          concepts: [differentiation],
        },
      ],
    },
    {
      slug: "statistics-and-probability",
      title: "Statistics and Probability",
      subStrands: [
        {
          slug: "probability",
          title: "Probability",
          description: "Combined events, tree diagrams and probability rules.",
          concepts: [probability],
        },
        {
          slug: "correlation-and-regression",
          title: "Correlation and regression",
          description:
            "Scatter diagrams, correlation types and line of best fit.",
          concepts: [statistics],
        },
      ],
    },
    {
      slug: "geometry",
      title: "Geometry",
      subStrands: [
        {
          slug: "mensuration-of-3d-shapes",
          title: "Mensuration of 3-D shapes",
          description:
            "Volumes and surface areas of spheres, cones, pyramids and frustums.",
          concepts: [mensuration3D],
        },
        {
          slug: "circle-geometry",
          title: "Circle geometry",
          description: "Circle theorems, equation of a circle and tangents.",
          concepts: [circleGeometry],
        },
      ],
    },
    {
      slug: "trigonometry",
      title: "Trigonometry",
      subStrands: [
        {
          slug: "trigonometric-identities",
          title: "Trigonometric identities",
          description:
            "Pythagorean identities, sine/cosine rules and solving triangles.",
          concepts: [trigIdentities],
        },
      ],
    },
  ],
};
