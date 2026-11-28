import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";
import type { StemGradeLessons, StemLessonMap } from "./stem-lessons-data.ts";

/** Authored Grades 6-8 concept lessons transcribed from Akademik STEM Volume 3. */
export const STEM_LESSONS_V3: Record<StemCourseSlug, StemLessonMap> = {
  mathematics: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "Factors, multiples and rational numbers",
          concept:
            "Use factors, multiples, primes and divisibility to solve problems efficiently; Compare, order and calculate with positive and negative integers, fractions and decimals.",
          vocabulary: [],
          activity:
            "Use number lines and ratio tables before introducing abstract notation. Ask learners to estimate before calculating.",
          practice:
            "1. List the factors of 36 and identify which are prime. 2. Arrange −4, 2.5, 3/4 and 0 in order from least to greatest.",
          answers:
            "1. Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36; primes among them: 2 and 3. 2. −4 < 3/4 < 2.5 (0.75 < 2.5).",
          misconception:
            "Learners often think zero is neither positive nor negative, or that a bigger-looking fraction is always bigger — use number lines to compare.",
        },
        {
          num: 2,
          title: "Ratios, algebraic expressions and equations",
          concept:
            "Interpret ratio as a multiplicative relationship and use equivalent ratios and unit rates; Translate verbal rules into algebraic expressions; evaluate expressions by substitution; Solve one-step equations and inequalities using inverse operations.",
          vocabulary: [],
          practice:
            "1. A recipe uses 3 cups of flour for 2 cups of water. Scale it for 8 cups of water. 2. Evaluate 4a − 3b when a = 5 and b = −2. 3. Solve 5x − 7 = 18 and explain each inverse operation.",
          answers:
            "1. Ratio scaling: 3:2 becomes 12:8, so flour = 12 cups. 2. 4(5) − 3(−2) = 20 + 6 = 26. 3. 5x = 25, hence x = 5.",
          misconception:
            "A common error is forgetting that subtracting a negative adds — emphasise that −3b with b = −2 becomes +6, not −6.",
        },
        {
          num: 3,
          title: "Angles, polygons and data",
          concept:
            "Classify angles and polygons; calculate unknown angles using facts about lines and triangles; Collect, represent and interpret data using frequency tables, bar charts and mean, median, mode and range.",
          vocabulary: [],
          practice:
            "1. A triangle has angles 48° and 67°. Find the third angle. 2. Data: 4, 7, 7, 8, 9, 11. Find the mean, median, mode and range.",
          answers:
            "1. 180° − (48° + 67°) = 65°. 2. Mean = 46/6 ≈ 7.67; median 7.5; mode 7; range 7.",
          misconception:
            "Learners may use 360° for triangles or confuse mean and median — anchor both in concrete examples first.",
        },
      ],
      project:
        "Create a data-informed solution to a practical school or community problem. Show assumptions, calculations, graphs and a written interpretation.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Percentages and number forms",
          concept:
            "Use percentages, percentage change, discounts, tax and simple interest in authentic contexts; Convert between fractions, decimals, percentages and standard form; use significant figures and estimation.",
          vocabulary: [],
          activity:
            "Connect gradient to rate of change: distance-time graphs, mobile data costs and water filling rates.",
          practice:
            "1. A jacket costs KSh 4,800 after a 20% discount. Find its original price. 2. Convert 0.375 to a fraction and a percentage.",
          answers:
            "1. Discounted price is 80%: 4,800 ÷ 0.8 = KSh 6,000. 2. 0.375 = 3/8 = 37.5%.",
          misconception:
            "The classic error is subtracting 20% from the discounted price again — the discount applies to the ORIGINAL price.",
        },
        {
          num: 2,
          title: "Algebra and linear graphs",
          concept:
            "Simplify algebraic expressions, expand single brackets and factorise common factors; Solve two-step linear equations; plot coordinates and interpret y = mx + c as a linear relationship.",
          vocabulary: [],
          practice:
            "1. Expand 3(2x − 5) − 4x and simplify. 2. Solve 4(2x − 1) = 3x + 16. 3. For y = 2x − 3, find y when x = −1, 0, 2 and describe the gradient.",
          answers:
            "1. 6x − 15 − 4x = 2x − 15. 2. 8x − 4 = 3x + 16; 5x = 20; x = 4. 3. Values: −5, −3, 1; gradient 2, intercept −3.",
          misconception:
            "When expanding brackets learners forget to multiply EVERY term inside — check 3(2x − 5) = 6x − 15, not 6x − 5.",
        },
        {
          num: 3,
          title: "Geometry, measurement and data",
          concept:
            "Use scale drawings, bearings and constructions; apply angle rules for parallel lines and triangles; Calculate perimeter, area of triangles, parallelograms and trapezia, and circumference/area of circles; Compare distributions using averages and range; interpret scatter plots and correlation cautiously.",
          vocabulary: [],
          practice:
            "1. Find the area of a trapezium with parallel sides 8 cm and 13 cm, height 6 cm. 2. Two sets of data have the same mean but different ranges — what does the mean hide?",
          answers:
            "1. A = ½(8 + 13) × 6 = 63 cm². 2. The spread of values: identical averages can hide very different distributions.",
          misconception:
            "For trapezium area learners often forget the ×½ — area is half the sum of parallel sides times height.",
        },
      ],
      project:
        "Create a data-informed solution to a practical school or community problem. Show assumptions, calculations, graphs and a written interpretation.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Indices, algebra and equations",
          concept:
            "Operate with rational numbers, powers, roots, index laws and standard form; Expand and factorise expressions including simple quadratics; use algebraic identities in numerical cases; Solve linear equations with brackets and unknowns on both sides; form and solve simultaneous linear equations graphically and algebraically.",
          vocabulary: [],
          activity:
            "Move from concrete representations to symbols. Require learners to justify methods, check solutions and interpret answers in context.",
          practice:
            "1. Simplify (2x²y)(3xy³) and state the index-law reasoning. 2. Factorise x² + 7x + 12. 3. Solve the simultaneous equations 2x + y = 11 and x − y = 1.",
          answers:
            "1. 6x³y⁴; multiply coefficients and add powers of like bases. 2. (x + 3)(x + 4). 3. Add equations: 3x = 12, x = 4; then y = 3.",
          misconception:
            "When multiplying indices learners subtract powers instead of adding — x² × x³ = x⁵, not x or x⁶.",
        },
        {
          num: 2,
          title: "Functions, Pythagoras and transformations",
          concept:
            "Represent functions with mappings, tables, graphs and notation; identify domain and range in simple contexts; Apply Pythagoras' theorem and its converse; solve problems in 2D and introductory 3D contexts; Use transformations, congruence and similarity; apply scale factors to lengths, areas and volumes.",
          vocabulary: [],
          practice:
            "1. A right-angled triangle has legs 9 cm and 12 cm. Find its hypotenuse. 2. A shape is enlarged by scale factor 2 — how do its area and perimeter change?",
          answers:
            "1. 9² + 12² = 225 → hypotenuse = 15 cm. 2. Perimeter doubles; area becomes 4 times larger (scale factor squared).",
          misconception:
            "Learners often apply the scale factor to area directly — area scales by the SQUARE of the factor.",
        },
        {
          num: 3,
          title: "Probability and statistical critique",
          concept:
            "Calculate probabilities of single and combined independent events; critique samples, bias and misleading graphs.",
          vocabulary: [],
          practice:
            "1. A fair die is rolled twice. Find the probability of two sixes. 2. Give two reasons a dataset might mislead even if the chart is drawn correctly.",
          answers:
            "1. (1/6)(1/6) = 1/36. 2. Biased sampling and cherry-picked time ranges can mislead without any drawing error.",
          misconception:
            "For combined probability learners add probabilities (1/6 + 1/6) instead of multiplying for independent events.",
        },
      ],
      project:
        "Create a data-informed solution to a practical school or community problem. Show assumptions, calculations, graphs and a written interpretation.",
    },
  },
  physics: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "Measurement and describing motion",
          concept:
            "Distinguish physical quantities, units and measuring instruments; record measurements with sensible precision; Describe position, distance, displacement, speed and direction using journeys and simple graphs.",
          vocabulary: [],
          activity:
            "Prioritise measurement, diagrams and evidence. Avoid treating 'cold' as a substance that flows.",
          practice:
            "1. A learner travels 120 m in 30 s. Calculate average speed. 2. Describe the position of a ball that rolls 5 m east then 2 m west of its start.",
          answers:
            "1. Speed = distance/time = 120/30 = 4 m/s. 2. The ball ends 3 m east of its start; distance travelled is 7 m.",
          misconception:
            "Distance and displacement are routinely confused — distance is how far travelled, displacement is the straight-line change in position.",
        },
        {
          num: 2,
          title: "Forces, energy and particles",
          concept:
            "Identify contact and non-contact forces; represent forces with arrows and describe balanced forces; Explain energy stores and transfers in everyday systems; distinguish renewable and non-renewable sources; Describe solids, liquids and gases using particle arrangement and motion; relate heating to changes of state.",
          vocabulary: [],
          practice:
            "1. Name two forces acting on a book resting on a table and explain why it remains at rest. 2. Explain why a metal spoon feels colder than a wooden spoon in the same room.",
          answers:
            "1. Weight acts downward; support force acts upward. They balance, so resultant force is zero. 2. Metal conducts thermal energy away from your hand faster; both objects are at room temperature.",
          misconception:
            "Learners treat 'cold' as a substance that flows — instead, explain it as faster heat transfer away from the hand.",
        },
        {
          num: 3,
          title: "Light, shadows and reflection",
          concept:
            "Investigate light travelling in straight lines, shadows and reflection using safe equipment.",
          vocabulary: [],
          practice:
            "1. Explain why a shadow forms behind an opaque object. 2. What happens to the size of a shadow as the light source moves closer to the object?",
          answers:
            "1. The opaque object blocks light rays, leaving a region that receives no direct light. 2. The shadow grows larger as the light source gets closer.",
          misconception:
            "A shadow is not a 'thing' that travels — it is simply the absence of light in a region.",
        },
      ],
      project:
        "Design and test a model system that transfers energy or responds to a force. Record measurements, draw a system diagram and explain sources of error.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Motion, forces and energy",
          concept:
            "Interpret distance-time graphs; calculate speed and compare uniform and changing motion; Explain resultant force, friction, air resistance and pressure qualitatively; connect force, mass and acceleration conceptually; Use energy conservation to trace transfers in devices; evaluate efficiency and reduce wasted energy.",
          vocabulary: [],
          activity:
            "Use low-voltage battery packs. Learners should predict circuit behaviour before connecting components.",
          practice:
            "1. A cyclist covers 600 m in 2 minutes. Find average speed in m/s. 2. A trolley slows down on a rough surface — which force causes this?",
          answers:
            "1. 2 minutes = 120 s; speed = 600/120 = 5 m/s. 2. Friction between the wheels and the surface opposes the motion.",
          misconception:
            "When finding speed learners forget to convert minutes to seconds — always convert to base units first.",
        },
        {
          num: 2,
          title: "Heat transfer and simple circuits",
          concept:
            "Explain conduction, convection and radiation and apply insulation principles; Build series and parallel circuits; identify current, potential difference, resistance and circuit symbols.",
          vocabulary: [],
          practice:
            "1. A 12 V battery supplies a simple circuit. What does the 12 V describe? 2. Give two ways to reduce heat loss from a house and explain the transfer each targets.",
          answers:
            "1. Potential difference: energy transferred per unit charge between two points. 2. Loft insulation traps air and reduces conduction/convection; double glazing reduces conduction and convection, with a gap that limits transfer.",
          misconception:
            "Insulation does not 'create cold' — it slows down heat transfer in whichever direction heat flows.",
        },
        {
          num: 3,
          title: "Sound, vibration and hearing",
          concept:
            "Relate sound to vibrations, frequency, amplitude and medium; investigate echoes and hearing safety.",
          vocabulary: [],
          practice:
            "1. Explain why a tighter guitar string produces a higher pitch. 2. Why should learners not stand too close to loudspeakers at a concert?",
          answers:
            "1. A tighter string vibrates at a higher frequency, and higher frequency means higher pitch. 2. Loud sounds carry large amplitudes that can damage hearing; distance reduces the intensity reaching the ears.",
          misconception:
            "Pitch is confused with loudness — pitch depends on frequency, loudness on amplitude.",
        },
      ],
      project:
        "Design and test a model system that transfers energy or responds to a force. Record measurements, draw a system diagram and explain sources of error.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Kinematics and dynamics",
          concept:
            "Use speed-time graphs to interpret acceleration and calculate distance from simple graph areas; Apply the relationship resultant force = mass; acceleration in one-dimensional problems; distinguish mass and weight.",
          vocabulary: [],
          activity:
            "Emphasise units and rearranging equations. Discuss idealised models and the limits of simple assumptions.",
          practice:
            "1. A 2 kg trolley accelerates at 3 m/s². Find the resultant force. 2. Explain the difference between mass and weight.",
          answers:
            "1. F = ma = 2 × 3 = 6 N. 2. Mass is the amount of matter (kg) and stays constant; weight is the gravitational force on that mass (N) and changes with gravity.",
          misconception:
            "F = ma is often rearranged wrongly — force = mass × acceleration, so divide by mass to find acceleration.",
        },
        {
          num: 2,
          title: "Energy, waves and sound",
          concept:
            "Calculate work done and power; compare energy transfer pathways and efficiency; Use wave vocabulary: amplitude, wavelength, frequency, period and wave speed; compare transverse and longitudinal waves; Explain reflection and refraction with ray diagrams; connect frequency and pitch, amplitude and loudness.",
          vocabulary: [],
          practice:
            "1. A wave has frequency 5 Hz and wavelength 2 m. Find its speed. 2. Explain what happens to the frequency of a sound when its pitch rises.",
          answers:
            "1. v = fλ = 5 × 2 = 10 m/s. 2. A higher pitch means a higher frequency — more vibrations per second.",
          misconception:
            "The wave equation v = fλ is frequently misremembered as v = f/λ — check by estimating sensible speeds.",
        },
        {
          num: 3,
          title: "Electricity, density and pressure",
          concept:
            "Use V=IR in simple circuits; calculate current, voltage and resistance in series circuits and reason about parallel branches; Describe density as mass per unit volume and use particle models to explain pressure in fluids.",
          vocabulary: [],
          practice:
            "1. A 6 Ω resistor is connected to 12 V. Find current. 2. A block has mass 240 g and volume 80 cm³. Find its density in g/cm³.",
          answers: "1. I = V/R = 12/6 = 2 A. 2. Density = 240/80 = 3 g/cm³.",
          misconception:
            "Density is mass DIVIDED by volume — learners often invert the formula or mix units.",
        },
      ],
      project:
        "Design and test a model system that transfers energy or responds to a force. Record measurements, draw a system diagram and explain sources of error.",
    },
  },
  chemistry: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "Materials, pure substances and mixtures",
          concept:
            "Classify materials by observable properties and select materials for a purpose using evidence; Distinguish pure substances and mixtures at an introductory level; describe solutions and suspensions.",
          vocabulary: [],
          activity:
            "Use microscale quantities and teacher-supervised heating. Reinforce that particle diagrams are models, not photographs.",
          practice:
            "1. Choose a separation method for sand and salt mixed with water; explain the sequence. 2. Classify each as element, compound or mixture: oxygen gas, water, air.",
          answers:
            "1. Filter to remove sand; evaporate water to recover salt. Do not heat to dryness without teacher direction. 2. Oxygen gas = element; water = compound; air = mixture.",
          misconception:
            "Learners think 'mixture' means 'chemically combined' — a mixture is physically combined and each part keeps its own properties.",
        },
        {
          num: 2,
          title: "Particles, dissolving and separation",
          concept:
            "Use particle diagrams to explain solids, liquids and gases and changes of state; Investigate dissolving, solubility and factors affecting dissolving rate; distinguish dissolving from melting; Separate mixtures using filtration, evaporation, sieving and magnetic separation.",
          vocabulary: [],
          practice:
            "1. Explain why a gas fills its container but a solid keeps its shape. 2. Plan a fair test of how water temperature affects dissolving rate.",
          answers:
            "1. Gas particles move freely and spread to occupy available space; solid particles vibrate around fixed positions. 2. Keep solute mass, water volume and stirring constant; change temperature and measure time to dissolve.",
          misconception:
            "Dissolving is not the same as melting — the substance still exists, just spread through the liquid at particle level.",
        },
        {
          num: 3,
          title: "Safe laboratory practice",
          concept:
            "Recognise safe laboratory practice, hazard symbols and responsible disposal.",
          vocabulary: [],
          practice:
            "1. What do hazard symbols on chemical bottles warn about? 2. Why must you never taste or directly smell chemicals in the lab?",
          answers:
            "1. They warn of dangers such as flammability, corrosiveness or toxicity. 2. Chemicals can be harmful or toxic; smell by wafting fumes gently toward your nose instead.",
          misconception:
            "Safety rules are sometimes treated as optional — emphasise that hazard symbols exist because the danger is not always visible.",
        },
      ],
      project:
        "Investigate a material, separation or reaction question using a safe method. Present observations, particle explanations and a conclusion supported by evidence.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Atoms and the periodic table",
          concept:
            "Describe atoms as nuclei containing protons and neutrons with electrons in shells; use simple atomic numbers; Interpret element symbols and the periodic table; distinguish elements, compounds and mixtures.",
          vocabulary: [],
          activity:
            "Introduce symbols only after learners can explain the particle story. Never taste chemicals; use dilute solutions.",
          practice:
            "1. An atom has 11 protons. Identify its atomic number and element. 2. Where are electrons located in a simple atomic model?",
          answers:
            "1. Atomic number 11; sodium (Na). 2. Electrons occupy shells (energy levels) around the nucleus.",
          misconception:
            "The atomic number equals the number of PROTONS, not the total particles — neutrons add mass but not atomic number.",
        },
        {
          num: 2,
          title: "Formulae, molecules and chemical change",
          concept:
            "Explain chemical formulae as ratios of atoms and model simple molecules and ionic compounds; Identify evidence of chemical reactions and distinguish chemical change from physical change; Use word equations to represent reactions; recognise conservation of mass in a closed system.",
          vocabulary: [],
          practice:
            "1. Write a word equation for magnesium reacting with oxygen. 2. Explain why mass appears to decrease when a reaction produces a gas in an open container.",
          answers:
            "1. magnesium + oxygen → magnesium oxide. 2. Gas escapes into the surroundings; total mass is conserved when all products are included.",
          misconception:
            "A balanced equation conserves ATOMS, not molecules — the number of particles can change while atoms are preserved.",
        },
        {
          num: 3,
          title: "Acids, alkalis and indicators",
          concept:
            "Investigate acids and alkalis with indicators; interpret pH as an approximate measure of acidity/alkalinity.",
          vocabulary: [],
          practice:
            "1. What colour does litmus turn in acid and in alkali? 2. Is a substance with pH 7 acidic, alkaline or neutral?",
          answers:
            "1. Litmus turns red in acid and blue in alkali. 2. pH 7 is neutral.",
          misconception:
            "'Neutral' does not mean harmless — neutral substances can still be dangerous, and pH is a logarithmic scale.",
        },
      ],
      project:
        "Investigate a material, separation or reaction question using a safe method. Present observations, particle explanations and a conclusion supported by evidence.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Bonding and structure",
          concept:
            "Relate electron arrangement to simple ionic and covalent bonding models; Explain how bonding and structure influence properties such as melting point, conductivity and hardness.",
          vocabulary: [],
          activity:
            "Teach balancing as atom accounting, never changing subscripts. Use simulations or safe teacher demonstrations for reactive substances.",
          practice:
            "1. Explain how ionic bonding differs from covalent bonding in terms of electron transfer versus sharing. 2. Why do ionic compounds usually have high melting points?",
          answers:
            "1. Ionic bonding transfers electrons from metal to non-metal forming ions; covalent bonding shares electron pairs between non-metals. 2. Strong electrostatic forces between oppositely charged ions require much energy to overcome.",
          misconception:
            "Learners often think all bonds are 'shared' — ionic bonding involves electron TRANSFER, not sharing.",
        },
        {
          num: 2,
          title: "Equations, rates and materials",
          concept:
            "Balance simple chemical equations using conservation of atoms; interpret coefficients as particle ratios; Investigate reaction rates and explain effects of temperature, concentration, surface area and catalysts using collision theory; Compare metals, non-metals and alloys; relate extraction and recycling to resource sustainability.",
          vocabulary: [],
          practice:
            "1. Balance: Mg + O₂ → MgO. 2. Explain why powdered calcium carbonate reacts faster than large chips with the same acid.",
          answers:
            "1. 2Mg + O₂ → 2MgO. 2. Powder has greater exposed surface area, so more frequent effective collisions occur each second.",
          misconception:
            "When balancing equations learners change SUBSCRIPTS (H₂O → H₂O₂) instead of adding coefficients in front.",
        },
        {
          num: 3,
          title: "Reactions and quantitative chemistry",
          concept:
            "Explore combustion, oxidation, acids and carbonates; write word and simple balanced symbol equations; Interpret simple mass data and calculate relative formula mass for straightforward formulae.",
          vocabulary: [],
          practice:
            "1. Calculate the relative formula mass of H₂O using H = 1, O = 16. 2. Write a word equation and a balanced symbol equation for the reaction of an acid with a carbonate.",
          answers:
            "1. Mr(H₂O) = 2(1) + 16 = 18. 2. e.g. hydrochloric acid + calcium carbonate → calcium chloride + water + carbon dioxide; CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.",
          misconception:
            "Relative formula mass counts ALL atoms in the formula — for H₂O that is 2 hydrogen atoms plus 1 oxygen atom.",
        },
      ],
      project:
        "Investigate a material, separation or reaction question using a safe method. Present observations, particle explanations and a conclusion supported by evidence.",
    },
  },
  biology: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "Characteristics of life and cell organisation",
          concept:
            "Describe characteristics shared by living organisms and classify organisms using observable features; Identify basic plant and animal cell structures and relate their functions to cell needs; Explain levels of organisation: cell, tissue, organ, organ system and organism.",
          vocabulary: [],
          activity:
            "Use local ecosystems and school gardens. Avoid implying that plants obtain most of their food from soil.",
          practice:
            "1. List the seven characteristics shared by all living organisms. 2. Name the three structures found in BOTH plant and animal cells.",
          answers:
            "1. Movement, respiration, sensitivity, growth, reproduction, excretion, nutrition. 2. Cell membrane, cytoplasm and nucleus.",
          misconception:
            "Viruses sit on the boundary of 'living' — they reproduce but cannot carry out life processes alone.",
        },
        {
          num: 2,
          title: "Photosynthesis and food chains",
          concept:
            "Investigate photosynthesis as the process by which plants make glucose using light, carbon dioxide and water; Describe food chains, food webs, producers, consumers and decomposers.",
          vocabulary: [],
          practice:
            "1. Explain why a leaf is adapted for photosynthesis. 2. Construct a food chain with grass, grasshopper, frog and snake; identify the producer.",
          answers:
            "1. Broad, thin leaves capture light and allow gas exchange; chlorophyll absorbs light energy. 2. grass → grasshopper → frog → snake; grass is the producer.",
          misconception:
            "Learners often think plants get most of their food from soil — plants make food by photosynthesis; soil mainly supplies water and minerals.",
        },
        {
          num: 3,
          title: "Investigating plant growth",
          concept:
            "Plan fair investigations of plant growth and record observations in tables and graphs.",
          vocabulary: [],
          practice:
            "1. Why should only one variable be changed in a fair plant-growth experiment? 2. What should be recorded as results?",
          answers:
            "1. To make it possible to attribute observed differences to the independent variable. 2. Measurements such as height, leaf count or mass at regular intervals.",
          misconception:
            "Changing several variables at once makes results uninterpretable — fair tests isolate ONE variable.",
        },
      ],
      project:
        "Build an evidence-based model of an organism, body system or ecosystem. Explain relationships and identify limitations of the model.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Digestion and circulation",
          concept:
            "Explain digestion, absorption and the roles of major digestive organs and enzymes at an introductory level; Describe gas exchange in lungs and the transport roles of the heart, blood and blood vessels.",
          vocabulary: [],
          activity:
            "Use inclusive, age-appropriate health teaching and reliable public-health sources. Do not ask learners to disclose private health information.",
          practice:
            "1. Trace the path of food from mouth to small intestine and state where most nutrient absorption occurs. 2. Compare arteries, veins and capillaries by structure and function.",
          answers:
            "1. Mouth → oesophagus → stomach → small intestine; most nutrient absorption occurs in the small intestine. 2. Arteries carry blood away under higher pressure; veins return blood and have valves; capillaries allow exchange.",
          misconception:
            "Digestion is often placed entirely in the stomach — most chemical digestion AND absorption happen in the small intestine.",
        },
        {
          num: 2,
          title: "Health, reproduction and microbes",
          concept:
            "Relate exercise, nutrition, hydration, sleep and hygiene to health without promoting stigma; Describe plant and animal reproduction, pollination, fertilisation and seed dispersal; Investigate microorganisms, beneficial and harmful microbes, infection transmission and evidence-based prevention.",
          vocabulary: [],
          practice:
            "1. Give two ways exercise benefits the body. 2. Explain the role of pollination in plant reproduction.",
          answers:
            "1. Strengthens the heart and muscles and improves fitness. 2. Pollination transfers pollen to the stigma so fertilisation and seed production can occur.",
          misconception:
            "Microbes are not all harmful — many are beneficial, e.g. gut bacteria and decomposers.",
        },
        {
          num: 3,
          title: "Ecosystems and interdependence",
          concept:
            "Explain adaptations, competition and interdependence in ecosystems; interpret simple population changes.",
          vocabulary: [],
          practice:
            "1. Explain how a decline in pollinators could affect a flowering-plant ecosystem. 2. Give an example of competition between organisms.",
          answers:
            "1. Fewer pollination events may reduce seed and fruit production, affecting plant populations and organisms that depend on them. 2. Two herbivores competing for the same grass or water.",
          misconception:
            "Ecosystems are networks, not chains — organisms usually depend on MANY others, not just one food source.",
        },
      ],
      project:
        "Build an evidence-based model of an organism, body system or ecosystem. Explain relationships and identify limitations of the model.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Genetics and inheritance",
          concept:
            "Describe DNA, genes, chromosomes and inherited characteristics using an accessible model; Distinguish inherited variation from environmental variation; use simple probability to predict outcomes of single-gene crosses.",
          vocabulary: [],
          activity:
            "Address evolution and genetics scientifically and respectfully; clarify that simplified inheritance models do not describe every trait.",
          practice:
            "1. If T is dominant and t recessive, show the possible offspring from Tt × tt. 2. Distinguish inherited variation from environmental variation.",
          answers:
            "1. Gametes T,t and t,t produce 50% Tt and 50% tt; phenotype ratio 1:1 if T is fully dominant. 2. Inherited variation comes from genes; environmental variation comes from surroundings such as nutrition or sunlight.",
          misconception:
            "Dominant does not mean 'more common' — it means the trait shows even when only one copy is present.",
        },
        {
          num: 2,
          title: "Evolution and transport",
          concept:
            "Explain natural selection as differential survival and reproduction of heritable variants over generations; Compare plant and animal transport systems; explain transpiration and factors affecting it.",
          vocabulary: [],
          practice:
            "1. Explain how antibiotic resistance can become more common in a bacterial population. 2. Explain transpiration and one factor that increases it.",
          answers:
            "1. Resistant bacteria survive treatment and reproduce; resistance becomes more frequent. Antibiotics do not cause bacteria to choose resistance. 2. Transpiration is water loss from leaves through stomata; it increases in hot, dry, windy conditions.",
          misconception:
            "Learners think antibiotics 'create' resistance — they only SELECT for bacteria that already had resistant variants.",
        },
        {
          num: 3,
          title: "Respiration, ecosystems and evaluation",
          concept:
            "Explain respiration as energy-releasing chemical processes in cells and compare it with photosynthesis; Analyse ecosystem energy flow, nutrient cycling, biodiversity and human impacts using evidence; Evaluate experimental methods, sample size, variables, repeatability and limitations.",
          vocabulary: [],
          practice:
            "1. State two differences between photosynthesis and cellular respiration. 2. Why is a larger sample size better in an ecosystem survey?",
          answers:
            "1. Photosynthesis stores energy in glucose and requires light; respiration releases usable energy from glucose and occurs in living cells. 2. A larger sample better represents the whole ecosystem and reduces the effect of chance.",
          misconception:
            "Photosynthesis and respiration are often swapped — remember: photosynthesis MAKES glucose using light; respiration BREAKS glucose DOWN to release energy.",
        },
      ],
      project:
        "Build an evidence-based model of an organism, body system or ecosystem. Explain relationships and identify limitations of the model.",
    },
  },
  computer_science: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "Decomposition and algorithms",
          concept:
            "Decompose a problem, recognise patterns, abstract relevant information and design an algorithm; Represent algorithms using flowcharts and pseudocode with sequence, selection and repetition.",
          vocabulary: [],
          activity:
            "Make debugging visible and positive: errors are evidence about how a program behaves.",
          practice:
            "1. Write pseudocode for a program that asks for two numbers and displays the larger. 2. What symbols do flowcharts use for start/end and for a decision?",
          answers:
            "1. INPUT a, b; IF a > b THEN OUTPUT a ELSE OUTPUT b. 2. Rounded rectangle (or oval) for start/end; diamond for a decision.",
          misconception:
            "Pseudocode is not about syntax — it is about logic; write steps in plain language first.",
        },
        {
          num: 2,
          title: "Block coding and simulation",
          concept:
            "Build interactive block-based programs using events, variables, loops, conditionals and broadcasts; Use coordinates, sensing and debugging to create a small interactive simulation or game.",
          vocabulary: [],
          practice:
            "1. Create a sprite that moves with arrow keys and stops at the edge. 2. Identify one bug in a loop that repeats forever and propose a safe fix.",
          answers:
            "1. Use event handlers for key presses, update x/y coordinates, and test edge conditions. 2. Add a stopping condition or a bounded repeat; use a step-through test to locate the logic error.",
          misconception:
            "A 'forever' loop without an exit condition is the classic bug — every loop needs a way to stop.",
        },
        {
          num: 3,
          title: "Digital systems and citizenship",
          concept:
            "Explain input-process-output, hardware/software and how data is represented in simple digital systems; Practise safe digital citizenship: privacy, respectful communication, strong passphrases and source checking.",
          vocabulary: [],
          practice:
            "1. Explain input-process-output using a digital thermometer. 2. Why should you never share your password, even with friends?",
          answers:
            "1. Input: temperature sensor reading; process: converts reading to a number; output: displayed temperature. 2. Passwords protect your accounts; sharing them lets anyone impersonate you or access private data.",
          misconception:
            "The internet is not 'the web' — the internet is the network infrastructure; the web is a service that runs on it.",
        },
      ],
      project:
        "Build a documented program that solves a real user problem. Include pseudocode, test cases, debugging notes and a short reflection on privacy or reliability.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Python basics: variables, types and operators",
          concept:
            "Use Python variables, input/output, numeric and string types, operators and type conversion.",
          vocabulary: [],
          activity:
            "Use an offline Python environment if connectivity is unreliable. Teach learners not to paste private data into public tools.",
          practice:
            "1. Write Python to calculate the mean of three entered scores. 2. Write a function is_even(n) that returns True for even integers.",
          answers:
            "1. a = float(input()); b = float(input()); c = float(input()); print((a + b + c) / 3) 2. def is_even(n): return n % 2 == 0",
          misconception:
            "input() returns a STRING — '5' + '3' gives '53', not 8; convert with int() or float() first.",
        },
        {
          num: 2,
          title: "Control flow, functions and testing",
          concept:
            "Use if/elif/else, for and while loops to solve small problems; Write and call functions with parameters and return values; use lists and simple string methods; Test programs with normal, boundary and invalid inputs; interpret error messages and trace code.",
          vocabulary: [],
          practice:
            "1. Predict the output: for i in range(2, 7, 2): print(i). 2. Why should you test a program with boundary inputs like 0 and empty lists?",
          answers:
            "1. 2, 4, 6 2. Boundary cases often reveal bugs that normal inputs hide.",
          misconception:
            "range(2, 7, 2) starts at 2, stops BEFORE 7, steps by 2 — the stop value is exclusive.",
        },
        {
          num: 3,
          title: "Binary, data and networks",
          concept:
            "Explain binary representation, file formats, data quality and simple spreadsheet analysis; Describe how devices communicate over networks and distinguish the internet, web, browser and search engine.",
          vocabulary: [],
          practice:
            "1. Convert the binary number 1011 to denary. 2. What is the difference between the internet, the web and a browser?",
          answers:
            "1. 1×8 + 0×4 + 1×2 + 1×1 = 11. 2. The internet is the global network; the web is information services on it; a browser is software used to view web pages.",
          misconception:
            "Binary place values double each position (1, 2, 4, 8...) — learners often count digits instead of weighting them.",
        },
      ],
      project:
        "Build a documented program that solves a real user problem. Include pseudocode, test cases, debugging notes and a short reflection on privacy or reliability.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Structured programming",
          concept:
            "Use nested conditionals, loops, functions, lists and dictionaries to build a multi-feature program; Apply linear search and simple sorting conceptually; compare algorithm steps and efficiency informally.",
          vocabulary: [],
          activity:
            "AI is not an authority. Require source verification, disclosure of AI assistance and protection of personal information.",
          practice:
            "1. Write a function that counts how many values in a list are above the class average. 2. When should you use a dictionary instead of a list?",
          answers:
            "1. Compute mean first, then loop through the list and increment a counter when value > mean; test empty and repeated-value lists. 2. When you need to look up values by a named key rather than a numeric index.",
          misconception:
            "Off-by-one errors are common — remember Python lists start at index 0 and range stops before the end value.",
        },
        {
          num: 2,
          title: "Data handling and networks",
          concept:
            "Read and write structured text data such as CSV; clean, validate and visualise a small dataset; Explain client-server architecture, DNS, IP addresses, encryption and multi-factor authentication at an introductory level.",
          vocabulary: [],
          practice:
            "1. Why clean a dataset before analysis? 2. What does encryption protect when data travels over a network?",
          answers:
            "1. To remove missing, duplicate or invalid values that would produce misleading conclusions. 2. It scrambles data so only authorised parties can read it, even if intercepted.",
          misconception:
            "A CSV file is just text — opening it in the wrong program or with the wrong delimiter can silently corrupt the data.",
        },
        {
          num: 3,
          title: "Projects and responsible AI",
          concept:
            "Build a small project such as a revision quiz, data dashboard or sensor logger with documentation and tests; Explain how machine-learning systems learn patterns from data; discuss bias, privacy, hallucinations and human oversight.",
          vocabulary: [],
          practice:
            "1. Describe two reasons a training dataset may produce unfair predictions. 2. Design a test plan for a quiz app including edge cases.",
          answers:
            "1. Unrepresentative samples and historical discrimination encoded in labels/features can create unequal outcomes. 2. Test zero questions, one question, invalid input, boundary scores, repeated attempts and correct/incorrect answers.",
          misconception:
            "AI outputs can be confidently wrong ('hallucinations') — always verify against reliable sources.",
        },
      ],
      project:
        "Build a documented program that solves a real user problem. Include pseudocode, test cases, debugging notes and a short reflection on privacy or reliability.",
    },
  },
  robotics: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "What robots are and how they work",
          concept:
            "Define a robot and distinguish robots, automated machines and remotely controlled devices; Identify input, processing, output and feedback in a robotic system.",
          vocabulary: [],
          activity:
            "Start with unplugged robot role-play or browser simulators when hardware is limited.",
          practice:
            "1. Explain the difference between a sensor and an actuator. 2. Describe the input-process-output cycle of a robot that avoids walls.",
          answers:
            "1. A sensor detects conditions; an actuator creates movement or another physical output. 2. Sensors detect the wall (input), the controller decides to turn (process), motors steer away (output).",
          misconception:
            "A robot is not just 'any machine' — it must sense, process and act on its environment.",
        },
        {
          num: 2,
          title: "Mechanisms and programming",
          concept:
            "Explore mechanisms including levers, wheels and axles, gears, pulleys and linkages; Program a simple robot or simulation to move, turn, repeat and respond to a basic event.",
          vocabulary: [],
          practice:
            "1. Design a robot that can move a small object from one marked zone to another. 2. Create an algorithm for a robot to move forward, turn right and repeat the route.",
          answers:
            "1. Define objective and constraints; sketch chassis, gripper and route; test and improve traction and grip. 2. Use a sequence of move-forward and turn commands; repeat only where the route pattern is consistent.",
          misconception:
            "Repeating a route blindly fails if the start position varies — real robots need sensors to know where they are.",
        },
        {
          num: 3,
          title: "Sensors and safe building",
          concept:
            "Use sensors such as touch, light or distance sensors and describe what data they provide; Follow safe construction practices: secure parts, manage cables and keep fingers clear of moving mechanisms.",
          vocabulary: [],
          practice:
            "1. What data does a distance sensor provide? 2. List three safe construction practices when building a robot.",
          answers:
            "1. Continuously varying distance measurements to nearby objects. 2. Secure all parts, manage cables away from moving parts, and keep fingers clear of mechanisms while testing.",
          misconception:
            "Sensors measure the world imperfectly — readings vary with surface, lighting and distance, so calibrate them.",
        },
      ],
      project:
        "Prototype a robot or simulated control system for a defined task. Submit a labelled system diagram, code/logic, test data and iteration log.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Circuits, LEDs and resistors",
          concept:
            "Identify voltage sources, conductors, insulators, switches, LEDs and resistors in low-voltage circuits; Explain the role of resistors and polarity; assemble a safe LED circuit using a suitable resistor.",
          vocabulary: [],
          activity:
            "Use only approved low-voltage supplies; never connect classroom circuits to mains electricity.",
          practice:
            "1. Why should an LED not normally be connected directly across a battery? 2. What is the role of a resistor in an LED circuit?",
          answers:
            "1. Excess current may damage the LED; a current-limiting resistor is required. 2. It limits current to a safe value for the LED.",
          misconception:
            "LEDs are polarised — they only work when connected the correct way round; reversing them stops current flow.",
        },
        {
          num: 2,
          title: "Sensors, thresholds and feedback",
          concept:
            "Read sensor values and use thresholds to make a robot respond to light, obstacles or line markings; Explain open-loop and closed-loop control; describe feedback using a thermostat or line-following robot.",
          vocabulary: [],
          practice:
            "1. A robot should stop when an obstacle is closer than 15 cm. Write the decision logic. 2. Compare open-loop and closed-loop control in a line-following robot.",
          answers:
            "1. IF distance < 15 cm THEN stop ELSE move forward; include repeated sensor readings. 2. Open-loop follows preset commands without checking position; closed-loop reads sensors and corrects its path.",
          misconception:
            "Open-loop control cannot correct errors — it just repeats commands regardless of what actually happened.",
        },
        {
          num: 3,
          title: "Motors, drivers and documentation",
          concept:
            "Use motors, motor drivers and gear ratios to control speed and torque conceptually; Document builds with labelled circuit diagrams, code comments and test logs.",
          vocabulary: [],
          practice:
            "1. What does a motor driver do? 2. Why document builds with labelled circuit diagrams and test logs?",
          answers:
            "1. It switches and controls motor current safely so the controller's signals can drive the motor. 2. Documentation lets others reproduce, debug and improve the design.",
          misconception:
            "Gear ratios trade speed for torque — a reduction gearbox slows output but increases turning force.",
        },
      ],
      project:
        "Prototype a robot or simulated control system for a defined task. Submit a labelled system diagram, code/logic, test data and iteration log.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Autonomous behaviour design",
          concept:
            "Integrate multiple sensors and actuators into a robot that performs a defined task autonomously; Use state diagrams or flowcharts to design behaviour for start, search, detect, act and recover states.",
          vocabulary: [],
          activity:
            "Assess engineering process as well as the final robot. Require evidence of iteration rather than rewarding expensive hardware.",
          practice:
            "1. Design a robot that follows a line and stops at a marked station; identify at least four test cases. 2. Why use a state diagram for robot behaviour?",
          answers:
            "1. Test straight, curved, broken and intersecting lines plus varying light; record completion rate and time. 2. It makes states and transitions explicit, so logic can be checked before coding.",
          misconception:
            "Autonomy is not 'the robot thinks' — it is a loop of sense-decide-act repeated reliably.",
        },
        {
          num: 2,
          title: "Calibration, control and mechanisms",
          concept:
            "Calibrate sensors, choose thresholds and evaluate reliability across different surfaces and lighting conditions; Apply proportional or rule-based control ideas to reduce oscillation and improve movement accuracy; Investigate gear ratios, torque, friction, centre of mass and structural stability in robot design.",
          vocabulary: [],
          practice:
            "1. A motor turns 120 rpm through a 3:1 reduction gearbox. Estimate output speed and explain the trade-off. 2. Propose metrics to compare two obstacle-avoidance designs.",
          answers:
            "1. Output speed 40 rpm; ideal torque increases by about 3 times, ignoring losses. 2. Use collision count, successful completion rate, time, path length and recovery frequency.",
          misconception:
            "Gear reduction trades SPEED for TORQUE — output rpm drops while turning force rises.",
        },
        {
          num: 3,
          title: "Iterative engineering",
          concept:
            "Conduct iterative engineering: define requirements, prototype, test quantitatively, analyse failure and refine.",
          vocabulary: [],
          practice:
            "1. Describe the iterative engineering cycle for a robot project. 2. Why evaluate the PROCESS, not just the final robot?",
          answers:
            "1. Define requirements, prototype, test quantitatively, analyse failures and refine. 2. The process evidence shows reasoning and improvement, not just whether the robot happens to work.",
          misconception:
            "A working robot on the first try is suspicious — iteration and documented failures are evidence of real engineering.",
        },
      ],
      project:
        "Prototype a robot or simulated control system for a defined task. Submit a labelled system diagram, code/logic, test data and iteration log.",
    },
  },
  engineering: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "User needs, design briefs and criteria",
          concept:
            "Identify a user need, define a design brief and list measurable success criteria and constraints.",
          vocabulary: [],
          activity:
            "Use recycled card and safe hand tools. Model safe cutting and clean-up routines.",
          practice:
            "1. Write a design brief for a pencil pot for a classmate. 2. What makes a success criterion 'measurable'?",
          answers:
            "1. Context: a student needs a stable pot that holds 10 pencils on a desk; criteria: stable, fits space, uses limited materials. 2. It can be tested with a number or clear pass/fail observation.",
          misconception:
            "A design brief is not a wish list — it states WHO needs WHAT and under which constraints.",
        },
        {
          num: 2,
          title: "Sketching, materials and structures",
          concept:
            "Sketch, label and annotate design ideas; use simple prototypes to test function; Compare material properties including strength, flexibility, conductivity, absorbency and durability; Investigate forces in structures; use triangles, folds and bracing to improve stability.",
          vocabulary: [],
          practice:
            "1. Design a bridge spanning 30 cm using a limited quantity of paper and tape. 2. Why do triangular braces often make structures more rigid?",
          answers:
            "1. Define load, span, material limit and success measure; prototype and test progressively with small masses. 2. Triangles resist shape change unless their side lengths change; rectangular frames can rack without bracing.",
          misconception:
            "More material is not always stronger — geometry (triangles, folds) often beats bulk.",
        },
        {
          num: 3,
          title: "Prototyping, tools and evaluation",
          concept:
            "Measure, mark, cut and join materials safely using age-appropriate tools and supervision; Evaluate a product against criteria and suggest evidence-based improvements.",
          vocabulary: [],
          practice:
            "1. Create a test table to compare three bridge designs. 2. Why evaluate a product against criteria rather than just 'looks good'?",
          answers:
            "1. Record design, material use, maximum load, deflection and failure location. 2. Criteria-based evaluation shows whether the product actually meets the user's need.",
          misconception:
            "Testing should measure, not just observe — 'it held' is weaker than 'it held 500 g before deflecting 2 cm'.",
        },
      ],
      project:
        "Develop a prototype for a real user need. Include a design brief, annotated sketches/CAD, materials rationale, risk assessment and test results.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Mechanisms and motion",
          concept:
            "Explain how levers, gears, pulleys and cams transfer or transform motion and force; Calculate simple gear ratios and identify driver and driven gears.",
          vocabulary: [],
          activity:
            "Emphasise that CAD dimensions and tolerances should match the available manufacturing process.",
          practice:
            "1. A 12-tooth gear drives a 36-tooth gear. Find the ratio and describe output speed and direction. 2. How does a pulley change the direction of a force?",
          answers:
            "1. Ratio 3:1 reduction; driven gear turns at one-third the speed in the opposite direction for external gears. 2. It redirects force around a wheel, letting you pull down to lift up.",
          misconception:
            "External gears rotate in OPPOSITE directions — learners often forget the direction change.",
        },
        {
          num: 2,
          title: "Technical drawing and CAD",
          concept:
            "Interpret and produce dimensioned 2D drawings using scale, orthographic views and basic tolerances; Use simple CAD to create and modify a part; understand that digital models require manufacturable dimensions.",
          vocabulary: [],
          practice:
            "1. Create front, side and top views of a simple rectangular enclosure. 2. Why must CAD dimensions match the manufacturing process?",
          answers:
            "1. Use consistent scale and show hidden/visible edges appropriately. 2. Parts must be producible — tolerances tighter than the tools allow will fail in manufacture.",
          misconception:
            "Orthographic views show the SAME object from different sides — learners mix up which view shows which face.",
        },
        {
          num: 3,
          title: "Materials selection and iteration",
          concept:
            "Select materials for a product by balancing mechanical properties, cost, availability and environmental impact; Apply iterative prototyping, user feedback and risk assessment to a designed product.",
          vocabulary: [],
          practice:
            "1. Choose a material for a reusable water-bottle carrier and justify the choice. 2. How does user feedback improve a prototype?",
          answers:
            "1. Consider strength, water resistance, cleanability, repair, local availability and end-of-life reuse. 2. It reveals real-use problems the designer did not anticipate.",
          misconception:
            "'Strongest material' is not automatically best — suitability depends on the product's purpose and constraints.",
        },
      ],
      project:
        "Develop a prototype for a real user need. Include a design brief, annotated sketches/CAD, materials rationale, risk assessment and test results.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Requirements and structural analysis",
          concept:
            "Translate a complex brief into functional and technical requirements with measurable acceptance tests; Analyse load paths, tension, compression, bending, torsion and structural failure modes.",
          vocabulary: [],
          activity:
            "Encourage locally relevant solutions and inclusive user research. Include maintenance and repair in every design review.",
          practice:
            "1. Plan a controlled test of a beam design under increasing load. 2. Name three ways a structure can fail.",
          answers:
            "1. Keep span, material, support and loading method constant; increase load in measured increments and record deflection. 2. Compression, tension and bending failures (buckling or snapping).",
          misconception:
            "A fair structural test changes ONLY the load — if span or supports also change, results are meaningless.",
        },
        {
          num: 2,
          title: "CAD, simulation and manufacturing",
          concept:
            "Use CAD constraints, assemblies and simple simulations to refine a design before manufacture; Compare manufacturing methods such as additive manufacturing, laser cutting, machining and hand fabrication.",
          vocabulary: [],
          practice:
            "1. What is the advantage of refining a design in CAD before manufacturing? 2. Compare additive manufacturing and laser cutting for making parts.",
          answers:
            "1. Virtual testing catches fit and motion problems before wasting materials. 2. Additive builds up layers for complex shapes; laser cutting slices flat profiles quickly from sheet material.",
          misconception:
            "A CAD model is not automatically manufacturable — wall thicknesses, tolerances and tool access all matter.",
        },
        {
          num: 3,
          title: "Lifecycle thinking and project management",
          concept:
            "Apply lifecycle thinking: raw materials, production energy, transport, repair, reuse and disposal; Manage a team engineering project with roles, schedule, design reviews, testing data and a final technical report.",
          vocabulary: [],
          practice:
            "1. Design a low-cost rainwater collection system for a school block; state constraints and performance measures. 2. Explain why the lowest purchase price may not mean the lowest lifecycle cost.",
          answers:
            "1. Measure roof catchment area, rainfall assumptions, storage need, filtration and overflow; test flow rate and leakage. 2. Maintenance, energy, durability, replacement parts, transport and disposal also contribute to total cost.",
          misconception:
            "Lifecycle cost includes everything — purchase price is only the first of many costs.",
        },
      ],
      project:
        "Develop a prototype for a real user need. Include a design brief, annotated sketches/CAD, materials rationale, risk assessment and test results.",
    },
  },
  earth_environment: {
    "6": {
      lessons: [
        {
          num: 1,
          title: "Earth's interacting systems and rocks",
          concept:
            "Describe Earth's major interacting systems: geosphere, hydrosphere, atmosphere and biosphere; Identify common rocks and relate observable properties to formation processes at an introductory level.",
          vocabulary: [],
          activity:
            "Use local rainfall, soils and landforms as case studies; distinguish observations from explanations.",
          practice:
            "1. Name Earth's four major interacting systems. 2. How do observable properties help identify a rock type?",
          answers:
            "1. Geosphere, hydrosphere, atmosphere and biosphere. 2. Properties like colour, texture, grain size and hardness give clues about how the rock formed.",
          misconception:
            "The geosphere is not just 'rocks' — it includes soil, sediments and everything below the surface.",
        },
        {
          num: 2,
          title: "Water cycle, weather and soil",
          concept:
            "Explain the water cycle and investigate evaporation, condensation, precipitation and collection; Distinguish weather from climate; record local weather observations and identify patterns; Explain soil as a mixture of mineral particles, organic matter, water and air; investigate soil properties.",
          vocabulary: [],
          practice:
            "1. Explain how water moves from a lake to clouds and back to land. 2. Why can two soils drain water at different rates?",
          answers:
            "1. Solar energy drives evaporation; water vapour cools and condenses, then precipitation returns water to Earth's surface. 2. Particle size, structure, organic matter and compaction affect pore spaces and drainage.",
          misconception:
            "Weather is not climate — weather is today's conditions; climate is the long-term pattern.",
        },
        {
          num: 3,
          title: "Renewable and non-renewable resources",
          concept:
            "Identify renewable and non-renewable resources and propose responsible everyday use.",
          vocabulary: [],
          practice:
            "1. Give two examples each of renewable and non-renewable resources. 2. Why does 'renewable' still require responsible use?",
          answers:
            "1. Renewable: solar, wind, forests (managed). Non-renewable: coal, oil, natural gas. 2. Resources can be depleted faster than they regenerate if demand is unmanaged.",
          misconception:
            "'Renewable' does not mean 'unlimited' — a forest is renewable only if trees regrow faster than they are cut.",
        },
      ],
      project:
        "Complete a local environmental investigation using a defined question, sampling plan, data display, limitations and practical recommendations.",
    },
    "7": {
      lessons: [
        {
          num: 1,
          title: "Rock formation and landscape change",
          concept:
            "Explain rock formation through igneous, sedimentary and metamorphic processes and model the rock cycle; Describe weathering, erosion, transport and deposition and relate them to landscape change.",
          vocabulary: [],
          activity:
            "Teach climate science using multiple evidence sources and distinguish short-term weather variability from long-term trends.",
          practice:
            "1. Compare weathering and erosion using a local landscape example. 2. Arrange these in the rock cycle: sediment, igneous rock, metamorphic rock.",
          answers:
            "1. Weathering breaks rock down in place; erosion moves material by water, wind, ice or gravity. 2. Igneous rock weathers to sediment, which can become sedimentary rock, which can become metamorphic rock under heat and pressure.",
          misconception:
            "Weathering and erosion are a pair but different — weathering breaks down; erosion carries away.",
        },
        {
          num: 2,
          title: "Plate tectonics and climate",
          concept:
            "Explain plate tectonics and connect plate boundaries to earthquakes, volcanoes and mountain building; Interpret weather maps and explain factors influencing temperature, rainfall and wind; Distinguish natural greenhouse effect from human-enhanced warming; interpret simple climate evidence.",
          vocabulary: [],
          practice:
            "1. Explain why many earthquakes and volcanoes occur near plate boundaries. 2. Give two lines of evidence used to study long-term climate change.",
          answers:
            "1. Plate motion concentrates stress and melting at boundaries, producing earthquakes and volcanic activity in many regions. 2. Instrumental temperature records, ice cores, tree rings and other proxy records provide complementary evidence.",
          misconception:
            "The greenhouse effect is NATURAL and necessary — the concern is the ENHANCED effect from extra greenhouse gases.",
        },
        {
          num: 3,
          title: "Freshwater systems and water conservation",
          concept:
            "Investigate freshwater systems, watersheds, pollution pathways and water conservation.",
          vocabulary: [],
          practice:
            "1. How can pollution in one part of a watershed affect people downstream? 2. Give two ways to conserve freshwater.",
          answers:
            "1. Water flows downhill and downstream, carrying pollutants to communities and ecosystems below. 2. Fix leaking taps, reuse greywater for plants, and avoid littering near water sources.",
          misconception:
            "A watershed connects everyone — upstream actions affect downstream users.",
        },
      ],
      project:
        "Complete a local environmental investigation using a defined question, sampling plan, data display, limitations and practical recommendations.",
    },
    "8": {
      lessons: [
        {
          num: 1,
          title: "Ecosystems, carbon and climate risk",
          concept:
            "Analyse energy flow and matter cycling in ecosystems and connect land use to ecosystem services; Explain carbon cycling and how fossil-fuel combustion and deforestation alter atmospheric carbon dioxide; Assess climate risks and adaptation strategies for communities, infrastructure, agriculture and ecosystems.",
          vocabulary: [],
          activity:
            "Use place-based projects without presenting local communities as helpless. Include indigenous and community knowledge alongside scientific evidence.",
          practice:
            "1. A community experiences more intense rainfall. Identify three factors that could increase flood risk and one adaptation for each. 2. Explain how deforestation can affect both the carbon cycle and local water cycle.",
          answers:
            "1. Risk depends on hazard, exposure and vulnerability; options include drainage maintenance, floodplain planning, early warnings and permeable surfaces. 2. Less carbon is stored in vegetation and soils; runoff may increase and evapotranspiration may decrease.",
          misconception:
            "A hazard is not a disaster — risk depends on hazard × exposure × vulnerability.",
        },
        {
          num: 2,
          title: "Natural hazards and water quality",
          concept:
            "Investigate natural hazards including floods, droughts, landslides, earthquakes and volcanic eruptions; distinguish hazard and risk; Evaluate water quality indicators and design a responsible sampling and reporting plan.",
          vocabulary: [],
          practice:
            "1. Distinguish between a hazard and a risk. 2. What makes a water-quality sampling plan 'responsible'?",
          answers:
            "1. A hazard is the dangerous event (flood, quake); risk is the likelihood of harm to people and property. 2. It uses defined locations, repeated samples, safe handling and transparent reporting.",
          misconception:
            "Clear water is not necessarily safe water — some pollutants are invisible, so test rather than assume.",
        },
        {
          num: 3,
          title: "Data-driven sustainability",
          concept:
            "Use data to compare waste, energy or water interventions and communicate evidence-based recommendations.",
          vocabulary: [],
          practice:
            "1. Design a school waste audit with measurable indicators. 2. Why compare interventions 'before and after' rather than judging from one snapshot?",
          answers:
            "1. Measure mass/volume by waste category over a defined period; record sample days, participation and contamination; compare before/after. 2. A single snapshot cannot show whether an intervention actually changed behaviour.",
          misconception:
            "Audit data must define its period and categories — 'we produce lots of waste' is not measurable.",
        },
      ],
      project:
        "Complete a local environmental investigation using a defined question, sampling plan, data display, limitations and practical recommendations.",
    },
  },
};

export const getStemLessonsV3 = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
): StemGradeLessons | undefined => {
  const map = STEM_LESSONS_V3[courseSlug as StemCourseSlug];
  return map?.[gradeId];
};
