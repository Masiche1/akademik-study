import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text, table } from "../../_bulk.ts";

/* KCSE Form 1 Physics expansion strand A.
 * Covers remaining Form 1 topics not in form1.ts / form1_extra.ts:
 * measurement errors & instruments, scalars/vectors, motion graphs,
 * work-energy-power, simple machines, and heat & temperature.
 * Question keys are prefixed "kcphys-a-". */

const measurementErrors = makeConcept({
  slug: "measurement-errors-and-accuracy",
  title: "Measurement errors and accuracy",
  summary:
    "Distinguish accuracy, precision and sensitivity; identify sources of error and choose appropriate measuring instruments.",
  lesson: {
    objectives: [
      "Define accuracy, precision and sensitivity of an instrument",
      "Identify random, systematic and zero errors",
      "Describe how parallax error occurs and how to avoid it",
      "Choose suitable instruments and handle repeat readings",
    ],
    explanation: [
      "Accuracy is how close a measured value is to the true value; precision is how close repeated measurements are to each other; sensitivity is the smallest change an instrument can detect. An instrument can be precise but not accurate if it has a zero error, because all readings share the same offset.",
      "Random errors scatter readings above and below the true value and are reduced by taking repeated readings and using the mean. Systematic errors shift every reading the same way — for example, a miscalibrated balance or always reading the meniscus at the wrong level. Zero error is a systematic error shown when the instrument reads a value while nothing is being measured; it is corrected by subtracting it from every reading.",
      "Parallax error occurs when the eye is not directly above the scale being read, making the reading appear higher or lower than it is. It is avoided by reading at eye level and using instruments with narrow pointers or vernier scales. Other common errors include reaction time with a stopwatch and using a stretched or worn ruler.",
      "Instrument choice matters: a metre rule measures to the nearest millimetre, vernier calipers and micrometer screw gauges measure small lengths to 0.1 mm and 0.01 mm respectively, a stopwatch measures to 0.01 s, and thermometers must match the temperature range. Record readings to the instrument's least count and keep units consistent.",
    ],
    keyFacts: [
      {
        title: "Accuracy",
        statement: "How close a measurement is to the true value.",
      },
      {
        title: "Precision",
        statement: "How close repeated measurements are to each other.",
      },
      {
        title: "Zero error",
        statement:
          "A systematic offset read by the instrument with no load; subtract it from readings.",
      },
      {
        title: "Parallax",
        statement:
          "Apparent shift in a reading when the eye is not level with the scale.",
      },
      {
        title: "Vernier calipers",
        statement:
          "Measure lengths to about 0.1 mm; micrometer screw gauge to 0.01 mm.",
      },
    ],
    workedExample: {
      problem:
        "Five time trials for a 100 m sprint are 12.4 s, 12.1 s, 12.6 s, 11.9 s and 12.3 s. The first trial was a false start and should be discarded. Calculate the mean of the valid trials.",
      steps: [
        "Discard the anomalous value; average 12.1, 12.6, 11.9 and 12.3 s.",
        "Sum = 49.9 s; mean = 49.9 ÷ 4 = 12.475 s ≈ 12.5 s.",
      ],
      answer: "Mean = 12.5 s (to one decimal place).",
    },
    commonMistakes: [
      "Confusing accuracy with precision — repeated identical readings can still be wrong",
      "Averaging anomalous readings instead of discarding obvious outliers",
      "Reading a ruler or scale from an angle, causing parallax error",
      "Forgetting to correct for zero error before calculating",
    ],
    realLifeLink:
      "Laboratory balances, fuel pumps and medical thermometers are all calibrated; technicians check zero error before every measurement, just as a shopkeeper checks a scale with a known weight.",
  },
  principles: [
    {
      kind: "definition",
      title: "Accuracy and precision",
      statement:
        "Accuracy is closeness to the true value; precision is closeness of repeated readings to each other.",
    },
    {
      kind: "definition",
      title: "Parallax error",
      statement:
        "An apparent error caused by viewing a scale from an angle rather than directly above it.",
    },
    {
      kind: "principle",
      title: "Reducing random error",
      statement:
        "Take several repeat readings and use the mean; discard only clearly anomalous results.",
    },
  ],
  questions: [
    q1(
      "kcphys-a-measerr-01",
      "foundation",
      "Accuracy of a measurement refers to:",
      mcq(
        [
          "how close repeated readings are to each other",
          "how close the measured value is to the true value",
          "the smallest change an instrument can detect",
          "the number of decimal places recorded",
        ],
        1,
      ),
      "How close the measured value is to the true value",
      [
        "Accuracy compares a result with the accepted true value.",
        "Recall the definitions of accuracy, precision and sensitivity.",
      ],
    ),
    q1(
      "kcphys-a-measerr-02",
      "foundation",
      "Precision of an instrument describes:",
      mcq(
        [
          "closeness to the true value",
          "the range of values it can measure",
          "how close repeated measurements are to each other",
          "the unit in which it reads",
        ],
        2,
      ),
      "How close repeated measurements are to each other",
      [
        "Precision concerns the spread of repeated readings.",
        "Distinguish precision from accuracy.",
      ],
    ),
    q1(
      "kcphys-a-measerr-03",
      "foundation",
      "A stopwatch reads 0.02 s when it is switched on and off quickly with no action. This is called:",
      mcq(
        ["a random error", "parallax error", "zero error", "a reaction error"],
        2,
      ),
      "Zero error",
      [
        "Zero error is the reading taken when nothing is being measured.",
        "It is corrected by subtraction.",
      ],
    ),
    q1(
      "kcphys-a-measerr-04",
      "foundation",
      "Parallax error is most likely to occur when:",
      mcq(
        [
          "the instrument is used in a bright room",
          "the eye is not directly above the scale being read",
          "too many repeat readings are taken",
          "the quantity measured is very small",
        ],
        1,
      ),
      "The eye is not directly above the scale being read",
      [
        "Viewing a scale at an angle makes the pointer appear shifted.",
        "Read scales at eye level to avoid parallax.",
      ],
    ),
    q1(
      "kcphys-a-measerr-05",
      "foundation",
      "Which instrument can measure the diameter of a small metal wire most precisely?",
      mcq(
        [
          "a metre rule",
          "a measuring tape",
          "a micrometer screw gauge",
          "a stopwatch",
        ],
        2,
      ),
      "A micrometer screw gauge",
      [
        "The micrometer screw gauge reads to 0.01 mm, ideal for thin wires.",
        "Match the instrument to the size of the object.",
      ],
    ),
    q1(
      "kcphys-a-measerr-06",
      "foundation",
      "Taking several repeat measurements and averaging them mainly reduces:",
      mcq(
        ["zero error", "systematic error", "random error", "parallax error"],
        2,
      ),
      "Random error",
      [
        "Random errors scatter in both directions and average out.",
        "Systematic errors cannot be removed by averaging.",
      ],
    ),
    q1(
      "kcphys-a-measerr-07",
      "foundation",
      "The sensitivity of a measuring instrument is:",
      mcq(
        [
          "the largest value it can measure",
          "the smallest change it can detect",
          "the unit of its scale",
          "its accuracy compared with another instrument",
        ],
        1,
      ),
      "The smallest change it can detect",
      [
        "Sensitivity is set by the smallest division on the scale.",
        "A finer scale is more sensitive.",
      ],
    ),
    q1(
      "kcphys-a-measerr-08",
      "foundation",
      "A ruler shows a zero error of +0.2 cm. A length measured with it reads 15.4 cm. The true length is:",
      num(15.2, "cm"),
      "15.2 cm",
      [
        "Subtract the zero error: 15.4 − 0.2 = 15.2 cm.",
        "Zero errors are corrected by subtraction.",
      ],
    ),
    q1(
      "kcphys-a-measerr-09",
      "standard",
      "Which of these is a systematic error?",
      mcq(
        [
          "readings randomly scattered by wind",
          "a stopwatch with a slow battery",
          "different people timing the same race",
          "an observer misjudging when to start",
        ],
        1,
      ),
      "A stopwatch with a slow battery",
      [
        "A slow battery makes every timing too long — a consistent shift.",
        "Random errors vary unpredictably between readings.",
      ],
    ),
    q1(
      "kcphys-a-measerr-10",
      "standard",
      "Five readings of a length are 4.21, 4.25, 4.20, 4.24 and 4.90 cm. The best estimate of the length is:",
      num(4.225, "cm", 0.01),
      "4.23 cm",
      [
        "Discard 4.90 cm as anomalous; mean of 4.21, 4.25, 4.20, 4.24 = 16.90 ÷ 4 = 4.225 cm.",
        "Outliers are excluded before averaging.",
      ],
    ),
    q1(
      "kcphys-a-measerr-11",
      "standard",
      "Vernier calipers are preferred over a metre rule for measuring the diameter of a test tube because they:",
      mcq(
        [
          "can measure much longer lengths",
          "give readings to a smaller least count",
          "do not require parallax correction",
          "measure volume as well as length",
        ],
        1,
      ),
      "They give readings to a smaller least count",
      [
        "Vernier calipers resolve about 0.1 mm; metre rules only 1 mm.",
        "Greater sensitivity means smaller least count.",
      ],
    ),
    q1(
      "kcphys-a-measerr-12",
      "standard",
      "A micrometer screw gauge has a zero error of −0.03 mm. A reading of 5.62 mm should be recorded as:",
      num(5.65, "mm"),
      "5.65 mm",
      [
        "Zero error −0.03 mm means the instrument reads low; add 0.03: 5.62 + 0.03 = 5.65 mm.",
        "Always add the magnitude of a negative zero error.",
      ],
    ),
    q1(
      "kcphys-a-measerr-13",
      "foundation",
      "When reading the volume of water in a measuring cylinder, the correct procedure is to:",
      mcq(
        [
          "read the top of the meniscus at eye level",
          "read the bottom of the meniscus at eye level",
          "read the centre of the meniscus from above",
          "estimate between the two nearest marks",
        ],
        1,
      ),
      "Read the bottom of the meniscus at eye level",
      [
        "Water curves upwards at the edges (meniscus); read its lowest point level with the eye.",
        "This avoids both parallax and meniscus errors.",
      ],
    ),
    q1(
      "kcphys-a-measerr-14",
      "standard",
      "Which factor does NOT affect the accuracy of a measurement?",
      mcq(
        [
          "the calibration of the instrument",
          "the skill of the observer",
          "the colour of the object measured",
          "random fluctuations in the environment",
        ],
        2,
      ),
      "The colour of the object measured",
      [
        "Colour has no effect on a length, mass or time reading.",
        "Accuracy depends on instrument, observer and conditions.",
      ],
    ),
    bq({
      key: "kcphys-a-measerr-15",
      difficulty: "standard",
      prompt:
        "A student measures the diameter of a wire five times with a micrometer screw gauge and obtains: 1.24, 1.26, 1.25, 1.24 and 1.51 mm. (a) Identify the anomalous reading. (b) Calculate the mean diameter. (c) State one source of error that could explain the anomaly.",
      answer: num(1.2475, "mm", 0.001),
      finalAnswer:
        "Anomaly 1.51 mm; mean ≈ 1.25 mm; possible cause: wire bent or misread vernier",
      steps: [
        [
          "1.51 mm is far from the cluster 1.24–1.26 mm.",
          "Anomalous readings are obvious outliers.",
          "M1",
        ],
        [
          "Mean = (1.24+1.26+1.25+1.24) ÷ 4 = 4.99 ÷ 4 = 1.2475 mm ≈ 1.25 mm.",
          "Average the four consistent readings.",
          "M1",
        ],
        [
          "Any plausible cause: wire not straight, vernier misread, zero error change.",
          "Errors must be physically reasonable.",
          "A1",
        ],
      ],
      notes: ["Accept 1.25 mm as the mean to 3 s.f."],
    }),
    q1(
      "kcphys-a-measerr-16",
      "standard",
      "A thermometer used to measure boiling water gives a reading below 100 °C even when the water is boiling. This is an example of:",
      text([
        "systematic error",
        "a zero error",
        "an instrumental calibration error",
      ]),
      "A systematic (instrumental calibration) error",
      [
        "Every reading is shifted the same way — systematic.",
        "Zero error is a specific kind of systematic error.",
      ],
    ),
    q1(
      "kcphys-a-measerr-17",
      "standard",
      "Which practice most reduces parallax error when reading a dial balance?",
      mcq(
        [
          "reading quickly before the pointer settles",
          "reading with the eye directly level with the pointer",
          "averaging many guesses from different angles",
          "using a magnifying glass from above",
        ],
        1,
      ),
      "Reading with the eye directly level with the pointer",
      [
        "Eye-level viewing removes the apparent shift of the pointer.",
        "Parallax depends on viewing angle.",
      ],
    ),
    q1(
      "kcphys-a-measerr-18",
      "advanced",
      "A stopwatch is checked against a signal and found to gain 0.5 s every minute. A student times a race as 45.0 s. The corrected time is approximately:",
      num(44.6, "s", 0.1),
      "44.6 s",
      [
        "The stopwatch runs fast by 0.5 s per 60 s, i.e. fraction 0.5/60 of elapsed; error over 45 s ≈ 0.375 s, so true time ≈ 45.0 − 0.375 ≈ 44.6 s.",
        "A fast clock over-records; subtract the accumulated error.",
      ],
    ),
    q1(
      "kcphys-a-measerr-19",
      "standard",
      "Two groups measure the same pendulum period. Group A gets 1.20, 1.22, 1.19, 1.21, 1.20 s; Group B gets 1.20, 1.35, 1.05, 1.40, 1.10 s. Which statement is correct?",
      mcq(
        [
          "Group B is more accurate because it has a wider spread",
          "Group A is more precise and likely more accurate",
          "Both groups are equally precise",
          "Group B is more precise because it includes extreme values",
        ],
        1,
      ),
      "Group A is more precise and likely more accurate",
      [
        "Group A's readings cluster tightly (high precision); Group B's scatter shows low precision.",
        "Precision supports accuracy but systematic error could still affect both.",
      ],
    ),
    q1(
      "kcphys-a-measerr-20",
      "advanced",
      "A metre rule is worn so that the first 2 mm are missing. A student measures from the damaged end and records 150 mm for a rod. The best correction is to:",
      mcq(
        [
          "add 2 mm to every reading",
          "subtract 2 mm from every reading",
          "discard all readings from that ruler",
          "multiply every reading by 1.02",
        ],
        0,
      ),
      "Add 2 mm to every reading",
      [
        "The missing 2 mm means the ruler under-reads; every true length is 2 mm longer.",
        "A consistent shortfall is a systematic error corrected by addition.",
      ],
    ),
    bq({
      key: "kcphys-a-measerr-21",
      difficulty: "advanced",
      prompt:
        "In an experiment to find the density of a stone, a student uses a measuring cylinder whose water level reads 5 cm³ when empty of stone but contains 30 cm³ of water. After lowering the stone, the level reads 47 cm³. The stone's mass is 45 g. (a) State the volume of the stone. (b) Calculate its density in g/cm³. (c) Explain why the initial 5 cm³ reading does not affect the result.",
      answer: num(2.65, "g/cm³", 0.01),
      finalAnswer:
        "Volume 17 cm³; density ≈ 2.65 g/cm³; the initial level cancels in the subtraction",
      steps: [
        [
          "Volume = 47 − 30 = 17 cm³ (the 5 cm³ is irrelevant because the stone is already in the water setup).",
          "Displacement volume is final minus initial water level.",
          "M1",
        ],
        [
          "Density = mass/volume = 45 ÷ 17 = 2.647 ≈ 2.65 g/cm³.",
          "Apply rho = m/V.",
          "M1",
        ],
        [
          "Only the change in level matters, so the starting reading cancels.",
          "Initial level need not be zero for displacement.",
          "A1",
        ],
      ],
      notes: ["Accept 2.6 or 2.65 g/cm³ within tolerance."],
    }),
    q1(
      "kcphys-a-measerr-22",
      "advanced",
      "Why is it important to record the unit and least count of an instrument in a lab report?",
      text([
        "so results can be checked, reproduced and compared; the least count shows the uncertainty of each reading",
        "units make measurements meaningful and the least count indicates precision",
      ]),
      "Units allow comparison and the least count shows reading precision",
      [
        "A measurement without a unit is meaningless; least count sets uncertainty.",
        "Both support reliable scientific communication.",
      ],
    ),
  ],
});

const scalarsVectors = makeConcept({
  slug: "scalars-vectors-and-resultants",
  title: "Scalars, vectors and resultants",
  summary:
    "Distinguish scalar and vector quantities, give examples, and describe how vectors are combined.",
  lesson: {
    objectives: [
      "Define scalar and vector quantities and give examples",
      "Identify vector quantities among common physical quantities",
      "Describe how vectors are added using scale diagrams",
      "Explain when two vectors cancel each other",
    ],
    explanation: [
      "A scalar quantity has magnitude only and no direction; examples include distance, speed, mass, time, temperature, energy and density. A vector quantity has both magnitude and direction; examples include displacement, velocity, acceleration, force, weight and momentum.",
      "The same physical situation can be described by scalars or vectors: a car travelling 60 km in one hour has an average speed of 60 km/h (scalar), but its velocity might be 60 km/h due north (vector). Distance is the total path length, while displacement is the shortest distance in a stated direction — a walker who goes around a field has distance larger than displacement.",
      "Vectors are represented by arrows whose length shows magnitude (drawn to scale) and whose arrowhead shows direction. The resultant of two vectors is found by placing them head to tail and drawing the arrow from the tail of the first to the head of the second. Two equal vectors acting in opposite directions cancel completely, giving a zero resultant.",
      "In the laboratory, vectors are combined graphically using a scale diagram or mathematically by resolving them into perpendicular components. At this level, recognising which quantities need direction — and predicting whether two forces or velocities reinforce or oppose each other — is the key skill.",
    ],
    keyFacts: [
      {
        title: "Scalar",
        statement:
          "Magnitude only, no direction: distance, speed, mass, time, energy.",
      },
      {
        title: "Vector",
        statement:
          "Magnitude and direction: displacement, velocity, acceleration, force, weight.",
      },
      {
        title: "Resultant",
        statement:
          "The single vector equivalent to a combination of vectors; found by head-to-tail addition.",
      },
      {
        title: "Cancellation",
        statement:
          "Two equal vectors in opposite directions have a zero resultant.",
      },
    ],
    workedExample: {
      problem:
        "A hiker walks 3 km east then 4 km north. Using a scale of 1 cm : 1 km, describe how to find the resultant displacement.",
      steps: [
        "Draw a 3 cm arrow east, then from its head a 4 cm arrow north.",
        "Draw from the start point to the final head: resultant ≈ 5 cm representing 5 km north-east.",
      ],
      answer: "Resultant displacement ≈ 5 km in the north-east direction.",
    },
    commonMistakes: [
      "Calling speed a vector — speed is the scalar; velocity is the vector",
      "Thinking distance and displacement are the same when direction changes",
      "Adding vector magnitudes without considering direction",
    ],
    realLifeLink:
      "Navigation uses vectors: a plane's velocity is its airspeed plus wind velocity; tug-of-war teams pull in opposite directions so forces partially cancel.",
  },
  principles: [
    {
      kind: "definition",
      title: "Scalar quantity",
      statement: "A quantity with magnitude only, no direction.",
    },
    {
      kind: "definition",
      title: "Vector quantity",
      statement: "A quantity with both magnitude and direction.",
    },
    {
      kind: "law",
      title: "Vector addition",
      statement:
        "Vectors are added by placing them head to tail; equal and opposite vectors cancel.",
    },
  ],
  questions: [
    q1(
      "kcphys-a-vectors-01",
      "foundation",
      "Which of the following is a vector quantity?",
      mcq(["mass", "speed", "velocity", "temperature"], 2),
      "Velocity",
      [
        "Velocity has magnitude and direction.",
        "Speed is its scalar counterpart without direction.",
      ],
    ),
    q1(
      "kcphys-a-vectors-02",
      "foundation",
      "Which of the following is a scalar quantity?",
      mcq(["force", "displacement", "acceleration", "energy"], 3),
      "Energy",
      [
        "Energy is measured in joules with no direction.",
        "Force, displacement and acceleration all have direction.",
      ],
    ),
    q1(
      "kcphys-a-vectors-03",
      "foundation",
      "The difference between distance and displacement is that displacement:",
      mcq(
        [
          "is always larger than distance",
          "is the shortest distance in a stated direction",
          "has no units",
          "can only be measured in metres",
        ],
        1,
      ),
      "Is the shortest distance in a stated direction",
      [
        "Displacement is a vector; distance is the scalar path length.",
        "A return journey has zero displacement but non-zero distance.",
      ],
    ),
    q1(
      "kcphys-a-vectors-04",
      "foundation",
      "In a scale diagram of vectors, the length of an arrow represents:",
      mcq(
        [
          "the direction only",
          "the magnitude",
          "the time taken",
          "the mass of the object",
        ],
        1,
      ),
      "The magnitude",
      [
        "Arrow length is drawn to scale for magnitude; arrowhead shows direction.",
        "Head-to-tail placement adds vectors.",
      ],
    ),
    q1(
      "kcphys-a-vectors-05",
      "foundation",
      "Two forces of 10 N act on a box in exactly opposite directions. The resultant force is:",
      num(0, "N"),
      "0 N",
      [
        "Equal and opposite vectors cancel: 10 − 10 = 0 N.",
        "Resultant of balanced forces is zero.",
      ],
    ),
    q1(
      "kcphys-a-vectors-06",
      "foundation",
      "Which pair contains ONLY vector quantities?",
      mcq(
        [
          "distance, speed, mass",
          "velocity, acceleration, force",
          "time, energy, temperature",
          "mass, weight, speed",
        ],
        1,
      ),
      "Velocity, acceleration, force",
      [
        "All three have direction; weight is a force but the other options mix scalars in.",
        "Check each quantity for direction.",
      ],
    ),
    q1(
      "kcphys-a-vectors-07",
      "foundation",
      "A runner completes one full lap of a 400 m track. Her displacement is:",
      num(0, "m"),
      "0 m",
      [
        "She returns to the start point, so displacement is zero.",
        "Distance travelled is 400 m but displacement is zero.",
      ],
    ),
    q1(
      "kcphys-a-vectors-08",
      "standard",
      "A student walks 5 km north then 5 km south. The total distance and displacement are:",
      mcq(
        [
          "10 km and 10 km",
          "10 km and 0 km",
          "0 km and 10 km",
          "5 km and 5 km",
        ],
        1,
      ),
      "10 km and 0 km",
      [
        "Distance adds all path length (5+5=10 km); she ends where she started (displacement 0).",
        "Distance is scalar path; displacement is net vector.",
      ],
    ),
    q1(
      "kcphys-a-vectors-09",
      "foundation",
      "Which quantity is correctly paired as scalar/vector?",
      mcq(
        [
          "speed / velocity",
          "mass / weight",
          "distance / displacement",
          "all of the above",
        ],
        3,
      ),
      "All of the above",
      [
        "Each pair has a scalar and its vector counterpart.",
        "Velocity, weight and displacement all carry direction.",
      ],
    ),
    q1(
      "kcphys-a-vectors-10",
      "standard",
      "A car travels due east at 60 km/h. Its velocity is best described as:",
      mcq(["60 km/h", "60 km/h due east", "0 km/h", "60 km due east"], 1),
      "60 km/h due east",
      [
        "Velocity needs both magnitude and direction.",
        "Speed alone omits direction.",
      ],
    ),
    q1(
      "kcphys-a-vectors-11",
      "standard",
      "In a head-to-tail vector diagram, the resultant is drawn from:",
      mcq(
        [
          "head of first to head of last",
          "tail of first to head of last",
          "head of first to tail of last",
          "tail of first to tail of last",
        ],
        1,
      ),
      "Tail of first to head of last",
      [
        "The resultant closes the polygon from start to finish.",
        "This gives both magnitude and direction.",
      ],
    ),
    q1(
      "kcphys-a-vectors-12",
      "standard",
      "A boy pulls a toy with 4 N east while his friend pulls 4 N west. The resultant force on the toy is:",
      num(0, "N"),
      "0 N",
      [
        "Opposite equal forces cancel.",
        "Balanced forces produce no acceleration.",
      ],
    ),
    bq({
      key: "kcphys-a-vectors-13",
      difficulty: "standard",
      prompt:
        "A drone flies 100 m east, then 100 m north, then 100 m west. (a) Calculate the total distance travelled. (b) Determine its displacement from the start, stating magnitude and direction. (c) State whether distance and displacement are equal here.",
      answer: text(["200 m", "north-east"]),
      finalAnswer: "Distance 300 m; displacement 100 m due north",
      steps: [
        [
          "Distance = 100 + 100 + 100 = 300 m.",
          "Distance adds every leg regardless of direction.",
          "M1",
        ],
        [
          "East and west cancel; net movement is 100 m north, so displacement = 100 m due north.",
          "Vectors add head to tail; opposite components cancel.",
          "M1",
        ],
        [
          "Distance (300 m) ≠ displacement (100 m north).",
          "They differ because direction changed.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-vectors-14",
      "standard",
      "Which statement about scalars and vectors is correct?",
      mcq(
        [
          "All physical quantities are scalars",
          "Vectors can be added without regard to direction",
          "A quantity can be measured without a unit if it is a vector",
          "Direction is what distinguishes a vector from a scalar of the same kind",
        ],
        3,
      ),
      "Direction is what distinguishes a vector from a scalar of the same kind",
      [
        "Compare speed/velocity, distance/displacement pairs.",
        "Only the added direction makes the vector version different.",
      ],
    ),
    q1(
      "kcphys-a-vectors-15",
      "standard",
      "A hiker walks 3 km east then 4 km north. Using Pythagoras, the straight-line displacement is:",
      num(5, "km"),
      "5 km",
      [
        "Displacement = √(3² + 4²) = √(9+16) = √25 = 5 km.",
        "The legs are perpendicular, so use Pythagoras.",
      ],
    ),
    q1(
      "kcphys-a-vectors-16",
      "standard",
      "Two vectors of 6 N and 8 N act at right angles on a ring. The magnitude of the resultant is:",
      num(10, "N"),
      "10 N",
      [
        "Resultant = √(6² + 8²) = √(36+64) = √100 = 10 N.",
        "Perpendicular vectors combine by Pythagoras.",
      ],
    ),
    q1(
      "kcphys-a-vectors-17",
      "advanced",
      "A ship sails 10 km north then 10 km east. Its average velocity for the whole journey is NOT simply 10 km/h because:",
      mcq(
        [
          "velocity cannot be calculated for journeys with two legs",
          "displacement differs from total distance and time must be known",
          "ships cannot have velocity",
          "the two legs cancel completely",
        ],
        1,
      ),
      "Displacement differs from total distance and time must be known",
      [
        "Average velocity = displacement ÷ total time, and displacement here is √200 ≈ 14 km, not 20 km.",
        "Vector quantities depend on direction and net displacement.",
      ],
    ),
    q1(
      "kcphys-a-vectors-18",
      "advanced",
      "A body is acted on by forces of 30 N north and 40 N east simultaneously. The resultant force is approximately:",
      num(50, "N"),
      "50 N",
      [
        "√(30² + 40²) = √(900+1600) = √2500 = 50 N.",
        "Perpendicular forces combine by Pythagoras.",
      ],
    ),
    q1(
      "kcphys-a-vectors-19",
      "advanced",
      "Which situation best illustrates that a vector quantity requires direction for a complete description?",
      text([
        "two cars both moving at 60 km/h but in opposite directions have different velocities",
        "velocity includes direction while speed does not",
      ]),
      "Same speed but opposite directions gives different velocities",
      [
        "Velocity captures both how fast and which way.",
        "Speed alone would treat them identically.",
      ],
    ),
    bq({
      key: "kcphys-a-vectors-20",
      difficulty: "advanced",
      prompt:
        "A delivery rider travels 8 km west, then 6 km north, then 8 km east in one trip. (a) State the total distance covered. (b) Determine the rider's displacement from the start, including direction. (c) Explain, with reference to scalar and vector quantities, why distance and displacement differ here.",
      answer: text(["8 km", "north"]),
      finalAnswer: "Distance 22 km; displacement 6 km due north",
      steps: [
        [
          "Distance = 8 + 6 + 8 = 22 km.",
          "Sum every leg of the journey.",
          "M1",
        ],
        [
          "West and east legs cancel (8 − 8 = 0); net displacement = 6 km north.",
          "Combine vectors; opposite components cancel.",
          "M1",
        ],
        [
          "Distance is scalar path length (22 km); displacement is the vector from start to finish (6 km north).",
          "Explain scalar vs vector difference.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-vectors-21",
      "advanced",
      "A climber descends 100 m vertically then traverses 100 m horizontally along a ledge. The ratio of her total distance to her displacement magnitude is approximately:",
      num(1.41, "", 0.01),
      "1.41",
      [
        "Distance = 200 m; displacement = √(100² + 100²) = 100√2 ≈ 141.4 m; ratio = 200 ÷ 141.4 ≈ 1.41.",
        "Distance sums both legs; displacement is the straight-line resultant.",
      ],
    ),
    q1(
      "kcphys-a-vectors-22",
      "standard",
      "In which case is the magnitude of the resultant of two vectors equal to the SUM of their magnitudes?",
      mcq(
        [
          "when they act in opposite directions",
          "when they act at 90° to each other",
          "when they act in the same direction",
          "when they are equal in size",
        ],
        2,
      ),
      "When they act in the same direction",
      [
        "Same direction: magnitudes add directly (e.g. 5 + 3 = 8).",
        "Opposite directions subtract; perpendicular use Pythagoras.",
      ],
    ),
  ],
});

const motionGraphs = makeConcept({
  slug: "graphs-of-motion",
  title: "Graphs of motion",
  summary:
    "Interpret and sketch distance-time and velocity-time graphs to describe motion, speed and acceleration.",
  lesson: {
    objectives: [
      "Interpret distance-time graphs: gradient gives speed, flat sections mean rest",
      "Interpret velocity-time graphs: gradient gives acceleration, area gives distance",
      "Sketch graphs for uniform motion, rest and uniform acceleration",
      "Extract numerical values from motion graphs",
    ],
    explanation: [
      "A distance-time graph plots distance travelled against time. The gradient (slope) of the line equals the speed: gradient = distance ÷ time. A horizontal line means the object is stationary; a steeper line means greater speed; a curved line means changing speed. For motion in one direction, distance usually increases, but displacement-time graphs can go down when the object reverses.",
      "A velocity-time graph plots velocity against time. The gradient equals acceleration (change in velocity ÷ time). A horizontal line means constant velocity (zero acceleration); a sloping line means uniform acceleration or deceleration; the area under the graph equals the distance travelled. A line sloping downwards towards the time axis shows deceleration.",
      "Sketching rules: for uniform speed, draw a straight sloping line on a distance-time graph; for acceleration from rest, draw a curve of increasing gradient on distance-time or a straight rising line on velocity-time. Always label axes with quantity and unit, choose a sensible scale, and mark key points.",
      "Reading values: pick two points on a straight section, calculate gradient = (y₂ − y₁)/(x₂ − x₁). On a velocity-time graph, distance = area of triangle (½ × base × height) or rectangle (base × height). These graphical methods let you find speed, acceleration and distance without the original data.",
    ],
    keyFacts: [
      {
        title: "Distance-time gradient",
        statement: "Gradient = speed; horizontal section = object at rest.",
      },
      {
        title: "Velocity-time gradient",
        statement:
          "Gradient = acceleration; horizontal section = constant velocity.",
      },
      {
        title: "Area under v-t graph",
        statement: "Area = distance travelled.",
      },
      {
        title: "Curve on d-t graph",
        statement: "Changing gradient means changing speed (acceleration).",
      },
    ],
    workedExample: {
      problem:
        "A car's velocity-time graph is a straight line from (0 s, 0 m/s) to (10 s, 20 m/s). Find its acceleration and the distance covered in 10 s.",
      steps: [
        "Acceleration = gradient = (20 − 0) ÷ (10 − 0) = 2 m/s².",
        "Distance = area under graph = ½ × 10 × 20 = 100 m.",
      ],
      answer: "a = 2 m/s²; distance = 100 m.",
    },
    commonMistakes: [
      "Reading distance on a velocity-time graph instead of calculating the area",
      "Confusing the gradient of a distance-time graph (speed) with that of a velocity-time graph (acceleration)",
      "Assuming a curved distance-time graph means constant speed",
      "Not labelling axes or choosing an unsuitable scale when sketching",
    ],
    realLifeLink:
      "Smartphones and fitness trackers plot speed against time; drivers learn that a velocity-time graph's slope is exactly what a police speed trap measures as acceleration.",
  },
  principles: [
    {
      kind: "formula",
      title: "Gradient of distance-time graph",
      statement: "Speed = gradient = change in distance ÷ change in time.",
    },
    {
      kind: "formula",
      title: "Gradient and area of velocity-time graph",
      statement: "Acceleration = gradient; distance = area under the graph.",
    },
    {
      kind: "principle",
      title: "Interpretation of graph shape",
      statement:
        "Horizontal = constant (rest on d-t, steady velocity on v-t); curve = changing quantity.",
    },
  ],
  questions: [
    q1(
      "kcphys-a-mgraphs-01",
      "foundation",
      "On a distance-time graph, the gradient of the line represents:",
      mcq(["acceleration", "velocity", "speed", "time"], 2),
      "Speed",
      [
        "Gradient = distance ÷ time = speed.",
        "Velocity-time gradients give acceleration instead.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-02",
      "foundation",
      "A horizontal line on a distance-time graph means the object is:",
      mcq(
        ["moving at constant speed", "accelerating", "at rest", "decelerating"],
        2,
      ),
      "At rest",
      [
        "No change in distance over time means zero speed.",
        "A rising line would show motion.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-03",
      "foundation",
      "On a velocity-time graph, the gradient represents:",
      mcq(["speed", "distance", "acceleration", "time"], 2),
      "Acceleration",
      [
        "Gradient = change in velocity ÷ time = acceleration.",
        "Area gives distance, not gradient.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-04",
      "foundation",
      "The area under a velocity-time graph gives:",
      mcq(["acceleration", "speed", "distance travelled", "time taken"], 2),
      "Distance travelled",
      [
        "Area = velocity × time = distance.",
        "For a triangle use ½ × base × height.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-05",
      "foundation",
      "A car covers 100 m in 20 s at steady speed. On a distance-time graph this appears as:",
      mcq(
        [
          "a horizontal line",
          "a straight line sloping upwards",
          "a curve flattening out",
          "a vertical line",
        ],
        1,
      ),
      "A straight line sloping upwards",
      [
        "Constant speed gives constant gradient — a straight rising line.",
        "Steeper slope would mean higher speed.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-06",
      "foundation",
      "A distance-time graph shows a curve that gets steeper with time. This means the object is:",
      mcq(
        [
          "at rest",
          "moving at constant speed",
          "accelerating",
          "moving backwards",
        ],
        2,
      ),
      "Accelerating",
      [
        "Increasing gradient = increasing speed = acceleration.",
        "Constant speed would be a straight line.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-07",
      "foundation",
      "A velocity-time graph has a horizontal line at 15 m/s. The object is:",
      mcq(
        [
          "at rest",
          "moving with constant velocity",
          "accelerating at 15 m/s²",
          "decelerating",
        ],
        1,
      ),
      "Moving with constant velocity",
      [
        "Constant velocity means zero acceleration — a flat v-t line.",
        "The value 15 m/s is the speed.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-08",
      "standard",
      "On a distance-time graph, a line rises 60 m in 30 s. The speed is:",
      num(2, "m/s"),
      "2 m/s",
      [
        "Speed = gradient = 60 ÷ 30 = 2 m/s.",
        "Gradient = change in distance ÷ change in time.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-09",
      "standard",
      "A velocity-time graph rises from (0, 0) to (5 s, 10 m/s). The acceleration is:",
      num(2, "m/s²"),
      "2 m/s²",
      [
        "a = (10 − 0) ÷ (5 − 0) = 2 m/s².",
        "Acceleration is the gradient of a v-t graph.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-10",
      "standard",
      "A car accelerates uniformly from rest to 20 m/s in 10 s. The distance travelled is found from the v-t graph as:",
      num(100, "m"),
      "100 m",
      [
        "Area under graph = ½ × 10 × 20 = 100 m.",
        "The graph is a triangle; use ½ × base × height.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-11",
      "foundation",
      "On a distance-time graph, two sections have gradients of 4 m/s and 8 m/s. The object is:",
      mcq(
        [
          "at rest throughout",
          "slower in the first section than the second",
          "faster in the first section than the second",
          "moving at constant speed throughout",
        ],
        1,
      ),
      "Slower in the first section than the second",
      [
        "Gradient gives speed; 4 < 8 m/s so first section is slower.",
        "Compare gradients to compare speeds.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-12",
      "standard",
      "A v-t graph shows velocity falling from 30 m/s to 0 in 6 s. The acceleration is:",
      num(-5, "m/s²"),
      "−5 m/s²",
      [
        "a = (0 − 30) ÷ 6 = −5 m/s² (deceleration).",
        "Negative gradient on v-t means deceleration.",
      ],
    ),
    bq({
      key: "kcphys-a-mgraphs-13",
      difficulty: "standard",
      prompt:
        "The table shows a cyclist's distance from home at different times. (a) State the cyclist's speed between 0–10 s. (b) State what happens between 10–20 s. (c) Calculate the average speed for the whole 30 s.",
      diagram: table(
        ["Time (s)", "Distance (m)"],
        [
          ["0", "0"],
          ["10", "20"],
          ["20", "20"],
          ["30", "40"],
        ],
        "Cyclist's journey",
      ),
      answer: num(1.33, "m/s", 0.01),
      finalAnswer:
        "Speed 2 m/s for 0–10 s; stationary 10–20 s; average speed ≈ 1.33 m/s",
      steps: [
        [
          "0–10 s: distance rises 0 → 20 m; speed = 20 ÷ 10 = 2 m/s.",
          "Gradient of the distance-time graph gives speed.",
          "M1",
        ],
        [
          "10–20 s: distance stays at 20 m, so the cyclist is at rest.",
          "A horizontal section means zero speed.",
          "M1",
        ],
        [
          "Total distance = 40 m in 30 s; average speed = 40 ÷ 30 ≈ 1.33 m/s.",
          "Average speed = total distance ÷ total time.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-mgraphs-14",
      "standard",
      "Which graph shape represents a body moving away from the start and then returning?",
      mcq(
        [
          "distance-time: straight line up then down",
          "distance-time: rises then becomes horizontal",
          "velocity-time: horizontal then sloping up",
          "velocity-time: V shape",
        ],
        1,
      ),
      "Distance-time: rises then becomes horizontal",
      [
        "Going out then back needs a displacement-time graph that rises then falls; distance-time would plateau if it stops.",
        "If it returns to start, displacement returns to zero.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-15",
      "standard",
      "On a velocity-time graph, a straight line sloping downwards towards the time axis represents:",
      mcq(
        ["constant speed", "uniform acceleration", "deceleration", "rest"],
        2,
      ),
      "Deceleration",
      [
        "Velocity decreasing with time = negative acceleration = deceleration.",
        "The gradient is negative.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-16",
      "standard",
      "A distance-time graph curve bends upwards increasingly steeply. Compared with a straight line of the same endpoints, this means:",
      mcq(
        [
          "the object moved faster at the start",
          "the object moved faster towards the end",
          "the object moved at constant speed",
          "the object was at rest initially",
        ],
        1,
      ),
      "The object moved faster towards the end",
      [
        "Increasing gradient = increasing speed = acceleration.",
        "Steepening curve shows speed growing with time.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-17",
      "advanced",
      "A v-t graph consists of a horizontal line at 10 m/s for 4 s, then a straight line falling to 0 at 8 s. Total distance covered is:",
      num(60, "m"),
      "60 m",
      [
        "Rectangle area = 10 × 4 = 40 m; triangle area = ½ × 4 × 10 = 20 m; total = 60 m.",
        "Distance = total area under the v-t graph.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-18",
      "advanced",
      "An object's distance-time graph is a straight line through the origin reaching 45 m at 9 s. Its speed is:",
      num(5, "m/s"),
      "5 m/s",
      [
        "Speed = gradient = 45 ÷ 9 = 5 m/s.",
        "Gradient from origin = distance ÷ time.",
      ],
    ),
    q1(
      "kcphys-a-mgraphs-19",
      "advanced",
      "A body starts from rest and accelerates uniformly. Which pair of graphs correctly describes it?",
      mcq(
        [
          "d-t: straight line up; v-t: horizontal",
          "d-t: curve steepening; v-t: straight line rising",
          "d-t: horizontal; v-t: straight line rising",
          "d-t: straight line up; v-t: curve steepening",
        ],
        1,
      ),
      "d-t: curve steepening; v-t: straight line rising",
      [
        "Uniform acceleration → v-t straight rising line; d-t curve of increasing gradient.",
        "Match each graph type to its meaning.",
      ],
    ),
    bq({
      key: "kcphys-a-mgraphs-20",
      difficulty: "advanced",
      prompt:
        "A bus travels at constant speed for 10 s, then decelerates uniformly to rest over the next 10 s. Sketch in words the distance-time and velocity-time graphs, and state one feature of each.",
      answer: text([
        "v-t: horizontal line then straight line down to zero; d-t: straight rising line then curve flattening",
        "velocity-time graph shows constant velocity then uniform deceleration; distance-time curve levels off at the end",
      ]),
      finalAnswer:
        "v-t: flat then descending straight line; d-t: straight then flattening curve",
      steps: [
        [
          "Constant speed → v-t horizontal; deceleration → v-t straight descending line to zero.",
          "v-t shape follows velocity behaviour.",
          "M1",
        ],
        [
          "d-t rises steeply (constant speed) then curves to a shallower gradient approaching horizontal at rest.",
          "d-t gradient tracks speed at each instant.",
          "M1",
        ],
        [
          "Final d-t level is total distance = area under v-t graph.",
          "Area under v-t gives distance.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-mgraphs-21",
      "advanced",
      "A train's v-t graph is a triangle with base 20 s and height 30 m/s. The distance covered is:",
      num(300, "m"),
      "300 m",
      ["Distance = ½ × 20 × 30 = 300 m.", "Triangular area under v-t graph."],
    ),
    q1(
      "kcphys-a-mgraphs-22",
      "standard",
      "Why is a velocity-time graph generally more useful than a distance-time graph for finding acceleration?",
      text([
        "acceleration is the gradient of v-t directly, while on a d-t graph it requires the gradient of the gradient (second derivative)",
        "v-t gradient gives acceleration directly; d-t only shows speed",
      ]),
      "v-t gradient equals acceleration directly",
      [
        "d-t gradient gives speed; acceleration needs a v-t graph or calculus.",
        "Graphs are chosen to match the quantity sought.",
      ],
    ),
  ],
});

const workEnergyPower = makeConcept({
  slug: "work-energy-and-power",
  title: "Work, energy and power",
  summary:
    "Define work and power, calculate them from W = Fd and P = W/t, and relate energy changes to work done.",
  lesson: {
    objectives: [
      "Define work as force times distance moved in the direction of the force",
      "Calculate work done and power using W = Fd and P = W/t",
      "Relate work done on a body to changes in kinetic and potential energy",
      "Identify when no work is done despite a force acting",
    ],
    explanation: [
      "Work is done when a force moves an object through a distance in the direction of the force. Work done = force × distance moved in the direction of the force, W = Fd, measured in joules (J). One joule is the work done when a force of one newton moves an object one metre. No work is done if the force and movement are perpendicular (carrying a bag horizontally), if there is no movement, or if the force does not cause the movement.",
      "Power is the rate of doing work: P = W/t, measured in watts (W), where 1 W = 1 J/s. A machine that does 600 J of work in 60 s delivers 10 W. Power can also be written P = Fv for a force moving at constant speed v.",
      "Energy and work are closely linked: work done on a body increases its energy. Lifting a mass increases gravitational potential energy (PE = mgh); speeding it up increases kinetic energy (KE = ½mv²). The work done equals the change in energy, consistent with conservation of energy — useful output plus wasted heat equals total work input.",
      "In practical problems, always check units: force in newtons, distance in metres, time in seconds gives work in joules and power in watts. Convert km/h to m/s and kW to W before substituting. Machines are judged by how much useful work they deliver per unit time.",
    ],
    keyFacts: [
      {
        title: "Work",
        statement:
          "W = Fd; joules; only when force and movement are in the same direction.",
      },
      {
        title: "Power",
        statement: "P = W/t = Fv; watts (1 W = 1 J/s).",
      },
      {
        title: "Work–energy link",
        statement: "Work done on a body equals its gain in energy.",
      },
      {
        title: "No work cases",
        statement:
          "Force perpendicular to motion, no movement, or force not causing motion.",
      },
    ],
    workedExample: {
      problem:
        "A porter lifts a 20 kg load through a height of 3 m in 15 s. Taking g = 10 N/kg, calculate the work done and the power developed.",
      steps: [
        "Weight = mg = 20 × 10 = 200 N; work = Fd = 200 × 3 = 600 J.",
        "Power = W/t = 600 ÷ 15 = 40 W.",
      ],
      answer: "Work = 600 J; power = 40 W.",
    },
    commonMistakes: [
      "Calculating work when force and displacement are perpendicular",
      "Using mass instead of weight (force) in W = Fd",
      "Confusing power (W) with energy (J) — power is energy per unit time",
      "Forgetting to convert minutes to seconds in P = W/t",
    ],
    realLifeLink:
      "Electricity bills charge per kilowatt-hour (energy), while appliance ratings are in kilowatts (power); climbing stairs at different speeds changes your power output even though the work done stays the same.",
  },
  principles: [
    {
      kind: "formula",
      title: "Work done",
      statement: "W = Fd — force times distance in the direction of the force.",
    },
    {
      kind: "formula",
      title: "Power",
      statement: "P = W/t; also P = Fv for constant speed.",
    },
    {
      kind: "law",
      title: "Work–energy theorem",
      statement: "Work done on a body equals the change in its energy.",
    },
  ],
  questions: [
    q1(
      "kcphys-a-work-01",
      "foundation",
      "Work is done on an object only when:",
      mcq(
        [
          "a force acts on it, whether or not it moves",
          "a force moves it through a distance in the direction of the force",
          "the object has mass",
          "the object is stationary",
        ],
        1,
      ),
      "A force moves it through a distance in the direction of the force",
      [
        "Both force and movement in the force's direction are needed.",
        "W = Fd defines the condition.",
      ],
    ),
    q1(
      "kcphys-a-work-02",
      "foundation",
      "The SI unit of work is the:",
      mcq(["newton", "watt", "joule", "pascal"], 2),
      "Joule",
      ["Work = force × distance; N × m = joule.", "Watt is the unit of power."],
    ),
    q1(
      "kcphys-a-work-03",
      "foundation",
      "The SI unit of power is the:",
      mcq(["joule", "newton", "watt", "metre"], 2),
      "Watt",
      ["Power = work ÷ time; J/s = watt.", "1 W = 1 J/s."],
    ),
    q1(
      "kcphys-a-work-04",
      "foundation",
      "A force of 50 N pushes a box 4 m along the floor. The work done is:",
      num(200, "J"),
      "200 J",
      [
        "W = Fd = 50 × 4 = 200 J.",
        "Force and distance are in the same direction.",
      ],
    ),
    q1(
      "kcphys-a-work-05",
      "foundation",
      "A machine does 300 J of work in 30 s. Its power is:",
      num(10, "W"),
      "10 W",
      ["P = W/t = 300 ÷ 30 = 10 W.", "Power is work per unit time."],
    ),
    q1(
      "kcphys-a-work-06",
      "foundation",
      "A girl carries a 5 kg book horizontally across a room at constant height. The work done against gravity is:",
      num(0, "J"),
      "0 J",
      [
        "Force (weight) is vertical but movement is horizontal — no work done against gravity.",
        "Work needs force and displacement in the same direction.",
      ],
    ),
    q1(
      "kcphys-a-work-07",
      "foundation",
      "Which quantity is NOT needed to calculate work done?",
      mcq(["force", "distance moved", "time taken", "direction of force"], 2),
      "Time taken",
      [
        "W = Fd uses force, distance and direction — not time.",
        "Time enters only when finding power.",
      ],
    ),
    q1(
      "kcphys-a-work-08",
      "standard",
      "A 60 kg student climbs 4 m of stairs in 8 s (g = 10 N/kg). The work done against gravity is:",
      num(2400, "J"),
      "2400 J",
      [
        "Weight = 60 × 10 = 600 N; W = Fd = 600 × 4 = 2400 J.",
        "Use weight as the force lifting the mass.",
      ],
    ),
    q1(
      "kcphys-a-work-09",
      "standard",
      "Using the previous climb (2400 J in 8 s), the student's power is:",
      num(300, "W"),
      "300 W",
      ["P = W/t = 2400 ÷ 8 = 300 W.", "Power = work ÷ time."],
    ),
    q1(
      "kcphys-a-work-10",
      "standard",
      "A crane raises a load of weight 5000 N through 12 m. The work done is:",
      num(60000, "J"),
      "60 000 J",
      [
        "W = Fd = 5000 × 12 = 60 000 J.",
        "Force here is already a weight in newtons.",
      ],
    ),
    q1(
      "kcphys-a-work-11",
      "standard",
      "A motor lifts a 40 kg mass through 5 m in 10 s (g = 10 N/kg). The power developed is:",
      num(200, "W"),
      "200 W",
      [
        "W = mgh = 40 × 10 × 5 = 2000 J; P = 2000 ÷ 10 = 200 W.",
        "Work = weight × height, then divide by time.",
      ],
    ),
    q1(
      "kcphys-a-work-12",
      "standard",
      "A force of 20 N acts on a crate but the crate does not move. The work done is:",
      num(0, "J"),
      "0 J",
      [
        "No displacement means no work: W = F × 0 = 0 J.",
        "Work requires movement.",
      ],
    ),
    q1(
      "kcphys-a-work-13",
      "standard",
      "A car of mass 800 kg accelerates from 10 m/s to 20 m/s. The increase in kinetic energy is:",
      num(120000, "J"),
      "120 000 J",
      [
        "ΔKE = ½mv²(final) − ½mv²(initial) = ½×800×400 − ½×800×100 = 160000 − 40000 = 120000 J.",
        "Compute both KE values and subtract.",
      ],
    ),
    q1(
      "kcphys-a-work-14",
      "standard",
      "Work done in stretching a spring equals the:",
      mcq(
        [
          "kinetic energy gained",
          "elastic potential energy stored",
          "heat produced only",
          "power developed",
        ],
        1,
      ),
      "Elastic potential energy stored",
      [
        "Work done on the spring is stored as elastic PE.",
        "Work–energy link: input work = stored energy.",
      ],
    ),
    bq({
      key: "kcphys-a-work-15",
      difficulty: "standard",
      prompt:
        "A pump lifts 200 kg of water through a height of 8 m in 40 s. (a) Calculate the work done (g = 10 N/kg). (b) Calculate the power of the pump. (c) State the form of energy gained by the water.",
      answer: text(["gravitational potential energy", "PE"]),
      finalAnswer:
        "Work = 16 000 J; power = 400 W; water gains gravitational potential energy",
      steps: [
        [
          "Weight = 200 × 10 = 2000 N; W = 2000 × 8 = 16 000 J.",
          "Work = force (weight) × height.",
          "M1",
        ],
        ["P = W/t = 16 000 ÷ 40 = 400 W.", "Power = work ÷ time.", "M1"],
        [
          "Raised mass stores gravitational potential energy.",
          "Work done becomes stored PE.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-work-16",
      "foundation",
      "An electric motor does 1200 J of work in 60 s. Its power output is:",
      num(20, "W"),
      "20 W",
      ["P = 1200 ÷ 60 = 20 W.", "Divide work by time."],
    ),
    q1(
      "kcphys-a-work-17",
      "advanced",
      "A 50 kg worker pushes a 200 kg crate with a horizontal force of 400 N through 10 m at constant speed (g = 10 N/kg). If friction is negligible, the work done by the worker is:",
      num(4000, "J"),
      "4000 J",
      [
        "W = Fd = 400 × 10 = 4000 J using the applied force.",
        "Weight is irrelevant for horizontal work; use applied force.",
      ],
    ),
    q1(
      "kcphys-a-work-18",
      "advanced",
      "A force of 100 N lifts a box vertically through 2 m, but the box also moves 5 m horizontally due to a push. The total work done by the 100 N force is:",
      num(200, "J"),
      "200 J",
      [
        "Only the vertical 2 m is in the force's direction: W = 100 × 2 = 200 J.",
        "Work counts only displacement parallel to the force.",
      ],
    ),
    q1(
      "kcphys-a-work-19",
      "advanced",
      "Two engines each deliver 5 kW. Working together for 2 minutes, the total energy output is:",
      num(1200000, "J"),
      "1 200 000 J",
      [
        "Combined power = 10 kW = 10 000 W; time = 2 × 60 = 120 s; E = Pt = 10 000 × 120 = 1 200 000 J.",
        "Energy = power × time; convert kW to W and minutes to seconds.",
      ],
    ),
    bq({
      key: "kcphys-a-work-20",
      difficulty: "advanced",
      prompt:
        "A cyclist of mass 70 kg rides up a hill of vertical height 30 m in 5 minutes at steady speed (g = 10 N/kg, ignore friction). (a) Calculate the work done against gravity. (b) Calculate the cyclist's average power. (c) Explain why the actual power output would be higher.",
      answer: text(["friction", "air resistance"]),
      finalAnswer:
        "Work = 21 000 J; power = 70 W; extra power overcomes friction and air resistance",
      steps: [
        [
          "Weight = 700 N; W = mgh = 70 × 10 × 30 = 21 000 J.",
          "Work = weight × vertical height.",
          "M1",
        ],
        [
          "P = 21 000 ÷ (5 × 60) = 21 000 ÷ 300 = 70 W.",
          "Convert minutes to seconds, then P = W/t.",
          "M1",
        ],
        [
          "Real cycling also works against friction and air resistance, requiring more power.",
          "Extra forces need extra work.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-work-21",
      "standard",
      "A 100 W bulb is left on for 10 hours. The electrical energy consumed is:",
      num(3.6, "MJ", 0.01),
      "3.6 MJ",
      [
        "E = Pt = 100 × (10 × 3600) = 100 × 36 000 = 3 600 000 J = 3.6 MJ.",
        "Convert hours to seconds; energy = power × time.",
      ],
    ),
    q1(
      "kcphys-a-work-22",
      "advanced",
      "A simple pulley system lifts a load with less effort force than the load's weight. Compared with lifting directly, the system requires:",
      mcq(
        [
          "more work but less force",
          "the same work but spread over a longer distance",
          "less work and less force",
          "more force and more work",
        ],
        1,
      ),
      "The same work but spread over a longer distance",
      [
        "Machines trade force for distance; work is conserved (minus losses).",
        "Mechanical advantage reduces force, not work.",
      ],
    ),
  ],
});

const simpleMachines = makeConcept({
  slug: "simple-machines-and-mechanical-advantage",
  title: "Simple machines and mechanical advantage",
  summary:
    "Describe levers, pulleys and inclined planes; calculate mechanical advantage, velocity ratio and efficiency.",
  lesson: {
    objectives: [
      "Identify and classify levers, pulleys and inclined planes",
      "Calculate mechanical advantage (MA = load ÷ effort)",
      "Calculate velocity ratio (VR = distance moved by effort ÷ distance moved by load)",
      "Calculate efficiency and explain why machines are never 100% efficient",
    ],
    explanation: [
      "A machine is a device that multiplies force or changes its direction. Simple machines include levers (a rigid bar pivoted at a fulcrum), pulleys (grooved wheels with ropes), inclined planes (ramps), screws, wedges and wheel-and-axle. Levers are classified by where the effort, load and fulcrum sit: class 1 has fulcrum between effort and load (scissors, see-saw), class 2 has load between fulcrum and effort (wheelbarrow, nutcracker), class 3 has effort between fulcrum and load (tweezers, fishing rod).",
      "Mechanical advantage (MA) = load ÷ effort, showing how many times the effort is multiplied. Velocity ratio (VR) = distance moved by effort ÷ distance moved by load, showing the trade-off in distances. For an ideal machine, work in = work out: effort × distance_effort = load × distance_load, so MA = VR.",
      "Efficiency = (useful work output ÷ total work input) × 100% = (MA ÷ VR) × 100%. No machine is 100% efficient because some work is always wasted overcoming friction. A pulley system with MA = 2 might have VR = 2.5 if friction exists, giving efficiency ≈ 80%.",
      "Pulley systems multiply force: a single fixed pulley only changes direction (MA = 1); a single movable pulley halves the effort (MA = 2); block and tackle systems with more rope segments give higher MA. Inclined planes reduce the force needed to raise a load by spreading the work over a longer distance.",
    ],
    keyFacts: [
      {
        title: "Mechanical advantage",
        statement: "MA = load ÷ effort; unitless.",
      },
      {
        title: "Velocity ratio",
        statement: "VR = effort distance ÷ load distance; unitless.",
      },
      {
        title: "Efficiency",
        statement:
          "Efficiency = (useful output ÷ input) × 100% = MA ÷ VR × 100%.",
      },
      {
        title: "Lever classes",
        statement:
          "Class 1: fulcrum middle; class 2: load middle; class 3: effort middle.",
      },
    ],
    workedExample: {
      problem:
        "A lever lifts a 600 N load with an effort of 150 N. The effort moves 4 m while the load rises 0.8 m. Find MA, VR and efficiency.",
      steps: [
        "MA = 600 ÷ 150 = 4; VR = 4 ÷ 0.8 = 5.",
        "Efficiency = (MA ÷ VR) × 100 = (4 ÷ 5) × 100 = 80%.",
      ],
      answer: "MA = 4, VR = 5, efficiency = 80%.",
    },
    commonMistakes: [
      "Inverting MA — it is load ÷ effort, not effort ÷ load",
      "Confusing velocity ratio with mechanical advantage",
      "Assuming machines create energy — they only redistribute force and distance",
      "Forgetting efficiency is always less than 100%",
    ],
    realLifeLink:
      "Jacks lift cars with small effort, cranes use pulley blocks, and ramps let movers wheel heavy furniture upstairs — all trading distance for force.",
  },
  principles: [
    {
      kind: "formula",
      title: "Mechanical advantage",
      statement: "MA = load ÷ effort.",
    },
    {
      kind: "formula",
      title: "Velocity ratio",
      statement: "VR = distance moved by effort ÷ distance moved by load.",
    },
    {
      kind: "formula",
      title: "Efficiency",
      statement:
        "Efficiency = (useful work output ÷ total work input) × 100% = MA ÷ VR × 100%.",
    },
    {
      kind: "law",
      title: "Conservation of work",
      statement:
        "Machines cannot create work; they trade force for distance or change direction.",
    },
  ],
  questions: [
    q1(
      "kcphys-a-mach-01",
      "foundation",
      "Mechanical advantage of a machine is defined as:",
      mcq(
        [
          "effort ÷ load",
          "load ÷ effort",
          "distance moved by effort ÷ load",
          "work output ÷ time",
        ],
        1,
      ),
      "Load ÷ effort",
      [
        "MA measures how much the effort is multiplied.",
        "Higher MA means less effort needed.",
      ],
    ),
    q1(
      "kcphys-a-mach-02",
      "foundation",
      "Velocity ratio of a machine is:",
      mcq(
        [
          "load ÷ effort",
          "effort ÷ load",
          "distance moved by effort ÷ distance moved by load",
          "power ÷ force",
        ],
        2,
      ),
      "Distance moved by effort ÷ distance moved by load",
      [
        "VR compares the distances moved by effort and load.",
        "It is fixed by the machine's geometry.",
      ],
    ),
    q1(
      "kcphys-a-mach-03",
      "foundation",
      "A lever has the fulcrum between the effort and the load. It is a class:",
      mcq(["1 lever", "2 lever", "3 lever", "4 lever"], 0),
      "Class 1 lever",
      [
        "Class 1: fulcrum in the middle (see-saw, scissors).",
        "Remember F-L-E order for class 1.",
      ],
    ),
    q1(
      "kcphys-a-mach-04",
      "foundation",
      "A wheelbarrow is an example of a class:",
      mcq(["1 lever", "2 lever", "3 lever", "pulley"], 1),
      "Class 2 lever",
      [
        "Wheelbarrow: fulcrum at wheel, load in middle, effort at handles.",
        "Load between fulcrum and effort = class 2.",
      ],
    ),
    q1(
      "kcphys-a-mach-05",
      "foundation",
      "A single fixed pulley changes only the:",
      mcq(
        [
          "magnitude of the effort",
          "direction of the force",
          "mass of the load",
          "speed of the rope",
        ],
        1,
      ),
      "Direction of the force",
      [
        "Fixed pulley: MA = 1, only redirects the pull.",
        "Movable pulleys provide MA = 2.",
      ],
    ),
    q1(
      "kcphys-a-mach-06",
      "foundation",
      "Efficiency of a machine is expressed as:",
      mcq(
        [
          "MA × VR × 100%",
          "(useful work output ÷ total work input) × 100%",
          "load ÷ effort × 100%",
          "effort ÷ load × 100%",
        ],
        1,
      ),
      "(Useful work output ÷ total work input) × 100%",
      [
        "Efficiency compares useful output to total input.",
        "It equals MA ÷ VR × 100%.",
      ],
    ),
    q1(
      "kcphys-a-mach-07",
      "foundation",
      "A machine with MA = 4 and VR = 5 has an efficiency of:",
      num(80, "%", 1),
      "80%",
      [
        "Efficiency = (MA ÷ VR) × 100 = (4 ÷ 5) × 100 = 80%.",
        "Efficiency = MA/VR × 100.",
      ],
    ),
    q1(
      "kcphys-a-mach-08",
      "standard",
      "A lever lifts a 300 N load with an effort of 60 N. Its mechanical advantage is:",
      num(5, "", 0.01),
      "5",
      ["MA = load ÷ effort = 300 ÷ 60 = 5.", "MA is unitless."],
    ),
    q1(
      "kcphys-a-mach-09",
      "standard",
      "In the same lever, the effort moves 3 m and the load rises 0.6 m. The velocity ratio is:",
      num(5, "", 0.01),
      "5",
      ["VR = 3 ÷ 0.6 = 5.", "VR = effort distance ÷ load distance."],
    ),
    q1(
      "kcphys-a-mach-10",
      "standard",
      "For the lever in Q9 (MA = 5, VR = 5), the efficiency is:",
      num(100, "%", 1),
      "100%",
      [
        "Efficiency = (5 ÷ 5) × 100 = 100% — ideal case.",
        "MA = VR only for a perfectly efficient machine.",
      ],
    ),
    q1(
      "kcphys-a-mach-11",
      "standard",
      "A pulley system lifts a 400 N load using an effort of 100 N. The MA is:",
      num(4, "", 0.01),
      "4",
      [
        "MA = 400 ÷ 100 = 4.",
        "Count supporting rope segments or use load/effort.",
      ],
    ),
    q1(
      "kcphys-a-mach-12",
      "standard",
      "A block and tackle has 4 rope segments supporting the load. Its ideal velocity ratio is:",
      num(4, "", 0.01),
      "4",
      [
        "VR equals the number of supporting segments = 4.",
        "Each segment shares the load.",
      ],
    ),
    bq({
      key: "kcphys-a-mach-13",
      difficulty: "standard",
      prompt:
        "A worker uses a pulley system to raise a 500 N crate. He pulls with an effort of 125 N through 8 m while the crate rises 2 m. (a) Calculate MA. (b) Calculate VR. (c) Calculate efficiency.",
      answer: num(80, "%", 1),
      finalAnswer: "MA = 4; VR = 4; efficiency = 100% (idealized)",
      steps: [
        ["MA = 500 ÷ 125 = 4.", "MA = load ÷ effort.", "M1"],
        ["VR = 8 ÷ 2 = 4.", "VR = effort distance ÷ load distance.", "M1"],
        [
          "Efficiency = (4 ÷ 4) × 100 = 100%.",
          "Efficiency = MA ÷ VR × 100.",
          "A1",
        ],
      ],
      notes: ["In practice efficiency < 100%; this data is idealized."],
    }),
    q1(
      "kcphys-a-mach-14",
      "standard",
      "An inclined plane 5 m long lifts a load to a height of 1 m. Its velocity ratio is:",
      num(5, "", 0.01),
      "5",
      [
        "VR = length of plane ÷ height = 5 ÷ 1 = 5.",
        "VR for a ramp is slope length over vertical rise.",
      ],
    ),
    q1(
      "kcphys-a-mach-15",
      "foundation",
      "Which simple machine is used to hold papers together by wedging them?",
      mcq(["lever", "pulley", "wedge", "screw"], 2),
      "Wedge",
      [
        "A wedge is a moving inclined plane; it splits or holds by wedging.",
        "Paper clips and axe heads are wedges.",
      ],
    ),
    q1(
      "kcphys-a-mach-16",
      "standard",
      "A screw is essentially:",
      mcq(
        [
          "a movable pulley",
          "an inclined plane wrapped around a cylinder",
          "a class 3 lever",
          "a wedge alone",
        ],
        1,
      ),
      "An inclined plane wrapped around a cylinder",
      [
        "The thread is an inclined plane; rotating converts rotation to linear motion.",
        "Jars, bolts and drills use screws.",
      ],
    ),
    q1(
      "kcphys-a-mach-17",
      "advanced",
      "A machine has MA = 6 and VR = 8. Its efficiency is:",
      num(75, "%", 1),
      "75%",
      ["Efficiency = (6 ÷ 8) × 100 = 75%.", "Efficiency = MA ÷ VR × 100."],
    ),
    q1(
      "kcphys-a-mach-18",
      "advanced",
      "No machine can be 100% efficient because:",
      text([
        "some work is always lost overcoming friction and producing heat and sound",
        "friction wastes part of the work input as heat",
      ]),
      "Some work input is always wasted overcoming friction",
      [
        "Friction converts useful work into heat and sound.",
        "This is why efficiency < 100%.",
      ],
    ),
    q1(
      "kcphys-a-mach-19",
      "advanced",
      "A pulley system has VR = 5 and is 80% efficient. Its mechanical advantage is:",
      num(4, "", 0.01),
      "4",
      [
        "MA = efficiency × VR = 0.80 × 5 = 4.",
        "Rearrange efficiency = MA ÷ VR × 100.",
      ],
    ),
    bq({
      key: "kcphys-a-mach-20",
      difficulty: "advanced",
      prompt:
        "A car jack lifts one side of a 1200 N car through 0.3 m. The effort applied is 50 N and moves 9 m. (a) Calculate the work done by the effort. (b) Calculate the work done on the car (useful work). (c) Calculate the efficiency of the jack.",
      answer: num(40, "%", 1),
      finalAnswer: "Work input = 450 J; useful work = 360 J; efficiency = 80%",
      steps: [
        [
          "Work input = effort × distance = 50 × 9 = 450 J.",
          "W = Fd for the effort.",
          "M1",
        ],
        [
          "Useful work = load × height = 1200 × 0.3 = 360 J.",
          "Useful work = weight × lift height.",
          "M1",
        ],
        [
          "Efficiency = (360 ÷ 450) × 100 = 80%.",
          "Efficiency = useful output ÷ input × 100.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-mach-21",
      "advanced",
      "Tweezers are class 3 levers. This means:",
      mcq(
        [
          "the fulcrum is between effort and load",
          "the effort is applied between the fulcrum and the load",
          "the load is between fulcrum and effort",
          "there is no fulcrum",
        ],
        1,
      ),
      "The effort is applied between the fulcrum and the load",
      [
        "Class 3: effort in the middle (tweezers, fishing rod, tongs).",
        "Class 3 levers trade distance for precision.",
      ],
    ),
    q1(
      "kcphys-a-mach-22",
      "standard",
      "An ideal machine has MA = VR. If a real machine has the same MA but higher VR due to friction, its efficiency is:",
      mcq(["100%", "greater than 100%", "less than 100%", "zero"], 2),
      "Less than 100%",
      [
        "Higher VR means more effort distance needed — work wasted to friction.",
        "Efficiency = MA ÷ VR × 100 < 100%.",
      ],
    ),
  ],
});

const heatTemperature = makeConcept({
  slug: "heat-temperature-and-thermometers",
  title: "Heat, temperature and thermometers",
  summary:
    "Distinguish heat and temperature, describe temperature scales and thermometers, and explain thermal expansion.",
  lesson: {
    objectives: [
      "Distinguish heat (energy) from temperature (degree of hotness)",
      "Describe the Celsius and Kelvin scales and convert between them",
      "Describe liquid-in-glass and clinical thermometers",
      "Explain thermal expansion of solids, liquids and gases",
    ],
    explanation: [
      "Heat is a form of energy measured in joules that flows from a hotter body to a colder one; temperature is a measure of how hot or cold a body is, measured in degrees. A kettle at 100 °C contains far more heat energy than a cup of water at the same temperature — temperature is intensive, heat depends on mass and substance.",
      "The Celsius scale sets 0 °C at the freezing point and 100 °C at the boiling point of water at standard pressure. The Kelvin scale is the SI unit of temperature: 0 K is absolute zero (−273 °C), and the size of one kelvin equals one Celsius degree. Conversion: K = °C + 273; °C = K − 273. Absolute zero is the lowest possible temperature where molecular motion is minimum.",
      "A liquid-in-glass thermometer uses mercury or alcohol, which expand uniformly with temperature; the narrow bore (capillary) amplifies small expansions so the level moves a visible distance. A clinical thermometer has a narrow kink in the capillary that holds the reading until shaken down, and is calibrated 35–42 °C for human body temperature. Thermometers must be placed in thermal contact and allowed to reach steady temperature.",
      "Most substances expand when heated and contract when cooled: solids expand in all directions (gaps are left in railway tracks and bridges), liquids expand more than solids, and gases expand the most. A thermometer works because the liquid inside expands more than the glass, rising in the capillary.",
    ],
    keyFacts: [
      {
        title: "Heat vs temperature",
        statement:
          "Heat is energy in joules; temperature is degree of hotness in °C or K.",
      },
      {
        title: "Kelvin scale",
        statement: "K = °C + 273; 0 K = absolute zero.",
      },
      {
        title: "Thermometer",
        statement: "Liquid expands more than glass, rising in the capillary.",
      },
      {
        title: "Thermal expansion",
        statement: "Solids expand least, liquids more, gases most when heated.",
      },
    ],
    workedExample: {
      problem:
        "Convert 37 °C (body temperature) to kelvin, and convert 300 K to Celsius.",
      steps: ["K = 37 + 273 = 310 K.", "°C = 300 − 273 = 27 °C."],
      answer: "37 °C = 310 K; 300 K = 27 °C.",
    },
    commonMistakes: [
      "Confusing heat (energy) with temperature (measurement)",
      "Adding 273 instead of subtracting when converting K to °C",
      "Thinking solids do not expand — they do, just less noticeably",
      "Reading a clinical thermometer without shaking it down first",
    ],
    realLifeLink:
      "Thermometers check fevers, thermostats control fridges and heaters, and expansion gaps in roads and bridges prevent cracking in Kenya's hot climate.",
  },
  principles: [
    {
      kind: "definition",
      title: "Temperature",
      statement:
        "A measure of the degree of hotness of a body, in degrees Celsius or kelvin.",
    },
    {
      kind: "formula",
      title: "Temperature conversion",
      statement: "K = °C + 273; °C = K − 273.",
    },
    {
      kind: "law",
      title: "Thermal expansion",
      statement:
        "Substances expand when heated; gases expand more than liquids, liquids more than solids.",
    },
  ],
  questions: [
    q1(
      "kcphys-a-heat-01",
      "foundation",
      "Heat is best defined as:",
      mcq(
        [
          "the degree of hotness of a body",
          "a form of energy that flows from hot to cold bodies",
          "the temperature of a substance",
          "the expansion of a material",
        ],
        1,
      ),
      "A form of energy that flows from hot to cold bodies",
      [
        "Heat is energy measured in joules; temperature measures hotness.",
        "Heat flows hot → cold.",
      ],
    ),
    q1(
      "kcphys-a-heat-02",
      "foundation",
      "The SI unit of temperature is the:",
      mcq(["degree Celsius", "kelvin", "joule", "celsius degree"], 1),
      "Kelvin",
      [
        "Kelvin is the SI temperature unit; Celsius is common but not SI.",
        "0 K = absolute zero.",
      ],
    ),
    q1(
      "kcphys-a-heat-03",
      "foundation",
      "On the Celsius scale, water boils at standard pressure at:",
      num(100, "°C"),
      "100 °C",
      [
        "Celsius fixes 0 °C freezing and 100 °C boiling of water.",
        "This is the definition of the scale.",
      ],
    ),
    q1(
      "kcphys-a-heat-04",
      "foundation",
      "Absolute zero on the Celsius scale is:",
      num(-273, "°C", 1),
      "−273 °C",
      [
        "0 K = −273 °C, the lowest possible temperature.",
        "Kelvin starts at absolute zero.",
      ],
    ),
    q1(
      "kcphys-a-heat-05",
      "foundation",
      "37 °C converted to kelvin is:",
      num(310, "K"),
      "310 K",
      ["K = 37 + 273 = 310 K.", "Add 273 to convert °C to K."],
    ),
    q1(
      "kcphys-a-heat-06",
      "foundation",
      "A liquid-in-glass thermometer works because:",
      mcq(
        [
          "glass expands more than the liquid",
          "the liquid expands more than the glass",
          "the liquid boils at body temperature",
          "mercury is magnetic",
        ],
        1,
      ),
      "The liquid expands more than the glass",
      [
        "The liquid's greater expansion pushes it up the capillary.",
        "The narrow bore amplifies the movement.",
      ],
    ),
    q1(
      "kcphys-a-heat-07",
      "foundation",
      "A clinical thermometer has a kink in its capillary to:",
      mcq(
        [
          "make it more accurate",
          "hold the reading until it is shaken",
          "measure higher temperatures",
          "prevent the mercury expanding",
        ],
        1,
      ),
      "Hold the reading until it is shaken",
      [
        "The kink traps the mercury column so the reading stays put.",
        "It is shaken to reset below 35 °C.",
      ],
    ),
    q1(
      "kcphys-a-heat-08",
      "standard",
      "300 K converted to degrees Celsius is:",
      num(27, "°C"),
      "27 °C",
      ["°C = 300 − 273 = 27 °C.", "Subtract 273 when going K → °C."],
    ),
    q1(
      "kcphys-a-heat-09",
      "standard",
      "Which expands the MOST when heated?",
      mcq(
        [
          "a steel rod",
          "water in a flask",
          "air in a balloon",
          "a wooden block",
        ],
        2,
      ),
      "Air in a balloon",
      [
        "Gases expand most, then liquids, then solids.",
        "Order: gas > liquid > solid.",
      ],
    ),
    q1(
      "kcphys-a-heat-10",
      "standard",
      "Gaps are left between railway tracks mainly to allow for:",
      mcq(
        [
          "thermal contraction in cold weather",
          "thermal expansion in hot weather",
          "vibration damping",
          "water drainage",
        ],
        1,
      ),
      "Thermal expansion in hot weather",
      [
        "Tracks expand when heated; gaps prevent buckling.",
        "Expansion is why the gaps exist.",
      ],
    ),
    q1(
      "kcphys-a-heat-11",
      "standard",
      "A kettle containing 2 litres of water at 100 °C and a cup containing 200 ml at 100 °C have the same:",
      mcq(
        [
          "heat content",
          "temperature",
          "thermal energy",
          "both heat and temperature",
        ],
        1,
      ),
      "Temperature",
      [
        "Temperature is intensive — same °C; heat energy differs with mass.",
        "Heat depends on amount of substance.",
      ],
    ),
    q1(
      "kcphys-a-heat-12",
      "standard",
      "The normal human body temperature is about:",
      num(37, "°C"),
      "37 °C",
      [
        "Body temperature ≈ 37 °C = 310 K.",
        "This is why clinical thermometers span 35–42 °C.",
      ],
    ),
    bq({
      key: "kcphys-a-heat-13",
      difficulty: "standard",
      prompt:
        "Explain why a clinical thermometer must be shaken before use, and why it can be removed from a patient's mouth while still giving a correct reading.",
      answer: text([
        "the kink in the capillary holds the mercury so the reading stays; shaking resets it below 35 °C",
        "the constriction prevents the mercury returning until shaken",
      ]),
      finalAnswer:
        "The kink holds the reading; shaking resets the mercury column",
      steps: [
        [
          "The narrow kink traps the mercury thread above it.",
          "Describe the constriction.",
          "M1",
        ],
        [
          "Mercury cannot return past the kink, so the reading persists; shaking forces it back down.",
          "Explain reset mechanism.",
          "M1",
        ],
        [
          "Before use it must read below body temperature, so it is shaken down.",
          "State why shaking is needed first.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-heat-14",
      "standard",
      "When a bimetallic strip is heated, it bends because:",
      mcq(
        [
          "both metals expand equally",
          "the two metals expand by different amounts",
          "the strip melts slightly",
          "heat makes metals magnetic",
        ],
        1,
      ),
      "The two metals expand by different amounts",
      [
        "Different expansion coefficients force the strip to curve.",
        "Used in thermostats.",
      ],
    ),
    q1(
      "kcphys-a-heat-15",
      "foundation",
      "A mercury thermometer reads 25 °C. The equivalent Kelvin temperature is:",
      num(298, "K"),
      "298 K",
      ["K = 25 + 273 = 298 K.", "Add 273."],
    ),
    q1(
      "kcphys-a-heat-16",
      "standard",
      "Why is the Kelvin scale preferred in scientific work?",
      text([
        "it is the SI unit and starts at absolute zero with no negative temperatures",
        "it is an absolute scale based on molecular motion",
      ]),
      "It is the SI absolute scale starting at absolute zero",
      [
        "Kelvin is SI and absolute; Celsius is relative to water's freezing point.",
        "No negative kelvin values exist.",
      ],
    ),
    q1(
      "kcphys-a-heat-17",
      "advanced",
      "A metal rod expands by 2 mm when heated from 20 °C to 70 °C. The expansion per degree rise is:",
      num(0.04, "mm/°C"),
      "0.04 mm/°C",
      [
        "Expansion per °C = 2 ÷ (70 − 20) = 2 ÷ 50 = 0.04 mm/°C.",
        "Divide total expansion by temperature rise.",
      ],
    ),
    q1(
      "kcphys-a-heat-18",
      "advanced",
      "A mercury-in-glass thermometer is placed in hot water. The mercury rises because:",
      mcq(
        [
          "mercury is less dense when hot so it floats",
          "mercury expands more than the glass bulb and capillary",
          "the glass contracts when heated",
          "water pushes the mercury up by pressure",
        ],
        1,
      ),
      "Mercury expands more than the glass bulb and capillary",
      [
        "Differential expansion drives the liquid up the bore.",
        "This is the operating principle.",
      ],
    ),
    q1(
      "kcphys-a-heat-19",
      "advanced",
      "Two bodies are at the same temperature of 80 °C. Which statement is correct?",
      mcq(
        [
          "they contain the same amount of heat",
          "they have the same degree of hotness but possibly different heat energies",
          "heat flows from the larger to the smaller",
          "neither can lose heat",
        ],
        1,
      ),
      "Same degree of hotness but possibly different heat energies",
      [
        "Temperature equal means no net heat flow between them; heat content depends on mass.",
      ],
    ),
    bq({
      key: "kcphys-a-heat-20",
      difficulty: "advanced",
      prompt:
        "The temperature inside a furnace is 1273 K. (a) Convert this to degrees Celsius. (b) State the temperature of absolute zero in both scales. (c) Explain why a clinical thermometer cannot be used to measure furnace temperature.",
      answer: text(["1000 °C"]),
      finalAnswer:
        "1000 °C; absolute zero = 0 K = −273 °C; clinical thermometer range is only ~35–42 °C",
      steps: [
        [
          "°C = 1273 − 273 = 1000 °C.",
          "Convert K to °C by subtracting 273.",
          "M1",
        ],
        ["Absolute zero = 0 K = −273 °C.", "State both scale values.", "M1"],
        [
          "Clinical thermometers are calibrated only 35–42 °C; the mercury would expand beyond the scale.",
          "Range mismatch prevents use.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcphys-a-heat-21",
      "advanced",
      "A copper rod and an aluminium rod of equal length are heated equally. The aluminium rod becomes longer because:",
      mcq(
        [
          "aluminium is denser",
          "aluminium expands more per degree than copper",
          "copper melts at lower temperature",
          "aluminium conducts heat faster",
        ],
        1,
      ),
      "Aluminium expands more per degree than copper",
      [
        "Different materials have different expansion coefficients.",
        "Greater expansion → longer rod.",
      ],
    ),
    q1(
      "kcphys-a-heat-22",
      "standard",
      "When a solid is heated, the increase in length is called linear expansion. For most solids, volume expansion is approximately:",
      mcq(
        [
          "equal to linear expansion",
          "three times linear expansion",
          "half linear expansion",
          "unrelated to linear expansion",
        ],
        1,
      ),
      "Three times linear expansion",
      [
        "Volume expands in all three dimensions, so ≈ 3 × linear coefficient.",
        "This explains why gaps matter in all directions.",
      ],
    ),
  ],
});

export const kcsePhysF1ExpandA: StrandSeed[] = [
  {
    slug: "measurement-experimentation",
    title: "Measurement and Experimentation",
    subStrands: [
      {
        slug: "measurement-errors-accuracy",
        title: "Measurement errors and accuracy",
        description:
          "Accuracy, precision, errors, instruments and reliable measurement.",
        concepts: [measurementErrors, motionGraphs],
      },
      {
        slug: "scalars-vectors",
        title: "Scalars and vectors",
        description: "Scalar vs vector quantities and vector addition.",
        concepts: [scalarsVectors],
      },
    ],
  },
  {
    slug: "machines-and-energy",
    title: "Machines and Energy",
    subStrands: [
      {
        slug: "work-power-machines",
        title: "Work, power and machines",
        description:
          "Work, energy, power, mechanical advantage and efficiency.",
        concepts: [workEnergyPower, simpleMachines],
      },
    ],
  },
  {
    slug: "thermal-physics",
    title: "Thermal Physics",
    subStrands: [
      {
        slug: "heat-temperature",
        title: "Heat and temperature",
        description: "Temperature scales, thermometers and thermal expansion.",
        concepts: [heatTemperature],
      },
    ],
  },
];
