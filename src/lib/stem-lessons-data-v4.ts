import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";
import type { StemGradeLessons, StemLessonMap } from "./stem-lessons-data.ts";

/** Authored Grades 9-10 topic guides transcribed from Akademik STEM Volume 4. */
export const STEM_LESSONS_V4: Record<StemCourseSlug, StemLessonMap> = {
  mathematics: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Algebraic expressions and equations",
          concept:
            "Manipulate algebraic expressions involving indices, surds, expansion, factorisation and algebraic fractions; Solve linear equations, inequalities and simultaneous linear equations; form equations from contextual information.",
          vocabulary: [],
          activity:
            "Require learners to show a complete method and check solutions by substitution or estimation.",
          practice:
            "1. Simplify 3x² + 2x − 5x² + 7x and state the index rule used. 2. Solve 3(2x − 1) = 4x + 9 and check by substitution.",
          answers:
            "1. −2x² + 9x; add like terms — indices are added when multiplying powers of the same base. 2. 6x − 3 = 4x + 9 → 2x = 12 → x = 6; check: 3(11) = 33 = 4(6)+9.",
          misconception:
            "Learners often combine x² and x terms as if they were like terms — only terms with identical variables AND powers can be added.",
        },
        {
          num: 2,
          title: "Quadratics, functions and sequences",
          concept:
            "Factorise quadratic expressions and solve quadratic equations by factorisation and the quadratic formula; Interpret linear and quadratic functions using tables, graphs, intercepts, turning points and domain restrictions; Use sequences and nth-term rules; distinguish arithmetic and geometric growth in simple contexts.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Factorise x² − 5x − 24 and solve x² − 5x − 24 = 0. 2. Find the equation of the line through (2, 5) and (6, 13). 3. A sequence starts 5, 11, 17, 23 … write its nth-term rule.",
          answers:
            "1. (x − 8)(x + 3) = 0 → x = 8 or x = −3. 2. Gradient = (13−5)/(6−2) = 2; y = 2x + 1. 3. Common difference 6, first term 5 → nth term = 6n − 1.",
          misconception:
            "When factorising quadratics learners guess factor pairs whose product matches but sum does not — the pair must multiply to −24 AND add to −5.",
        },
        {
          num: 3,
          title: "Geometry, measurement and data",
          concept:
            "Apply angle properties, congruence, similarity, Pythagoras and introductory trigonometric ratios; Calculate areas, surface areas and volumes of composite 2D and 3D shapes; Analyse grouped and ungrouped data using averages, spread, frequency diagrams and comparative statements.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A right triangle has opposite side 7 cm and hypotenuse 12 cm. Find the angle to 1 decimal place. 2. A cylinder has radius 3 cm and height 10 cm. Find its volume in terms of π. 3. Data: 4, 7, 7, 8, 9, 11 — find mean, median, mode and range.",
          answers:
            "1. sin θ = 7/12 → θ = 35.7°. 2. V = πr²h = π(9)(10) = 90π cm³. 3. Mean = 7.67; median 7.5; mode 7; range 7.",
          misconception:
            "Learners frequently confuse sin, cos and tan pairings — anchor each ratio to 'opposite/hypotenuse' before substituting.",
        },
      ],
      project:
        "Project: Model a real-world situation such as transport costs, savings, population change or a school layout. Define variables, choose appropriate functions, show calculations and graphs, then discuss assumptions and limitations.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Quadratics and function notation",
          concept:
            "Use completing the square and the discriminant to analyse quadratic functions and roots; Rearrange formulae, solve simultaneous equations including linear-quadratic pairs, and interpret inequalities; Use function notation, composite functions and inverse functions in suitable one-to-one contexts.",
          vocabulary: [],
          activity:
            "Encourage interpretation of model limitations, exact values where appropriate and reasoned choice of statistical methods.",
          practice:
            "1. Write x² + 6x + 11 in completed-square form and state its minimum value. 2. Find the inverse of f(x) = 3x − 5. 3. Solve x² − 5 = 3x by factorisation.",
          answers:
            "1. x² + 6x + 11 = (x + 3)² + 2; minimum value 2 at x = −3. 2. y = 3x − 5 → swap and rearrange: f⁻¹(x) = (x + 5)/3. 3. x² − 3x − 5 = 0 does not factorise over integers — use the quadratic formula: x = (3 ± √29)/2.",
          misconception:
            "Completing the square is often done with the wrong sign inside the bracket — (x + 3)² expands to x² + 6x + 9, so check by expanding back.",
        },
        {
          num: 2,
          title: "Trigonometry and circle geometry",
          concept:
            "Apply sine rule, cosine rule and area formula ½ab sin C to non-right-angled triangles; Use exact trigonometric values for standard angles and solve multi-step bearings and elevation problems; Apply circle theorems and coordinate geometry to justify geometric results.",
          vocabulary: [],
          activity: "",
          practice:
            "1. In triangle ABC, a = 8, b = 11 and included angle C = 60°. Find c. 2. Find the exact value of sin 30° and use it to find the height of a 10 m ladder leaning at 30° to a wall.",
          answers:
            "1. c² = 8² + 11² − 2(8)(11)cos 60° = 64 + 121 − 88 = 97 → c = √97 ≈ 9.85. 2. sin 30° = ½; height = 10 × ½ = 5 m.",
          misconception:
            "Learners apply the cosine rule forgetting that the included angle C sits between sides a and b — label the triangle before substituting.",
        },
        {
          num: 3,
          title: "Growth models, statistics and probability",
          concept:
            "Use exponential growth and decay models, percentage multipliers and compound change; Interpret cumulative frequency, box plots, scatter graphs and correlation; evaluate sampling and bias; Use conditional probability and tree diagrams for independent and dependent events.",
          vocabulary: [],
          activity: "",
          practice:
            "1. An investment of KSh 20,000 grows by 5% annually. Find its value after 3 years. 2. A bag contains 3 red and 2 blue counters. Two are drawn without replacement. Find P(two red). 3. Explain one reason a scatter graph might show correlation without proving causation.",
          answers:
            "1. 20,000(1.05)³ = KSh 23,152.50. 2. (3/5)(2/4) = 3/10. 3. A third variable may drive both, or the sample may be biased — correlation alone does not establish cause.",
          misconception:
            "For compound growth learners add 5% three times (15%) instead of multiplying by 1.05 each year — growth compounds on the new total.",
        },
      ],
      project:
        "Project: Model a real-world situation such as transport costs, savings, population change or a school layout. Define variables, choose appropriate functions, show calculations and graphs, then discuss assumptions and limitations.",
    },
  },
  physics: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Measurement and describing motion",
          concept:
            "Use SI units, prefixes, scalar/vector distinctions, significant figures and uncertainty in measurement; Interpret displacement-time and velocity-time graphs; calculate speed, velocity and acceleration.",
          vocabulary: [],
          activity:
            "Teach equation selection as a reasoning step. Learners should state assumptions and include units in every numerical answer.",
          practice:
            "1. A learner travels 120 m in 30 s. Calculate average speed in m/s. 2. A car accelerates from 5 m/s to 25 m/s in 4 s. Find its acceleration.",
          answers:
            "1. Speed = distance/time = 120/30 = 4 m/s. 2. a = (25 − 5)/4 = 5 m/s².",
          misconception:
            "Distance and displacement are routinely confused — distance is how far travelled, displacement is the straight-line change in position.",
        },
        {
          num: 2,
          title: "Forces, momentum and energy",
          concept:
            "Apply resultant force F = ma and distinguish mass, weight, inertia and momentum conceptually; Explain momentum conservation in simple collisions and impulse as change in momentum; Calculate work done, gravitational potential energy, kinetic energy and power; evaluate efficiency.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A 1,200 kg vehicle accelerates at 2.5 m/s². Find the resultant force. 2. A 2 kg object is lifted 4 m. Calculate gain in GPE (g = 9.8 m/s²). 3. A 600 W appliance transfers 180,000 J. Find the operating time.",
          answers:
            "1. F = ma = 1,200 × 2.5 = 3,000 N. 2. GPE = mgh = 2 × 9.8 × 4 = 78.4 J. 3. t = E/P = 180,000/600 = 300 s.",
          misconception:
            "Learners treat 'heavy' objects as always having more momentum — momentum depends on mass AND velocity, so a light fast object can have more.",
        },
        {
          num: 3,
          title: "Thermal physics, density and pressure",
          concept:
            "Explain energy transfer by conduction, convection and radiation using particle and field models; Use density = mass/volume and pressure = force/area; explain pressure in liquids qualitatively; Describe specific heat capacity and latent heat qualitatively and interpret heating/cooling curves.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A block has mass 540 g and volume 200 cm³. Find its density. 2. Explain why a metal spoon feels colder than a wooden spoon in the same room. 3. Describe what a heating curve shows at the melting point of a pure substance.",
          answers:
            "1. ρ = m/V = 540/200 = 2.7 g/cm³. 2. Metal conducts thermal energy away from your hand faster; both objects are at room temperature. 3. Temperature stays constant while energy goes into breaking bonds — the flat section is the latent heat of fusion.",
          misconception:
            "Learners think 'cold' flows from the spoon into the hand — it is actually heat flowing the other way, faster through metal.",
        },
      ],
      project:
        "Project: Investigate an energy, motion, wave or circuit system. State a hypothesis, identify variables, collect repeat measurements, analyse uncertainty and communicate a conclusion supported by evidence.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Waves and wave phenomena",
          concept:
            "Describe transverse and longitudinal waves and use v = fλ, period and frequency relationships; Explain reflection, refraction, diffraction and superposition with diagrams and practical observations.",
          vocabulary: [],
          activity:
            "Use simulations and low-voltage circuit kits. Treat radiation with careful risk communication and avoid unsafe demonstrations.",
          practice:
            "1. A wave has frequency 50 Hz and wavelength 0.8 m. Find its speed. 2. Explain why diffraction is more noticeable when the gap is comparable to the wavelength.",
          answers:
            "1. v = fλ = 50 × 0.8 = 40 m/s. 2. When the gap width is similar to λ, wavelets from each point spread out and overlap significantly; if the gap is much larger than λ, the wave travels almost straight through.",
          misconception:
            "Learners confuse frequency and wavelength — frequency is how often waves arrive (Hz), wavelength is the distance between crests (m).",
        },
        {
          num: 2,
          title: "Electricity and electromagnetism",
          concept:
            "Apply current, potential difference, resistance and electrical power relationships in series and parallel circuits; Analyse I-V characteristics for ohmic and non-ohmic components and explain resistance changes; Explain magnetic fields, electromagnets, motor effect and electromagnetic induction at an introductory quantitative level; Describe transformers and power transmission; relate turns ratio and voltage for an ideal transformer.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A 12 V supply is connected across a 4 Ω resistor. Find the current and power dissipated. 2. An ideal transformer has 500 primary turns and 100 secondary turns; primary voltage is 230 V. Find the secondary voltage.",
          answers:
            "1. I = V/R = 12/4 = 3 A; P = VI = 12 × 3 = 36 W. 2. Vs/Vp = Ns/Np → Vs = 230 × 100/500 = 46 V.",
          misconception:
            "In transformers learners invert the turns ratio — the voltage is proportional to turns, so fewer secondary turns means LOWER voltage, not higher.",
        },
        {
          num: 3,
          title: "Nuclear physics",
          concept:
            "Explain atomic structure, isotopes, radioactive decay, half-life and background radiation; Compare fission and fusion and evaluate benefits, risks and waste-management considerations.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A radioactive sample has a half-life of 6 hours. What fraction remains after 18 hours? 2. Compare nuclear fission and fusion in terms of the particles involved and one advantage and one risk of each.",
          answers:
            "1. 18 h = 3 half-lives → (1/2)³ = 1/8 remains. 2. Fission splits heavy nuclei (used in reactors; produces long-lived waste). Fusion joins light nuclei (powers the Sun; difficult to sustain on Earth, no long-lived waste but requires extreme conditions).",
          misconception:
            "Half-life is often misunderstood as 'the time for all radiation to stop' — it is the time for HALF the nuclei to decay, so a sample never fully disappears.",
        },
      ],
      project:
        "Project: Investigate an energy, motion, wave or circuit system. State a hypothesis, identify variables, collect repeat measurements, analyse uncertainty and communicate a conclusion supported by evidence.",
    },
  },
  chemistry: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Atomic structure and the periodic table",
          concept:
            "Describe atomic structure, isotopes, ions and electron arrangements for common elements; Use periodic trends at an introductory level to explain patterns in group properties and reactivity.",
          vocabulary: [],
          activity:
            "Make atom conservation visible through particle diagrams before formal balancing. Emphasise significant figures and units.",
          practice:
            "1. State the electron arrangement of chlorine (atomic number 17). 2. Define an isotope and give one example. 3. Explain why elements in the same group have similar chemical properties.",
          answers:
            "1. 2, 8, 7. 2. Isotopes are atoms of the same element with the same proton number but different neutron numbers — e.g. ¹²C and ¹⁴C. 3. Same number of outer-shell electrons means similar bonding behaviour.",
          misconception:
            "Learners confuse atomic number with mass number — atomic number counts protons and defines the element; mass number adds neutrons.",
        },
        {
          num: 2,
          title: "Bonding, formulae and quantitative chemistry",
          concept:
            "Explain ionic, covalent and metallic bonding and relate structure to melting point, conductivity and solubility; Write chemical formulae and balance symbol equations using conservation of atoms; Calculate relative formula mass, percentage composition and simple reacting masses from balanced equations.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Calculate Mr of Ca(OH)₂ using Ca = 40, O = 16, H = 1. 2. Balance: Al + O₂ → Al₂O₃. 3. Calculate the mass of 0.5 mol of CO₂ (Mr = 44). 4. Explain why ionic compounds conduct electricity when molten but not when solid.",
          answers:
            "1. 40 + 2(16 + 1) = 74. 2. 4Al + 3O₂ → 2Al₂O₃. 3. m = n × Mr = 0.5 × 44 = 22 g. 4. Ions are fixed in a solid lattice but mobile in the molten state, so charge can flow only when molten or dissolved.",
          misconception:
            "When balancing equations learners change subscripts inside formulae — you may only change the coefficients in front.",
        },
        {
          num: 3,
          title: "Acids, redox and reaction rates",
          concept:
            "Explain acids, alkalis, neutralisation and salt preparation; use pH and indicator evidence; Describe oxidation and reduction in terms of oxygen transfer and electron transfer in simple examples; Investigate rates of reaction and explain collision frequency, energy and activation energy.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain why increasing temperature increases the rate of a reaction, using collision theory. 2. A solution turns universal indicator green. Is it acidic, neutral or alkaline? What happens on adding dilute acid? 3. In the reaction CuO + H₂ → Cu + H₂O, identify what is oxidised and what is reduced.",
          answers:
            "1. Particles gain kinetic energy, collide more often, and a larger fraction collide with energy at or above the activation energy. 2. Green ≈ neutral (pH ~7); adding acid lowers the pH and the colour shifts toward yellow/orange. 3. CuO is reduced (loses oxygen); H₂ is oxidised (gains oxygen).",
          misconception:
            "Learners think catalysts are 'used up' in reactions — a catalyst is regenerated unchanged; it only lowers activation energy.",
        },
      ],
      project:
        "Project: Compare the efficiency or environmental impact of a chemical process. Use balanced equations and quantitative evidence where appropriate; include a safe method and waste plan.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "The mole concept and reaction calculations",
          concept:
            "Use the mole concept in balanced-equation calculations, including limiting reactants and percentage yield at an appropriate level.",
          vocabulary: [],
          activity:
            "Use teacher-approved microscale practicals, clear chemical-waste procedures and balanced equations with state symbols where required.",
          practice:
            "1. How many moles are present in 9 g of water? (Mr = 18). 2. A reaction produces 8 g of product from a theoretical 10 g. Find the percentage yield. 3. In 2Mg + O₂ → 2MgO, what mass of MgO forms from 12 g of Mg? (Ar: Mg = 24, O = 16)",
          answers:
            "1. n = m/Mr = 9/18 = 0.5 mol. 2. (8/10) × 100 = 80%. 3. 12 g Mg = 0.5 mol; ratio 2Mg : 2MgO is 1:1, so 0.5 mol MgO × 40 g/mol = 20 g.",
          misconception:
            "Percentage yield is often calculated backwards — yield compares ACTUAL product to THEORETICAL maximum; real yields are always ≤ 100%.",
        },
        {
          num: 2,
          title: "Electrolysis, equilibrium and energy changes",
          concept:
            "Explain electrolysis of molten and aqueous ionic compounds using ion movement and electrode reactions; Describe reversible reactions and dynamic equilibrium; predict qualitative effects of concentration, pressure and temperature changes; Explain energy changes in exothermic and endothermic reactions using reaction profiles and bond-energy ideas.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain the products at the electrodes during electrolysis of molten lead(II) bromide. 2. For N₂ + 3H₂ ⇌ 2NH₃, predict the qualitative effect of increasing pressure on the equilibrium position. 3. A reaction profile shows products lower in energy than reactants — is it exothermic or endothermic?",
          answers:
            "1. Pb²⁺ gains electrons at the cathode → Pb; 2Br⁻ loses electrons at the anode → Br₂. 2. Increasing pressure shifts equilibrium toward the side with fewer gas molecules — here 4 mol gas → 2 mol gas, so toward NH₃. 3. Exothermic — energy is released to surroundings.",
          misconception:
            "Learners think equilibrium means 'reaction stops' — it is dynamic: forward and reverse reactions continue at equal rates.",
        },
        {
          num: 3,
          title: "Organic chemistry, polymers and analysis",
          concept:
            "Describe homologous series, functional groups, naming and characteristic reactions of basic alkanes, alkenes and alcohols; Explain polymerisation and compare addition and condensation polymers at an introductory level; Use chromatography and simple chemical tests to identify substances and assess purity; Evaluate chemical processes using atom economy, yield, energy use, waste and environmental impact.",
          vocabulary: [],
          activity: "",
          practice:
            "1. State the test for an alkene and the positive observation. 2. Distinguish addition polymers from condensation polymers with one example each. 3. Explain why a catalyst changes the rate of reaction but not the equilibrium position.",
          answers:
            "1. Add bromine water — the orange/brown colour decolourises to colourless. 2. Addition polymers (e.g. polyethene) join monomers without losing atoms; condensation polymers (e.g. nylon) join with loss of small molecules like water. 3. A catalyst lowers activation energy for BOTH forward and reverse reactions equally, so equilibrium is reached faster but not shifted.",
          misconception:
            "Learners believe catalysts 'push' equilibrium forward — they speed both directions equally and never change the position.",
        },
      ],
      project:
        "Project: Compare the efficiency or environmental impact of a chemical process. Use balanced equations and quantitative evidence where appropriate; include a safe method and waste plan.",
    },
  },
  biology: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Cell structure and transport",
          concept:
            "Describe cell ultrastructure and compare specialised animal, plant and microbial cells; Explain diffusion, osmosis and active transport, including factors affecting rate.",
          vocabulary: [],
          activity:
            "Require learners to distinguish correlation from causation and to explain biological processes at both system and cellular scales.",
          practice:
            "1. Explain why a plant cell placed in a concentrated salt solution loses water. 2. Name the process by which oxygen enters a leaf from the air and the structure that controls it.",
          answers:
            "1. Water moves out by osmosis across the partially permeable membrane, down the water-potential gradient. 2. Diffusion through stomata.",
          misconception:
            "Osmosis is often described as 'water moving to where there is more water' — it actually moves from high to LOW water potential, i.e. toward the more concentrated solute.",
        },
        {
          num: 2,
          title: "Enzymes, photosynthesis and respiration",
          concept:
            "Describe enzymes as biological catalysts and investigate temperature, pH and substrate effects; Explain photosynthesis and aerobic respiration using word and balanced symbol equations at an appropriate level; Describe transport in plants, including xylem, phloem, transpiration and translocation.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Describe how increasing temperature initially affects enzyme activity and why very high temperatures reduce it. 2. Write the word equation for aerobic respiration. 3. Explain the roles of xylem and phloem in plants.",
          answers:
            "1. Rate rises as particles gain kinetic energy and collide more often; very high heat changes the enzyme's active-site shape (denaturation), so rate falls. 2. glucose + oxygen → carbon dioxide + water + energy. 3. Xylem transports water and dissolved minerals upward; phloem transports dissolved food (sucrose/amino acids) to where it is needed.",
          misconception:
            "Learners think enzymes are 'used up' like reactants — they are biological catalysts, unchanged after each reaction.",
        },
        {
          num: 3,
          title: "Human systems and biological investigation",
          concept:
            "Explain human digestion, gas exchange, circulation and excretion as coordinated organ systems; Plan biological investigations with independent, dependent and control variables, repeats and suitable sampling.",
          vocabulary: [],
          activity: "",
          practice:
            "1. State two adaptations of alveoli for gas exchange. 2. A student tests whether light affects photosynthesis using pondweed. Identify the independent, dependent and control variables and why repeats are needed.",
          answers:
            "1. Large surface area, thin moist walls, rich capillary supply. 2. Independent: light intensity/distance from lamp. Dependent: volume of oxygen bubbles. Control: temperature, water, pondweed type. Repeats average out random error and make the result reliable.",
          misconception:
            "Learners often change several variables at once and then cannot tell which caused the result — fair tests change ONE variable only.",
        },
      ],
      project:
        "Project: Investigate a biological question using a model organism, approved dataset or field observation. Present methods, results, biological explanation, limitations and ethical considerations.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Inheritance and genetic diagrams",
          concept:
            "Explain DNA, genes, chromosomes, alleles, genotype, phenotype and meiosis in inheritance; Use genetic diagrams and probability to predict monohybrid inheritance and interpret pedigree-style information.",
          vocabulary: [],
          activity:
            "Discuss biotechnology and health topics with scientific accuracy, respect, and attention to evidence and ethics.",
          practice:
            "1. In a cross Aa × Aa, give the genotype and phenotype ratios if A is dominant for purple flowers and a for white. 2. Distinguish genotype from phenotype.",
          answers:
            "1. Genotype 1 AA : 2 Aa : 1 aa; phenotype 3 purple : 1 white under complete dominance. 2. Genotype is the genetic makeup (alleles); phenotype is the observable characteristic produced.",
          misconception:
            "Learners confuse heterozygous with 'mixed phenotype' — Aa individuals look identical to AA when A is dominant.",
        },
        {
          num: 2,
          title: "Evolution, ecology and homeostasis",
          concept:
            "Explain mutation, variation, natural selection, adaptation and speciation using evidence; Describe ecosystem energy transfer, nutrient cycles, population interactions and human impacts on biodiversity; Explain homeostasis and negative feedback using temperature and blood-glucose examples.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain how antibiotic resistance in bacteria is an example of natural selection. 2. Describe negative feedback in temperature regulation. 3. Give two ways human activity reduces biodiversity.",
          answers:
            "1. Random mutation creates variation; antibiotic use kills susceptible bacteria while resistant survivors reproduce — the population's allele frequency shifts over generations. 2. Receptors detect temperature deviation; the coordination centre signals effectors (sweating, shivering, blood-flow changes) to oppose the change until the set point is restored. 3. Habitat destruction/fragmentation and pollution (e.g. eutrophication, pesticides).",
          misconception:
            "Learners think antibiotics 'create' resistance — they only SELECT for bacteria that already carry resistance genes.",
        },
        {
          num: 3,
          title: "Immunity, biotechnology and data evaluation",
          concept:
            "Describe immune responses, vaccination, antibiotics and antimicrobial resistance using evidence-based explanations; Evaluate applications and limitations of genetic technologies, selective breeding and biotechnology; Interpret experimental data, uncertainty, sample size, validity, reliability and ethical considerations.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain why antibiotics do not treat viral infections. 2. Give one benefit and one concern associated with genetic modification of crops. 3. Why must training and test datasets be kept separate when evaluating a model?",
          answers:
            "1. Antibiotics target bacterial structures/processes; viruses reproduce inside host cells and lack those bacterial targets. 2. Benefit: higher yield/disease resistance; concern: gene flow to wild relatives or reduced genetic diversity. 3. To estimate performance on unseen data — testing on training data gives an overly optimistic evaluation.",
          misconception:
            "Vaccination is often confused with antibiotic treatment — vaccines PREVENT infection by priming the immune system; antibiotics TREAT existing bacterial infections.",
        },
      ],
      project:
        "Project: Investigate a biological question using a model organism, approved dataset or field observation. Present methods, results, biological explanation, limitations and ethical considerations.",
    },
  },
  computer_science: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Algorithms and structured programming",
          concept:
            "Design algorithms using decomposition, abstraction, pseudocode, flowcharts and trace tables; Write structured Python programs using variables, selection, iteration, functions, lists and dictionaries.",
          vocabulary: [],
          activity:
            "Ask learners to explain design decisions, not merely submit code. Use small, inspectable programs and meaningful test cases.",
          practice:
            "1. Write a Python function that returns the largest value in a non-empty list. 2. Trace this program and state the output: total = 0; for n in [2, 4, 6]: total += n; print(total).",
          answers:
            "1. def largest(values):\n    if not values:\n        raise ValueError('empty list')\n    return max(values) — or an explicit loop comparing each item. 2. The loop adds 2 + 4 + 6 = 12; output: 12.",
          misconception:
            "Beginners often write 'if n > max' but forget to INITIALISE max with the first element — an unset max causes subtle bugs.",
        },
        {
          num: 2,
          title: "Validation, debugging and algorithm cost",
          concept:
            "Use validation, defensive programming, test plans and systematic debugging; Explain linear search and common sorting methods conceptually; compare time cost using input size; Represent integers, text, images and sound digitally; explain binary, units and data compression basics.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A program crashes when a user enters text where a number is expected. Describe how validation and defensive programming prevent this. 2. Explain the difference between linear search and binary search in terms of how they locate an item.",
          answers:
            "1. Validation checks input type/range before use (e.g. try/except or input checks); defensive programming adds fallbacks so unexpected input produces a safe error instead of a crash. 2. Linear search checks items one by one — O(n); binary search halves a SORTED list each step — O(log n).",
          misconception:
            "Learners assume sorting is 'free' — binary search only works on sorted data, and sorting itself costs time.",
        },
        {
          num: 3,
          title: "Databases and networks",
          concept:
            "Design relational database tables with primary keys, foreign keys and simple queries; Explain network topologies, protocols, packet switching, IP addressing and client-server communication.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain the purpose of a primary key in a relational database. 2. Compare client-server and peer-to-peer network models with one advantage of each.",
          answers:
            "1. It uniquely identifies each record and prevents ambiguity when records are referenced by foreign keys. 2. Client-server: centralised control and easier management, but the server is a single point of failure. Peer-to-peer: no central server needed and resilient, but harder to manage and secure.",
          misconception:
            "A primary key must be UNIQUE and NEVER NULL — learners often allow duplicates, which breaks table relationships.",
        },
      ],
      project:
        "Project: Build a useful application such as a revision tool, data explorer or simple information system. Submit requirements, algorithm design, source code, test evidence, documentation and privacy considerations.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Modular design and algorithm analysis",
          concept:
            "Design modular programs using functions, classes or structured modules where appropriate; Analyse algorithm correctness, efficiency, edge cases and trade-offs between time and memory.",
          vocabulary: [],
          activity:
            "Include privacy-by-design, accessibility, source attribution and human review in project acceptance criteria.",
          practice:
            "1. Write a Python function that counts word frequencies in a sentence. 2. Explain why analysing edge cases matters when judging whether an algorithm is correct.",
          answers:
            "1. def word_freq(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts — normalise punctuation first for clean keys. 2. Edge cases (empty input, single item, maximum size) expose bugs that 'typical' inputs hide; correctness must hold for ALL valid inputs.",
          misconception:
            "Learners test only 'happy path' inputs — empty strings, zero and boundary values are where most real bugs live.",
        },
        {
          num: 2,
          title: "Data handling and databases",
          concept:
            "Use file handling and structured data formats; validate, clean and document datasets; Create relational schemas and use SQL-style SELECT, WHERE, JOIN, INSERT and UPDATE operations in a controlled environment.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Describe how you would clean a CSV dataset before analysis. 2. Write the SQL-style query to select names of students in Form 4 who scored above 60.",
          answers:
            "1. Check encoding, handle missing values explicitly, trim whitespace, standardise formats (dates, case), remove or flag duplicates, and document every transformation. 2. SELECT name FROM students WHERE grade = 'Form 4' AND score > 60;",
          misconception:
            "Deleting 'dirty' rows silently biases results — document and justify every cleaning decision instead.",
        },
        {
          num: 3,
          title: "Security, the web and responsible AI",
          concept:
            "Explain authentication, authorisation, hashing, encryption, backups, malware, phishing and common security controls; Describe web architecture, APIs, HTTP concepts and responsible handling of user data; Explain supervised and unsupervised machine learning, training/testing data, overfitting, bias and evaluation metrics; Plan a software project from user requirements through design, implementation, testing, documentation and review.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Distinguish hashing from encryption. 2. Why must training and test datasets be kept separate during model evaluation? 3. Propose three test cases for a registration form.",
          answers:
            "1. Hashing is one-way — you cannot recover the input; encryption is reversible with the correct key. 2. To estimate performance on unseen data; testing on training data gives an overly optimistic evaluation. 3. Valid input (all fields correct → success); missing required field (→ error message); invalid email format or duplicate username (→ rejection).",
          misconception:
            "Learners think 'the model learned it, so it must be right' — overfitting means memorising noise; always check performance on unseen data.",
        },
      ],
      project:
        "Project: Build a useful application such as a revision tool, data explorer or simple information system. Submit requirements, algorithm design, source code, test evidence, documentation and privacy considerations.",
    },
  },
  robotics: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "System analysis and low-voltage circuits",
          concept:
            "Analyse a robotic system using inputs, processing, outputs, feedback and power subsystems; Read circuit diagrams and calculate current, voltage, resistance and power in low-voltage DC circuits.",
          vocabulary: [],
          activity:
            "Keep supplies within component ratings. Teach power distribution and common-ground requirements carefully.",
          practice:
            "1. A 9 V supply is connected to a 330 Ω resistor. Calculate the current (ideal components). 2. Identify the four subsystems of a robotic system (inputs, processing, outputs, power) and give one example of each.",
          answers:
            "1. I = V/R = 9/330 ≈ 0.0273 A = 27.3 mA. 2. Inputs: sensors/bump switches; processing: microcontroller running code; outputs: motors, LEDs, buzzers; power: battery with regulation.",
          misconception:
            "Learners confuse current with voltage — volts 'push', amps 'flow'; I = V/R needs consistent units (V, A, Ω).",
        },
        {
          num: 2,
          title: "Sensors and control logic",
          concept:
            "Use microcontrollers to read digital and analogue inputs and control LEDs, buzzers and motors; Explain sensor characteristics including range, resolution, accuracy, repeatability, noise and calibration; Use conditional logic, loops, functions and state machines to control robot behaviour.",
          vocabulary: [],
          activity: "",
          practice:
            "1. A sensor reads 420 on a 0–1023 scale. What fraction of full scale is this? 2. Design logic for a robot that reverses briefly when a bumper switch is pressed.",
          answers:
            "1. 420/1023 ≈ 0.41 or 41%. 2. Read switch state; if pressed: stop forward motion, reverse for a timed interval (or fixed encoder count), turn slightly, resume and re-check the sensor — typically implemented with a state machine or nested if/loop.",
          misconception:
            "Analogue readings are often treated as exact — real sensors have noise and drift, so use thresholds and averaging rather than exact equality.",
        },
        {
          num: 3,
          title: "Motors, drivers and safe wiring",
          concept:
            "Explain motor drivers, PWM, gear reduction, torque and speed trade-offs; Develop safe wiring, connector, battery and electrical fault-checking routines.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain why a microcontroller pin should not directly drive a high-current motor. 2. Explain how PWM controls motor speed and why gear reduction trades speed for torque.",
          answers:
            "1. The pin cannot safely supply the motor current; use a motor driver and separate rated supply with common reference. 2. PWM switches full voltage on/off rapidly — average power (and speed) depends on duty cycle. Gears trade angular speed for torque: fewer output revolutions deliver more turning force.",
          misconception:
            "Gear reduction does NOT create energy — it trades speed for force; total mechanical energy is conserved (minus losses).",
        },
      ],
      project:
        "Project: Build or simulate an autonomous robot for a defined task. Submit system architecture, circuit and control logic, calibration records, repeatable test data and a safety review.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Autonomy: state machines, feedback and encoders",
          concept:
            "Design finite-state-machine behaviour for navigation, obstacle avoidance and task completion; Apply feedback concepts and tune simple proportional control using sensor error; Use encoder feedback or timed motion to estimate distance, speed and turning; discuss accumulated error.",
          vocabulary: [],
          activity:
            "Assess reliability and safety as well as whether the robot completes the task once. Encourage logged experiments and reproducible builds.",
          practice:
            "1. A line sensor target is 500 and the current reading is 460. Calculate the error if error = target − reading. 2. A wheel circumference is 20 cm and the encoder counts 40 rotations. Estimate distance travelled, ignoring slip.",
          answers:
            "1. Error = 500 − 460 = 40. 2. Distance = 40 × 20 cm = 800 cm = 8 m.",
          misconception:
            "Encoder counts ROTATIONS, not centimetres — always multiply by wheel circumference (or use counts per revolution) before reporting distance.",
        },
        {
          num: 2,
          title: "Sensor fusion and performance evaluation",
          concept:
            "Integrate multiple sensors and prioritise conflicting sensor information using a documented strategy; Evaluate robot performance using repeatable trials, reliability, accuracy, response time and energy use.",
          vocabulary: [],
          activity: "",
          practice:
            "1. State two reasons timed motor commands may produce inconsistent distance. 2. Suggest four metrics for evaluating a maze-solving robot.",
          answers:
            "1. Battery voltage drops change motor speed; surface friction, wheel slip and motor-to-motor variation all change actual distance per unit time. 2. Completion rate, time to solve, path length, collision count, recovery rate, or energy consumption.",
          misconception:
            "A single timed run proves nothing — repeat trials and report averages; one lucky run is not evidence of reliability.",
        },
        {
          num: 3,
          title: "Systems engineering and ethical deployment",
          concept:
            "Apply systems engineering: requirements, interface design, failure modes, test plans and version control; Discuss autonomous-system safety, human oversight, accessibility and ethical deployment.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Outline a test plan for an autonomous line-following robot before deployment. 2. Why is human oversight still required for autonomous systems in shared spaces?",
          answers:
            "1. Define requirements; test on straight lines, curves, junctions and missing-line cases; measure deviation, lap time and recovery; repeat trials; document failures and iterate. 2. Sensors can fail or be fooled; unforeseen situations arise; accountability and safety require a human able to intervene and take responsibility.",
          misconception:
            "Autonomy does not mean 'no bugs' — every autonomous system needs defined failure modes, safe states and a human override.",
        },
      ],
      project:
        "Project: Build or simulate an autonomous robot for a defined task. Submit system architecture, circuit and control logic, calibration records, repeatable test data and a safety review.",
    },
  },
  engineering: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Design briefs, forces and material properties",
          concept:
            "Translate a design brief into stakeholder needs, specifications, constraints and measurable criteria; Analyse forces, moments, stress, strain and factor of safety in simple structural contexts.",
          vocabulary: [],
          activity:
            "Use safe tools and realistic material limits. Make testing plans before prototypes are built.",
          practice:
            "1. A 40 N force acts 0.25 m from a pivot at right angles. Find the moment. 2. A component experiences 200 N over an area of 50 mm². Find the stress in N/mm².",
          answers:
            "1. Moment = F × d = 40 × 0.25 = 10 N·m. 2. Stress = force/area = 200/50 = 4 N/mm².",
          misconception:
            "Moment depends on the PERPENDICULAR distance from the pivot — pushing along the lever arm line produces no turning effect.",
        },
        {
          num: 2,
          title: "Materials, drawings and mechanisms",
          concept:
            "Compare material properties including stiffness, strength, toughness, ductility, corrosion resistance and thermal behaviour; Use technical drawings, tolerances, CAD sketches, constraints and assemblies to communicate designs; Explain mechanisms, gear trains, linkages and energy transfer in engineered products.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Compare mild steel and aluminium for a bicycle frame using stiffness, density and corrosion resistance. 2. Why are tolerances important when designing two parts that must fit together?",
          answers:
            "1. Steel is stiffer and tougher but denser and rusts without protection; aluminium is lighter and corrosion-resistant but less stiff — choice depends on the design priorities. 2. Tolerances allow for manufacturing variation while ensuring parts assemble and function — too loose and parts rattle or fail; too tight and they may not fit.",
          misconception:
            "Stiffer is not always better — a very stiff frame transmits more vibration; engineers balance stiffness, weight, cost and safety.",
        },
        {
          num: 3,
          title: "Manufacturing and prototype testing",
          concept:
            "Select manufacturing processes based on geometry, material, batch size, precision, cost and safety; Use prototype testing and failure analysis to improve a design systematically.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Choose a suitable manufacturing process for a one-off custom plastic enclosure and justify your choice. 2. A prototype bridge collapses at a joint. Outline how failure analysis improves the next design.",
          answers:
            "1. 3D printing suits a one-off complex enclosure: low setup cost, customised geometry; limitations are surface finish and strength versus moulding. 2. Examine the failed joint (photos, measurements), identify the failure mode (brittle fracture, overload, poor bond), trace it to a design or process cause, change the relevant parameter, and retest under the same conditions.",
          misconception:
            "Testing to failure is information, not waste — a collapsed prototype reveals the weak point before real users do.",
        },
      ],
      project:
        "Project: Design a product or system for a real user. Include a specification, calculations, CAD or technical drawings, material/process selection, prototype testing, cost and lifecycle evaluation.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Load paths and design decisions",
          concept:
            "Use load paths and basic engineering calculations to justify structural and mechanical choices; Compare design options using weighted decision matrices, risk analysis and lifecycle cost.",
          vocabulary: [],
          activity:
            "Encourage locally sourced materials and repairable designs. Include user feedback and lifecycle evidence in the final evaluation.",
          practice:
            "1. A product costs KSh 1,500 to buy and KSh 300 per year to maintain for 4 years. Find the total cost of ownership over 4 years, excluding disposal. 2. Compare two design options for a phone stand using a weighted decision matrix with criteria: cost (30%), stability (40%), aesthetics (30%).",
          answers:
            "1. TCO = 1,500 + 4 × 300 = KSh 2,700. 2. Score each option 1–5 per criterion, multiply by weight, sum — e.g. Option A (cost 4, stability 3, aesthetics 5): 1.2 + 1.2 + 1.5 = 3.9; Option B (cost 3, stability 5, aesthetics 3): 0.9 + 2.0 + 0.9 = 3.8 — A wins narrowly; weights must reflect stakeholder priorities.",
          misconception:
            "Buyers focus on purchase price; engineers must compare TOTAL lifecycle cost including maintenance, energy and disposal.",
        },
        {
          num: 2,
          title: "Simulation, manufacturing workflows and systems",
          concept:
            "Use CAD assemblies and simulation outputs critically, recognising assumptions and model limitations; Plan manufacturing workflows, quality checks, tolerances, maintenance and repair; Apply systems thinking to products combining mechanical, electrical, software and human interfaces.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Why should simulation results be validated with physical tests? 2. A smart irrigation system combines soil sensors, a controller, valves and a phone app. Identify the interface between each subsystem and one integration risk.",
          answers:
            "1. Models simplify reality — they may omit material defects, boundary conditions, manufacturing variation or user behaviour; validation confirms the model predicts real performance. 2. Sensors→controller: analogue/digital signal compatibility and sampling rate; controller→valves: power and timing; app→controller: network reliability and security. Risk: a communication failure leaves valves in an unsafe or water-wasting state.",
          misconception:
            "A simulation that matches the designer's assumptions is not evidence — it only predicts what was programmed; reality adds the variables you forgot.",
        },
        {
          num: 3,
          title: "Sustainability and technical portfolios",
          concept:
            "Evaluate sustainability across material sourcing, energy, transport, durability, repair, reuse and end-of-life; Produce a technical portfolio including requirements, calculations, drawings, prototype evidence, test results and evaluation.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Name three design changes that could improve the repairability of a consumer product. 2. Propose measurable acceptance criteria for a low-cost solar phone-charging station.",
          answers:
            "1. Standard fasteners instead of glue; modular replaceable subassemblies; accessible service panels; spare parts availability; clear disassembly documentation. 2. E.g. output 5 V ± 0.25 V at ≥ 1 A in full sun; charges a 3,000 mAh phone in ≤ 4 h; survives rain (IP rating); operates ≥ 6 h after full charge; materials cost ≤ KSh X; recyclable or take-back plan documented.",
          misconception:
            "'Eco-friendly' is not a measurable criterion — sustainability claims need numbers: mass of material, energy per use, lifespan, recyclability.",
        },
      ],
      project:
        "Project: Design a product or system for a real user. Include a specification, calculations, CAD or technical drawings, material/process selection, prototype testing, cost and lifecycle evaluation.",
    },
  },
  earth_environment: {
    "9": {
      lessons: [
        {
          num: 1,
          title: "Earth's interior, plate tectonics and hazards",
          concept:
            "Explain Earth's internal structure, plate tectonics and links between tectonic processes and hazards; Interpret the rock cycle, geological time and evidence from fossils and strata.",
          vocabulary: [],
          activity:
            "Use current local and global datasets where available; distinguish measured data, model output and interpretation.",
          practice:
            "1. Distinguish hazard, exposure and vulnerability in a volcanic-risk example. 2. Explain how plate tectonics links to volcanic eruptions and earthquakes.",
          answers:
            "1. Hazard is the potentially damaging event (lava flow, ash fall); exposure is the people and assets in its path; vulnerability is their susceptibility to harm (e.g. informal housing). 2. At plate boundaries, subduction or rifting melts rock and builds pressure — earthquakes release built-up stress while magma reaches the surface as volcanoes.",
          misconception:
            "Risk ≠ hazard — a volcano in an uninhabited area is a hazard with low risk; risk combines hazard, exposure and vulnerability.",
        },
        {
          num: 2,
          title: "Climate systems and the greenhouse effect",
          concept:
            "Explain atmospheric circulation, ocean currents and factors influencing regional climate; Describe the enhanced greenhouse effect and evaluate evidence from instrumental and proxy records.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain two factors that influence regional climate. 2. Why are long-term climate records more useful than a single year's weather data?",
          answers:
            "1. Latitude (solar angle), altitude, distance from the coast (maritime influence), prevailing winds and ocean currents. 2. Climate describes long-term patterns (typically 30+ years); one year of weather is normal variability and cannot establish a trend.",
          misconception:
            "Climate and weather are routinely conflated — weather is day-to-day conditions; climate is the long-term average pattern.",
        },
        {
          num: 3,
          title: "Hydrological cycle, ecosystems and environmental data",
          concept:
            "Analyse the hydrological cycle, drainage basins, infiltration, runoff and groundwater; Investigate ecosystems, biodiversity, nutrient cycles and the effects of land-use change; Collect and analyse environmental data with attention to sampling, uncertainty and spatial/temporal scale.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain two ways urbanisation can increase surface runoff. 2. Suggest two indicators of freshwater ecosystem health.",
          answers:
            "1. Impermeable surfaces (roads, roofs) reduce infiltration and drain rapidly to channels; vegetation loss reduces interception and root uptake. 2. Dissolved oxygen levels, macroinvertebrate diversity, water clarity, pH/nutrient levels, or presence of indicator species.",
          misconception:
            "Runoff increases BOTH flood risk and pollution delivery — the same impervious surfaces that speed water also carry contaminants to rivers.",
        },
      ],
      project:
        "Project: Conduct a local environmental assessment. Define a research question, sampling protocol, data analysis, uncertainty, stakeholder impacts and feasible recommendations.",
    },
    "10": {
      lessons: [
        {
          num: 1,
          title: "Climate action and carbon accounting",
          concept:
            "Evaluate climate mitigation and adaptation options across energy, transport, agriculture, buildings and ecosystems; Analyse carbon footprints, energy balances and resource flows using transparent assumptions.",
          vocabulary: [],
          activity:
            "Avoid simplistic claims that one technology solves every problem. Evaluate trade-offs, equity, uncertainty and local context.",
          practice:
            "1. A school reduces annual electricity use from 50,000 kWh to 42,500 kWh. Calculate the percentage reduction. 2. Give one advantage and one limitation of solar photovoltaic power.",
          answers:
            "1. Reduction = (7,500/50,000) × 100 = 15%. 2. Advantage: no direct operational greenhouse-gas emissions. Limitation: output varies with sunlight and requires storage or grid support.",
          misconception:
            "Percentage reduction uses the ORIGINAL value as denominator — students often divide by the new value and overstate the saving.",
        },
        {
          num: 2,
          title: "Resource degradation, water security and renewables",
          concept:
            "Explain soil degradation, desertification, deforestation, overfishing and pollution pathways; Assess water security, treatment, sanitation, catchment management and competing demands; Evaluate renewable energy technologies by resource, intermittency, storage, land use, cost and lifecycle impacts.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Explain why a waste-management plan should prioritise reduction and reuse before disposal. 2. Compare hydropower and wind power on intermittency and land use.",
          answers:
            "1. Preventing material use avoids extraction, production and transport impacts; reuse extends product life and delays waste — disposal is the last resort in the waste hierarchy. 2. Hydropower is more reliable/dispatchable but needs suitable rivers and dams that flood land; wind is intermittent and needs large areas or offshore sites, but has low operational emissions.",
          misconception:
            "'Renewable' does not mean 'unlimited' — solar/wind depend on weather, hydropower on river flow; all have land-use and lifecycle impacts.",
        },
        {
          num: 3,
          title: "Environmental assessment and field investigation",
          concept:
            "Use environmental impact assessment principles to compare development options and identify stakeholders; Design a field investigation or citizen-science study with sampling protocol, quality assurance and ethical considerations.",
          vocabulary: [],
          activity: "",
          practice:
            "1. Design a sampling strategy to compare water quality upstream and downstream of a settlement. 2. What ethical considerations apply to a citizen-science water-testing project?",
          answers:
            "1. Sample at matched sites (similar depth, flow, substrate), collect at the same time of day, use the same calibrated instruments, take replicates at each site, record temperature and recent weather, and analyse with the same protocol. 2. Obtain permission for site access; respect private land and community norms; ensure data privacy; share results with participants; avoid harm (e.g. disturbing habitats); be transparent about methods and uncertainty.",
          misconception:
            "One upstream vs one downstream sample proves nothing — you need replicates, matched conditions and repeated sampling to claim a real difference.",
        },
      ],
      project:
        "Project: Conduct a local environmental assessment. Define a research question, sampling protocol, data analysis, uncertainty, stakeholder impacts and feasible recommendations.",
    },
  },
};

export const getStemLessonsV4 = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
): StemGradeLessons | undefined => {
  const map = STEM_LESSONS_V4[courseSlug as StemCourseSlug];
  return map?.[gradeId];
};
