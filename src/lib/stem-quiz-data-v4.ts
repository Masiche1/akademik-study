import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";
import type { StemQuizQuestion } from "./stem-quiz-data.ts";

/**
 * Interactive check-for-understanding questions for the authored Grades 9-10
 * concept lessons (Akademik STEM Volume 4). Three lessons per grade.
 */
export const STEM_QUIZ_V4: Record<
  StemCourseSlug,
  Partial<Record<StemGradeId, StemQuizQuestion[][]>>
> = {
  mathematics: {
    "9": [
      [
        {
          q: "Simplify 3x² + 2x − 5x² + 7x.",
          options: ["−2x² + 9x", "−2x⁴ + 9x²", "8x² + 9x", "−2x² − 5x"],
          answer: 0,
        },
        {
          q: "Solve 3(2x − 1) = 4x + 9.",
          options: ["x = 3", "x = 6", "x = 12", "x = −6"],
          answer: 1,
        },
        {
          q: "Which terms are 'like terms' with 4x²y?",
          options: ["4xy²", "7x²y", "4x²y²", "None of these"],
          answer: 1,
        },
      ],
      [
        {
          q: "Factorise x² − 5x − 24.",
          options: [
            "(x − 8)(x + 3)",
            "(x + 8)(x − 3)",
            "(x − 6)(x + 4)",
            "(x − 4)(x + 6)",
          ],
          answer: 0,
        },
        {
          q: "The line through (2, 5) and (6, 13) has gradient…",
          options: ["1", "2", "4", "8"],
          answer: 1,
        },
        {
          q: "A sequence is 5, 11, 17, 23, … Its nth-term rule is…",
          options: ["6n + 5", "6n − 1", "5n + 6", "n + 6"],
          answer: 1,
        },
      ],
      [
        {
          q: "A right triangle has opposite side 7 cm and hypotenuse 12 cm. sin θ equals…",
          options: ["7/12", "12/7", "7/√119", "√119/12"],
          answer: 0,
        },
        {
          q: "A cylinder has radius 3 cm and height 10 cm. Its volume is…",
          options: ["90π cm³", "30π cm³", "60π cm³", "900π cm³"],
          answer: 0,
        },
        {
          q: "For data 4, 7, 7, 8, 9, 11, the MEDIAN is…",
          options: ["7", "7.5", "8", "46"],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "Write x² + 6x + 11 in completed-square form.",
          options: [
            "(x + 3)² + 2",
            "(x + 3)² − 2",
            "(x − 3)² + 2",
            "(x + 6)² + 11",
          ],
          answer: 0,
        },
        {
          q: "The inverse of f(x) = 3x − 5 is…",
          options: [
            "f⁻¹(x) = (x − 5)/3",
            "f⁻¹(x) = (x + 5)/3",
            "f⁻¹(x) = 3x + 5",
            "f⁻¹(x) = (x + 5)/2",
          ],
          answer: 1,
        },
        {
          q: "What does the discriminant tell you about x² − 5x + 6 = 0?",
          options: [
            "No real roots",
            "Two equal roots",
            "Two distinct real roots",
            "Cannot tell",
          ],
          answer: 2,
        },
      ],
      [
        {
          q: "In triangle ABC, a = 8, b = 11, C = 60°. The cosine rule gives c² = …",
          options: [
            "64 + 121 − 2(8)(11)cos 60°",
            "64 + 121 + 2(8)(11)cos 60°",
            "64 + 121 − 2(8)(11)sin 60°",
            "8² + 11² only",
          ],
          answer: 0,
        },
        {
          q: "The exact value of sin 30° is…",
          options: ["√3/2", "1/2", "√2/2", "1"],
          answer: 1,
        },
        {
          q: "Which is a circle theorem?",
          options: [
            "Angle at centre = 2 × angle at circumference",
            "All triangles are isosceles",
            "π ≈ 22/7 exactly",
            "Circumference = 2πr²",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "KSh 20,000 grows by 5% annually. Value after 3 years?",
          options: ["KSh 21,500", "KSh 23,152.50", "KSh 23,000", "KSh 21,000"],
          answer: 1,
        },
        {
          q: "3 red + 2 blue counters; two drawn WITHOUT replacement. P(two red) = …",
          options: ["9/25", "3/10", "6/25", "1/2"],
          answer: 1,
        },
        {
          q: "Why doesn't correlation prove causation?",
          options: [
            "Graphs can be drawn wrong",
            "A third variable may drive both",
            "Correlation always means cause",
            "Samples are too big",
          ],
          answer: 1,
        },
      ],
    ],
  },
  physics: {
    "9": [
      [
        {
          q: "A learner travels 120 m in 30 s. Average speed?",
          options: ["2 m/s", "4 m/s", "40 m/s", "0.25 m/s"],
          answer: 1,
        },
        {
          q: "A car accelerates from 5 m/s to 25 m/s in 4 s. Acceleration?",
          options: ["4 m/s²", "5 m/s²", "6 m/s²", "20 m/s²"],
          answer: 1,
        },
        {
          q: "Which is a VECTOR quantity?",
          options: ["Speed", "Distance", "Velocity", "Mass"],
          answer: 2,
        },
      ],
      [
        {
          q: "A 1,200 kg vehicle accelerates at 2.5 m/s². Resultant force?",
          options: ["480 N", "3,000 N", "30,000 N", "2,400 N"],
          answer: 1,
        },
        {
          q: "A 2 kg object is lifted 4 m (g = 9.8 m/s²). Gain in GPE?",
          options: ["19.6 J", "39.2 J", "78.4 J", "784 J"],
          answer: 2,
        },
        {
          q: "A 600 W appliance transfers 180,000 J. Operating time?",
          options: ["108 s", "300 s", "30 s", "1,800 s"],
          answer: 1,
        },
      ],
      [
        {
          q: "A block has mass 540 g and volume 200 cm³. Density?",
          options: ["2.7 g/cm³", "27 g/cm³", "0.37 g/cm³", "3.7 g/cm³"],
          answer: 0,
        },
        {
          q: "Why does a metal spoon feel colder than a wooden one in the same room?",
          options: [
            "Metal is actually colder",
            "Metal conducts heat away from your hand faster",
            "Wood generates heat",
            "Metal has lower density",
          ],
          answer: 1,
        },
        {
          q: "On a heating curve, temperature stays constant at the melting point because…",
          options: [
            "The substance stops absorbing energy",
            "Energy breaks intermolecular bonds (latent heat)",
            "The heater is broken",
            "Pressure increases",
          ],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "A wave has frequency 50 Hz and wavelength 0.8 m. Speed?",
          options: ["40 m/s", "62.5 m/s", "0.625 m/s", "400 m/s"],
          answer: 0,
        },
        {
          q: "Diffraction is more noticeable when the gap is…",
          options: [
            "Much larger than the wavelength",
            "Comparable to the wavelength",
            "Zero",
            "Infinite",
          ],
          answer: 1,
        },
        {
          q: "Which is a TRANSVERSE wave?",
          options: [
            "Sound in air",
            "Light",
            "Seismic P-waves in solids",
            "All of these",
          ],
          answer: 3,
        },
      ],
      [
        {
          q: "A 12 V supply across a 4 Ω resistor. Current?",
          options: ["0.33 A", "3 A", "48 A", "8 A"],
          answer: 1,
        },
        {
          q: "An ideal transformer: 500 primary turns, 100 secondary turns, 230 V primary. Secondary voltage?",
          options: ["46 V", "1,150 V", "230 V", "92 V"],
          answer: 0,
        },
        {
          q: "Power dissipated by the 4 Ω resistor at 12 V is…",
          options: ["3 W", "12 W", "36 W", "48 W"],
          answer: 2,
        },
      ],
      [
        {
          q: "Half-life 6 hours; what fraction remains after 18 hours?",
          options: ["1/2", "1/4", "1/6", "1/8"],
          answer: 3,
        },
        {
          q: "Which process SPLITS a heavy nucleus?",
          options: ["Fusion", "Fission", "Decay only", "Ionisation"],
          answer: 1,
        },
        {
          q: "Compared with fission, fusion…",
          options: [
            "Produces long-lived waste",
            "Needs extreme conditions to sustain",
            "Uses heavy elements",
            "Is used in most power stations",
          ],
          answer: 1,
        },
      ],
    ],
  },
  chemistry: {
    "9": [
      [
        {
          q: "Electron arrangement of chlorine (Z = 17)?",
          options: ["2, 8, 7", "2, 8, 8", "2, 7, 8", "8, 8, 1"],
          answer: 0,
        },
        {
          q: "Isotopes of an element differ in…",
          options: [
            "Proton number",
            "Neutron number",
            "Electron charge",
            "Chemical symbol",
          ],
          answer: 1,
        },
        {
          q: "Elements in the same group have similar properties because they share…",
          options: [
            "The same mass number",
            "The same number of outer-shell electrons",
            "The same neutrons",
            "Nothing",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Mr of Ca(OH)₂ (Ca = 40, O = 16, H = 1)?",
          options: ["58", "74", "96", "40"],
          answer: 1,
        },
        {
          q: "Balance: Al + O₂ → Al₂O₃",
          options: [
            "2Al + 3O₂ → Al₂O₃",
            "4Al + 3O₂ → 2Al₂O₃",
            "Al + O₂ → AlO₂",
            "3Al + 2O₂ → Al₂O₃",
          ],
          answer: 1,
        },
        {
          q: "Mass of 0.5 mol CO₂ (Mr = 44)?",
          options: ["22 g", "44 g", "88 g", "11 g"],
          answer: 0,
        },
      ],
      [
        {
          q: "Increasing temperature raises reaction rate mainly because…",
          options: [
            "Particles get bigger",
            "More collisions exceed activation energy",
            "Activation energy falls",
            "Concentration rises",
          ],
          answer: 1,
        },
        {
          q: "Universal indicator turns green — the solution is about pH…",
          options: ["1–2", "4–5", "7", "13"],
          answer: 2,
        },
        {
          q: "In CuO + H₂ → Cu + H₂O, which substance is OXIDISED?",
          options: ["CuO", "H₂", "Cu", "H₂O"],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "Moles in 9 g of water (Mr = 18)?",
          options: ["0.5 mol", "2 mol", "9 mol", "18 mol"],
          answer: 0,
        },
        {
          q: "8 g product from a theoretical 10 g. Percentage yield?",
          options: ["80%", "125%", "8%", "10%"],
          answer: 0,
        },
        {
          q: "In 2Mg + O₂ → 2MgO, 12 g Mg (Ar 24) produces what mass of MgO (Mr 40)?",
          options: ["10 g", "20 g", "24 g", "40 g"],
          answer: 1,
        },
      ],
      [
        {
          q: "Electrolysis of molten PbBr₂ — the cathode product is…",
          options: ["Br₂", "Pb", "PbBr₂", "O₂"],
          answer: 1,
        },
        {
          q: "For N₂ + 3H₂ ⇌ 2NH₃, increasing pressure shifts equilibrium toward…",
          options: [
            "Reactants",
            "NH₃ (fewer gas molecules)",
            "No change",
            "Both equally",
          ],
          answer: 1,
        },
        {
          q: "A reaction profile with products LOWER than reactants is…",
          options: ["Endothermic", "Exothermic", "Isothermic", "Catalytic"],
          answer: 1,
        },
      ],
      [
        {
          q: "The test for an alkene uses…",
          options: [
            "Limewater",
            "Bromine water (decolourises)",
            "Litmus paper only",
            "Iodine",
          ],
          answer: 1,
        },
        {
          q: "Polyethene is formed by…",
          options: [
            "Condensation polymerisation",
            "Addition polymerisation",
            "Fermentation",
            "Combustion",
          ],
          answer: 1,
        },
        {
          q: "A catalyst affects equilibrium by…",
          options: [
            "Shifting it forward",
            "Speeding BOTH directions equally",
            "Stopping the reverse reaction",
            "Raising yield",
          ],
          answer: 1,
        },
      ],
    ],
  },
  biology: {
    "9": [
      [
        {
          q: "A plant cell in concentrated salt solution loses water by…",
          options: [
            "Diffusion",
            "Osmosis",
            "Active transport",
            "Photosynthesis",
          ],
          answer: 1,
        },
        {
          q: "Oxygen enters a leaf mainly through…",
          options: ["Xylem", "Phloem", "Stomata", "Root hairs"],
          answer: 2,
        },
        {
          q: "The cell surface membrane is described as…",
          options: [
            "Fully permeable",
            "Impermeable",
            "Partially permeable",
            "Solid",
          ],
          answer: 2,
        },
      ],
      [
        {
          q: "Very high temperatures reduce enzyme activity because…",
          options: [
            "Enzymes freeze",
            "The active site denatures",
            "Substrate runs out",
            "pH rises",
          ],
          answer: 1,
        },
        {
          q: "Word equation for aerobic respiration:",
          options: [
            "glucose + oxygen → CO₂ + water + energy",
            "glucose → lactic acid + energy",
            "CO₂ + water → glucose + oxygen",
            "oxygen → glucose + water",
          ],
          answer: 0,
        },
        {
          q: "Which tissue transports WATER upward in plants?",
          options: ["Phloem", "Xylem", "Cambium", "Epidermis"],
          answer: 1,
        },
      ],
      [
        {
          q: "Two adaptations of alveoli for gas exchange:",
          options: [
            "Thick walls, small surface area",
            "Thin walls, huge surface area",
            "No capillaries, dry walls",
            "Cartilage rings",
          ],
          answer: 1,
        },
        {
          q: "In a photosynthesis experiment, the INDEPENDENT variable is…",
          options: [
            "Oxygen produced",
            "Light intensity",
            "Pondweed species",
            "Water temperature",
          ],
          answer: 1,
        },
        {
          q: "Repeats in an investigation are needed to…",
          options: [
            "Save time",
            "Average out random error",
            "Increase variables",
            "Change the hypothesis",
          ],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "In a cross Aa × Aa (A dominant), the phenotype ratio is…",
          options: ["1:1", "3:1", "1:2:1", "All dominant"],
          answer: 1,
        },
        {
          q: "Genotype refers to…",
          options: [
            "What you can see",
            "The alleles an organism carries",
            "The environment",
            "The phenotype",
          ],
          answer: 1,
        },
        {
          q: "An Aa individual with dominant A looks…",
          options: [
            "Different from AA",
            "The same as AA",
            "Recessive",
            "Mixed",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Antibiotic resistance spreads because…",
          options: [
            "Antibiotics create resistance",
            "Resistant bacteria survive and reproduce",
            "Bacteria learn",
            "Viruses mutate",
          ],
          answer: 1,
        },
        {
          q: "Negative feedback in temperature control works by…",
          options: [
            "Amplifying the change",
            "Effectors opposing the change",
            "Ignoring receptors",
            "Raising set point",
          ],
          answer: 1,
        },
        {
          q: "Which reduces biodiversity?",
          options: [
            "Reforestation",
            "Habitat destruction",
            "National parks",
            "Captive breeding",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Why don't antibiotics treat viral infections?",
          options: [
            "Viruses are too small",
            "Antibiotics target bacterial structures viruses lack",
            "Viruses are alive",
            "Viruses resist all drugs",
          ],
          answer: 1,
        },
        {
          q: "Training and test datasets must be separate to…",
          options: [
            "Save memory",
            "Estimate performance on unseen data",
            "Increase accuracy artificially",
            "Speed training",
          ],
          answer: 1,
        },
        {
          q: "A benefit of GM crops is…",
          options: [
            "Guaranteed higher yield",
            "Disease resistance / higher yield",
            "No risks ever",
            "Free seeds",
          ],
          answer: 1,
        },
      ],
    ],
  },
  computer_science: {
    "9": [
      [
        {
          q: "What does this print? total = 0; for n in [2, 4, 6]: total += n",
          options: ["6", "8", "12", "24"],
          answer: 2,
        },
        {
          q: "Binary search requires the list to be…",
          options: ["Random", "Sorted", "Unique only", "Short"],
          answer: 1,
        },
        {
          q: "Decomposition in algorithm design means…",
          options: [
            "Breaking a problem into smaller parts",
            "Deleting code",
            "Merging functions",
            "Compressing data",
          ],
          answer: 0,
        },
      ],
      [
        {
          q: "Validation of user input prevents…",
          options: [
            "Slow programs",
            "Crashes from bad input",
            "Bigger files",
            "Network errors",
          ],
          answer: 1,
        },
        {
          q: "Linear search on n items costs roughly…",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 2,
        },
        {
          q: "Binary search on n sorted items costs roughly…",
          options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
          answer: 1,
        },
      ],
      [
        {
          q: "A primary key must be…",
          options: [
            "Any value",
            "Unique and never null",
            "A foreign key",
            "Optional",
          ],
          answer: 1,
        },
        {
          q: "Which network model has a central server?",
          options: ["Peer-to-peer", "Client-server", "Mesh", "Ad-hoc"],
          answer: 1,
        },
        {
          q: "Packet switching means data…",
          options: [
            "Travels as one continuous stream",
            "Is split into packets routed independently",
            "Is encrypted always",
            "Uses only wires",
          ],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "A function counts word frequencies — which structure fits best?",
          options: ["List", "Dictionary", "Set only", "String"],
          answer: 1,
        },
        {
          q: "Edge cases matter because they…",
          options: [
            "Are easier to test",
            "Expose bugs typical inputs hide",
            "Are unimportant",
            "Only affect speed",
          ],
          answer: 1,
        },
        {
          q: "Modular programming means…",
          options: [
            "One giant function",
            "Splitting code into reusable functions/modules",
            "No testing",
            "Only OOP",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "To select Form 4 students scoring above 60:",
          options: [
            "SELECT * WHERE score > 60",
            "SELECT name FROM students WHERE grade='Form 4' AND score>60",
            "UPDATE students SET score=60",
            "DELETE WHERE grade='Form 4'",
          ],
          answer: 1,
        },
        {
          q: "Before analysing a CSV you should…",
          options: [
            "Delete all missing rows silently",
            "Document cleaning: handle missing values, standardise formats, flag duplicates",
            "Ignore headers",
            "Sort randomly",
          ],
          answer: 1,
        },
        {
          q: "A foreign key is used to…",
          options: [
            "Encrypt data",
            "Link a record to another table's primary key",
            "Sort rows",
            "Compress files",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Hashing differs from encryption because hashing is…",
          options: [
            "Reversible",
            "One-way (cannot recover input)",
            "Faster always",
            "Only for passwords",
          ],
          answer: 1,
        },
        {
          q: "Overfitting means a model…",
          options: [
            "Learns patterns too slowly",
            "Memorises training noise, fails on new data",
            "Uses too little data",
            "Is always biased",
          ],
          answer: 1,
        },
        {
          q: "A valid test case for a registration form is…",
          options: [
            "Only perfect input",
            "Missing required field → error message",
            "Server offline",
            "Empty database",
          ],
          answer: 1,
        },
      ],
    ],
  },
  robotics: {
    "9": [
      [
        {
          q: "9 V across 330 Ω. Current?",
          options: ["27.3 mA", "2.73 A", "0.027 A is wrong", "36.7 mA"],
          answer: 0,
        },
        {
          q: "The 'processing' subsystem of a robot is typically…",
          options: [
            "The battery",
            "The microcontroller running code",
            "The wheels",
            "The chassis",
          ],
          answer: 1,
        },
        {
          q: "Inputs to a robot include…",
          options: ["Motors", "Sensors and switches", "LEDs", "Batteries"],
          answer: 1,
        },
      ],
      [
        {
          q: "A sensor reads 420 on a 0–1023 scale. Fraction of full scale?",
          options: ["0.41", "0.21", "4.1", "102"],
          answer: 0,
        },
        {
          q: "For 'reverse when bumper pressed', the best structure is…",
          options: [
            "One long if with no recheck",
            "A state machine or timed reverse then re-check",
            "Ignore the switch",
            "Restart the program",
          ],
          answer: 1,
        },
        {
          q: "Analogue sensor readings should be compared using…",
          options: [
            "Exact equality",
            "Thresholds and averaging",
            "Random guesses",
            "Never used",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Why can't a microcontroller pin drive a motor directly?",
          options: [
            "Pins are too slow",
            "Pin current limits are too low — use a motor driver",
            "Motors have no pins",
            "Voltage is too high",
          ],
          answer: 1,
        },
        {
          q: "PWM controls motor speed by…",
          options: [
            "Changing voltage supply",
            "Varying the duty cycle of full-voltage pulses",
            "Slowing the clock",
            "Adding resistance",
          ],
          answer: 1,
        },
        {
          q: "Gear reduction trades…",
          options: [
            "Torque for speed",
            "Speed for torque",
            "Energy for nothing",
            "Voltage for current",
          ],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "Target 500, reading 460, error = target − reading →",
          options: ["40", "−40", "960", "0"],
          answer: 0,
        },
        {
          q: "Wheel circumference 20 cm, 40 rotations → distance?",
          options: ["800 cm", "80 cm", "8 cm", "2,000 cm"],
          answer: 0,
        },
        {
          q: "Proportional control adjusts output in proportion to…",
          options: ["Time", "Sensor error", "Battery level", "Random noise"],
          answer: 1,
        },
      ],
      [
        {
          q: "Two reasons timed motor commands give inconsistent distance:",
          options: [
            "Encoders always perfect",
            "Battery drop and wheel slip/friction",
            "Motors are identical always",
            "Gravity is off",
          ],
          answer: 1,
        },
        {
          q: "When fusing conflicting sensors, a good strategy is…",
          options: [
            "Always trust the first sensor",
            "Document priorities/weights and handle disagreement",
            "Ignore all sensors",
            "Average blindly",
          ],
          answer: 1,
        },
        {
          q: "A maze-solving robot should be evaluated by…",
          options: [
            "One lucky run",
            "Completion rate, time, collisions over repeat trials",
            "Only speed",
            "Colour",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "A finite-state machine is useful for robot behaviour because…",
          options: [
            "It uses less code always",
            "It defines clear states and transitions (e.g. forward→avoid→turn)",
            "It removes sensors",
            "It is required by law",
          ],
          answer: 1,
        },
        {
          q: "Why is human oversight still needed for autonomous robots?",
          options: [
            "Robots are illegal",
            "Sensors can fail; humans can intervene and take responsibility",
            "Humans like buttons",
            "Robots need charging",
          ],
          answer: 1,
        },
        {
          q: "A safe state for a robot when sensors fail is…",
          options: [
            "Full speed",
            "Stop and hold / alert a human",
            "Random movement",
            "Sleep forever",
          ],
          answer: 1,
        },
      ],
    ],
  },
  engineering: {
    "9": [
      [
        {
          q: "A 40 N force acts 0.25 m from a pivot at right angles. Moment?",
          options: ["10 N·m", "100 N·m", "1 N·m", "16 N·m"],
          answer: 0,
        },
        {
          q: "200 N over 50 mm². Stress?",
          options: ["4 N/mm²", "0.25 N/mm²", "250 N/mm²", "10 N/mm²"],
          answer: 0,
        },
        {
          q: "Moment depends on distance measured…",
          options: [
            "Along the force",
            "Perpendicular to the force",
            "From the centre of mass only",
            "In any direction",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Compared with aluminium, mild steel is generally…",
          options: [
            "Lighter and less stiff",
            "Denser and stiffer",
            "Always cheaper",
            "Corrosion-proof",
          ],
          answer: 1,
        },
        {
          q: "Tolerances matter because…",
          options: [
            "They make parts identical always",
            "They allow manufacturing variation while ensuring fit",
            "They are decorative",
            "They reduce cost to zero",
          ],
          answer: 1,
        },
        {
          q: "A good bicycle frame material balances…",
          options: [
            "Only stiffness",
            "Stiffness, weight, cost and safety",
            "Only price",
            "Only colour",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "For a one-off custom plastic enclosure, 3D printing suits because…",
          options: [
            "It is always cheapest at scale",
            "Low setup cost and customised geometry",
            "It needs no design",
            "It is strongest always",
          ],
          answer: 1,
        },
        {
          q: "Failure analysis of a collapsed prototype should start by…",
          options: [
            "Blaming the user",
            "Examining the failure mode and location",
            "Throwing it away",
            "Buying a stronger motor",
          ],
          answer: 1,
        },
        {
          q: "Retesting after a design change should use…",
          options: [
            "Different conditions each time",
            "The same test conditions for comparison",
            "No tests",
            "Only visual checks",
          ],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "KSh 1,500 + KSh 300/year for 4 years. Total cost?",
          options: ["KSh 1,800", "KSh 2,700", "KSh 3,000", "KSh 6,000"],
          answer: 1,
        },
        {
          q: "Why compare lifecycle cost, not just purchase price?",
          options: [
            "It looks professional",
            "Maintenance, energy and disposal dominate long-term cost",
            "Price is unimportant",
            "Buyers don't care",
          ],
          answer: 1,
        },
        {
          q: "In a weighted decision matrix, weights should reflect…",
          options: [
            "Personal taste only",
            "Stakeholder priorities",
            "Alphabetical order",
            "Random values",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Simulation results should be validated because…",
          options: [
            "Models are always wrong",
            "Models simplify reality and may omit real-world effects",
            "Validation is optional decoration",
            "Simulations are slow",
          ],
          answer: 1,
        },
        {
          q: "An interface in a mechatronic system is…",
          options: [
            "Only the outer case",
            "The connection between subsystems (signals, power, data)",
            "The paint",
            "The price tag",
          ],
          answer: 1,
        },
        {
          q: "A smart irrigation system's biggest integration risk might be…",
          options: [
            "Too many colours",
            "Communication failure leaving valves in an unsafe state",
            "Users reading manuals",
            "Sunlight",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Which improves repairability?",
          options: [
            "Permanent glue everywhere",
            "Standard fasteners and modular subassemblies",
            "Custom one-off parts",
            "Sealed units",
          ],
          answer: 1,
        },
        {
          q: "'Eco-friendly' becomes measurable when you specify…",
          options: [
            "A green logo",
            "Mass of material, energy per use, lifespan, recyclability",
            "Vibes",
            "Marketing budget",
          ],
          answer: 1,
        },
        {
          q: "Acceptance criteria for a solar charger should include…",
          options: [
            "It looks nice",
            "Output voltage/current, charge time, weatherproofing, cost",
            "Brand name",
            "Colour options",
          ],
          answer: 1,
        },
      ],
    ],
  },
  earth_environment: {
    "9": [
      [
        {
          q: "In risk assessment, VULNERABILITY refers to…",
          options: [
            "The hazard event itself",
            "Susceptibility of people/assets to harm",
            "The number of volcanoes",
            "Weather only",
          ],
          answer: 1,
        },
        {
          q: "Plate boundaries are linked to volcanoes because…",
          options: [
            "Plates create mountains only",
            "Subduction/rifting melts rock and builds pressure",
            "Volcanoes move plates",
            "Oceans boil",
          ],
          answer: 1,
        },
        {
          q: "EXPOSURE in disaster risk means…",
          options: [
            "How dangerous the hazard is",
            "People and assets in the hazard's path",
            "The cost of insurance",
            "Rainfall",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Two factors influencing regional climate:",
          options: [
            "Only altitude",
            "Latitude and distance from the coast",
            "Population density",
            "Soil colour",
          ],
          answer: 1,
        },
        {
          q: "Climate differs from weather because climate is…",
          options: [
            "Today's rain",
            "The long-term average pattern (~30 years)",
            "Wind speed now",
            "A forecast",
          ],
          answer: 1,
        },
        {
          q: "Enhanced greenhouse effect is caused by…",
          options: [
            "More oxygen",
            "Rising greenhouse-gas concentrations trapping more heat",
            "Thicker clouds only",
            "Solar output rising",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "Urbanisation increases surface runoff by…",
          options: [
            "Adding more vegetation",
            "Impermeable surfaces and vegetation loss",
            "Deepening rivers",
            "Planting trees",
          ],
          answer: 1,
        },
        {
          q: "Two indicators of freshwater ecosystem health:",
          options: [
            "Smell and colour only",
            "Dissolved oxygen and macroinvertebrate diversity",
            "Bank width only",
            "Number of boats",
          ],
          answer: 1,
        },
        {
          q: "Infiltration is reduced by…",
          options: [
            "Vegetation",
            "Compacted/impermeable surfaces",
            "Rainfall",
            "Root systems",
          ],
          answer: 1,
        },
      ],
    ],
    "10": [
      [
        {
          q: "Electricity use falls 50,000 → 42,500 kWh. Percentage reduction?",
          options: ["15%", "17.6%", "7.5%", "85%"],
          answer: 0,
        },
        {
          q: "Percentage reduction divides the saving by…",
          options: [
            "The new value",
            "The ORIGINAL value",
            "The average",
            "Any value",
          ],
          answer: 1,
        },
        {
          q: "Solar PV's main limitation is…",
          options: [
            "Too much power",
            "Intermittency — needs storage or grid support",
            "Zero emissions",
            "Low cost",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "The waste hierarchy prioritises…",
          options: [
            "Landfill first",
            "Reduction and reuse before disposal",
            "Burning",
            "Export",
          ],
          answer: 1,
        },
        {
          q: "Hydropower vs wind on intermittency:",
          options: [
            "Both perfectly constant",
            "Hydro more dispatchable; wind depends on weather",
            "Wind never varies",
            "Hydro always intermittent",
          ],
          answer: 1,
        },
        {
          q: "'Renewable' does NOT mean…",
          options: [
            "Low operational emissions",
            "Unlimited and impact-free",
            "Weather dependent",
            "Widely available",
          ],
          answer: 1,
        },
      ],
      [
        {
          q: "To compare upstream vs downstream water quality you need…",
          options: [
            "One sample each",
            "Replicates, matched conditions and repeated sampling",
            "Only photos",
            "A bigger boat",
          ],
          answer: 1,
        },
        {
          q: "An environmental impact assessment identifies…",
          options: [
            "Only economic costs",
            "Environmental, social and economic effects + stakeholders",
            "Just profits",
            "Nothing",
          ],
          answer: 1,
        },
        {
          q: "Citizen-science ethics include…",
          options: [
            "Publishing without consent",
            "Permission, privacy, transparency and sharing results",
            "No rules apply",
            "Hiding methods",
          ],
          answer: 1,
        },
      ],
    ],
  },
};

export const getStemQuizV4 = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
  lessonIndex: number,
): StemQuizQuestion[] | undefined =>
  STEM_QUIZ_V4[courseSlug as StemCourseSlug]?.[gradeId]?.[lessonIndex];
