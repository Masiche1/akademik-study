import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Physics.
 * Strands: Mechanics; Modern Physics. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const circularTable = table(
  ["Quantity", "Formula", "Meaning"],
  [
    ["Angular velocity", "ω = 2π / T", "Radians per second"],
    ["Linear velocity", "v = ωr", "Speed along the circle"],
    [
      "Centripetal acceleration",
      "a = v²/r = ω²r",
      "Acceleration towards centre",
    ],
    ["Centripetal force", "F = mv²/r", "Force needed to keep circular motion"],
  ],
  "Circular motion formulas",
);

const circleFlow = flow(
  "Forces in circular motion",
  [
    ["Object moves in circle", "It has velocity tangent to the circle."],
    [
      "Direction changes",
      "Velocity direction changes continuously, so acceleration is needed.",
    ],
    [
      "Centripetal acceleration",
      "Acceleration towards the centre keeps the object on the circle.",
    ],
    [
      "Real forces provide it",
      "Tension, friction or gravity supply the centripetal force.",
    ],
  ],
  {
    caption:
      "Centripetal force is not a separate force; it is the resultant of real forces.",
  },
);

const atomTable = table(
  ["Particle", "Charge", "Location"],
  [
    ["Proton", "+1", "Nucleus"],
    ["Neutron", "0", "Nucleus"],
    ["Electron", "-1", "Electron shells/orbitals"],
  ],
  "Subatomic particles",
);

const decayFlow = flow(
  "Radioactive decay",
  [
    [
      "Unstable nucleus",
      "A nucleus with too many neutrons or protons is unstable.",
    ],
    ["Emission", "It emits alpha, beta or gamma radiation."],
    [
      "New nucleus",
      "The nucleus changes to a more stable form, often of a different element.",
    ],
    ["Half-life", "The time for half the unstable nuclei to decay."],
  ],
  {
    caption:
      "Radioactive decay changes unstable nuclei into more stable ones over time.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Mechanics                                                    */
/* ------------------------------------------------------------------ */

export const mechanics: StrandSeed = {
  slug: "mechanics",
  title: "Mechanics",
  subStrands: [
    {
      slug: "circular-motion-and-gravitation",
      title: "Circular Motion and Gravitation",
      description:
        "Analyse circular motion, centripetal force and gravitational fields.",
      concepts: [
        makeConcept({
          slug: "circular-motion-centripetal-force-and-gravitation",
          title: "Circular motion, centripetal force and gravitation",
          summary:
            "Explain centripetal acceleration and force, and describe gravitational fields and weight.",
          lesson: {
            objectives: [
              "Define angular velocity, linear velocity and centripetal acceleration",
              "Calculate centripetal force for an object in circular motion",
              "Describe gravitational field strength and weight",
            ],
            explanation: [
              "An object moving in a circle at constant speed is still accelerating because its direction of velocity changes continuously. This acceleration is called centripetal acceleration and is directed towards the centre of the circle.",
              "Centripetal acceleration is given by $a=\\frac{v^2}{r}$ or $a=\\omega^2 r$, where $v$ is linear speed, $r$ is radius and $\\omega$ is angular velocity. The force needed to produce this acceleration is centripetal force: $F=\\frac{mv^2}{r}$. It is not a new force but the resultant of real forces such as tension, friction or gravity.",
              "Gravity is a universal force of attraction between masses. Near Earth's surface, gravitational field strength $g \\approx 9.81\\ \\text{N/kg}$ or $9.81\\ \\text{m/s}^2$. Weight is the force of gravity on an object: $W=mg$. Mass is the amount of matter and stays constant; weight changes if $g$ changes, such as on the Moon.",
              "Circular motion explains satellites, cars on bends and electrons in atoms. Gravitation explains falling objects, tides and planetary motion. Understanding these concepts connects everyday phenomena to physics principles.",
            ],
            keyFacts: [
              {
                title: "Centripetal acceleration",
                statement: "$a=\\frac{v^2}{r}=\\omega^2 r$",
              },
              { title: "Centripetal force", statement: "$F=\\frac{mv^2}{r}$" },
              {
                title: "Gravitational field strength",
                statement: "$g \\approx 9.81\\ \\text{N/kg}$ near Earth",
              },
              { title: "Weight", statement: "$W=mg$" },
            ],
            workedExample: {
              problem:
                "A car of mass 1000 kg travels around a bend of radius 50 m at 20 m/s. Find the centripetal force required.",
              steps: [
                "$F=\\frac{mv^2}{r}$",
                "$F=\\frac{1000 \\times 20^2}{50}=\\frac{1000 \\times 400}{50}=8000$ N.",
              ],
              answer: "8000 N",
            },
            commonMistakes: [
              "Thinking centripetal force is a separate force rather than the resultant of real forces",
              "Confusing mass and weight — mass is constant, weight depends on $g$",
              "Using diameter instead of radius in circular motion formulas",
            ],
            realLifeLink:
              "Kenyan matatus negotiate bends safely because friction provides the centripetal force; exceeding safe speed reduces the available friction and can cause skidding.",
            diagrams: [circularTable, circleFlow],
          },
          principles: [
            {
              kind: "formula",
              title: "Centripetal acceleration",
              statement: "$a=\\frac{v^2}{r}=\\omega^2 r$",
            },
            {
              kind: "formula",
              title: "Centripetal force",
              statement: "$F=\\frac{mv^2}{r}$",
            },
            { kind: "formula", title: "Weight", statement: "$W=mg$" },
          ],
          questions: [
            vq({
              key: "phy11-mec-1",
              difficulty: "foundation",
              prompt: "Centripetal acceleration is directed:",
              answer: mcq(
                [
                  "Tangentially to the circle",
                  "Towards the centre of the circle",
                  "Away from the centre",
                  "Vertically upwards",
                ],
                1,
              ),
              finalAnswer: "Towards the centre of the circle",
              steps: [
                s(
                  "Centripetal means towards the centre",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "phy11-mec-2",
              difficulty: "foundation",
              prompt: "The formula for centripetal force is:",
              answer: mcq(
                [
                  "$F=\\frac{mv}{r}$",
                  "$F=\\frac{mv^2}{r}$",
                  "$F=mgr$",
                  "$F=\\frac{mr}{v}$",
                ],
                1,
              ),
              finalAnswer: "$F=\\frac{mv^2}{r}$",
              steps: [
                s(
                  "Centripetal force equals mass times velocity squared over radius",
                  "Recall the formula.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "phy11-mec-3",
              difficulty: "standard",
              prompt:
                "A stone of mass 0.5 kg is whirled in a circle of radius 1 m at 4 m/s. Calculate the centripetal force.",
              answer: num(8, "N"),
              finalAnswer: "8 N",
              steps: [
                s(
                  "$F=\\frac{mv^2}{r}=\\frac{0.5 \\times 16}{1}$",
                  "Apply the formula.",
                  "M1",
                ),
                s("$F=8$ N", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "phy11-mec-4",
              difficulty: "standard",
              prompt:
                "An object has mass 5 kg on Earth where $g=9.81\\ \\text{m/s}^2$. Calculate its weight.",
              answer: num(49.05, "N", 0.01),
              finalAnswer: "49.05 N",
              steps: [
                s("$W=mg=5 \\times 9.81$", "Apply weight formula.", "M1"),
                s("$W=49.05$ N", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "phy11-mec-5",
              difficulty: "advanced",
              prompt:
                "Explain why a car is more likely to skid on a wet bend than on a dry straight road.",
              answer: text(
                "on a bend, centripetal force is needed; wet roads reduce friction, so the available centripetal force is insufficient and the car skids",
                "less friction on wet bend reduces centripetal force",
              ),
              finalAnswer:
                "Wet surfaces reduce friction, so the required centripetal force is not available and the car skids",
              steps: [
                s(
                  "Identify that circular motion needs centripetal force",
                  "State the requirement.",
                  "M1",
                ),
                s(
                  "Explain reduced friction on wet surfaces",
                  "Link to skidding.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Modern Physics                                               */
/* ------------------------------------------------------------------ */

export const modernPhysics: StrandSeed = {
  slug: "modern-physics",
  title: "Modern Physics",
  subStrands: [
    {
      slug: "atomic-structure-and-radioactivity",
      title: "Atomic Structure and Radioactivity",
      description:
        "Describe the structure of the atom and the nature of radioactive decay.",
      concepts: [
        makeConcept({
          slug: "atomic-structure-and-radioactive-decay",
          title: "Atomic structure and radioactive decay",
          summary:
            "Identify subatomic particles, describe isotopes and explain radioactive decay and half-life.",
          lesson: {
            objectives: [
              "Name the subatomic particles and their properties",
              "Define isotopes and atomic mass",
              "Explain radioactive decay types and half-life",
            ],
            explanation: [
              "The atom consists of a nucleus containing protons and neutrons, surrounded by electrons in shells or orbitals. Protons have a positive charge, neutrons are neutral and electrons are negative. The number of protons defines the element; the number of neutrons can vary, producing isotopes.",
              "Isotopes are atoms of the same element with different numbers of neutrons. For example, carbon-12 and carbon-14 are isotopes of carbon. Most isotopes are stable, but some are radioactive and decay over time.",
              "Radioactive decay occurs when an unstable nucleus emits radiation to become more stable. Alpha decay emits an alpha particle (helium nucleus), beta decay emits a beta particle (electron), and gamma decay emits gamma rays (high-energy photons). Each decay changes the nucleus — alpha reduces mass number by 4 and atomic number by 2; beta increases atomic number by 1.",
              "Half-life is the time taken for half of a sample of radioactive nuclei to decay. It is constant for each isotope and is used in radiometric dating, medicine and nuclear energy. After each half-life, half of the remaining unstable nuclei decay.",
            ],
            keyFacts: [
              { title: "Proton", statement: "Positive charge, in nucleus." },
              { title: "Neutron", statement: "Neutral, in nucleus." },
              {
                title: "Electron",
                statement: "Negative charge, in shells/orbitals.",
              },
              {
                title: "Isotope",
                statement: "Atoms of same element with different neutrons.",
              },
              {
                title: "Half-life",
                statement: "Time for half the unstable nuclei to decay.",
              },
            ],
            workedExample: {
              problem:
                "A sample of carbon-14 has a half-life of 5730 years. If you start with 8 g, how much remains after 11460 years?",
              steps: [
                "11460 / 5730 = 2 half-lives.",
                "After 1 half-life: 4 g; after 2: 2 g.",
              ],
              answer: "2 g",
            },
            commonMistakes: [
              "Confusing atomic number (protons) with mass number (protons + neutrons)",
              "Thinking all isotopes are radioactive",
              "Believing half-life means the sample is completely gone after that time",
            ],
            realLifeLink:
              "Kenya uses radioisotopes in medicine for diagnosis and cancer treatment, and in industry for checking welds and measuring thickness.",
            diagrams: [atomTable, decayFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Isotope",
              statement:
                "Atoms of the same element with different numbers of neutrons.",
            },
            {
              kind: "property",
              title: "Alpha decay",
              statement:
                "Emission of helium nucleus; mass number −4, atomic number −2.",
            },
            {
              kind: "property",
              title: "Beta decay",
              statement: "Emission of electron; atomic number +1.",
            },
            {
              kind: "definition",
              title: "Half-life",
              statement: "Time for half of a radioactive sample to decay.",
            },
          ],
          questions: [
            vq({
              key: "phy11-mod-1",
              difficulty: "foundation",
              prompt:
                "Which particle has a positive charge and is found in the nucleus?",
              answer: mcq(["Electron", "Proton", "Neutron", "Photon"], 1),
              finalAnswer: "Proton",
              steps: [
                s(
                  "Protons are positive and in the nucleus",
                  "Recall subatomic particles.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "phy11-mod-2",
              difficulty: "foundation",
              prompt: "Isotopes are atoms of the same element that differ in:",
              answer: mcq(
                [
                  "Number of protons",
                  "Number of neutrons",
                  "Number of electrons",
                  "Charge",
                ],
                1,
              ),
              finalAnswer: "Number of neutrons",
              steps: [
                s(
                  "Isotopes differ in neutrons",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "phy11-mod-3",
              difficulty: "standard",
              prompt:
                "A radioactive isotope has a half-life of 5 days. How much of a 16 g sample remains after 15 days?",
              answer: num(2, "g"),
              finalAnswer: "2 g",
              steps: [
                s("15 / 5 = 3 half-lives", "Count half-lives.", "M1"),
                s("16 → 8 → 4 → 2 g", "Halve three times.", "A1"),
              ],
            }),
            vq({
              key: "phy11-mod-4",
              difficulty: "standard",
              prompt: "Explain the difference between alpha and beta decay.",
              answer: text(
                "alpha emits a helium nucleus (mass −4, atomic number −2); beta emits an electron (atomic number +1)",
                "alpha is helium nucleus, beta is electron",
              ),
              finalAnswer:
                "Alpha emits a helium nucleus; beta emits an electron",
              steps: [
                s("Describe alpha decay", "Helium nucleus emission.", "B1"),
                s("Describe beta decay", "Electron emission.", "B1"),
              ],
            }),
            vq({
              key: "phy11-mod-5",
              difficulty: "advanced",
              prompt:
                "Carbon-14 dating is used to estimate the age of archaeological finds. Explain the principle and one limitation.",
              answer: text(
                "living things absorb carbon-14; after death, carbon-14 decays with a half-life of 5730 years; measuring remaining carbon-14 estimates age; limitation: only works for organic materials up to about 50,000 years old",
                "measures remaining carbon-14 after death; limited to organic materials and recent times",
              ),
              finalAnswer:
                "Carbon-14 decays after death with a known half-life, allowing age estimation; limited to organic materials up to ~50,000 years",
              steps: [
                s(
                  "Explain the decay principle",
                  "Carbon-14 decreases after death.",
                  "M1",
                ),
                s(
                  "State a limitation",
                  "Organic only, limited time range.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
