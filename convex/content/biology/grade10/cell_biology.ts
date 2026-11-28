import type { StrandSeed, SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Biology (KICD CBE), Strand: Cell Biology and Biodiversity.
 * Sub-strands: introduction to biology, scientific investigations, cell structure
 * and specialisation, chemicals of life. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const bar = (
  categories: string[],
  values: number[],
  xLabel: string,
  yLabel: string,
  caption?: string,
): Diagram => ({
  type: "barChart",
  categories,
  values,
  xLabel,
  yLabel,
  ...(caption ? { caption } : {}),
});

const line = (
  categories: string[],
  values: number[],
  xLabel: string,
  yLabel: string,
  caption?: string,
): Diagram => ({
  type: "lineGraph",
  categories,
  values,
  xLabel,
  yLabel,
  ...(caption ? { caption } : {}),
});

/** Frozen enzyme diagram for questions (the readout would give the answer away). */
const enzymeQ = (
  variable: "temperature" | "pH",
  value: number,
  optimum: number,
  enzymeName: string,
): Diagram =>
  sim(
    { kind: "enzyme", variable, value, optimum, enzymeName, hideResult: true },
    { interactive: false },
  );

const cellsPhoto = img(
  IMG.cells,
  "Labelled diagrams of a plant cell and an animal cell",
  "A plant cell and an animal cell side by side.",
);
const apparatusPhoto = img(
  IMG.labApparatus,
  "Common biology laboratory apparatus including a microscope",
  "Apparatus used in biology practicals.",
);

/* ================================================================== */
/* 1. Introduction to Biology                                          */
/* ================================================================== */

const branchesTable = table(
  ["Branch", "Study of"],
  [
    ["Botany", "Plants"],
    ["Zoology", "Animals"],
    ["Microbiology", "Micro-organisms such as bacteria and viruses"],
    ["Ecology", "Relationships between organisms and their environment"],
    ["Genetics", "Inheritance and variation"],
    ["Taxonomy", "Naming and classification of organisms"],
  ],
  "Branches of biology",
);

const branchesConcept = makeConcept({
  slug: "branches-importance-and-careers-in-biology",
  title: "Branches, importance and careers in biology",
  summary:
    "Name the main branches of biology, explain why biology matters in daily life and link it to careers.",
  lesson: {
    objectives: [
      "Define biology and name the main branches of biology",
      "Explain the importance of studying biology to individuals and to society",
      "Relate biology to careers such as medicine, agriculture and conservation",
    ],
    explanation: [
      "Biology is the scientific study of living things and their interactions with the environment. Because life is so varied, biology is divided into branches. Botany studies plants, zoology studies animals, and microbiology studies micro-organisms such as bacteria, fungi and viruses. Cytology studies cells, while anatomy and physiology study the structure and the working of body parts.",
      "Other branches deal with relationships and patterns. Ecology studies how organisms interact with each other and with their surroundings, genetics studies inheritance and variation, and taxonomy deals with naming and classifying organisms. Branches overlap: a scientist studying how maize resists disease uses botany, genetics and microbiology together.",
      "Biology is important because it helps us to understand ourselves and other organisms. It helps in the prevention and treatment of disease, in improving crop and livestock production, in conserving the environment and wildlife, and in producing useful products such as yoghurt, medicines and biogas. Knowledge of hygiene, nutrition and family health also comes from biology.",
      "Biology opens many careers. Doctors, nurses, clinical officers and pharmacists work in health. Agronomists, veterinary doctors and food technologists work in farming and food. Ecologists and wildlife officers at Kenya Wildlife Service protect national parks such as Tsavo and Maasai Mara. Biotechnologists, forensic scientists and science teachers also depend on a good biology background.",
    ],
    keyFacts: [
      {
        title: "Biology",
        statement:
          "The scientific study of living things and their interaction with the environment.",
      },
      {
        title: "Main branches",
        statement:
          "Botany (plants), zoology (animals), microbiology (micro-organisms), ecology, genetics, taxonomy.",
      },
      {
        title: "Importance",
        statement:
          "Health, food production, conservation of the environment and useful products.",
      },
    ],
    workedExample: {
      problem:
        "A researcher at KALRO studies how to make beans resist a fungal disease. Name two branches of biology involved.",
      diagram: branchesTable,
      steps: [
        "Beans are plants, so botany is involved.",
        "The disease is caused by a fungus, which is a micro-organism, so microbiology is involved.",
        "Breeding resistant varieties also uses genetics.",
      ],
      answer: "Botany and microbiology (genetics also applies)",
    },
    commonMistakes: [
      "Confusing zoology (animals) with botany (plants)",
      "Thinking ecology studies only plants, when it covers all organisms and their surroundings",
      "Believing that biology careers are only medicine, forgetting agriculture, conservation and biotechnology",
    ],
    realLifeLink:
      "A veterinary officer vaccinating cattle in Narok, a nurse at Kenyatta National Hospital and a ranger in Amboseli all use biology every day.",
    diagrams: [
      branchesTable,
      img(
        IMG.savanna,
        "Wildlife on the Kenyan savanna",
        "Ecologists study how savanna organisms depend on one another and on their environment.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Biology",
      statement:
        "The study of living things and their interactions with the environment.",
    },
    {
      kind: "principle",
      title: "Branches overlap",
      statement:
        "Real problems usually need several branches of biology together.",
    },
  ],
  questions: [
    vq({
      key: "bio10-intro-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the missing study area (marked ?) for zoology?",
      diagram: table(
        ["Branch", "Study of"],
        [
          ["Botany", "Plants"],
          ["Zoology", "?"],
          ["Microbiology", "Micro-organisms"],
        ],
      ),
      answer: mcq(["Plants", "Animals", "Cells", "Fossils"], 1),
      finalAnswer: "Animals",
      steps: [
        s("Zoology is the study of animals", "Zoo- refers to animals.", "B1"),
      ],
    }),
    vq({
      key: "bio10-intro-2",
      difficulty: "foundation",
      prompt: "Name the branch of biology that deals with the study of cells.",
      diagram: cellsPhoto,
      answer: text("cytology", "cell biology", "cell biology (cytology)"),
      finalAnswer: "Cytology",
      steps: [s("Cytology", "Cyto- means cell.", "B1")],
    }),
    vq({
      key: "bio10-intro-3",
      difficulty: "standard",
      prompt:
        "A scientist at Kenya Wildlife Service studies how lions, zebras and grass depend on one another in Maasai Mara. Which branch of biology is this?",
      diagram: img(IMG.savanna, "Wildlife on the Kenyan savanna"),
      answer: mcq(["Cytology", "Ecology", "Taxonomy", "Microbiology"], 1),
      finalAnswer: "Ecology",
      steps: [
        s(
          "Study of relationships between organisms and their environment",
          "Definition of ecology.",
          "B1",
        ),
        s("Ecology", "Matches the scenario.", "B1"),
      ],
    }),
    vq({
      key: "bio10-intro-4",
      difficulty: "standard",
      prompt:
        "Which of the following is a career that mainly applies biology to improve livestock health?",
      answer: mcq(
        ["Civil engineer", "Veterinary doctor", "Surveyor", "Electrician"],
        1,
      ),
      finalAnswer: "Veterinary doctor",
      steps: [
        s(
          "Livestock health needs knowledge of animal biology",
          "Animal diseases and treatment.",
          "B1",
        ),
        s("Veterinary doctor", "Correct career.", "B1"),
      ],
    }),
    vq({
      key: "bio10-intro-5",
      difficulty: "standard",
      prompt:
        "Name the branch of biology concerned with the naming and classification of organisms.",
      diagram: branchesTable,
      answer: text("taxonomy", "systematics", "classification"),
      finalAnswer: "Taxonomy",
      steps: [s("Taxonomy", "Taxonomy groups and names organisms.", "B1")],
    }),
    vq({
      key: "bio10-intro-6",
      difficulty: "advanced",
      prompt:
        "Dr Achieng counts elephants in Tsavo and records the plants they feed on. Which two branches of biology does she mainly use?",
      diagram: img(IMG.savanna, "Wildlife on the Kenyan savanna"),
      answer: mcq(
        [
          "Botany and genetics",
          "Ecology and zoology",
          "Microbiology and cytology",
          "Taxonomy and physiology",
        ],
        1,
      ),
      finalAnswer: "Ecology and zoology",
      steps: [
        s("Elephants are animals: zoology", "Study of animals.", "B1"),
        s(
          "Relationship between elephants and plants they feed on: ecology",
          "Interaction with the environment.",
          "A1",
        ),
      ],
    }),
  ],
});

const livingThingsTable = table(
  ["Characteristic", "Meaning"],
  [
    ["Movement", "Change in position of the whole organism or of a part"],
    ["Respiration", "Release of energy from food"],
    ["Sensitivity", "Detecting and responding to stimuli"],
    ["Growth", "Permanent increase in size or dry mass"],
    ["Reproduction", "Producing new individuals of the same kind"],
    ["Excretion", "Removal of metabolic waste products"],
    ["Nutrition", "Taking in and using food for energy and growth"],
  ],
  "Characteristics of living things",
);

const characteristicsConcept = makeConcept({
  slug: "characteristics-of-living-things",
  title: "Characteristics of living things",
  summary:
    "State and explain the seven characteristics that distinguish living things from non-living things.",
  lesson: {
    objectives: [
      "State the seven characteristics of living things",
      "Explain each characteristic with examples from plants and animals",
      "Distinguish excretion from egestion and living from non-living things",
    ],
    explanation: [
      "All living organisms show seven characteristics: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition. A simple memory aid is MRS GREN. An object must show all of them to be living; a car that moves and uses fuel is not living because it cannot grow or reproduce.",
      "Movement is a change in position of the whole organism (locomotion) or of its parts. Animals usually move from place to place, but plants only move parts, for example a sunflower turning towards the sun. Sensitivity (irritability) is the ability to detect a change in the surroundings, called a stimulus, and respond to it, such as roots growing towards water.",
      "Respiration is the chemical breakdown of food, usually glucose, to release energy in living cells; it is not the same as breathing. Nutrition is how organisms obtain food: plants make their own by photosynthesis while animals feed on other organisms. Growth is a permanent increase in size or dry mass, and reproduction produces new individuals so that the species continues.",
      "Excretion is the removal of waste products made by the body's own chemical reactions, such as carbon dioxide, urea and excess water. Egestion is different: it is the removal of undigested food, for example fibre from sukuma wiki, which never entered the body's cells. Examples of excretion are carbon dioxide leaving through the lungs and urea leaving in urine.",
    ],
    keyFacts: [
      {
        title: "MRS GREN",
        statement:
          "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.",
      },
      {
        title: "Respiration",
        statement: "Release of energy from food in cells. It is not breathing.",
      },
      {
        title: "Excretion vs egestion",
        statement:
          "Excretion removes metabolic waste. Egestion removes undigested food.",
      },
    ],
    workedExample: {
      problem:
        "A tomato plant at a farm in Kirinyaga bends its shoot towards a window. Name the characteristic shown.",
      diagram: livingThingsTable,
      steps: [
        "The light from the window is the stimulus.",
        "The plant detects the stimulus and responds by bending its shoot.",
        "Detecting and responding to a stimulus is sensitivity.",
      ],
      answer: "Sensitivity (irritability)",
    },
    commonMistakes: [
      "Saying plants do not move; they move parts such as leaves, shoots and roots",
      "Confusing respiration (energy release in cells) with breathing (gas exchange)",
      "Calling the removal of faeces excretion instead of egestion",
    ],
    realLifeLink:
      "A maize shamba in Trans Nzoia grows taller each week, responds to light and water, makes grain for reproduction and takes in carbon dioxide while giving out oxygen.",
    diagrams: [livingThingsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Living things",
      statement: "Organisms that show all seven characteristics of life.",
    },
    {
      kind: "definition",
      title: "Excretion",
      statement: "Removal of metabolic waste products from the body.",
    },
  ],
  questions: [
    vq({
      key: "bio10-intro-7",
      difficulty: "foundation",
      prompt: "Study the table. What is the missing characteristic (marked ?)?",
      diagram: table(
        ["Characteristic", "Meaning"],
        [
          ["?", "Removal of metabolic waste products"],
          ["Growth", "Permanent increase in size"],
        ],
      ),
      answer: mcq(["Respiration", "Excretion", "Nutrition", "Movement"], 1),
      finalAnswer: "Excretion",
      steps: [
        s("Removal of metabolic wastes is excretion", "Definition.", "B1"),
      ],
    }),
    vq({
      key: "bio10-intro-8",
      difficulty: "foundation",
      prompt:
        "A bean seedling grows towards a lamp placed on one side. Name the characteristic of living things shown.",
      diagram: img(IMG.flower, "A flowering plant"),
      answer: text(
        "sensitivity",
        "irritability",
        "response to stimuli",
        "responsiveness",
        "sensitivity (irritability)",
      ),
      finalAnswer: "Sensitivity",
      steps: [
        s(
          "Light is a stimulus and the seedling responds",
          "Detecting and responding to a stimulus is sensitivity.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-intro-9",
      difficulty: "standard",
      prompt:
        "Which of the following is NOT shown by all living organisms? Refer to the table.",
      diagram: livingThingsTable,
      answer: mcq(
        ["Respiration", "Growth", "Moving from place to place", "Reproduction"],
        2,
      ),
      finalAnswer: "Moving from place to place",
      steps: [
        s(
          "Plants do not move from place to place",
          "Locomotion is not shown by all organisms.",
          "B1",
        ),
        s(
          "Movement of parts is enough for plants",
          "So locomotion is not a universal characteristic.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-intro-10",
      difficulty: "standard",
      prompt: "Which one is an example of excretion?",
      answer: mcq(
        [
          "Passing out undigested fibre",
          "Release of carbon dioxide from the lungs",
          "Spitting out a fruit seed",
          "Vomiting food",
        ],
        1,
      ),
      finalAnswer: "Release of carbon dioxide from the lungs",
      steps: [
        s(
          "Carbon dioxide is made by respiration in body cells",
          "It is a metabolic waste.",
          "B1",
        ),
        s(
          "Removing it is excretion",
          "Other options are egestion or ejection of food.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-intro-11",
      difficulty: "standard",
      prompt:
        "The bar chart shows the height of a maize plant measured weekly. Calculate how many centimetres the plant grew between week 1 and week 4.",
      diagram: bar(
        ["Week 1", "Week 2", "Week 3", "Week 4"],
        [5, 12, 20, 31],
        "Time",
        "Height of maize (cm)",
      ),
      answer: num(26, "cm"),
      finalAnswer: "26 cm",
      steps: [
        s(
          "Height at week 4 = 31 cm and week 1 = 5 cm",
          "Read both values from the chart.",
          "B1",
        ),
        s("$31-5=26$ cm", "Subtract with the unit.", "A1"),
      ],
    }),
    vq({
      key: "bio10-intro-12",
      difficulty: "advanced",
      prompt:
        "A learner says a matatu is living because it moves, uses fuel for energy and gives out exhaust gases. Which statement best shows that the learner is wrong?",
      diagram: livingThingsTable,
      answer: mcq(
        [
          "A matatu moves too fast to be living",
          "A matatu does not grow, reproduce or respond like a living organism",
          "A matatu does not give out any waste",
          "Only animals can use energy",
        ],
        1,
      ),
      finalAnswer:
        "A matatu does not grow, reproduce or respond like a living organism",
      steps: [
        s(
          "A living thing must show all seven characteristics",
          "Not just some.",
          "B1",
        ),
        s(
          "A matatu does not grow, reproduce or show true sensitivity",
          "So it is non-living.",
          "A1",
        ),
      ],
    }),
  ],
});

const introSubStrand: SubStrandSeed = {
  slug: "introduction-to-biology",
  title: "Introduction to Biology",
  description:
    "Branches of biology, why biology is important, careers, and the characteristics of living things.",
  concepts: [branchesConcept, characteristicsConcept],
};

/* ================================================================== */
/* 2. Scientific Investigations in Biology                             */
/* ================================================================== */

const scientificMethodFlow = flow(
  "The scientific method",
  [
    [
      "Observe and identify a problem",
      "Notice something and ask a question, for example why seedlings in a dark store are pale.",
      "eye",
    ],
    [
      "Formulate a hypothesis",
      "A testable explanation, for example light is needed for seedlings to turn green.",
      "bulb",
    ],
    [
      "Design and carry out an experiment",
      "Change one variable, keep the others constant and include a control.",
      "testTube",
    ],
    [
      "Collect and record data",
      "Take repeated measurements and record them in a table.",
      "ruler",
    ],
    [
      "Analyse the results",
      "Calculate means and draw graphs to see patterns.",
      "search",
    ],
    [
      "Draw a conclusion",
      "State whether the results support or reject the hypothesis.",
      "check",
    ],
    [
      "Report and repeat",
      "Share the findings and repeat the experiment to check reliability.",
      "microscope",
    ],
  ],
  {
    caption:
      "A hypothesis is accepted only when repeated experiments support it.",
  },
);

const variablesTable = table(
  [
    "Type of variable",
    "Meaning",
    "Example: effect of light on growth of sukuma wiki",
  ],
  [
    ["Independent", "The factor the investigator changes", "Amount of light"],
    ["Dependent", "The factor that is measured", "Height of the seedlings"],
    [
      "Controlled (constant)",
      "Factors kept the same",
      "Water, soil type, temperature, seedling species",
    ],
  ],
  "Variables in an investigation",
);

const scientificMethodConcept = makeConcept({
  slug: "scientific-method-variables-and-data",
  title: "Scientific method, variables and recording data",
  summary:
    "Follow the steps of a scientific investigation, identify variables and controls, and record and present data.",
  lesson: {
    objectives: [
      "Outline the steps of the scientific method",
      "Identify independent, dependent and controlled variables, and explain the role of a control",
      "Record results in a table and calculate a mean",
    ],
    explanation: [
      "Biologists answer questions using the scientific method. It begins with an observation and a problem, then a hypothesis, which is a testable explanation. An experiment is designed to test the hypothesis, data are collected and analysed, and a conclusion is drawn. Findings are reported and the experiment is repeated so that the results can be trusted.",
      "A variable is any factor that can change in an experiment. The independent variable is the one the investigator deliberately changes. The dependent variable is the one that is measured as a result. Controlled variables are all the other factors that must be kept constant so that the test is fair; otherwise we cannot tell which factor caused the change.",
      "A control experiment is a set-up in which the factor being tested is left out or kept at the normal level. It is used for comparison, so that a change in the other set-ups can be linked to the independent variable. For example, to test whether seeds need water to germinate, one dish gets water and the control dish gets none; everything else is the same.",
      "Data must be recorded accurately. Use a table with headings and units, take repeated readings, and calculate the mean: $\\text{mean}=\\frac{\\text{sum of readings}}{\\text{number of readings}}$. Continuous changes such as growth over time are plotted as line graphs, while separate groups are shown on bar charts. Repeating an experiment makes results more reliable.",
    ],
    keyFacts: [
      {
        title: "Hypothesis",
        statement:
          "A testable explanation or prediction that an experiment can support or reject.",
      },
      {
        title: "Variables",
        statement:
          "Independent: changed. Dependent: measured. Controlled: kept constant.",
      },
      {
        title: "Control",
        statement:
          "A set-up used for comparison that lacks the factor being tested.",
      },
    ],
    workedExample: {
      problem:
        "Four pots of beans receive 0, 10, 20 and 30 mL of water daily. The height of each bean plant is measured after 14 days. Identify the variables.",
      diagram: variablesTable,
      steps: [
        "The amount of water is changed on purpose, so it is the independent variable.",
        "The height of the plants is measured, so it is the dependent variable.",
        "Soil, light, temperature and bean variety must be kept the same: controlled variables.",
      ],
      answer:
        "Independent: volume of water. Dependent: plant height. Controlled: soil, light, temperature, variety",
    },
    commonMistakes: [
      "Mixing up the independent variable (changed) with the dependent variable (measured)",
      "Changing two factors at the same time, so the result cannot be explained",
      "Leaving out the control experiment, which removes the basis for comparison",
    ],
    realLifeLink:
      "A farmer in Nyeri who tests three fertiliser amounts on identical plots of kale uses the scientific method to decide which amount gives the best yield.",
    diagrams: [scientificMethodFlow, variablesTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Fair test",
      statement:
        "Change only one variable at a time and keep all other variables constant.",
    },
    {
      kind: "formula",
      title: "Mean",
      statement:
        "$\\text{mean}=\\frac{\\text{sum of readings}}{\\text{number of readings}}$.",
    },
  ],
  questions: [
    vq({
      key: "bio10-inv-1",
      difficulty: "foundation",
      prompt:
        "The flow chart shows the steps of the scientific method. What is the missing step (marked ?)?",
      diagram: flow("The scientific method", [
        [
          "Observe and identify a problem",
          "A question arises from an observation.",
        ],
        ["?"],
        ["Carry out an experiment", "The idea is tested."],
        ["Record results", "Data are collected."],
        ["Draw a conclusion", "The hypothesis is accepted or rejected."],
      ]),
      answer: mcq(
        [
          "Formulate a hypothesis",
          "Publish the results",
          "Buy apparatus",
          "Repeat the experiment",
        ],
        0,
      ),
      finalAnswer: "Formulate a hypothesis",
      steps: [
        s(
          "A testable explanation follows the observation",
          "It must be stated before the experiment.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-2",
      difficulty: "foundation",
      prompt:
        "In the table, what name is given to the variable that the investigator deliberately changes?",
      diagram: variablesTable,
      answer: text(
        "independent variable",
        "independent",
        "manipulated variable",
      ),
      finalAnswer: "Independent variable",
      steps: [
        s(
          "Independent variable",
          "It is the factor changed by the investigator.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-3",
      difficulty: "standard",
      prompt:
        "Pots of beans are given 0, 10, 20 and 30 mL of water daily and their height is measured after 14 days. What is the dependent variable?",
      diagram: table(
        ["Pot", "Water per day (mL)", "Height after 14 days (cm)"],
        [
          ["A", "0", "?"],
          ["B", "10", "?"],
          ["C", "20", "?"],
          ["D", "30", "?"],
        ],
      ),
      answer: mcq(
        [
          "Volume of water",
          "Height of the bean plants",
          "Type of soil",
          "Temperature of the room",
        ],
        1,
      ),
      finalAnswer: "Height of the bean plants",
      steps: [
        s(
          "The height is the factor measured",
          "It changes as a result of the water given.",
          "B1",
        ),
        s("Dependent variable", "Measured variable.", "B1"),
      ],
    }),
    vq({
      key: "bio10-inv-4",
      difficulty: "standard",
      prompt:
        "Seeds are placed in dish A with water and in dish B with no water, both kept in warm conditions. Dish B is the control. Why is a control used?",
      diagram: table(
        ["Dish", "Water", "Temperature", "Role"],
        [
          ["A", "Yes", "Warm", "Test"],
          ["B", "No", "Warm", "Control"],
        ],
      ),
      answer: mcq(
        [
          "To make the seeds grow faster",
          "To provide a comparison",
          "To increase the number of seeds",
          "To keep the temperature constant",
        ],
        1,
      ),
      finalAnswer: "To provide a comparison",
      steps: [
        s(
          "The control lacks the factor being tested",
          "So any difference can be linked to water.",
          "B1",
        ),
        s("It is used for comparison", "Conclusion.", "B1"),
      ],
    }),
    vq({
      key: "bio10-inv-5",
      difficulty: "standard",
      prompt:
        "A learner measured the height of five seedlings, as shown. Calculate the mean height.",
      diagram: table(
        ["Seedling", "1", "2", "3", "4", "5"],
        [["Height (cm)", "12", "15", "14", "15", "14"]],
      ),
      answer: num(14, "cm"),
      finalAnswer: "14 cm",
      steps: [
        s("Sum $=12+15+14+15+14=70$", "Add all readings.", "M1"),
        s(
          "Mean $=\\frac{70}{5}=14$ cm",
          "Divide by the number of readings.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-6",
      difficulty: "advanced",
      prompt:
        "A learner studies the effect of temperature on gas production by yeast. She uses 5 g of sugar at 20 °C and 10 g of sugar at 40 °C. Why is the investigation not a fair test?",
      diagram: table(
        ["Set-up", "Temperature (°C)", "Sugar (g)"],
        [
          ["A", "20", "5"],
          ["B", "40", "10"],
        ],
      ),
      answer: mcq(
        [
          "Yeast cannot respire at 20 °C",
          "Two variables were changed, so the effect of temperature cannot be separated",
          "Too many readings were taken",
          "The temperature was measured in degrees Celsius",
        ],
        1,
      ),
      finalAnswer:
        "Two variables were changed, so the effect of temperature cannot be separated",
      steps: [
        s(
          "Temperature and mass of sugar both differ",
          "Only the independent variable should change.",
          "B1",
        ),
        s(
          "Any difference in gas could be due to either factor",
          "So the test is unfair.",
          "A1",
        ),
      ],
    }),
  ],
});

const microscopeTable = table(
  ["Part", "Function"],
  [
    ["Eyepiece lens", "Magnifies the image (usually ×10) where the eye looks"],
    ["Objective lenses", "Magnify the specimen (×4, ×10, ×40)"],
    [
      "Revolving nosepiece",
      "Holds the objectives and turns to change magnification",
    ],
    ["Stage and clips", "Support the slide and hold it in place"],
    ["Diaphragm", "Controls the amount of light reaching the specimen"],
    ["Mirror or lamp", "Directs light up through the specimen"],
    ["Coarse and fine focus knobs", "Move the body tube to focus the image"],
  ],
  "Parts of a light microscope",
);

const microscopeConcept = makeConcept({
  slug: "the-light-microscope",
  title: "The light microscope and magnification",
  summary:
    "Name the parts of a light microscope, handle it correctly and calculate magnification.",
  lesson: {
    objectives: [
      "Identify the parts of a light microscope and state their functions",
      "Handle and care for a microscope correctly",
      "Calculate total magnification and use magnification to find actual size",
    ],
    explanation: [
      "The light microscope uses light and glass lenses to produce an enlarged image of objects too small to see with the naked eye, such as cells. A mirror or lamp sends light up through the thin specimen on the stage. The objective lens forms a magnified image, which the eyepiece magnifies again. The diaphragm controls the brightness, and the coarse and fine focus knobs sharpen the image.",
      "Total magnification is found by multiplying the magnification of the eyepiece by that of the objective: $\\text{total magnification}=\\text{eyepiece}\\times\\text{objective}$. An eyepiece of ×10 with an objective of ×40 gives $10\\times40=400$ times. The relationship between sizes is $\\text{magnification}=\\frac{\\text{image size}}{\\text{actual size}}$, so actual size $=\\frac{\\text{image size}}{\\text{magnification}}$.",
      "Handle the microscope with care. Carry it with one hand on the arm and the other under the base. Always start by focusing with the lowest-power objective, because it has the widest field of view and is furthest from the slide. Use the coarse focus knob first and then the fine focus knob. When using high power, use only the fine focus knob and never lower the objective while looking through the eyepiece.",
      "After use, turn the nosepiece to the lowest power, remove the slide, clean the lenses only with lens paper, switch off the lamp and cover the microscope. Unit conversions are important when working with cells: $1\\text{ mm}=1000\\text{ µm}$. A typical plant cell is about 0.1 mm, or 100 µm, long, so it can be seen only with a microscope.",
    ],
    keyFacts: [
      {
        title: "Total magnification",
        statement:
          "$\\text{eyepiece}\\times\\text{objective}$, for example $10\\times40=400$.",
      },
      {
        title: "Actual size",
        statement:
          "$\\text{actual size}=\\frac{\\text{image size}}{\\text{magnification}}$.",
      },
      { title: "Units", statement: "$1\\text{ mm}=1000\\text{ µm}$." },
    ],
    workedExample: {
      problem:
        "An eyepiece lens of ×10 and an objective lens of ×40 are used. A cell image drawn is 20 mm long. Find the total magnification and the actual cell length in µm.",
      diagram: apparatusPhoto,
      steps: [
        "Total magnification $=10\\times40=400$.",
        "Actual size $=\\frac{20}{400}=0.05$ mm.",
        "Convert: $0.05\\times1000=50$ µm.",
      ],
      answer: "×400; actual length 50 µm",
    },
    commonMistakes: [
      "Adding the eyepiece and objective magnifications instead of multiplying",
      "Starting to focus with the high-power objective, which can break the slide",
      "Forgetting to convert mm to µm when finding the actual size of a cell",
    ],
    realLifeLink:
      "Laboratory technicians in Kisumu use microscopes to look for malaria parasites in blood slides; a correct choice of magnification makes the parasites visible.",
    diagrams: [apparatusPhoto, microscopeTable],
  },
  principles: [
    {
      kind: "formula",
      title: "Total magnification",
      statement: "$\\text{eyepiece}\\times\\text{objective}$.",
    },
    {
      kind: "formula",
      title: "Actual size",
      statement: "$\\frac{\\text{image size}}{\\text{magnification}}$.",
    },
  ],
  questions: [
    vq({
      key: "bio10-inv-7",
      difficulty: "foundation",
      prompt:
        "A microscope has an eyepiece of ×10 and an objective of ×10. Calculate the total magnification.",
      diagram: table(
        ["Lens", "Magnification"],
        [
          ["Eyepiece", "×10"],
          ["Objective", "×10"],
          ["Total", "?"],
        ],
      ),
      answer: num(100),
      finalAnswer: "×100",
      steps: [
        s("$10\\times10$", "Multiply the lens magnifications.", "M1"),
        s("$=100$", "Total magnification.", "A1"),
      ],
    }),
    vq({
      key: "bio10-inv-8",
      difficulty: "foundation",
      prompt:
        "Which part of a light microscope controls the amount of light reaching the specimen?",
      diagram: apparatusPhoto,
      answer: mcq(["Fine focus knob", "Stage", "Diaphragm", "Eyepiece"], 2),
      finalAnswer: "Diaphragm",
      steps: [
        s(
          "The diaphragm opens and closes to vary light",
          "Function of the diaphragm.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-9",
      difficulty: "standard",
      prompt:
        "A learner uses an eyepiece of ×15 and an objective of ×40. Calculate the total magnification.",
      diagram: table(
        ["Lens", "Magnification"],
        [
          ["Eyepiece", "×15"],
          ["Objective", "×40"],
        ],
      ),
      answer: num(600),
      finalAnswer: "×600",
      steps: [
        s("$15\\times40$", "Total magnification is the product.", "M1"),
        s("$=600$", "Final value.", "A1"),
      ],
    }),
    vq({
      key: "bio10-inv-10",
      difficulty: "standard",
      prompt:
        "Why should a learner always begin focusing with the lowest-power objective lens?",
      diagram: microscopeTable,
      answer: mcq(
        [
          "It gives the highest magnification",
          "It has the widest field of view and is furthest from the slide, which protects the slide and lens",
          "It uses less light",
          "It makes the diaphragm unnecessary",
        ],
        1,
      ),
      finalAnswer:
        "It has the widest field of view and is furthest from the slide",
      steps: [
        s(
          "Wide field of view makes the specimen easy to find",
          "Low power.",
          "B1",
        ),
        s(
          "The lens is far from the slide, so there is less risk of damage",
          "Protection.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-11",
      difficulty: "standard",
      prompt:
        "A drawing of an onion cell is 12 mm long and the total magnification is ×400. Calculate the actual length of the cell in µm.",
      diagram: apparatusPhoto,
      answer: num(30, "µm"),
      finalAnswer: "30 µm",
      steps: [
        s(
          "Actual size $=\\frac{12}{400}=0.03$ mm",
          "Image size ÷ magnification.",
          "M1 A1",
        ),
        s("$0.03\\times1000=30$ µm", "Convert mm to µm.", "A1"),
      ],
    }),
    vq({
      key: "bio10-inv-12",
      difficulty: "advanced",
      prompt:
        "A drawing of a cell is 3.6 cm long. The actual length of the cell is 0.09 mm. Calculate the magnification of the drawing.",
      answer: num(400),
      finalAnswer: "×400",
      steps: [
        s("$3.6\\text{ cm}=36$ mm", "Use the same units.", "B1"),
        s(
          "$\\text{magnification}=\\frac{36}{0.09}$",
          "Image size ÷ actual size.",
          "M1",
        ),
        s("$=400$", "Magnification has no unit.", "A1"),
      ],
    }),
  ],
});

const onionSlideFlow = flow(
  "Preparing a temporary slide of onion epidermis",
  [
    [
      "Put a drop of iodine on the slide",
      "Place a drop of dilute iodine solution in the middle of a clean slide. It stains the nuclei.",
      "droplet",
    ],
    [
      "Peel the epidermis",
      "Break a fleshy scale leaf of an onion and peel a very thin, transparent layer from the inner surface using forceps.",
      "leaf",
    ],
    [
      "Place and spread the piece",
      "Put the epidermis in the drop of stain and spread it flat with a mounted needle so that it does not fold.",
      "hand",
    ],
    [
      "Lower the cover slip",
      "Touch one edge of the cover slip to the drop and lower it slowly at an angle with the mounted needle to avoid trapping air bubbles.",
      "search",
    ],
    [
      "Blot extra liquid",
      "Soak up excess stain from the edge of the cover slip with filter paper.",
      "droplets",
    ],
    [
      "Observe under low power",
      "Place the slide on the stage, focus with the low-power objective, then change to high power using the fine focus knob.",
      "microscope",
    ],
    [
      "Draw what you see",
      "Make a large, labelled pencil drawing and record the magnification.",
      "ruler",
    ],
  ],
  {
    caption:
      "The same method is used for other thin tissues, for example a leaf peel.",
  },
);

const slideConcept = makeConcept({
  slug: "preparing-a-temporary-slide",
  title: "Preparing a temporary slide",
  summary:
    "Prepare, stain and observe a temporary slide of onion epidermis and avoid common slide mistakes.",
  lesson: {
    objectives: [
      "Describe how to prepare a temporary slide of onion epidermis",
      "Explain the purpose of stain, cover slip and thin specimens",
      "Observe the slide and make a labelled biological drawing",
    ],
    explanation: [
      "A temporary slide is a quick preparation of a specimen mounted in liquid, used for a short observation and then thrown away. The specimen must be thin enough for light to pass through. Onion epidermis, the thin outer layer of a scale leaf, is ideal because it is a single layer of cells and has no chloroplasts, so the cell structure is clear.",
      "A drop of liquid is placed on the clean slide. Dilute iodine solution is commonly used as a stain; it colours the nucleus and cytoplasm so that the parts of the cell show up. Water would keep the cells alive but gives less contrast. The epidermis is peeled with forceps and spread flat in the drop with a mounted needle.",
      "The cover slip is lowered slowly at an angle so that the liquid spreads out and air is pushed out. If it is dropped flat, air bubbles are trapped. These appear as dark circles with thick black rims, and they can be mistaken for cells. The cover slip also holds the specimen flat and protects the objective lens from the liquid.",
      "Observe first with low power and then high power. A good biological drawing is made with a sharp pencil, uses clear continuous lines, has no shading, and is labelled with straight, uncrossed lines. A title and the magnification are written below the drawing. The onion cells appear rectangular, with a cell wall, a nucleus and cytoplasm; chloroplasts are absent.",
    ],
    keyFacts: [
      {
        title: "Thin specimen",
        statement:
          "Light must pass through the specimen, so it should be one cell layer thick.",
      },
      {
        title: "Iodine stain",
        statement:
          "Colours the nucleus and cytoplasm so the structures are visible.",
      },
      {
        title: "Cover slip",
        statement:
          "Lowered at an angle to avoid air bubbles; it protects the objective lens.",
      },
    ],
    workedExample: {
      problem:
        "A learner sees many dark, round circles with thick black outlines in her onion slide. Suggest what they are and how to avoid them.",
      diagram: onionSlideFlow,
      steps: [
        "Dark circles with thick rims that look the same size are typical of air bubbles.",
        "They form when the cover slip is dropped flat.",
        "Avoid them by lowering the cover slip slowly at an angle with a mounted needle.",
      ],
      answer: "Air bubbles; lower the cover slip slowly at an angle",
    },
    commonMistakes: [
      "Using a thick piece of onion, so light cannot pass through and the image is dark",
      "Dropping the cover slip flat, which traps air bubbles",
      "Shading drawings and joining label lines across each other",
    ],
    realLifeLink:
      "Onions from a Kenyan market are cheap and easy to find, which makes them an ideal material for practising microscope slide preparation in school.",
    diagrams: [onionSlideFlow, apparatusPhoto],
  },
  principles: [
    {
      kind: "principle",
      title: "Thin specimens",
      statement:
        "A specimen must be thin and transparent so that light passes through.",
    },
    {
      kind: "principle",
      title: "No air bubbles",
      statement: "Lower the cover slip at an angle.",
    },
  ],
  questions: [
    vq({
      key: "bio10-inv-13",
      difficulty: "foundation",
      prompt:
        "What is the main purpose of the cover slip when preparing a temporary slide?",
      diagram: apparatusPhoto,
      answer: mcq(
        [
          "To magnify the specimen",
          "To hold the specimen flat and protect the objective lens",
          "To stain the specimen",
          "To allow air bubbles to enter",
        ],
        1,
      ),
      finalAnswer: "To hold the specimen flat and protect the objective lens",
      steps: [
        s(
          "It flattens the specimen and keeps liquid off the lens",
          "Function of a cover slip.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-14",
      difficulty: "foundation",
      prompt:
        "Name a stain that can be used to show the nuclei in onion epidermal cells.",
      diagram: onionSlideFlow,
      answer: text(
        "iodine",
        "iodine solution",
        "dilute iodine",
        "methylene blue",
      ),
      finalAnswer: "Iodine solution",
      steps: [
        s(
          "Iodine solution (or methylene blue)",
          "It colours the nucleus.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-inv-15",
      difficulty: "standard",
      prompt:
        "The flow chart shows how a temporary slide is prepared. What is the missing step (marked ?)?",
      diagram: flow("Preparing a temporary slide", [
        ["Put a drop of stain on the slide", "On the centre of the slide."],
        [
          "Place a thin piece of onion epidermis in the drop",
          "Spread it flat.",
        ],
        ["?"],
        [
          "Blot extra liquid with filter paper",
          "From the edge of the cover slip.",
        ],
        ["Observe under low power", "Then under high power."],
      ]),
      answer: mcq(
        [
          "Lower the cover slip slowly at an angle",
          "Drop the cover slip flat on the specimen",
          "Remove the stain with water",
          "Focus with the high-power objective",
        ],
        0,
      ),
      finalAnswer: "Lower the cover slip slowly at an angle",
      steps: [
        s(
          "A cover slip is needed before blotting",
          "It covers the specimen.",
          "B1",
        ),
        s("It is lowered slowly at an angle", "Prevents air bubbles.", "B1"),
      ],
    }),
    vq({
      key: "bio10-inv-16",
      difficulty: "standard",
      prompt: "Why must the onion epidermis used for a slide be very thin?",
      diagram: onionSlideFlow,
      answer: mcq(
        [
          "So that it can absorb more stain than a thick piece",
          "So that light can pass through it to form a clear image",
          "So that it magnifies the cells",
          "So that it stays alive for a week",
        ],
        1,
      ),
      finalAnswer: "So that light can pass through it to form a clear image",
      steps: [
        s(
          "A light microscope needs light passing through the specimen",
          "Thin specimens are transparent.",
          "B1",
        ),
        s("A thin layer gives a clear image", "Single layer of cells.", "B1"),
      ],
    }),
    vq({
      key: "bio10-inv-17",
      difficulty: "standard",
      prompt:
        "A learner views onion cells first at ×40 total magnification and then changes the objective to give ×400. By what number of times is the image larger at the second setting?",
      diagram: table(
        ["Setting", "Total magnification"],
        [
          ["First", "×40"],
          ["Second", "×400"],
          ["Increase", "?"],
        ],
      ),
      answer: num(10),
      finalAnswer: "10 times",
      steps: [
        s("$\\frac{400}{40}$", "Ratio of magnifications.", "M1"),
        s("$=10$ times larger", "Final answer.", "A1"),
      ],
    }),
    vq({
      key: "bio10-inv-18",
      difficulty: "advanced",
      prompt:
        "A learner sees dark circles with thick rims that move when the cover slip is tapped. What is the most likely cause?",
      diagram: apparatusPhoto,
      answer: mcq(
        [
          "The onion cells have divided",
          "Air bubbles were trapped because the cover slip was lowered too quickly",
          "The objective lens is too high",
          "The stain is too dilute",
        ],
        1,
      ),
      finalAnswer:
        "Air bubbles were trapped because the cover slip was lowered too quickly",
      steps: [
        s(
          "Dark circles with thick rims that move are air bubbles",
          "Cells are fixed in position and have a regular shape.",
          "B1",
        ),
        s(
          "They are trapped when the cover slip is dropped flat or quickly",
          "Cause.",
          "A1",
        ),
      ],
    }),
  ],
});

const investigationsSubStrand: SubStrandSeed = {
  slug: "scientific-investigations-in-biology",
  title: "Scientific Investigations in Biology",
  description:
    "The scientific method, variables and controls, recording data, using the light microscope and preparing a temporary slide.",
  concepts: [scientificMethodConcept, microscopeConcept, slideConcept],
};

/* ================================================================== */
/* 3. Cell Structure and Specialisation                                */
/* ================================================================== */

const organelleTable = table(
  ["Organelle", "Function", "Plant cell", "Animal cell"],
  [
    ["Cell membrane", "Controls entry and exit of substances", "Yes", "Yes"],
    ["Cytoplasm", "Site of many chemical reactions", "Yes", "Yes"],
    ["Nucleus", "Controls cell activities; contains DNA", "Yes", "Yes"],
    ["Mitochondrion", "Aerobic respiration to release energy", "Yes", "Yes"],
    ["Ribosome", "Makes proteins", "Yes", "Yes"],
    ["Cell wall", "Gives support and fixed shape (cellulose)", "Yes", "No"],
    ["Chloroplast", "Photosynthesis", "Yes", "No"],
    ["Large vacuole", "Stores cell sap; keeps cell firm", "Yes", "No"],
  ],
  "Organelles in plant and animal cells",
);

const cellStructureConcept = makeConcept({
  slug: "plant-and-animal-cells",
  title: "Plant and animal cells",
  summary:
    "Identify cell organelles and state their functions, and compare plant and animal cells.",
  lesson: {
    objectives: [
      "Name the main organelles of plant and animal cells",
      "State the function of each organelle",
      "Compare plant and animal cells",
    ],
    explanation: [
      "The cell is the basic unit of structure and function of living things. Inside the cell are small structures called organelles, each with a special job. The cell membrane is a thin, partially permeable layer around the cytoplasm that controls what enters and leaves. The cytoplasm is the jelly-like fluid where many chemical reactions take place.",
      "The nucleus controls all the activities of the cell and contains the genetic material (DNA). Mitochondria are the sites of aerobic respiration, releasing energy for cell activities; cells that need a lot of energy, such as muscle cells, have many mitochondria. Ribosomes make proteins from amino acids.",
      "Plant cells have three structures that animal cells lack. The cell wall, made of cellulose, lies outside the membrane, supports the cell and gives it a fixed shape. Chloroplasts contain chlorophyll and are the site of photosynthesis. A large permanent central vacuole is filled with cell sap and helps to keep the cell firm.",
      "Animal cells have no cell wall or chloroplasts, so their shape is usually irregular. They may have small temporary vacuoles and store carbohydrate as glycogen, while plant cells store starch. Not all plant cells have chloroplasts: root cells and the cells of a potato tuber are underground and receive no light, so they have none.",
    ],
    keyFacts: [
      {
        title: "Plant cells only",
        statement: "Cell wall, chloroplasts and a large permanent vacuole.",
      },
      {
        title: "Mitochondria",
        statement: "Site of aerobic respiration, which releases energy.",
      },
      {
        title: "Nucleus",
        statement: "Controls the cell's activities and contains DNA.",
      },
    ],
    workedExample: {
      problem:
        "A cell has a nucleus, cell membrane, cell wall and a large vacuole, but no chloroplasts. Is it a plant cell or an animal cell? Where in the plant could it come from?",
      diagram: organelleTable,
      steps: [
        "A cell wall and a large vacuole are found only in plant cells.",
        "So this is a plant cell.",
        "It has no chloroplasts, so it comes from a part that receives no light, such as a root or a tuber.",
      ],
      answer: "A plant cell, for example from a root",
    },
    commonMistakes: [
      "Saying that the cell wall and the cell membrane are the same structure",
      "Thinking that all plant cells have chloroplasts",
      "Confusing the nucleus (control centre) with the mitochondrion (energy release)",
    ],
    realLifeLink:
      "A potato tuber from a farm in Nyandarua has cells packed with starch grains but no chloroplasts, because the tuber grows in the dark soil.",
    diagrams: [cellsPhoto, organelleTable],
  },
  principles: [
    {
      kind: "property",
      title: "Plant cells",
      statement:
        "Have a cellulose cell wall, chloroplasts (in green parts) and a large vacuole.",
    },
    {
      kind: "property",
      title: "Animal cells",
      statement: "Have no cell wall or chloroplasts and store glycogen.",
    },
  ],
  questions: [
    vq({
      key: "bio10-cell-1",
      difficulty: "foundation",
      prompt: "Which organelle is missing in the table (marked ?)?",
      diagram: table(
        ["Organelle", "Function"],
        [
          ["Nucleus", "Controls cell activities"],
          ["?", "Aerobic respiration to release energy"],
          ["Chloroplast", "Photosynthesis"],
        ],
      ),
      answer: mcq(["Ribosome", "Mitochondrion", "Cell wall", "Vacuole"], 1),
      finalAnswer: "Mitochondrion",
      steps: [
        s(
          "Aerobic respiration takes place in mitochondria",
          "Function of mitochondria.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-2",
      difficulty: "foundation",
      prompt:
        "Name the cell structure, made of cellulose, that supports a plant cell and gives it a fixed shape.",
      diagram: cellsPhoto,
      answer: text("cell wall", "the cell wall"),
      finalAnswer: "Cell wall",
      steps: [
        s("Cell wall", "Cellulose wall outside the cell membrane.", "B1"),
      ],
    }),
    vq({
      key: "bio10-cell-3",
      difficulty: "standard",
      prompt:
        "Which of the following is found in a leaf palisade cell but NOT in an animal cell?",
      diagram: cellsPhoto,
      answer: mcq(
        ["Nucleus", "Cell membrane", "Chloroplast", "Mitochondrion"],
        2,
      ),
      finalAnswer: "Chloroplast",
      steps: [
        s(
          "Chloroplasts are found only in plant cells",
          "Animal cells do not photosynthesise.",
          "B1",
        ),
        s(
          "Other organelles occur in both",
          "Nucleus, membrane and mitochondria are common.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-4",
      difficulty: "standard",
      prompt:
        "The muscle cells of a marathon runner from Iten have many mitochondria. Explain why.",
      answer: mcq(
        [
          "Mitochondria make proteins for muscles",
          "Mitochondria release the large amount of energy that muscle contraction needs",
          "Mitochondria carry oxygen",
          "Mitochondria give the cell its shape",
        ],
        1,
      ),
      finalAnswer:
        "Mitochondria release the large amount of energy that muscle contraction needs",
      steps: [
        s(
          "Mitochondria are the sites of aerobic respiration",
          "They release energy.",
          "B1",
        ),
        s(
          "Muscle cells need a lot of energy for contraction",
          "So they have many.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-5",
      difficulty: "standard",
      prompt:
        "Study the table. How many of the listed organelles are present in BOTH plant and animal cells?",
      diagram: organelleTable,
      answer: num(5),
      finalAnswer: "5",
      steps: [
        s(
          "Present in both: cell membrane, cytoplasm, nucleus, mitochondrion, ribosome",
          "Rows with Yes in both columns.",
          "B1",
        ),
        s(
          "Count = 5",
          "Cell wall, chloroplast and large vacuole are only in plants.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-6",
      difficulty: "advanced",
      prompt:
        "A cell from a potato tuber has a cell wall, a large vacuole and starch grains, but no chloroplasts. Which statement is correct?",
      diagram: organelleTable,
      answer: mcq(
        [
          "It is an animal cell because it has no chloroplasts",
          "It is a plant cell because it has a cell wall and stores starch, but it is from a part without light",
          "It is a bacterial cell because it has no chloroplasts",
          "It is dead, because living cells must have chloroplasts",
        ],
        1,
      ),
      finalAnswer:
        "It is a plant cell because it has a cell wall and stores starch, but it is from a part without light",
      steps: [
        s(
          "Cell wall, large vacuole and starch indicate a plant cell",
          "Features of plant cells.",
          "B1",
        ),
        s(
          "The tuber grows underground, so there is no chloroplast",
          "No light.",
          "A1",
        ),
      ],
    }),
  ],
});

const specialisedTable = table(
  ["Cell", "Special feature", "Function"],
  [
    [
      "Root hair cell",
      "Long, thin extension; thin wall; no chloroplasts",
      "Absorbs water and mineral salts from the soil",
    ],
    [
      "Red blood cell",
      "Biconcave disc; no nucleus; contains haemoglobin",
      "Transports oxygen",
    ],
    [
      "Sperm cell",
      "Tail; streamlined head; many mitochondria; acrosome",
      "Swims to and fertilises the egg",
    ],
    [
      "Palisade cell",
      "Tall; many chloroplasts; thin wall",
      "Photosynthesis in the leaf",
    ],
  ],
  "Specialised cells",
);

const specialisedConcept = makeConcept({
  slug: "specialised-cells",
  title: "Specialised cells",
  summary:
    "Relate the structure of root hair, red blood, sperm and palisade cells to their functions.",
  lesson: {
    objectives: [
      "Explain what cell specialisation is",
      "Describe the adaptations of a root hair cell, a red blood cell, a sperm cell and a palisade cell",
      "Link the structure of each specialised cell to its function",
    ],
    explanation: [
      "In many-celled organisms, cells become specialised: each type is adapted in structure to do a particular job well. Specialised cells share the basic features of cells but have extra adaptations. This division of labour makes the organism more efficient than if every cell had to do everything.",
      "A root hair cell has a long, narrow extension that reaches between soil particles. This greatly increases the surface area for absorbing water and mineral salts. Its wall is thin, so water enters quickly by osmosis, and it has no chloroplasts because roots are underground. Palisade cells in the leaf are tall and packed with chloroplasts for photosynthesis, and are found near the upper surface to receive the most light.",
      "A red blood cell is a biconcave disc, which gives a large surface area for absorbing oxygen. It has no nucleus, leaving more space for haemoglobin, the red pigment that combines with oxygen. It is small and flexible so that it can squeeze through narrow capillaries. A sperm cell has a tail for swimming, a streamlined head, many mitochondria in the middle piece for energy, and an acrosome with enzymes to digest the egg's outer layer.",
      "Structure always matches function. If a question asks why a cell has a feature, link the feature to the job: a large surface area helps absorption, mitochondria supply energy for movement, and chloroplasts allow photosynthesis. People living at high altitude, for example near Mount Kenya, have more red blood cells because thin air contains less oxygen.",
    ],
    keyFacts: [
      {
        title: "Root hair cell",
        statement:
          "Long extension gives a large surface area for absorbing water and mineral salts.",
      },
      {
        title: "Red blood cell",
        statement:
          "Biconcave, no nucleus, full of haemoglobin to carry oxygen.",
      },
      {
        title: "Palisade cell",
        statement:
          "Many chloroplasts for photosynthesis, near the upper surface of the leaf.",
      },
    ],
    workedExample: {
      problem:
        "Explain how a sperm cell is adapted to reach and fertilise an egg.",
      diagram: specialisedTable,
      steps: [
        "The tail lets it swim towards the egg.",
        "Many mitochondria in the middle piece release energy for the tail to move.",
        "The acrosome contains enzymes that digest the egg's outer layer so the nucleus can enter.",
      ],
      answer:
        "Tail for swimming, mitochondria for energy, acrosome enzymes to enter the egg",
    },
    commonMistakes: [
      "Saying that the red blood cell has a nucleus",
      "Stating a feature without linking it to the function",
      "Thinking root hair cells make food by photosynthesis",
    ],
    realLifeLink:
      "Athletes from Kenya who train in Iten, high in the Rift Valley, build more red blood cells, which helps their blood to carry more oxygen to their muscles.",
    diagrams: [specialisedTable, cellsPhoto],
  },
  principles: [
    {
      kind: "principle",
      title: "Structure fits function",
      statement: "Each specialised cell has features that help it do its job.",
    },
    {
      kind: "principle",
      title: "Surface area",
      statement: "A large surface area speeds up absorption and exchange.",
    },
  ],
  questions: [
    vq({
      key: "bio10-cell-7",
      difficulty: "foundation",
      prompt: "Which cell is missing in the table (marked ?)?",
      diagram: table(
        ["Cell", "Function"],
        [
          ["Root hair cell", "Absorbs water"],
          ["?", "Transports oxygen"],
          ["Palisade cell", "Photosynthesis"],
        ],
      ),
      answer: mcq(
        ["Sperm cell", "Red blood cell", "Palisade cell", "Root hair cell"],
        1,
      ),
      finalAnswer: "Red blood cell",
      steps: [
        s(
          "Oxygen is carried by haemoglobin in red blood cells",
          "Function.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-8",
      difficulty: "foundation",
      prompt: "Name the leaf cell that carries out most photosynthesis.",
      diagram: specialisedTable,
      answer: text(
        "palisade cell",
        "palisade",
        "palisade mesophyll",
        "palisade mesophyll cell",
      ),
      finalAnswer: "Palisade cell",
      steps: [s("Palisade cell", "It has many chloroplasts.", "B1")],
    }),
    vq({
      key: "bio10-cell-9",
      difficulty: "standard",
      prompt:
        "A root hair cell has a long, narrow extension. How does this help the cell?",
      diagram: specialisedTable,
      answer: mcq(
        [
          "It stores starch",
          "It increases the surface area for absorbing water and mineral salts",
          "It carries out photosynthesis",
          "It helps the cell to swim",
        ],
        1,
      ),
      finalAnswer:
        "It increases the surface area for absorbing water and mineral salts",
      steps: [
        s(
          "The extension is long and narrow",
          "Gives a large surface area.",
          "B1",
        ),
        s(
          "More water and mineral salts are absorbed",
          "Function of root hair cell.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-10",
      difficulty: "standard",
      prompt: "Why does a mature red blood cell have no nucleus?",
      diagram: cellsPhoto,
      answer: mcq(
        [
          "To make it heavier",
          "To leave more room for haemoglobin to carry oxygen",
          "To help it swim",
          "To make proteins",
        ],
        1,
      ),
      finalAnswer: "To leave more room for haemoglobin to carry oxygen",
      steps: [
        s("Without a nucleus there is more space", "Adaptation.", "B1"),
        s("More haemoglobin carries more oxygen", "Function.", "B1"),
      ],
    }),
    vq({
      key: "bio10-cell-11",
      difficulty: "standard",
      prompt:
        "The bar chart shows the number of red blood cells in 1 mm³ of blood of three volunteers. How many more million red blood cells per mm³ does the person at Naro Moru have than the person in Mombasa?",
      diagram: bar(
        ["Mombasa (sea level)", "Nairobi (1 700 m)", "Naro Moru (3 000 m)"],
        [5.0, 5.4, 6.0],
        "Place",
        "Red blood cells (million per mm3)",
      ),
      answer: num(1, "million per mm³"),
      finalAnswer: "1.0 million per mm³",
      steps: [
        s("Naro Moru = 6.0 and Mombasa = 5.0", "Read the chart.", "B1"),
        s("$6.0-5.0=1.0$ million per mm³", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "bio10-cell-12",
      difficulty: "advanced",
      prompt:
        "Using the chart in the previous question, which is the best explanation of why the Naro Moru volunteer has the highest red blood cell count?",
      diagram: bar(
        ["Mombasa (sea level)", "Nairobi (1 700 m)", "Naro Moru (3 000 m)"],
        [5.0, 5.4, 6.0],
        "Place",
        "Red blood cells (million per mm3)",
      ),
      answer: mcq(
        [
          "The air at high altitude has less oxygen, so more red blood cells are needed to carry enough oxygen",
          "The air at high altitude has more oxygen, so fewer red blood cells are needed",
          "Cold air makes red blood cells divide",
          "Red blood cells at high altitude contain nuclei",
        ],
        0,
      ),
      finalAnswer:
        "The air at high altitude has less oxygen, so more red blood cells are needed to carry enough oxygen",
      steps: [
        s(
          "Air at high altitude contains less oxygen",
          "Lower oxygen partial pressure.",
          "B1",
        ),
        s(
          "More red blood cells increase oxygen transport",
          "Adaptation.",
          "A1",
        ),
      ],
    }),
  ],
});

const levelsNet = net(
  "Levels of organisation in a living organism",
  [
    ["cell", "Cell", 0.1, 0.25, "bacteria"],
    ["tissue", "Tissue", 0.3, 0.75, "layers"],
    ["organ", "Organ", 0.5, 0.25, "heart"],
    ["system", "System", 0.7, 0.75, "cog"],
    ["organism", "Organism", 0.9, 0.25, "human"],
  ],
  [
    ["cell", "tissue", "group of similar cells"],
    ["tissue", "organ", "different tissues"],
    ["organ", "system", "organs working together"],
    ["system", "organism", "all systems"],
  ],
  [
    ["Cell", "The basic unit of life, for example a muscle cell."],
    [
      "Tissue",
      "A group of similar cells that do the same job, for example muscle tissue.",
    ],
    ["Organ", "Different tissues working together, for example the heart."],
    [
      "System",
      "A group of organs that carry out a major function, for example the circulatory system.",
    ],
    [
      "Organism",
      "All the systems working together make a complete living thing.",
    ],
  ],
  { aspect: 2 },
);

const levelsTable = table(
  ["Level", "Plant example", "Animal example"],
  [
    ["Cell", "Palisade cell", "Muscle cell"],
    ["Tissue", "Palisade tissue", "Muscle tissue"],
    ["Organ", "Leaf", "Heart"],
    ["System", "Shoot system", "Circulatory system"],
    ["Organism", "Maize plant", "Human being"],
  ],
  "Levels of organisation",
);

const levelsConcept = makeConcept({
  slug: "levels-of-organisation-and-cell-size",
  title: "Levels of organisation and cell size",
  summary:
    "Arrange the levels of organisation from cell to organism and estimate cell size using the field of view.",
  lesson: {
    objectives: [
      "Describe the levels of organisation: cell, tissue, organ, system, organism",
      "Give plant and animal examples at each level",
      "Estimate the size of a cell using the diameter of the field of view",
    ],
    explanation: [
      "In many-celled organisms, living material is organised into levels. Similar cells that perform the same function form a tissue. Different tissues combine to form an organ. A group of organs working together to carry out a major function forms a system, and all the systems together make up the whole organism.",
      "The order from smallest to largest is cell, tissue, organ, system and organism. In a leaf, palisade cells form palisade tissue, which, together with other tissues such as xylem and epidermis, makes up the leaf, an organ. In a human being, muscle cells make muscle tissue, which with blood and nerve tissue forms the heart, an organ of the circulatory system.",
      "Cell size can be estimated with a microscope. First find the diameter of the field of view using a transparent ruler at low power, then count the number of cells that fit across the diameter. The estimated cell size is $\\frac{\\text{diameter of field of view}}{\\text{number of cells across}}$. Convert units using $1\\text{ mm}=1000\\text{ µm}$.",
      "When the magnification increases, the field of view becomes smaller. The diameter of the field of view is inversely proportional to the magnification: changing from ×100 to ×400 reduces the diameter to one quarter. This is why you can find the field diameter at high power from the low-power value without measuring again.",
    ],
    keyFacts: [
      {
        title: "Order",
        statement: "Cell → tissue → organ → system → organism.",
      },
      {
        title: "Cell size",
        statement:
          "$\\frac{\\text{diameter of field of view}}{\\text{number of cells across the field}}$.",
      },
      {
        title: "Field of view",
        statement: "Gets smaller as the magnification gets higher.",
      },
    ],
    workedExample: {
      problem:
        "The field of view at low power has a diameter of 1.8 mm. Twelve cells fit across it. Estimate the length of one cell in µm.",
      steps: [
        "Cell length $=\\frac{1.8}{12}=0.15$ mm.",
        "Convert: $0.15\\times1000=150$ µm.",
      ],
      answer: "150 µm",
    },
    commonMistakes: [
      "Placing organ before tissue in the order of organisation",
      "Dividing the number of cells by the diameter instead of the diameter by the number of cells",
      "Forgetting to convert mm to µm",
    ],
    realLifeLink:
      "The kidney, a bean-shaped organ in the excretory system of a goat sold in a Kenyan butchery, is made of many tissues, each made of specialised cells.",
    diagrams: [levelsNet, levelsTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Levels of organisation",
      statement: "Cell, tissue, organ, system, organism.",
    },
    {
      kind: "formula",
      title: "Estimating cell size",
      statement:
        "$\\frac{\\text{diameter of field}}{\\text{number of cells across}}$.",
    },
  ],
  questions: [
    vq({
      key: "bio10-cell-13",
      difficulty: "foundation",
      prompt:
        "What name is given to a group of similar cells that do the same job? Refer to the table.",
      diagram: levelsTable,
      answer: mcq(["Organ", "Tissue", "System", "Organism"], 1),
      finalAnswer: "Tissue",
      steps: [
        s(
          "A group of similar cells with the same function is a tissue",
          "Definition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-14",
      difficulty: "foundation",
      prompt:
        "The flow chart shows the levels of organisation. What is the missing level (marked ?)?",
      diagram: net(
        "Levels of organisation",
        [
          ["cell", "Cell", 0.1, 0.25],
          ["tissue", "Tissue", 0.3, 0.75],
          ["organ", "?", 0.5, 0.25],
          ["system", "System", 0.7, 0.75],
          ["organism", "Organism", 0.9, 0.25],
        ],
        [
          ["cell", "tissue"],
          ["tissue", "organ"],
          ["organ", "system"],
          ["system", "organism"],
        ],
        [["Order", "Each level is made from the one before it."]],
        { aspect: 2 },
      ),
      answer: mcq(["Organ", "Organelle", "Population", "Community"], 0),
      finalAnswer: "Organ",
      steps: [
        s(
          "Tissues combine to form organs, which form systems",
          "Order of organisation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-15",
      difficulty: "standard",
      prompt:
        "The stomach is made of muscle, glandular and epithelial tissues and digests food. At which level of organisation is the stomach?",
      diagram: img(IMG.digestive, "The human digestive system"),
      answer: mcq(["Cell", "Tissue", "Organ", "System"], 2),
      finalAnswer: "Organ",
      steps: [
        s(
          "It contains several different tissues",
          "Organs are made of different tissues.",
          "B1",
        ),
        s("Organ", "Level of organisation.", "B1"),
      ],
    }),
    vq({
      key: "bio10-cell-16",
      difficulty: "standard",
      prompt:
        "The diameter of the field of view is 2.0 mm and 8 cells fit across it. Estimate the length of one cell in µm.",
      answer: num(250, "µm"),
      finalAnswer: "250 µm",
      steps: [
        s("$\\frac{2.0}{8}=0.25$ mm", "Diameter ÷ number of cells.", "M1 A1"),
        s("$0.25\\times1000=250$ µm", "Convert mm to µm.", "A1"),
      ],
    }),
    vq({
      key: "bio10-cell-17",
      difficulty: "standard",
      prompt:
        "Study the table. What is the missing animal system (marked ?) in which the heart is the organ?",
      diagram: table(
        ["Level", "Plant example", "Animal example"],
        [
          ["Organ", "Leaf", "Heart"],
          ["System", "Shoot system", "?"],
        ],
      ),
      answer: mcq(
        [
          "Digestive system",
          "Circulatory system",
          "Excretory system",
          "Nervous system",
        ],
        1,
      ),
      finalAnswer: "Circulatory system",
      steps: [
        s(
          "The heart pumps blood",
          "It belongs to the circulatory system.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-cell-18",
      difficulty: "advanced",
      prompt:
        "At ×100, the diameter of the field of view is 1.8 mm. A learner changes to ×400. At ×400, five cells fit across the field. Calculate the length of one cell in µm.",
      answer: num(90, "µm"),
      finalAnswer: "90 µm",
      steps: [
        s(
          "Field diameter at ×400 $=1.8\\times\\frac{100}{400}=0.45$ mm",
          "Field diameter is inversely proportional to magnification.",
          "M1 A1",
        ),
        s(
          "Cell length $=\\frac{0.45}{5}=0.09$ mm",
          "Divide by the number of cells.",
          "M1",
        ),
        s("$0.09\\times1000=90$ µm", "Convert to µm.", "A1"),
      ],
    }),
  ],
});

const cellSubStrand: SubStrandSeed = {
  slug: "cell-structure-and-specialisation",
  title: "Cell Structure and Specialisation",
  description:
    "Plant and animal cell organelles, specialised cells, levels of organisation and estimating cell size.",
  concepts: [cellStructureConcept, specialisedConcept, levelsConcept],
};

/* ================================================================== */
/* 4. Chemicals of Life                                                */
/* ================================================================== */

const moleculesTable = table(
  ["Molecule", "Elements", "Monomer (building block)", "Main functions"],
  [
    [
      "Carbohydrates",
      "C, H, O",
      "Monosaccharide (e.g. glucose)",
      "Energy source; storage (starch, glycogen); structure (cellulose)",
    ],
    [
      "Proteins",
      "C, H, O, N (sometimes S)",
      "Amino acid",
      "Growth and repair; enzymes; antibodies; haemoglobin",
    ],
    [
      "Lipids",
      "C, H, O",
      "Glycerol and fatty acids",
      "Energy store; insulation; protect organs; cell membranes",
    ],
  ],
  "Organic molecules in living things",
);

const moleculesConcept = makeConcept({
  slug: "carbohydrates-proteins-and-lipids",
  title: "Carbohydrates, proteins and lipids",
  summary:
    "State the elements, building blocks and functions of carbohydrates, proteins and lipids.",
  lesson: {
    objectives: [
      "State the elements present in carbohydrates, proteins and lipids",
      "Name the building blocks (monomers) of each molecule",
      "State the functions of carbohydrates, proteins and lipids",
    ],
    explanation: [
      "Living things are made of chemicals. The three main organic food molecules are carbohydrates, proteins and lipids. Large molecules are built from many smaller units joined together. A single unit is called a monomer, and a long chain of monomers is a polymer.",
      "Carbohydrates contain carbon, hydrogen and oxygen. The simplest are monosaccharides such as glucose. Two joined units form a disaccharide, for example sucrose, and many units form a polysaccharide, for example starch (plant storage), glycogen (animal storage) and cellulose (plant cell walls). Carbohydrates mainly supply energy: 1 g releases about 17 kJ. Ugali and rice are rich in starch.",
      "Proteins contain carbon, hydrogen, oxygen and nitrogen, and sometimes sulphur. They are polymers of amino acids. Proteins are used for growth and repair, and they form enzymes, antibodies, haemoglobin and muscle. Beans, omena and meat are rich in proteins. Nitrogen is the element that separates proteins from carbohydrates and lipids.",
      "Lipids (fats and oils) contain carbon, hydrogen and oxygen, but have much less oxygen than carbohydrates. A lipid is made from one glycerol and three fatty acid molecules. Lipids are a concentrated energy store (about 37 kJ per gram), give insulation under the skin, protect organs such as the kidneys, and form part of cell membranes. Groundnuts and cooking oil are rich in lipids.",
    ],
    keyFacts: [
      {
        title: "Carbohydrates",
        statement:
          "C, H, O. Monomer: monosaccharide such as glucose. Energy source and store.",
      },
      {
        title: "Proteins",
        statement:
          "C, H, O, N. Monomer: amino acid. Growth and repair, enzymes.",
      },
      {
        title: "Lipids",
        statement:
          "C, H, O. Glycerol plus fatty acids. Energy store and insulation.",
      },
    ],
    workedExample: {
      problem:
        "A snack contains 10 g of carbohydrate, 4 g of protein and 6 g of lipid. Energy values are 17 kJ per g for carbohydrate and protein and 37 kJ per g for lipid. Calculate the energy released.",
      steps: [
        "Carbohydrate: $10\\times17=170$ kJ.",
        "Protein: $4\\times17=68$ kJ.",
        "Lipid: $6\\times37=222$ kJ.",
        "Total $=170+68+222=460$ kJ.",
      ],
      answer: "460 kJ",
    },
    commonMistakes: [
      "Saying proteins contain only carbon, hydrogen and oxygen; they also contain nitrogen",
      "Confusing amino acids (proteins) with fatty acids (lipids)",
      "Believing that carbohydrates have more energy per gram than lipids",
    ],
    realLifeLink:
      "A plate of ugali (carbohydrate), beans (protein) and a little cooking oil (lipid) in a Kenyan home provides all three molecules in one meal.",
    diagrams: [
      moleculesTable,
      img(
        IMG.digestive,
        "The human digestive system",
        "Large food molecules are broken down in the digestive system.",
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Polymers",
      statement: "Large food molecules are polymers made of many monomers.",
    },
    {
      kind: "property",
      title: "Nitrogen",
      statement: "Proteins contain nitrogen; carbohydrates and lipids do not.",
    },
  ],
  questions: [
    vq({
      key: "bio10-chem-1",
      difficulty: "foundation",
      prompt: "What is the missing monomer (marked ?) in the table?",
      diagram: table(
        ["Molecule", "Monomer"],
        [
          ["Carbohydrate", "Glucose"],
          ["Protein", "?"],
          ["Lipid", "Glycerol and fatty acids"],
        ],
      ),
      answer: mcq(["Amino acid", "Fatty acid", "Glucose", "Starch"], 0),
      finalAnswer: "Amino acid",
      steps: [
        s(
          "Proteins are polymers of amino acids",
          "Building block of proteins.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-chem-2",
      difficulty: "foundation",
      prompt:
        "Name the element that is found in proteins but not in carbohydrates or lipids.",
      diagram: moleculesTable,
      answer: text("nitrogen", "n"),
      finalAnswer: "Nitrogen",
      steps: [s("Nitrogen", "Part of the amino group in amino acids.", "B1")],
    }),
    vq({
      key: "bio10-chem-3",
      difficulty: "standard",
      prompt: "Which two substances combine to form a lipid?",
      diagram: moleculesTable,
      answer: mcq(
        [
          "Glucose and amino acids",
          "Glycerol and fatty acids",
          "Starch and cellulose",
          "Amino acids and glycerol",
        ],
        1,
      ),
      finalAnswer: "Glycerol and fatty acids",
      steps: [
        s(
          "A lipid has one glycerol and three fatty acids",
          "Structure of fats and oils.",
          "B1",
        ),
        s("Glycerol and fatty acids", "Correct option.", "B1"),
      ],
    }),
    vq({
      key: "bio10-chem-4",
      difficulty: "standard",
      prompt:
        "Energy values are 17 kJ per g for carbohydrate and protein and 37 kJ per g for lipid. Calculate the energy in this snack.",
      diagram: table(
        ["Nutrient", "Mass in snack (g)", "Energy per g (kJ)"],
        [
          ["Carbohydrate", "10", "17"],
          ["Protein", "4", "17"],
          ["Lipid", "6", "37"],
        ],
      ),
      answer: num(460, "kJ"),
      finalAnswer: "460 kJ",
      steps: [
        s(
          "$10\\times17=170$; $4\\times17=68$; $6\\times37=222$",
          "Energy from each nutrient.",
          "M1 A1",
        ),
        s("$170+68+222=460$ kJ", "Add and include the unit.", "A1"),
      ],
    }),
    vq({
      key: "bio10-chem-5",
      difficulty: "standard",
      prompt:
        "Study the table of foods (approximate values per 100 g). Which food is the richest source of lipids?",
      diagram: table(
        ["Food", "Carbohydrate (g)", "Protein (g)", "Lipid (g)"],
        [
          ["Maize flour", "73", "9", "4"],
          ["Dried beans", "60", "22", "2"],
          ["Groundnuts", "16", "26", "49"],
        ],
      ),
      answer: mcq(
        ["Maize flour", "Dried beans", "Groundnuts", "They have equal amounts"],
        2,
      ),
      finalAnswer: "Groundnuts",
      steps: [
        s(
          "Groundnuts have 49 g of lipid, the highest value",
          "Compare the lipid column.",
          "B1",
        ),
        s("Groundnuts", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "bio10-chem-6",
      difficulty: "advanced",
      prompt: "Which statement about polysaccharides is correct?",
      diagram: moleculesTable,
      answer: mcq(
        [
          "Starch stores energy in animals and glycogen stores energy in plants",
          "Starch stores energy in plants, glycogen stores energy in animals, and both are made of glucose units",
          "Cellulose is made of amino acids and forms enzymes",
          "Polysaccharides are made of fatty acids",
        ],
        1,
      ),
      finalAnswer:
        "Starch stores energy in plants, glycogen stores energy in animals, and both are made of glucose units",
      steps: [
        s(
          "Starch is the plant store and glycogen is the animal store",
          "Storage polysaccharides.",
          "B1",
        ),
        s("Both are polymers of glucose", "Monomer is glucose.", "A1"),
      ],
    }),
  ],
});

const foodTestTable = table(
  ["Food test", "Reagent and method", "Positive result"],
  [
    ["Starch", "Add iodine solution", "Brown/yellow changes to blue-black"],
    [
      "Reducing sugar",
      "Add Benedict's solution and heat in a boiling water bath",
      "Blue changes to green, yellow, orange, then brick-red precipitate",
    ],
    [
      "Protein",
      "Add biuret reagent (sodium hydroxide, then dilute copper sulphate)",
      "Blue changes to purple (violet)",
    ],
    [
      "Lipid",
      "Shake with ethanol, then add water (emulsion test)",
      "Cloudy white emulsion forms",
    ],
  ],
  "Food tests and colour changes",
);

const unknownFoodNet = net(
  "Identifying an unknown food solution (starch, glucose, protein or oil)",
  [
    ["t1", "Iodine: blue-black?", 0.22, 0.08, "testTube", "decision"],
    ["r1", "Starch", 0.8, 0.08, "wheat", "result"],
    ["t2", "Benedict's: brick-red?", 0.22, 0.38, "beaker", "decision"],
    ["r2", "Glucose (reducing sugar)", 0.8, 0.38, "droplet", "result"],
    ["t3", "Biuret: purple?", 0.22, 0.68, "testTube", "decision"],
    ["r3", "Protein", 0.8, 0.68, "bean", "result"],
    ["r4", "Lipid (oil)", 0.22, 0.95, "droplets", "result"],
  ],
  [
    ["t1", "r1", "Yes"],
    ["t1", "t2", "No"],
    ["t2", "r2", "Yes"],
    ["t2", "t3", "No"],
    ["t3", "r3", "Yes"],
    ["t3", "r4", "No"],
  ],
  [
    [
      "Test with iodine",
      "A blue-black colour shows starch. If not, go to the next test.",
    ],
    [
      "Test with Benedict's solution",
      "Heat in a boiling water bath. A brick-red precipitate shows a reducing sugar.",
    ],
    ["Test with biuret", "A purple colour shows protein."],
    [
      "Eliminate",
      "If the sample is one of the four and all three tests are negative, it is the lipid; confirm with the ethanol emulsion test.",
    ],
  ],
  {
    aspect: 1.1,
    caption:
      "A decision tree works when the unknown is known to be only one of these four foods.",
  },
);

const foodTestsConcept = makeConcept({
  slug: "food-tests",
  title: "Food tests",
  summary:
    "Carry out food tests for starch, reducing sugars, proteins and lipids and interpret the colour changes.",
  lesson: {
    objectives: [
      "Describe tests for starch, reducing sugars, proteins and lipids",
      "State the colour changes for positive and negative results",
      "Use test results to identify an unknown food",
    ],
    explanation: [
      "Food tests use chemical reagents that change colour when a particular nutrient is present. The food must first be crushed and mixed with water, or the solid tested directly for starch. Always report both the reagent used and the colour change observed, because marks are given for both.",
      "For starch, add a few drops of iodine solution. It stays brown or yellow when starch is absent and turns blue-black when starch is present. For reducing sugars such as glucose, add Benedict's solution and heat in a boiling water bath for several minutes. The blue colour changes to green, then yellow, orange and finally a brick-red precipitate; the more sugar present, the redder the result. If the blue colour stays, no reducing sugar is present.",
      "For protein, use the biuret test: add sodium hydroxide and then a few drops of dilute copper sulphate solution. A purple (violet) colour shows protein, while the solution stays blue if protein is absent. For lipids, use the ethanol emulsion test: shake the sample with ethanol, then pour the clear liquid into water. A cloudy white emulsion shows a lipid, but the mixture stays clear if no lipid is present.",
      "To identify an unknown food, carry out all the tests and record the results. A food can contain more than one nutrient: milk gives a positive biuret and emulsion test. Safety matters: wear safety goggles, heat test tubes in a water bath rather than over a naked flame, and point the mouth of a heated tube away from people.",
    ],
    keyFacts: [
      { title: "Starch", statement: "Iodine solution: brown to blue-black." },
      {
        title: "Reducing sugar",
        statement:
          "Benedict's solution, heated: blue to green, yellow, orange, brick-red.",
      },
      {
        title: "Protein and lipid",
        statement:
          "Biuret: blue to purple. Ethanol emulsion: clear to cloudy white.",
      },
    ],
    workedExample: {
      problem:
        "A food extract is heated with Benedict's solution and turns from blue to orange. A second sample gives a blue-black colour with iodine. State the nutrient in each.",
      diagram: foodTestTable,
      steps: [
        "Blue to orange with Benedict's solution after heating shows a reducing sugar.",
        "Blue-black with iodine shows starch.",
      ],
      answer: "First: reducing sugar. Second: starch",
    },
    commonMistakes: [
      "Forgetting to heat when using Benedict's solution",
      "Writing 'it changes colour' instead of the exact colour change",
      "Stating that the biuret test gives a brick-red result",
    ],
    realLifeLink:
      "A food technologist at a Nairobi dairy tests milk for protein and fat, and a nurse in a clinic tests urine for glucose using a reducing sugar test strip.",
    diagrams: [foodTestTable, unknownFoodNet],
  },
  principles: [
    {
      kind: "principle",
      title: "Report the colour change",
      statement: "Always state the colour before and after the test.",
    },
    {
      kind: "principle",
      title: "Heat for Benedict's",
      statement:
        "Benedict's solution gives a coloured precipitate only when heated.",
    },
  ],
  questions: [
    vq({
      key: "bio10-chem-7",
      difficulty: "foundation",
      prompt:
        "What colour is a positive iodine test for starch (the cell marked ?)",
      diagram: table(
        ["Food test", "Reagent", "Positive result"],
        [
          ["Starch", "Iodine solution", "?"],
          ["Protein", "Biuret", "Purple"],
        ],
      ),
      answer: mcq(["Brick-red", "Blue-black", "Purple", "Cloudy white"], 1),
      finalAnswer: "Blue-black",
      steps: [s("Iodine turns blue-black with starch", "Positive test.", "B1")],
    }),
    vq({
      key: "bio10-chem-8",
      difficulty: "foundation",
      prompt: "Name the reagent used to test for reducing sugars.",
      diagram: foodTestTable,
      answer: text(
        "benedict's solution",
        "benedicts solution",
        "benedict's",
        "benedicts",
        "benedict solution",
        "benedict's reagent",
      ),
      finalAnswer: "Benedict's solution",
      steps: [s("Benedict's solution", "It is heated with the sample.", "B1")],
    }),
    vq({
      key: "bio10-chem-9",
      difficulty: "standard",
      prompt:
        "A food extract turns brick-red when heated with Benedict's solution. What does this show?",
      diagram: foodTestTable,
      answer: mcq(
        [
          "Starch is present",
          "A reducing sugar is present",
          "Protein is present",
          "A lipid is present",
        ],
        1,
      ),
      finalAnswer: "A reducing sugar is present",
      steps: [
        s(
          "Brick-red precipitate is the positive result",
          "Benedict's test.",
          "B1",
        ),
        s("Reducing sugar", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "bio10-chem-10",
      difficulty: "standard",
      prompt:
        "The flow chart shows the Benedict's test. What is the missing step (marked ?)?",
      diagram: flow("Benedict's test for reducing sugars", [
        ["Put 2 cm³ of food solution in a test tube", "Use a clean tube."],
        ["Add an equal volume of Benedict's solution", "The mixture is blue."],
        ["?"],
        ["Observe the colour", "Compare with the colour chart."],
      ]),
      answer: mcq(
        [
          "Heat in a boiling water bath for 2 to 5 minutes",
          "Add iodine solution",
          "Cool in ice",
          "Add ethanol and shake",
        ],
        0,
      ),
      finalAnswer: "Heat in a boiling water bath for 2 to 5 minutes",
      steps: [
        s(
          "Benedict's solution reacts with reducing sugar only on heating",
          "The test needs heat.",
          "B1",
        ),
        s("A water bath is used", "Safer than a flame.", "B1"),
      ],
    }),
    vq({
      key: "bio10-chem-11",
      difficulty: "standard",
      prompt:
        "An unknown solution is known to be starch, glucose, protein or oil. It gives a brown colour with iodine, stays blue with Benedict's solution after heating, and stays blue with biuret. Use the decision tree to identify it.",
      diagram: unknownFoodNet,
      answer: mcq(["Starch", "Glucose", "Protein", "Lipid (oil)"], 3),
      finalAnswer: "Lipid (oil)",
      steps: [
        s(
          "Iodine negative, so not starch",
          "Follow No at the first test.",
          "B1",
        ),
        s(
          "Benedict's and biuret negative, so not glucose or protein",
          "Follow No at the next tests.",
          "B1",
        ),
        s("The remaining food is the oil", "Elimination.", "A1"),
      ],
    }),
    vq({
      key: "bio10-chem-12",
      difficulty: "advanced",
      prompt:
        "A learner heated a food sample with Benedict's solution for only 10 seconds. It stayed blue and she concluded that no reducing sugar was present. Why may her conclusion be wrong?",
      diagram: foodTestTable,
      answer: mcq(
        [
          "Benedict's solution is always blue",
          "The heating time was too short, since the mixture must be heated in a boiling water bath for several minutes",
          "Benedict's solution only tests for starch",
          "She should have added iodine instead",
        ],
        1,
      ),
      finalAnswer:
        "The heating time was too short, since the mixture must be heated in a boiling water bath for several minutes",
      steps: [
        s(
          "The reaction needs enough heating time",
          "At least a few minutes in boiling water.",
          "B1",
        ),
        s(
          "A negative result after short heating is not reliable",
          "Repeat the test.",
          "A1",
        ),
      ],
    }),
  ],
});

const lockAndKeyFlow = flow(
  "How an enzyme works: the lock-and-key model",
  [
    [
      "Substrate meets the active site",
      "The substrate has a shape that is complementary to the active site of its enzyme.",
      "search",
    ],
    [
      "Enzyme-substrate complex forms",
      "The substrate fits into the active site like a key in a lock.",
      "cog",
    ],
    [
      "The reaction takes place",
      "The enzyme lowers the energy needed, and the substrate is broken down or joined to another.",
      "zap",
    ],
    [
      "Products are released",
      "The products leave the active site.",
      "droplets",
    ],
    [
      "Enzyme is ready to be used again",
      "The enzyme is unchanged, so a small amount can act on a lot of substrate.",
      "recycle",
    ],
  ],
  {
    caption:
      "Only a substrate with a matching shape fits the active site, so each enzyme is specific.",
  },
);

const enzymesConcept = makeConcept({
  slug: "enzymes",
  title: "Enzymes",
  summary:
    "Describe the properties of enzymes, the lock-and-key model, and the effect of temperature and pH, including denaturation.",
  lesson: {
    objectives: [
      "Define an enzyme and state its properties",
      "Explain the lock-and-key model of enzyme action",
      "Describe the effect of temperature and pH on enzyme activity and explain denaturation",
    ],
    explanation: [
      "An enzyme is a protein that acts as a biological catalyst: it speeds up a chemical reaction without being used up. Enzymes are needed because reactions in cells would otherwise be too slow to sustain life. Enzymes are specific, working on only one kind of substrate, and a small amount can be used again and again. Their names often end in -ase: amylase digests starch, protease digests proteins and lipase digests lipids.",
      "In the lock-and-key model, the enzyme has a special region called the active site. The substrate has a complementary shape and fits into the active site like a key in a lock, forming an enzyme-substrate complex. The reaction occurs, the products are released and the enzyme is free to work again. This explains why each enzyme is specific to one substrate.",
      "Temperature affects enzyme activity. At low temperatures the molecules have little energy, so collisions are few and the reaction is slow. As the temperature rises, the rate increases to the optimum temperature, about 37 °C for human enzymes such as amylase. Above about 45 °C the enzyme loses its shape: this is denaturation. The active site no longer fits the substrate, and the change is permanent, so cooling does not restore activity.",
      "pH also affects enzymes. Each enzyme has an optimum pH: salivary amylase works best at about pH 7, pepsin in the stomach at pH 2, and lipase in the small intestine at about pH 8. Extreme pH changes the shape of the active site, so activity falls and the enzyme may be denatured. Enzymes are used in many ways, for example papain from pawpaw softens meat and enzymes in washing powders break down stains.",
    ],
    keyFacts: [
      {
        title: "Enzymes",
        statement:
          "Protein biological catalysts that are specific and are not used up.",
      },
      {
        title: "Lock-and-key",
        statement:
          "The substrate fits the active site to form an enzyme-substrate complex.",
      },
      {
        title: "Denaturation",
        statement:
          "Permanent loss of the enzyme's shape by high temperature or extreme pH.",
      },
    ],
    workedExample: {
      problem:
        "Amylase (optimum 37 °C) is kept at 60 °C and added to starch solution. Starch is not digested. Explain.",
      diagram: sim(
        {
          kind: "enzyme",
          variable: "temperature",
          value: 60,
          optimum: 37,
          enzymeName: "Amylase",
        },
        { interactive: false },
      ),
      steps: [
        "60 °C is well above the optimum temperature of 37 °C.",
        "The high temperature changes the shape of the active site: the enzyme is denatured.",
        "The starch no longer fits the active site, so no reaction occurs.",
      ],
      answer:
        "Amylase is denatured at 60 °C so the starch cannot fit the active site",
    },
    commonMistakes: [
      "Saying that high temperature 'kills' enzymes; they are not alive, they are denatured",
      "Thinking that enzymes are used up in the reaction",
      "Stating that cooling a denatured enzyme restores its activity",
    ],
    realLifeLink:
      "When you chew ugali for a long time it begins to taste sweet because salivary amylase breaks starch into sugar, and pawpaw juice rubbed on tough meat tenderises it.",
    diagrams: [
      sim(
        {
          kind: "enzyme",
          variable: "temperature",
          value: 37,
          optimum: 37,
          enzymeName: "Amylase",
        },
        {
          caption: "Change the temperature and watch the activity of amylase.",
        },
      ),
      sim(
        {
          kind: "enzyme",
          variable: "pH",
          value: 2,
          optimum: 2,
          enzymeName: "Pepsin",
        },
        { caption: "Pepsin works best in the acid conditions of the stomach." },
      ),
      lockAndKeyFlow,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Enzyme",
      statement: "A biological catalyst made of protein.",
    },
    {
      kind: "principle",
      title: "Optimum conditions",
      statement:
        "Each enzyme works best at its own optimum temperature and pH.",
    },
  ],
  questions: [
    vq({
      key: "bio10-chem-13",
      difficulty: "foundation",
      prompt:
        "The flow chart shows the lock-and-key model. What is the missing step (marked ?)?",
      diagram: flow("Lock-and-key model", [
        ["Substrate meets the active site", "The shapes are complementary."],
        ["?"],
        ["The reaction takes place", "The substrate is changed."],
        ["Products are released", "The enzyme is free to work again."],
      ]),
      answer: mcq(
        [
          "The enzyme-substrate complex forms",
          "The enzyme is destroyed",
          "The substrate is denatured",
          "The enzyme becomes the product",
        ],
        0,
      ),
      finalAnswer: "The enzyme-substrate complex forms",
      steps: [
        s(
          "The substrate fits into the active site",
          "Complex forms before the reaction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-chem-14",
      difficulty: "foundation",
      prompt:
        "What is the name for the permanent change in shape of an enzyme's active site caused by high temperature?",
      diagram: enzymeQ("temperature", 65, 37, "Amylase"),
      answer: text("denaturation", "denatured", "denature", "denaturing"),
      finalAnswer: "Denaturation",
      steps: [s("Denaturation", "The active site loses its shape.", "B1")],
    }),
    vq({
      key: "bio10-chem-15",
      difficulty: "standard",
      prompt:
        "The diagram shows amylase (optimum temperature 37 °C) at 60 °C. Which statement best describes the activity of the enzyme?",
      diagram: enzymeQ("temperature", 60, 37, "Amylase"),
      answer: mcq(
        [
          "Fastest activity, because the temperature is high",
          "No activity, because the enzyme is denatured",
          "Slow activity, because the temperature is too low",
          "The enzyme becomes a substrate",
        ],
        1,
      ),
      finalAnswer: "No activity, because the enzyme is denatured",
      steps: [
        s(
          "60 °C is far above the optimum of 37 °C",
          "Read the temperature.",
          "B1",
        ),
        s(
          "The active site is denatured, so there is no reaction",
          "Explanation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "bio10-chem-16",
      difficulty: "standard",
      prompt:
        "Pepsin has an optimum pH of 2. The diagram shows pepsin in a solution of pH 7. Which statement is correct?",
      diagram: enzymeQ("pH", 7, 2, "Pepsin"),
      answer: mcq(
        [
          "Pepsin works at its maximum rate",
          "Pepsin activity is very low because the pH is far from the optimum",
          "Pepsin works better than at pH 2",
          "Pepsin turns into amylase",
        ],
        1,
      ),
      finalAnswer:
        "Pepsin activity is very low because the pH is far from the optimum",
      steps: [
        s(
          "pH 7 is far from the optimum pH 2",
          "Compare with the optimum.",
          "B1",
        ),
        s("The active site shape changes, so activity falls", "Reason.", "A1"),
      ],
    }),
    vq({
      key: "bio10-chem-17",
      difficulty: "standard",
      prompt:
        "The graph shows the rate of starch digestion by an enzyme at different temperatures. What is the optimum temperature in °C?",
      diagram: line(
        ["10", "20", "30", "37", "45", "60"],
        [2, 5, 9, 12, 6, 0],
        "Temperature (°C)",
        "Rate of starch digestion (arbitrary units)",
      ),
      answer: num(37, "°C"),
      finalAnswer: "37 °C",
      steps: [
        s(
          "The highest rate (12 units) occurs at 37 °C",
          "Read the peak of the graph.",
          "B1",
        ),
        s("Optimum temperature = 37 °C", "Include the unit.", "A1"),
      ],
    }),
    vq({
      key: "bio10-chem-18",
      difficulty: "advanced",
      prompt:
        "A learner boiled a sample of amylase, cooled it to 37 °C and added it to starch solution. The starch was not digested. Which explanation is correct?",
      diagram: enzymeQ("temperature", 70, 37, "Amylase"),
      answer: mcq(
        [
          "The amylase was too cold",
          "Boiling denatured the amylase permanently, so cooling did not restore its shape",
          "Boiling made more active sites",
          "Starch cannot be digested by any enzyme",
        ],
        1,
      ),
      finalAnswer:
        "Boiling denatured the amylase permanently, so cooling did not restore its shape",
      steps: [
        s(
          "Boiling is far above the optimum temperature",
          "The active site is denatured.",
          "B1",
        ),
        s(
          "Denaturation is permanent",
          "Cooling does not restore the shape.",
          "A1",
        ),
      ],
    }),
  ],
});

const chemicalsSubStrand: SubStrandSeed = {
  slug: "chemicals-of-life",
  title: "Chemicals of Life",
  description:
    "Carbohydrates, proteins and lipids, food tests, and enzymes with the effect of temperature and pH.",
  concepts: [moleculesConcept, foodTestsConcept, enzymesConcept],
};

export const cellBiology: StrandSeed = {
  slug: "cell-biology-and-biodiversity",
  title: "Cell Biology and Biodiversity",
  subStrands: [
    introSubStrand,
    investigationsSubStrand,
    cellSubStrand,
    chemicalsSubStrand,
  ],
};
