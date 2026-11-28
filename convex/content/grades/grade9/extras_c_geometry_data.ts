import { makeConcept } from "./_shared.ts";
import { qd, s } from "./extras_b_measurements.ts";

export const enlargementCentre = makeConcept({
  slug: "centre-of-enlargement-and-negative-scale-factors",
  title: "Centre of enlargement and negative scale factors",
  summary:
    "Locate a centre of enlargement and find images under positive, fractional and negative scale factors.",
  lesson: {
    objectives: [
      "Find the image of a point under an enlargement about a centre",
      "Interpret fractional and negative scale factors",
      "Locate the centre of enlargement from an object and its image",
    ],
    explanation: [
      "An enlargement with centre $C$ and scale factor $k$ maps a point $P$ to $P'$ so that $\\overrightarrow{CP'}=k\\,\\overrightarrow{CP}$. In coordinates, $P'=C+k(P-C)$.",
      "If $0<k<1$ the image is smaller and on the same side of the centre. If $k$ is negative, the image is on the opposite side of the centre and is turned upside down; its size is still multiplied by $|k|$.",
      "To locate the centre, join each object point to its image point with a straight line and extend the lines. They all meet at the centre. Corresponding lengths then give $k$.",
    ],
    keyFacts: [
      { title: "Image", statement: "$P'=C+k(P-C)$" },
      {
        title: "Negative $k$",
        statement: "Image is on the opposite side of the centre, inverted.",
      },
      {
        title: "Centre",
        statement: "Where the lines joining object and image points meet.",
      },
    ],
    workedExample: {
      problem:
        "Find the image of $P(4,2)$ under an enlargement with centre $(0,0)$ and scale factor $-2$.",
      steps: ["$P'=-2\\times(4,2)$.", "$P'=(-8,-4)$."],
      answer: "$(-8,-4)$",
    },
    commonMistakes: [
      "Multiplying the coordinates without subtracting the centre first",
      "Ignoring the sign of a negative scale factor",
      "Joining object points to non-corresponding image points",
    ],
    realLifeLink:
      "A pinhole camera makes an inverted image, which is an enlargement with a negative scale factor.",
  },
  principles: [
    {
      kind: "definition",
      title: "Enlargement",
      statement:
        "$\\overrightarrow{CP'}=k\\,\\overrightarrow{CP}$ for centre $C$ and scale factor $k$.",
    },
    {
      kind: "property",
      title: "Negative scale factor",
      statement:
        "If $k<0$ the image lies on the opposite side of the centre and is inverted.",
    },
    {
      kind: "principle",
      title: "Locating the centre",
      statement:
        "Lines through corresponding object and image points meet at the centre.",
    },
  ],
  questions: [
    qd(
      "g9xc-enl-1",
      "foundation",
      "A shape is enlarged with scale factor $-1$ about a centre $C$. Which describes the image?",
      {
        type: "mcq",
        options: [
          "Same size, same side of $C$",
          "Twice as big, opposite side of $C$",
          "Same size, opposite side of $C$ and inverted",
          "Half the size, same side of $C$",
        ],
        correctIndex: 2,
      },
      "Same size, on the opposite side of $C$ and inverted",
      [
        s(
          "$|k|=1$, so the size is unchanged",
          "The magnitude of $k$ gives the size.",
          "B1",
        ),
        s(
          "$k<0$, so the image is through the centre and inverted",
          "Sign of $k$.",
          "B1",
        ),
      ],
    ),
    qd(
      "g9xc-enl-2",
      "standard",
      "Find the image of the point $(4,2)$ under an enlargement with centre $(0,0)$ and scale factor $-2$.",
      {
        type: "text",
        accepted: ["(-8,-4)", "(-8, -4)", "-8,-4", "x=-8, y=-4", "x=-8,y=-4"],
      },
      "$(-8,-4)$",
      [
        s("$P'=-2\\times(4,2)$", "Centre at the origin.", "M1"),
        s("$=(-8,-4)$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-enl-3",
      "standard",
      "The point $A(6,8)$ is enlarged about the centre $(2,2)$ with scale factor $\\frac12$. Find the $y$-coordinate of the image.",
      { type: "numeric", value: 5 },
      "$y=5$ (the image is $(4,5)$)",
      [
        s("$A-C=(4,6)$", "Vector from the centre.", "M1"),
        s("$\\frac12(4,6)=(2,3)$", "Multiply by $k$.", "M1"),
        s("$(2,2)+(2,3)=(4,5)$, so $y=5$", "Add back the centre.", "A1"),
      ],
    ),
    qd(
      "g9xc-enl-4",
      "advanced",
      "Under an enlargement, $A(2,1)$ maps to $A'(-2,-5)$ and $B(4,1)$ maps to $B'(-6,-5)$. Find the scale factor.",
      { type: "numeric", value: -2 },
      "$k=-2$ (centre $(\\frac23,-1)$)",
      [
        s(
          "$\\overrightarrow{AB}=(2,0)$, $\\overrightarrow{A'B'}=(-4,0)$",
          "Corresponding vectors.",
          "M1",
        ),
        s(
          "$\\overrightarrow{A'B'}=-2\\,\\overrightarrow{AB}$, so $k=-2$",
          "The image vector is a multiple of the object vector.",
          "A1",
        ),
        s(
          "Check: $C=\\frac{A'-kA}{1-k}=\\frac{(-2,-5)+2(2,1)}{3}=(\\frac23,-1)$",
          "The image lies through the centre on the opposite side.",
          "B1",
        ),
      ],
      ["The sign shows the image is on the opposite side of the centre."],
    ),
  ],
});

export const groupedTables = makeConcept({
  slug: "class-width-and-frequency-distribution-tables",
  title: "Class width and frequency distribution tables",
  summary:
    "Choose a suitable class width and group raw data into a frequency distribution table.",
  lesson: {
    objectives: [
      "Find the range of a set of data",
      "Choose a suitable class width and number of classes",
      "Tally raw data into a grouped frequency table",
    ],
    explanation: [
      "When there is a lot of data, list it in groups (classes) rather than one value at a time. First find the range: largest value $-$ smallest value.",
      "Choose the number of classes, usually between 5 and 10. Then class width $\\approx\\frac{\\text{range}}{\\text{number of classes}}$, rounded up to a convenient number. Classes must not overlap and must cover all the data.",
      "Tally each value into its class, then count the tallies to get the frequencies. The frequencies must add up to the total number of values.",
    ],
    keyFacts: [
      { title: "Range", statement: "Largest $-$ smallest." },
      {
        title: "Width",
        statement:
          "$\\approx\\frac{\\text{range}}{\\text{number of classes}}$, rounded up.",
      },
      { title: "Check", statement: "Frequencies add to the number of values." },
    ],
    workedExample: {
      problem: "Marks range from 23 to 87. Choose a width for 7 classes.",
      steps: ["Range $=87-23=64$.", "$64\\div7=9.1$, so round up to 10."],
      answer: "Class width 10",
    },
    commonMistakes: [
      "Overlapping classes such as 10–20 and 20–30",
      "Rounding the width down so the data does not fit",
      "Missing values while tallying",
    ],
    realLifeLink:
      "Schools group exam marks and hospitals group patient ages to spot patterns quickly.",
  },
  principles: [
    {
      kind: "definition",
      title: "Range",
      statement: "Range $=$ largest value $-$ smallest value.",
    },
    {
      kind: "principle",
      title: "Class width",
      statement:
        "Width $\\approx\\frac{\\text{range}}{\\text{number of classes}}$, rounded up to a convenient number.",
    },
    {
      kind: "convention",
      title: "Non-overlapping classes",
      statement: "Each value must belong to exactly one class.",
    },
  ],
  questions: [
    qd(
      "g9xc-freq-1",
      "foundation",
      "Which set of classes is correct for whole-number marks?",
      {
        type: "mcq",
        options: [
          "10–20, 20–30, 30–40",
          "10–19, 20–29, 30–39",
          "10–15, 14–20, 21–30",
          "10–19, 21–29, 30–39",
        ],
        correctIndex: 1,
      },
      "10–19, 20–29, 30–39",
      [
        s(
          "Classes must not overlap",
          "20 would fit in two classes in the first option.",
          "B1",
        ),
        s(
          "Classes must not leave gaps",
          "20 is missing in the last option.",
          "B1",
        ),
      ],
    ),
    qd(
      "g9xc-freq-2",
      "standard",
      "The masses of learners range from 32 kg to 71 kg. Find the range.",
      { type: "numeric", value: 39, unit: "kg" },
      "39 kg",
      [
        s("$71-32$", "Largest minus smallest.", "M1"),
        s("$=39$ kg", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-freq-3",
      "standard",
      "The data ranges from 23 to 87 and is to be grouped into 7 classes. Find a suitable whole-number class width.",
      { type: "numeric", value: 10 },
      "10",
      [
        s("Range $=87-23=64$", "Find the range.", "B1"),
        s("$64\\div7=9.14$", "Range divided by the number of classes.", "M1"),
        s("Round up to 10", "Rounding up ensures all the data fits.", "A1"),
      ],
    ),
    qd(
      "g9xc-freq-4",
      "advanced",
      "These are the marks of 12 learners: 45, 52, 38, 61, 57, 49, 66, 41, 55, 59, 47, 63. Using classes 35–44, 45–54, 55–64 and 65–74, find the frequency of the class 55–64.",
      { type: "numeric", value: 5 },
      "5",
      [
        s(
          "Values in 55–64: 61, 57, 55, 59, 63",
          "Tally each value into its class.",
          "M1",
        ),
        s("Frequency $=5$", "Count the tallies.", "A1"),
        s("Check: $2+4+5+1=12$", "The frequencies add to the total.", "B1"),
      ],
    ),
  ],
});

export const mutuallyExclusive = makeConcept({
  slug: "mutually-exclusive-events-addition",
  title: "Mutually exclusive events",
  summary:
    "Identify events that cannot happen together and add their probabilities.",
  lesson: {
    objectives: [
      "Identify mutually exclusive events",
      "Use $P(A\\text{ or }B)=P(A)+P(B)$",
      "Use the fact that probabilities of all outcomes add to 1",
    ],
    explanation: [
      "Two events are mutually exclusive if they cannot happen at the same time. For one roll of a die, 'getting a 2' and 'getting a 5' are mutually exclusive, but 'even' and 'greater than 3' are not, because 4 and 6 belong to both.",
      "For mutually exclusive events, $P(A\\text{ or }B)=P(A)+P(B)$. Say 'or' means add, but only when the events do not overlap.",
      "When the events cover every possible outcome, their probabilities add to 1. This lets us find a missing probability.",
    ],
    keyFacts: [
      { title: "Or rule", statement: "$P(A\\text{ or }B)=P(A)+P(B)$" },
      { title: "Condition", statement: "A and B cannot happen together." },
      { title: "Total", statement: "All outcomes add to 1." },
    ],
    workedExample: {
      problem: "A fair die is rolled. Find P(2 or 5).",
      steps: [
        "$P(2)=\\frac16$ and $P(5)=\\frac16$.",
        "$\\frac16+\\frac16=\\frac13$.",
      ],
      answer: "$\\frac13$",
    },
    commonMistakes: [
      "Adding probabilities of events that overlap",
      "Multiplying when the question says 'or'",
      "Forgetting that the total is 1",
    ],
    realLifeLink:
      "In a raffle, the chance of winning first or second prize with one ticket is found by adding.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mutually exclusive",
      statement: "Events that cannot occur at the same time.",
    },
    {
      kind: "law",
      title: "Addition law",
      statement:
        "For mutually exclusive events, $P(A\\text{ or }B)=P(A)+P(B)$.",
    },
    {
      kind: "property",
      title: "Total probability",
      statement: "The probabilities of all possible outcomes add to 1.",
    },
  ],
  questions: [
    qd(
      "g9xc-mex-1",
      "foundation",
      "A fair die is rolled once. Which pair of events is mutually exclusive?",
      {
        type: "mcq",
        options: [
          "Even and greater than 3",
          "Odd and prime",
          "Getting 2 and getting 5",
          "Less than 4 and even",
        ],
        correctIndex: 2,
      },
      "Getting 2 and getting 5",
      [
        s(
          "A single roll cannot show both 2 and 5",
          "They share no outcomes.",
          "B1",
        ),
        s(
          "The others share outcomes (e.g. 4, 3, 2)",
          "Overlapping events are not mutually exclusive.",
          "B1",
        ),
      ],
    ),
    qd(
      "g9xc-mex-2",
      "standard",
      "A fair die is rolled. Find the probability of getting a 2 or a 5.",
      { type: "numeric", value: 0.3333, tolerance: 0.001 },
      "$\\frac13$",
      [
        s("$\\frac16+\\frac16$", "Mutually exclusive, so add.", "M1"),
        s("$=\\frac13$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-mex-3",
      "standard",
      "A bag has red, blue and green balls only. $P(\\text{red})=0.35$ and $P(\\text{blue})=0.4$. Find $P(\\text{green})$.",
      { type: "numeric", value: 0.25, tolerance: 0.001 },
      "0.25",
      [
        s(
          "$P(\\text{red})+P(\\text{blue})+P(\\text{green})=1$",
          "All outcomes add to 1.",
          "M1",
        ),
        s("$1-0.35-0.4=0.25$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-mex-4",
      "advanced",
      "A card is drawn from cards numbered 1 to 20. Find the probability that it is a multiple of 7 or a multiple of 9.",
      { type: "numeric", value: 0.2, tolerance: 0.001 },
      "$\\frac{4}{20}=\\frac15$",
      [
        s(
          "Multiples of 7: 7, 14, so $P=\\frac2{20}$",
          "Count favourable outcomes.",
          "B1",
        ),
        s(
          "Multiples of 9: 9, 18, so $P=\\frac2{20}$",
          "Count favourable outcomes.",
          "B1",
        ),
        s(
          "No number is a multiple of both, so the events are mutually exclusive",
          "Check for overlap before adding.",
          "M1",
        ),
        s("$\\frac2{20}+\\frac2{20}=\\frac15$", "Addition law.", "A1"),
      ],
    ),
  ],
});

export const experimentsRange = makeConcept({
  slug: "probability-experiments-and-range",
  title: "Probability experiments and the range of probability",
  summary:
    "Carry out experiments with equally likely outcomes, find experimental probability and place probabilities on the scale from 0 to 1.",
  lesson: {
    objectives: [
      "Recognise equally likely outcomes",
      "Find experimental probability from results",
      "State that $0\\le P\\le1$ and describe impossible and certain events",
    ],
    explanation: [
      "Every probability lies between 0 and 1: $0\\le P(E)\\le1$. An impossible event has probability 0 and a certain event has probability 1. A fair coin's head has probability $\\frac12$, half-way along the scale.",
      "When all outcomes are equally likely, $P(E)=\\frac{\\text{number of favourable outcomes}}{\\text{total number of outcomes}}$.",
      "In an experiment, the experimental probability (relative frequency) is $\\frac{\\text{number of times the event occurs}}{\\text{number of trials}}$. The more trials we do, the closer it usually gets to the theoretical value. Expected frequency $=P\\times$ number of trials.",
    ],
    keyFacts: [
      { title: "Range", statement: "$0\\le P\\le1$" },
      {
        title: "Experimental",
        statement: "$\\frac{\\text{successes}}{\\text{trials}}$",
      },
      { title: "Expected", statement: "$P\\times n$" },
    ],
    workedExample: {
      problem:
        "A drawing pin lands point up 36 times in 60 throws. Find the experimental probability.",
      steps: ["$\\frac{36}{60}$.", "$=0.6$."],
      answer: "0.6",
    },
    commonMistakes: [
      "Giving a probability greater than 1",
      "Using the number of outcomes instead of the number of trials",
      "Expecting experimental results to match theory exactly",
    ],
    realLifeLink:
      "Seed companies estimate germination rates by planting samples and counting how many sprout.",
  },
  principles: [
    {
      kind: "property",
      title: "Range of probability",
      statement: "$0\\le P(E)\\le1$; 0 is impossible and 1 is certain.",
    },
    {
      kind: "formula",
      title: "Equally likely outcomes",
      statement: "$P(E)=\\frac{n(E)}{n(S)}$.",
    },
    {
      kind: "formula",
      title: "Experimental probability",
      statement:
        "Relative frequency $=\\frac{\\text{number of successes}}{\\text{number of trials}}$.",
    },
  ],
  questions: [
    qd(
      "g9xc-exp-1",
      "foundation",
      "Which of these cannot be a probability?",
      {
        type: "mcq",
        options: ["0", "0.75", "$\\frac{5}{4}$", "1"],
        correctIndex: 2,
      },
      "$\\frac{5}{4}$",
      [
        s("$0\\le P\\le1$", "The range of probability.", "B1"),
        s("$\\frac54=1.25>1$", "So it cannot be a probability.", "B1"),
      ],
    ),
    qd(
      "g9xc-exp-2",
      "standard",
      "A drawing pin is thrown 60 times and lands point up 36 times. Find the experimental probability that it lands point up.",
      { type: "numeric", value: 0.6, tolerance: 0.001 },
      "0.6",
      [
        s("$\\frac{36}{60}$", "Successes over trials.", "M1"),
        s("$=0.6$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-exp-3",
      "standard",
      "A farmer finds that 45 out of 50 sampled maize seeds germinate. How many seeds out of 2,000 should he expect to germinate?",
      { type: "numeric", value: 1800, unit: "seeds" },
      "1,800 seeds",
      [
        s("$P=\\frac{45}{50}=0.9$", "Experimental probability.", "M1"),
        s("$0.9\\times2000$", "Expected frequency.", "M1"),
        s("$=1800$", "Evaluate.", "A1"),
      ],
    ),
    qd(
      "g9xc-exp-4",
      "advanced",
      "A fair die is rolled 300 times. A 6 appears 62 times. Find the difference between the observed number of 6s and the expected number of 6s.",
      { type: "numeric", value: 12 },
      "12 (62 observed against 50 expected)",
      [
        s("$P(6)=\\frac16$", "Six equally likely outcomes.", "B1"),
        s(
          "Expected $=300\\times\\frac16=50$",
          "Expected frequency $=P\\times n$.",
          "M1 A1",
        ),
        s("$62-50=12$", "Observed minus expected.", "A1"),
      ],
      [
        "Experimental results rarely match the expected value exactly; more trials usually bring them closer.",
      ],
    ),
  ],
});
