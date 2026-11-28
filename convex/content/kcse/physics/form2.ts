import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcsePhysF2ExpandA } from "./form2_expand_a.ts";
import { kcsePhysF2ExpandB } from "./form2_expand_b.ts";

/* KCSE Form 2 Physics — old 8-4-4 syllabus.
 * Covers: heat (temperature scales, thermal expansion, specific heat
 * capacity, latent heat, gas laws) and machines (levers, pulleys,
 * velocity ratio, mechanical advantage, efficiency). */

/* ------------------------------------------------------------------ */
/* Heat                                                                */
/* ------------------------------------------------------------------ */

const temperature = makeConcept({
  slug: "temperature-and-thermometers",
  title: "Temperature and thermometers",
  summary:
    "Compare temperature scales, describe liquid-in-glass and clinical thermometers, and explain thermal expansion.",
  lesson: {
    objectives: [
      "Convert between Celsius, Fahrenheit and Kelvin scales",
      "Describe how liquid-in-glass and clinical thermometers work",
      "Explain thermal expansion of solids, liquids and gases",
    ],
    explanation: [
      "Temperature measures the degree of hotness or coldness of a substance. The Celsius scale sets 0 °C at the ice point and 100 °C at the steam point of water. The Kelvin scale sets 0 K at absolute zero and uses the same interval size, so T(K) = t(°C) + 273. Fahrenheit uses different fixed points; t(°F) = (9/5)t(°C) + 32.",
      "A liquid-in-glass thermometer uses mercury or alcohol that expands when heated. The clinical thermometer has a constriction that holds the reading and is read after removal from the body. Thermometers must be calibrated against fixed points (ice point and steam point).",
      "Thermal expansion is the increase in size of a substance when heated. Solids expand in all directions — this is why gaps are left in railway tracks and bridges have expansion joints. Liquids expand more than solids and are used in thermometers. Gases expand the most and obey the gas laws.",
    ],
    keyFacts: [
      {
        title: "Scales",
        statement:
          "°C: ice point 0, steam point 100; K = °C + 273; °F = (9/5)°C + 32.",
      },
      {
        title: "Thermometers",
        statement:
          "Liquid-in-glass uses expansion; clinical thermometer has a constriction.",
      },
      {
        title: "Expansion",
        statement:
          "Solids expand least, liquids more, gases most; gaps needed in structures.",
      },
    ],
    workedExample: {
      problem: "Convert 37 °C to Kelvin and Fahrenheit.",
      steps: [
        "K = 37 + 273 = 310 K.",
        "°F = (9/5)(37) + 32 = 66.6 + 32 = 98.6 °F.",
      ],
      answer: "310 K and 98.6 °F.",
    },
    commonMistakes: [
      "Adding 273 to °F instead of °C",
      "Forgetting that gas expansion is greatest",
      "Thinking solids do not expand — they do, just less",
    ],
    realLifeLink:
      "Thermometers measure body temperature and oven heat; expansion joints in bridges and gaps in railway tracks prevent heat damage.",
  },
  principles: [
    {
      kind: "formula",
      title: "Temperature conversion",
      statement: "T(K) = t(°C) + 273; t(°F) = (9/5)t(°C) + 32.",
    },
    {
      kind: "principle",
      title: "Thermal expansion",
      statement:
        "Substances expand when heated; solids expand least, gases most.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-phys-temp-01",
      difficulty: "foundation",
      prompt: "Convert 25 °C to Kelvin.",
      answer: { type: "numeric", value: 298, unit: "K" },
      finalAnswer: "298 K.",
      steps: [
        s("K = °C + 273 = 25 + 273.", "Kelvin conversion.", "M1"),
        s("= 298 K.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-temp-02",
      difficulty: "foundation",
      prompt: "Why does a clinical thermometer have a constriction?",
      answer: {
        type: "text",
        accepted: [
          "to hold the mercury in place so the reading can be taken after removal from the body",
          "it prevents the mercury from flowing back so the reading stays",
          "the constriction traps the mercury column at the maximum reading",
        ],
      },
      finalAnswer:
        "The constriction stops the mercury from retreating, so the maximum temperature reading is retained after the thermometer is removed.",
      steps: [
        s("Constriction traps mercury.", "Purpose of the constriction.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-temp-03",
      difficulty: "standard",
      prompt: "Explain why gaps are left between sections of a railway track.",
      answer: {
        type: "text",
        accepted: [
          "the rails expand when heated and would buckle without gaps",
          "thermal expansion of the metal rails needs room to expand",
          "rails expand in hot weather and gaps prevent buckling",
        ],
      },
      finalAnswer:
        "The steel rails expand when they get hot; without gaps they would buckle or bend, so expansion gaps are left to accommodate the increase in length.",
      steps: [
        s("Rails expand when heated.", "Thermal expansion of solids.", "B1"),
        s("Gaps prevent buckling.", "Application.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-temp-04",
      difficulty: "advanced",
      prompt: "Convert 212 °F to Celsius and Kelvin.",
      answer: {
        type: "text",
        accepted: ["100 °C and 373 K", "100°C, 373K", "100 and 373"],
      },
      finalAnswer: "100 °C and 373 K.",
      steps: [
        s(
          "°C = (5/9)(212 - 32) = (5/9)(180) = 100 °C.",
          "Fahrenheit to Celsius.",
          "M1",
        ),
        s("K = 100 + 273 = 373 K.", "Convert to Kelvin.", "A1"),
      ],
    }),
  ],
});

const specificHeatLatent = makeConcept({
  slug: "specific-heat-capacity-and-latent-heat",
  title: "Specific heat capacity and latent heat",
  summary:
    "Use Q = mcΔT and Q = mL to calculate heat energy, and explain why water has a high specific heat capacity.",
  lesson: {
    objectives: [
      "Define specific heat capacity and latent heat",
      "Calculate heat energy using Q = mcΔT and Q = mL",
      "Explain heating curves and the role of water's high specific heat capacity",
    ],
    explanation: [
      "Specific heat capacity c is the heat energy needed to raise the temperature of 1 kg of a substance by 1 °C. The heat supplied is Q = mcΔT where Q is in joules, m in kg, c in J/(kg·°C) and ΔT is the temperature change. Water has an unusually high c ≈ 4200 J/(kg·°C), which is why it is used in cooling systems and why coastal areas have mild climates.",
      "Latent heat is the heat needed to change the state of a substance without changing its temperature. The specific latent heat L is the energy per kilogram: Q = mL. Specific latent heat of fusion L_f applies to melting/freezing; specific latent heat of vaporisation L_v applies to boiling/condensing (L_v is much larger than L_f for the same substance).",
      "A heating curve shows temperature against heat supplied: temperature rises while heating a solid, stays constant during melting (latent heat of fusion), rises again for the liquid, stays constant during boiling (latent heat of vaporisation), then rises for the gas.",
    ],
    keyFacts: [
      {
        title: "Specific heat capacity",
        statement: "Q = mcΔT; unit J/(kg·°C).",
      },
      {
        title: "Water",
        statement: "c ≈ 4200 J/(kg·°C) — unusually high.",
      },
      {
        title: "Latent heat",
        statement: "Q = mL; L_f for fusion, L_v for vaporisation.",
      },
      {
        title: "Heating curve",
        statement: "Plateaus at melting and boiling points.",
      },
    ],
    workedExample: {
      problem:
        "Calculate the heat needed to raise 2 kg of water from 20 °C to 80 °C. (c = 4200 J/(kg·°C))",
      steps: [
        "ΔT = 80 - 20 = 60 °C.",
        "Q = mcΔT = 2 × 4200 × 60 = 504,000 J = 504 kJ.",
      ],
      answer: "504 kJ.",
    },
    commonMistakes: [
      "Using mass in grams instead of kilograms",
      "Forgetting that temperature does not change during a state change",
      "Confusing specific heat capacity with latent heat",
    ],
    realLifeLink:
      "Water's high specific heat keeps car engines cool and moderates sea breezes; latent heat of vaporisation powers steam engines and sweating cools the body.",
  },
  principles: [
    {
      kind: "formula",
      title: "Specific heat capacity",
      statement: "Q = mcΔT.",
    },
    {
      kind: "formula",
      title: "Latent heat",
      statement: "Q = mL; L_f for fusion, L_v for vaporisation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-phys-shc-01",
      difficulty: "foundation",
      prompt: "Define specific heat capacity.",
      answer: {
        type: "text",
        accepted: [
          "the heat energy needed to raise the temperature of 1 kg of a substance by 1 °C",
          "heat required per kilogram per degree temperature rise",
          "energy needed to raise 1 kg of the substance by 1 degree",
        ],
      },
      finalAnswer:
        "Specific heat capacity is the heat energy needed to raise the temperature of 1 kg of a substance by 1 °C.",
      steps: [
        s("Per kg, per °C.", "Definition of specific heat capacity.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-shc-02",
      difficulty: "foundation",
      prompt:
        "Calculate the heat needed to raise 0.5 kg of water by 30 °C. (c = 4200 J/(kg·°C))",
      answer: { type: "numeric", value: 63000, unit: "J" },
      finalAnswer: "63,000 J (63 kJ).",
      steps: [
        s("Q = mcΔT = 0.5 × 4200 × 30.", "Apply Q = mcΔT.", "M1"),
        s("= 63,000 J.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-shc-03",
      difficulty: "standard",
      prompt:
        "Explain why the temperature stays constant while ice melts even though heat is being supplied.",
      answer: {
        type: "text",
        accepted: [
          "the heat supplied is used to break the bonds between particles (latent heat of fusion) rather than raise the temperature",
          "energy goes into changing the state from solid to liquid, not into raising temperature",
          "the heat is used as latent heat to melt the ice, so temperature stays at 0 °C",
        ],
      },
      finalAnswer:
        "The supplied heat is used as latent heat of fusion to break the bonds holding particles in the solid lattice, so the temperature remains constant at the melting point until all the ice has melted.",
      steps: [
        s("State change needs energy.", "Latent heat concept.", "B1"),
        s(
          "Energy breaks bonds, not raises temperature.",
          "Explain the plateau.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-phys-shc-04",
      difficulty: "advanced",
      prompt:
        "0.2 kg of steam at 100 °C is condensed to water at 100 °C. Calculate the heat released. (L_v = 2.26 × 10^6 J/kg)",
      answer: { type: "numeric", value: 452000, unit: "J" },
      finalAnswer: "452,000 J (452 kJ).",
      steps: [
        s(
          "Q = mL_v = 0.2 × 2.26 × 10^6.",
          "Latent heat of vaporisation.",
          "M1",
        ),
        s("= 452,000 J released.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

const gasLaws = makeConcept({
  slug: "gas-laws",
  title: "Gas laws",
  summary:
    "State and apply Boyle's law, Charles' law and the pressure law for a fixed mass of gas.",
  lesson: {
    objectives: [
      "State Boyle's law (pressure vs volume at constant temperature)",
      "State Charles' law (volume vs temperature at constant pressure)",
      "State the pressure law (pressure vs temperature at constant volume)",
      "Combine the laws into PV/T = constant",
    ],
    explanation: [
      "For a fixed mass of gas, the three gas laws describe how pressure P, volume V and absolute temperature T relate when one variable is held constant. Boyle's law: at constant temperature, P × V = constant, so P ∝ 1/V — doubling pressure halves the volume. Charles' law: at constant pressure, V/T = constant, so V ∝ T — the volume is directly proportional to absolute temperature. The pressure law: at constant volume, P/T = constant.",
      "Combined, PV/T = constant for a fixed mass of gas. Temperature must always be in kelvin for gas law calculations — using Celsius gives wrong answers because the laws are proportional to absolute temperature.",
      "The kinetic theory explains the laws: pressure is caused by gas particles colliding with the container walls; heating increases particle speed and collision frequency/force, raising pressure or volume.",
    ],
    keyFacts: [
      {
        title: "Boyle's law",
        statement: "P × V = constant at constant T; P ∝ 1/V.",
      },
      {
        title: "Charles' law",
        statement: "V/T = constant at constant P; V ∝ T (kelvin).",
      },
      {
        title: "Pressure law",
        statement: "P/T = constant at constant V; P ∝ T.",
      },
      {
        title: "Combined",
        statement: "PV/T = constant; temperature in kelvin.",
      },
    ],
    workedExample: {
      problem:
        "A gas occupies 2 dm^3 at a pressure of 100 kPa. What is its volume when the pressure is reduced to 50 kPa at the same temperature?",
      steps: [
        "Boyle's law: P1V1 = P2V2.",
        "100 × 2 = 50 × V2 → V2 = 200/50 = 4 dm^3.",
      ],
      answer: "4 dm^3.",
    },
    commonMistakes: [
      "Using Celsius instead of kelvin in Charles' law or the pressure law",
      "Applying Boyle's law when temperature is changing",
      "Forgetting that PV/T = constant requires a fixed mass of gas",
    ],
    realLifeLink:
      "Syringes, bicycle pumps, aerosol cans and diving bells all demonstrate the gas laws; divers must manage pressure changes with depth.",
  },
  principles: [
    {
      kind: "law",
      title: "Boyle's law",
      statement: "P1V1 = P2V2 at constant temperature.",
    },
    {
      kind: "law",
      title: "Charles' and pressure laws",
      statement: "V1/T1 = V2/T2 at constant P; P1/T1 = P2/T2 at constant V.",
    },
    {
      kind: "formula",
      title: "Combined gas law",
      statement: "P1V1/T1 = P2V2/T2 with T in kelvin.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-phys-gas-01",
      difficulty: "foundation",
      prompt: "State Boyle's law.",
      answer: {
        type: "text",
        accepted: [
          "for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume",
          "P × V = constant at constant temperature",
          "pressure times volume is constant when temperature is constant",
        ],
      },
      finalAnswer:
        "For a fixed mass of gas at constant temperature, pressure is inversely proportional to volume (P × V = constant).",
      steps: [
        s("Constant T, fixed mass.", "Conditions of Boyle's law.", "B1"),
        s("P ∝ 1/V.", "Inverse relationship.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-gas-02",
      difficulty: "foundation",
      prompt:
        "A gas at constant pressure occupies 3 dm^3 at 300 K. Find its volume at 400 K.",
      answer: { type: "numeric", value: 4, unit: "dm^3" },
      finalAnswer: "4 dm^3.",
      steps: [
        s("V1/T1 = V2/T2: 3/300 = V2/400.", "Charles' law.", "M1"),
        s("V2 = (3 × 400)/300 = 4 dm^3.", "Solve for V2.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-gas-03",
      difficulty: "standard",
      prompt:
        "A fixed mass of gas has pressure 80 kPa and volume 5 dm^3 at constant temperature. Find the pressure when the volume is compressed to 2 dm^3.",
      answer: { type: "numeric", value: 200, unit: "kPa" },
      finalAnswer: "200 kPa.",
      steps: [
        s("P1V1 = P2V2: 80 × 5 = P2 × 2.", "Boyle's law.", "M1"),
        s("P2 = 400/2 = 200 kPa.", "Solve for P2.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-gas-04",
      difficulty: "advanced",
      prompt:
        "A gas occupies 2 dm^3 at 27 °C and 100 kPa. Calculate its volume at 127 °C and 200 kPa.",
      answer: { type: "numeric", value: 1.33, unit: "dm^3", tolerance: 0.01 },
      finalAnswer: "≈ 1.33 dm^3.",
      steps: [
        s(
          "Convert to kelvin: T1 = 300 K, T2 = 400 K.",
          "Gas laws need kelvin.",
          "M1",
        ),
        s(
          "P1V1/T1 = P2V2/T2 → V2 = (100 × 2 × 400)/(200 × 300) = 80000/60000 = 1.33 dm^3.",
          "Combined gas law.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Machines                                                            */
/* ------------------------------------------------------------------ */

const machines = makeConcept({
  slug: "machines",
  title: "Machines",
  summary:
    "Describe simple machines — levers and pulley systems — and calculate velocity ratio, mechanical advantage and efficiency.",
  lesson: {
    objectives: [
      "Identify levers, pulleys and their classes",
      "Calculate velocity ratio, mechanical advantage and efficiency",
      "Explain how machines make work easier",
    ],
    explanation: [
      "A machine is a device that multiplies force or changes its direction to make work easier. Work done = force × distance; machines do not create energy — they trade force for distance. The three classes of lever depend on the relative positions of the effort, load and fulcrum.",
      "Pulleys redirect force and can multiply it: a single fixed pulley only changes direction (MA = 1); a single movable pulley halves the effort (MA = 2); a block and tackle with n supporting strands gives MA = n.",
      "Velocity ratio (VR) is the distance moved by the effort divided by the distance moved by the load: VR = D_effort / D_load. Mechanical advantage (MA) is load force / effort force. Efficiency = (MA / VR) × 100% — always less than 100% because some work is lost overcoming friction.",
    ],
    keyFacts: [
      {
        title: "Work",
        statement:
          "Work = force × distance; machines trade force for distance.",
      },
      {
        title: "Velocity ratio",
        statement: "VR = distance moved by effort / distance moved by load.",
      },
      {
        title: "Mechanical advantage",
        statement: "MA = load / effort.",
      },
      {
        title: "Efficiency",
        statement: "Efficiency = (MA / VR) × 100%, always < 100%.",
      },
    ],
    workedExample: {
      problem:
        "A pulley system lifts a 600 N load with an effort of 200 N. The effort moves 4 m while the load rises 1 m. Find VR, MA and efficiency.",
      steps: [
        "VR = 4/1 = 4; MA = 600/200 = 3.",
        "Efficiency = (3/4) × 100% = 75%.",
      ],
      answer: "VR = 4, MA = 3, efficiency = 75%.",
    },
    commonMistakes: [
      "Thinking machines create energy — they only change force/distance",
      "Confusing velocity ratio with mechanical advantage",
      "Forgetting efficiency is always below 100% due to friction",
    ],
    realLifeLink:
      "Cranes, wheelbarrows, bicycle gears and construction hoists are all machines that multiply force.",
  },
  principles: [
    {
      kind: "formula",
      title: "Machine ratios",
      statement:
        "VR = D_effort/D_load; MA = load/effort; efficiency = (MA/VR) × 100%.",
    },
    {
      kind: "law",
      title: "Conservation of energy",
      statement:
        "Machines do not create energy; work output never exceeds work input.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-phys-mach-01",
      difficulty: "foundation",
      prompt: "Define mechanical advantage.",
      answer: {
        type: "text",
        accepted: [
          "the ratio of the load to the effort",
          "load force divided by effort force",
          "how many times a machine multiplies the force",
        ],
      },
      finalAnswer: "Mechanical advantage = load / effort.",
      steps: [s("MA = load/effort.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f2-phys-mach-02",
      difficulty: "foundation",
      prompt:
        "A lever lifts a 300 N load with an effort of 100 N. Calculate its mechanical advantage.",
      answer: { type: "numeric", value: 3 },
      finalAnswer: "MA = 3.",
      steps: [
        s("MA = 300/100 = 3.", "Load ÷ effort.", "M1"),
        s("MA = 3.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-mach-03",
      difficulty: "standard",
      prompt:
        "In a pulley system, the effort moves 6 m and the load rises 1.5 m. Calculate the velocity ratio.",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "VR = 4.",
      steps: [
        s("VR = 6/1.5 = 4.", "VR = effort distance / load distance.", "M1"),
        s("VR = 4.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-phys-mach-04",
      difficulty: "advanced",
      prompt:
        "A machine has MA = 5 and VR = 8. Calculate its efficiency and explain why it is not 100%.",
      answer: {
        type: "text",
        accepted: [
          "62.5%; some work is lost overcoming friction",
          "efficiency = (5/8)×100 = 62.5%, friction causes the loss",
          "62.5% because friction wastes some of the work input",
        ],
      },
      finalAnswer:
        "Efficiency = (5/8) × 100% = 62.5%. It is below 100% because some work is wasted overcoming friction between moving parts.",
      steps: [
        s(
          "Efficiency = (MA/VR) × 100% = (5/8) × 100 = 62.5%.",
          "Apply efficiency formula.",
          "M1",
        ),
        s(
          "Friction and other losses reduce efficiency below 100%.",
          "Explain the shortfall.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 2 Physics seed, kept separate from CBE grades. */
export const kcsePhysicsForm2: GradeSeed = {
  subject: "kcse-physics",
  grade: 2,
  strands: [
    {
      slug: "heat",
      title: "Heat",
      subStrands: [
        {
          slug: "temperature-and-expansion",
          title: "Temperature and expansion",
          description:
            "Temperature scales, thermometers and thermal expansion.",
          concepts: [temperature],
        },
        {
          slug: "specific-heat-and-latent-heat",
          title: "Specific heat capacity and latent heat",
          description: "Q = mcΔT, Q = mL and heating curves.",
          concepts: [specificHeatLatent],
        },
        {
          slug: "gas-laws",
          title: "Gas laws",
          description: "Boyle's, Charles' and the pressure law.",
          concepts: [gasLaws],
        },
      ],
    },
    {
      slug: "machines",
      title: "Machines",
      subStrands: [
        {
          slug: "simple-machines",
          title: "Simple machines",
          description:
            "Levers and pulleys; velocity ratio, mechanical advantage, efficiency.",
          concepts: [machines],
        },
      ],
    },
    ...kcsePhysF2ExpandA,
    ...kcsePhysF2ExpandB,
  ],
};
