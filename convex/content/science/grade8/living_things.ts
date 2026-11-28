import type { StrandSeed } from "../../types.ts";
import { IMG, flow, img, makeConcept, s, table, vq } from "../_helpers.ts";

/* KICD Grade 8 Integrated Science, Strand 2.0: Living Things and the Environment. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const cellsPicture = img(
  IMG.cells,
  "A plant cell on the left and an animal cell on the right, drawn as seen under a microscope with no labels",
  "A plant cell (left) and an animal cell (right) as seen under a microscope.",
);

const microscopePartsTable = table(
  ["Part", "Function"],
  [
    ["Eyepiece lens", "Magnifies the image; you look through it"],
    ["Objective lenses", "Magnify the specimen (x4, x10, x40)"],
    ["Stage", "Platform that holds the slide"],
    ["Mirror or lamp", "?"],
    ["Coarse focus knob", "Moves the tube a large distance to find the image"],
    [
      "Fine focus knob",
      "Moves the tube a small distance to make the image sharp",
    ],
  ],
  "Parts of a light microscope",
);

const magnificationTable = table(
  ["Eyepiece lens", "Objective lens", "Total magnification"],
  [
    ["x10", "x4", "x40"],
    ["x10", "x10", "x100"],
    ["x10", "x40", "?"],
  ],
  "Magnification",
  "Total magnification = eyepiece magnification x objective magnification.",
);

const focusFlow = flow(
  "Focusing a light microscope",
  [
    [
      "Place the slide",
      "Put the slide on the stage with the specimen over the hole and hold it with the stage clips.",
    ],
    [
      "Select low power",
      "Turn the nosepiece until the shortest objective lens (x4) clicks into place. Always start with the lowest power because it has the widest view and is the easiest to focus.",
    ],
    [
      "Lower the lens",
      "Looking from the side, turn the coarse focus knob to bring the objective lens close to the slide without touching it. This protects the lens and the slide from breaking.",
    ],
    [
      "Focus with coarse knob",
      "Look through the eyepiece and turn the coarse focus knob slowly to raise the tube until the image appears.",
    ],
    [
      "Sharpen with fine knob",
      "Turn the fine focus knob until the image is clear. Adjust the mirror or lamp for good light.",
    ],
    [
      "Change to higher power",
      "Move the nosepiece to the x10 or x40 lens and use only the fine focus knob. Using the coarse knob at high power may crush the slide.",
    ],
  ],
  { caption: "Always begin with the lowest power objective lens." },
);

const slideFlow = flow(
  "Preparing a temporary slide of onion epidermis",
  [
    [
      "Peel the epidermis",
      "Cut a piece of onion bulb and peel off a very thin, transparent layer from the inside of a fleshy scale leaf. A thin layer lets light pass through.",
    ],
    [
      "Place on a water drop",
      "Put the piece flat in a drop of water on a clean slide so that it does not dry out or fold.",
    ],
    [
      "Add iodine stain",
      "Add a drop of iodine solution. The stain colours the nucleus and cytoplasm so that the parts show up clearly.",
    ],
    [
      "Lower the cover slip",
      "Hold a cover slip at an angle and lower it slowly using a mounting needle. This keeps air bubbles out.",
    ],
    [
      "Blot extra liquid",
      "Press filter paper at the edge of the cover slip to remove extra stain.",
    ],
    [
      "Observe and draw",
      "Place the slide on the stage, focus starting with low power and draw what you see.",
    ],
  ],
  { caption: "A temporary slide is used once and then thrown away or washed." },
);

const missingSlideFlow = flow(
  "Preparing a temporary onion slide (missing step)",
  [
    [
      "Peel a thin epidermis",
      "A thin layer of onion is peeled from a scale leaf.",
    ],
    ["Place on a drop of water", "The layer is laid flat on the slide."],
    ["?"],
    [
      "Lower the cover slip",
      "The cover slip is lowered at an angle with a needle to avoid air bubbles.",
    ],
    [
      "Observe under low power",
      "The slide is placed on the stage and focused.",
    ],
  ],
);

const cellPartsTable = table(
  ["Cell part", "Function", "Plant cell", "Animal cell"],
  [
    ["Cell membrane", "Controls what enters and leaves the cell", "Yes", "Yes"],
    ["Cytoplasm", "Where chemical reactions happen", "Yes", "Yes"],
    ["Nucleus", "Controls all activities of the cell", "Yes", "Yes"],
    ["Mitochondria", "Release energy by respiration", "Yes", "Yes"],
    ["Cell wall", "Gives shape and support", "Yes", "No"],
    [
      "Chloroplasts",
      "Make food by photosynthesis",
      "Yes (in green parts)",
      "No",
    ],
    ["Large vacuole", "Stores cell sap", "Yes", "?"],
  ],
  "Cell structures",
);

const plantAnimalTable = table(
  ["Feature", "Plant cell", "Animal cell"],
  [
    ["Cell wall", "Present", "Absent"],
    ["Chloroplasts", "Present in green parts", "Absent"],
    ["Vacuole", "One large central vacuole", "Small or none"],
    ["Shape", "Fixed, regular", "Round or irregular"],
    ["Stored food", "Starch", "Glycogen"],
  ],
  "Plant cells and animal cells",
);

const specialisedTable = table(
  ["Specialised cell", "Special feature", "Function"],
  [
    [
      "Red blood cell",
      "Biconcave disc, no nucleus, contains haemoglobin",
      "Carries oxygen",
    ],
    [
      "Sperm cell",
      "Tail and many mitochondria",
      "Swims to fertilise an egg cell",
    ],
    [
      "Root hair cell",
      "Long thin extension, large surface area",
      "Absorbs water and mineral salts",
    ],
    ["Nerve cell", "Long fibre with branches", "Carries messages (impulses)"],
    [
      "Palisade cell",
      "Many chloroplasts, tall and packed near the top of the leaf",
      "?",
    ],
  ],
  "Specialised cells",
);

const levelsFlow = flow(
  "Levels of organisation in a living thing",
  [
    ["Cell", "The basic unit of life, for example a muscle cell."],
    [
      "Tissue",
      "A group of similar cells doing the same job, for example muscle tissue.",
    ],
    ["Organ", "Different tissues working together, for example the heart."],
    [
      "Organ system",
      "Several organs working together, for example the circulatory system.",
    ],
    [
      "Organism",
      "All the organ systems working together make a whole living thing, for example a human being.",
    ],
  ],
  { caption: "Each level is made up of the level before it." },
);

const missingLevelsFlow = flow("Levels of organisation (missing steps)", [
  ["Cell", "The basic unit of life."],
  ["?"],
  ["Organ", "Different tissues working together, for example the stomach."],
  ["?"],
  ["Organism", "A whole living thing."],
]);

const levelsTable = table(
  ["Example", "Level of organisation"],
  [
    ["Heart", "Organ"],
    ["Digestive system", "Organ system"],
    ["Xylem", "?"],
    ["Palisade cell", "Cell"],
  ],
  "Examples of levels of organisation",
);

const diffusionTable = table(
  [
    "Temperature of water (degrees C)",
    "Time for purple colour to spread (minutes)",
  ],
  [
    ["10", "12"],
    ["30", "7"],
    ["50", "?"],
  ],
  "Potassium permanganate crystal in water",
  "The same size of crystal was placed in beakers of water at different temperatures.",
);

const diffusionFactorsTable = table(
  ["Factor", "Effect on rate of diffusion"],
  [
    ["Higher temperature", "Faster, because particles move faster"],
    ["Steeper concentration gradient", "Faster"],
    ["Larger surface area", "?"],
    ["Larger molecules", "Slower"],
  ],
  "Factors affecting diffusion",
);

const alveoliFlow = flow(
  "Diffusion of oxygen from the alveoli to the blood",
  [
    [
      "Air enters alveolus",
      "When we breathe in, the tiny air sacs (alveoli) fill with air that has a high concentration of oxygen.",
    ],
    [
      "High to low concentration",
      "The blood in the capillaries around the alveoli has less oxygen, so oxygen particles move down the concentration gradient.",
    ],
    [
      "Cross the thin walls",
      "Oxygen passes through the one-cell-thick wall of the alveolus and of the capillary by diffusion.",
    ],
    [
      "Join red blood cells",
      "Oxygen dissolves in the blood and is carried by haemoglobin in the red blood cells.",
    ],
    [
      "Delivered to body cells",
      "The blood carries oxygen to the body cells, where it is used in respiration.",
    ],
  ],
  {
    caption:
      "Carbon dioxide moves the opposite way, from the blood into the alveoli.",
  },
);

const missingAlveoliFlow = flow("Gas exchange in the lungs (missing step)", [
  ["Air with much oxygen fills the alveolus", "Breathing in brings fresh air."],
  ["?"],
  ["Oxygen is carried by red blood cells", "Haemoglobin holds the oxygen."],
]);

const osmosisTable = table(
  ["Strip", "Solution", "Starting mass (g)", "Mass after 1 hour (g)"],
  [
    ["A", "Pure water", "10", "11"],
    ["B", "Strong salt solution", "10", "8"],
  ],
  "Potato strip experiment",
  "Two potato strips of equal size were placed in different solutions.",
);

const potatoFlow = flow(
  "Osmosis in a potato strip experiment",
  [
    [
      "Cut equal strips",
      "Cut two potato strips of the same length and mass and record the measurements.",
    ],
    [
      "Set up two beakers",
      "Put one strip in pure water (A) and the other in strong salt solution (B).",
    ],
    [
      "Wait 30 to 60 minutes",
      "Leave both beakers for the same time so the test is fair.",
    ],
    [
      "Dry and measure",
      "Remove the strips, blot them gently and measure the length and mass again.",
    ],
    [
      "Strip A gains water",
      "Water moves from the pure water, where there is more water, into the potato cells by osmosis. The strip becomes longer, heavier and firm.",
    ],
    [
      "Strip B loses water",
      "Water moves out of the potato cells into the salty solution. The strip becomes shorter, lighter and soft.",
    ],
  ],
  {
    caption:
      "Osmosis is the movement of water through a partially permeable membrane from a dilute solution to a concentrated one.",
  },
);

const missingPotatoFlow = flow("Potato strip in salt solution", [
  [
    "Potato strip placed in strong salt solution",
    "The solution outside is more concentrated than the cell sap.",
  ],
  ["?"],
  [
    "Strip becomes shorter, lighter and soft",
    "The cells lose water and become flaccid.",
  ],
]);

const rootHairFlow = flow("How water enters a plant through a root hair", [
  [
    "Water in the soil",
    "Soil water is dilute because it has few dissolved substances.",
  ],
  [
    "Enters the root hair",
    "The cell sap in the root hair is more concentrated, so water enters by osmosis through the cell membrane.",
  ],
  [
    "Moves across the root",
    "Water passes from cell to cell by osmosis through the root cortex.",
  ],
  [
    "Enters the xylem",
    "Water enters the xylem vessels in the centre of the root.",
  ],
  [
    "Rises to the leaves",
    "Xylem carries the water up the stem to the leaves for photosynthesis.",
  ],
]);

const movementTable = table(
  ["Process", "Direction of movement", "Energy needed?"],
  [
    ["Diffusion", "High to low concentration", "No"],
    ["Osmosis", "From dilute to concentrated solution (water only)", "No"],
    ["Active transport", "Low to high concentration", "?"],
  ],
  "Comparing ways materials move",
);

const importanceTable = table(
  ["Situation", "Process involved"],
  [
    ["Oxygen entering the blood in the lungs", "Diffusion"],
    ["A root hair taking in water", "Osmosis"],
    ["Meat preserved with salt", "Osmosis"],
    ["Smell of cooking reaching the next room", "?"],
  ],
  "Everyday examples",
);

const fertFlow = flow(
  "From ovulation to birth",
  [
    [
      "Ovulation",
      "An ovary releases a mature egg cell into the oviduct (fallopian tube).",
    ],
    [
      "Fertilisation",
      "In the oviduct a sperm cell fuses with the egg cell to form a zygote.",
    ],
    [
      "Zygote divides",
      "As it moves along the oviduct the zygote divides again and again to form a ball of cells called an embryo.",
    ],
    [
      "Implantation",
      "After about 7 days the embryo sinks into the soft lining of the uterus and attaches there.",
    ],
    [
      "Placenta forms",
      "The placenta grows and the umbilical cord joins the embryo to it. The embryo is now called a foetus from about the ninth week.",
    ],
    [
      "Foetus grows",
      "The foetus grows inside the amniotic sac for about 40 weeks, which is about 9 months.",
    ],
    [
      "Birth",
      "Muscles of the uterus contract strongly, the baby is pushed out through the vagina and the cord is cut.",
    ],
  ],
  { caption: "Fertilisation takes place in the oviduct, not in the uterus." },
);

const missingFertFlow = flow("Fertilisation to implantation (missing step)", [
  ["Egg released from the ovary", "Ovulation."],
  ["Sperm fuses with egg in the oviduct", "A zygote forms."],
  [
    "Zygote divides to form an embryo",
    "Cells multiply as the ball of cells travels.",
  ],
  ["?"],
  [
    "Placenta develops",
    "The placenta forms from the uterus lining and the embryo tissues.",
  ],
]);

const prenatalTable = table(
  ["Do", "Avoid"],
  [
    ["Attend antenatal clinic regularly", "Alcohol"],
    ["Eat a balanced diet", "Smoking"],
    [
      "Take iron and folic acid tablets",
      "Taking drugs without a doctor's advice",
    ],
    ["Sleep under a treated mosquito net", "?"],
  ],
  "Prenatal care",
);

const placentaFlow = flow(
  "How the placenta exchanges materials",
  [
    [
      "Mother's blood in placenta",
      "Blood from the mother flows into spaces in the placenta. It carries oxygen, glucose, amino acids, vitamins and mineral salts.",
    ],
    [
      "Thin barrier",
      "A thin layer of cells separates the mother's blood from the foetus's blood. The two bloods do not mix.",
    ],
    [
      "Diffusion to the foetus",
      "Oxygen and food substances pass across to the foetus's blood and travel along the umbilical cord.",
    ],
    [
      "Wastes to the mother",
      "Carbon dioxide and urea pass from the foetus's blood to the mother's blood.",
    ],
    [
      "Mother removes wastes",
      "The mother's lungs and kidneys remove the wastes from her body.",
    ],
  ],
  {
    caption:
      "Alcohol, nicotine, drugs and some germs, including HIV, can also cross the placenta.",
  },
);

const missingPlacentaFlow = flow("Placenta exchange (missing step)", [
  ["Oxygen and nutrients in the mother's blood", "They are in the placenta."],
  ["?"],
  [
    "Foetus receives them through the umbilical cord",
    "The blood travels along the cord.",
  ],
]);

const stagesTable = table(
  ["Stage of pregnancy", "Months", "What happens"],
  [
    [
      "First",
      "1 to 3",
      "The organs begin to form and the heart starts to beat",
    ],
    ["Second", "4 to 6", "The foetus moves, the bones harden and hair grows"],
    ["Third", "7 to 9", "?"],
  ],
  "Three stages of pregnancy",
);

const breastTable = table(
  ["Benefit of breast milk", "Reason"],
  [
    ["Has all nutrients in correct amounts", "Good for growth of the baby"],
    ["Contains antibodies", "Protects against infections"],
    ["Is clean, warm and free", "No cost and no germs"],
    ["Strengthens bond", "Mother and baby stay close"],
  ],
  "Benefits of breastfeeding",
);

const stiTable = table(
  ["Infection", "Cause", "Prevention"],
  [
    [
      "HIV and AIDS",
      "Virus",
      "Abstain, be faithful, avoid sharing sharp objects, get tested",
    ],
    ["Syphilis", "Bacteria", "Abstain and treatment of infected people"],
    ["Gonorrhoea", "Bacteria", "Abstain and treatment of infected people"],
    [
      "Hepatitis B",
      "?",
      "Vaccination and avoiding contact with infected blood",
    ],
  ],
  "Sexually transmitted infections",
);

/* ------------------------------------------------------------------ */
/* 1a. The light microscope                                           */
/* ------------------------------------------------------------------ */

const microscope = makeConcept({
  slug: "the-light-microscope",
  title: "The light microscope",
  summary:
    "Name the parts of a light microscope, handle and focus it safely, calculate magnification and prepare a temporary slide of onion epidermis.",
  lesson: {
    objectives: [
      "Identify the parts of a light microscope and state their functions",
      "Calculate total magnification and describe how to focus and care for the microscope",
      "Describe how to prepare a temporary slide using onion epidermis and iodine stain",
    ],
    explanation: [
      "Most cells are too small to see with the naked eye. A light microscope uses light and glass lenses to make them look bigger. The eyepiece lens is at the top, the objective lenses are on the revolving nosepiece, the specimen sits on a slide on the stage, and a mirror or lamp sends light up through the hole in the stage. The coarse focus knob makes large movements and the fine focus knob makes small ones.",
      "Total magnification is found by multiplying the magnification of the eyepiece by that of the objective lens in use: magnification = eyepiece x objective. An eyepiece of x10 with an objective of x40 gives x400. A higher magnification shows more detail but a smaller area of the specimen.",
      "To use a microscope correctly, carry it with two hands, one holding the arm and the other supporting the base. Always start with the lowest power objective, focus with the coarse knob and then the fine knob, and only then change to a higher power using the fine knob alone. After use, return to low power, remove the slide, clean the lenses with lens paper and cover the microscope.",
      "A temporary slide is prepared for a short observation. Peel a thin layer of onion epidermis, lay it flat in a drop of water, add a drop of iodine to stain it, and lower a cover slip at an angle to avoid air bubbles. Under the microscope you will see rectangular cells with a cell wall, cytoplasm and a nucleus coloured by the iodine.",
    ],
    keyFacts: [
      {
        title: "Magnification",
        statement:
          "Total magnification = eyepiece magnification x objective magnification.",
      },
      {
        title: "Start low",
        statement: "Always focus first with the lowest power objective lens.",
      },
      {
        title: "Stain",
        statement:
          "Iodine solution stains cells so that the nucleus and other parts are seen clearly.",
      },
    ],
    workedExample: {
      problem:
        "A student uses an eyepiece lens of x10 and an objective lens of x40. What is the total magnification?",
      diagram: magnificationTable,
      steps: [
        "Write the rule: total magnification = eyepiece x objective.",
        "Substitute: $10 \\times 40$.",
        "Calculate: $400$.",
      ],
      answer: "x400",
    },
    commonMistakes: [
      "Adding the two magnifications instead of multiplying them",
      "Using the coarse focus knob when the high power objective is in place",
      "Starting to focus with the high power objective lens",
      "Dropping the cover slip flat, which traps air bubbles",
    ],
    realLifeLink:
      "Laboratory technicians in Kenyan hospitals use microscopes to look at blood slides and find malaria parasites in a patient's red blood cells.",
    diagrams: [microscopePartsTable, magnificationTable, focusFlow, slideFlow],
  },
  principles: [
    {
      kind: "formula",
      title: "Magnification",
      statement:
        "Total magnification = eyepiece magnification x objective magnification.",
    },
    {
      kind: "convention",
      title: "Low power first",
      statement:
        "Focus with the lowest power objective lens before changing to a higher one.",
    },
  ],
  questions: [
    vq({
      key: "sci8-micro-1",
      difficulty: "foundation",
      prompt:
        "Use the table. What is the function of the mirror or lamp of a microscope?",
      diagram: microscopePartsTable,
      answer: mcq(
        [
          "Holds the slide",
          "Sends light through the specimen",
          "Magnifies the specimen",
          "Makes the image sharp",
        ],
        1,
      ),
      finalAnswer: "Sends light through the specimen",
      steps: [
        s(
          "The mirror or lamp is below the stage",
          "It reflects or produces light that passes up through the thin specimen so it can be seen.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-micro-2",
      difficulty: "foundation",
      prompt:
        "A student uses an eyepiece lens of x10 and an objective lens of x10. Find the total magnification.",
      answer: { type: "numeric", value: 100 },
      finalAnswer: "x100",
      steps: [
        s(
          "Total magnification = eyepiece x objective",
          "Rule for a light microscope.",
          "M1",
        ),
        s("$10 \\times 10 = 100$", "Calculation.", "A1"),
      ],
    }),
    vq({
      key: "sci8-micro-3",
      difficulty: "standard",
      prompt:
        "Use the table. Which objective lens would be used with an x10 eyepiece to give a total magnification of x400?",
      diagram: magnificationTable,
      answer: mcq(["x4", "x10", "x40", "x100"], 2),
      finalAnswer: "x40",
      steps: [
        s(
          "Objective = total magnification divided by eyepiece",
          "Rearrange the formula.",
          "M1",
        ),
        s("$400 \\div 10 = 40$, so the objective is x40", "Calculation.", "A1"),
      ],
    }),
    vq({
      key: "sci8-micro-4",
      difficulty: "standard",
      prompt:
        "Use the flow chart on preparing a slide. Which step is missing at the question mark?",
      diagram: missingSlideFlow,
      answer: mcq(
        [
          "Add a drop of iodine stain",
          "Heat the slide over a flame",
          "Add a drop of acid",
          "Cut the onion into small pieces",
        ],
        0,
      ),
      finalAnswer: "Add a drop of iodine stain",
      steps: [
        s(
          "The stain is added after the specimen is in water and before the cover slip",
          "So that the parts of the cell show clearly.",
          "M1",
        ),
        s("The missing step is adding iodine", "Order of the procedure.", "A1"),
      ],
    }),
    vq({
      key: "sci8-micro-5",
      difficulty: "standard",
      prompt:
        "Use the flow chart on focusing the microscope. Which objective lens should be used first when starting to focus?",
      diagram: focusFlow,
      answer: {
        type: "text",
        accepted: [
          "lowest power",
          "low power",
          "the lowest power",
          "x4",
          "the shortest",
          "lowest power objective",
          "low power objective",
        ],
      },
      finalAnswer: "The lowest power objective lens (x4)",
      steps: [
        s(
          "Look at the second step of the flow chart",
          "It says to select low power first because it has the widest field of view and is easiest to focus.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-micro-6",
      difficulty: "advanced",
      prompt:
        "A student switches from an x10 to an x40 objective lens and the image becomes blurred. Which knob should be used to make it sharp?",
      diagram: focusFlow,
      answer: mcq(
        ["Coarse focus knob", "Fine focus knob", "Stage clips", "Mirror"],
        1,
      ),
      finalAnswer: "Fine focus knob",
      steps: [
        s(
          "At high power the objective lens is very close to the slide",
          "The coarse knob moves the tube too far and may crush the slide.",
          "M1",
        ),
        s(
          "Use the fine focus knob for small adjustments",
          "As in the last step of the flow chart.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 1b. Cells and levels of organisation                               */
/* ------------------------------------------------------------------ */

const cells = makeConcept({
  slug: "cell-structure-and-organisation",
  title: "Cell structure, specialised cells and levels of organisation",
  summary:
    "Describe the parts of plant and animal cells, compare the two, link specialised cells to their functions and arrange the levels of organisation.",
  lesson: {
    objectives: [
      "State the functions of the cell membrane, cytoplasm, nucleus, cell wall, vacuole, chloroplast and mitochondria",
      "Compare plant and animal cells and relate specialised cells to their functions",
      "Arrange the levels of organisation from cell to organism",
    ],
    explanation: [
      "All living things are made of cells. Every cell has a cell membrane that controls what enters and leaves, cytoplasm where chemical reactions take place, a nucleus that controls the activities of the cell, and mitochondria that release energy from food during respiration.",
      "Plant cells also have a cell wall made of cellulose that gives shape and support, a large central vacuole filled with cell sap, and chloroplasts with chlorophyll in the green parts, which carry out photosynthesis. Animal cells have no cell wall or chloroplasts, and any vacuoles are small. Plant cells store food as starch while animal cells store it as glycogen.",
      "Some cells are specialised: their shape and contents suit their job. A red blood cell is a disc with no nucleus and is full of haemoglobin to carry oxygen. A sperm cell has a tail to swim and many mitochondria for energy. A root hair cell has a long thin extension to give a large surface area for absorbing water. A nerve cell has a long fibre to carry messages. A palisade cell has many chloroplasts to carry out photosynthesis.",
      "In large organisms, cells are organised in levels. Cells of the same kind form a tissue, tissues make an organ, organs working together form an organ system and the organ systems make up the organism. For example, muscle cells form muscle tissue, which with other tissues forms the stomach, which belongs to the digestive system of a human being.",
    ],
    keyFacts: [
      {
        title: "Plant only",
        statement:
          "Cell wall, chloroplasts and a large permanent vacuole are found in plant cells but not in animal cells.",
      },
      {
        title: "Powerhouse",
        statement: "Mitochondria release energy by respiration.",
      },
      {
        title: "Levels",
        statement: "Cell, tissue, organ, organ system, organism.",
      },
    ],
    workedExample: {
      problem:
        "A cell has a cell wall, chloroplasts and a large vacuole. Is it a plant cell or an animal cell?",
      diagram: plantAnimalTable,
      steps: [
        "Check which features are in the table.",
        "A cell wall, chloroplasts and a large vacuole all belong to plant cells.",
      ],
      answer: "A plant cell",
    },
    commonMistakes: [
      "Saying the cell wall controls what enters the cell; the cell membrane does that",
      "Saying animal cells have no cell membrane",
      "Putting tissue after organ in the levels of organisation",
      "Saying chloroplasts are found in all plant cells; root cells have none",
    ],
    realLifeLink:
      "A doctor at a Kenyan health centre can tell if a patient has anaemia by looking at red blood cells, and tea and maize leaves are green because their palisade cells are full of chloroplasts.",
    diagrams: [
      cellsPicture,
      cellPartsTable,
      plantAnimalTable,
      specialisedTable,
      levelsFlow,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Specialised cell",
      statement:
        "A cell whose structure is adapted to carry out a particular function.",
    },
    {
      kind: "principle",
      title: "Levels of organisation",
      statement:
        "Cells form tissues, tissues form organs, organs form organ systems and organ systems form an organism.",
    },
  ],
  questions: [
    vq({
      key: "sci8-cell-1",
      difficulty: "foundation",
      prompt: "Which part of a cell controls all its activities?",
      answer: mcq(["Cell membrane", "Nucleus", "Vacuole", "Cell wall"], 1),
      finalAnswer: "Nucleus",
      steps: [
        s(
          "The nucleus contains the instructions of the cell",
          "It controls growth, repair and reproduction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-cell-2",
      difficulty: "foundation",
      prompt:
        "Use the table. Does an animal cell have a large permanent vacuole?",
      diagram: cellPartsTable,
      answer: {
        type: "text",
        accepted: [
          "no",
          "no it does not",
          "it does not",
          "small or none",
          "not large",
        ],
      },
      finalAnswer: "No (a plant cell has the large vacuole)",
      steps: [
        s(
          "Compare the vacuole row with the table of plant and animal cells",
          "Animal cells have small or no vacuoles.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-cell-3",
      difficulty: "standard",
      prompt:
        "Which of the two cells in the picture is the plant cell, the left or the right? (Plant cells have a regular shape and a cell wall.)",
      diagram: cellsPicture,
      answer: {
        type: "text",
        accepted: ["left", "the left", "left one", "the left one", "left cell"],
      },
      finalAnswer: "The left cell",
      steps: [
        s(
          "The plant cell has a fixed, regular outline and is drawn on the left",
          "The animal cell on the right has a round or irregular shape.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-cell-4",
      difficulty: "standard",
      prompt:
        "Use the table. A palisade cell is full of chloroplasts. What is its function?",
      diagram: specialisedTable,
      answer: mcq(
        [
          "Carry oxygen",
          "Absorb water",
          "Carry out photosynthesis",
          "Carry messages",
        ],
        2,
      ),
      finalAnswer: "Carry out photosynthesis",
      steps: [
        s("Chloroplasts contain chlorophyll", "They trap light energy.", "M1"),
        s(
          "So the cell makes food by photosynthesis",
          "Adaptation to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-cell-5",
      difficulty: "standard",
      prompt:
        "Use the flow chart. Which levels of organisation are missing, in order, at the two question marks?",
      diagram: missingLevelsFlow,
      answer: mcq(
        [
          "Tissue, then organ system",
          "Organ system, then tissue",
          "Tissue, then organ",
          "Organ, then tissue",
        ],
        0,
      ),
      finalAnswer: "Tissue, then organ system",
      steps: [
        s(
          "Cells join to form tissues, between cell and organ",
          "First missing level.",
          "M1",
        ),
        s(
          "Organs join to form organ systems, between organ and organism",
          "Second missing level.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-cell-6",
      difficulty: "advanced",
      prompt:
        "Which feature of a red blood cell makes it well suited for carrying as much oxygen as possible?",
      diagram: specialisedTable,
      answer: mcq(
        [
          "It has no nucleus, so there is more room for haemoglobin",
          "It has a long tail",
          "It has many chloroplasts",
          "It has a thick cell wall",
        ],
        0,
      ),
      finalAnswer: "It has no nucleus, so there is more room for haemoglobin",
      steps: [
        s(
          "Haemoglobin carries the oxygen",
          "More haemoglobin means more oxygen carried.",
          "M1",
        ),
        s(
          "Without a nucleus, there is more space for haemoglobin",
          "Adaptation of a red blood cell.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2a. Diffusion                                                      */
/* ------------------------------------------------------------------ */

const diffusion = makeConcept({
  slug: "diffusion",
  title: "Diffusion and factors affecting its rate",
  summary:
    "Explain diffusion with everyday examples, the factors that change its rate and why it matters for gas exchange.",
  lesson: {
    objectives: [
      "Define diffusion and give examples from experiments and daily life",
      "Describe how temperature, concentration gradient, surface area and size of molecules affect the rate of diffusion",
      "Explain the importance of diffusion in living things",
    ],
    explanation: [
      "Particles of gases and liquids are always moving. Diffusion is the movement of particles from a region of higher concentration to a region of lower concentration. It continues until the particles are evenly spread. Diffusion needs no energy from the cell and is a passive process.",
      "You can see diffusion when a crystal of potassium permanganate is placed in still water. The purple colour slowly spreads through the water without stirring. You can smell food cooking in a kitchen from the next room because the particles diffuse through the air. Cells also take in oxygen and give out carbon dioxide by diffusion across the cell membrane.",
      "Four factors affect the rate of diffusion. A higher temperature makes particles move faster, so diffusion is faster. A steeper concentration gradient, which is a bigger difference between the two regions, makes it faster. A larger surface area allows more particles to cross at once. Smaller molecules diffuse faster than larger ones.",
      "Diffusion is important in living things. Oxygen moves from the air in the alveoli into the blood and carbon dioxide moves the other way. Plants take in carbon dioxide through their stomata by diffusion. Digested food moves from the small intestine into the blood. The alveoli have a thin wall, a moist surface and many capillaries so that diffusion is fast.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement:
          "Diffusion is the movement of particles from a region of higher concentration to a region of lower concentration.",
      },
      {
        title: "Passive",
        statement: "Diffusion needs no energy from the cell.",
      },
      {
        title: "Rate",
        statement:
          "Diffusion is faster at higher temperature, with a steeper concentration gradient, a larger surface area and smaller molecules.",
      },
    ],
    workedExample: {
      problem:
        "Purple potassium permanganate spreads through warm water faster than through cold water. Explain why.",
      diagram: diffusionTable,
      steps: [
        "Warm water gives particles more energy.",
        "The particles move faster and collide more often.",
        "So they spread more quickly from the crystal into the water.",
      ],
      answer:
        "A higher temperature makes the particles move faster, so diffusion is faster.",
    },
    commonMistakes: [
      "Saying that particles move from low to high concentration in diffusion",
      "Confusing diffusion with osmosis; osmosis is only for water through a membrane",
      "Thinking diffusion stops because particles stop moving; they still move but there is no net movement",
    ],
    realLifeLink:
      "The smell of mandazi frying or of a mango tree in flower reaches you by diffusion, and every breath you take sends oxygen into your blood in the same way.",
    diagrams: [diffusionTable, diffusionFactorsTable, alveoliFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Diffusion",
      statement:
        "The net movement of particles from a region of higher concentration to a region of lower concentration.",
    },
    {
      kind: "property",
      title: "Rate of diffusion",
      statement:
        "Rate increases with temperature, concentration gradient and surface area, and decreases as molecule size increases.",
    },
  ],
  questions: [
    vq({
      key: "sci8-diff-1",
      difficulty: "foundation",
      prompt: "Which of these is an example of diffusion?",
      answer: mcq(
        [
          "The smell of cooking spreading through a house",
          "Water rising up a straw",
          "A stone sinking in water",
          "Sugar being cut into cubes",
        ],
        0,
      ),
      finalAnswer: "The smell of cooking spreading through a house",
      steps: [
        s(
          "Particles of the smell move from the kitchen, where there are many, to other rooms, where there are few",
          "Movement from high to low concentration.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-diff-2",
      difficulty: "foundation",
      prompt:
        "In diffusion, particles move from a region of ____ concentration to a region of ____ concentration. Which pair is correct?",
      answer: mcq(["low, high", "high, low", "high, high", "low, low"], 1),
      finalAnswer: "High, low",
      steps: [
        s(
          "This is the definition of diffusion",
          "Down the concentration gradient.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-diff-3",
      difficulty: "standard",
      prompt:
        "Use the table. At 10 degrees C the colour took 12 minutes to spread, and at 30 degrees C it took 7 minutes. What is the most likely time at 50 degrees C?",
      diagram: diffusionTable,
      answer: mcq(["2 minutes", "4 minutes", "9 minutes", "15 minutes"], 1),
      finalAnswer: "4 minutes",
      steps: [
        s(
          "The time falls as the temperature rises",
          "Higher temperature gives faster diffusion.",
          "M1",
        ),
        s(
          "Only 4 minutes is less than 7 minutes and follows the trend sensibly",
          "Choose the reasonable value.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-diff-4",
      difficulty: "standard",
      prompt:
        "Use the table. How does a larger surface area affect the rate of diffusion?",
      diagram: diffusionFactorsTable,
      answer: {
        type: "text",
        accepted: [
          "faster",
          "it is faster",
          "increases",
          "it increases",
          "speeds up",
          "diffusion is faster",
          "increases the rate",
        ],
      },
      finalAnswer: "It makes diffusion faster",
      steps: [
        s(
          "A larger surface lets more particles cross at the same time",
          "So the rate increases.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-diff-5",
      difficulty: "standard",
      prompt:
        "Use the flow chart. Which step is missing between the air in the alveolus and the red blood cells carrying oxygen?",
      diagram: missingAlveoliFlow,
      answer: mcq(
        [
          "Oxygen diffuses across the thin walls into the blood",
          "Oxygen is made in the alveolus",
          "Oxygen is digested",
          "Oxygen is pushed by the heart into the alveolus",
        ],
        0,
      ),
      finalAnswer: "Oxygen diffuses across the thin walls into the blood",
      steps: [
        s(
          "There is more oxygen in the alveolus than in the blood",
          "Concentration gradient.",
          "M1",
        ),
        s(
          "Oxygen diffuses through the thin walls into the blood",
          "Missing step.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-diff-6",
      difficulty: "advanced",
      prompt:
        "Which feature of the alveoli does NOT help to increase the rate of diffusion of oxygen?",
      diagram: alveoliFlow,
      answer: mcq(
        [
          "Walls that are one cell thick",
          "A large total surface area",
          "A thick, dry wall",
          "A rich supply of blood capillaries",
        ],
        2,
      ),
      finalAnswer: "A thick, dry wall",
      steps: [
        s(
          "Gases must dissolve and cross a short distance",
          "A thin moist wall helps diffusion.",
          "M1",
        ),
        s(
          "A thick, dry wall would slow diffusion down",
          "So it is not a feature of alveoli.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2b. Osmosis and active transport                                   */
/* ------------------------------------------------------------------ */

const osmosis = makeConcept({
  slug: "osmosis-and-active-transport",
  title: "Osmosis and active transport",
  summary:
    "Explain osmosis using visking tubing, potato strips and raisins, introduce active transport and link these processes to roots, preserving food and wilting.",
  lesson: {
    objectives: [
      "Define osmosis and describe experiments with visking tubing, potato strips and raisins",
      "State what active transport is and how it differs from diffusion and osmosis",
      "Explain the importance of osmosis in root water uptake, preserving food and wilting",
    ],
    explanation: [
      "Osmosis is the movement of water from a dilute solution (with more water) to a concentrated solution (with less water) through a partially permeable membrane. Cell membranes and visking tubing are partially permeable: they let water and small molecules through, but not large ones such as sugar or starch. Osmosis needs no energy.",
      "In a visking tubing experiment, a bag filled with strong sugar solution is tied and placed in a beaker of pure water. Water moves into the bag by osmosis, so the bag becomes firm and swollen. In the potato strip experiment, a strip in pure water gains mass and becomes firm, while a strip in strong salt solution loses water, shrinks and becomes soft. Raisins soaked in water swell for the same reason.",
      "Plants take in water from the soil by osmosis through root hair cells, because the cell sap is more concentrated than the soil water. When a plant cell is full of water it is turgid, and turgid cells support soft stems and leaves. If a plant loses more water than it takes in, its cells become flaccid and the plant wilts. Salting fish or meat and adding sugar to jam preserves food because the strong salt or sugar draws water out of bacteria and fungi by osmosis, so they cannot grow.",
      "Active transport moves substances from a region of low concentration to a region of high concentration, which is against the concentration gradient. It needs energy from respiration. For example, root hair cells can take in mineral salts from the soil even when the soil has fewer salts than the cell sap.",
    ],
    keyFacts: [
      {
        title: "Osmosis",
        statement:
          "The movement of water through a partially permeable membrane from a dilute solution to a concentrated solution.",
      },
      {
        title: "Active transport",
        statement:
          "Movement of substances against a concentration gradient using energy.",
      },
      {
        title: "Wilting",
        statement:
          "A plant wilts when its cells lose water and become flaccid.",
      },
    ],
    workedExample: {
      problem:
        "A potato strip of mass 20 g is left in strong salt solution and its mass falls to 17 g. Find the percentage loss in mass.",
      diagram: osmosisTable,
      steps: [
        "Loss in mass = $20 - 17 = 3$ g.",
        "Percentage loss = $\\frac{3}{20} \\times 100$.",
        "$= 15\\%$.",
      ],
      answer: "15%",
    },
    commonMistakes: [
      "Saying that salt moves into the potato; water moves out of the potato",
      "Saying osmosis is the movement of any particles; it is only water",
      "Forgetting that active transport needs energy",
      "Saying that a wilted plant has too much water",
    ],
    realLifeLink:
      "Kenyan fishing communities at Lake Victoria salt and dry fish, and people in Kenya add sugar to make jam. A bunch of sukuma wiki that is left in the sun wilts, and sprinkling it with water makes it crisp again as the cells take up water.",
    diagrams: [
      osmosisTable,
      potatoFlow,
      rootHairFlow,
      movementTable,
      importanceTable,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Osmosis",
      statement:
        "The movement of water from a dilute solution to a concentrated solution through a partially permeable membrane.",
    },
    {
      kind: "definition",
      title: "Active transport",
      statement:
        "The movement of substances from a low to a high concentration using energy from respiration.",
    },
  ],
  questions: [
    vq({
      key: "sci8-osmo-1",
      difficulty: "foundation",
      prompt:
        "Dry raisins are soaked in water for several hours. What happens to them?",
      answer: mcq(
        [
          "They shrink",
          "They swell",
          "They stay the same",
          "They dissolve completely",
        ],
        1,
      ),
      finalAnswer: "They swell",
      steps: [
        s(
          "The raisin cells contain a concentrated sugar solution",
          "Water moves in by osmosis and the raisins swell.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-osmo-2",
      difficulty: "foundation",
      prompt: "Use the table. Does active transport need energy?",
      diagram: movementTable,
      answer: {
        type: "text",
        accepted: ["yes", "yes it does", "it does", "energy is needed"],
      },
      finalAnswer: "Yes",
      steps: [
        s(
          "Active transport moves substances from low to high concentration",
          "This is against the gradient, so energy from respiration is needed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-osmo-3",
      difficulty: "standard",
      prompt:
        "Use the table. Calculate the percentage change in mass of potato strip B in strong salt solution.",
      diagram: osmosisTable,
      answer: { type: "numeric", value: 20, unit: "%" },
      finalAnswer: "20% loss",
      steps: [
        s("Change in mass = $10 - 8 = 2$ g", "Mass lost.", "M1"),
        s("$\\frac{2}{10} \\times 100 = 20\\%$", "Percentage loss.", "A1"),
      ],
    }),
    vq({
      key: "sci8-osmo-4",
      difficulty: "standard",
      prompt:
        "Use the flow chart. What is the missing step when a potato strip is placed in strong salt solution?",
      diagram: missingPotatoFlow,
      answer: mcq(
        [
          "Water moves out of the cells by osmosis",
          "Water moves into the cells by osmosis",
          "Salt moves into the cells by diffusion only",
          "The cells make more water",
        ],
        0,
      ),
      finalAnswer: "Water moves out of the cells by osmosis",
      steps: [
        s(
          "The solution outside is more concentrated than the cell sap",
          "So it has less water.",
          "M1",
        ),
        s(
          "Water moves out of the cells to the salt solution",
          "This makes the strip shorter, lighter and soft.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-osmo-5",
      difficulty: "standard",
      prompt:
        "Use the flow chart on the root. Through which tissue does water travel up the stem after it has crossed the root?",
      diagram: rootHairFlow,
      answer: {
        type: "text",
        accepted: ["xylem", "the xylem", "xylem vessels", "xylem tissue"],
      },
      finalAnswer: "Xylem",
      steps: [
        s(
          "The fourth step of the flow chart says water enters the xylem vessels",
          "Xylem carries water up to the leaves.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-osmo-6",
      difficulty: "advanced",
      prompt: "Why does adding a lot of salt to meat help to preserve it?",
      diagram: importanceTable,
      answer: mcq(
        [
          "It makes the meat taste better",
          "Salt draws water out of bacteria by osmosis, so they cannot grow",
          "Salt gives bacteria food",
          "Salt makes the meat warm",
        ],
        1,
      ),
      finalAnswer:
        "Salt draws water out of bacteria by osmosis, so they cannot grow",
      steps: [
        s(
          "Strong salt solution is more concentrated than the contents of bacterial cells",
          "Water leaves the bacteria by osmosis.",
          "M1",
        ),
        s(
          "The bacteria dry up and cannot grow, so the meat does not rot",
          "Preservation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3a. Fertilisation to birth                                         */
/* ------------------------------------------------------------------ */

const fertilisation = makeConcept({
  slug: "fertilisation-and-development",
  title: "Fertilisation, implantation and the placenta",
  summary:
    "Follow the journey from ovulation and fertilisation in the oviduct to implantation, and explain the functions of the placenta and umbilical cord.",
  lesson: {
    objectives: [
      "Describe fertilisation in the oviduct and implantation in the uterus",
      "State the functions of the placenta, umbilical cord and amniotic fluid",
      "Describe how the placenta exchanges materials between the mother and the foetus",
    ],
    explanation: [
      "Each month an ovary releases a mature egg cell in a process called ovulation. The egg enters the oviduct (fallopian tube). If sperm cells are present after sexual intercourse, one sperm cell fuses with the egg cell in the oviduct. This is fertilisation, and it forms a zygote.",
      "The zygote divides repeatedly while it travels down the oviduct and forms a ball of cells called an embryo. After about a week the embryo reaches the uterus and sinks into its thick, soft lining. This is implantation. If the embryo does not implant, there is no pregnancy.",
      "The placenta grows from the embryo and the lining of the uterus. It is connected to the foetus by the umbilical cord, which has blood vessels. The foetus lies in the amniotic sac filled with amniotic fluid, which protects it from knocks and keeps the temperature steady. The placenta lets oxygen, glucose, amino acids, vitamins and mineral salts pass from the mother's blood to the foetus's blood, and carbon dioxide and urea pass the other way. The two bloods do not mix. The placenta also makes hormones that maintain the pregnancy and acts as a barrier to many germs.",
      "The foetus grows for about 40 weeks, which is about 9 months. During birth, strong contractions of the muscles of the uterus push the baby out through the vagina. The umbilical cord is then tied and cut, and the placenta, called the afterbirth, comes out soon after.",
    ],
    keyFacts: [
      {
        title: "Fertilisation",
        statement:
          "The fusion of a sperm cell with an egg cell in the oviduct to form a zygote.",
      },
      {
        title: "Implantation",
        statement: "The attachment of the embryo to the lining of the uterus.",
      },
      {
        title: "Placenta",
        statement:
          "Exchanges oxygen, food and wastes between the mother's blood and the foetus's blood.",
      },
    ],
    workedExample: {
      problem: "Where does fertilisation take place and what is formed?",
      diagram: fertFlow,
      steps: [
        "Look at the second step of the flow chart.",
        "A sperm cell fuses with the egg cell in the oviduct.",
        "The cell formed is the zygote.",
      ],
      answer: "In the oviduct; a zygote is formed",
    },
    commonMistakes: [
      "Saying that fertilisation takes place in the uterus",
      "Saying that the mother's blood flows into the foetus; the two bloods do not mix",
      "Confusing the umbilical cord with the placenta",
      "Mixing up fertilisation with implantation",
    ],
    realLifeLink:
      "At antenatal clinics in Kenyan health centres, nurses use an ultrasound scan or listen to the heartbeat of the foetus to check that the placenta and baby are healthy.",
    diagrams: [fertFlow, placentaFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Fertilisation",
      statement:
        "The fusion of a male sex cell (sperm) with a female sex cell (egg) to form a zygote.",
    },
    {
      kind: "principle",
      title: "Placental exchange",
      statement:
        "Substances pass between the mother's and the foetus's blood across the placenta without the two bloods mixing.",
    },
  ],
  questions: [
    vq({
      key: "sci8-fert-1",
      difficulty: "foundation",
      prompt:
        "In which part of the female reproductive system does fertilisation normally take place?",
      answer: mcq(["Uterus", "Vagina", "Oviduct", "Ovary"], 2),
      finalAnswer: "Oviduct",
      steps: [
        s(
          "The egg cell travels along the oviduct after ovulation",
          "The sperm meets and fertilises it there.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-fert-2",
      difficulty: "foundation",
      prompt:
        "What name is given to the cell formed when a sperm cell fuses with an egg cell?",
      answer: { type: "text", accepted: ["zygote", "a zygote", "the zygote"] },
      finalAnswer: "Zygote",
      steps: [
        s(
          "Fusion of the sperm and the egg forms a zygote",
          "It then divides to form an embryo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-fert-3",
      difficulty: "standard",
      prompt:
        "Use the flow chart. What is the missing step between the embryo forming and the placenta developing?",
      diagram: missingFertFlow,
      answer: mcq(
        [
          "Birth of the baby",
          "Implantation in the lining of the uterus",
          "Ovulation",
          "Menstruation",
        ],
        1,
      ),
      finalAnswer: "Implantation in the lining of the uterus",
      steps: [
        s(
          "The embryo reaches the uterus",
          "It attaches to the uterus lining.",
          "M1",
        ),
        s(
          "This is implantation, and the placenta grows afterwards",
          "Order of the process.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-fert-4",
      difficulty: "standard",
      prompt:
        "Use the flow chart. Which step comes immediately after fertilisation?",
      diagram: fertFlow,
      answer: mcq(
        ["Implantation", "The zygote divides", "Birth", "Ovulation"],
        1,
      ),
      finalAnswer: "The zygote divides",
      steps: [
        s(
          "In the flow chart, the step after fertilisation is the zygote divides",
          "It forms a ball of cells, the embryo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-fert-5",
      difficulty: "standard",
      prompt:
        "Use the placenta flow chart. Which missing step belongs at the question mark?",
      diagram: missingPlacentaFlow,
      answer: mcq(
        [
          "They diffuse across the thin placenta into the foetus's blood",
          "They mix directly with the foetus's blood",
          "They are made by the foetus",
          "They are digested in the uterus",
        ],
        0,
      ),
      finalAnswer:
        "They diffuse across the thin placenta into the foetus's blood",
      steps: [
        s(
          "The mother's blood has more oxygen and nutrients than the foetus's blood",
          "Concentration gradient.",
          "M1",
        ),
        s(
          "They pass across the thin barrier without the bloods mixing",
          "Exchange in the placenta.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-fert-6",
      difficulty: "advanced",
      prompt: "Why must a pregnant mother avoid alcohol and smoking?",
      diagram: placentaFlow,
      answer: mcq(
        [
          "They stay in the mother's stomach",
          "They cannot reach the foetus",
          "They make the placenta thicker only",
          "They cross the placenta and can harm the foetus",
        ],
        3,
      ),
      finalAnswer: "They cross the placenta and can harm the foetus",
      steps: [
        s(
          "Alcohol and nicotine pass from the mother's blood to the foetus across the placenta",
          "Harmful substances are not filtered out completely.",
          "M1",
        ),
        s(
          "They can slow growth or damage organs of the foetus",
          "So they must be avoided.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3b. Pregnancy, birth and care                                      */
/* ------------------------------------------------------------------ */

const pregnancy = makeConcept({
  slug: "pregnancy-birth-and-care",
  title: "Pregnancy, birth, care of the newborn and STIs",
  summary:
    "Describe the stages of pregnancy, prenatal care, birth, breastfeeding and how to prevent STIs including HIV.",
  lesson: {
    objectives: [
      "Describe the stages of pregnancy and the length of gestation",
      "Outline prenatal care, birth and care of the newborn including breastfeeding",
      "State ways of preventing sexually transmitted infections including HIV",
    ],
    explanation: [
      "Gestation is the time a baby develops in the uterus. In humans it is about 40 weeks, or about 9 months. It is divided into three stages of about three months each. In the first stage the organs form and the heart begins to beat. In the second the foetus moves and the mother can feel it, and the bones harden. In the third the foetus grows quickly, gains weight and usually turns head-down ready for birth.",
      "Prenatal care means the care of the mother during pregnancy. She should attend antenatal clinic regularly, eat a balanced diet, take iron and folic acid supplements, sleep under a treated mosquito net, be tested for HIV and treated if needed, and rest. She must avoid alcohol, smoking, harmful drugs and unprescribed medicine. Birth should take place in a health facility with a trained health worker.",
      "A newborn needs warmth, cleanliness and clean cord care. Immunisation against diseases such as polio, measles and tuberculosis begins at birth following the Ministry of Health schedule, and the baby should be taken to the clinic for check-ups and growth monitoring. Breast milk should be the only food for the first six months. It has all the nutrients in the correct amounts, contains antibodies that protect against infections, is clean, free and always at the right temperature, and helps the bond between mother and child. Breastfeeding also helps the mother's uterus to return to normal size.",
      "Sexually transmitted infections (STIs) are passed from person to person through sexual contact. They include syphilis, gonorrhoea, hepatitis B and HIV. HIV is a virus that weakens the immune system and can lead to AIDS. HIV is spread through unprotected sex, sharing needles or other sharp objects, infected blood, and from an infected mother to her child during pregnancy, birth or breastfeeding. It is not spread by hugging, shaking hands, sharing food or mosquito bites. Prevention includes abstaining from sex, being faithful to one tested partner, avoiding sharing sharp objects, getting tested, and using medicine called ARVs so that an infected mother does not pass the virus to her baby. People living with HIV should be treated with respect and care.",
    ],
    keyFacts: [
      {
        title: "Gestation",
        statement:
          "The period of pregnancy in humans lasts about 40 weeks, or about 9 months.",
      },
      {
        title: "Breast milk",
        statement:
          "Breast milk contains all nutrients and antibodies the baby needs for the first six months.",
      },
      {
        title: "HIV prevention",
        statement:
          "Abstain, be faithful, avoid sharing sharp objects, get tested and take medicine to prevent mother-to-child transmission.",
      },
    ],
    workedExample: {
      problem:
        "A baby is due 40 weeks after fertilisation. About how many months is this if there are about 4.3 weeks in a month?",
      diagram: stagesTable,
      steps: [
        "Divide the weeks by weeks in a month: $40 \\div 4.3$.",
        "$40 \\div 4.3 \\approx 9.3$.",
        "Round to the nearest whole number: 9.",
      ],
      answer: "About 9 months",
    },
    commonMistakes: [
      "Saying that HIV spreads by hugging, sharing food or mosquito bites",
      "Saying that gestation is 9 weeks; it is about 40 weeks",
      "Thinking that all medicines are safe in pregnancy",
      "Forgetting that people living with HIV deserve respect and care",
    ],
    realLifeLink:
      "In Kenya, mothers are encouraged to attend at least four antenatal visits, deliver in a health facility and take the baby for immunisation using the Mother and Child Health booklet.",
    diagrams: [
      stagesTable,
      flow(
        "From pregnancy to caring for the newborn",
        [
          [
            "Pregnancy confirmed",
            "Missed periods and a test at a clinic confirm pregnancy. The mother should start prenatal (antenatal) clinic visits early.",
          ],
          [
            "Prenatal care",
            "Regular check-ups measure the mother's blood pressure and the baby's growth. The mother eats a balanced diet, takes iron and folic acid, and avoids alcohol, smoking and unprescribed drugs.",
          ],
          [
            "Foetus develops",
            "Over about 40 weeks (9 months) the foetus grows in the uterus, getting food and oxygen through the placenta and umbilical cord.",
          ],
          [
            "Labour and birth",
            "The muscles of the uterus contract strongly, the cervix widens and the baby is pushed out through the vagina, usually head first. A health facility is the safest place to give birth.",
          ],
          [
            "Cutting the cord",
            "The umbilical cord is clamped and cut. The placenta (afterbirth) is then pushed out.",
          ],
          [
            "Care of the newborn",
            "The baby is dried and kept warm, breastfed within the first hour, immunised at the clinic and taken for regular growth checks.",
          ],
        ],
        { caption: "The main stages from pregnancy to newborn care." },
      ),
      prenatalTable,
      breastTable,
      stiTable,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Gestation",
      statement:
        "The period from fertilisation to birth, about 40 weeks (9 months) in humans.",
    },
    {
      kind: "principle",
      title: "Exclusive breastfeeding",
      statement:
        "A baby should receive only breast milk for the first six months of life.",
    },
  ],
  questions: [
    vq({
      key: "sci8-preg-1",
      difficulty: "foundation",
      prompt: "About how many weeks does a human pregnancy (gestation) last?",
      answer: { type: "numeric", value: 40, tolerance: 2, unit: "weeks" },
      finalAnswer: "About 40 weeks (9 months)",
      steps: [
        s("Human gestation is about 40 weeks", "That is about 9 months.", "B1"),
      ],
    }),
    vq({
      key: "sci8-preg-2",
      difficulty: "foundation",
      prompt: "Which of these is a benefit of breast milk?",
      diagram: breastTable,
      answer: mcq(
        [
          "It contains antibodies",
          "It is expensive",
          "It contains no nutrients",
          "It must be boiled",
        ],
        0,
      ),
      finalAnswer: "It contains antibodies",
      steps: [
        s(
          "Antibodies in breast milk protect the baby from infections",
          "See the table.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-preg-3",
      difficulty: "standard",
      prompt:
        "Use the table. At which stage of pregnancy do the organs of the foetus begin to form?",
      diagram: stagesTable,
      answer: mcq(
        ["Second stage", "Third stage", "Before fertilisation", "First stage"],
        3,
      ),
      finalAnswer: "First stage (months 1 to 3)",
      steps: [
        s(
          "Read the first row of the table",
          "Organs form and the heart begins to beat in months 1 to 3.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-preg-4",
      difficulty: "standard",
      prompt:
        "Use the flow chart. How many weeks does the foetus grow for before birth?",
      diagram: fertFlow,
      answer: { type: "numeric", value: 40, tolerance: 2, unit: "weeks" },
      finalAnswer: "About 40 weeks",
      steps: [
        s(
          "The foetus grows step of the flow chart says about 40 weeks",
          "Read the chart.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci8-preg-5",
      difficulty: "standard",
      prompt:
        "Which of these is a way of passing HIV from one person to another?",
      diagram: stiTable,
      answer: mcq(
        [
          "Shaking hands",
          "Sharing a cup",
          "Sharing needles or razor blades",
          "Being bitten by a mosquito",
        ],
        2,
      ),
      finalAnswer: "Sharing needles or razor blades",
      steps: [
        s(
          "HIV is carried in infected blood and body fluids",
          "Sharp objects with blood can pass the virus.",
          "M1",
        ),
        s(
          "Handshakes, cups and mosquitoes do not spread HIV",
          "Common myths.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci8-preg-6",
      difficulty: "advanced",
      prompt:
        "A pregnant mother is found to have HIV. Which action best reduces the chance of passing the virus to her baby?",
      answer: mcq(
        [
          "Taking ARV medicine under the care of a health worker",
          "Stopping antenatal clinic visits",
          "Avoiding breast milk and all food",
          "Using traditional herbs only",
        ],
        0,
      ),
      finalAnswer: "Taking ARV medicine under the care of a health worker",
      steps: [
        s(
          "ARVs reduce the amount of virus in her blood",
          "Fewer viruses can pass to the baby.",
          "M1",
        ),
        s(
          "Clinic care helps protect both the mother and the baby",
          "Prenatal care.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

export const livingThings8: StrandSeed = {
  slug: "living-things-and-the-environment",
  title: "Living Things and the Environment",
  subStrands: [
    {
      slug: "the-cell",
      title: "The Cell",
      description:
        "The light microscope, plant and animal cells, specialised cells and levels of organisation.",
      concepts: [microscope, cells],
    },
    {
      slug: "movement-of-materials-in-and-out-of-the-cell",
      title: "Movement of materials into and out of the cell",
      description:
        "Diffusion, osmosis and active transport, and why they matter to living things.",
      concepts: [diffusion, osmosis],
    },
    {
      slug: "reproduction-in-human-beings",
      title: "Reproduction in human beings",
      description:
        "Fertilisation, the placenta, pregnancy, birth, care of the newborn and prevention of STIs.",
      concepts: [fertilisation, pregnancy],
    },
  ],
};
