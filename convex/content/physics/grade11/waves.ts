import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Physics, additional strand: Waves and Optics. */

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

const emTable = table(
  ["Region", "Wavelength range", "Use"],
  [
    ["Radio waves", "Longest", "Radio, TV, mobile phones"],
    ["Microwaves", "Long", "Microwave ovens, radar"],
    ["Infrared", "Medium-long", "Remote controls, thermal imaging"],
    ["Visible light", "Medium", "Seeing, photography"],
    ["Ultraviolet", "Medium-short", "Sterilisation, sunburn"],
    ["X-rays", "Short", "Medical imaging"],
    ["Gamma rays", "Shortest", "Cancer treatment, sterilisation"],
  ],
  "The electromagnetic spectrum",
);

const snellFlow = table(
  ["Situation", "What happens", "Formula link"],
  [
    [
      "Light enters denser medium",
      "Slows down and bends towards normal",
      "n1 sin i = n2 sin r",
    ],
    [
      "Light enters rarer medium",
      "Speeds up and bends away from normal",
      "Same equation, reversed",
    ],
    [
      "Angle of incidence = critical angle",
      "Refracted ray grazes surface at 90°",
      "sin c = 1/n",
    ],
    [
      "Angle of incidence > critical angle",
      "Total internal reflection",
      "No refracted ray",
    ],
  ],
  "Refraction and critical angle",
);

export const wavesAndOptics: StrandSeed = {
  slug: "waves-and-optics",
  title: "Waves and Optics",
  subStrands: [
    {
      slug: "refraction-electromagnetic-waves-and-thermionic-emission",
      title: "Refraction, Electromagnetic Waves and Thermionic Emission",
      description:
        "Apply Snell's law, describe the electromagnetic spectrum and explain thermionic emission and its applications.",
      concepts: [
        makeConcept({
          slug: "refraction-and-snell-law",
          title: "Refraction and Snell's law",
          summary:
            "Explain refraction, critical angle and total internal reflection using Snell's law.",
          lesson: {
            objectives: [
              "Define refraction and the normal",
              "Apply Snell's law to calculate angles",
              "Explain critical angle and total internal reflection",
            ],
            explanation: [
              "Refraction is the bending of light as it passes from one medium to another of different optical density. The ray bends towards the normal when entering a denser medium and away from it when entering a rarer medium, because light changes speed.",
              "Snell's law relates the angles and refractive indices: $n_1 \\sin i = n_2 \\sin r$, where $i$ is the angle of incidence, $r$ the angle of refraction, and $n$ the refractive index.",
              "The critical angle $c$ is the angle of incidence in the denser medium at which the refracted ray emerges at 90°. For angles greater than $c$, total internal reflection occurs — all light reflects back. This principle powers optical fibres used in telecommunications and endoscopes.",
              "Kenyan examples include mirages on hot roads (refraction through air layers of different temperatures) and the sparkle of diamonds (high refractive index causing total internal reflection).",
            ],
            keyFacts: [
              {
                title: "Refraction",
                statement:
                  "Bending of light when passing between media of different density.",
              },
              {
                title: "Snell's law",
                statement: "$n_1 \\sin i = n_2 \\sin r$.",
              },
              {
                title: "Critical angle",
                statement:
                  "Incidence angle where refraction becomes 90°; $\\sin c = n_2/n_1$.",
              },
              {
                title: "Total internal reflection",
                statement:
                  "All light reflects when incidence exceeds critical angle.",
              },
            ],
            workedExample: {
              problem:
                "Light in air ($n_1 = 1$) strikes water ($n_2 = 1.33$) at $30°$. Calculate the angle of refraction using $\\sin 30° = 0.5$ and $\\sin r = 0.5/1.33 \\approx 0.376$.",
              steps: [
                "$n_1 \\sin i = n_2 \\sin r$",
                "$1 \\times 0.5 = 1.33 \\sin r$",
                "$\\sin r = 0.376$, so $r \\approx 22°$",
              ],
              answer: "$r \\approx 22°$ (bends towards the normal)",
            },
            commonMistakes: [
              "Swapping $n_1$ and $n_2$ in Snell's law",
              "Measuring angles from the surface instead of the normal",
              "Thinking light speeds up in denser media — it slows down",
            ],
            realLifeLink:
              "Optical fibres carrying internet signals across Kenya rely on total internal reflection; mirages appear on hot Kenyan highways.",
            diagrams: [snellFlow],
          },
          principles: [
            {
              kind: "formula",
              title: "Snell's law",
              statement: "$n_1 \\sin i = n_2 \\sin r$.",
            },
            {
              kind: "law",
              title: "Refraction rule",
              statement:
                "Towards normal entering denser medium; away entering rarer.",
            },
            {
              kind: "definition",
              title: "Total internal reflection",
              statement:
                "Complete reflection when incidence angle exceeds critical angle.",
            },
          ],
          questions: [
            vq({
              key: "phys11-wave-1",
              difficulty: "foundation",
              prompt:
                "Light passes from air into glass. What happens to its speed and direction?",
              answer: mcq(
                [
                  "Speeds up, bends away from normal",
                  "Slows down, bends towards normal",
                  "Speed unchanged, no bending",
                  "Speeds up, bends towards normal",
                ],
                1,
              ),
              finalAnswer: "Slows down and bends towards the normal",
              steps: [
                s(
                  "Denser medium → slower, towards normal",
                  "Recall refraction.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "phys11-wave-2",
              difficulty: "foundation",
              prompt: "Snell's law is:",
              answer: mcq(
                [
                  "$n_1 \\sin i = n_2 \\sin r$",
                  "$n_1 i = n_2 r$",
                  "$\\sin i / \\sin r = n_1$",
                  "$i + r = 90°$",
                ],
                0,
              ),
              finalAnswer: "$n_1 \\sin i = n_2 \\sin r$",
              steps: [s("Recall formula", "n sin θ product equal.", "B1")],
            }),
            vq({
              key: "phys11-wave-3",
              difficulty: "standard",
              prompt:
                "State two conditions needed for total internal reflection.",
              answer: text(
                "light must travel from denser to rarer medium and the angle of incidence must exceed the critical angle",
                "denser to rarer medium and angle greater than critical angle",
              ),
              finalAnswer:
                "From denser to rarer medium, with incidence angle above critical angle",
              steps: [
                s("Condition 1", "Medium direction.", "B1"),
                s("Condition 2", "Angle condition.", "B1"),
              ],
            }),
            vq({
              key: "phys11-wave-4",
              difficulty: "standard",
              prompt:
                "A ray in glass ($n = 1.5$) hits the glass-air boundary. Given $\\sin c = 1/1.5$, calculate the critical angle.",
              answer: num(41.8, "°"),
              finalAnswer: "41.8°",
              steps: [
                s("$\\sin c = 1/1.5 = 0.667$", "Use formula.", "M1"),
                s("$c = \\sin^{-1}(0.667) \\approx 41.8°$", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "phys11-wave-5",
              difficulty: "advanced",
              prompt:
                "Explain why a diamond sparkles more than glass, using total internal reflection.",
              answer: text(
                "diamond has a very high refractive index (~2.4), so its critical angle is small (~24°); most light entering undergoes total internal reflection and is returned to the eye, producing brilliant sparkle",
                "high refractive index gives small critical angle and strong total internal reflection",
              ),
              finalAnswer:
                "Diamond's high refractive index creates a small critical angle, trapping and reflecting most light back to the eye",
              steps: [
                s("Identify property", "High refractive index.", "M1"),
                s("Link to effect", "Small critical angle → TIR.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "electromagnetic-spectrum",
          title: "The electromagnetic spectrum",
          summary:
            "Describe the regions of the electromagnetic spectrum, their wavelengths and uses.",
          lesson: {
            objectives: [
              "List the regions of the EM spectrum in order",
              "Relate wavelength to frequency and energy",
              "Give uses and hazards of each region",
            ],
            explanation: [
              "The electromagnetic spectrum is the full range of electromagnetic waves, ordered by wavelength from longest (radio waves) to shortest (gamma rays). All travel at the speed of light $c = 3 \\times 10^8$ m/s in vacuum.",
              "Wavelength and frequency are inversely related: $c = f\\lambda$. As wavelength decreases, frequency and photon energy increase. Radio waves have low energy; gamma rays have the highest.",
              "Each region has distinct uses: radio for broadcasting, microwaves for cooking and radar, infrared for remotes and night vision, visible light for sight, ultraviolet for sterilisation (and sunburn), X-rays for medical imaging, and gamma rays for cancer treatment.",
              "Hazards vary: excessive ultraviolet causes skin cancer, X-rays and gamma rays are ionising and dangerous in large doses, while radio waves at normal levels are safe.",
            ],
            keyFacts: [
              {
                title: "Order",
                statement:
                  "Radio → microwave → infrared → visible → UV → X-ray → gamma.",
              },
              {
                title: "Wave equation",
                statement:
                  "$c = f\\lambda$; all EM waves travel at $3 \\times 10^8$ m/s.",
              },
              {
                title: "Energy",
                statement: "Energy increases as wavelength decreases.",
              },
              {
                title: "Ionising",
                statement: "UV, X-rays and gamma rays can damage cells.",
              },
            ],
            workedExample: {
              problem:
                "Which has higher frequency: a radio wave of wavelength 100 m or a visible light wave of wavelength $5 \\times 10^{-7}$ m?",
              steps: [
                "$f = c/\\lambda$",
                "Radio: $f = 3\\times10^8/100 = 3\\times10^6$ Hz",
                "Light: $f = 3\\times10^8/(5\\times10^{-7}) = 6\\times10^{14}$ Hz",
              ],
              answer: "Visible light — far higher frequency",
            },
            commonMistakes: [
              "Thinking all EM waves need a medium — they travel through vacuum",
              "Believing longer wavelength means higher energy — it is the opposite",
              "Confusing X-rays (imaging) with gamma rays (nuclear decay)",
            ],
            realLifeLink:
              "Kenya's mobile networks use microwaves; hospitals use X-ray machines; weather satellites use infrared.",
            diagrams: [emTable],
          },
          principles: [
            {
              kind: "law",
              title: "EM wave speed",
              statement: "$c = f\\lambda = 3 \\times 10^8$ m/s in vacuum.",
            },
            {
              kind: "property",
              title: "Spectrum order",
              statement:
                "Increasing frequency: radio, microwave, IR, visible, UV, X-ray, gamma.",
            },
            {
              kind: "definition",
              title: "Ionising radiation",
              statement:
                "Radiation energetic enough to remove electrons — UV, X-rays, gamma.",
            },
          ],
          questions: [
            vq({
              key: "phys11-wave-6",
              difficulty: "foundation",
              prompt:
                "Study the table. Which region has the LONGEST wavelength?",
              diagram: emTable,
              answer: mcq(
                ["Gamma rays", "X-rays", "Radio waves", "Visible light"],
                2,
              ),
              finalAnswer: "Radio waves",
              steps: [
                s(
                  "Longest wavelength = lowest frequency",
                  "Recall order.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "phys11-wave-7",
              difficulty: "foundation",
              prompt: "All electromagnetic waves travel at:",
              answer: mcq(
                [
                  "Different speeds depending on medium",
                  "$3 \\times 10^8$ m/s in vacuum",
                  "The speed of sound",
                  "Variable speed",
                ],
                1,
              ),
              finalAnswer: "$3 \\times 10^8$ m/s in vacuum",
              steps: [s("Speed of light", "Constant in vacuum.", "B1")],
            }),
            vq({
              key: "phys11-wave-8",
              difficulty: "standard",
              prompt:
                "State the relationship between wavelength and frequency for EM waves.",
              answer: text(
                "they are inversely proportional: c = fλ, so as wavelength increases frequency decreases",
                "inversely proportional; c = fλ",
              ),
              finalAnswer: "Inversely proportional — $c = f\\lambda$",
              steps: [
                s("State relationship", "Inverse proportion.", "M1"),
                s("Give equation", "$c = f\\lambda$.", "A1"),
              ],
            }),
            vq({
              key: "phys11-wave-9",
              difficulty: "standard",
              prompt: "Give one use and one hazard of ultraviolet radiation.",
              answer: text(
                "use: sterilisation of water and surfaces; hazard: causes sunburn and skin cancer",
                "sterilisation; sunburn/skin cancer",
              ),
              finalAnswer:
                "Use: sterilisation; hazard: sunburn and skin cancer",
              steps: [
                s("State use", "Sterilisation.", "B1"),
                s("State hazard", "Skin damage.", "B1"),
              ],
            }),
            vq({
              key: "phys11-wave-10",
              difficulty: "advanced",
              prompt:
                "Calculate the frequency of a radio wave of wavelength 3 m, given $c = 3 \\times 10^8$ m/s.",
              answer: num(100000000, "Hz"),
              finalAnswer: "$1 \\times 10^8$ Hz (100 MHz)",
              steps: [
                s(
                  "$f = c/\\lambda = 3\\times10^8/3$",
                  "Apply $c = f\\lambda$.",
                  "M1",
                ),
                s("$f = 1\\times10^8$ Hz", "Calculate.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "thermionic-emission",
          title: "Thermionic emission and its applications",
          summary:
            "Explain thermionic emission, the cathode ray oscilloscope and applications of thermionic devices.",
          lesson: {
            objectives: [
              "Define thermionic emission",
              "Describe the structure and function of a CRO",
              "List applications of thermionic emission",
            ],
            explanation: [
              "Thermionic emission is the release of electrons from a heated metal surface. When a metal is heated strongly, its electrons gain enough energy to escape the surface — this is the principle behind vacuum tubes and the cathode ray oscilloscope (CRO).",
              "In a CRO, electrons are emitted from a heated cathode, accelerated by an anode, and strike a fluorescent screen to produce a visible spot or trace. Deflecting plates move the beam vertically and horizontally, displaying waveforms of voltage signals.",
              "Applications include: CROs for displaying and measuring electrical signals in labs and hospitals (ECG, EEG), television picture tubes (older technology), electron microscopes, and radar systems.",
              "Modern transistors have largely replaced vacuum tubes in most circuits because they are smaller, cheaper and more reliable — but thermionic emission remains important in specialist devices like high-power amplifiers and electron guns.",
            ],
            keyFacts: [
              {
                title: "Thermionic emission",
                statement: "Release of electrons from a heated metal surface.",
              },
              {
                title: "Cathode",
                statement: "Heated electrode that emits electrons.",
              },
              {
                title: "CRO",
                statement:
                  "Displays voltage signals as traces on a fluorescent screen.",
              },
              {
                title: "Applications",
                statement: "CROs, electron microscopes, radar, old TV tubes.",
              },
            ],
            workedExample: {
              problem:
                "Why must the inside of a cathode ray tube be evacuated?",
              steps: [
                "Electrons must travel without colliding with air molecules.",
                "A vacuum prevents scattering and absorption of the beam.",
              ],
              answer:
                "So the electron beam travels unimpeded to the screen, producing a clear trace",
            },
            commonMistakes: [
              "Thinking thermionic emission requires light — it requires heat",
              "Believing the CRO measures current — it displays voltage signals",
              "Forgetting that electrons are negative and are attracted to the anode",
            ],
            realLifeLink:
              "Kenyan hospitals use CROs and similar displays in ECG machines to monitor heart signals.",
            diagrams: [emTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Thermionic emission",
              statement: "Emission of electrons from a heated metal surface.",
            },
            {
              kind: "principle",
              title: "CRO function",
              statement: "Displays voltage-time graphs of electrical signals.",
            },
            {
              kind: "property",
              title: "Vacuum requirement",
              statement: "Electron beams need a vacuum to avoid collisions.",
            },
          ],
          questions: [
            vq({
              key: "phys11-wave-11",
              difficulty: "foundation",
              prompt:
                "Thermionic emission is the release of ______ from a heated metal.",
              answer: mcq(["Protons", "Neutrons", "Electrons", "Photons"], 2),
              finalAnswer: "Electrons",
              steps: [s("Recall definition", "Electrons emitted.", "B1")],
            }),
            vq({
              key: "phys11-wave-12",
              difficulty: "foundation",
              prompt: "What does a cathode ray oscilloscope (CRO) display?",
              answer: mcq(
                [
                  "Sound waves",
                  "Voltage signals as traces",
                  "Magnetic fields",
                  "Light intensity",
                ],
                1,
              ),
              finalAnswer: "Voltage signals as traces on a screen",
              steps: [s("CRO function", "Displays voltage.", "B1")],
            }),
            vq({
              key: "phys11-wave-13",
              difficulty: "standard",
              prompt:
                "Explain why the electron beam in a CRO must travel through a vacuum.",
              answer: text(
                "so electrons do not collide with air molecules and scatter; a clear, focused trace requires unimpeded travel",
                "avoids collisions with air molecules",
              ),
              finalAnswer:
                "To prevent electron scattering by air molecules, keeping the trace clear",
              steps: [
                s("Reason", "Avoid collisions.", "M1"),
                s("Effect", "Clear trace.", "A1"),
              ],
            }),
            vq({
              key: "phys11-wave-14",
              difficulty: "standard",
              prompt: "Name two applications of thermionic emission devices.",
              answer: text(
                "cathode ray oscilloscopes and electron microscopes (also radar and old TV tubes)",
                "CRO and electron microscope",
              ),
              finalAnswer: "Cathode ray oscilloscopes and electron microscopes",
              steps: [
                s("Name one", "CRO.", "B1"),
                s("Name another", "Electron microscope.", "B1"),
              ],
            }),
            vq({
              key: "phys11-wave-15",
              difficulty: "advanced",
              prompt:
                "Compare thermionic emission devices with modern transistors, stating one advantage of each.",
              answer: text(
                "thermionic devices handle high power and are robust (e.g. radio transmitters); transistors are smaller, cheaper and more reliable for most circuits",
                "thermionic = high power; transistor = small and reliable",
              ),
              finalAnswer:
                "Thermionic devices handle high power; transistors are smaller and more efficient",
              steps: [
                s("Thermionic advantage", "High power.", "M1"),
                s("Transistor advantage", "Size/reliability.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
