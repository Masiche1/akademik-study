import type { SubStrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 1 Physics — gap-fill content.
 * Adds the missing Form 1 topics: density (physical quantities /
 * measurement strand) and pressure (forces strand), covering
 * definitions, equations, measurement techniques and applications. */

const density = makeConcept({
  slug: "density",
  title: "Density",
  summary:
    "Define density, use rho = m/V, measure the density of regular and irregular solids, and explain floating and sinking.",
  lesson: {
    objectives: [
      "Define density as mass per unit volume",
      "Calculate density using rho = m/V",
      "Measure density of irregular solids by displacement",
      "Explain why objects float or sink",
    ],
    explanation: [
      "Density is the mass of a substance per unit volume. It is a physical property that identifies a material — lead is denser than aluminium even though a small piece of lead and a large sheet of aluminium may have the same mass.",
      "The equation is density = mass / volume, written rho = m/V. The SI unit is kilogram per cubic metre (kg/m^3); for small objects g/cm^3 is convenient (1 g/cm^3 = 1000 kg/m^3).",
      "To find the density of an irregular solid (like a stone), measure its mass on a balance, then find its volume by water displacement: volume = final volume - initial volume in a measuring cylinder. Density = mass / volume.",
      "An object floats in a fluid when its average density is less than the fluid's density, and sinks when it is greater. Ships float because their average density (hull plus air spaces) is less than seawater's.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement:
          "Density = mass per unit volume; a characteristic property of a substance.",
      },
      {
        title: "Equation",
        statement: "rho = m/V; SI unit kg/m^3, common unit g/cm^3.",
      },
      {
        title: "Irregular solids",
        statement:
          "Volume found by water displacement in a measuring cylinder.",
      },
      {
        title: "Floating",
        statement:
          "Floats when its density is less than the fluid; sinks when greater.",
      },
    ],
    workedExample: {
      problem:
        "A metal block has mass 54 g and volume 20 cm^3. Calculate its density in g/cm^3.",
      steps: [
        "Write down the formula: density = mass / volume.",
        "Substitute the values: rho = 54 g / 20 cm^3.",
        "Evaluate: rho = 2.7 g/cm^3.",
      ],
      answer: "Density = 2.7 g/cm^3.",
    },
    commonMistakes: [
      "Inverting the formula — using V/m instead of m/V",
      "Reading the water level at the bottom of the meniscus instead of the bottom",
      "Forgetting to subtract the initial water volume from the final volume",
    ],
    realLifeLink:
      "Hydrometers measure the density of milk and battery acid; gold's high density is why it sinks while wood floats.",
  },
  principles: [
    {
      kind: "formula",
      title: "Density",
      statement: "rho = m/V — mass divided by volume.",
    },
    {
      kind: "principle",
      title: "Displacement",
      statement:
        "The volume of an irregular solid equals the volume of water it displaces.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-density-01",
      difficulty: "foundation",
      prompt: "Define density.",
      answer: {
        type: "text",
        accepted: [
          "mass per unit volume",
          "the mass of a substance divided by its volume",
          "mass per unit volume of a substance",
        ],
      },
      finalAnswer: "Density is the mass of a substance per unit volume.",
      steps: [s("Density = mass / volume.", "Definition of density.", "B1")],
    }),
    vq({
      key: "kcse-f1-phys-density-02",
      difficulty: "foundation",
      prompt:
        "A cube of side 2 cm has mass 16 g. Calculate its density in g/cm^3.",
      answer: { type: "numeric", value: 2, unit: "g/cm^3" },
      finalAnswer: "Density = 2 g/cm^3.",
      steps: [
        s("Volume of cube = side^3 = 2^3 = 8 cm^3.", "Volume of a cube.", "M1"),
        s(
          "Density = m/V = 16 g / 8 cm^3 = 2 g/cm^3.",
          "Apply rho = m/V.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-density-03",
      difficulty: "standard",
      prompt:
        "A stone of mass 45 g is lowered into a measuring cylinder containing water. The water level rises from 40 cm^3 to 60 cm^3. Calculate the density of the stone.",
      answer: { type: "numeric", value: 2.25, unit: "g/cm^3", tolerance: 0.01 },
      finalAnswer: "Density = 2.25 g/cm^3.",
      steps: [
        s(
          "Volume of stone = 60 - 40 = 20 cm^3.",
          "Volume by water displacement.",
          "M1",
        ),
        s("Density = 45 g / 20 cm^3 = 2.25 g/cm^3.", "Apply rho = m/V.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-density-04",
      difficulty: "standard",
      prompt:
        "Explain why a steel needle sinks in water while a steel ship floats.",
      answer: {
        type: "text",
        accepted: [
          "the ship's average density is less than water because of air spaces inside the hull",
          "the needle's density is greater than water; the ship's average density is less than water",
          "the ship contains air so its average density is less than water, while the needle is solid steel denser than water",
        ],
      },
      finalAnswer:
        "The needle is solid steel (denser than water) and sinks; the ship's average density including its air-filled hull is less than water's, so it floats.",
      steps: [
        s(
          "Compare average densities.",
          "Floating depends on average density vs the fluid.",
          "B1",
        ),
        s(
          "The hollow hull traps air, lowering the ship's average density below water's.",
          "Apply the floating rule.",
          "A1",
        ),
      ],
    }),
  ],
});

const pressure = makeConcept({
  slug: "pressure",
  title: "Pressure",
  summary:
    "Define pressure, use P = F/A, describe pressure in liquids and the atmosphere, and explain applications such as hydraulic systems.",
  lesson: {
    objectives: [
      "Define pressure as force per unit area",
      "Calculate pressure using P = F/A",
      "Describe pressure variation in liquids and the atmosphere",
      "Explain applications of pressure",
    ],
    explanation: [
      "Pressure is the force acting per unit area. A sharp knife cuts easily because its small cutting edge produces a very large pressure for the same force. The equation is P = F/A, where F is force in newtons and A is area in square metres; the unit is the pascal (Pa = N/m^2).",
      "Pressure in a liquid increases with depth because the weight of the liquid above presses down. Pressure also acts equally in all directions at a given depth — this is why a dam is built thicker at the bottom.",
      "The atmosphere exerts pressure on all surfaces. At sea level it is about 101,325 Pa (101.3 kPa). Barometers measure atmospheric pressure; the mercury column in a mercury barometer is about 760 mm high at sea level.",
      "Applications: syringes and suction cups use atmospheric pressure; hydraulic presses use Pascal's principle — pressure applied to a small piston is transmitted equally to a large piston, multiplying force. Snowshoes spread weight over a larger area to reduce pressure.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement: "Pressure = force per unit area; unit pascal (Pa).",
      },
      {
        title: "Equation",
        statement: "P = F/A — force divided by area in contact.",
      },
      {
        title: "Liquids",
        statement:
          "Pressure increases with depth and acts equally in all directions.",
      },
      {
        title: "Atmosphere",
        statement: "About 101.3 kPa at sea level; measured by barometers.",
      },
    ],
    workedExample: {
      problem:
        "A force of 200 N acts on an area of 0.5 m^2. Calculate the pressure exerted.",
      steps: [
        "Write down the formula: pressure = force / area.",
        "Substitute the values: P = 200 N / 0.5 m^2.",
        "Evaluate: P = 400 Pa.",
      ],
      answer: "Pressure = 400 Pa.",
    },
    commonMistakes: [
      "Using P = F x A instead of P = F/A",
      "Forgetting that pressure depends on both force and area",
      "Thinking pressure in a liquid acts only downwards — it acts equally in all directions",
    ],
    realLifeLink:
      "Needles, syringes, hydraulic jacks, dams and snowshoes all exploit the relationship between force, area and pressure.",
  },
  principles: [
    {
      kind: "formula",
      title: "Pressure",
      statement: "P = F/A — force divided by area.",
    },
    {
      kind: "law",
      title: "Pascal's principle",
      statement:
        "Pressure applied to an enclosed fluid is transmitted equally in all directions.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-phys-pressure-01",
      difficulty: "foundation",
      prompt: "Define pressure and give its SI unit.",
      answer: {
        type: "text",
        accepted: [
          "force per unit area; pascal",
          "pressure is force acting per unit area, measured in pascals",
          "force divided by area; Pa",
        ],
      },
      finalAnswer:
        "Pressure is force acting per unit area; its SI unit is the pascal (Pa).",
      steps: [
        s("P = F/A.", "Definition of pressure.", "B1"),
        s("Unit = pascal (Pa).", "SI unit of pressure.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-pressure-02",
      difficulty: "foundation",
      prompt:
        "A 60 N force acts on an area of 0.3 m^2. Calculate the pressure.",
      answer: { type: "numeric", value: 200, unit: "Pa" },
      finalAnswer: "Pressure = 200 Pa.",
      steps: [
        s("P = F/A = 60 N / 0.3 m^2.", "Substitute into the formula.", "M1"),
        s("P = 200 Pa.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-phys-pressure-03",
      difficulty: "standard",
      prompt:
        "Explain why a sharp knife cuts more easily than a blunt one when the same force is applied.",
      answer: {
        type: "text",
        accepted: [
          "the sharp edge has a smaller area so the same force produces greater pressure",
          "smaller area means higher pressure for the same force",
          "the sharp knife concentrates the force on a smaller area producing greater pressure",
        ],
      },
      finalAnswer:
        "The sharp edge has a much smaller area, so the same force produces a much larger pressure and cuts more easily.",
      steps: [
        s(
          "P = F/A; for fixed F, smaller A gives larger P.",
          "Inverse relationship between pressure and area.",
          "B1",
        ),
        s(
          "Sharp edge = small area = high pressure = easy cutting.",
          "Apply to the knife situation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-phys-pressure-04",
      difficulty: "advanced",
      prompt:
        "State Pascal's principle and explain how a hydraulic jack uses it to lift a heavy vehicle.",
      answer: {
        type: "text",
        accepted: [
          "pressure applied to an enclosed fluid is transmitted equally in all directions; force on the small piston creates pressure that acts on the large piston producing a larger force",
          "pascal's principle: pressure is transmitted equally; small force on small piston becomes large force on large piston",
          "pressure applied to confined fluid is transmitted equally throughout; the ratio of piston areas multiplies the force",
        ],
      },
      finalAnswer:
        "Pascal's principle: pressure in an enclosed fluid is transmitted equally. A small force on the small piston creates pressure that acts on the large piston; since the large piston has a bigger area, it produces a much larger force that lifts the vehicle.",
      steps: [
        s(
          "State Pascal's principle.",
          "Pressure transmitted equally in all directions in a confined fluid.",
          "B1",
        ),
        s(
          "F_large = P x A_large is bigger than F_small = P x A_small for the same pressure.",
          "Force multiplication via area ratio.",
          "A1",
        ),
      ],
    }),
  ],
});

const measurementExtras: SubStrandSeed[] = [
  {
    slug: "density",
    title: "Density",
    description: "Mass per unit volume, measurement and floating/sinking.",
    concepts: [density],
  },
];

const forcesExtras: SubStrandSeed[] = [
  {
    slug: "pressure",
    title: "Pressure",
    description: "Force per unit area, liquid and atmospheric pressure.",
    concepts: [pressure],
  },
];

export const kcsePhysicsF1Extras: {
  measurement: SubStrandSeed[];
  forces: SubStrandSeed[];
} = { measurement: measurementExtras, forces: forcesExtras };
