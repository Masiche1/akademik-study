import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Physics, additional strand: Electricity and Magnetism. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const circuitTable = table(
  ["Quantity", "Symbol", "Unit", "Meaning"],
  [
    ["Current", "I", "A (amperes)", "Flow of charge"],
    ["Voltage", "V", "V (volts)", "Electrical potential difference"],
    ["Resistance", "R", "Ω (ohms)", "Opposition to current"],
    ["Power", "P", "W (watts)", "Rate of energy transfer"],
  ],
  "Basic electrical quantities",
);

const ohmFlow = flow(
  "Applying Ohm's law",
  [
    ["Identify knowns", "What values are given: V, I or R?"],
    ["Choose the formula", "V = IR, I = V/R or R = V/I."],
    ["Substitute", "Put values into the formula with units."],
    ["Calculate", "Solve for the unknown and state units."],
  ],
  { caption: "Ohm's law links voltage, current and resistance." },
);

const magnetTable = table(
  ["Property", "Magnetic", "Non-magnetic"],
  [
    [
      "Materials",
      "Iron, nickel, cobalt, steel",
      "Wood, plastic, copper, aluminium",
    ],
    ["Field lines", "Go from north to south outside magnet", "No field"],
    ["Force", "Attracts or repels other magnets", "No magnetic force"],
    ["Earth's field", "Compass needle aligns with it", "Not affected"],
  ],
  "Magnetic vs non-magnetic materials",
);

export const electricityAndMagnetism: StrandSeed = {
  slug: "electricity-and-magnetism",
  title: "Electricity and Magnetism",
  subStrands: [
    {
      slug: "electric-circuits-and-ohms-law",
      title: "Electric Circuits and Ohm's Law",
      description:
        "Analyse simple circuits and apply Ohm's law to calculate voltage, current and resistance.",
      concepts: [
        makeConcept({
          slug: "ohms-law-and-circuit-analysis",
          title: "Ohm's law and circuit analysis",
          summary:
            "Define voltage, current and resistance and apply Ohm's law V = IR.",
          lesson: {
            objectives: [
              "Define voltage, current and resistance",
              "State Ohm's law",
              "Apply Ohm's law to solve problems",
            ],
            explanation: [
              "Electric current is the flow of electric charge, measured in amperes (A). Voltage is the electrical potential difference that drives current, measured in volts (V). Resistance is the opposition to current flow, measured in ohms (Ω).",
              "Ohm's law states that current is directly proportional to voltage and inversely proportional to resistance: $V = IR$. This means if voltage increases, current increases; if resistance increases, current decreases.",
              "To solve problems, identify the known quantities and the unknown. Rearrange the formula: $I = V/R$ or $R = V/I$. Always include units in your answer.",
              "In series circuits, the same current flows through all components and voltages add. In parallel circuits, voltage is the same across components and currents add. Understanding circuit type is essential for analysis.",
            ],
            keyFacts: [
              {
                title: "Current (I)",
                statement: "Flow of charge, measured in amperes.",
              },
              {
                title: "Voltage (V)",
                statement:
                  "Potential difference driving current, measured in volts.",
              },
              {
                title: "Resistance (R)",
                statement: "Opposition to current, measured in ohms.",
              },
              { title: "Ohm's law", statement: "V = IR" },
            ],
            workedExample: {
              problem:
                "A resistor of 10 Ω is connected to a 24 V battery. Calculate the current.",
              steps: ["V = 24 V, R = 10 Ω, I = ?", "I = V/R = 24/10 = 2.4 A"],
              answer: "2.4 A",
            },
            commonMistakes: [
              "Confusing voltage and current — voltage is potential difference, current is charge flow",
              "Forgetting units — always state A, V or Ω",
              "Using wrong formula — check which quantities are known",
            ],
            realLifeLink:
              "Kenya Power uses Ohm's law principles in designing circuits for homes and industries.",
            diagrams: [circuitTable, ohmFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Ohm's law",
              statement: "V = IR: voltage equals current times resistance.",
            },
            {
              kind: "definition",
              title: "Current",
              statement: "Flow of electric charge, measured in amperes.",
            },
            {
              kind: "definition",
              title: "Resistance",
              statement: "Opposition to current flow, measured in ohms.",
            },
          ],
          questions: [
            vq({
              key: "phys11-elec-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: circuitTable,
              answer: mcq(["Amperes", "Volts", "Ohms", "Watts"], 0),
              finalAnswer: "Amperes",
              steps: [
                s("Current is measured in amperes", "Recall units.", "B1"),
              ],
            }),
            vq({
              key: "phys11-elec-2",
              difficulty: "foundation",
              prompt: "Ohm's law is:",
              answer: mcq(["V = I/R", "V = IR", "I = V²/R", "P = IV"], 1),
              finalAnswer: "V = IR",
              steps: [
                s("Ohm's law states V = IR", "Recall the formula.", "B1"),
              ],
            }),
            vq({
              key: "phys11-elec-3",
              difficulty: "standard",
              prompt:
                "A 12 V battery is connected to a 4 Ω resistor. Calculate the current.",
              answer: num(3, "A"),
              finalAnswer: "3 A",
              steps: [
                s("I = V/R = 12/4", "Apply formula.", "M1"),
                s("= 3 A", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "phys11-elec-4",
              difficulty: "standard",
              prompt:
                "A current of 2 A flows through a 15 Ω resistor. Calculate the voltage.",
              answer: num(30, "V"),
              finalAnswer: "30 V",
              steps: [
                s("V = IR = 2 × 15", "Apply formula.", "M1"),
                s("= 30 V", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "phys11-elec-5",
              difficulty: "advanced",
              prompt:
                "Two resistors of 6 Ω and 3 Ω are connected in series to a 18 V battery. Calculate the total resistance and current.",
              answer: text("R_total = 9 Ω; I = 2 A", "9 Ω and 2 A"),
              finalAnswer: "R_total = 9 Ω, I = 2 A",
              steps: [
                s("R_total = 6 + 3 = 9 Ω", "Series resistance adds.", "M1"),
                s("I = 18/9 = 2 A", "Apply Ohm's law.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "magnetism-and-electromagnetism",
          title: "Magnetism and electromagnetism",
          summary:
            "Describe magnetic materials, magnetic fields and electromagnets.",
          lesson: {
            objectives: [
              "Identify magnetic materials",
              "Describe magnetic fields and poles",
              "Explain how electromagnets work",
            ],
            explanation: [
              "Magnets attract materials like iron, nickel, cobalt and steel. These are magnetic materials. Non-magnetic materials like wood, plastic and copper are not attracted.",
              "Every magnet has two poles: north and south. Like poles repel; unlike poles attract. The magnetic field is strongest near the poles and is represented by field lines going from north to south outside the magnet.",
              "Earth acts as a giant magnet, which is why compass needles align north-south. This is used in navigation.",
              "An electromagnet is made by passing electric current through a coil of wire around an iron core. The magnetic field is created by the current, not by the material itself. Electromagnets are used in motors, generators, relays and MRI machines. Removing the current stops the magnetism.",
            ],
            keyFacts: [
              {
                title: "Magnetic materials",
                statement: "Iron, nickel, cobalt, steel.",
              },
              {
                title: "Poles",
                statement: "North and south; like poles repel, unlike attract.",
              },
              {
                title: "Earth's magnetism",
                statement: "Compass needles align with Earth's magnetic field.",
              },
              {
                title: "Electromagnet",
                statement: "Magnet created by electric current through a coil.",
              },
            ],
            workedExample: {
              problem:
                "A student wraps wire around an iron nail and connects it to a battery. What is created and why?",
              steps: [
                "Current through the coil creates a magnetic field.",
                "The iron core concentrates the field, making an electromagnet.",
              ],
              answer:
                "An electromagnet — current through the coil creates magnetism",
            },
            commonMistakes: [
              "Thinking all metals are magnetic — only iron, nickel, cobalt, steel are",
              "Believing electromagnets work without current — they need current",
              "Confusing magnetic poles with electric charges",
            ],
            realLifeLink:
              "Kenyan hospitals use electromagnets in MRI machines; electric motors in fans and pumps use electromagnetism.",
            diagrams: [magnetTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Magnetic field",
              statement:
                "The region around a magnet where magnetic force acts.",
            },
            {
              kind: "principle",
              title: "Poles",
              statement: "Like poles repel; unlike poles attract.",
            },
            {
              kind: "definition",
              title: "Electromagnet",
              statement: "A magnet created by electric current through a coil.",
            },
          ],
          questions: [
            vq({
              key: "phys11-mag-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: magnetTable,
              answer: mcq(["Iron", "Copper", "Steel", "Nickel"], 1),
              finalAnswer: "Copper",
              steps: [
                s("Copper is non-magnetic", "Recall magnetic materials.", "B1"),
              ],
            }),
            vq({
              key: "phys11-mag-2",
              difficulty: "foundation",
              prompt: "Like poles of a magnet:",
              answer: mcq(["Attract", "Repel", "Cancel out", "Do nothing"], 1),
              finalAnswer: "Repel",
              steps: [s("Like poles repel", "Recall pole interaction.", "B1")],
            }),
            vq({
              key: "phys11-mag-3",
              difficulty: "standard",
              prompt: "Explain how an electromagnet works.",
              answer: text(
                "electric current through a coil of wire creates a magnetic field; an iron core concentrates the field",
                "current creates magnetic field through coil",
              ),
              finalAnswer:
                "Electric current through a coil creates a magnetic field, concentrated by an iron core",
              steps: [
                s("Identify the mechanism", "Current creates field.", "M1"),
                s("Explain the role of iron core", "Concentrates field.", "A1"),
              ],
            }),
            vq({
              key: "phys11-mag-4",
              difficulty: "standard",
              prompt: "State two uses of electromagnets.",
              answer: text(
                "electric motors and generators; also relays and MRI machines",
                "motors, generators, relays, MRI",
              ),
              finalAnswer: "Motors, generators, relays and MRI machines",
              steps: [
                s("Name one use", "Motor or generator.", "B1"),
                s("Name another", "Relay or MRI.", "B1"),
              ],
            }),
            vq({
              key: "phys11-mag-5",
              difficulty: "advanced",
              prompt:
                "Why does a compass needle point north? Explain using Earth's magnetism.",
              answer: text(
                "Earth acts as a giant magnet; the compass needle aligns with Earth's magnetic field, pointing north",
                "Earth is a magnet; needle aligns with its field",
              ),
              finalAnswer:
                "Earth acts as a giant magnet; the needle aligns with Earth's magnetic field",
              steps: [
                s("Identify Earth's property", "Earth is a magnet.", "M1"),
                s("Explain alignment", "Needle aligns with field.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
