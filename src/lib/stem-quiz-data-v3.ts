import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";
import type { StemQuizQuestion } from "./stem-quiz-data.ts";

/**
 * Interactive check-for-understanding questions for the authored Grades 6-8
 * concept lessons (Akademik STEM Volume 3). Three lessons per grade.
 */
export const STEM_QUIZ_V3: Record<
  StemCourseSlug,
  Partial<Record<StemGradeId, StemQuizQuestion[][]>>
> = {
  mathematics: {
    "6": [
      [
        {
          q: "Which of these is a PRIME number?",
          options: ["9", "11", "15", "21"],
          answer: 1,
        },
        {
          q: "Arrange from least to greatest: −4, 2.5, 3/4, 0.",
          options: ["−4, 0, 3/4, 2.5", "0, −4, 3/4, 2.5", "−4, 3/4, 0, 2.5"],
          answer: 0,
        },
        {
          q: "What is the HCF of 12 and 18?",
          options: ["6", "3", "36", "2"],
          answer: 0,
        },
      ],
      [
        {
          q: "A recipe uses 3 cups of flour for 2 cups of water. How much flour for 8 cups of water?",
          options: ["8 cups", "10 cups", "12 cups", "16 cups"],
          answer: 2,
        },
        {
          q: "Evaluate 4a − 3b when a = 5 and b = −2.",
          options: ["14", "26", "34", "−14"],
          answer: 1,
        },
        {
          q: "Solve 5x − 7 = 18.",
          options: ["x = 3", "x = 4", "x = 5", "x = 11"],
          answer: 2,
        },
      ],
      [
        {
          q: "A triangle has angles 48° and 67°. The third angle is…",
          options: ["55°", "65°", "115°", "245°"],
          answer: 1,
        },
        {
          q: "For data 4, 7, 7, 8, 9, 11, the MODE is…",
          options: ["7", "8", "9", "11"],
          answer: 0,
        },
        {
          q: "The RANGE of 4, 7, 7, 8, 9, 11 is…",
          options: ["7", "8", "11", "46"],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "A jacket costs KSh 4,800 AFTER a 20% discount. Original price?",
          options: ["KSh 5,760", "KSh 6,000", "KSh 4,000", "KSh 5,200"],
          answer: 1,
        },
        {
          q: "0.375 as a percentage is…",
          options: ["3.75%", "37.5%", "375%", "0.375%"],
          answer: 1,
        },
        {
          q: "15% of 200 is…",
          options: ["20", "25", "30", "35"],
          answer: 2,
        },
      ],
      [
        {
          q: "Expand and simplify: 3(2x − 5) − 4x.",
          options: ["2x − 15", "6x − 15", "2x + 15", "10x − 15"],
          answer: 0,
        },
        {
          q: "Solve 4(2x − 1) = 3x + 16.",
          options: ["x = 2", "x = 3", "x = 4", "x = 5"],
          answer: 2,
        },
        {
          q: "For y = 2x − 3, the gradient is…",
          options: ["−3", "2", "x", "y"],
          answer: 1,
        },
      ],
      [
        {
          q: "Area of a trapezium (parallel sides 8 cm, 13 cm; height 6 cm) is…",
          options: ["63 cm²", "126 cm²", "21 cm²", "48 cm²"],
          answer: 0,
        },
        {
          q: "An angle of 125° is…",
          options: ["Acute", "Right", "Obtuse", "Straight"],
          answer: 2,
        },
        {
          q: "Two datasets have the same mean but different ranges. The mean hides…",
          options: ["The spread of values", "The total count", "Nothing"],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "Simplify (2x²y)(3xy³).",
          options: ["6x³y⁴", "6x²y³", "5x³y⁴", "6xy"],
          answer: 0,
        },
        {
          q: "Factorise x² + 7x + 12.",
          options: [
            "(x + 3)(x + 4)",
            "(x + 2)(x + 6)",
            "(x − 3)(x − 4)",
            "(x + 1)(x + 12)",
          ],
          answer: 0,
        },
        {
          q: "Solve: 2x + y = 11 and x − y = 1.",
          options: [
            "x = 4, y = 3",
            "x = 3, y = 4",
            "x = 5, y = 1",
            "x = 2, y = 7",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A right triangle has legs 9 cm and 12 cm. Hypotenuse = …",
          options: ["15 cm", "21 cm", "13 cm", "√63 cm"],
          answer: 0,
        },
        {
          q: "A shape is enlarged by scale factor 2. Its AREA becomes…",
          options: ["2×", "4×", "8×", "unchanged"],
          answer: 1,
        },
        {
          q: "For the function f(x) = 2x + 1, f(3) = …",
          options: ["6", "7", "8", "9"],
          answer: 1,
        },
      ],
      [
        {
          q: "A fair die is rolled twice. P(two sixes) = …",
          options: ["1/12", "1/36", "1/6", "2/36"],
          answer: 1,
        },
        {
          q: "Which is NOT a valid critique of a dataset?",
          options: [
            "The sample was too small",
            "The chart used a truncated axis",
            "The data was collected carefully",
          ],
          answer: 2,
        },
        {
          q: "If events are independent, P(A and B) = …",
          options: ["P(A) + P(B)", "P(A) × P(B)", "P(A) − P(B)", "1"],
          answer: 1,
        },
      ],
    ],
  },
  physics: {
    "6": [
      [
        {
          q: "A learner travels 120 m in 30 s. Average speed?",
          options: ["3 m/s", "4 m/s", "40 m/s", "90 m/s"],
          answer: 1,
        },
        {
          q: "Distance differs from displacement because distance…",
          options: [
            "Is the total path length travelled",
            "Always has direction",
            "Is always smaller",
          ],
          answer: 0,
        },
        {
          q: "Which unit measures speed?",
          options: ["m/s", "kg", "N", "J"],
          answer: 0,
        },
      ],
      [
        {
          q: "A book rests on a table. Which forces act on it?",
          options: [
            "Weight down, support up — they balance",
            "Only gravity",
            "Only friction",
          ],
          answer: 0,
        },
        {
          q: "A metal spoon feels colder than wood because…",
          options: [
            "Metal conducts heat away from your hand faster",
            "Metal is actually colder",
            "Wood makes heat",
          ],
          answer: 0,
        },
        {
          q: "In the particle model, liquid particles…",
          options: [
            "Move past one another but stay close",
            "Are fixed in place",
            "Are infinitely far apart",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "We see objects because…",
          options: [
            "Light reaches our eyes",
            "Our eyes emit rays",
            "Objects are warm",
          ],
          answer: 0,
        },
        {
          q: "An opaque object blocks light to form a…",
          options: ["Shadow", "Reflection", "Refraction"],
          answer: 0,
        },
        {
          q: "The Moon is visible because it…",
          options: ["Reflects sunlight", "Makes its own light", "Is luminous"],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "A cyclist covers 600 m in 2 minutes. Speed in m/s?",
          options: ["3 m/s", "5 m/s", "10 m/s", "300 m/s"],
          answer: 1,
        },
        {
          q: "On a distance-time graph, gradient represents…",
          options: ["Speed", "Acceleration only", "Distance"],
          answer: 0,
        },
        {
          q: "Friction between surfaces can…",
          options: [
            "Oppose sliding AND provide grip",
            "Only slow things",
            "Create energy",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A 12 V battery means…",
          options: [
            "12 joules of energy per coulomb of charge",
            "12 amps of current",
            "12 watts of power",
          ],
          answer: 0,
        },
        {
          q: "Heat from a campfire reaches you mainly by…",
          options: [
            "Radiation and convection",
            "Conduction only",
            "Insulation",
          ],
          answer: 0,
        },
        {
          q: "Double glazing reduces heat loss mainly by…",
          options: [
            "Trapping a gap that limits conduction and convection",
            "Making glass thicker only",
            "Blocking all light",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Sound is produced by…",
          options: ["Vibrations", "Light", "Magnetism"],
          answer: 0,
        },
        {
          q: "A higher-pitched sound has…",
          options: ["Higher frequency", "Lower frequency", "More amplitude"],
          answer: 0,
        },
        {
          q: "Pitch depends on frequency; loudness depends on…",
          options: ["Amplitude", "Wavelength", "Speed"],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "F = ma. A 2 kg trolley accelerates at 3 m/s². F = …",
          options: ["1.5 N", "5 N", "6 N", "0.67 N"],
          answer: 2,
        },
        {
          q: "Mass differs from weight because…",
          options: [
            "Mass is matter (kg); weight is gravitational force (N)",
            "They are identical",
            "Weight never changes",
          ],
          answer: 0,
        },
        {
          q: "Balanced forces produce…",
          options: ["No acceleration", "Maximum speed", "More mass"],
          answer: 0,
        },
      ],
      [
        {
          q: "v = fλ. Frequency 5 Hz, wavelength 2 m → speed = …",
          options: ["2.5 m/s", "7 m/s", "10 m/s", "0.4 m/s"],
          answer: 2,
        },
        {
          q: "Amplitude of a wave relates to…",
          options: ["Loudness/energy", "Pitch", "Speed"],
          answer: 0,
        },
        {
          q: "The period of a wave is…",
          options: [
            "Time for one complete oscillation",
            "Distance between crests",
            "Maximum displacement",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "I = V/R. 12 V across 6 Ω → current = …",
          options: ["0.5 A", "2 A", "18 A", "72 A"],
          answer: 1,
        },
        {
          q: "Density = mass ÷ volume. 240 g in 80 cm³ → …",
          options: ["0.33 g/cm³", "3 g/cm³", "160 g/cm³", "19,200 g/cm³"],
          answer: 1,
        },
        {
          q: "In a series circuit, current through each component is…",
          options: ["The same", "Different", "Zero"],
          answer: 0,
        },
      ],
    ],
  },
  chemistry: {
    "6": [
      [
        {
          q: "Which is a PURE substance?",
          options: ["Distilled water", "Salt water", "Air", "Soil"],
          answer: 0,
        },
        {
          q: "A mixture means substances are combined…",
          options: ["Physically", "By chemical bonds", "Forever lost"],
          answer: 0,
        },
        {
          q: "Solutions and suspensions differ because…",
          options: [
            "Solution particles stay dissolved; suspension particles settle",
            "They are identical",
            "Only colour differs",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Gas particles differ from solid particles because gases…",
          options: [
            "Move freely and spread to fill space",
            "Vibrate in place",
            "Are always cold",
          ],
          answer: 0,
        },
        {
          q: "Dissolving differs from melting because…",
          options: [
            "The substance spreads through a liquid, not becomes liquid itself",
            "Nothing dissolves",
            "They are the same",
          ],
          answer: 0,
        },
        {
          q: "To separate sand from salt water you would…",
          options: [
            "Filter then evaporate",
            "Magnet then freeze",
            "Sieve then burn",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Hazard symbols on bottles warn about…",
          options: [
            "Dangers like flammability or toxicity",
            "The price",
            "The brand",
          ],
          answer: 0,
        },
        {
          q: "You should NEVER…",
          options: [
            "Taste chemicals or sniff them directly",
            "Wear goggles",
            "Ask a teacher",
          ],
          answer: 0,
        },
        {
          q: "Wafting fumes toward your nose is safer than…",
          options: [
            "Deep inhaling directly over the bottle",
            "Reading the label",
            "Wearing gloves",
          ],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "Atomic number equals the number of…",
          options: ["Protons", "Neutrons", "Electrons shells", "Nucleons"],
          answer: 0,
        },
        {
          q: "An atom with 11 protons is…",
          options: ["Sodium (Na)", "Magnesium", "Aluminium", "Chlorine"],
          answer: 0,
        },
        {
          q: "Electrons in the simple atomic model occupy…",
          options: ["Shells around the nucleus", "The nucleus", "Protons"],
          answer: 0,
        },
      ],
      [
        {
          q: "A chemical formula shows…",
          options: [
            "The ratio of atoms in a compound",
            "The colour",
            "The price",
          ],
          answer: 0,
        },
        {
          q: "magnesium + oxygen → ? (word equation)",
          options: ["magnesium oxide", "magnesium dioxide", "oxygen magnesium"],
          answer: 0,
        },
        {
          q: "A reaction producing gas in an open container seems to lose mass because…",
          options: [
            "The gas escapes; total mass is conserved",
            "Mass is destroyed",
            "Atoms disappear",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Litmus paper turns RED in…",
          options: ["Acid", "Alkali", "Water only"],
          answer: 0,
        },
        {
          q: "pH 7 is…",
          options: ["Neutral", "Acidic", "Alkaline"],
          answer: 0,
        },
        {
          q: "pH is called a logarithmic scale because…",
          options: [
            "Each step is a tenfold change in acidity",
            "It uses letters",
            "It has no numbers",
          ],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "Ionic bonding involves…",
          options: [
            "Electron transfer between metal and non-metal",
            "Sharing electron pairs",
            "No electrons",
          ],
          answer: 0,
        },
        {
          q: "Covalent bonding involves…",
          options: [
            "Sharing electron pairs",
            "Losing electrons",
            "Gaining protons",
          ],
          answer: 0,
        },
        {
          q: "Ionic compounds have high melting points because…",
          options: [
            "Strong forces between oppositely charged ions",
            "They are metals",
            "They are liquids",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Balance: Mg + O₂ → MgO.",
          options: ["2Mg + O₂ → 2MgO", "Mg + O₂ → MgO", "Mg + 2O₂ → MgO"],
          answer: 0,
        },
        {
          q: "Powdered CaCO₃ reacts faster than chips because…",
          options: [
            "Greater surface area → more collisions",
            "It is hotter",
            "It is a different substance",
          ],
          answer: 0,
        },
        {
          q: "A catalyst speeds a reaction by…",
          options: [
            "Lowering the energy needed for effective collisions",
            "Adding mass",
            "Cooling it",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Mr(H₂O) with H = 1, O = 16 is…",
          options: ["18", "17", "16", "20"],
          answer: 0,
        },
        {
          q: "Acid + carbonate typically produces…",
          options: [
            "Salt + water + carbon dioxide",
            "Salt only",
            "Hydrogen only",
          ],
          answer: 0,
        },
        {
          q: "When balancing equations you may change…",
          options: [
            "Coefficients only, never subscripts",
            "Subscripts",
            "Element symbols",
          ],
          answer: 0,
        },
      ],
    ],
  },
  biology: {
    "6": [
      [
        {
          q: "Which is NOT a characteristic of living things?",
          options: [
            "Movement",
            "Respiration",
            "Being made of plastic",
            "Reproduction",
          ],
          answer: 2,
        },
        {
          q: "All living organisms share characteristics including…",
          options: [
            "Nutrition, respiration, growth, reproduction",
            "Only movement",
            "Only colour",
          ],
          answer: 0,
        },
        {
          q: "Levels of organisation go: cell → tissue → …",
          options: [
            "Organ → organ system → organism",
            "Atom → molecule",
            "Organism → cell",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Photosynthesis produces glucose and releases…",
          options: ["Oxygen", "Carbon dioxide", "Nitrogen"],
          answer: 0,
        },
        {
          q: "Photosynthesis needs light, carbon dioxide and…",
          options: ["Water", "Soil", "Sand"],
          answer: 0,
        },
        {
          q: "In grass → grasshopper → frog, the PRODUCER is…",
          options: ["Grass", "Grasshopper", "Frog"],
          answer: 0,
        },
      ],
      [
        {
          q: "Why change only ONE variable in a fair test?",
          options: [
            "So differences can be attributed to that variable",
            "To save time",
            "Variables don't matter",
          ],
          answer: 0,
        },
        {
          q: "A fair plant-growth experiment should record…",
          options: [
            "Height/mass at regular intervals",
            "Only the final day",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "Decomposers in an ecosystem…",
          options: [
            "Break down dead matter and recycle nutrients",
            "Make sunlight",
            "Are always harmful",
          ],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "Most nutrient absorption occurs in the…",
          options: ["Small intestine", "Stomach", "Mouth"],
          answer: 0,
        },
        {
          q: "The organ that pumps blood is the…",
          options: ["Heart", "Liver", "Lungs", "Skin"],
          answer: 0,
        },
        {
          q: "Capillaries are important because they…",
          options: [
            "Allow exchange between blood and tissues",
            "Store blood",
            "Make blood",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Pollination is needed for…",
          options: [
            "Fertilisation and seed production",
            "Photosynthesis only",
            "Water uptake",
          ],
          answer: 0,
        },
        {
          q: "Which microbes are BENEFICIAL?",
          options: [
            "Gut bacteria and decomposers",
            "All microbes",
            "Only viruses",
          ],
          answer: 0,
        },
        {
          q: "Good hygiene helps prevent infection by…",
          options: [
            "Removing pathogens before they enter the body",
            "Killing all bacteria always",
            "Nothing",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "An ADAPTATION is…",
          options: [
            "A feature that helps an organism survive",
            "A disease",
            "A habitat",
          ],
          answer: 0,
        },
        {
          q: "Competition in an ecosystem is…",
          options: [
            "Organisms vying for the same limited resources",
            "Always harmful",
            "Only between predators",
          ],
          answer: 0,
        },
        {
          q: "If pollinators decline, flowering plants may…",
          options: [
            "Produce fewer seeds and fruits",
            "Grow faster",
            "Be unaffected",
          ],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "A gene is…",
          options: [
            "A section of DNA affecting a characteristic",
            "A type of cell",
            "A protein",
          ],
          answer: 0,
        },
        {
          q: "Tt × tt can produce offspring that are…",
          options: ["Tt or tt", "Only TT", "Only tt"],
          answer: 0,
        },
        {
          q: "Environmental variation differs from inherited because it…",
          options: [
            "Comes from surroundings, not genes",
            "Is always genetic",
            "Cannot change",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Natural selection acts on…",
          options: [
            "Populations over generations",
            "Single organisms",
            "Non-living things",
          ],
          answer: 0,
        },
        {
          q: "Antibiotic resistance spreads because…",
          options: [
            "Resistant bacteria survive and reproduce",
            "Antibiotics create resistance",
            "Bacteria choose it",
          ],
          answer: 0,
        },
        {
          q: "Transpiration is…",
          options: [
            "Water loss from leaves through stomata",
            "Food-making",
            "Root growth",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Photosynthesis vs respiration: photosynthesis…",
          options: [
            "Stores energy in glucose using light",
            "Releases energy from glucose",
            "Needs no light",
          ],
          answer: 0,
        },
        {
          q: "A larger sample size in an ecosystem survey…",
          options: [
            "Better represents the whole ecosystem",
            "Is always worse",
            "Changes the organisms",
          ],
          answer: 0,
        },
        {
          q: "Nutrient cycling in ecosystems means…",
          options: [
            "Elements are reused by living and decomposer organisms",
            "Nutrients are used once",
            "Only plants cycle",
          ],
          answer: 0,
        },
      ],
    ],
  },
  computer_science: {
    "6": [
      [
        {
          q: "An algorithm is…",
          options: [
            "A finite sequence of instructions",
            "A type of computer",
            "A game",
          ],
          answer: 0,
        },
        {
          q: "Decomposition means…",
          options: [
            "Breaking a problem into smaller tasks",
            "Deleting code",
            "Making it bigger",
          ],
          answer: 0,
        },
        {
          q: "In a flowchart, a DECISION is shown as…",
          options: ["A diamond", "A rectangle", "A circle"],
          answer: 0,
        },
      ],
      [
        {
          q: "A LOOP in block coding is used to…",
          options: ["Repeat instructions", "Stop the program", "Store data"],
          answer: 0,
        },
        {
          q: "A sprite moves when it receives…",
          options: ["An event", "A sandwich", "Nothing"],
          answer: 0,
        },
        {
          q: "A 'forever' loop bug is fixed by…",
          options: [
            "Adding a stopping condition",
            "Deleting the sprite",
            "Nothing — it always works",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Input-process-output for a thermometer: input is…",
          options: [
            "The temperature sensor reading",
            "The display",
            "The battery",
          ],
          answer: 0,
        },
        {
          q: "The INTERNET vs the WEB: the internet is…",
          options: [
            "The global network infrastructure",
            "A website",
            "A browser",
          ],
          answer: 0,
        },
        {
          q: "You should NEVER share your…",
          options: ["Password", "Favourite colour", "A drawing"],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "input() in Python returns a…",
          options: ["String", "Integer", "Float"],
          answer: 0,
        },
        {
          q: "To calculate with input, you must convert with…",
          options: ["int() or float()", "print()", "input()"],
          answer: 0,
        },
        {
          q: "'5' + '3' in Python gives…",
          options: ["'53'", "8", "Error always"],
          answer: 0,
        },
      ],
      [
        {
          q: "for i in range(2, 7, 2) prints…",
          options: ["2, 4, 6", "2, 4, 6, 8", "2, 3, 4, 5, 6"],
          answer: 0,
        },
        {
          q: "def is_even(n): return n % 2 == 0 — this is a…",
          options: ["Function", "Loop", "Variable"],
          answer: 0,
        },
        {
          q: "Boundary inputs like 0 and empty lists are tested because…",
          options: [
            "They often reveal hidden bugs",
            "They are easy",
            "They are required",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Binary 1011 in denary is…",
          options: ["11", "13", "7", "15"],
          answer: 0,
        },
        {
          q: "Binary place values are…",
          options: ["1, 2, 4, 8...", "1, 10, 100...", "Random"],
          answer: 0,
        },
        {
          q: "The WEB is…",
          options: [
            "Information services on the internet",
            "The cables",
            "A browser",
          ],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "Python lists are indexed starting at…",
          options: ["0", "1", "−1"],
          answer: 0,
        },
        {
          q: "A dictionary is better than a list when you need…",
          options: ["Look-up by named key", "Only numbers", "No storage"],
          answer: 0,
        },
        {
          q: "range(5) produces…",
          options: ["0,1,2,3,4", "1,2,3,4,5", "0,1,2,3,4,5"],
          answer: 0,
        },
      ],
      [
        {
          q: "Cleaning data removes…",
          options: [
            "Missing, duplicate or invalid values",
            "All data",
            "Only correct values",
          ],
          answer: 0,
        },
        {
          q: "Encryption protects data by…",
          options: [
            "Scrambling it so only authorised parties can read it",
            "Deleting it",
            "Speeding it up",
          ],
          answer: 0,
        },
        {
          q: "DNS is best described as…",
          options: [
            "The system that translates domain names to IP addresses",
            "A type of cable",
            "A virus",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "AI 'hallucination' means…",
          options: [
            "The model produces confident but false outputs",
            "It sees images",
            "It dreams",
          ],
          answer: 0,
        },
        {
          q: "A biased training dataset can cause…",
          options: [
            "Unfair predictions for underrepresented groups",
            "Perfect predictions",
            "No predictions",
          ],
          answer: 0,
        },
        {
          q: "Responsible AI use requires…",
          options: [
            "Human oversight and source checking",
            "Blind trust",
            "No documentation",
          ],
          answer: 0,
        },
      ],
    ],
  },
  robotics: {
    "6": [
      [
        {
          q: "A robot is best described as…",
          options: [
            "A machine that senses, processes and acts",
            "Any machine",
            "A computer screen",
          ],
          answer: 0,
        },
        {
          q: "The robot's CONTROLLER is…",
          options: ["The 'brain' processing inputs", "A wheel", "A sensor"],
          answer: 0,
        },
        {
          q: "Feedback in a robot system means…",
          options: [
            "Output information is used to adjust the system",
            "The robot stops",
            "Noise only",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A gear ratio of 4:1 means the driven gear turns…",
          options: ["Slower", "Faster", "Same speed"],
          answer: 0,
        },
        {
          q: "A linkage converts motion by…",
          options: [
            "Guiding or redirecting movement",
            "Creating electricity",
            "Making light",
          ],
          answer: 0,
        },
        {
          q: "An algorithm for a robot route should include…",
          options: [
            "Move and turn commands in sequence",
            "Only 'go'",
            "Random steps",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A distance sensor provides…",
          options: ["Distance measurements", "Colour only", "Taste"],
          answer: 0,
        },
        {
          q: "A SENSOR vs an ACTUATOR: the sensor…",
          options: [
            "Detects; the actuator acts",
            "Acts; the sensor detects only",
            "They are identical",
          ],
          answer: 0,
        },
        {
          q: "Safe robot building includes…",
          options: [
            "Securing parts, managing cables, clear of moving parts",
            "Loose wires",
            "No testing",
          ],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "An LED needs a series resistor to…",
          options: ["Limit current", "Make it brighter", "Store charge"],
          answer: 0,
        },
        {
          q: "LEDs are polarised, meaning…",
          options: [
            "They work only one way round",
            "They work both ways",
            "They have no direction",
          ],
          answer: 0,
        },
        {
          q: "Insulators in a circuit…",
          options: [
            "Resist current flow (e.g. rubber coating)",
            "Carry current best",
            "Make light",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Obstacle closer than 15 cm → robot should…",
          options: ["Stop", "Speed up", "Turn randomly"],
          answer: 0,
        },
        {
          q: "Open-loop control means the robot…",
          options: [
            "Acts without checking the result",
            "Always corrects itself",
            "Uses no code",
          ],
          answer: 0,
        },
        {
          q: "Closed-loop control uses…",
          options: [
            "Sensors to measure and adjust",
            "Only preset commands",
            "No feedback",
          ],
          answer: 0,
        },
      ],
      [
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
          q: "A reduction gearbox trades…",
          options: ["Speed for torque", "Torque for speed", "Nothing"],
          answer: 0,
        },
        {
          q: "Documenting builds with diagrams and test logs helps…",
          options: [
            "Others reproduce and improve the design",
            "Nothing",
            "Only decoration",
          ],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "The autonomous robot cycle is…",
          options: [
            "Sense → decide → act",
            "Build → sell → buy",
            "Sleep → wake",
          ],
          answer: 0,
        },
        {
          q: "A state diagram helps design behaviour by…",
          options: [
            "Making states and transitions explicit",
            "Replacing code",
            "Adding sensors",
          ],
          answer: 0,
        },
        {
          q: "Good robot test cases include…",
          options: [
            "Normal AND boundary conditions",
            "Only easy cases",
            "No tests",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A 120 rpm motor through a 3:1 gearbox gives output…",
          options: ["40 rpm", "360 rpm", "120 rpm", "3 rpm"],
          answer: 0,
        },
        {
          q: "Calibrating sensors matters because readings vary with…",
          options: ["Surface, lighting and distance", "Nothing", "Only colour"],
          answer: 0,
        },
        {
          q: "The centre of mass affects…",
          options: ["Stability/tipping", "Speed only", "Colour"],
          answer: 0,
        },
      ],
      [
        {
          q: "Iterative engineering means…",
          options: [
            "Prototype → test → analyse → refine",
            "Build once and stop",
            "Copy designs",
          ],
          answer: 0,
        },
        {
          q: "Quantitative testing records…",
          options: [
            "Measurements like time, distance, success rate",
            "Only opinions",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "Evaluating the PROCESS (not just the robot) shows…",
          options: [
            "Reasoning and improvement evidence",
            "Nothing",
            "Only cost",
          ],
          answer: 0,
        },
      ],
    ],
  },
  engineering: {
    "6": [
      [
        {
          q: "Engineering design starts with…",
          options: ["A user need", "A finished product", "Tools"],
          answer: 0,
        },
        {
          q: "A design BRIEF states…",
          options: [
            "Who needs what, and under which constraints",
            "Only colours",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "A 'measurable' success criterion is one you can…",
          options: [
            "Test with a number or clear pass/fail",
            "Only imagine",
            "Never check",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Triangles make structures rigid because…",
          options: [
            "They resist shape change (racking)",
            "They are heavy",
            "They are cheap",
          ],
          answer: 0,
        },
        {
          q: "We choose materials by properties like…",
          options: [
            "Strength, flexibility, water resistance",
            "Only colour",
            "Only price",
          ],
          answer: 0,
        },
        {
          q: "A prototype is built to…",
          options: [
            "Test an idea and reveal weaknesses",
            "Finish the product",
            "Decorate",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Safe making includes…",
          options: [
            "Age-appropriate tools and supervision",
            "Bare hands on sharp tools",
            "No measurements",
          ],
          answer: 0,
        },
        {
          q: "Evaluating against criteria means checking…",
          options: [
            "Whether the product meets the user's need",
            "Only looks",
            "Only price",
          ],
          answer: 0,
        },
        {
          q: "'It held' is weaker evidence than…",
          options: [
            "'It held 500 g before deflecting 2 cm'",
            "'It looked strong'",
            "'It was heavy'",
          ],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "A 12-tooth gear drives a 36-tooth gear. Ratio?",
          options: ["3:1 reduction", "1:3 increase", "1:1", "12:36"],
          answer: 0,
        },
        {
          q: "External gears rotate in…",
          options: ["Opposite directions", "Same direction", "Random"],
          answer: 0,
        },
        {
          q: "A pulley helps by…",
          options: [
            "Redirecting force to lift more easily",
            "Removing gravity",
            "Making energy",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Orthographic views show…",
          options: [
            "The same object from front, side and top",
            "Different objects",
            "Only colours",
          ],
          answer: 0,
        },
        {
          q: "CAD dimensions must match manufacturing because…",
          options: [
            "Tolerances tighter than tools allow will fail",
            "They are decorative",
            "CAD is optional",
          ],
          answer: 0,
        },
        {
          q: "A 'tolerance' specifies…",
          options: [
            "The acceptable range of a dimension",
            "The colour",
            "The price",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "For a water-bottle carrier, the best material balances…",
          options: [
            "Strength, water resistance, cost and cleanup",
            "Only looks",
            "Only price",
          ],
          answer: 0,
        },
        {
          q: "User feedback improves a prototype by…",
          options: ["Revealing real-use problems", "Slowing work", "Nothing"],
          answer: 0,
        },
        {
          q: "Iterative prototyping means…",
          options: [
            "Build, test, improve repeatedly",
            "Build once",
            "Never test",
          ],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "A specification turns a brief into…",
          options: [
            "Measurable functional and technical requirements",
            "Vague wishes",
            "Colours",
          ],
          answer: 0,
        },
        {
          q: "Three ways a structure can fail:",
          options: [
            "Compression, tension, bending",
            "Colour, size, name",
            "Only breaking",
          ],
          answer: 0,
        },
        {
          q: "A fair beam test changes only…",
          options: ["The load", "Span and supports too", "Everything"],
          answer: 0,
        },
      ],
      [
        {
          q: "Refining in CAD before manufacturing saves…",
          options: [
            "Materials by catching fit/motion problems early",
            "Nothing",
            "Time only",
          ],
          answer: 0,
        },
        {
          q: "Additive manufacturing builds parts by…",
          options: [
            "Adding material layer by layer",
            "Cutting sheet",
            "Pouring liquid",
          ],
          answer: 0,
        },
        {
          q: "Laser cutting is best for…",
          options: [
            "Fast flat profiles from sheet material",
            "3D solid parts",
            "Fabric",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Lifecycle thinking includes…",
          options: [
            "Raw materials, production, use, repair, disposal",
            "Only the shop",
            "Only the end",
          ],
          answer: 0,
        },
        {
          q: "Lowest purchase price ≠ lowest lifecycle cost because…",
          options: [
            "Maintenance, energy and disposal also cost",
            "Price is everything",
            "Lifecycle is free",
          ],
          answer: 0,
        },
        {
          q: "An engineering project review should include…",
          options: [
            "Testing data and honest failure analysis",
            "Only photos",
            "Nothing",
          ],
          answer: 0,
        },
      ],
    ],
  },
  earth_environment: {
    "6": [
      [
        {
          q: "Earth's four major systems are…",
          options: [
            "Geosphere, hydrosphere, atmosphere, biosphere",
            "Land, sea, air, fire",
            "Rock, water, wind, soil",
          ],
          answer: 0,
        },
        {
          q: "The GEOSPHERE includes…",
          options: [
            "Rocks, soil and everything below the surface",
            "Only mountains",
            "Only water",
          ],
          answer: 0,
        },
        {
          q: "Rock properties like grain size hint at…",
          options: ["How the rock formed", "Its price", "Its age exactly"],
          answer: 0,
        },
      ],
      [
        {
          q: "The water cycle is driven mainly by…",
          options: ["Solar energy causing evaporation", "Wind only", "Rocks"],
          answer: 0,
        },
        {
          q: "WEATHER vs CLIMATE: weather is…",
          options: [
            "Short-term atmospheric conditions",
            "The long-term pattern",
            "A rock type",
          ],
          answer: 0,
        },
        {
          q: "Two soils drain differently because of…",
          options: [
            "Particle size, structure and organic matter",
            "Colour only",
            "Location only",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Renewable resources include…",
          options: ["Solar, wind, managed forests", "Coal, oil", "Diamonds"],
          answer: 0,
        },
        {
          q: "Non-renewable resources…",
          options: [
            "Form over very long timescales",
            "Renew yearly",
            "Are infinite",
          ],
          answer: 0,
        },
        {
          q: "'Renewable' still needs responsible use because…",
          options: [
            "Use can exceed regeneration",
            "It is unlimited",
            "It never runs out",
          ],
          answer: 0,
        },
      ],
    ],
    "7": [
      [
        {
          q: "The three rock groups are…",
          options: [
            "Igneous, sedimentary, metamorphic",
            "Hard, soft, wet",
            "Big, small, old",
          ],
          answer: 0,
        },
        {
          q: "WEATHERING vs EROSION: weathering…",
          options: [
            "Breaks rock down in place",
            "Moves material away",
            "Creates rivers",
          ],
          answer: 0,
        },
        {
          q: "The rock cycle shows rocks…",
          options: [
            "Change form over geological time",
            "Never change",
            "Are all the same",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "At plate boundaries you often find…",
          options: ["Earthquakes and volcanoes", "Only deserts", "No activity"],
          answer: 0,
        },
        {
          q: "The NATURAL greenhouse effect…",
          options: [
            "Warms Earth enough to support life",
            "Is always harmful",
            "Does not exist",
          ],
          answer: 0,
        },
        {
          q: "Climate evidence includes…",
          options: [
            "Instrumental records, ice cores, tree rings",
            "One hot day",
            "Only forecasts",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A WATERSHED is…",
          options: [
            "The area draining into a river system",
            "A type of rock",
            "A cloud",
          ],
          answer: 0,
        },
        {
          q: "Pollution upstream affects downstream because…",
          options: [
            "Water flows downhill carrying pollutants",
            "Water flows uphill",
            "Pollution stops at borders",
          ],
          answer: 0,
        },
        {
          q: "Two ways to conserve freshwater:",
          options: [
            "Fix leaks; reuse greywater",
            "Waste more",
            "Pollute rivers",
          ],
          answer: 0,
        },
      ],
    ],
    "8": [
      [
        {
          q: "Ecosystem SERVICES include…",
          options: [
            "Pollination, water purification, soil formation",
            "Only scenery",
            "Nothing useful",
          ],
          answer: 0,
        },
        {
          q: "Deforestation affects the CARBON cycle by…",
          options: [
            "Reducing carbon storage in vegetation and soil",
            "Increasing storage",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "Risk = hazard × exposure × …",
          options: ["Vulnerability", "Speed", "Distance"],
          answer: 0,
        },
      ],
      [
        {
          q: "A HAZARD differs from RISK because…",
          options: [
            "Hazard is the event; risk is likelihood of harm",
            "They are identical",
            "Risk is only weather",
          ],
          answer: 0,
        },
        {
          q: "A responsible water sampling plan includes…",
          options: [
            "Defined locations, repeats, safe handling, reporting",
            "Random dips",
            "No records",
          ],
          answer: 0,
        },
        {
          q: "Clear water is not necessarily safe because…",
          options: [
            "Some pollutants are invisible — test it",
            "Clear means pure always",
            "Testing is pointless",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "A waste audit should measure…",
          options: [
            "Mass/volume by category over a defined period",
            "Only one day",
            "Nothing",
          ],
          answer: 0,
        },
        {
          q: "Comparing 'before and after' data shows…",
          options: [
            "Whether an intervention actually worked",
            "Nothing",
            "Only costs",
          ],
          answer: 0,
        },
        {
          q: "A single snapshot of waste data is weak because…",
          options: [
            "It cannot show change over time",
            "It is always accurate",
            "It is too detailed",
          ],
          answer: 0,
        },
      ],
    ],
  },
};

export const getStemQuizV3 = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
  lessonIndex: number,
): StemQuizQuestion[] | undefined =>
  STEM_QUIZ_V3[courseSlug as StemCourseSlug]?.[gradeId]?.[lessonIndex];
