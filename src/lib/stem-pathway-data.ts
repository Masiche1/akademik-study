export type StemGradeId =
  | "K"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "11"
  | "12";

export const STEM_GRADE_IDS: StemGradeId[] = [
  "K",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
];

export type StemCourseSlug =
  | "mathematics"
  | "physics"
  | "chemistry"
  | "biology"
  | "computer_science"
  | "robotics"
  | "engineering"
  | "earth_environment";

export type StemCourseData = {
  slug: StemCourseSlug;
  name: string;
  subtitle: string;
  purpose: string;
  projectSpine: string;
  strands: string[];
  grades: Record<StemGradeId, string[]>;
};

export const STEM_COURSE_DATA: StemCourseData[] = [
  {
    slug: "mathematics",
    name: "Mathematics",
    subtitle:
      "Number, structure, space, uncertainty and mathematical modelling",
    purpose:
      "Build fluent, flexible mathematical thinkers who can reason quantitatively, justify methods, model unfamiliar situations and communicate precise solutions.",
    projectSpine:
      "Design a fair, data-informed school improvement proposal using surveys, ratios, geometry, budgets and statistical claims.",
    strands: [
      "Number and operations",
      "Algebra and functions",
      "Geometry and measurement",
      "Statistics and probability",
      "Mathematical reasoning and modelling",
    ],
    grades: {
      K: [
        "Counting, cardinality and comparison to 20; sorting and repeating patterns",
        "Shapes, position, length, capacity and informal measurement",
        "Representing simple data with objects and picture graphs",
      ],
      "1": [
        "Place value to 100; addition and subtraction strategies; equal groups",
        "2D/3D shapes, composing shapes, time and length",
        "Tally charts, picture graphs and explaining patterns",
      ],
      "2": [
        "Place value to 1,000; regrouping; foundations of multiplication, division and fractions",
        "Arrays, equal groups, perimeter intuition, money and time",
        "Measurement with standard units; picture/bar graphs and simple data questions",
      ],
      "3": [
        "Multi-digit operations; multiplication/division facts; unit fractions and equivalence",
        "Area, perimeter, angles, polygons and coordinate-grid introduction",
        "Scaled graphs, measurement conversion and one-/two-step problems",
      ],
      "4": [
        "Multi-digit multiplication/division; factors, multiples, fraction operations",
        "Equivalent fractions, decimals, place value; angles, symmetry and classification",
        "Area/perimeter, measurement conversion, line plots and multi-step modelling",
      ],
      "5": [
        "Operations with fractions/decimals; ratios as comparison; numerical expressions",
        "Volume, coordinate plane, properties of 2D/3D figures and unit conversion",
        "Mean as fair share, data displays, probability language and financial numeracy",
      ],
      "6": [
        "Rational numbers, ratios, rates, percentages and expressions",
        "One-variable equations/inequalities; area, surface area and volume",
        "Statistical distributions, centre/spread, sampling and probability experiments",
      ],
      "7": [
        "Proportional relationships, percent change, rational operations",
        "Linear expressions/equations, inequalities, scale drawings and circles",
        "Random sampling, comparative statistics, compound events and modelling",
      ],
      "8": [
        "Integer exponents, scientific notation, roots and real-number reasoning",
        "Linear functions, systems, transformations, Pythagorean theorem and volume",
        "Bivariate data, scatter plots, trend lines and geometric proof foundations",
      ],
      "9": [
        "Algebraic manipulation, quadratics, polynomials and equations",
        "Functions, coordinate geometry, similarity, trigonometry foundations",
        "Descriptive statistics, probability models and mathematical communication",
      ],
      "10": [
        "Advanced functions: linear, quadratic, exponential and inverse relationships",
        "Trigonometry, vectors/geometry, sequences and introductory logarithms",
        "Statistical inference foundations, conditional probability and optimisation",
      ],
      "11": [
        "Functions and transformations; advanced trigonometry; sequences and series",
        "Differentiation foundations, rates of change, vectors and analytic geometry",
        "Probability distributions, statistical inference and modelling with technology",
      ],
      "12": [
        "Differential and integral calculus; optimisation and differential modelling",
        "Complex numbers, matrices, advanced vectors and mathematical structures",
        "Statistical reasoning, regression, uncertainty, modelling investigation and proof",
      ],
    },
  },
  {
    slug: "physics",
    name: "Physics",
    subtitle: "Matter, motion, energy, fields, waves and the physical universe",
    purpose:
      "Develop evidence-based explanations of physical phenomena through observation, mathematical models, controlled experimentation and engineering applications.",
    projectSpine:
      "Build and test an energy-transfer model; calculate efficiency and explain losses using evidence.",
    strands: [
      "Scientific inquiry and measurement",
      "Mechanics and forces",
      "Energy, thermal physics and matter",
      "Waves, sound and light",
      "Electricity, magnetism and modern physics",
    ],
    grades: {
      K: [
        "Observe and describe motion, pushes and pulls, light and sound",
        "Explore hot/cold, floating/sinking and material properties",
        "Use simple fair comparisons and picture records",
      ],
      "1": [
        "Position, direction, speed language and changes in motion",
        "Light sources, shadows, sound vibration and hearing safety",
        "Heating/cooling observations and simple material tests",
      ],
      "2": [
        "Forces, friction, magnets and simple machines",
        "Light, reflection, sound pitch and vibration",
        "Temperature, states of matter and safe investigation routines",
      ],
      "3": [
        "Balanced/unbalanced forces; gravity and friction",
        "Energy in everyday devices; heat transfer observations",
        "Simple circuits, conductors/insulators and measurement tables",
      ],
      "4": [
        "Motion patterns, forces and introductory data graphs",
        "Electrical circuits, switches, series-path reasoning and safety",
        "Sound/light properties, reflection and energy transfer",
      ],
      "5": [
        "Mass, weight, gravity, friction and simple machines",
        "Energy transfer, conservation idea, thermal insulation",
        "Electricity, magnets, renewable energy and fair tests",
      ],
      "6": [
        "Measurement, units, uncertainty and graph interpretation",
        "Speed, distance-time graphs, forces and pressure",
        "Particle model, heat transfer and energy stores",
      ],
      "7": [
        "Acceleration, resultant forces, Newtonian ideas qualitatively",
        "Work, power, energy transfers and efficiency",
        "Waves, sound, reflection/refraction and basic circuits",
      ],
      "8": [
        "Newton's laws, momentum concepts and pressure in fluids",
        "Thermal energy, specific heat concept and particle explanation",
        "Electric circuits, resistance, electromagnets and wave behaviour",
      ],
      "9": [
        "Kinematics, vectors, acceleration and motion graphs",
        "Forces, equilibrium, moments, work, energy and power",
        "Wave properties, sound, light, refraction and lenses",
      ],
      "10": [
        "Momentum, impulse, circular motion and gravitation",
        "Electricity: current, potential difference, resistance and circuit laws",
        "Thermal physics, gas behaviour and energy efficiency",
      ],
      "11": [
        "Advanced mechanics, projectiles, energy and momentum conservation",
        "Electric fields, magnetic fields, induction and electromagnetic applications",
        "Superposition, interference, diffraction and quantum evidence",
      ],
      "12": [
        "Oscillations, circular motion, gravitation and fields",
        "Thermodynamics, entropy concepts and kinetic theory",
        "Atomic/nuclear physics, photoelectric effect, relativity concepts and experimental design",
      ],
    },
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    subtitle: "Composition, structure, properties and transformation of matter",
    purpose:
      "Enable learners to explain material behaviour at observable, particulate and symbolic levels, carry out safe practical work and use quantitative chemical reasoning.",
    projectSpine:
      "Investigate a material or water-quality question using safe tests, separation methods and evidence-based recommendations.",
    strands: [
      "Laboratory practice and measurement",
      "Matter, particles and atomic structure",
      "Periodic patterns and bonding",
      "Chemical reactions and quantitative chemistry",
      "Organic, environmental and applied chemistry",
    ],
    grades: {
      K: [
        "Sort materials by observable properties; solids and liquids",
        "Mixing, dissolving and changes observed in everyday materials",
        "Safe handling: never taste, smell directly or mix unknown substances",
      ],
      "1": [
        "Materials and their uses; absorbent, flexible, hard and magnetic",
        "Heating/cooling observations and reversible changes",
        "Record before/after observations using drawings and words",
      ],
      "2": [
        "Solids, liquids, gases through observable models",
        "Dissolving, mixtures and simple separation by sieving/filtering",
        "Fair tests of material properties and safe laboratory behaviour",
      ],
      "3": [
        "Particle model introduction; states and changes of state",
        "Solutions, solubility observations and filtration/evaporation",
        "Identify evidence of change without assuming every change is chemical",
      ],
      "4": [
        "Atoms and molecules as models; elements and compounds",
        "Mixtures and separation: filtration, evaporation, chromatography demonstrations",
        "Acids/bases in everyday contexts; indicators with teacher supervision",
      ],
      "5": [
        "Periodic table as an organised map; simple atomic models",
        "Physical versus chemical change; evidence of reaction",
        "Mass conservation concept and environmental chemistry",
      ],
      "6": [
        "Laboratory apparatus, variables, measurement and hazard symbols",
        "Atomic structure, elements, compounds, mixtures and formula language",
        "Separation methods and particle explanations",
      ],
      "7": [
        "Periodic table groups/periods and patterns in properties",
        "Ionic/covalent bonding models; formulae and simple equations",
        "Acids, alkalis, indicators, neutralisation and salts",
      ],
      "8": [
        "Balancing equations; conservation of atoms and reaction types",
        "Relative atomic/molecular mass and introductory mole reasoning",
        "Rates of reaction, energy changes and metals/reactivity",
      ],
      "9": [
        "Mole concept, stoichiometry, empirical formula and yield",
        "Bonding, structure-property relationships and intermolecular forces",
        "Acids, bases, salts, redox foundations and electrochemistry",
      ],
      "10": [
        "Energetics, kinetics, equilibrium and reaction pathways",
        "Periodic trends, transition metals and quantitative analysis",
        "Organic nomenclature, functional groups and polymer chemistry",
      ],
      "11": [
        "Advanced stoichiometry, gas laws and solution equilibria",
        "Chemical kinetics, equilibrium constants and acid-base systems",
        "Redox, electrochemical cells and analytical techniques",
      ],
      "12": [
        "Organic synthesis, mechanisms, stereochemistry and polymers",
        "Thermodynamics, equilibrium, electrochemistry and industrial chemistry",
        "Spectroscopy, instrumental analysis, research design and green chemistry",
      ],
    },
  },
  {
    slug: "biology",
    name: "Biology & Life Sciences",
    subtitle:
      "Living systems, inheritance, evolution, ecology and biotechnology",
    purpose:
      "Build biological literacy from observation of organisms to molecular explanations, systems thinking, evidence evaluation and responsible application of life sciences.",
    projectSpine:
      "Create an evidence-based ecosystem or health investigation, model interactions and evaluate limitations.",
    strands: [
      "Living organisms and classification",
      "Cells, organisation and physiology",
      "Genetics, inheritance and evolution",
      "Ecology and environmental systems",
      "Biotechnology, health and scientific ethics",
    ],
    grades: {
      K: [
        "Living/non-living; needs of plants and animals",
        "Observe growth, body parts and habitats",
        "Care for living things and describe similarities/differences",
      ],
      "1": [
        "Plant structures and basic functions; animal groups",
        "Life cycles and offspring resemblance",
        "Habitats, food and water needs; observation journals",
      ],
      "2": [
        "Plant growth, pollination awareness and seed dispersal",
        "Food chains: producers and consumers",
        "Human body systems at an introductory level; health and hygiene",
      ],
      "3": [
        "Classification by observable characteristics and adaptations",
        "Plant reproduction and life cycles; ecosystems",
        "Food webs, interdependence and environmental change",
      ],
      "4": [
        "Cells as building blocks; microscope introduction/digital microscopy",
        "Digestive, respiratory, circulatory and skeletal system models",
        "Ecosystem interactions, energy flow and conservation",
      ],
      "5": [
        "Cell structures and specialised cells; microorganisms",
        "Reproduction, inherited traits and variation",
        "Adaptation, biodiversity, human impact and evidence-based health",
      ],
      "6": [
        "Cell theory, microscopy, diffusion and organisation",
        "Nutrition, digestion, gas exchange and transport",
        "Classification, ecosystems and sampling methods",
      ],
      "7": [
        "Photosynthesis, respiration and plant transport",
        "Human coordination, reproduction and homeostasis foundations",
        "Inheritance, variation, natural selection and population ecology",
      ],
      "8": [
        "DNA, genes, chromosomes, cell division and reproduction",
        "Evolution, biodiversity, pathogens, immunity and health",
        "Ecosystem cycles, population dynamics and conservation data",
      ],
      "9": [
        "Cell ultrastructure, enzymes, membranes and transport",
        "Biological molecules, nutrition, photosynthesis and respiration",
        "Genetics, monohybrid inheritance and ecological relationships",
      ],
      "10": [
        "Homeostasis, nervous/endocrine coordination and immunity",
        "Mitosis, meiosis, inheritance, variation and evolution",
        "Population ecology, cycles and human impacts",
      ],
      "11": [
        "Molecular genetics, gene expression and biotechnology",
        "Advanced physiology: transport, gas exchange, excretion and control",
        "Evolutionary mechanisms, phylogeny and ecological modelling",
      ],
      "12": [
        "Genomics, gene regulation, genetic technologies and bioethics",
        "Advanced cell biology, immunology, physiology and disease",
        "Conservation biology, experimental design and independent investigation",
      ],
    },
  },
  {
    slug: "computer_science",
    name: "Computer Science & Programming",
    subtitle:
      "Computational thinking, algorithms, software, data, networks and artificial intelligence",
    purpose:
      "Progress learners from confident digital participation to the design, implementation, testing and ethical evaluation of computational systems.",
    projectSpine:
      "Design a useful application or data product from user requirements through testing, documentation and ethical review.",
    strands: [
      "Digital systems and computational thinking",
      "Algorithms and programming",
      "Data, information and databases",
      "Networks, cybersecurity and systems",
      "AI, software engineering and digital ethics",
    ],
    grades: {
      K: [
        "Recognise digital devices and their purposes; sequencing instructions",
        "Unplugged algorithms, patterns, debugging through play",
        "Digital citizenship: privacy, kind communication and asking adults for help",
      ],
      "1": [
        "Input/output and how people use computing systems",
        "Sequencing, events and simple block-based programs",
        "Patterns, loops through movement and debugging",
      ],
      "2": [
        "Hardware/software concepts; files and responsible device use",
        "Events, loops, conditionals and sprite-based storytelling",
        "Collect, sort and represent simple data; safe online habits",
      ],
      "3": [
        "Decompose problems and write precise algorithms",
        "Nested sequences, repetition, conditions and variables in blocks",
        "Digital content creation, data tables and source awareness",
      ],
      "4": [
        "Algorithms, flowcharts, debugging and testing",
        "Block programming with variables, events, loops and conditionals",
        "Networks, search literacy, privacy and introductory cryptography patterns",
      ],
      "5": [
        "Abstraction, decomposition and algorithm efficiency intuition",
        "Transition to text coding (e.g. Python): sequence, selection, iteration",
        "Data representation, spreadsheets, web basics and cyber hygiene",
      ],
      "6": [
        "Python fundamentals, types, input/output and operators",
        "Boolean logic, conditionals, loops, functions and decomposition",
        "Data collection, tables, networks, passwords and threat awareness",
      ],
      "7": [
        "Functions, lists, strings, testing and debugging strategies",
        "Algorithms: search/sort intuition, complexity as comparison",
        "Web technologies, HTML/CSS/JavaScript foundations and databases",
      ],
      "8": [
        "Modular programming, files, exceptions and structured data",
        "Data modelling, SQL foundations, APIs and software design",
        "Networking protocols, encryption concepts, digital footprints and AI literacy",
      ],
      "9": [
        "Object-oriented programming, data structures and algorithm analysis",
        "Web/application development, version control and collaborative workflows",
        "Database design, networks, operating systems and cybersecurity fundamentals",
      ],
      "10": [
        "Advanced algorithms, recursion and computational complexity",
        "Software engineering lifecycle, testing, APIs and deployment concepts",
        "Data analysis, machine learning foundations, bias and responsible AI",
      ],
      "11": [
        "Data structures, algorithm design and performance analysis",
        "Full-stack systems, databases, cloud architecture and secure development",
        "Machine learning workflows, model evaluation, privacy and governance",
      ],
      "12": [
        "Capstone software engineering: requirements to deployed product",
        "Advanced AI/data science, cybersecurity and distributed systems options",
        "Research, technical documentation, ethics, usability and portfolio defence",
      ],
    },
  },
  {
    slug: "robotics",
    name: "Robotics & Mechatronics",
    subtitle:
      "Mechanisms, electronics, sensing, control, embedded systems and autonomous machines",
    purpose:
      "Develop the ability to design, build, program, test and improve physical computing systems, progressing from simple mechanisms to autonomous, sensor-driven engineering.",
    projectSpine:
      "Build an autonomous prototype that senses, decides and acts; measure reliability and iterate.",
    strands: [
      "Design thinking and mechanisms",
      "Electricity, electronics and circuits",
      "Sensors, actuators and embedded programming",
      "Control systems, robotics and autonomy",
      "Systems integration, safety and engineering documentation",
    ],
    grades: {
      K: [
        "Build and compare stable structures; push/pull mechanisms",
        "Explore wheels, axles, levers and simple cause/effect toys",
        "Give a programmable toy a sequence of directions; safe tool habits",
      ],
      "1": [
        "Wheels, axles, ramps, gears as observable mechanisms",
        "Input-action-output using switches and simple toys",
        "Design a moving model and describe how it works",
      ],
      "2": [
        "Levers, pulleys, gears and structural stability",
        "Conductors/insulators and simple battery-lamp circuits with supervision",
        "Create a paper/cardboard automaton or simple moving prototype",
      ],
      "3": [
        "Mechanical advantage through simple machines",
        "Circuit components: cell, wire, switch, lamp/motor; polarity awareness",
        "Block-code a simple robot/simulator to move and respond to events",
      ],
      "4": [
        "Structures, gears, linkages and design constraints",
        "LEDs, motors, switches and simple circuit diagrams",
        "Program movement sequences; measure distance and turning accuracy",
      ],
      "5": [
        "Torque/speed intuition, gear ratios and chassis design",
        "Sensors as inputs; motors/servos as outputs",
        "Build a sensor-triggered prototype and document iterations",
      ],
      "6": [
        "Engineering design cycle, tolerances and mechanical assemblies",
        "Breadboard circuits, LEDs, resistors and safe low-voltage power",
        "Microcontroller/block coding: digital input/output and timed motion",
      ],
      "7": [
        "DC motors, servo control, gears and drivetrain design",
        "Ultrasonic/light/line sensors; calibration and threshold logic",
        "Robot navigation, loops, conditionals and systematic debugging",
      ],
      "8": [
        "Circuit diagrams, Ohm's law applications and component selection",
        "Microcontrollers, PWM, sensor fusion introduction and data logging",
        "Autonomous line-following/obstacle-avoidance robot; test metrics",
      ],
      "9": [
        "Mechanical design, torque, gearing, materials and CAD",
        "Transistors, motor drivers, power budgeting and embedded C/Python",
        "Feedback control, state machines and reliable robot behaviours",
      ],
      "10": [
        "Kinematics of robot arms/mobile robots; coordinate frames",
        "Sensor calibration, filtering, communication buses and actuators",
        "PID concept, autonomous navigation and engineering validation",
      ],
      "11": [
        "Embedded systems architecture, real-time constraints and reliability",
        "Control theory, robotics mathematics, computer vision foundations",
        "Integrate multi-sensor robot; evaluate safety, energy and performance",
      ],
      "12": [
        "Advanced mechatronic system design and optimisation",
        "Autonomy, localisation, mapping, machine vision and AI integration",
        "Research-led robotics capstone, technical report, testing and demonstration",
      ],
    },
  },
  {
    slug: "engineering",
    name: "Engineering & Design Technology",
    subtitle:
      "Human-centred design, materials, structures, energy systems and engineered solutions",
    purpose:
      "Teach learners to identify needs, define constraints, model and prototype solutions, evaluate trade-offs and communicate engineering decisions responsibly.",
    projectSpine:
      "Solve a user-centred design brief with specifications, CAD/sketches, prototype tests and lifecycle evaluation.",
    strands: [
      "Engineering habits and design process",
      "Materials, structures and mechanics",
      "Mechanical and electrical systems",
      "Civil, environmental and product engineering",
      "CAD, prototyping, optimisation and innovation",
    ],
    grades: {
      K: [
        "Notice needs and design simple tools to solve classroom problems",
        "Build stable towers and bridges with safe everyday materials",
        "Draw a design, test it and describe one improvement",
      ],
      "1": [
        "Design for a user: purpose, materials and simple constraints",
        "Structures, balance, joining and shape strength",
        "Compare prototypes using observable evidence",
      ],
      "2": [
        "Plan-make-test-improve design cycle",
        "Levers, wheels, axles, pulleys and material properties",
        "Measure, sketch and communicate a simple solution",
      ],
      "3": [
        "Criteria, constraints, fair tests and design journals",
        "Bridge/tower structures, forces and load distribution",
        "Simple product design, sustainability and material reuse",
      ],
      "4": [
        "Mechanical systems, gears, linkages and motion transfer",
        "Electrical product systems and energy efficiency",
        "Scale drawings, measurement, prototypes and peer critique",
      ],
      "5": [
        "Engineering specifications, trade-offs and iterative testing",
        "Structures, forces, materials and introductory CAD/block models",
        "Water, energy and accessible design challenge",
      ],
      "6": [
        "Engineering design process, technical drawing and measurement",
        "Materials science, stress/strain intuition and structural systems",
        "Mechanical advantage, simple machines and sustainable design",
      ],
      "7": [
        "CAD modelling, dimensioning and prototype evaluation",
        "Statics, forces, trusses, mechanisms and material selection",
        "Electrical systems, energy conversion and product lifecycle",
      ],
      "8": [
        "Design optimisation, tolerances and testing protocols",
        "Fluid systems, thermal design and renewable-energy technologies",
        "Human factors, ergonomics, inclusive and sustainable product design",
      ],
      "9": [
        "Engineering mathematics, mechanics and materials selection",
        "Mechanical/electrical systems, technical drawings and CAD assemblies",
        "Civil structures, energy systems and environmental impact assessment",
      ],
      "10": [
        "Statics, dynamics, strength of materials and failure analysis",
        "Circuits, power, mechanisms and manufacturing processes",
        "Design for manufacture, life-cycle analysis and project management",
      ],
      "11": [
        "Engineering modelling, simulation and optimisation",
        "Thermal/fluid systems, structures and control applications",
        "Systems engineering, risk, standards, sustainability and technical economics",
      ],
      "12": [
        "Advanced design synthesis and verification/validation",
        "Specialisation project: mechanical, electrical, civil or product engineering",
        "Capstone portfolio, prototype, test evidence and design defence",
      ],
    },
  },
  {
    slug: "earth_environment",
    name: "Earth & Environmental Science",
    subtitle:
      "Earth systems, climate, geology, ecosystems, resources and space science",
    purpose:
      "Enable learners to understand interconnected Earth systems, interpret environmental evidence, evaluate human impacts and propose scientifically defensible sustainability solutions.",
    projectSpine:
      "Analyse a local environmental challenge using field observations or open data and propose a measurable intervention.",
    strands: [
      "Earth materials, geology and landscapes",
      "Weather, climate and atmosphere",
      "Water, oceans and Earth systems",
      "Ecology, resources and sustainability",
      "Astronomy, space science and environmental data",
    ],
    grades: {
      K: [
        "Observe weather, day/night, soil, rocks and living surroundings",
        "Sort natural materials and describe local habitats",
        "Care for water, plants and shared environments",
      ],
      "1": [
        "Daily weather observations and seasonal patterns",
        "Landforms, rocks, soil and water in the local environment",
        "Sun, Moon and day/night observations",
      ],
      "2": [
        "Water cycle through models; clouds and rainfall records",
        "Habitats, resources, waste and simple conservation actions",
        "Sunlight, shadows and patterns in the sky",
      ],
      "3": [
        "Weather instruments and graphing temperature/rainfall",
        "Rocks, soil formation, erosion and landforms",
        "Ecosystems, food webs and human environmental effects",
      ],
      "4": [
        "Water cycle, watersheds and freshwater systems",
        "Earth's changing surface: weathering, erosion and deposition",
        "Solar system models, rotation/revolution and seasons",
      ],
      "5": [
        "Earth systems interactions: geosphere, hydrosphere, atmosphere, biosphere",
        "Climate versus weather; climate data and human influences",
        "Resources, energy choices, biodiversity and sustainability",
      ],
      "6": [
        "Minerals, rocks, plate tectonics and geological hazards",
        "Atmosphere, weather systems and interpreting maps/data",
        "Solar system, gravity, scale and space observation",
      ],
      "7": [
        "Earth's interior, tectonic processes, earthquakes and volcanoes",
        "Water resources, oceans, circulation and pollution",
        "Ecosystem services, resource use and sustainability metrics",
      ],
      "8": [
        "Climate system, greenhouse effect and evidence of climate change",
        "Biogeochemical cycles, biodiversity and population ecology",
        "Astronomy: stars, galaxies, stellar life cycles and observation",
      ],
      "9": [
        "Geological time, plate tectonics and Earth materials",
        "Meteorology, climate modelling and climate risk",
        "Ecosystem dynamics, conservation and environmental sampling",
      ],
      "10": [
        "Ocean-atmosphere interactions, carbon cycle and climate feedbacks",
        "Energy resources, environmental chemistry and pollution pathways",
        "Astronomy, orbital mechanics and planetary habitability",
      ],
      "11": [
        "Advanced climate science, paleoclimate and uncertainty",
        "Earth resources, geohazards, hydrology and environmental management",
        "Remote sensing, GIS, spatial data and ecological modelling",
      ],
      "12": [
        "Systems-level climate and Earth-system analysis",
        "Environmental impact assessment, sustainability policy and restoration",
        "Independent field/lab research, data interpretation and scientific communication",
      ],
    },
  },
];
