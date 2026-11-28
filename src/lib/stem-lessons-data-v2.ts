import type { StemCourseSlug, StemGradeId } from "./stem-pathway-data.ts";
import type { StemGradeLessons, StemLessonMap } from "./stem-lessons-data.ts";

/** Authored Grades 3-5 detailed lessons transcribed from Akademik STEM Volume 2. */
export const STEM_LESSONS_V2: Record<StemCourseSlug, StemLessonMap> = {
  mathematics: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Place value, rounding and estimation",
          intentions:
            "Read, partition, compare and round numbers to 10,000; estimate to check calculations.",
          concept:
            "A digit's value depends on position. In 6,482, the digits represent 6,000, 400, 80 and 2. Expanded form makes this explicit. To round to the nearest hundred, inspect the tens digit: 0-4 rounds down; 5-9 rounds up. Estimation provides a reasonableness check before exact calculation.",
          vocabulary: [
            "place value",
            "digit",
            "expanded form",
            "rounding",
            "estimate",
          ],
          workedExample:
            "3,764 rounds to 3,800 because the tens digit is 6. Estimate 3,764 + 2,138 as 3,800 + 2,100 = 5,900.",
          activity:
            "Build 4,306 with place-value cards. Explain the zero placeholder. Round four numbers to nearest 10, 100 and 1,000.",
          practice:
            "1) Expand 8,052. 2) Compare 5,908 and 5,890. 3) Round 7,649 to nearest 100. 4) Estimate 398 + 612.",
          answers:
            "1) 8,000 + 50 + 2. 2) 5,908. 3) 7,600. 4) About 1,000; exact sum 1,010.",
          misconception:
            "Zero holds a place; it does not erase the value of other digits. Ask learners to explain every digit's value.",
          extension:
            "Create greatest and least four-digit numbers from four chosen digits; justify the arrangement.",
        },
        {
          num: 2,
          title: "Multiplication, division and remainders",
          intentions:
            "Represent multiplication with groups and arrays; use inverse facts; interpret remainders in context.",
          concept:
            "Multiplication describes equal groups and scaling. Division reverses multiplication. A remainder is the amount left after complete equal groups are made. Context determines what to do with it: a remainder may be left over, shared fractionally or require rounding up when counting vehicles.",
          vocabulary: [
            "factor",
            "product",
            "quotient",
            "dividend",
            "divisor",
            "remainder",
          ],
          workedExample:
            "156 ÷ 6 = 26 because 6 × 20 = 120 and 6 × 6 = 36; check 26 × 6 = 156.",
          activity:
            "Build arrays for 4 × 7 and 7 × 4. Solve a sharing problem and a transport problem, comparing how the remainder is interpreted.",
          practice:
            "1) 8 × 7. 2) 63 ÷ 9. 3) Pack 29 biscuits in boxes of 6. 4) Minibuses hold 8; transport 35 learners.",
          answers: "1) 56. 2) 7. 3) 4 full boxes, 5 remain. 4) 5 minibuses.",
          misconception:
            "Division is not always exact. Require a contextual sentence interpreting the remainder.",
          extension:
            "Write two stories for 41 ÷ 5 where the remainder is treated differently.",
        },
        {
          num: 3,
          title: "Fractions as numbers",
          intentions:
            "Represent fractions as equal parts and points on number lines; identify equivalence; compare fractions.",
          concept:
            "A fraction names equal parts of a whole or quantity. The denominator tells how many equal parts form the whole; the numerator counts selected parts. Equivalent fractions name the same amount. Multiply or divide numerator and denominator by the same non-zero number to create an equivalent fraction.",
          vocabulary: [
            "numerator",
            "denominator",
            "unit fraction",
            "equivalent",
            "simplify",
          ],
          workedExample:
            "3/4 = 6/8. Compare 3/4 and 5/8 by renaming 3/4 as 6/8; therefore 3/4 is greater.",
          activity:
            "Fold equal paper strips into halves, quarters and eighths. Align lengths and place fractions on a 0-1 number line.",
          practice:
            "1) Give two fractions equivalent to 2/3. 2) Compare 4/5 and 7/10. 3) Calculate 2/7 + 3/7.",
          answers: "1) e.g. 4/6 and 6/9. 2) 4/5 > 7/10. 3) 5/7.",
          misconception:
            "Fractions must describe equal-sized parts of the same whole. Use visual models to correct denominator-only comparisons.",
          extension:
            "Find three different pairs of fractions with the same sum using a fraction wall.",
        },
      ],
      project:
        "Plan a mini-market: price list, totals, change, estimation and a class-choice data display. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Fractions: equivalence and operations",
          intentions:
            "Compare and simplify fractions; add and subtract fractions with related denominators; solve contextual problems.",
          concept:
            "Equivalent fractions preserve value when numerator and denominator are multiplied or divided by the same non-zero number. Fractions with equal denominators can be added by adding numerators. For unlike denominators, rename using a common denominator before operating. Always check whether the answer is sensible relative to one whole.",
          vocabulary: [
            "common denominator",
            "equivalent",
            "simplify",
            "mixed number",
          ],
          workedExample: "2/3 + 1/6 = 4/6 + 1/6 = 5/6.",
          activity:
            "Use fraction strips to model 1/2 + 1/4. Then record the same calculation symbolically and explain why denominators must refer to equal-sized parts.",
          practice:
            "1) 3/8 + 2/8. 2) 5/6 - 1/3. 3) Simplify 12/18. 4) A 1/2-metre ribbon is joined to 1/4 metre. Find total length.",
          answers: "1) 5/8. 2) 3/6 = 1/2. 3) 2/3. 4) 3/4 m.",
          misconception:
            "Do not add denominators. Rename fractions so the parts are the same size.",
          extension:
            "Create a recipe scaled to half or double its original quantities using fractions.",
        },
        {
          num: 2,
          title: "Measurement, perimeter and area",
          intentions:
            "Convert metric units; calculate perimeter and rectangular area; distinguish linear and square units.",
          concept:
            "Perimeter is the distance around a shape; area is the surface covered. For a rectangle, P = 2l + 2w and A = l × w. Perimeter uses linear units such as cm; area uses square units such as cm². Metric conversions use powers of ten.",
          vocabulary: [
            "perimeter",
            "area",
            "length",
            "width",
            "square unit",
            "convert",
          ],
          workedExample: "For l=8 cm and w=5 cm, P=26 cm and A = 40 cm².",
          activity:
            "Measure objects, outline rectangles on grid paper and count square centimetres. Compare shapes with equal perimeter but different area.",
          practice:
            "1) Convert 3.4 m to cm. 2) Perimeter of a 9 cm × 4 cm rectangle. 3) Area of same rectangle. 4) Why cm²?",
          answers:
            "1) 340 cm. 2) 26 cm. 3) 36 cm². 4) It measures square units covering a surface.",
          misconception:
            "Perimeter and area are different attributes. Colour the boundary and shade the interior separately.",
          extension:
            "Find two rectangles with perimeter 24 cm and compare their areas.",
        },
        {
          num: 3,
          title: "Angles, coordinates and polygons",
          intentions:
            "Classify angles; plot first-quadrant coordinates; describe and classify polygons by properties.",
          concept:
            "Coordinates are ordered pairs (x,y): move horizontally then vertically from the origin. Acute angles are below 90°, right angles equal 90°, obtuse angles lie between 90° and 180°, and straight angles equal 180°. Polygons are closed shapes with straight sides; classification uses side, angle and parallel-line properties.",
          vocabulary: [
            "coordinate",
            "axis",
            "origin",
            "acute",
            "obtuse",
            "polygon",
            "parallel",
            "perpendicular",
          ],
          workedExample:
            "Point (2,3) is 2 units right and 3 units up. 125° is obtuse.",
          activity:
            "Create a floor coordinate grid. Learners plot points and use angle cards or protractors to classify turns.",
          practice:
            "1) Plot (4,2). 2) Classify 35°, 90°, 145°. 3) Give two square properties. 4) Why is a rectangle a quadrilateral?",
          answers:
            "1) Correct plotted point. 2) Acute, right, obtuse. 3) Four equal sides and four right angles. 4) It has four straight sides.",
          misconception:
            "A square also meets the definition of a rectangle. Shape categories can overlap.",
          extension:
            "Draw a polygon on a coordinate grid and write instructions for another learner to reproduce it.",
        },
      ],
      project:
        "Design a playground on grid paper using scale, coordinates, perimeter, area and fractions. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Decimals, fractions and percentages",
          intentions:
            "Compare decimals to thousandths; connect decimal, fraction and percentage forms; calculate benchmark percentages.",
          concept:
            "Decimal place value extends to tenths, hundredths and thousandths. Percent means per hundred. Convert between forms to calculate: 25% = 1/4 = 0.25. Benchmarks such as 10%, 25%, 50% and 75% support mental calculation.",
          vocabulary: [
            "decimal",
            "thousandth",
            "percent",
            "equivalent",
            "benchmark",
          ],
          workedExample: "25% of 80 = one quarter of 80 = 20.",
          activity:
            "Shade percentages on a 100-square grid. Compare 0.6, 0.56 and 0.605 by aligning place values.",
          practice:
            "1) Write 0.37 as fraction/percent. 2) Order 0.7, 0.07, 0.707. 3) Find 10% of 250. 4) Find 20% of 60.",
          answers: "1) 37/100 and 37%. 2) 0.07, 0.7, 0.707. 3) 25. 4) 12.",
          misconception:
            "A longer decimal is not necessarily larger. Align decimal places and compare digit by digit.",
          extension:
            "Compare two discount offers on the same original price and justify the lower final price.",
        },
        {
          num: 2,
          title: "Ratio, scaling and proportional reasoning",
          intentions:
            "Use ratio language and notation; simplify ratios; scale quantities; recognise proportional relationships.",
          concept:
            "A ratio compares quantities multiplicatively. The ratio 2:3 means for every two parts of one quantity there are three parts of another. Equivalent ratios are made by multiplying or dividing both parts by the same factor. A scale factor enlarges or reduces all corresponding lengths consistently. Proportional reasoning uses a constant multiplier, not a constant difference.",
          vocabulary: [
            "ratio",
            "equivalent ratio",
            "scale factor",
            "proportion",
            "unit rate",
          ],
          workedExample:
            "If cordial and water are mixed 1:4, 2 cups cordial require 8 cups water to preserve the ratio.",
          activity:
            "Use coloured counters to model ratios. Scale a simple recipe from 2 people to 6 people and explain the multiplier.",
          practice:
            "1) Simplify 12:18. 2) Share 40 in ratio 3:5. 3) A map scale is 1 cm:5 km; what does 4 cm represent?",
          answers: "1) 2:3. 2) 15 and 25. 3) 20 km.",
          misconception:
            "A ratio is not a subtraction comparison. Both terms must be scaled by the same factor.",
          extension:
            "Design a drink recipe for 4, 10 and 16 servings and show equivalent ratios.",
        },
        {
          num: 3,
          title: "Data, averages and chance",
          intentions:
            "Organise data; select suitable charts; calculate mean, median, mode and range; describe likelihood.",
          concept:
            "A dataset contains observations. The mean is total divided by count; the median is the middle value when ordered; the mode is the most frequent; range is maximum minus minimum. Bar charts compare categories, line graphs show change over time and line plots can show distributions. Probability describes likelihood from 0 to 1 or 0% to 100%.",
          vocabulary: [
            "dataset",
            "mean",
            "median",
            "mode",
            "range",
            "probability",
            "frequency",
          ],
          workedExample:
            "For 2, 3, 3, 6, 11: mean=5, median=3, mode=3, range=9.",
          activity:
            "Collect a class dataset without names. Sort values, calculate averages and choose a chart that answers a stated question.",
          practice:
            "1) Find mean and median of 4, 5, 5, 6, 10. 2) Find range. 3) What is probability of a certain event?",
          answers: "1) Mean 6, median 5. 2) 6. 3) 1 or 100%.",
          misconception:
            "The mean is affected by extreme values; median can better represent a skewed set.",
          extension:
            "Compare two datasets with the same mean but different spreads and explain what the mean hides.",
        },
      ],
      project:
        "Analyse a survey, present suitable graphs, calculate averages and percentages, and discuss limitations. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  physics: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Forces and friction",
          intentions:
            "Explain and apply forces and friction; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Forces are pushes or pulls that can change speed, direction or shape. Friction acts between surfaces and often opposes sliding, while also providing grip.",
          vocabulary: ["force", "friction", "direction", "fair test"],
          workedExample:
            "A toy car travels less far on rough fabric than on a smooth board because friction is greater.",
          activity:
            "Test one car from the same ramp height on three surfaces. Repeat each trial and calculate a mean.",
          practice: "1) Give two effects of force. 2) Why repeat tests?",
          answers:
            "Start/stop/change motion or shape; repeats improve reliability.",
          misconception:
            "Friction is not always unwanted; it enables walking and braking.",
          extension: "Design a fair test of shoe-sole grip.",
        },
        {
          num: 2,
          title: "Light and shadows",
          intentions:
            "Explain and apply light and shadows; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "We see objects when light reaches our eyes. Luminous objects produce light; other objects reflect it. Opaque objects block light and form shadows.",
          vocabulary: [
            "luminous",
            "reflect",
            "transparent",
            "opaque",
            "shadow",
          ],
          workedExample: "The Moon is non-luminous; it reflects sunlight.",
          activity:
            "Use torch, object and screen. Move one item at a time and record shadow changes.",
          practice: "1) Is Moon luminous? 2) What causes a shadow?",
          answers: "No; blocked light creates a region receiving less light.",
          misconception: "A mirror reflects light but does not create it.",
          extension: "Draw a labelled ray model of a shadow.",
        },
        {
          num: 3,
          title: "Sound and vibration",
          intentions:
            "Explain and apply sound and vibration; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Sound begins with vibration and travels through a medium as a disturbance. Frequency relates to pitch; greater frequency generally produces higher pitch.",
          vocabulary: [
            "vibration",
            "medium",
            "frequency",
            "pitch",
            "amplitude",
          ],
          workedExample:
            "300 Hz has higher pitch than 150 Hz, if other conditions are similar.",
          activity:
            "Pluck elastic bands of different lengths/tensions. Distinguish pitch from loudness.",
          practice: "1) What produces sound? 2) Can it travel in vacuum?",
          answers: "Vibration; no.",
          misconception: "Loudness and pitch are different.",
          extension: "Make an instrument and explain how its pitch changes.",
        },
      ],
      project:
        "Write a ramp investigation report with prediction, fair method, repeated measures, table and conclusion. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Energy stores and transfers",
          intentions:
            "Explain and apply energy stores and transfers; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Energy can be described using stores such as chemical, kinetic, gravitational potential, elastic, thermal and light. It is transferred between stores and conserved; some spreads to surroundings.",
          vocabulary: [
            "energy store",
            "transfer",
            "kinetic",
            "potential",
            "conservation",
          ],
          workedExample:
            "A falling ball transfers gravitational potential energy to kinetic energy, then to sound and thermal energy on impact.",
          activity:
            "Trace energy transfers in a wind-up toy, lamp or ball ramp. Label useful and less useful transfers.",
          practice:
            "1) Identify energy store in stretched elastic. 2) Why does a lamp warm?",
          answers: "Elastic potential; some energy transfers to thermal store.",
          misconception: "Energy is not a material that is used up.",
          extension: "Compare two devices by their energy-transfer pathways.",
        },
        {
          num: 2,
          title: "Heat transfer",
          intentions:
            "Explain and apply heat transfer; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Thermal energy transfers from warmer to cooler regions by conduction, convection or radiation. Temperature is not the same as thermal energy.",
          vocabulary: [
            "conduction",
            "convection",
            "radiation",
            "temperature",
            "insulation",
          ],
          workedExample:
            "A metal spoon warms by conduction; radiation can transfer energy through a vacuum.",
          activity:
            "Compare insulation around cups of warm water. Use equal volumes and record temperatures at fixed times; adult handles warm water.",
          practice:
            "1) Which transfer crosses a vacuum? 2) Why does spoon warm?",
          answers: "Radiation; conduction.",
          misconception:
            "Do not call all thermal transfer 'heat rising'; convection occurs in fluids.",
          extension: "Graph cooling curves for two insulation materials.",
        },
        {
          num: 3,
          title: "Simple circuits",
          intentions:
            "Explain and apply simple circuits; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A closed conducting path allows current to flow. A cell provides potential difference; switches open or close the path. Conductors allow charge movement; insulators resist it.",
          vocabulary: [
            "current",
            "cell",
            "switch",
            "conductor",
            "insulator",
            "series",
          ],
          workedExample:
            "Opening a switch in a series circuit breaks the only path and the lamp turns off.",
          activity:
            "Build an approved low-voltage circuit and test sample materials in a gap. Draw a circuit diagram.",
          practice: "1) What happens when circuit opens? 2) Why coat wires?",
          answers:
            "Current stops; insulation reduces shock and short-circuit risk.",
          misconception:
            "Never use mains electricity; a cell is not an unlimited energy source.",
          extension: "Add a second lamp and predict effect of removing one.",
        },
      ],
      project:
        "Create an energy-transfer exhibit showing three devices and useful/less useful transfers. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Electricity and circuit reasoning",
          intentions:
            "Explain and apply electricity and circuit reasoning; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Current is the rate of flow of electric charge. In a series circuit the same current passes through each component; adding components changes total resistance and potential difference distribution.",
          vocabulary: [
            "current",
            "charge",
            "resistance",
            "voltage",
            "series",
            "parallel",
          ],
          workedExample:
            "In a simple series loop, one broken component interrupts the whole path.",
          activity:
            "Use a safe educational kit to compare one lamp and two lamps in series; record observations and draw symbols.",
          practice: "1) What does a switch do? 2) What is a series path?",
          answers: "Opens/closes circuit; one continuous path.",
          misconception:
            "Do not infer exact current or voltage from brightness alone.",
          extension:
            "Compare series and parallel arrangements with kit diagrams.",
        },
        {
          num: 2,
          title: "Waves and sound",
          intentions:
            "Explain and apply waves and sound; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Waves transfer energy without net transfer of matter over a full cycle. Frequency is measured in hertz; amplitude relates to energy and perceived loudness. Sound is a longitudinal mechanical wave in air.",
          vocabulary: [
            "wave",
            "frequency",
            "amplitude",
            "wavelength",
            "longitudinal",
          ],
          workedExample: "A 440 Hz tone completes 440 cycles each second.",
          activity:
            "Use a slinky or simulation to model compressions. Compare high/low frequency and large/small amplitude.",
          practice: "1) Define frequency. 2) Can sound travel in space?",
          answers: "Cycles per second; no, sound needs a medium.",
          misconception:
            "Particles oscillate around positions; they do not travel from source to listener with the sound.",
          extension:
            "Explain how frequency and amplitude differ using a labelled wave sketch.",
        },
        {
          num: 3,
          title: "Forces, mass and gravity",
          intentions:
            "Explain and apply forces, mass and gravity; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Mass measures amount of matter and is measured in kilograms; weight is gravitational force, W=mg. Resultant force determines acceleration; balanced forces give no acceleration.",
          vocabulary: [
            "mass",
            "weight",
            "gravity",
            "resultant force",
            "acceleration",
          ],
          workedExample:
            "For a 2 kg mass on Earth, weight is approximately 2 × 9.8 = 19.6 N.",
          activity:
            "Use spring balances and masses. Distinguish mass in kg from weight in N; model balanced and unbalanced forces.",
          practice:
            "1) Calculate weight of 5 kg using g=10 N/kg. 2) What if resultant force is zero?",
          answers:
            "50 N; no acceleration (object may be at rest or move at constant velocity).",
          misconception: "Mass and weight are not interchangeable.",
          extension:
            "Investigate how a trolley's acceleration changes with pulling force while keeping mass constant.",
        },
      ],
      project:
        "Design a low-voltage circuit with diagram, test record and safety review. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  chemistry: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "States of matter",
          intentions:
            "Explain and apply states of matter; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Particles in solids are close and vibrate in place; liquid particles remain close but move past each other; gas particles are far apart and move freely.",
          vocabulary: ["particle", "solid", "liquid", "gas", "compress"],
          workedExample:
            "Gas in a sealed syringe compresses more easily than water because gas particles are far apart.",
          activity:
            "Compare sealed syringes with air and water; draw particle models.",
          practice: "1) Which state compresses most? 2) Why does liquid flow?",
          answers: "Gas; particles move past one another.",
          misconception:
            "Particles themselves do not expand to fill a container.",
          extension: "Explain why gas spreads through a room.",
        },
        {
          num: 2,
          title: "Mixtures and separation",
          intentions:
            "Explain and apply mixtures and separation; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Mixtures contain substances physically combined. Sieving separates different-sized solids; filtration separates insoluble solids; evaporation can recover dissolved solids.",
          vocabulary: [
            "mixture",
            "solution",
            "solute",
            "solvent",
            "filtration",
            "residue",
          ],
          workedExample:
            "Filter sand-water: sand stays as residue, water passes through. Salt solution requires evaporation to recover salt.",
          activity:
            "Select separation methods for pebbles/sand, sand/water and salt/water.",
          practice:
            "1) What separates sand from water? 2) Why not dissolved salt?",
          answers:
            "Filtration; dissolved particles pass through filter with water.",
          misconception: "Dissolving is not melting.",
          extension:
            "Plan a sequence to separate a mixture of pebbles, sand and salt.",
        },
        {
          num: 3,
          title: "Materials and properties",
          intentions:
            "Explain and apply materials and properties; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Materials are selected by observable properties such as hardness, flexibility, absorbency, strength and conductivity. The best choice depends on the purpose.",
          vocabulary: [
            "property",
            "absorbent",
            "flexible",
            "durable",
            "conductor",
          ],
          workedExample:
            "A raincoat needs water resistance; a saucepan base needs suitable heat conduction and a safe handle.",
          activity:
            "Test sample materials for water absorption and flexibility using equal sample sizes and recorded observations.",
          practice:
            "1) What property suits a raincoat? 2) Why is one material not best for everything?",
          answers:
            "Water resistance; different tasks need different properties.",
          misconception:
            "Object use alone does not reveal all material properties.",
          extension:
            "Create a material recommendation matrix for a lunch container.",
        },
      ],
      project:
        "Separate a safe mixture and explain why each method works. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Atoms, elements and compounds",
          intentions:
            "Explain and apply atoms, elements and compounds; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "An atom is the smallest unit retaining an element's identity in ordinary reactions. Elements contain one type of atom; compounds contain different elements chemically bonded in fixed proportions; mixtures are physically combined.",
          vocabulary: ["atom", "element", "compound", "molecule", "formula"],
          workedExample:
            "H₂O contains two hydrogen atoms and one oxygen atom; O₂ is a molecule of an element.",
          activity:
            "Model formulas with coloured counters and distinguish bonded groups from mixtures.",
          practice:
            "1) Is O₂ an element or compound? 2) How many atoms in CO₂?",
          answers: "Element; three.",
          misconception:
            "A molecule is not always a compound; O₂ is a molecule of an element.",
          extension: "Model CHs and NHs and explain each formula.",
        },
        {
          num: 2,
          title: "Physical and chemical changes",
          intentions:
            "Explain and apply physical and chemical changes; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Physical changes alter state or form without making a new substance. Chemical reactions rearrange atoms to form new substances. In a closed system total mass is conserved.",
          vocabulary: [
            "reactant",
            "product",
            "physical change",
            "chemical reaction",
            "conservation",
          ],
          workedExample:
            "Melting ice is physical; rusting iron is chemical because a new substance forms.",
          activity:
            "Compare ice melting, paper tearing and a teacher-led safe reaction. Identify evidence and limitations.",
          practice:
            "1) Is melting wax physical? 2) Why mass conserved in closed system?",
          answers:
            "Physical; atoms rearrange rather than being created or destroyed.",
          misconception:
            "Bubbles alone do not prove a reaction; boiling also makes bubbles.",
          extension: "Write claim-evidence-reasoning about an observed change.",
        },
        {
          num: 3,
          title: "Separating and purifying",
          intentions:
            "Explain and apply separating and purifying; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Separation relies on differences in physical properties such as particle size, solubility, boiling point and magnetism. A method must match the mixture.",
          vocabulary: [
            "solubility",
            "filtration",
            "evaporation",
            "magnetism",
            "distillation",
          ],
          workedExample:
            "A magnet removes iron filings from sand; filtration removes insoluble sand from water.",
          activity:
            "Plan a multi-stage separation for a safe simulated mixture; explain the property used at each step.",
          practice:
            "1) How separate iron from sand? 2) How recover dissolved salt?",
          answers: "Magnet; evaporation/crystallisation.",
          misconception: "Filtering does not remove dissolved substances.",
          extension:
            "Compare the strengths and limitations of two separation methods.",
        },
      ],
      project:
        "Build a particle-model exhibition comparing elements, compounds, mixtures and changes. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Acids, alkalis and pH",
          intentions:
            "Explain and apply acids, alkalis and ph; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Acids and alkalis show characteristic behaviour. pH below 7 is acidic, 7 neutral and above 7 alkaline in the familiar school scale. Indicators change colour; universal indicator estimates pH.",
          vocabulary: [
            "acid",
            "alkali",
            "neutral",
            "indicator",
            "pH",
            "corrosive",
          ],
          workedExample: "pH 3 acidic; pH 7 neutral; pH 11 alkaline.",
          activity:
            "Use teacher-prepared dilute samples and pH paper with eye protection. Never taste unknown liquids.",
          practice: "1) Classify pH 2, 7, 10. 2) What does indicator show?",
          answers: "Acidic, neutral, alkaline; approximate pH range.",
          misconception: "Neutral does not mean harmless; pH is logarithmic.",
          extension:
            "Present an indicator results table with safe handling notes.",
        },
        {
          num: 2,
          title: "Chemical reactions and equations",
          intentions:
            "Explain and apply chemical reactions and equations; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Chemical reactions rearrange atoms. Word equations name reactants and products; symbol equations use formulae and must be balanced to conserve atoms.",
          vocabulary: [
            "reactant",
            "product",
            "equation",
            "coefficient",
            "conservation",
          ],
          workedExample:
            "Hydrogen + oxygen water; balanced symbol equation 2H₂ + O₂ → 2H₂O.",
          activity:
            "Use particle counters to balance simple equations by counting each type of atom on both sides.",
          practice:
            "1) What must be equal in a balanced equation? 2) Balance H₂ + O₂ → H₂O.",
          answers: "Number of each atom; 2H₂ + O₂ → 2H₂O.",
          misconception:
            "Changing a subscript changes the substance; balance using coefficients only.",
          extension: "Balance three simple equations and explain conservation.",
        },
        {
          num: 3,
          title: "Materials, polymers and sustainability",
          intentions:
            "Explain and apply materials, polymers and sustainability; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Materials have structures and properties that influence use. Polymers are long-chain molecules; many plastics are polymers. Design choices consider durability, repair, reuse, recycling and life-cycle impacts.",
          vocabulary: [
            "polymer",
            "plastic",
            "composite",
            "lifecycle",
            "reuse",
            "recycle",
          ],
          workedExample:
            "A durable reusable container may reduce single-use waste if it is used repeatedly and properly managed at end of life.",
          activity:
            "Audit packaging types and compare durability, reusability and local recycling availability.",
          practice: "1) What is a polymer? 2) Why does lifecycle matter?",
          answers:
            "Long-chain molecule; impacts occur in extraction, production, use and disposal.",
          misconception:
            "Recyclable does not mean actually recycled in every local system.",
          extension:
            "Recommend a packaging redesign with evidence and trade-offs.",
        },
      ],
      project:
        "Prepare a supervised indicator investigation report with pH observations and risk controls. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  biology: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Plant structure and photosynthesis",
          intentions:
            "Explain and apply plant structure and photosynthesis; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Roots anchor and absorb water; stems support and transport; leaves capture light. Photosynthesis uses light energy to convert carbon dioxide and water into glucose, releasing oxygen.",
          vocabulary: [
            "root",
            "stem",
            "leaf",
            "chlorophyll",
            "photosynthesis",
            "glucose",
          ],
          workedExample:
            "Carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll.",
          activity:
            "Label a plant and compare teacher-prepared growth records under different light conditions.",
          practice:
            "1) Which part absorbs water? 2) What are photosynthesis inputs?",
          answers: "Roots; carbon dioxide and water.",
          misconception: "Plants do not obtain their food by eating soil.",
          extension:
            "Plan a fair test of one factor affecting seedling growth.",
        },
        {
          num: 2,
          title: "Food chains and habitats",
          intentions:
            "Explain and apply food chains and habitats; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Habitats provide food, water, shelter and conditions. Producers make food; consumers eat organisms; decomposers break down dead matter. Arrows show energy transfer.",
          vocabulary: [
            "habitat",
            "producer",
            "consumer",
            "predator",
            "prey",
            "decomposer",
          ],
          workedExample:
            "Grass grasshopper frog: energy passes from grass to grasshopper to frog.",
          activity:
            "Observe a garden or photo habitat and construct linked food chains.",
          practice:
            "1) Identify producer in grass-rabbit-fox. 2) What do decomposers do?",
          answers: "Grass; break down dead matter and recycle nutrients.",
          misconception:
            "Food chains are simplified; food webs show multiple feeding links.",
          extension:
            "Predict two effects of removing one species from a food web.",
        },
        {
          num: 3,
          title: "Human health and nutrition",
          intentions:
            "Explain and apply human health and nutrition; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A balanced diet provides energy and nutrients. Carbohydrates, fats and proteins have different roles; vitamins, minerals, fibre and water support body functions. Health also depends on activity, sleep and environment.",
          vocabulary: [
            "nutrient",
            "carbohydrate",
            "protein",
            "fat",
            "fibre",
            "hydration",
          ],
          workedExample:
            "A varied meal may combine a starchy food, protein source, vegetables or fruit and water.",
          activity:
            "Use food-label examples to identify nutrients; design a balanced meal without moralising foods or body size.",
          practice: "1) Name a role of protein. 2) Why is fibre useful?",
          answers: "Growth and repair; supports digestive health.",
          misconception:
            "No single food supplies every nutrient in ideal amounts.",
          extension: "Compare two meal plans for variety and explain choices.",
        },
      ],
      project:
        "Create a habitat field guide with organisms, food chains and conservation recommendation. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Digestion and circulation",
          intentions:
            "Explain and apply digestion and circulation; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Digestion breaks large food molecules into smaller soluble molecules. Most nutrient absorption occurs in the small intestine; blood transports absorbed nutrients. The heart pumps blood through vessels.",
          vocabulary: [
            "digestion",
            "enzyme",
            "absorption",
            "small intestine",
            "heart",
            "artery",
            "vein",
          ],
          workedExample:
            "Food pathway: mouth oesophagus stomach small intestine large intestine. Nutrients cross the small intestine wall.",
          activity:
            "Label digestive organs and model how folded villi increase surface area.",
          practice: "1) Where most absorption? 2) What does heart do?",
          answers: "Small intestine; pumps blood.",
          misconception: "Digestion and absorption are different processes.",
          extension: "Explain how glucose reaches body cells after a meal.",
        },
        {
          num: 2,
          title: "Cells and organisation",
          intentions:
            "Explain and apply cells and organisation; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Cells are basic units of life. Plant and animal cells share membrane, cytoplasm and nucleus; plant cells typically have cell wall, vacuole and chloroplasts in photosynthetic tissues. Cells form tissues, organs and systems.",
          vocabulary: [
            "cell",
            "membrane",
            "cytoplasm",
            "nucleus",
            "tissue",
            "organ",
            "organ system",
          ],
          workedExample:
            "Root hair cells have extensions that increase surface area for absorption.",
          activity:
            "Observe micrographs or slides; draw and label cells and link specialised structures to functions.",
          practice:
            "1) Name three shared cell structures. 2) How does root hair shape help?",
          answers: "Membrane, cytoplasm, nucleus; increased surface area.",
          misconception:
            "Drawings should show structures and functions, not decorative organelles.",
          extension: "Compare three specialised cells and their adaptations.",
        },
        {
          num: 3,
          title: "Ecosystems and adaptation",
          intentions:
            "Explain and apply ecosystems and adaptation; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "An ecosystem includes organisms and their non-living environment. Adaptations can be structural, behavioural or physiological. Biodiversity is variety of life at genetic, species and ecosystem levels.",
          vocabulary: [
            "ecosystem",
            "adaptation",
            "biodiversity",
            "structural",
            "behavioural",
            "conservation",
          ],
          workedExample:
            "A cactus stores water in its stem and has reduced leaves/spines that reduce water loss.",
          activity:
            "Compare desert, polar and aquatic organisms; match features to environmental challenges.",
          practice:
            "1) Define biodiversity. 2) Give cactus adaptation. 3) Name a threat.",
          answers:
            "Variety of life; water-storing stem/reduced leaves; habitat loss or pollution.",
          misconception:
            "Individuals do not evolve a new inherited adaptation because they need one.",
          extension: "Design a repeatable school biodiversity survey.",
        },
      ],
      project:
        "Explain digestion, absorption and circulation with labelled diagrams. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Inheritance and variation",
          intentions:
            "Explain and apply inheritance and variation; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Variation describes differences within a species. Genes are sections of DNA; chromosomes carry genetic information. Traits may be inherited, environmental or influenced by both.",
          vocabulary: [
            "variation",
            "gene",
            "DNA",
            "chromosome",
            "inherited",
            "environmental",
          ],
          workedExample:
            "Height is influenced by genes and environment; a learned language is environmental.",
          activity:
            "Classify examples of variation and discuss why many characteristics have multiple influences.",
          practice:
            "1) What is a gene? 2) Give an environmental influence on a trait.",
          answers:
            "Section of DNA influencing a characteristic; nutrition, training or sunlight exposure (depending on trait).",
          misconception:
            "Avoid labelling complex traits as purely genetic or purely environmental.",
          extension:
            "Create a table of inherited, environmental and mixed influences.",
        },
        {
          num: 2,
          title: "Natural selection",
          intentions:
            "Explain and apply natural selection; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Inherited variations can affect survival and reproduction. If a variant leads to greater reproductive success in a particular environment, it may become more common over generations. Populations evolve, not individuals.",
          vocabulary: [
            "natural selection",
            "population",
            "variation",
            "selection pressure",
            "adaptation",
          ],
          workedExample:
            "Camouflaged insects may be less visible to predators; if they reproduce more, camouflage variants can increase over generations.",
          activity:
            "Run a paper-moth simulation on different backgrounds, record counts and discuss model limits.",
          practice:
            "1) What changes during evolution? 2) Why camouflage matter?",
          answers: "Population; may reduce detection by predators.",
          misconception:
            "Natural selection is not goal-directed and organisms do not choose mutations.",
          extension:
            "Explain a population change after an environmental shift using evidence.",
        },
        {
          num: 3,
          title: "Body coordination and response",
          intentions:
            "Explain and apply body coordination and response; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Nervous systems detect stimuli, process information and coordinate responses. Sense organs contain receptors; nerves carry signals; muscles or glands act as effectors. Response time can be measured and compared.",
          vocabulary: [
            "stimulus",
            "receptor",
            "nerve",
            "brain",
            "effector",
            "response",
          ],
          workedExample:
            "Touching a hot object triggers receptors and a rapid withdrawal response; safety systems reduce harm.",
          activity:
            "Use a safe ruler-drop reaction-time test with consent and repeated trials. Never use painful or startling stimuli.",
          practice: "1) What is a stimulus? 2) What is an effector?",
          answers:
            "A detectable change; a muscle or gland that carries out a response.",
          misconception:
            "Reaction time varies with attention, fatigue and practice; avoid ranking learners.",
          extension:
            "Analyse repeated reaction-time data and discuss limitations.",
        },
      ],
      project:
        "Create a cell-to-organism portfolio including specialised cells and variation. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  computer_science: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Algorithms and flowcharts",
          intentions:
            "Explain and apply algorithms and flowcharts; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "An algorithm is a finite sequence of instructions. Decomposition breaks a problem into smaller tasks. Flowcharts show sequence and decisions using standard symbols.",
          vocabulary: [
            "algorithm",
            "decomposition",
            "flowchart",
            "decision",
            "condition",
          ],
          workedExample:
            "Even-number algorithm: input n; if remainder after division by 2 is zero, output even; otherwise odd.",
          activity:
            "Create a library-book borrowing flowchart with an availability decision. Partner tests for missing steps.",
          practice: "1) What is decomposition? 2) Which symbol is decision?",
          answers: "Break problem into smaller tasks; diamond.",
          misconception: "Every branch must have a defined path and outcome.",
          extension: "Design a recycling sorter with two decision points.",
        },
        {
          num: 2,
          title: "Block coding and debugging",
          intentions:
            "Explain and apply block coding and debugging; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Events trigger scripts; sequence controls order; loops repeat; conditionals choose actions; variables store changing values. Debugging means reproduce, locate, fix and retest an error.",
          vocabulary: [
            "event",
            "sequence",
            "loop",
            "conditional",
            "variable",
            "debug",
          ],
          workedExample:
            "A forever loop checks whether a sprite touches an edge; if true, it turns around.",
          activity:
            "Build a maze or catching game with start event, movement, collision condition and score variable.",
          practice: "1) What does conditional do? 2) Why use variable?",
          answers:
            "Chooses based on a condition; stores changing value such as score.",
          misconception:
            "An if block does not repeat unless placed inside a loop.",
          extension:
            "Add levels that change speed when score reaches a threshold.",
        },
        {
          num: 3,
          title: "Digital citizenship and data",
          intentions:
            "Explain and apply digital citizenship and data; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Digital citizenship includes privacy, respectful communication and evaluating information. Data are observations; charts communicate patterns but can mislead through poor scales or labels.",
          vocabulary: [
            "privacy",
            "personal data",
            "source",
            "bias",
            "dataset",
            "chart",
          ],
          workedExample:
            "A bar chart with a truncated axis can exaggerate small differences.",
          activity:
            "Evaluate sample online messages and charts. Identify private information, suspicious links and missing graph labels.",
          practice:
            "1) Give two pieces of sensitive personal information. 2) Why label axes?",
          answers:
            "Passwords/address/private contact details; labels state variable and units.",
          misconception:
            "Not all online information is accurate; verify author, date and evidence.",
          extension:
            "Create a digital safety poster and critique a misleading graph.",
        },
      ],
      project:
        "Create a block-coded story with events, loops, decision and debugging log. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Python: input, output and variables",
          intentions:
            "Explain and apply python: input, output and variables; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Python uses print() for output and input() for user input. Variables store values. input() returns text; convert with int() or float() before numeric operations.",
          vocabulary: [
            "Python",
            "variable",
            "string",
            "integer",
            "float",
            "input",
            "output",
          ],
          workedExample:
            "age=int(input('Age: ')); print(age+1). Conversion allows arithmetic on numeric input.",
          activity:
            "Write a two-number addition program. Test positive, negative and zero values.",
          practice:
            "1) What does print do? 2) Why int(input())? 3) Output for 7*2?",
          answers: "Displays output; input returns string; 14.",
          misconception:
            "Syntax and data type errors differ from logic errors.",
          extension: "Extend to calculate and label the mean of three values.",
        },
        {
          num: 2,
          title: "Data and spreadsheets",
          intentions:
            "Explain and apply data and spreadsheets; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A dataset uses clearly named variables and consistent units. Spreadsheets organise data in cells and formulas. Bar charts compare categories; line graphs show change over time.",
          vocabulary: [
            "dataset",
            "variable",
            "cell",
            "formula",
            "average",
            "chart",
            "trend",
          ],
          workedExample:
            "=AVERAGE(B2:B6) calculates the mean of values in those cells.",
          activity:
            "Collect reading-time data without names, calculate mean and create labelled chart.",
          practice: "1) Which chart for daily temperature? 2) Why labels?",
          answers: "Line graph; explain variables and units.",
          misconception:
            "A chart can mislead with manipulated scales or omitted data.",
          extension:
            "Write two evidence-based findings and one data limitation.",
        },
        {
          num: 3,
          title: "Networks and cyber security",
          intentions:
            "Explain and apply networks and cyber security; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A network connects devices. The internet is a network of networks. Clients request services from servers; data move in packets. Secure use includes unique passwords, MFA, updates and phishing awareness.",
          vocabulary: [
            "network",
            "router",
            "packet",
            "server",
            "client",
            "phishing",
            "authentication",
          ],
          workedExample:
            "A browser acts as client when requesting a page from a server.",
          activity:
            "Map classroom devices and analyse phishing scenarios. Practise passphrase design without sharing real passwords.",
          practice:
            "1) What is a server? 2) Define phishing. 3) Give two protections.",
          answers:
            "Provides services/resources; deceptive attempt to obtain information; MFA, unique password, updates, link checking.",
          misconception:
            "The Web is one service using the internet, not a synonym for the whole internet.",
          extension:
            "Diagram a client-server webpage request and identify router role.",
        },
      ],
      project:
        "Build a Python quiz or calculator with validation and test cases. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Python: selection, iteration and functions",
          intentions:
            "Explain and apply python: selection, iteration and functions; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "if/elif/else selects; for/while loops repeat; functions package reusable code and may accept parameters and return results. Lists store ordered collections indexed from zero.",
          vocabulary: [
            "selection",
            "iteration",
            "function",
            "parameter",
            "return",
            "list",
            "index",
          ],
          workedExample:
            "def average(values): return sum(values)/len(values). Test [2,4,6] 4.0.",
          activity:
            "Build a quiz with question list, loop, score variable and answer-checking function.",
          practice:
            "1) What does return do? 2) First list index? 3) range(3) values?",
          answers: "Sends result to caller; 0; 0,1,2.",
          misconception:
            "A function definition does not execute until called; loops need terminating conditions.",
          extension: "Add input validation and percentage feedback bands.",
        },
        {
          num: 2,
          title: "Computational thinking and data",
          intentions:
            "Explain and apply computational thinking and data; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Computational thinking uses decomposition, pattern recognition, abstraction and algorithm design. Data cleaning checks missing, duplicated, inconsistent or invalid values before analysis.",
          vocabulary: [
            "decomposition",
            "abstraction",
            "pattern",
            "data cleaning",
            "validation",
          ],
          workedExample:
            "A temperature dataset containing 'twenty', 20 and 2000 may mix text, valid values and an error requiring investigation.",
          activity:
            "Clean a small supplied dataset, document each correction and graph the result.",
          practice: "1) What is abstraction? 2) Why validate data?",
          answers:
            "Focus on relevant details; prevent invalid data from producing misleading conclusions.",
          misconception:
            "Do not delete unusual values automatically; investigate whether they are errors or real outliers.",
          extension:
            "Compare conclusions before and after documented cleaning.",
        },
        {
          num: 3,
          title: "Ethical computing and AI foundations",
          intentions:
            "Explain and apply ethical computing and ai foundations; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "AI systems learn patterns from data or use programmed rules to produce outputs. Their results can be wrong or biased. Responsible use requires privacy, transparency, human oversight and checking sources.",
          vocabulary: [
            "AI",
            "model",
            "training data",
            "bias",
            "privacy",
            "transparency",
            "human oversight",
          ],
          workedExample:
            "A classifier trained on unrepresentative images may perform poorly for underrepresented cases.",
          activity:
            "Test a simple image classifier or paper classification activity; record errors and discuss dataset coverage.",
          practice: "1) What is training data? 2) How can bias enter a model?",
          answers:
            "Examples used to fit a model; unbalanced or unrepresentative data and design choices.",
          misconception: "AI output is not automatically true or neutral.",
          extension: "Write a short AI-use policy for a school project.",
        },
      ],
      project:
        "Build a small data-driven Python application using functions, lists, tests and documentation. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  robotics: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Wheels, axles and gears",
          intentions:
            "Explain and apply wheels, axles and gears; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Mechanisms transfer or change motion. Wheels and axles support rolling; gears transfer rotation; linkages convert or guide movement. Alignment and secure joints reduce jamming.",
          vocabulary: [
            "mechanism",
            "axle",
            "gear",
            "rotation",
            "linkage",
            "friction",
          ],
          workedExample:
            "A 40-tooth gear driving a 20-tooth gear makes the smaller gear turn twice per driver turn, in the opposite direction.",
          activity:
            "Build cardboard or kit gears; mark teeth and count rotations.",
          practice: "1) What does axle do? 2) Which gear turns faster?",
          answers: "Supports rotating wheel; smaller driven gear.",
          misconception:
            "Gears do not create energy; speed and turning force trade off.",
          extension: "Design a model barrier gate mechanism.",
        },
        {
          num: 2,
          title: "Robot inputs and outputs",
          intentions:
            "Explain and apply robot inputs and outputs; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A robot includes structure, controller, sensors and actuators. Sensors detect conditions; controller processes input; actuators create action. Programs specify sequence and responses.",
          vocabulary: [
            "sensor",
            "actuator",
            "controller",
            "input",
            "output",
            "calibration",
          ],
          workedExample:
            "If distance reading is below a threshold, stop, turn and continue.",
          activity:
            "Program a floor-grid route or use a simulator. Test, log route errors and revise.",
          practice: "1) Name sensor and actuator. 2) What is calibration?",
          answers:
            "Distance sensor; motor; adjusting sensor/system for useful readings.",
          misconception:
            "Sensors are not perfectly accurate; test in actual conditions.",
          extension: "Add one obstacle response and explain pseudocode.",
        },
        {
          num: 3,
          title: "Structures and stability",
          intentions:
            "Explain and apply structures and stability; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A stable robot has balanced mass, secure joints and suitable wheel spacing. Centre of mass and base geometry affect tipping. Prototypes need repeated tests.",
          vocabulary: [
            "stability",
            "centre of mass",
            "base",
            "prototype",
            "iteration",
          ],
          workedExample:
            "A low battery pack mounted centrally can improve stability compared with a high, off-centre load.",
          activity:
            "Build two model vehicles with different battery/load positions and compare tipping on a safe shallow slope.",
          practice: "1) What affects stability? 2) Why repeat tests?",
          answers: "Mass position, base width, speed and surface; reliability.",
          misconception:
            "More wheels do not automatically guarantee stability.",
          extension: "Redesign a robot chassis and justify mass placement.",
        },
      ],
      project:
        "Build a wheeled model and document two design iterations. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Electronics: LEDs, resistors and switches",
          intentions:
            "Explain and apply electronics: leds, resistors and switches; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "An LED is a polarised diode. A series resistor limits current and protects it. A switch opens or closes a circuit. Use approved low-voltage kits and component ratings.",
          vocabulary: [
            "LED",
            "diode",
            "polarity",
            "anode",
            "cathode",
            "resistor",
            "current",
          ],
          workedExample:
            "An LED and correctly rated resistor are connected in series to a suitable kit supply.",
          activity:
            "Build a battery-pack, resistor, LED and switch circuit. Draw schematic; reverse LED and observe.",
          practice: "1) Why resistor? 2) What if circuit opens?",
          answers: "Limits current; LED turns off.",
          misconception:
            "Do not guess resistor values or use mains electricity.",
          extension:
            "Add a second LED using kit-approved series/parallel configuration.",
        },
        {
          num: 2,
          title: "Feedback and line following",
          intentions:
            "Explain and apply feedback and line following; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Open-loop control acts without checking result. Closed-loop control measures output and adjusts action. Reflectance sensors can distinguish a dark line from a light surface using calibrated thresholds.",
          vocabulary: [
            "feedback",
            "open loop",
            "closed loop",
            "reflectance",
            "threshold",
          ],
          workedExample:
            "A robot steers by adjusting motor speeds according to left/right sensor readings.",
          activity:
            "Calibrate two sensors on tape and floor; choose threshold; test line-following.",
          practice: "1) Which control uses feedback? 2) Why calibrate?",
          answers: "Closed-loop; account for surface and sensor variation.",
          misconception:
            "Feedback can oscillate if corrections are too aggressive.",
          extension: "Tune a robot and record line losses and completion time.",
        },
        {
          num: 3,
          title: "Programming robot behaviour",
          intentions:
            "Explain and apply programming robot behaviour; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Robot code combines events, conditions, loops and motor commands. Pseudocode communicates logic independent of programming language. Test cases should include normal and boundary conditions.",
          vocabulary: ["pseudocode", "loop", "condition", "motor", "test case"],
          workedExample:
            "Repeat while path is clear: move forward; otherwise stop and turn.",
          activity:
            "Write pseudocode for a robot that follows a wall or avoids obstacles, then implement or simulate.",
          practice: "1) Why use pseudocode? 2) Give an edge case.",
          answers:
            "Plan logic before syntax; sensor returns no reading or obstacle appears suddenly.",
          misconception:
            "A program that works once may fail under changed light, battery or surface.",
          extension: "Add a timeout/failure state and test it.",
        },
      ],
      project:
        "Create a sensor-controlled robot response with circuit diagram and pseudocode. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Autonomous systems and control loops",
          intentions:
            "Explain and apply autonomous systems and control loops; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Autonomous robots repeatedly sense, interpret, decide and act. Robust systems handle obstacles, sensor failures and battery limits. Reliability is measured over repeated trials.",
          vocabulary: [
            "autonomy",
            "control loop",
            "reliability",
            "edge case",
            "criterion",
          ],
          workedExample: "8 successful runs in 10 gives an 80% success rate.",
          activity:
            "Complete a robot challenge with measurable criteria; run at least ten trials and record failures.",
          practice: "1) Define control loop. 2) Calculate 8/10 success rate.",
          answers: "Sense-decide-act cycle; 80%.",
          misconception:
            "A single demonstration does not establish reliability.",
          extension:
            "Prepare design review with system diagram, pseudocode and test evidence.",
        },
        {
          num: 2,
          title: "Mechatronics integration",
          intentions:
            "Explain and apply mechatronics integration; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Mechatronics combines mechanical systems, electronics, sensors and software. Interfaces must match: motor driver current ratings, power supply, signal levels and mechanical load. System testing checks the integrated device.",
          vocabulary: [
            "mechatronics",
            "interface",
            "motor driver",
            "power",
            "actuator",
            "integration",
          ],
          workedExample:
            "A microcontroller pin may not safely drive a motor directly; a suitable motor driver handles motor current.",
          activity:
            "Use a kit or simulator to map controller, driver, motor, sensor and power connections. Follow manufacturer specifications.",
          practice: "1) Why use motor driver? 2) What is integration testing?",
          answers:
            "To switch/control motor current safely; testing the combined system.",
          misconception:
            "Do not power motors from pins or supplies beyond ratings.",
          extension:
            "Document an integrated system with a block diagram and risk checklist.",
        },
        {
          num: 3,
          title: "Robot design project",
          intentions:
            "Explain and apply robot design project; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A strong project starts with a user need, measurable criteria and constraints. Prototype, test, analyse failures and iterate. Evaluate performance, safety, accessibility and maintainability.",
          vocabulary: [
            "design brief",
            "specification",
            "prototype",
            "iteration",
            "evaluation",
          ],
          workedExample:
            "A delivery robot may need to reach marked zones, avoid obstacles and stop within a defined boundary.",
          activity:
            "Teams build or simulate a solution; submit design brief, pseudocode, test log and reflection.",
          practice: "1) What is criterion? 2) Why document failed trials?",
          answers:
            "Measure of success; failures guide evidence-based improvement.",
          misconception:
            "Do not change success criteria after seeing results to disguise failure.",
          extension: "Present a technical review and prioritised next steps.",
        },
      ],
      project:
        "Complete an autonomous challenge with criteria, repeated trials and technical review. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  engineering: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Structures, loads and stability",
          intentions:
            "Explain and apply structures, loads and stability; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Structures carry loads. Compression pushes parts together; tension pulls them apart. Triangular bracing resists shape change. Stability depends on base, load position and connections.",
          vocabulary: ["load", "tension", "compression", "stability", "brace"],
          workedExample:
            "A diagonal brace turns a flexible rectangular frame into two triangles.",
          activity:
            "Build paper/straw towers using equal materials and compare load capacity.",
          practice: "1) Define compression. 2) Why brace a frame?",
          answers: "Pushing/squeezing force; triangles resist racking.",
          misconception:
            "Strong material alone does not ensure strong structure.",
          extension: "Build a paper truss bridge and record failure mode.",
        },
        {
          num: 2,
          title: "Material properties",
          intentions:
            "Explain and apply material properties; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Materials are selected by strength, stiffness, flexibility, density, water resistance, durability and cost. Suitability depends on the product's purpose.",
          vocabulary: [
            "strength",
            "stiffness",
            "flexibility",
            "density",
            "durability",
          ],
          workedExample:
            "A rain cover needs water resistance; a handle may need grip and impact resistance.",
          activity:
            "Compare safe samples for absorption, flexibility and strength using repeatable tests.",
          practice:
            "1) Give three criteria for school bag. 2) Why no universal best material?",
          answers: "Durability, mass, water resistance; purposes differ.",
          misconception: "Do not infer properties from appearance alone.",
          extension:
            "Create a weighted selection matrix for a lunch container.",
        },
        {
          num: 3,
          title: "Designing for a user",
          intentions:
            "Explain and apply designing for a user; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Engineering begins with a user need. A design brief states context; sketches communicate ideas; prototypes test function; improvements respond to evidence.",
          vocabulary: [
            "user",
            "brief",
            "sketch",
            "prototype",
            "criteria",
            "iteration",
          ],
          workedExample:
            "A book stand should hold a book open and remain stable on a desk.",
          activity:
            "Interview a user, sketch a stand, build with safe materials and test against stated criteria.",
          practice: "1) What is design brief? 2) Why prototype?",
          answers:
            "Describes need/context; test an idea and reveal weaknesses.",
          misconception: "The first idea is not necessarily the best.",
          extension: "Revise design and explain changes with evidence.",
        },
      ],
      project:
        "Build a bridge prototype and report span, load and failure mode. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Specification and technical drawing",
          intentions:
            "Explain and apply specification and technical drawing; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A specification turns needs into measurable requirements; constraints set limits. Technical drawings use labels, dimensions and views to communicate construction.",
          vocabulary: [
            "specification",
            "constraint",
            "dimension",
            "orthographic",
            "prototype",
          ],
          workedExample:
            "A desk organiser may require three compartments and fit within 20 × 15 cm.",
          activity:
            "Write three measurable requirements; produce labelled dimensioned sketch and prototype.",
          practice: "1) Specification vs idea? 2) Give measurable requirement.",
          answers:
            "Specification states testable success; hold ten pencils without tipping.",
          misconception: "'Looks good' is not a measurable criterion.",
          extension: "Add a revision log linked to failed criteria.",
        },
        {
          num: 2,
          title: "Simple machines and mechanical advantage",
          intentions:
            "Explain and apply simple machines and mechanical advantage; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Levers, pulleys and inclined planes change force magnitude or direction. MA = output force/input force. Real machines lose useful energy through friction.",
          vocabulary: [
            "effort",
            "load",
            "mechanical advantage",
            "work",
            "efficiency",
          ],
          workedExample: "Output 60 N divided by input 20 N gives MA=3.",
          activity:
            "Compare lifting a load directly with pulling it up a safe ramp using a spring balance.",
          practice: "1) MA for 80N/20N? 2) Why ramp reduces effort?",
          answers: "4; force acts over longer distance.",
          misconception: "Mechanical advantage is not efficiency.",
          extension:
            "Estimate work and efficiency from force-distance measurements.",
        },
        {
          num: 3,
          title: "Sustainable product design",
          intentions:
            "Explain and apply sustainable product design; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Life-cycle thinking considers extraction, manufacture, transport, use, repair and end-of-life. Reuse and repair may reduce impacts, but context and actual disposal systems matter.",
          vocabulary: [
            "life cycle",
            "repair",
            "reuse",
            "recycle",
            "impact",
            "trade-off",
          ],
          workedExample:
            "A reusable bottle's impact depends on manufacture and how often it is reused.",
          activity:
            "Compare two product options using durability, cost, repairability and local recycling evidence.",
          practice:
            "1) What is lifecycle assessment thinking? 2) Why recyclable alone is insufficient?",
          answers:
            "Consider impacts across stages; recycling access and actual recovery matter.",
          misconception: "Avoid claims that one material is always greener.",
          extension: "Recommend a repairable redesign and state assumptions.",
        },
      ],
      project:
        "Design a user-centred product with specification, drawing, prototype and revision log. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Systems engineering",
          intentions:
            "Explain and apply systems engineering; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "A system transforms inputs into outputs through processes. Boundaries define what is analysed. Feedback monitors performance. Evaluation balances reliability, safety, cost, accessibility and environmental impact.",
          vocabulary: [
            "system",
            "input",
            "process",
            "output",
            "feedback",
            "trade-off",
          ],
          workedExample:
            "A water station uses water and user action as inputs; taps/drainage process them; clean hands and wastewater are outputs.",
          activity:
            "Map a familiar product/service, identify stakeholders and failure points, propose redesign.",
          practice: "1) Define system boundary. 2) Give feedback example.",
          answers:
            "What is included in analysis; sensor/inspection informs adjustment.",
          misconception: "A system may work for one user but exclude another.",
          extension:
            "Write an engineering report with system diagram and risk analysis.",
        },
        {
          num: 2,
          title: "Mechanisms and motion design",
          intentions:
            "Explain and apply mechanisms and motion design; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Mechanical systems transmit motion and force using gears, levers, cams, pulleys and linkages. Design depends on desired movement, load, speed and available space.",
          vocabulary: [
            "gear ratio",
            "cam",
            "lever",
            "linkage",
            "torque",
            "motion",
          ],
          workedExample:
            "A cam can convert rotary motion into repeated follower movement.",
          activity:
            "Build a simple cam or linkage model and sketch motion through one cycle.",
          practice: "1) What can a linkage do? 2) Why consider torque?",
          answers:
            "Connect components to guide/change movement; turning effect determines ability to move load.",
          misconception: "Speed and force trade-offs must be considered.",
          extension: "Design a mechanism for an automated gate or dispenser.",
        },
        {
          num: 3,
          title: "Capstone: design, test and evaluate",
          intentions:
            "Explain and apply capstone: design, test and evaluate; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "An engineering capstone integrates user research, specification, concept selection, modelling, prototype construction, testing and evaluation. Report evidence honestly and prioritise improvements.",
          vocabulary: [
            "capstone",
            "stakeholder",
            "specification",
            "validation",
            "evaluation",
          ],
          workedExample:
            "Test each requirement with a defined method and record pass/fail plus quantitative evidence.",
          activity:
            "Develop a product for a real school need. Submit brief, drawings, prototype, test evidence, risk review and reflection.",
          practice: "1) What is validation? 2) Why record failed tests?",
          answers:
            "Checking solution meets user need; failures guide improvements.",
          misconception:
            "Do not confuse building a prototype with proving the design works.",
          extension:
            "Present a design defence addressing trade-offs and next iteration.",
        },
      ],
      project:
        "Evaluate an engineered system against safety, accessibility, cost and environmental criteria. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
  earth_environment: {
    "3": {
      lessons: [
        {
          num: 1,
          title: "Weather and water cycle",
          intentions:
            "Explain and apply weather and water cycle; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Weather is short-term atmospheric condition; climate is long-term pattern. Water moves through evaporation, condensation, precipitation, infiltration and runoff.",
          vocabulary: [
            "weather",
            "climate",
            "evaporation",
            "condensation",
            "precipitation",
            "runoff",
          ],
          workedExample:
            "After rain, water may infiltrate soil, run to streams or evaporate.",
          activity:
            "Keep a two-week weather log; graph temperature or rainfall and label limits.",
          practice: "1) Weather vs climate? 2) Define condensation.",
          answers: "Short-term vs long-term; vapour cools to liquid droplets.",
          misconception: "One hot day does not establish climate change.",
          extension: "Compare climate graphs for two locations.",
        },
        {
          num: 2,
          title: "Rocks, soil and erosion",
          intentions:
            "Explain and apply rocks, soil and erosion; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Igneous, sedimentary and metamorphic are broad rock groups. Weathering breaks rock down in place; erosion transports material. Soil includes mineral particles, organic matter, water, air and organisms.",
          vocabulary: [
            "igneous",
            "sedimentary",
            "metamorphic",
            "weathering",
            "erosion",
            "soil",
          ],
          workedExample:
            "A river erodes a bank by transporting particles downstream.",
          activity:
            "Use safe samples/photos; model runoff on bare soil and vegetated soil.",
          practice: "1) Weathering vs erosion? 2) Three rock groups?",
          answers:
            "Breakdown in place vs transport; igneous, sedimentary, metamorphic.",
          misconception: "Soil formation is slow; soil loss can be rapid.",
          extension: "Test mulch/vegetation effects on runoff.",
        },
        {
          num: 3,
          title: "Habitats and conservation",
          intentions:
            "Explain and apply habitats and conservation; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Habitats provide food, water, shelter and conditions. Human actions can fragment habitats or pollute them. Conservation protects and restores ecosystems.",
          vocabulary: [
            "habitat",
            "ecosystem",
            "pollution",
            "conservation",
            "biodiversity",
          ],
          workedExample:
            "Removing vegetation can increase runoff and reduce shelter for organisms.",
          activity:
            "Survey a safe school garden or photo habitat; list needs and one threat.",
          practice: "1) What is habitat? 2) Give conservation action.",
          answers:
            "Place providing conditions/resources; restore native plants or reduce waste.",
          misconception:
            "Planting any species anywhere is not automatically conservation.",
          extension: "Create a school habitat improvement plan.",
        },
      ],
      project:
        "Produce a weather/water-cycle journal and local water-saving proposal. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "4": {
      lessons: [
        {
          num: 1,
          title: "Earth structure and plate tectonics",
          intentions:
            "Explain and apply earth structure and plate tectonics; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Earth has crust, mantle, outer core and inner core. Lithospheric plates move slowly; divergent, convergent and transform interactions create geological activity.",
          vocabulary: [
            "crust",
            "mantle",
            "lithosphere",
            "plate",
            "divergent",
            "convergent",
            "transform",
          ],
          workedExample:
            "At divergent boundaries plates move apart and magma may form new crust.",
          activity:
            "Use card/foam models for three boundary types; map earthquake/volcano patterns.",
          practice: "1) Name layers. 2) What happens at transform boundary?",
          answers:
            "Crust, mantle, outer core, inner core; plates slide past one another.",
          misconception:
            "Not all earthquakes cause disasters; hazard differs from risk.",
          extension: "Prepare community hazard awareness sheet.",
        },
        {
          num: 2,
          title: "Ecosystems and human impact",
          intentions:
            "Explain and apply ecosystems and human impact; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Ecosystems provide food, water purification, pollination and soil formation. Habitat loss, pollution and overharvesting can reduce biodiversity. Monitoring evaluates conservation actions.",
          vocabulary: [
            "ecosystem service",
            "fragmentation",
            "invasive species",
            "restoration",
          ],
          workedExample:
            "Forest clearing may reduce habitat and increase runoff; effects depend on scale and land management.",
          activity:
            "Audit school water/waste use and propose one measurable improvement.",
          practice: "1) Two ecosystem services? 2) Why monitor?",
          answers:
            "Pollination, water purification, etc.; determine if intervention works.",
          misconception:
            "Conservation requires maintenance and local ecological knowledge.",
          extension:
            "Design a monitoring plan with baseline and success measure.",
        },
        {
          num: 3,
          title: "Natural resources and sustainability",
          intentions:
            "Explain and apply natural resources and sustainability; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Renewable resources replenish on human timescales only if managed appropriately; non-renewable resources form slowly. Sustainability balances environmental, social and economic needs.",
          vocabulary: [
            "renewable",
            "non-renewable",
            "resource",
            "sustainability",
            "consumption",
          ],
          workedExample:
            "A fishery may be renewable only if harvest does not exceed replenishment over time.",
          activity:
            "Compare energy/water/material choices using availability, impact, equity and long-term demand.",
          practice:
            "1) Is renewable always unlimited? 2) Name three sustainability dimensions.",
          answers:
            "No; regeneration can be exceeded; environmental, social and economic.",
          misconception: "A resource can be renewable yet depleted by overuse.",
          extension:
            "Propose a resource plan for a school and define indicators.",
        },
      ],
      project:
        "Create a hazard and ecosystem report using maps and models. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
    "5": {
      lessons: [
        {
          num: 1,
          title: "Greenhouse effect and climate evidence",
          intentions:
            "Explain and apply greenhouse effect and climate evidence; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Greenhouse gases absorb and re-emit infrared radiation. Human increases in greenhouse gases strengthen warming. Evidence includes long-term temperature, ocean heat, ice and sea-level records.",
          vocabulary: [
            "greenhouse gas",
            "infrared",
            "anomaly",
            "evidence",
            "mitigation",
            "adaptation",
          ],
          workedExample:
            "A temperature anomaly compares a measurement with a reference average; positive means warmer than baseline.",
          activity:
            "Interpret a provided temperature time series; identify trend, fluctuations, baseline and limitations.",
          practice: "1) What do greenhouse gases absorb? 2) Define anomaly.",
          answers: "Infrared radiation; difference from reference average.",
          misconception: "Weather variation does not disprove a climate trend.",
          extension: "Write evidence-based school climate briefing.",
        },
        {
          num: 2,
          title: "Ecosystem change and biodiversity",
          intentions:
            "Explain and apply ecosystem change and biodiversity; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Biodiversity exists at genetic, species and ecosystem levels. Environmental change alters habitats and selection pressures. Resilience depends on diversity, connectivity and ecological processes.",
          vocabulary: [
            "biodiversity",
            "resilience",
            "habitat corridor",
            "succession",
            "invasive species",
          ],
          workedExample:
            "A habitat corridor can reconnect fragmented patches and allow organism movement.",
          activity:
            "Compare before/after habitat maps and identify likely effects on species movement.",
          practice: "1) What is habitat corridor? 2) Why biodiversity matter?",
          answers:
            "Link between habitat patches; supports ecosystem function/resilience.",
          misconception:
            "Species counts alone may not capture ecosystem health.",
          extension:
            "Design a restoration proposal with measurable indicators.",
        },
        {
          num: 3,
          title: "Environmental investigation and evidence",
          intentions:
            "Explain and apply environmental investigation and evidence; use scientific vocabulary accurately; interpret a model or evidence; communicate a reasoned conclusion.",
          concept:
            "Environmental science uses sampling, repeated measurement, controls and transparent reporting. Correlation does not by itself prove causation. Conclusions should state uncertainty and limitations.",
          vocabulary: [
            "sampling",
            "variable",
            "correlation",
            "causation",
            "uncertainty",
            "baseline",
          ],
          workedExample:
            "A stream temperature and dissolved oxygen may be related, but other variables can also influence oxygen.",
          activity:
            "Plan a schoolyard microclimate or litter survey; specify sampling locations, repeat count and data table.",
          practice: "1) Why repeat samples? 2) Correlation vs causation?",
          answers:
            "Reliability/variation; association does not alone prove cause.",
          misconception:
            "Avoid overgeneralising from one site or one measurement.",
          extension:
            "Produce a short environmental report with method, results, limitations and action.",
        },
      ],
      project:
        "Prepare a climate action proposal using data, evidence, uncertainty, mitigation and adaptation. Collect planning notes, labelled models or designs, calculations/code/data where relevant, test records, final explanation and individual reflection.",
    },
  },
};

export const getStemLessonsV2 = (
  courseSlug: string | undefined,
  gradeId: StemGradeId,
): StemGradeLessons | undefined => {
  const map = STEM_LESSONS_V2[courseSlug as StemCourseSlug];
  return map?.[gradeId];
};
