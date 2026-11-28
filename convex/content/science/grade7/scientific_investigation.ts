import type { StrandSeed } from "../../types.ts";
import { IMG, flow, img, makeConcept, s, table, vq } from "../_helpers.ts";

/* KICD Grade 7 Integrated Science, Strand 1.0: Scientific Investigation. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const branchesTable = table(
  ["Branch", "What it studies", "Example topic"],
  [
    [
      "Biology",
      "Living things and their environment",
      "How a maize plant grows",
    ],
    ["Chemistry", "Matter, its properties and changes", "Why iron rusts"],
    [
      "Physics",
      "Energy, forces and motion",
      "How a solar panel gives electricity",
    ],
  ],
  "Branches of Integrated Science",
);

const careersTable = table(
  ["Career", "Main branch of science used"],
  [
    ["Veterinary doctor", "Biology"],
    ["Pharmacist", "Chemistry"],
    ["Electrical engineer", "?"],
    ["Medical laboratory technologist", "Biology and chemistry"],
  ],
  "Careers and the science behind them",
);

const methodFlow = flow(
  "The scientific method",
  [
    [
      "Observe",
      "You notice something with your senses, for example that plants near a window grow taller. Careful observation gives you a problem to study.",
    ],
    [
      "Ask a question",
      "You turn the observation into a clear question, such as: does light make plants grow taller?",
    ],
    [
      "Form a hypothesis",
      "You make a testable guess that answers the question, for example: plants given more light grow taller.",
    ],
    [
      "Carry out an experiment",
      "You test the hypothesis fairly. You change only one factor and keep all the others the same.",
    ],
    [
      "Record results",
      "You write down measurements in a table, with units, as you get them.",
    ],
    [
      "Analyse results",
      "You look for patterns in the table or graph and calculate averages where needed.",
    ],
    [
      "Draw a conclusion",
      "You decide whether the results support or do not support the hypothesis.",
    ],
    [
      "Communicate",
      "You share your findings by a report, a talk or a science fair so that others can check them.",
    ],
  ],
  { caption: "The steps of the scientific method in order." },
);

const methodFlowMissing = flow(
  "Part of the scientific method",
  [
    ["Observe"],
    ["Ask a question"],
    ["Form a hypothesis"],
    ["?"],
    ["Record results"],
    ["Analyse results"],
  ],
  { caption: "One step has been replaced by a question mark." },
);

const methodFlowShort = flow("Steps of the scientific method", [
  ["Observe"],
  ["Ask a question"],
  ["Form a hypothesis"],
  ["Carry out an experiment"],
  ["Record results"],
  ["Analyse results"],
  ["?"],
  ["Communicate"],
]);

const plantTable = table(
  ["Plant", "Fertiliser (g)", "Water (ml per day)", "Light"],
  [
    ["A", "0", "100", "Full sunlight"],
    ["B", "5", "100", "Full sunlight"],
    ["C", "10", "100", "Full sunlight"],
  ],
  "Fertiliser experiment",
  "Three bean plants of the same kind were grown in the same type of soil.",
);

const seedlingTable = table(
  ["Seedling", "Height after 10 days (cm)"],
  [
    ["1", "12"],
    ["2", "15"],
    ["3", "14"],
    ["4", "16"],
    ["5", "13"],
  ],
  "Seedling heights",
  "Five seedlings grown in sunlight at a school garden.",
);

const rulesFlow = flow(
  "Working safely in the laboratory",
  [
    [
      "Enter calmly",
      "Walk into the laboratory without running or pushing, because wet floors, glass and chemicals make falls dangerous.",
    ],
    [
      "Listen to instructions",
      "Listen to your teacher and read the procedure first, so you know what to do and which hazards to expect.",
    ],
    [
      "Wear protective clothing",
      "Put on a lab coat and goggles, and tie back long hair. This protects your eyes, skin and clothes from splashes and flames.",
    ],
    [
      "Do the experiment",
      "Follow the steps exactly, handle chemicals and apparatus carefully and never taste or sniff chemicals directly.",
    ],
    [
      "Clean up",
      "Wash the apparatus, wipe the bench and return everything to its place. Dispose of waste as your teacher directs.",
    ],
    [
      "Wash your hands",
      "Wash with soap and water before leaving, to remove any chemicals that may be on your skin.",
    ],
  ],
  { caption: "A safe order of work in a school laboratory." },
);

const rulesFlowMissing = flow("Safe working order", [
  ["Enter calmly"],
  ["Listen to instructions"],
  ["?"],
  ["Do the experiment"],
  ["Clean up"],
]);

const hazardTable = table(
  ["Symbol shown", "Hazard", "Meaning", "Example"],
  [
    ["Flame", "Flammable", "Catches fire easily", "Ethanol, methylated spirit"],
    [
      "Liquid eating into a hand and a metal bar",
      "Corrosive",
      "Burns skin and eats away materials",
      "Strong acids and alkalis",
    ],
    [
      "Skull and crossbones",
      "Toxic",
      "Can poison or kill if swallowed, breathed in or touched",
      "Mercury, lead compounds",
    ],
    [
      "Exploding bomb",
      "Explosive",
      "Can blow up when heated, hit or shaken",
      "Fireworks, some gases",
    ],
    [
      "Circle with a flame above it",
      "Oxidising",
      "Helps other materials to burn fiercely",
      "Oxygen, some bleaches",
    ],
    [
      "Radiation trefoil",
      "Radioactive",
      "Gives out harmful radiation",
      "Uranium",
    ],
    [
      "Exclamation mark",
      "Harmful or irritant",
      "Less serious damage, such as skin rash",
      "Household bleach, some cleaners",
    ],
  ],
  "Hazard symbols",
);

const hazardQuizTable = table(
  ["Symbol shown", "Hazard"],
  [
    ["Flame", "?"],
    ["Skull and crossbones", "Toxic"],
    ["Exploding bomb", "Explosive"],
  ],
  "Hazard symbols",
);

const firstAidTable = table(
  ["Accident", "First aid"],
  [
    [
      "Burn",
      "Cool under running water for 10 minutes, then cover with a clean dressing",
    ],
    ["Cut", "Press a clean cloth on the wound to stop bleeding, then cover it"],
    [
      "Swallowed chemical",
      "Rinse the mouth, do not make the person vomit, get medical help and tell what was swallowed",
    ],
    [
      "Chemical in the eye",
      "Rinse the eye with clean running water for at least 10 minutes and get medical help",
    ],
  ],
  "First aid for common laboratory accidents",
);

const burnFlow = flow(
  "First aid for a chemical burn on the skin",
  [
    [
      "Move away from the chemical",
      "Stop the burning by getting the person away from the spill, so that no more of the chemical touches the skin.",
    ],
    [
      "Remove wet clothing",
      "Take off clothing or jewellery covered in chemical, carefully, because it holds the chemical against the skin.",
    ],
    [
      "Rinse with running water",
      "Hold the burnt area under plenty of cool running water for at least 10 minutes. This washes the chemical off and cools the skin.",
    ],
    [
      "Cover loosely",
      "Cover the burn with a clean, non-stick dressing or clean cloth to keep out germs. Do not burst blisters or apply oil or creams.",
    ],
    [
      "Get medical help",
      "Tell the teacher and take the person to a health worker, especially if the burn is large or deep.",
    ],
  ],
  { caption: "Steps of first aid for a chemical burn." },
);

const burnFlowMissing = flow("Chemical burn first aid", [
  ["Move away from the chemical"],
  ["Remove wet clothing"],
  ["?"],
  ["Cover loosely"],
  ["Get medical help"],
]);

const burnerPartsTable = table(
  ["Part", "Job"],
  [
    ["Base", "Keeps the burner steady"],
    ["Gas inlet", "Where the gas tube is attached"],
    [
      "Air hole (collar)",
      "Lets air into the barrel; it is opened or closed by turning the collar",
    ],
    ["Barrel (chimney)", "Gas and air mix as they rise up this tube"],
  ],
  "Parts of a Bunsen burner",
);

const flameTable = table(
  ["Feature", "Luminous flame", "Non-luminous flame"],
  [
    ["Air hole", "Closed", "Open"],
    ["Colour", "Yellow and bright", "Blue"],
    ["Soot", "Leaves black soot", "No soot"],
    ["Heat", "Cooler", "Hotter"],
    ["Use", "Safety flame, easy to see", "Heating"],
  ],
  "Luminous and non-luminous flames",
);

const flameQuestionTable = table(
  ["Feature", "Flame P", "Flame Q"],
  [
    ["Colour", "Yellow", "Blue"],
    ["Soot on a test tube", "Yes", "No"],
    ["Air hole", "Closed", "Open"],
  ],
  "Two Bunsen burner flames",
);

const lightingFlow = flow(
  "Lighting a Bunsen burner safely",
  [
    [
      "Check the tubing",
      "Check that the rubber tube is firmly joined to the gas tap and the burner and has no cracks, so that gas cannot leak.",
    ],
    [
      "Close the air hole",
      "Turn the collar so that the air hole is shut. The flame will then be a safe, visible yellow flame.",
    ],
    [
      "Strike a lit match",
      "Light a match and hold it at the top of the barrel before the gas is turned on, so that gas does not collect.",
    ],
    [
      "Turn on the gas and light",
      "Open the gas tap and the gas lights at once. Keep your face and hair well away from the burner.",
    ],
    [
      "Open the air hole",
      "Turn the collar slowly until the flame turns blue. The air makes the gas burn completely, giving a hot flame.",
    ],
  ],
  { caption: "How to light a Bunsen burner and get a non-luminous flame." },
);

const lightingFlowMissing = flow("Lighting a Bunsen burner", [
  ["Check the tubing"],
  ["Close the air hole"],
  ["Strike a lit match"],
  ["?"],
  ["Open the air hole"],
]);

const cylinderFlow = flow(
  "Reading the volume of a liquid in a measuring cylinder",
  [
    [
      "Stand it on a flat surface",
      "Place the measuring cylinder on a level bench so that the liquid surface is level and not tilted.",
    ],
    [
      "Pour in the liquid",
      "Pour carefully until the liquid is near the mark you need. Use a dropper for the last few drops.",
    ],
    [
      "Bring your eye level",
      "Put your eye at the same height as the liquid surface. Looking from above or below gives a wrong reading (parallax error).",
    ],
    [
      "Read the meniscus",
      "The liquid surface is curved. For water, read the bottom of the curve (the meniscus) against the scale.",
    ],
    [
      "Record with units",
      "Write the reading with its unit, such as 45 cm3 or 45 ml.",
    ],
  ],
  { caption: "Steps for an accurate volume reading." },
);

const cylinderFlowMissing = flow("Reading a measuring cylinder", [
  ["Stand it on a flat surface"],
  ["Pour in the liquid"],
  ["?"],
  ["Read the meniscus"],
  ["Record with units"],
]);

const microscopeFlow = flow(
  "Focusing a light microscope",
  [
    [
      "Lowest power first",
      "Turn the revolving nosepiece to the shortest objective lens, which is the easiest to focus and does not touch the slide.",
    ],
    [
      "Place the slide on the stage",
      "Put the slide over the hole in the stage and hold it with the clips so that the specimen is above the light.",
    ],
    [
      "Lower the lens from the side",
      "Look from the side and use the coarse focus to bring the lens close to the slide without touching it.",
    ],
    [
      "Focus while looking in",
      "Look through the eyepiece and slowly raise the lens with the coarse focus until the image appears, then sharpen with the fine focus.",
    ],
    [
      "Change to higher power",
      "Turn to a longer objective lens and focus using only the fine focus, to avoid breaking the slide.",
    ],
  ],
  { caption: "Steps of focusing a light microscope." },
);

const instrumentsTable = table(
  ["Instrument", "Measures", "Unit"],
  [
    ["Measuring cylinder", "Volume of liquid", "cm3 or ml"],
    ["Thermometer", "Temperature", "degrees Celsius"],
    ["Beam or electronic balance", "Mass", "g or kg"],
    ["Stopwatch", "Time", "seconds"],
    ["Metre rule", "Length", "cm or m"],
  ],
  "Measuring instruments",
);

const heatingTable = table(
  ["Apparatus", "Use"],
  [
    ["Tripod stand", "Holds a gauze and containers above a burner"],
    ["Wire gauze", "Spreads the heat evenly under a beaker or flask"],
    ["Test tube holder", "Holds a hot test tube"],
    ["Spirit lamp", "A simple burner that uses methylated spirit"],
  ],
  "Heating apparatus",
);

const magnificationTable = table(
  ["Eyepiece lens", "Objective lens", "Total magnification"],
  [
    ["10 times", "4 times", "40 times"],
    ["10 times", "10 times", "100 times"],
    ["10 times", "40 times", "?"],
  ],
  "Magnification of a light microscope",
);

/* ------------------------------------------------------------------ */
/* 1. What is Integrated Science                                      */
/* ------------------------------------------------------------------ */

const whatIs = makeConcept({
  slug: "what-is-integrated-science",
  title: "What is Integrated Science?",
  summary:
    "Learn the three branches of Integrated Science, why science is important and the careers it leads to.",
  lesson: {
    objectives: [
      "Define Integrated Science and name its three main components",
      "Explain the importance of science in everyday life",
      "Identify careers related to biology, chemistry and physics",
    ],
    explanation: [
      "Science is the study of the world around us by observing, questioning and testing. Integrated Science joins biology, chemistry and physics so that we can see how they work together to explain one problem.",
      "Biology is the study of living things, such as plants, animals and people. Chemistry is the study of matter, its properties and how it changes. Physics is the study of energy, forces and motion. A single topic often needs all three: to give a town clean water we need biology (to understand germs), chemistry (to treat the water) and physics (to pump it).",
      "Science is important because it helps us to produce food, treat diseases, make useful materials, generate power and protect the environment. In Kenya, science helps farmers in Nyeri to control crop pests, doctors in Kisumu to treat malaria, and engineers to build the Standard Gauge Railway.",
      "Many careers use science. Doctors, nurses, veterinary officers and agricultural officers use biology. Pharmacists, laboratory technologists and chemical engineers use chemistry. Electricians, pilots and civil engineers use physics. Studying Integrated Science well in Grade 7 opens the door to these careers.",
    ],
    keyFacts: [
      {
        title: "Biology",
        statement: "The study of living things and their environment.",
      },
      {
        title: "Chemistry",
        statement: "The study of matter, its properties and its changes.",
      },
      {
        title: "Physics",
        statement: "The study of energy, forces and motion.",
      },
    ],
    workedExample: {
      problem:
        "A farmer notices that her maize leaves are yellow. Which branches of science could help her find the cause and the solution?",
      diagram: branchesTable,
      steps: [
        "Biology: the leaves may be attacked by pests or disease, or the plant may be unable to make food.",
        "Chemistry: the soil may lack nutrients, and a suitable fertiliser can be chosen.",
        "Physics: an irrigation pump or sprinkler can supply water.",
      ],
      answer: "All three branches: biology, chemistry and physics.",
    },
    commonMistakes: [
      "Thinking each branch works alone; most real problems need all three",
      "Saying chemistry is only about experiments in test tubes; it covers all kinds of matter, including food and soil",
      "Confusing physics with the study of living things",
    ],
    realLifeLink:
      "A matatu engine (physics), the fuel it burns (chemistry) and the health of its passengers (biology) show how the branches meet in daily life in Nairobi.",
    diagrams: [branchesTable, careersTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Integrated Science",
      statement:
        "The study that combines biology, chemistry and physics to explain the world around us.",
    },
    {
      kind: "definition",
      title: "Science",
      statement:
        "The systematic study of the natural world by observation and experiment.",
    },
  ],
  questions: [
    vq({
      key: "sci7-intro-1",
      difficulty: "foundation",
      prompt: "Which of these is NOT a component of Integrated Science?",
      answer: mcq(["Biology", "Chemistry", "Physics", "Geography"], 3),
      finalAnswer: "Geography",
      steps: [
        s(
          "Biology, chemistry and physics are the components",
          "Geography is a social science, not part of Integrated Science.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-intro-2",
      difficulty: "foundation",
      prompt: "Name the branch of science that studies living things.",
      answer: { type: "text", accepted: ["biology"] },
      finalAnswer: "Biology",
      steps: [
        s(
          "Biology",
          "Bio means life; biology is the study of living things.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-intro-3",
      difficulty: "standard",
      prompt:
        "A student wants to find out why an iron nail rusts. Which branch of science is mostly used?",
      answer: mcq(["Biology", "Chemistry", "Physics", "Mathematics"], 1),
      finalAnswer: "Chemistry",
      steps: [
        s(
          "Rusting changes iron into a new substance",
          "Changes in matter are studied in chemistry.",
          "M1",
        ),
        s("Chemistry", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-intro-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which branch of science does an electrical engineer mainly use?",
      diagram: careersTable,
      answer: mcq(["Physics", "Biology", "Chemistry", "Geography"], 0),
      finalAnswer: "Physics",
      steps: [
        s(
          "Electrical engineers work with electricity and energy",
          "Energy is studied in physics.",
          "M1",
        ),
        s("Physics", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-intro-5",
      difficulty: "standard",
      prompt:
        "A student explains how a solar panel in a school in Turkana gives electricity. Which branch of science is the student mainly using?",
      answer: { type: "text", accepted: ["physics"] },
      finalAnswer: "Physics",
      steps: [
        s(
          "Solar panels change light energy into electrical energy",
          "Energy changes are studied in physics.",
          "M1",
        ),
        s("Physics", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-intro-6",
      difficulty: "advanced",
      prompt:
        "A town wants to provide safe drinking water from a river. Which statement best shows why this is a problem of Integrated Science?",
      answer: mcq(
        [
          "Only chemistry is needed to remove germs",
          "Only physics is needed because water flows",
          "It needs biology for germs, chemistry for treatment and physics for pumping",
          "It needs no science because water is natural",
        ],
        2,
      ),
      finalAnswer:
        "It needs biology for germs, chemistry for treatment and physics for pumping",
      steps: [
        s(
          "Germs in water are living things (biology)",
          "Disease-causing organisms must be understood.",
          "M1",
        ),
        s(
          "Treatment with chemicals (chemistry) and pumping (physics)",
          "All three branches work together.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. The scientific method                                           */
/* ------------------------------------------------------------------ */

const method = makeConcept({
  slug: "the-scientific-method",
  title: "The scientific method",
  summary:
    "Follow the steps scientists use to investigate a problem, from observing to communicating findings.",
  lesson: {
    objectives: [
      "List the steps of the scientific method in order",
      "Write a hypothesis and identify the variable that is changed",
      "Record, analyse and communicate results of an investigation",
    ],
    explanation: [
      "The scientific method is an organised way of finding answers to questions. It starts with an observation, which is something noticed using the senses. The observation leads to a question and a hypothesis, which is a testable guess that can be proved right or wrong.",
      "The hypothesis is tested in an experiment. In a fair test only one factor, the variable, is changed on purpose, while all other factors are kept the same. For example, to test whether fertiliser makes beans grow taller, we change the amount of fertiliser and keep the soil, water and light the same.",
      "Results are recorded in a table with units. We then analyse them by looking for patterns or by working out an average (mean = total of values divided by the number of values). The conclusion says whether the results support the hypothesis. A hypothesis that is not supported is not a failure: it teaches us something new.",
      "Finally scientists communicate their findings so that others can check and use them. In schools this can be through a written report, a talk, or the Kenya Science and Engineering Fair.",
    ],
    keyFacts: [
      {
        title: "Hypothesis",
        statement: "A testable guess that explains an observation.",
      },
      {
        title: "Fair test",
        statement:
          "Change only one variable and keep all other factors the same.",
      },
      {
        title: "Mean",
        statement: "Total of the values divided by the number of values.",
      },
    ],
    workedExample: {
      problem:
        "Five seedlings had heights of 12, 15, 14, 16 and 13 cm. Find the mean height.",
      diagram: seedlingTable,
      steps: [
        "Add the heights: 12 + 15 + 14 + 16 + 13 = 70 cm.",
        "Divide by the number of seedlings: 70 divided by 5 = 14.",
      ],
      answer: "14 cm",
    },
    commonMistakes: [
      "Mixing up a hypothesis (a testable guess) with a conclusion (a decision after the experiment)",
      "Changing more than one factor in an experiment, so the test is not fair",
      "Leaving out units when recording results",
    ],
    realLifeLink:
      "A farmer in Kericho who tries two tea fertilisers on separate plots, measures the leaf yield and compares them is using the scientific method.",
    diagrams: [methodFlow, plantTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Hypothesis",
      statement:
        "A testable statement that explains an observation and can be supported or rejected by an experiment.",
    },
    {
      kind: "principle",
      title: "Fair test",
      statement:
        "Change one variable at a time and keep every other factor constant.",
    },
  ],
  questions: [
    vq({
      key: "sci7-method-1",
      difficulty: "foundation",
      prompt: "What do we call a testable guess that explains an observation?",
      answer: { type: "text", accepted: ["hypothesis", "a hypothesis"] },
      finalAnswer: "Hypothesis",
      steps: [s("Hypothesis", "It can be tested by an experiment.", "B1")],
    }),
    vq({
      key: "sci7-method-2",
      difficulty: "foundation",
      prompt: "Which is the first step of the scientific method?",
      answer: mcq(
        ["Draw a conclusion", "Observe", "Communicate", "Record results"],
        1,
      ),
      finalAnswer: "Observe",
      steps: [
        s(
          "Observing",
          "Noticing something gives the problem to investigate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-method-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows part of the scientific method. Which step is missing at the question mark?",
      diagram: methodFlowMissing,
      answer: mcq(
        [
          "Draw a conclusion",
          "Communicate",
          "Carry out an experiment",
          "Observe",
        ],
        2,
      ),
      finalAnswer: "Carry out an experiment",
      steps: [
        s(
          "A hypothesis is tested before results can be recorded",
          "The test comes between the hypothesis and the results.",
          "M1",
        ),
        s("Carry out an experiment", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-method-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which factor is being changed to find out its effect on the growth of the bean plants?",
      diagram: plantTable,
      answer: mcq(
        ["Amount of fertiliser", "Amount of water", "Light", "Kind of plant"],
        0,
      ),
      finalAnswer: "Amount of fertiliser",
      steps: [
        s(
          "Water and light are the same for A, B and C",
          "They are kept constant.",
          "M1",
        ),
        s(
          "Fertiliser is the only factor that differs",
          "It is the variable changed.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-method-5",
      difficulty: "standard",
      prompt:
        "In the flow chart, which step replaces the question mark after 'Analyse results'?",
      diagram: methodFlowShort,
      answer: mcq(
        ["Observe", "Ask a question", "Form a hypothesis", "Draw a conclusion"],
        3,
      ),
      finalAnswer: "Draw a conclusion",
      steps: [
        s(
          "After analysing, we decide what the results mean",
          "This comes before sharing the findings.",
          "M1",
        ),
        s("Draw a conclusion", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-method-6",
      difficulty: "advanced",
      prompt:
        "Five seedlings were measured as shown in the table. Calculate the mean height of the seedlings.",
      diagram: seedlingTable,
      answer: { type: "numeric", value: 14, unit: "cm" },
      finalAnswer: "14 cm",
      steps: [
        s("Total = 12 + 15 + 14 + 16 + 13 = 70", "Add all the values.", "M1"),
        s(
          "Mean = 70 divided by 5 = 14 cm",
          "Divide by the number of seedlings.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Laboratory rules and hazard symbols                             */
/* ------------------------------------------------------------------ */

const rules = makeConcept({
  slug: "laboratory-rules-and-hazard-symbols",
  title: "Laboratory rules and hazard symbols",
  summary:
    "Learn the rules for working safely in a school laboratory and how to recognise hazard symbols on chemical containers.",
  lesson: {
    objectives: [
      "State the safety rules to follow in a laboratory",
      "Recognise the hazard symbols: flammable, corrosive, toxic, explosive, oxidising, radioactive, harmful or irritant",
      "Explain how to handle each kind of hazardous substance",
    ],
    explanation: [
      "A laboratory has glass, flames, electricity and chemicals, so strict rules keep everyone safe. Do not enter without your teacher. Do not run, push, eat, drink or play. Wear a lab coat and goggles, tie back long hair, and read all instructions before you begin.",
      "Never taste chemicals. Smell them only by wafting the fumes towards your nose with your hand. Do not point a heated test tube at anyone, always keep flammable liquids away from flames, and report every spill, breakage or accident to the teacher at once. Wash your hands before leaving.",
      "Containers of dangerous substances carry hazard symbols. A flame means flammable (catches fire easily). A liquid eating a hand and a metal means corrosive (burns skin and eats materials). A skull and crossbones means toxic (poisonous). An exploding bomb means explosive. A circle with a flame above it means oxidising (makes other things burn fiercely). A trefoil means radioactive. An exclamation mark means harmful or irritant.",
      "Knowing the symbol tells you how to handle the substance: wear gloves and goggles with corrosives, keep flammables away from flames, store oxidising substances away from flammable ones, and avoid breathing in or touching toxic substances.",
    ],
    keyFacts: [
      {
        title: "Never taste",
        statement:
          "Never taste or directly sniff any chemical in the laboratory.",
      },
      { title: "Flammable", statement: "A flame symbol: keep away from fire." },
      {
        title: "Corrosive",
        statement:
          "Burns skin and eats away materials: wear gloves and goggles.",
      },
    ],
    workedExample: {
      problem:
        "A bottle of methylated spirit has a flame symbol. What does it mean and how should the bottle be handled?",
      diagram: hazardTable,
      steps: [
        "A flame symbol means the substance is flammable.",
        "Flammable liquids catch fire easily and their vapours can burn.",
        "Keep the bottle closed and well away from flames, sparks and hot objects.",
      ],
      answer: "Flammable; keep it away from flames and heat.",
    },
    commonMistakes: [
      "Mixing up corrosive (burns materials) and toxic (poisonous)",
      "Thinking an exclamation mark means 'danger of death'; it is for harmful or irritant substances",
      "Smelling a chemical by putting the container right under the nose",
    ],
    realLifeLink:
      "Household bleach, paraffin and car battery acid in Kenyan homes carry the same hazard symbols. Reading them keeps your family safe.",
    diagrams: [
      img(
        IMG.labSafety,
        "Students in lab coats and goggles in a laboratory with a first aid kit and fire extinguisher on the wall",
        "Protective clothing and safety equipment in a school laboratory.",
      ),
      rulesFlow,
      hazardTable,
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Hazard symbols",
      statement:
        "Standard pictures on labels warn about flammable, corrosive, toxic, explosive, oxidising, radioactive and harmful or irritant substances.",
    },
    {
      kind: "principle",
      title: "Laboratory safety",
      statement:
        "Wear protective clothing, follow instructions, never taste chemicals and report every accident at once.",
    },
  ],
  questions: [
    vq({
      key: "sci7-rules-1",
      difficulty: "foundation",
      prompt: "Why must a learner wear goggles during an experiment?",
      answer: mcq(
        [
          "To see the apparatus better",
          "To protect the eyes from splashes",
          "To keep the hair tidy",
          "To keep the hands warm",
        ],
        1,
      ),
      finalAnswer: "To protect the eyes from splashes",
      steps: [
        s(
          "Goggles shield the eyes",
          "Chemicals and hot liquids can splash.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-rules-2",
      difficulty: "standard",
      prompt: "Which action breaks a laboratory safety rule?",
      answer: mcq(
        [
          "Wearing a lab coat",
          "Reporting a spill to the teacher",
          "Tasting a chemical to find out what it is",
          "Washing hands after practicals",
        ],
        2,
      ),
      finalAnswer: "Tasting a chemical to find out what it is",
      steps: [
        s(
          "Chemicals may be poisonous or corrosive",
          "They must never be tasted.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-rules-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows a safe order of working. Which step belongs at the question mark?",
      diagram: rulesFlowMissing,
      answer: mcq(
        [
          "Wear protective clothing",
          "Wash your hands",
          "Leave the laboratory",
          "Pour waste in the sink",
        ],
        0,
      ),
      finalAnswer: "Wear protective clothing",
      steps: [
        s(
          "Protection is needed before the experiment begins",
          "Goggles and coats guard against splashes.",
          "M1",
        ),
        s("Wear protective clothing", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-hazard-1",
      difficulty: "foundation",
      prompt: "Use the table. What hazard does the flame symbol show?",
      diagram: hazardQuizTable,
      answer: mcq(["Toxic", "Explosive", "Flammable", "Corrosive"], 2),
      finalAnswer: "Flammable",
      steps: [
        s(
          "A flame means the substance catches fire easily",
          "Standard hazard symbol.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-hazard-2",
      difficulty: "standard",
      prompt:
        "A bottle of strong acid shows a picture of a liquid eating into a hand and a metal bar. Name the hazard.",
      answer: { type: "text", accepted: ["corrosive", "corrosive substance"] },
      finalAnswer: "Corrosive",
      steps: [
        s(
          "The picture shows damage to skin and metal",
          "This is the symbol for burning and eating away materials.",
          "M1",
        ),
        s("Corrosive", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-hazard-3",
      difficulty: "advanced",
      prompt:
        "A container has a circle with a flame above it. Which statement is correct?",
      answer: mcq(
        [
          "It is oxidising, so store it away from flammable substances",
          "It is flammable, so it can be heated safely",
          "It is radioactive, so keep it in water",
          "It is harmless, so it needs no special care",
        ],
        0,
      ),
      finalAnswer:
        "It is oxidising, so store it away from flammable substances",
      steps: [
        s(
          "A circle with a flame above it means oxidising",
          "Oxidising substances help other materials to burn fiercely.",
          "M1",
        ),
        s(
          "They must be kept away from flammable materials",
          "To prevent fires.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Accidents and first aid                                         */
/* ------------------------------------------------------------------ */

const aid = makeConcept({
  slug: "accidents-and-first-aid",
  title: "Common accidents and first aid",
  summary:
    "Learn what to do immediately after burns, cuts, swallowing chemicals and chemicals in the eyes.",
  lesson: {
    objectives: [
      "Name common accidents in a laboratory and how they happen",
      "Describe the first aid for burns, cuts, swallowed chemicals and chemicals in the eyes",
      "Explain why accidents must be reported at once",
    ],
    explanation: [
      "Even with careful work, accidents can happen. Common ones are burns from hot apparatus or flames, cuts from broken glass, swallowing chemicals, and chemicals splashing into the eyes. First aid is the quick help given to an injured person before a health worker arrives.",
      "For a burn, cool the area under cool running water for at least 10 minutes, then cover it loosely with a clean dressing. Do not burst blisters and do not put oil, butter or toothpaste on it. For a cut, press a clean cloth firmly on the wound to stop the bleeding, then cover it and get help for deep cuts. Never pick up broken glass with bare hands.",
      "If someone swallows a chemical, do not make them vomit. Rinse the mouth, give small sips of water if the teacher advises, tell the teacher exactly what was swallowed, and take the person to hospital with the container. If a chemical gets into the eye, wash it at once with plenty of clean running water for at least 10 minutes, keeping the eyelid open, and get medical help.",
      "In every case the first thing to do is to tell the teacher immediately. A school laboratory should have a first aid kit, a fire extinguisher, a fire blanket and a bucket of sand within easy reach.",
    ],
    keyFacts: [
      {
        title: "Burn",
        statement: "Cool under running water for at least 10 minutes.",
      },
      {
        title: "Chemical in the eye",
        statement:
          "Rinse with plenty of clean running water for at least 10 minutes.",
      },
      {
        title: "Swallowed chemical",
        statement: "Do not make the person vomit; get medical help quickly.",
      },
    ],
    workedExample: {
      problem:
        "A learner spills dilute acid on her forearm. Give the first aid steps in order.",
      diagram: burnFlow,
      steps: [
        "Move away from the spill and tell the teacher.",
        "Remove any clothing wet with acid.",
        "Rinse the skin with cool running water for at least 10 minutes.",
        "Cover loosely with a clean dressing and get medical help.",
      ],
      answer:
        "Move away, remove wet clothing, rinse with running water, cover loosely, get medical help.",
    },
    commonMistakes: [
      "Putting oil, butter or toothpaste on a burn",
      "Making a person vomit after swallowing a chemical",
      "Rubbing the eye when a chemical has splashed in",
    ],
    realLifeLink:
      "The same first aid for burns helps at home when someone is scalded by hot water or spilled tea in the kitchen.",
    diagrams: [burnFlow, firstAidTable],
  },
  principles: [
    {
      kind: "principle",
      title: "First response",
      statement:
        "Tell the teacher immediately, then give the correct first aid for the accident.",
    },
    {
      kind: "definition",
      title: "First aid",
      statement:
        "Quick help given to an injured person before professional medical help arrives.",
    },
  ],
  questions: [
    vq({
      key: "sci7-aid-1",
      difficulty: "foundation",
      prompt:
        "A learner cuts a finger on broken glass and it is bleeding. What should be done first?",
      answer: mcq(
        [
          "Wash with hot oil",
          "Leave it to stop on its own",
          "Press a clean cloth firmly on the cut",
          "Rub salt into the cut",
        ],
        2,
      ),
      finalAnswer: "Press a clean cloth firmly on the cut",
      steps: [
        s(
          "Pressure slows the bleeding",
          "Then the cut is covered and the teacher told.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-aid-2",
      difficulty: "foundation",
      prompt:
        "Who should be told immediately when an accident happens in the laboratory?",
      answer: {
        type: "text",
        accepted: [
          "teacher",
          "the teacher",
          "your teacher",
          "the lab teacher",
          "laboratory technician",
        ],
      },
      finalAnswer: "The teacher",
      steps: [s("The teacher", "Help can then be organised quickly.", "B1")],
    }),
    vq({
      key: "sci7-aid-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows first aid for a chemical burn on the skin. Which step replaces the question mark?",
      diagram: burnFlowMissing,
      answer: mcq(
        [
          "Rub the burn with a towel",
          "Rinse with running water for 10 minutes",
          "Put oil on the burn",
          "Burst the blisters",
        ],
        1,
      ),
      finalAnswer: "Rinse with running water for 10 minutes",
      steps: [
        s(
          "The chemical must be washed off after the wet clothing is removed",
          "Running water also cools the skin.",
          "M1",
        ),
        s("Rinse with running water for 10 minutes", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-aid-4",
      difficulty: "standard",
      prompt:
        "A chemical splashes into a learner's eye. What is the correct first aid?",
      answer: mcq(
        [
          "Rub the eye with a cloth",
          "Cover the eye and wait",
          "Put drops of oil in the eye",
          "Rinse with plenty of clean running water for at least 10 minutes",
        ],
        3,
      ),
      finalAnswer:
        "Rinse with plenty of clean running water for at least 10 minutes",
      steps: [
        s(
          "Water dilutes and washes away the chemical",
          "Speed matters to protect the eye.",
          "M1",
        ),
        s(
          "Then get medical help",
          "A health worker should check the eye.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-aid-5",
      difficulty: "standard",
      prompt:
        "A learner swallows a small amount of a laboratory chemical. Which action is correct?",
      diagram: firstAidTable,
      answer: mcq(
        [
          "Make the learner vomit at once",
          "Rinse the mouth, do not induce vomiting, and get medical help with the container",
          "Give the learner salty water to drink",
          "Wait to see if there are any symptoms",
        ],
        1,
      ),
      finalAnswer:
        "Rinse the mouth, do not induce vomiting, and get medical help with the container",
      steps: [
        s(
          "Vomiting may burn the throat again",
          "It must not be induced.",
          "M1",
        ),
        s(
          "Rinse the mouth and get medical help, telling what was swallowed",
          "Doctors need to know the chemical.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-aid-6",
      difficulty: "advanced",
      prompt:
        "Boiling water splashes onto a learner's forearm. Which response is best?",
      answer: mcq(
        [
          "Apply butter and cover tightly",
          "Burst any blisters to release the fluid",
          "Cool under running water for about 10 minutes, then cover loosely with a clean dressing",
          "Wrap in a thick cloth without cooling",
        ],
        2,
      ),
      finalAnswer:
        "Cool under running water for about 10 minutes, then cover loosely with a clean dressing",
      steps: [
        s(
          "Cooling stops the heat from damaging deeper tissue",
          "Use cool running water for 10 minutes.",
          "M1",
        ),
        s(
          "Cover loosely with a clean dressing and avoid butter or bursting blisters",
          "Reduces infection.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Bunsen burner                                                   */
/* ------------------------------------------------------------------ */

const burner = makeConcept({
  slug: "bunsen-burner-and-flames",
  title: "The Bunsen burner and its flames",
  summary:
    "Learn the parts of a Bunsen burner, how to light it safely and the difference between luminous and non-luminous flames.",
  lesson: {
    objectives: [
      "Name heating apparatus used in the laboratory",
      "State the parts of a Bunsen burner and their functions",
      "Compare luminous and non-luminous flames and light a burner safely",
    ],
    explanation: [
      "Heating apparatus in the school laboratory includes the Bunsen burner, spirit lamp, tripod stand, wire gauze and test tube holder. The tripod and gauze hold and spread the heat under beakers and flasks. The Bunsen burner is the most common heat source because it gives a clean, hot flame.",
      "A Bunsen burner has a base, a gas inlet, a collar with an air hole, and a barrel (chimney). Gas enters from the bottom and mixes with air that enters through the air hole as they rise up the barrel. Turning the collar opens or closes the air hole.",
      "When the air hole is closed, the gas has too little air, burns incompletely and gives a yellow luminous flame. It is bright, easy to see, cooler and leaves black soot, so it is used as the safety flame when the burner is not in use. When the air hole is open, the gas burns completely and gives a blue non-luminous flame. It is hotter, makes no soot and is used for heating.",
      "Always light the burner with the air hole closed. Strike the match first, then open the gas. Open the air hole slowly to get the blue flame, and return to the yellow flame when you are not heating. Turn off the gas at the tap when done.",
    ],
    keyFacts: [
      {
        title: "Luminous flame",
        statement: "Air hole closed; yellow, bright, sooty and cooler.",
      },
      {
        title: "Non-luminous flame",
        statement: "Air hole open; blue, clean and hot, used for heating.",
      },
      {
        title: "Lighting rule",
        statement:
          "Close the air hole and light the match before the gas is turned on.",
      },
    ],
    workedExample: {
      problem:
        "A learner heating water in a boiling tube finds black soot on the tube. Give the likely cause and the remedy.",
      diagram: flameTable,
      steps: [
        "Soot comes from incomplete burning, which happens in the yellow luminous flame.",
        "The air hole must be closed or nearly closed.",
        "Turn the collar to open the air hole until the flame is blue.",
      ],
      answer:
        "The air hole was closed; open it to get a blue non-luminous flame.",
    },
    commonMistakes: [
      "Opening the gas before striking the match",
      "Using the yellow flame for heating, which blackens the apparatus",
      "Thinking the yellow flame is the hottest because it is brightest",
    ],
    realLifeLink:
      "A charcoal jiko burns best when air flows in freely, just as a Bunsen burner gives its hottest flame when the air hole is open.",
    diagrams: [
      img(
        IMG.labApparatus,
        "Laboratory bench with beakers, flask, measuring cylinder, test tubes, Bunsen burner, tripod stand, gauze, thermometer, funnel and retort stand",
        "Heating and measuring apparatus on a laboratory bench.",
      ),
      burnerPartsTable,
      flameTable,
      lightingFlow,
      heatingTable,
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Non-luminous flame",
      statement:
        "With the air hole open, burning is complete, so the flame is blue, hot and free of soot.",
    },
    {
      kind: "property",
      title: "Luminous flame",
      statement:
        "With the air hole closed, burning is incomplete, so the flame is yellow, cooler and sooty.",
    },
  ],
  questions: [
    vq({
      key: "sci7-burner-1",
      difficulty: "foundation",
      prompt: "What colour is the non-luminous flame of a Bunsen burner?",
      answer: mcq(["Yellow", "Blue", "Red", "Orange"], 1),
      finalAnswer: "Blue",
      steps: [s("Blue", "Complete burning gives a blue flame.", "B1")],
    }),
    vq({
      key: "sci7-burner-2",
      difficulty: "foundation",
      prompt:
        "Name the part of a Bunsen burner that is turned to control how much air enters.",
      diagram: burnerPartsTable,
      answer: {
        type: "text",
        accepted: [
          "air hole",
          "collar",
          "air-hole",
          "the air hole",
          "the collar",
        ],
      },
      finalAnswer: "Air hole (collar)",
      steps: [
        s(
          "The collar with the air hole",
          "Turning it opens or closes the air hole.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-burner-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to light a Bunsen burner. Which step replaces the question mark?",
      diagram: lightingFlowMissing,
      answer: mcq(
        [
          "Turn off the gas",
          "Remove the rubber tube",
          "Open the air hole fully",
          "Turn on the gas and light it at the top of the barrel",
        ],
        3,
      ),
      finalAnswer: "Turn on the gas and light it at the top of the barrel",
      steps: [
        s(
          "The match is already lit, so the gas is turned on next",
          "The flame needs gas to burn.",
          "M1",
        ),
        s("Light it at the top of the barrel", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-burner-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which flame should be used to heat a test tube of water, and why?",
      diagram: flameQuestionTable,
      answer: mcq(
        [
          "Flame P, because it is brighter",
          "Flame P, because it is sooty",
          "Flame Q, because it is hotter and leaves no soot",
          "Flame Q, because the air hole is closed",
        ],
        2,
      ),
      finalAnswer: "Flame Q, because it is hotter and leaves no soot",
      steps: [
        s(
          "Flame Q is blue with the air hole open",
          "This is a non-luminous flame.",
          "M1",
        ),
        s("It is hotter and does not leave soot", "Used for heating.", "A1"),
      ],
    }),
    vq({
      key: "sci7-burner-5",
      difficulty: "standard",
      prompt:
        "Why is the yellow luminous flame used as the safety flame when a burner is not being used for heating?",
      answer: mcq(
        [
          "It is the hottest flame",
          "It is easily seen, so people do not accidentally touch it",
          "It uses no gas",
          "It cannot burn anything",
        ],
        1,
      ),
      finalAnswer: "It is easily seen, so people do not accidentally touch it",
      steps: [
        s(
          "The luminous flame is bright and visible",
          "Others can see it is burning.",
          "M1",
        ),
        s("This reduces the chance of burns", "Safety reason.", "A1"),
      ],
    }),
    vq({
      key: "sci7-burner-6",
      difficulty: "advanced",
      prompt:
        "A learner finds the bottom of a beaker covered in black soot after heating. What is the cause and what should be done?",
      diagram: flameTable,
      answer: mcq(
        [
          "The air hole is fully open; close it",
          "The air hole is closed; open it to get a blue flame",
          "The gas is too hot; use a spirit lamp",
          "The gauze is too clean; remove it",
        ],
        1,
      ),
      finalAnswer: "The air hole is closed; open it to get a blue flame",
      steps: [
        s(
          "Soot comes from incomplete burning in a yellow flame",
          "This happens when air is limited.",
          "M1",
        ),
        s(
          "Open the air hole for complete burning",
          "Gives a blue, clean flame.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Measuring instruments and microscope                            */
/* ------------------------------------------------------------------ */

const measuring = makeConcept({
  slug: "measuring-and-viewing-instruments",
  title: "Measuring and viewing instruments",
  summary:
    "Use measuring cylinders, thermometers and balances correctly, and learn to use a hand lens and a light microscope.",
  lesson: {
    objectives: [
      "Name the instrument used to measure volume, temperature and mass",
      "Read a measuring cylinder correctly at the meniscus",
      "Calculate the total magnification of a microscope and describe how to focus it",
    ],
    explanation: [
      "Measuring apparatus gives numbers that can be recorded. A measuring cylinder measures the volume of a liquid in cm3 or ml. A thermometer measures temperature in degrees Celsius. A beam balance or an electronic balance measures mass in grams or kilograms. A stopwatch measures time and a metre rule measures length.",
      "To read a measuring cylinder, stand it on a flat surface and put your eye level with the liquid surface. The surface of water curves downwards and this curve is called the meniscus. Read the bottom of the meniscus against the scale. A measuring cylinder is more accurate than a beaker, whose marks are only approximate.",
      "To use a laboratory thermometer, dip the bulb in the liquid without touching the sides or bottom of the container, wait until the liquid in the thermometer stops moving, then read the scale at eye level. An electronic balance is switched on, set to zero (tared) and then the object is placed on the pan.",
      "A hand lens makes small objects look bigger and is used to study insects, seeds and flowers. A light microscope magnifies much more, so we can see cells. Total magnification = eyepiece magnification $\\times$ objective magnification. For example, a 10 times eyepiece with a 40 times objective gives $10 \\times 40 = 400$ times. Always start focusing with the lowest power objective.",
    ],
    keyFacts: [
      {
        title: "Meniscus",
        statement:
          "Read the bottom of the curved water surface with your eye level.",
      },
      {
        title: "Magnification",
        statement:
          "Total magnification = eyepiece magnification $\\times$ objective magnification.",
      },
      {
        title: "Units",
        statement:
          "Volume in cm3 or ml, temperature in degrees Celsius, mass in g or kg.",
      },
    ],
    workedExample: {
      problem:
        "A microscope has an eyepiece of 10 times and an objective of 40 times. Find the total magnification.",
      diagram: magnificationTable,
      steps: [
        "Write the formula: total magnification = eyepiece $\\times$ objective.",
        "Substitute: $10 \\times 40$.",
        "Multiply: $400$.",
      ],
      answer: "400 times",
    },
    commonMistakes: [
      "Reading the top of the meniscus instead of the bottom for water",
      "Reading the scale from above or below instead of at eye level",
      "Starting to focus with the highest power objective",
    ],
    realLifeLink:
      "Laboratory technologists in Kenyan hospitals use microscopes at 400 times and 1000 times magnification to check blood slides for malaria parasites.",
    diagrams: [
      instrumentsTable,
      cylinderFlow,
      microscopeFlow,
      magnificationTable,
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Total magnification",
      statement:
        "Total magnification = eyepiece magnification multiplied by objective magnification.",
    },
    {
      kind: "convention",
      title: "Reading volume",
      statement:
        "Read the bottom of the meniscus of a liquid with your eye level with the surface.",
    },
  ],
  questions: [
    vq({
      key: "sci7-app-1",
      difficulty: "foundation",
      prompt:
        "Which instrument is used to measure the volume of a liquid accurately?",
      diagram: instrumentsTable,
      answer: mcq(
        ["Thermometer", "Beam balance", "Measuring cylinder", "Stopwatch"],
        2,
      ),
      finalAnswer: "Measuring cylinder",
      steps: [s("A measuring cylinder", "It has a scale in cm3 or ml.", "B1")],
    }),
    vq({
      key: "sci7-app-2",
      difficulty: "foundation",
      prompt:
        "A microscope has a 10 times eyepiece and a 40 times objective lens. What is the total magnification?",
      answer: { type: "numeric", value: 400, unit: "times" },
      finalAnswer: "400 times",
      steps: [
        s(
          "Total magnification = eyepiece $\\times$ objective",
          "Formula.",
          "M1",
        ),
        s("$10 \\times 40 = 400$", "Multiply.", "A1"),
      ],
    }),
    vq({
      key: "sci7-app-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to read a measuring cylinder. Which step belongs at the question mark?",
      diagram: cylinderFlowMissing,
      answer: mcq(
        [
          "Bring your eye level with the liquid surface",
          "Shake the cylinder",
          "Look from above the cylinder",
          "Heat the liquid",
        ],
        0,
      ),
      finalAnswer: "Bring your eye level with the liquid surface",
      steps: [
        s(
          "The eye must be level with the surface before reading",
          "This avoids parallax error.",
          "M1",
        ),
        s("Bring your eye level with the liquid surface", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-app-4",
      difficulty: "standard",
      prompt:
        "The liquid in a thermometer rises from 25 degrees Celsius to 78 degrees Celsius as water is heated. By how many degrees Celsius did the temperature rise?",
      answer: { type: "numeric", value: 53, unit: "degrees Celsius" },
      finalAnswer: "53 degrees Celsius",
      steps: [
        s(
          "Change = final temperature minus starting temperature",
          "Method.",
          "M1",
        ),
        s("$78 - 25 = 53$", "Subtract.", "A1"),
      ],
    }),
    vq({
      key: "sci7-app-5",
      difficulty: "standard",
      prompt:
        "Why is a measuring cylinder better than a beaker for measuring 45 cm3 of a liquid?",
      answer: mcq(
        [
          "A beaker cannot hold liquids",
          "A beaker is made of glass",
          "A measuring cylinder is heated more easily",
          "A measuring cylinder has a more accurate scale",
        ],
        3,
      ),
      finalAnswer: "A measuring cylinder has a more accurate scale",
      steps: [
        s(
          "The cylinder is narrow with finely spaced marks",
          "It can be read accurately.",
          "M1",
        ),
        s("Beaker marks are only approximate", "Answer.", "A1"),
      ],
    }),
    vq({
      key: "sci7-app-6",
      difficulty: "advanced",
      prompt:
        "A total magnification of 400 times is obtained using a 40 times objective lens. What is the magnification of the eyepiece lens?",
      diagram: magnificationTable,
      answer: { type: "numeric", value: 10, unit: "times" },
      finalAnswer: "10 times",
      steps: [
        s(
          "Eyepiece = total magnification divided by objective",
          "Rearrange the formula.",
          "M1",
        ),
        s("$400 \\div 40 = 10$", "Divide.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Export                                                             */
/* ------------------------------------------------------------------ */

export const scientificInvestigation: StrandSeed = {
  slug: "scientific-investigation",
  title: "Scientific Investigation",
  subStrands: [
    {
      slug: "introduction-to-integrated-science",
      title: "Introduction to Integrated Science",
      description:
        "Branches of science, their importance, careers and the scientific method.",
      concepts: [whatIs, method],
    },
    {
      slug: "laboratory-safety",
      title: "Laboratory Safety",
      description:
        "Laboratory rules, hazard symbols, common accidents and first aid.",
      concepts: [rules, aid],
    },
    {
      slug: "laboratory-apparatus-and-instruments",
      title: "Laboratory Apparatus and Instruments",
      description:
        "Heating and measuring apparatus, the Bunsen burner, thermometers, balances and microscopes.",
      concepts: [burner, measuring],
    },
  ],
};
