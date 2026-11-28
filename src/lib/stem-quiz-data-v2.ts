import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";
import type { StemQuizQuestion } from "./stem-quiz-data.ts";

/**
 * Interactive check-for-understanding questions for the authored Grades 3-5
 * lessons (Akademik STEM Volume 2). Outer array index matches lesson order.
 */
export const STEM_QUIZ_V2: Record<
  StemCourseSlug,
  Partial<Record<StemGradeId, StemQuizQuestion[][]>>
> = {
  mathematics: {
    "3": [
      [
        {
          q: "In 6,482, what does the digit 4 represent?",
          options: ["4 ones", "40", "400", "4,000"],
          answer: 2,
        },
        {
          q: "What is 7,649 rounded to the nearest hundred?",
          options: ["7,600", "7,700", "8,000", "7,000"],
          answer: 0,
        },
        {
          q: "A good estimate for 398 + 612 is about…",
          options: ["900", "1,000", "1,200", "500"],
          answer: 1,
        },
      ],
      [
        {
          q: "What is 8 × 7?",
          options: ["54", "56", "63", "48"],
          answer: 1,
        },
        {
          q: "63 ÷ 9 = ?",
          options: ["6", "7", "8", "9"],
          answer: 1,
        },
        {
          q: "29 biscuits are packed in boxes of 6. How many FULL boxes and how many left over?",
          options: [
            "4 boxes, 5 left",
            "5 boxes, 0 left",
            "4 boxes, 6 left",
            "3 boxes, 11 left",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "In a fraction, the DENOMINATOR tells you…",
          options: [
            "How many parts are selected",
            "How many equal parts make the whole",
            "The size of the numerator",
          ],
          answer: 1,
        },
        {
          q: "Which fraction is GREATER: 4/5 or 7/10?",
          options: ["7/10", "4/5", "They are equal"],
          answer: 1,
        },
        {
          q: "Which pair shows EQUIVALENT fractions?",
          options: ["1/2 and 2/3", "2/4 and 3/6", "1/3 and 2/3"],
          answer: 1,
        },
      ],
    ],
    "4": [
      [
        {
          q: "To make an equivalent fraction, you can multiply numerator and denominator by…",
          options: ["Different numbers", "The same non-zero number", "Zero"],
          answer: 1,
        },
        {
          q: "What is 1/4 + 1/4?",
          options: ["1/8", "2/8", "2/4", "1/2 + 1/2"],
          answer: 2,
        },
        {
          q: "3/6 is equivalent to which simpler fraction?",
          options: ["1/2", "1/3", "2/3", "3/3"],
          answer: 0,
        },
      ],
      [
        {
          q: "What is the perimeter of a rectangle 8 cm long and 5 cm wide?",
          options: ["13 cm", "40 cm", "26 cm", "80 cm"],
          answer: 2,
        },
        {
          q: "Area is measured in…",
          options: ["cm", "cm²", "grams", "litres"],
          answer: 1,
        },
        {
          q: "The area of a 6 cm × 4 cm rectangle is…",
          options: ["10 cm²", "20 cm²", "24 cm²", "48 cm²"],
          answer: 2,
        },
      ],
      [
        {
          q: "An angle of exactly 90° is called…",
          options: ["Acute", "Right", "Obtuse", "Straight"],
          answer: 1,
        },
        {
          q: "In coordinates (x, y), which do you do FIRST?",
          options: ["Move vertically", "Move horizontally", "Add the numbers"],
          answer: 1,
        },
        {
          q: "A square has…",
          options: [
            "Four equal sides and four right angles",
            "Three sides",
            "No angles",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "What does 37% mean?",
          options: ["37 per 10", "37 per 100", "37 per 1,000", "37 wholes"],
          answer: 1,
        },
        {
          q: "Which decimal is LARGEST: 0.07, 0.7 or 0.707?",
          options: ["0.07", "0.7", "0.707", "All equal"],
          answer: 2,
        },
        {
          q: "25% is the same as which fraction?",
          options: ["1/2", "1/4", "3/4", "1/10"],
          answer: 1,
        },
      ],
      [
        {
          q: "The ratio 2:3 means…",
          options: [
            "2 plus 3",
            "For every 2 parts of one thing, 3 parts of another",
            "2 out of 3 people",
          ],
          answer: 1,
        },
        {
          q: "If paint mixes blue:red in ratio 2:3, how much blue for 15 parts of red?",
          options: ["5", "10", "15", "30"],
          answer: 1,
        },
        {
          q: "A map scale is 1 cm : 2 km. A 10 cm distance on the map is…",
          options: ["5 km", "10 km", "20 km", "12 km"],
          answer: 2,
        },
      ],
      [
        {
          q: "For the data 3, 5, 5, 7, 10, the MEDIAN is…",
          options: ["5", "6", "7", "10"],
          answer: 1,
        },
        {
          q: "The MODE is the value that…",
          options: [
            "Appears most often",
            "Is always smallest",
            "Is the average",
          ],
          answer: 0,
        },
        {
          q: "A line graph is best for showing…",
          options: [
            "Change over time",
            "Comparing fruit colours",
            "A single number",
          ],
          answer: 0,
        },
      ],
    ],
  },
  physics: {
    "3": [
      [
        {
          q: "A force is a…",
          options: ["Push or pull", "Kind of energy store", "Type of wave"],
          answer: 0,
        },
        {
          q: "Friction between surfaces can…",
          options: [
            "Oppose sliding AND provide grip",
            "Only slow everything always",
            "Create light",
          ],
          answer: 0,
        },
        {
          q: "To make a fair test of how surface affects sliding, you should repeat the test to…",
          options: ["Improve reliability", "Make it longer", "Use more force"],
          answer: 0,
        },
      ],
      [
        {
          q: "We see an object because…",
          options: [
            "Light from it reaches our eyes",
            "Our eyes send out rays",
            "It is always warm",
          ],
          answer: 0,
        },
        {
          q: "Which is a LUMINOUS object (makes its own light)?",
          options: ["The Moon", "A torch bulb", "A mirror"],
          answer: 1,
        },
        {
          q: "A shadow forms where…",
          options: [
            "Light is blocked",
            "Light is doubled",
            "The object is transparent",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Sound is produced by…",
          options: ["Vibrations", "Light rays", "Magnetism"],
          answer: 0,
        },
        {
          q: "A higher-pitched sound has…",
          options: ["Higher frequency", "Lower frequency", "No vibration"],
          answer: 0,
        },
        {
          q: "Sound needs a ___ to travel through.",
          options: ["Medium", "Vacuum", "Shadow"],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "Which is an ENERGY STORE?",
          options: ["Kinetic energy", "A battery's chemical energy", "A force"],
          answer: 1,
        },
        {
          q: "A stretched elastic band stores…",
          options: ["Elastic potential energy", "Sound", "Light"],
          answer: 0,
        },
        {
          q: "When a ball falls, gravitational potential energy transfers to…",
          options: ["Kinetic energy", "Chemical energy only", "Nothing"],
          answer: 0,
        },
      ],
      [
        {
          q: "Heat from the Sun reaches Earth mainly by…",
          options: ["Radiation", "Conduction", "Convection"],
          answer: 0,
        },
        {
          q: "A metal spoon in hot soup heats up by…",
          options: ["Conduction", "Radiation only", "Evaporation"],
          answer: 0,
        },
        {
          q: "Temperature is different from thermal energy because…",
          options: [
            "Temperature measures hotness; energy is the total amount",
            "They are exactly the same",
            "Energy cannot be measured",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "For current to flow, a circuit must be…",
          options: ["Closed", "Open", "Broken"],
          answer: 0,
        },
        {
          q: "What does a cell provide in a circuit?",
          options: ["Potential difference (voltage)", "Light only", "Sound"],
          answer: 0,
        },
        {
          q: "Which material is an INSULATOR?",
          options: ["Copper wire", "Rubber", "Aluminium foil"],
          answer: 1,
        },
      ],
    ],
    "5": [
      [
        {
          q: "Current is the rate of flow of…",
          options: ["Electric charge", "Water", "Light"],
          answer: 0,
        },
        {
          q: "In a SERIES circuit, the current through each component is…",
          options: ["The same", "Different each time", "Zero"],
          answer: 0,
        },
        {
          q: "What does a switch do?",
          options: [
            "Opens or closes the circuit",
            "Stores charge",
            "Measures temperature",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Frequency is measured in…",
          options: ["Hertz (Hz)", "Metres", "Joules"],
          answer: 0,
        },
        {
          q: "Sound is a ___ wave.",
          options: ["Longitudinal mechanical", "Transverse", "Electromagnetic"],
          answer: 0,
        },
        {
          q: "Waves transfer ___ without transferring matter.",
          options: ["Energy", "Mass", "Charge"],
          answer: 0,
        },
      ],
      [
        {
          q: "Weight is calculated as…",
          options: ["W = mg", "W = m ÷ g", "W = m + g"],
          answer: 0,
        },
        {
          q: "Balanced forces on an object produce…",
          options: ["No acceleration", "Maximum speed", "A change in mass"],
          answer: 0,
        },
        {
          q: "Mass is measured in…",
          options: ["Kilograms", "Newton-metres", "Hertz"],
          answer: 0,
        },
      ],
    ],
  },
  chemistry: {
    "3": [
      [
        {
          q: "In a solid, particles are…",
          options: [
            "Close together, vibrating in place",
            "Far apart, moving freely",
            "Nowhere",
          ],
          answer: 0,
        },
        {
          q: "Which state has particles that move past one another?",
          options: ["Solid", "Liquid", "None"],
          answer: 1,
        },
        {
          q: "Gas particles are…",
          options: [
            "Far apart and moving freely",
            "Locked in place",
            "Always cold",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "To separate sand from water, use…",
          options: ["Filtration", "Evaporation only", "A magnet"],
          answer: 0,
        },
        {
          q: "Dissolved salt in water can be recovered by…",
          options: ["Evaporation", "Filtration alone", "Sieving"],
          answer: 0,
        },
        {
          q: "A mixture means substances are combined…",
          options: ["Physically", "By chemical bonding", "Forever lost"],
          answer: 0,
        },
      ],
      [
        {
          q: "We choose a material for a job based on its…",
          options: [
            "Properties like hardness and flexibility",
            "Colour only",
            "Price only",
          ],
          answer: 0,
        },
        {
          q: "An umbrella needs a material that is…",
          options: ["Water resistant", "Very heavy", "Transparent only"],
          answer: 0,
        },
        {
          q: "Different tasks need different properties because…",
          options: [
            "No single material suits every job",
            "Properties don't matter",
            "All materials are the same",
          ],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "An element contains…",
          options: [
            "One type of atom",
            "Many types of atoms bonded",
            "Only mixtures",
          ],
          answer: 0,
        },
        {
          q: "A compound has elements joined in…",
          options: ["Fixed proportions", "Any proportion", "No proportions"],
          answer: 0,
        },
        {
          q: "The smallest unit of an element that keeps its identity is…",
          options: ["An atom", "A molecule", "A mixture", "A cell"],
          answer: 0,
        },
      ],
      [
        {
          q: "Melting ice is a ___ change.",
          options: ["Physical", "Chemical", "Impossible"],
          answer: 0,
        },
        {
          q: "In a chemical reaction, atoms are…",
          options: [
            "Rearranged, not created or destroyed",
            "Destroyed",
            "Duplicated",
          ],
          answer: 0,
        },
        {
          q: "In a closed system, total mass during a reaction is…",
          options: ["Conserved", "Lost", "Doubled"],
          answer: 0,
        },
      ],
      [
        {
          q: "To separate iron filings from sand, use a…",
          options: ["Magnet", "Sieve", "Filter paper"],
          answer: 0,
        },
        {
          q: "Separating methods rely on differences in…",
          options: [
            "Physical properties like solubility and boiling point",
            "Colour names only",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "To purify water with dissolved salt, the best method is…",
          options: [
            "Distillation / evaporation and condensation",
            "A magnet",
            "A sieve",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "On the pH scale, a pH of 3 is…",
          options: ["Acidic", "Neutral", "Alkaline"],
          answer: 0,
        },
        {
          q: "pH 7 is…",
          options: ["Neutral", "Acidic", "Alkaline"],
          answer: 0,
        },
        {
          q: "An indicator helps by…",
          options: [
            "Changing colour with pH",
            "Making acids stronger",
            "Removing the liquid",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A chemical equation must be BALANCED to…",
          options: [
            "Conserve the number of each atom",
            "Make it look neat",
            "Use fewer letters",
          ],
          answer: 0,
        },
        {
          q: "In 2H₂ + O₂ → 2H₂O, what is conserved?",
          options: [
            "The number of each type of atom",
            "The colour",
            "The mass only",
          ],
          answer: 0,
        },
        {
          q: "A word equation names…",
          options: [
            "Reactants and products",
            "Only products",
            "Only reactants",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A polymer is…",
          options: [
            "A long-chain molecule",
            "A type of metal",
            "A living cell",
          ],
          answer: 0,
        },
        {
          q: "Life-cycle thinking for plastics considers impacts at…",
          options: [
            "Extraction, production, use and disposal",
            "Only the shop",
            "Only recycling",
          ],
          answer: 0,
        },
        {
          q: "Sustainable design aims to…",
          options: [
            "Balance environmental, social and economic needs",
            "Use the most plastic possible",
            "Ignore costs",
          ],
          answer: 0,
        },
      ],
    ],
  },
  biology: {
    "3": [
      [
        {
          q: "Which plant part absorbs water and anchors the plant?",
          options: ["Roots", "Leaves", "Flowers", "Seeds"],
          answer: 0,
        },
        {
          q: "Photosynthesis uses light energy to make…",
          options: ["Glucose", "Oxygen only", "Soil"],
          answer: 0,
        },
        {
          q: "Photosynthesis needs carbon dioxide and…",
          options: ["Water", "Soil", "Sand"],
          answer: 0,
        },
      ],
      [
        {
          q: "In a food chain, the arrow shows the direction of…",
          options: ["Energy transfer", "Running", "Growing"],
          answer: 0,
        },
        {
          q: "Grass in a food chain is a…",
          options: ["Producer", "Consumer", "Decomposer"],
          answer: 0,
        },
        {
          q: "Decomposers break down dead matter and…",
          options: ["Recycle nutrients", "Make sunlight", "Eat producers only"],
          answer: 0,
        },
      ],
      [
        {
          q: "Proteins are mainly used by the body for…",
          options: ["Growth and repair", "Quick energy only", "Nothing"],
          answer: 0,
        },
        {
          q: "Fibre in food mainly supports…",
          options: ["Digestive health", "Muscle growth", "Vision"],
          answer: 0,
        },
        {
          q: "A balanced diet provides…",
          options: [
            "Energy and all needed nutrients",
            "Only sweets",
            "Only water",
          ],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "Most nutrient absorption happens in the…",
          options: ["Small intestine", "Stomach", "Mouth", "Large intestine"],
          answer: 0,
        },
        {
          q: "Which organ pumps blood around the body?",
          options: ["The heart", "The liver", "The lungs only", "The skin"],
          answer: 0,
        },
        {
          q: "Digestion breaks large food molecules into…",
          options: ["Smaller soluble molecules", "Bigger molecules", "Nothing"],
          answer: 0,
        },
      ],
      [
        {
          q: "The basic unit of life is the…",
          options: ["Cell", "Organ", "Tissue", "System"],
          answer: 0,
        },
        {
          q: "Which THREE parts do both plant and animal cells share?",
          options: [
            "Membrane, cytoplasm, nucleus",
            "Cell wall, chloroplasts, vacuole",
            "Roots, stems, leaves",
          ],
          answer: 0,
        },
        {
          q: "Cells → tissues → organs → systems is called…",
          options: ["Organisation", "Digestion", "Photosynthesis"],
          answer: 0,
        },
      ],
      [
        {
          q: "An adaptation is…",
          options: [
            "A feature that helps an organism survive",
            "A disease",
            "A habitat",
          ],
          answer: 0,
        },
        {
          q: "Biodiversity means…",
          options: ["Variety of life", "One species only", "A single habitat"],
          answer: 0,
        },
        {
          q: "Which could reduce biodiversity?",
          options: [
            "Habitat loss or pollution",
            "Planting trees",
            "Protecting animals",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "A gene is…",
          options: [
            "A section of DNA affecting a characteristic",
            "A type of cell",
            "A protein drink",
          ],
          answer: 0,
        },
        {
          q: "Variation within a species is caused by…",
          options: ["Genes, environment or both", "Nothing", "Only genes"],
          answer: 0,
        },
        {
          q: "Chromosomes carry…",
          options: ["Genetic information", "Blood", "Oxygen"],
          answer: 0,
        },
      ],
      [
        {
          q: "Natural selection acts on…",
          options: [
            "Populations over generations",
            "Single individuals forever",
            "Non-living things",
          ],
          answer: 0,
        },
        {
          q: "A variant that helps an organism survive and reproduce may…",
          options: [
            "Become more common over generations",
            "Always disappear",
            "Never change",
          ],
          answer: 0,
        },
        {
          q: "Camouflage is an adaptation that can help by…",
          options: [
            "Reducing detection by predators",
            "Making food",
            "Storing water",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A 'stimulus' is…",
          options: [
            "A detectable change that triggers a response",
            "A type of muscle",
            "A nerve only",
          ],
          answer: 0,
        },
        {
          q: "What carries signals in the nervous system?",
          options: ["Nerves", "Bones", "Skin only"],
          answer: 0,
        },
        {
          q: "The part that carries out a response (muscle or gland) is called a…",
          options: ["Effector", "Receptor", "Stimulus"],
          answer: 0,
        },
      ],
    ],
  },
  computer_science: {
    "3": [
      [
        {
          q: "An algorithm is…",
          options: [
            "A finite sequence of instructions",
            "A type of computer",
            "A game only",
          ],
          answer: 0,
        },
        {
          q: "Decomposition means…",
          options: [
            "Breaking a problem into smaller tasks",
            "Deleting code",
            "Making problems bigger",
          ],
          answer: 0,
        },
        {
          q: "In a flowchart, a DECISION uses which symbol?",
          options: ["A diamond", "A rectangle", "A circle"],
          answer: 0,
        },
      ],
      [
        {
          q: "An 'event' in block coding is…",
          options: [
            "Something that triggers a script",
            "A type of variable",
            "A bug",
          ],
          answer: 0,
        },
        {
          q: "A CONDITIONAL block…",
          options: [
            "Chooses actions based on a condition",
            "Repeats forever",
            "Stores a score",
          ],
          answer: 0,
        },
        {
          q: "Debugging means…",
          options: [
            "Reproduce, locate, fix and retest an error",
            "Deleting everything",
            "Writing faster code",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Which should you NEVER share online?",
          options: [
            "Passwords and private details",
            "Your favourite book",
            "A drawing you made",
          ],
          answer: 0,
        },
        {
          q: "A chart can MISLEAD if…",
          options: [
            "Scales or labels are poor",
            "It has colours",
            "It has bars",
          ],
          answer: 0,
        },
        {
          q: "Good data labels should state…",
          options: ["The variable and units", "Nothing", "Only colours"],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "In Python, what does print() do?",
          options: ["Display output", "Get input", "Store nothing"],
          answer: 0,
        },
        {
          q: "input() returns a ___, so use int() or float() before maths.",
          options: ["String", "Integer only", "Boolean"],
          answer: 0,
        },
        {
          q: "A variable is used to…",
          options: ["Store a value", "Print pictures", "Delete files"],
          answer: 0,
        },
      ],
      [
        {
          q: "In a spreadsheet, a FORMULA…",
          options: [
            "Calculates using cell values",
            "Is just text",
            "Cannot change",
          ],
          answer: 0,
        },
        {
          q: "A LINE GRAPH is best for showing…",
          options: ["Change over time", "Fruit colours", "Names only"],
          answer: 0,
        },
        {
          q: "Before analysing data you should ensure…",
          options: [
            "Variables are named and units consistent",
            "Nothing matters",
            "Only big numbers",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "In networking, a SERVER…",
          options: [
            "Provides services/resources to clients",
            "Only sends requests",
            "Stores no data",
          ],
          answer: 0,
        },
        {
          q: "Phishing is…",
          options: [
            "A deceptive attempt to obtain information",
            "A type of virus scan",
            "A safe email",
          ],
          answer: 0,
        },
        {
          q: "Which improves online security?",
          options: [
            "Unique passwords and two-factor authentication",
            "Same password everywhere",
            "Clicking unknown links",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "In Python, an if/elif/else structure is used for…",
          options: ["Selection", "Only loops", "Printing"],
          answer: 0,
        },
        {
          q: "A 'return' statement in a function…",
          options: [
            "Sends a result back to the caller",
            "Stops the program forever",
            "Prints only",
          ],
          answer: 0,
        },
        {
          q: "List indices in Python start at…",
          options: ["0", "1", "-1"],
          answer: 0,
        },
      ],
      [
        {
          q: "'Abstraction' in computational thinking means…",
          options: [
            "Focusing on relevant details",
            "Adding unnecessary detail",
            "Deleting data",
          ],
          answer: 0,
        },
        {
          q: "Data cleaning removes…",
          options: [
            "Missing, duplicate or invalid values",
            "All the data",
            "Only correct values",
          ],
          answer: 0,
        },
        {
          q: "Why clean data before analysis?",
          options: [
            "To prevent invalid data giving misleading conclusions",
            "It is optional always",
            "To make files bigger",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "AI systems learn patterns from…",
          options: [
            "Data or programmed rules",
            "Nothing",
            "Only humans typing",
          ],
          answer: 0,
        },
        {
          q: "AI results can be wrong because of…",
          options: [
            "Unbalanced data or design choices",
            "They are always perfect",
            "Random luck only",
          ],
          answer: 0,
        },
        {
          q: "Responsible AI use includes…",
          options: [
            "Privacy, transparency and human oversight",
            "No checking",
            "Sharing all data",
          ],
          answer: 0,
        },
      ],
    ],
  },
  robotics: {
    "3": [
      [
        {
          q: "A wheel and axle helps a robot…",
          options: ["Roll and move", "Fly", "See"],
          answer: 0,
        },
        {
          q: "Gears transfer…",
          options: ["Rotation/motion", "Light", "Sound only"],
          answer: 0,
        },
        {
          q: "Secure joints and alignment matter because they…",
          options: ["Reduce jamming", "Make robots heavier", "Stop sensors"],
          answer: 0,
        },
      ],
      [
        {
          q: "In a robot, a SENSOR is an example of…",
          options: ["An input", "An output only", "A battery"],
          answer: 0,
        },
        {
          q: "An ACTUATOR creates…",
          options: ["Action/movement", "Data only", "Light"],
          answer: 0,
        },
        {
          q: "The robot's 'brain' that processes input is the…",
          options: ["Controller", "Wheel", "Sensor"],
          answer: 0,
        },
      ],
      [
        {
          q: "A robot is more STABLE when it has…",
          options: [
            "Balanced mass and a wide base",
            "All weight at the top",
            "Narrow wheels only",
          ],
          answer: 0,
        },
        {
          q: "The 'centre of mass' affects…",
          options: ["How easily the robot tips", "Its colour", "Its name"],
          answer: 0,
        },
        {
          q: "Why test a robot prototype repeatedly?",
          options: ["To check reliability", "To waste time", "To break it"],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "A series resistor in an LED circuit…",
          options: [
            "Limits the current to protect the LED",
            "Makes light brighter always",
            "Stores charge",
          ],
          answer: 0,
        },
        {
          q: "An LED is…",
          options: ["Polarised — works one way only", "Non-polar", "A switch"],
          answer: 0,
        },
        {
          q: "What happens to the LED when the switch opens?",
          options: ["It turns off", "It gets brighter", "Nothing"],
          answer: 0,
        },
      ],
      [
        {
          q: "Closed-loop control means the robot…",
          options: [
            "Measures its output and adjusts",
            "Acts blindly",
            "Never senses",
          ],
          answer: 0,
        },
        {
          q: "A reflectance sensor follows a dark line because…",
          options: [
            "It detects different reflected light using thresholds",
            "Lines are magnetic",
            "It feels the line",
          ],
          answer: 0,
        },
        {
          q: "Open-loop control acts…",
          options: [
            "Without checking the result",
            "With perfect feedback",
            "Only at night",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Pseudocode is useful because it…",
          options: [
            "Plans logic before real code",
            "Runs faster than code",
            "Replaces testing",
          ],
          answer: 0,
        },
        {
          q: "Robot code combines events, conditions, loops and…",
          options: ["Motor commands", "Only text", "Nothing"],
          answer: 0,
        },
        {
          q: "Good test cases should include…",
          options: [
            "Normal AND boundary conditions",
            "Only easy cases",
            "No tests",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "An autonomous robot repeats the cycle of…",
          options: [
            "Sense, decide, act",
            "Sleep, eat, play",
            "Build, sell, buy",
          ],
          answer: 0,
        },
        {
          q: "Reliability of a robot is measured by…",
          options: [
            "Success over repeated trials",
            "Its colour",
            "Its speed only",
          ],
          answer: 0,
        },
        {
          q: "A robust autonomous system should handle…",
          options: [
            "Obstacles and sensor failures",
            "Nothing unexpected",
            "Only flat floors",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Mechatronics combines…",
          options: [
            "Mechanics, electronics, sensors and software",
            "Only software",
            "Only metal",
          ],
          answer: 0,
        },
        {
          q: "A motor driver is needed to…",
          options: [
            "Switch/control motor current safely",
            "Charge the battery",
            "Store data",
          ],
          answer: 0,
        },
        {
          q: "System testing checks…",
          options: [
            "The integrated device as a whole",
            "Each part separately only",
            "Nothing",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A strong robot project starts with…",
          options: [
            "A user need and measurable criteria",
            "Random parts",
            "A finished robot",
          ],
          answer: 0,
        },
        {
          q: "In the design cycle, failures should be treated as…",
          options: [
            "Evidence guiding improvement",
            "Reasons to quit",
            "Success",
          ],
          answer: 0,
        },
        {
          q: "Evaluation of a robot should consider…",
          options: [
            "Performance, safety, accessibility and maintainability",
            "Only looks",
            "Only speed",
          ],
          answer: 0,
        },
      ],
    ],
  },
  engineering: {
    "3": [
      [
        {
          q: "A COMPRESSION force…",
          options: ["Pushes parts together", "Pulls parts apart", "Melts them"],
          answer: 0,
        },
        {
          q: "TENSION is a force that…",
          options: ["Pulls parts apart", "Pushes together", "Stops motion"],
          answer: 0,
        },
        {
          q: "Why do engineers use triangular bracing?",
          options: [
            "Triangles resist shape change (racking)",
            "They look nice",
            "They are cheaper always",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "We choose materials based on properties such as…",
          options: [
            "Strength, flexibility, water resistance",
            "Only colour",
            "Only price",
          ],
          answer: 0,
        },
        {
          q: "A boat hull needs material that is…",
          options: ["Water resistant", "Very absorbent", "Paper thin"],
          answer: 0,
        },
        {
          q: "'Suitability' of a material depends on…",
          options: ["The product's purpose", "Its name", "The weather only"],
          answer: 0,
        },
      ],
      [
        {
          q: "Engineering design begins with…",
          options: ["A user need", "A finished product", "A shop"],
          answer: 0,
        },
        {
          q: "A design BRIEF states…",
          options: ["The context and need", "Only colours", "Nothing"],
          answer: 0,
        },
        {
          q: "Why build a prototype?",
          options: [
            "To test an idea and reveal weaknesses",
            "To finish early",
            "To decorate",
          ],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "A SPECIFICATION turns needs into…",
          options: ["Measurable requirements", "Vague wishes", "Colours"],
          answer: 0,
        },
        {
          q: "CONSTRAINTS are…",
          options: [
            "Limits like cost, time and materials",
            "Requirements",
            "Ideas",
          ],
          answer: 0,
        },
        {
          q: "Technical drawings use labels, dimensions and…",
          options: [
            "Views to communicate construction",
            "Only pictures",
            "Nothing",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Mechanical advantage (MA) is…",
          options: [
            "Output force ÷ input force",
            "Input ÷ output",
            "Mass × speed",
          ],
          answer: 0,
        },
        {
          q: "An inclined plane helps by…",
          options: [
            "Letting force act over a longer distance",
            "Removing gravity",
            "Creating energy",
          ],
          answer: 0,
        },
        {
          q: "Real machines lose useful energy mainly through…",
          options: ["Friction", "Magic", "Nothing"],
          answer: 0,
        },
      ],
      [
        {
          q: "Life-cycle thinking considers a product's impacts at…",
          options: [
            "Every stage from extraction to disposal",
            "Only in the shop",
            "Only at the end",
          ],
          answer: 0,
        },
        {
          q: "Repair and reuse can reduce impact, but…",
          options: [
            "Actual disposal systems matter too",
            "They never help",
            "They always work",
          ],
          answer: 0,
        },
        {
          q: "Sustainable design balances…",
          options: [
            "Environmental, social and economic needs",
            "Only profit",
            "Only looks",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "A 'system boundary' defines…",
          options: [
            "What is included in the analysis",
            "The colour",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "FEEDBACK in a system…",
          options: [
            "Monitors performance and informs adjustment",
            "Stops everything",
            "Only adds parts",
          ],
          answer: 0,
        },
        {
          q: "System evaluation balances…",
          options: [
            "Reliability, safety, cost, accessibility and environment",
            "Only speed",
            "Only size",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Gears, levers, cams, pulleys and linkages are used to…",
          options: ["Transmit motion and force", "Store water", "Make light"],
          answer: 0,
        },
        {
          q: "A CAM mechanism converts…",
          options: [
            "Rotary motion into a desired movement",
            "Heat into sound",
            "Light into electricity",
          ],
          answer: 0,
        },
        {
          q: "Mechanism design depends on…",
          options: [
            "Desired movement, load, speed and space",
            "Only colour",
            "Nothing",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A capstone project integrates…",
          options: [
            "Research, design, prototype, testing and evaluation",
            "Only drawing",
            "Only buying parts",
          ],
          answer: 0,
        },
        {
          q: "In an engineering report, evidence should be…",
          options: ["Honest, including failures", "Hidden", "Exaggerated"],
          answer: 0,
        },
        {
          q: "The final check in design is whether the solution…",
          options: [
            "Meets the user need",
            "Looks pretty only",
            "Costs nothing",
          ],
          answer: 0,
        },
      ],
    ],
  },
  earth_environment: {
    "3": [
      [
        {
          q: "Weather is…",
          options: [
            "Short-term atmospheric conditions",
            "The long-term pattern",
            "A type of rock",
          ],
          answer: 0,
        },
        {
          q: "CLIMATE is…",
          options: [
            "The long-term weather pattern",
            "Today's rain",
            "A single storm",
          ],
          answer: 0,
        },
        {
          q: "In the water cycle, water vapour becomes liquid through…",
          options: ["Condensation", "Evaporation", "Runoff"],
          answer: 0,
        },
      ],
      [
        {
          q: "Weathering differs from erosion because weathering…",
          options: [
            "Breaks rock down in place",
            "Moves rock away",
            "Creates soil only",
          ],
          answer: 0,
        },
        {
          q: "The THREE broad rock groups are…",
          options: [
            "Igneous, sedimentary, metamorphic",
            "Hard, soft, wet",
            "Big, small, round",
          ],
          answer: 0,
        },
        {
          q: "Soil is made of…",
          options: [
            "Mineral particles, organic matter, water, air and organisms",
            "Only sand",
            "Only rocks",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A habitat provides…",
          options: [
            "Food, water, shelter and conditions",
            "Only trees",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "Which human action can FRAGMENT habitats?",
          options: [
            "Building roads through them",
            "Planting trees",
            "Cleaning rivers",
          ],
          answer: 0,
        },
        {
          q: "Conservation means…",
          options: [
            "Protecting and restoring ecosystems",
            "Cutting trees",
            "Polluting rivers",
          ],
          answer: 0,
        },
      ],
    ],
    "4": [
      [
        {
          q: "Earth's layers from outside in are…",
          options: [
            "Crust, mantle, outer core, inner core",
            "Core, crust, mantle",
            "Mantle, crust, air",
          ],
          answer: 0,
        },
        {
          q: "Tectonic plates move because of…",
          options: [
            "Slow movement of the lithosphere",
            "Wind only",
            "Ocean waves",
          ],
          answer: 0,
        },
        {
          q: "At a TRANSFORM boundary, plates…",
          options: ["Slide past one another", "Move apart", "Collide head-on"],
          answer: 0,
        },
      ],
      [
        {
          q: "Ecosystems provide services like…",
          options: [
            "Pollination, water purification, soil formation",
            "Only oxygen",
            "Nothing useful",
          ],
          answer: 0,
        },
        {
          q: "Which reduces biodiversity?",
          options: [
            "Habitat loss and pollution",
            "Reforestation",
            "Wildlife reserves",
          ],
          answer: 0,
        },
        {
          q: "Monitoring conservation actions helps to…",
          options: [
            "Evaluate whether the intervention works",
            "Waste time",
            "Hide results",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Renewable resources are those that…",
          options: [
            "Replenish on human timescales if managed well",
            "Never run out regardless",
            "Cannot be replaced",
          ],
          answer: 0,
        },
        {
          q: "Non-renewable resources like fossil fuels…",
          options: [
            "Form over very long timescales",
            "Renew yearly",
            "Are infinite",
          ],
          answer: 0,
        },
        {
          q: "Sustainability balances which THREE needs?",
          options: [
            "Environmental, social and economic",
            "Only economic",
            "Only environmental",
          ],
          answer: 0,
        },
      ],
    ],
    "5": [
      [
        {
          q: "Greenhouse gases warm Earth by…",
          options: [
            "Absorbing and re-emitting infrared radiation",
            "Blocking all sunlight",
            "Cooling the air",
          ],
          answer: 0,
        },
        {
          q: "Evidence of climate change includes…",
          options: [
            "Long-term temperature, ocean heat, ice and sea-level records",
            "A single hot day",
            "Only weather forecasts",
          ],
          answer: 0,
        },
        {
          q: "An 'anomaly' in climate data is…",
          options: [
            "A difference from the reference average",
            "A type of gas",
            "A measurement error only",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Biodiversity exists at which THREE levels?",
          options: [
            "Genetic, species and ecosystem",
            "Big, medium, small",
            "Land, sea, air only",
          ],
          answer: 0,
        },
        {
          q: "Environmental change affects biodiversity by altering…",
          options: [
            "Habitats and selection pressures",
            "Only colours",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "Ecosystem RESILIENCE is helped by…",
          options: [
            "Diversity, connectivity and ecological processes",
            "One species only",
            "Isolation",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Repeated measurements in an investigation improve…",
          options: ["Reliability and show variation", "Cost only", "Nothing"],
          answer: 0,
        },
        {
          q: "Correlation does NOT prove causation because…",
          options: [
            "Two things can change together without one causing the other",
            "It always proves cause",
            "Data is useless",
          ],
          answer: 0,
        },
        {
          q: "A good environmental conclusion should state…",
          options: ["Uncertainty and limitations", "Only success", "Nothing"],
          answer: 0,
        },
      ],
    ],
  },
};

export const getStemQuizV2 = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
  lessonIndex: number,
): StemQuizQuestion[] | undefined =>
  STEM_QUIZ_V2[courseSlug as StemCourseSlug]?.[gradeId]?.[lessonIndex];
