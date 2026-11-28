import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcsePhysicsF1Extras } from "./form1_extra.ts";
import { kcsePhysF1ExpandA } from "./form1_expand_a.ts";
import { kcsePhysF1ExpandB } from "./form1_expand_b.ts";

const measurement = makeConcept({
  slug: "physical-quantities-and-measurement",
  title: "Physical quantities and measurement",
  summary:
    "Distinguish physical quantities from units, use SI base units and convert between units using prefixes.",
  lesson: {
    objectives: [
      "Define physical quantity and give examples of base and derived quantities",
      "State the SI units of common physical quantities",
      "Convert between units using SI prefixes such as kilo-, centi- and milli-",
    ],
    explanation: [
      "A physical quantity is anything that can be measured, such as length, mass, time, temperature, speed and force. Each quantity has a standard unit. The International System of Units (SI) defines seven base units: metre (m) for length, kilogram (kg) for mass, second (s) for time, ampere (A) for electric current, kelvin (K) for temperature, mole (mol) for amount of substance and candela (cd) for luminous intensity.",
      "Derived quantities are built from base quantities: speed is metres per second (m/s), density is kilograms per cubic metre (kg/m³), force is the newton (N) and pressure is the pascal (Pa). Area uses square metres (m²) and volume uses cubic metres (m³).",
      "SI prefixes scale units: kilo- means ×1000 (kilometre = 1000 m), centi- means ×0.01 (centimetre = 0.01 m) and milli- means ×0.001 (millimetre = 0.001 m). To convert, multiply or divide by the prefix factor — for example, 2.5 km = 2500 m and 450 cm = 4.5 m.",
    ],
    keyFacts: [
      {
        title: "SI base units",
        statement:
          "Metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).",
      },
      {
        title: "Derived quantities",
        statement:
          "Speed m/s, density kg/m³, force N, pressure Pa — built from base units.",
      },
      {
        title: "Prefixes",
        statement: "kilo- ×1000, centi- ×0.01, milli- ×0.001.",
      },
    ],
    workedExample: {
      problem: "Convert 3.2 km and 85 cm into metres.",
      steps: [
        "1 km = 1000 m, so 3.2 km = 3.2 × 1000 = 3200 m.",
        "1 cm = 0.01 m, so 85 cm = 85 × 0.01 = 0.85 m.",
      ],
      answer: "3.2 km = 3200 m; 85 cm = 0.85 m.",
    },
    commonMistakes: [
      "Confusing mass (kg) with weight (a force measured in newtons)",
      "Multiplying instead of dividing when converting to a smaller unit",
      "Writing cm³ as a unit of length — it is a unit of volume",
    ],
    realLifeLink:
      "Road signs use kilometres, science labs use centimetres and grams — SI prefixes make every measurement readable at the right scale.",
  },
  principles: [
    {
      kind: "definition",
      title: "Physical quantity",
      statement:
        "Any property of matter or energy that can be measured, expressed as a number and a unit.",
    },
    {
      kind: "convention",
      title: "SI units",
      statement:
        "The standard international units: metre, kilogram, second, ampere, kelvin, mole and candela for base quantities.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-measure-1",
      difficulty: "foundation",
      prompt: "Which of the following is a physical quantity?",
      answer: {
        type: "mcq",
        options: ["Length", "Colour", "Beauty", "Odour"],
        correctIndex: 0,
      },
      finalAnswer: "Length",
      steps: [
        s(
          "Length can be measured in metres; colour, beauty and odour are not measurable quantities.",
          "A physical quantity must have a numerical value and a unit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-measure-2",
      difficulty: "standard",
      prompt: "What is the SI unit of mass?",
      answer: {
        type: "mcq",
        options: ["Gram (g)", "Kilogram (kg)", "Newton (N)", "Pound (lb)"],
        correctIndex: 1,
      },
      finalAnswer: "Kilogram (kg)",
      steps: [
        s(
          "The SI base unit of mass is the kilogram.",
          "The newton measures force, not mass.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-measure-3",
      difficulty: "standard",
      prompt: "Convert 2.4 km into metres.",
      answer: { type: "numeric", value: 2400, unit: "m" },
      finalAnswer: "2400 m",
      steps: [
        s(
          "1 km = 1000 m, so multiply by 1000.",
          "The kilo- prefix means ×1000.",
          "M1",
        ),
        s("2.4 × 1000 = 2400 m.", "Apply the conversion factor.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-measure-4",
      difficulty: "advanced",
      prompt:
        "A rectangular field measures 250 m by 400 m. Calculate its area in square kilometres, given that 1 km² = 1 000 000 m².",
      answer: { type: "numeric", value: 0.1, unit: "km²", tolerance: 0.001 },
      finalAnswer: "0.1 km²",
      steps: [
        s(
          "Area = 250 × 400 = 100 000 m².",
          "Area of a rectangle is length × width.",
          "M1",
        ),
        s(
          "100 000 ÷ 1 000 000 = 0.1 km².",
          "Convert square metres to square kilometres.",
          "A1",
        ),
      ],
    }),
  ],
});

const motion = makeConcept({
  slug: "motion-speed-and-acceleration",
  title: "Motion, speed and acceleration",
  summary:
    "Describe motion using distance, displacement, speed, velocity and acceleration, and apply the equations of motion.",
  lesson: {
    objectives: [
      "Distinguish distance from displacement and speed from velocity",
      "Calculate speed and acceleration from distance-time and velocity-time data",
      "Apply the equations of uniformly accelerated motion",
    ],
    explanation: [
      "Distance is the total path length travelled (a scalar), while displacement is the straight-line distance in a stated direction (a vector). Speed is distance travelled per unit time; velocity is displacement per unit time and includes direction. Average speed = total distance ÷ total time; average velocity = displacement ÷ time.",
      "Acceleration is the rate of change of velocity: a = (final velocity − initial velocity) ÷ time, measured in m/s². An object accelerates when it speeds up, slows down or changes direction. Uniform acceleration means velocity changes by equal amounts in equal times.",
      "For uniform acceleration from rest, the three equations of motion are: v = u + at; s = ut + ½at²; v² = u² + 2as, where u is initial velocity, v final velocity, a acceleration, t time and s displacement. A falling object near Earth's surface accelerates at about 9.8 m/s² (often taken as 10 m/s²) due to gravity.",
    ],
    keyFacts: [
      {
        title: "Speed",
        statement: "Distance travelled per unit time; measured in m/s.",
      },
      {
        title: "Velocity",
        statement: "Displacement per unit time; speed with direction.",
      },
      {
        title: "Acceleration",
        statement: "Rate of change of velocity; a = (v − u)/t in m/s².",
      },
      {
        title: "Equations of motion",
        statement:
          "v = u + at; s = ut + ½at²; v² = u² + 2as for uniform acceleration.",
      },
    ],
    workedExample: {
      problem:
        "A car accelerates uniformly from rest at 2 m/s² for 5 s. Find its final velocity.",
      steps: [
        "u = 0, a = 2 m/s², t = 5 s.",
        "v = u + at = 0 + (2 × 5) = 10 m/s.",
      ],
      answer: "v = 10 m/s",
    },
    commonMistakes: [
      "Using distance instead of displacement for velocity",
      "Forgetting to convert minutes to seconds before using equations",
      "Assuming acceleration is always positive — deceleration is negative acceleration",
    ],
    realLifeLink:
      "Traffic police use radar to measure speed; athletes analyse acceleration off the blocks; engineers design braking distances from these equations.",
  },
  principles: [
    {
      kind: "formula",
      title: "Speed",
      statement: "Speed = distance ÷ time, measured in metres per second.",
    },
    {
      kind: "formula",
      title: "Acceleration",
      statement:
        "Acceleration = (final velocity − initial velocity) ÷ time = (v − u)/t.",
    },
    {
      kind: "law",
      title: "Equations of motion",
      statement:
        "For uniform acceleration: v = u + at, s = ut + ½at², v² = u² + 2as.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-motion-1",
      difficulty: "foundation",
      prompt: "A cyclist travels 150 m in 30 s. What is the average speed?",
      answer: { type: "numeric", value: 5, unit: "m/s" },
      finalAnswer: "5 m/s",
      steps: [
        s(
          "Speed = distance ÷ time = 150 ÷ 30.",
          "Use the definition of average speed.",
          "M1",
        ),
        s("150 ÷ 30 = 5 m/s.", "Divide to obtain the speed.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-motion-2",
      difficulty: "standard",
      prompt:
        "A car accelerates from 10 m/s to 30 m/s in 4 s. Calculate the acceleration.",
      answer: { type: "numeric", value: 5, unit: "m/s²" },
      finalAnswer: "5 m/s²",
      steps: [
        s(
          "a = (v − u)/t = (30 − 10)/4.",
          "Acceleration is the change in velocity per unit time.",
          "M1",
        ),
        s("20 ÷ 4 = 5 m/s².", "Evaluate the expression.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-motion-3",
      difficulty: "standard",
      prompt: "Which of the following describes velocity but NOT speed?",
      answer: {
        type: "mcq",
        options: [
          "A scalar quantity",
          "A vector quantity",
          "Measured in m/s",
          "Distance divided by time",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A vector quantity",
      steps: [
        s(
          "Velocity includes direction, making it a vector; speed has no direction.",
          "Vector quantities have magnitude and direction.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-motion-4",
      difficulty: "advanced",
      prompt:
        "A ball is dropped from rest and falls with acceleration 10 m/s². Calculate its velocity after 3 s.",
      answer: { type: "numeric", value: 30, unit: "m/s" },
      finalAnswer: "30 m/s",
      steps: [
        s(
          "u = 0, a = 10 m/s², t = 3 s; use v = u + at.",
          "Select the equation linking the known quantities.",
          "M1",
        ),
        s("v = 0 + (10 × 3) = 30 m/s.", "Substitute and evaluate.", "A1"),
      ],
      notes: ["Ignore air resistance; velocity is directed downwards."],
    }),
  ],
});

const forces = makeConcept({
  slug: "forces-gravity-and-friction",
  title: "Forces: gravity and friction",
  summary:
    "Identify common forces, distinguish mass from weight and explain friction and its effects.",
  lesson: {
    objectives: [
      "Identify contact and non-contact forces including gravity and friction",
      "Distinguish mass from weight and calculate weight from W = mg",
      "Explain how friction acts and ways to reduce it",
    ],
    explanation: [
      "A force is a push or pull measured in newtons (N). Forces are classified as contact forces (friction, tension, normal reaction, upthrust) and non-contact forces (gravity, magnetism, electrostatic force). Forces can change an object's speed, direction of motion, shape or size.",
      "Mass is the amount of matter in a body, measured in kilograms; it stays the same everywhere. Weight is the force of gravity on a mass, measured in newtons, calculated by W = mg where g ≈ 9.8 N/kg (often 10 N/kg). A 60 kg person weighs about 600 N on Earth but would weigh less on the Moon while keeping the same mass.",
      "Friction is a force that opposes relative motion between surfaces in contact. It acts between solids, in fluids (air and water resistance) and always acts opposite to the direction of motion or attempted motion. Friction can be useful (walking, braking, gripping) or harmful (wearing machine parts, wasting fuel). It is reduced by lubricants, ball bearings, streamlining and smoother surfaces, and increased by rough surfaces and larger pressing forces.",
    ],
    keyFacts: [
      {
        title: "Force",
        statement:
          "A push or pull measured in newtons; it changes motion, direction or shape.",
      },
      {
        title: "Mass vs weight",
        statement:
          "Mass is in kg and constant; weight W = mg is the gravitational force in newtons.",
      },
      {
        title: "Friction",
        statement:
          "A contact force opposing relative motion; reduced by lubricants and bearings.",
      },
    ],
    workedExample: {
      problem:
        "Calculate the weight of a 45 kg bag of maize on Earth (g = 10 N/kg).",
      steps: ["W = mg = 45 × 10.", "W = 450 N."],
      answer: "450 N",
    },
    commonMistakes: [
      "Saying a person's 'weight' in kilograms — mass is kg, weight is newtons",
      "Thinking friction always slows objects — it also enables walking and braking",
      "Believing friction only acts between solids — fluids exert drag too",
    ],
    realLifeLink:
      "Shoes have tread to increase friction for grip; engines use oil and bearings to reduce friction; parachutes increase air resistance to slow descent.",
  },
  principles: [
    {
      kind: "formula",
      title: "Weight",
      statement: "Weight = mass × gravitational field strength: W = mg.",
    },
    {
      kind: "law",
      title: "Friction",
      statement:
        "Friction opposes relative motion between surfaces in contact and acts in the direction opposite to motion or attempted motion.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-forces-1",
      difficulty: "foundation",
      prompt: "What is the weight of a 2 kg object on Earth (g = 10 N/kg)?",
      answer: { type: "numeric", value: 20, unit: "N" },
      finalAnswer: "20 N",
      steps: [
        s("W = mg = 2 × 10.", "Apply the weight formula.", "M1"),
        s("W = 20 N.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-forces-2",
      difficulty: "standard",
      prompt:
        "Which force opposes the motion of a book sliding across a table?",
      answer: {
        type: "mcq",
        options: ["Gravity", "Friction", "Magnetism", "Upthrust"],
        correctIndex: 1,
      },
      finalAnswer: "Friction",
      steps: [
        s(
          "Friction acts between the book and the table surface, opposing the sliding.",
          "Friction is the contact force that resists relative motion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-forces-3",
      difficulty: "standard",
      prompt:
        "Give two ways of reducing friction between moving machine parts.",
      answer: {
        type: "text",
        accepted: [
          "lubrication and ball bearings",
          "oil and bearings",
          "use lubricants; use ball bearings",
        ],
      },
      finalAnswer:
        "Lubrication (oils/greases) and ball bearings (rolling instead of sliding).",
      steps: [
        s(
          "Lubricants form a film separating the surfaces.",
          "This reduces direct surface contact.",
          "B1",
        ),
        s(
          "Ball bearings replace sliding friction with rolling friction.",
          "Rolling produces less friction than sliding.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-forces-4",
      difficulty: "advanced",
      prompt:
        "An astronaut has a mass of 70 kg. Calculate her weight on Earth (g = 10 N/kg) and on the Moon (g = 1.6 N/kg), and state what stays the same.",
      answer: {
        type: "text",
        accepted: [
          "700 N on Earth, 112 N on the Moon; mass stays 70 kg",
          "700 N and 112 N; mass unchanged",
        ],
      },
      finalAnswer:
        "Weight = 700 N on Earth and 112 N on the Moon; her mass remains 70 kg.",
      steps: [
        s(
          "W = mg: on Earth 70 × 10 = 700 N; on the Moon 70 × 1.6 = 112 N.",
          "Weight depends on the local gravitational field strength.",
          "M1",
        ),
        s(
          "Mass is the amount of matter and does not change with location.",
          "Only weight varies with gravity.",
          "A1",
        ),
      ],
    }),
  ],
});

const energy = makeConcept({
  slug: "energy-forms-and-conservation",
  title: "Forms of energy and conservation",
  summary:
    "Identify the main forms of energy, distinguish kinetic and potential energy, and apply conservation of energy.",
  lesson: {
    objectives: [
      "Name the main forms of energy and give examples",
      "Distinguish kinetic from potential energy and calculate them",
      "Explain the principle of conservation of energy",
    ],
    explanation: [
      "Energy is the ability to do work, measured in joules (J). The main forms are kinetic energy (energy of motion), potential energy (stored energy — gravitational, elastic, chemical), heat (thermal) energy, light energy, sound energy, electrical energy and nuclear energy. Energy can be converted from one form to another but never created or destroyed — this is the principle of conservation of energy.",
      "Kinetic energy is calculated by KE = ½mv², where m is mass in kg and v is speed in m/s. Gravitational potential energy is PE = mgh, where g ≈ 9.8 N/kg and h is height in metres. A moving object has kinetic energy; an object raised above the ground stores gravitational potential energy.",
      "In real systems some energy is always dissipated as heat due to friction and air resistance, so useful energy output is less than energy input. Efficiency = (useful energy output ÷ total energy input) × 100%. No machine is 100% efficient because some energy is always wasted, mostly as heat.",
    ],
    keyFacts: [
      {
        title: "Forms of energy",
        statement:
          "Kinetic, potential, heat, light, sound, electrical, chemical and nuclear.",
      },
      {
        title: "Kinetic energy",
        statement: "KE = ½mv², measured in joules.",
      },
      {
        title: "Gravitational PE",
        statement: "PE = mgh, measured in joules.",
      },
      {
        title: "Conservation of energy",
        statement:
          "Energy is never created or destroyed, only converted between forms.",
      },
      {
        title: "Efficiency",
        statement:
          "Efficiency = useful output ÷ total input × 100%; always less than 100%.",
      },
    ],
    workedExample: {
      problem:
        "A 2 kg ball is thrown upwards at 10 m/s. Calculate its kinetic energy.",
      steps: ["KE = ½mv² = ½ × 2 × 10².", "KE = 1 × 100 = 100 J."],
      answer: "100 J",
    },
    commonMistakes: [
      "Thinking energy is 'used up' — it is converted, usually to heat",
      "Forgetting the ½ in KE = ½mv²",
      "Claiming a machine can be 100% efficient — friction always wastes some energy",
    ],
    realLifeLink:
      "Hydroelectric dams convert gravitational PE of stored water into electrical energy; phones convert chemical energy of batteries into light and sound.",
  },
  principles: [
    {
      kind: "formula",
      title: "Kinetic energy",
      statement: "KE = ½mv².",
    },
    {
      kind: "formula",
      title: "Gravitational potential energy",
      statement: "PE = mgh.",
    },
    {
      kind: "law",
      title: "Conservation of energy",
      statement:
        "Energy cannot be created or destroyed; it only changes from one form to another.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-energy-1",
      difficulty: "foundation",
      prompt: "Which form of energy does a stretched elastic band store?",
      answer: {
        type: "mcq",
        options: ["Kinetic", "Elastic potential", "Nuclear", "Sound"],
        correctIndex: 1,
      },
      finalAnswer: "Elastic potential energy",
      steps: [
        s(
          "A stretched band stores energy due to its deformation — elastic potential energy.",
          "Potential energy is stored energy waiting to be released.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-energy-2",
      difficulty: "standard",
      prompt: "Calculate the kinetic energy of a 4 kg object moving at 3 m/s.",
      answer: { type: "numeric", value: 18, unit: "J" },
      finalAnswer: "18 J",
      steps: [
        s("KE = ½mv² = ½ × 4 × 3².", "Use the kinetic energy formula.", "M1"),
        s("½ × 4 × 9 = 18 J.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-energy-3",
      difficulty: "standard",
      prompt: "State the principle of conservation of energy.",
      answer: {
        type: "text",
        accepted: [
          "energy cannot be created or destroyed",
          "energy is only converted from one form to another",
          "total energy remains constant",
        ],
      },
      finalAnswer:
        "Energy cannot be created or destroyed; it is only converted from one form to another.",
      steps: [
        s(
          "The total energy of an isolated system remains constant.",
          "Energy changes form, not quantity.",
          "B1",
        ),
        s(
          "What is 'lost' as heat still exists as thermal energy.",
          "Dissipation is conversion, not destruction.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-energy-4",
      difficulty: "advanced",
      prompt:
        "A machine takes in 500 J of energy and delivers 400 J of useful work. Calculate its efficiency.",
      answer: { type: "numeric", value: 80, unit: "%", tolerance: 1 },
      finalAnswer: "80%",
      steps: [
        s(
          "Efficiency = (useful output ÷ total input) × 100 = (400 ÷ 500) × 100.",
          "Apply the efficiency formula.",
          "M1",
        ),
        s("0.8 × 100 = 80%.", "Evaluate and express as a percentage.", "A1"),
      ],
    }),
  ],
});

const waves = makeConcept({
  slug: "waves-sound-and-light-basics",
  title: "Waves: sound and light basics",
  summary:
    "Describe wave motion, distinguish transverse and longitudinal waves, and relate wave properties to sound and light.",
  lesson: {
    objectives: [
      "Describe the parts of a wave: crest, trough, wavelength and amplitude",
      "Distinguish transverse from longitudinal waves",
      "Relate wave speed, frequency and wavelength; explain echoes and the speed of sound",
    ],
    explanation: [
      "A wave is a disturbance that transfers energy without transferring matter. In a transverse wave, particles vibrate at right angles to the direction of travel (e.g. light, waves on a string); in a longitudinal wave, particles vibrate parallel to the direction of travel (e.g. sound). Key terms: crest (highest point), trough (lowest point), wavelength (distance between successive crests or troughs, in metres), amplitude (maximum displacement from the rest position) and frequency (number of waves per second, in hertz, Hz).",
      "Wave speed, frequency and wavelength are related by v = fλ, where v is speed in m/s, f is frequency in Hz and λ is wavelength in metres. Sound is a longitudinal wave that needs a material medium — it cannot travel through a vacuum. It travels fastest in solids, slower in liquids and slowest in gases. The speed of sound in air is about 330–340 m/s, increasing with temperature.",
      "An echo is the reflection of sound waves back to the source. The distance to a reflecting surface can be found from d = vt/2, where v is the speed of sound and t is the time between the sound and its echo (the factor 2 accounts for the round trip). Light is an electromagnetic wave that travels at about 3 × 10⁸ m/s in a vacuum and does not need a medium.",
    ],
    keyFacts: [
      {
        title: "Transverse wave",
        statement:
          "Particles vibrate perpendicular to the direction of travel; e.g. light.",
      },
      {
        title: "Longitudinal wave",
        statement: "Particles vibrate parallel to travel; e.g. sound.",
      },
      {
        title: "Wave equation",
        statement: "v = fλ (speed = frequency × wavelength).",
      },
      {
        title: "Speed of sound",
        statement:
          "About 330–340 m/s in air; fastest in solids, cannot travel in a vacuum.",
      },
      {
        title: "Echo",
        statement: "Reflection of sound; distance d = vt/2 for the round trip.",
      },
    ],
    workedExample: {
      problem:
        "A wave has frequency 5 Hz and wavelength 2 m. Calculate its speed.",
      steps: ["v = fλ = 5 × 2.", "v = 10 m/s."],
      answer: "10 m/s",
    },
    commonMistakes: [
      "Saying sound travels through space — it needs a material medium",
      "Forgetting the factor of 2 in echo distance calculations",
      "Confusing frequency (Hz) with wavelength (m)",
    ],
    realLifeLink:
      "Sonar uses echoes to measure ocean depths and locate submarines; ultrasound scans use high-frequency sound in medicine.",
  },
  principles: [
    {
      kind: "formula",
      title: "Wave speed",
      statement: "v = fλ.",
    },
    {
      kind: "law",
      title: "Sound needs a medium",
      statement:
        "Sound is a mechanical longitudinal wave and cannot travel through a vacuum.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-waves-1",
      difficulty: "foundation",
      prompt: "Which of these is a transverse wave?",
      answer: {
        type: "mcq",
        options: ["Sound in air", "Light", "Ultrasound", "A drum beat"],
        correctIndex: 1,
      },
      finalAnswer: "Light",
      steps: [
        s(
          "Light is an electromagnetic transverse wave; sound waves are longitudinal.",
          "Transverse waves vibrate perpendicular to travel.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-waves-2",
      difficulty: "standard",
      prompt:
        "A wave has frequency 50 Hz and wavelength 4 m. Calculate its speed.",
      answer: { type: "numeric", value: 200, unit: "m/s" },
      finalAnswer: "200 m/s",
      steps: [
        s("v = fλ = 50 × 4.", "Apply the wave equation.", "M1"),
        s("v = 200 m/s.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-waves-3",
      difficulty: "standard",
      prompt: "Why can sound not travel through space?",
      answer: {
        type: "text",
        accepted: [
          "it needs a material medium",
          "space is a vacuum with no particles to vibrate",
          "sound is mechanical and requires a medium",
        ],
      },
      finalAnswer:
        "Sound is a mechanical wave that needs particles of a material medium to vibrate; space is a vacuum with no such particles.",
      steps: [
        s(
          "Sound travels by particles vibrating and passing energy to neighbours.",
          "Without particles, there is nothing to carry the vibration.",
          "B1",
        ),
        s(
          "Space is a vacuum, so sound cannot propagate there.",
          "Light, being electromagnetic, does travel through space.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-waves-4",
      difficulty: "advanced",
      prompt:
        "A student claps near a cliff and hears the echo after 2 s. Taking the speed of sound as 340 m/s, calculate the distance to the cliff.",
      answer: { type: "numeric", value: 340, unit: "m" },
      finalAnswer: "340 m",
      steps: [
        s(
          "The sound travels to the cliff and back: total distance = vt = 340 × 2 = 680 m.",
          "Use distance = speed × time for the round trip.",
          "M1",
        ),
        s(
          "Distance to cliff = 680 ÷ 2 = 340 m.",
          "Halve the round-trip distance.",
          "A1",
        ),
      ],
      notes: [
        "The factor of 2 is essential: the sound makes a return journey.",
      ],
    }),
  ],
});

/** KCSE Form 1 Physics seed, kept separate from CBE grades. */
export const kcsePhysicsForm1: GradeSeed = {
  subject: "kcse-physics",
  grade: 1,
  strands: [
    {
      slug: "physical-quantities-and-measurement",
      title: "Physical Quantities and Measurement",
      subStrands: [
        {
          slug: "measurement-and-si-units",
          title: "Measurement and SI units",
          description:
            "Physical quantities, SI base and derived units, and unit prefixes.",
          concepts: [measurement],
        },
        ...kcsePhysicsF1Extras.measurement,
      ],
    },
    {
      slug: "motion",
      title: "Motion",
      subStrands: [
        {
          slug: "speed-velocity-and-acceleration",
          title: "Speed, velocity and acceleration",
          description:
            "Describing motion and applying the equations of motion.",
          concepts: [motion],
        },
      ],
    },
    {
      slug: "forces",
      title: "Forces",
      subStrands: [
        {
          slug: "gravity-and-friction",
          title: "Gravity and friction",
          description: "Common forces, mass versus weight, and friction.",
          concepts: [forces],
        },
        ...kcsePhysicsF1Extras.forces,
      ],
    },
    {
      slug: "energy",
      title: "Energy",
      subStrands: [
        {
          slug: "forms-and-conservation-of-energy",
          title: "Forms and conservation of energy",
          description:
            "Forms of energy, kinetic and potential energy, efficiency.",
          concepts: [energy],
        },
      ],
    },
    {
      slug: "waves",
      title: "Waves",
      subStrands: [
        {
          slug: "sound-and-light-basics",
          title: "Sound and light basics",
          description:
            "Wave properties, v = fλ, echoes and the nature of sound and light.",
          concepts: [waves],
        },
      ],
    },
    ...kcsePhysF1ExpandA,
    ...kcsePhysF1ExpandB,
  ],
};
