import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Physics, additional strand: Environmental and Space Physics. */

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

const windTable = table(
  ["Factor", "Effect on wind"],
  [
    ["Uneven heating of Earth's surface", "Creates pressure differences"],
    ["Pressure gradient force", "Pushes air from high to low pressure"],
    ["Coriolis effect", "Deflects wind (right in N. hemisphere, left in S.)"],
    ["Friction", "Slows wind near the surface"],
    ["Centripetal force", "Curves wind around low-pressure centres"],
  ],
  "Forces that create and shape wind",
);

const rocketFlow = table(
  ["Stage", "What happens", "Physics involved"],
  [
    ["Ignition", "Fuel burns, hot gases expand downward", "Newton's third law"],
    ["Thrust", "Exhaust gases push rocket upward", "Momentum conservation"],
    [
      "Mass reduction",
      "Empty fuel tanks are dropped",
      "Less mass → more acceleration",
    ],
    ["Escape velocity", "Rocket reaches 11.2 km/s", "Gravitational escape"],
  ],
  "How a rocket rises",
);

export const environmentalAndSpacePhysics: StrandSeed = {
  slug: "environmental-and-space-physics",
  title: "Environmental and Space Physics",
  subStrands: [
    {
      slug: "wind-formation-and-rockets",
      title: "Physics of Wind Formation and Rockets",
      description:
        "Explain how winds form and how rockets achieve escape velocity using physics principles.",
      concepts: [
        makeConcept({
          slug: "physics-of-wind-formation",
          title: "The physics of wind formation",
          summary:
            "Explain how pressure differences, the Coriolis effect and friction create winds.",
          lesson: {
            objectives: [
              "Explain how uneven heating creates pressure differences",
              "Describe the role of the Coriolis effect",
              "Explain how global wind patterns form",
            ],
            explanation: [
              "Wind is moving air caused by differences in atmospheric pressure. The sun heats the equator more than the poles, so warm air rises at the equator creating low pressure, while cold dense air sinks at the poles creating high pressure. Air flows from high to low pressure — this is wind.",
              "Three forces shape wind: the pressure gradient force pushes air from high to low pressure; the Coriolis effect (Earth's rotation) deflects moving air — to the right in the northern hemisphere and left in the southern; and friction slows wind near the surface.",
              "Global wind belts form as this cycle repeats: trade winds blow towards the equator, westerlies blow towards the poles, and polar easterlies blow back towards the poles. The Intertropical Convergence Zone (ITCZ) is where trade winds meet near the equator.",
              "Kenya's climate depends on these winds: the monsoon winds bring rain to the coast, the ITCZ position determines Kenya's rainy seasons, and wind patterns affect agriculture, aviation and renewable energy (wind turbines).",
            ],
            keyFacts: [
              {
                title: "Wind cause",
                statement: "Air moves from high to low pressure areas.",
              },
              {
                title: "Coriolis effect",
                statement:
                  "Earth's rotation deflects wind — right in N., left in S. hemisphere.",
              },
              {
                title: "ITCZ",
                statement:
                  "Zone near equator where trade winds converge, bringing rain.",
              },
              {
                title: "Monsoon",
                statement:
                  "Seasonal wind reversal bringing wet/dry seasons to Kenya.",
              },
            ],
            workedExample: {
              problem:
                "Why do Kenyan coastal areas receive rain during certain months? Explain using wind physics.",
              steps: [
                "Solar heating shifts the ITCZ north and south seasonally.",
                "When ITCZ is near Kenya, moist air rises and condenses.",
                "Monsoon winds carry moisture from the Indian Ocean.",
              ],
              answer:
                "Seasonal shift of the ITCZ and monsoon winds carry moist air from the Indian Ocean to the Kenyan coast, causing rain",
            },
            commonMistakes: [
              "Thinking wind blows from low to high pressure — it is the opposite",
              "Forgetting the Coriolis effect deflects wind direction",
              "Believing wind is caused by the moon — it is pressure differences from solar heating",
            ],
            realLifeLink:
              "Kenya's wind patterns determine farming seasons; Lake Turkana wind farm generates electricity from these winds.",
            diagrams: [windTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Pressure gradient",
              statement: "Air flows from high to low pressure.",
            },
            {
              kind: "law",
              title: "Coriolis effect",
              statement:
                "Deflection right in northern hemisphere, left in southern.",
            },
            {
              kind: "principle",
              title: "ITCZ",
              statement: "Convergence zone near equator bringing rainfall.",
            },
          ],
          questions: [
            vq({
              key: "phys11-env-1",
              difficulty: "foundation",
              prompt: "Wind is caused by differences in ______.",
              answer: mcq(
                [
                  "Temperature only",
                  "Atmospheric pressure",
                  "Humidity",
                  "Wind speed",
                ],
                1,
              ),
              finalAnswer: "Atmospheric pressure",
              steps: [s("Recall cause", "Pressure differences.", "B1")],
            }),
            vq({
              key: "phys11-env-2",
              difficulty: "foundation",
              prompt:
                "In which direction does the Coriolis effect deflect wind in the northern hemisphere?",
              answer: mcq(["Left", "Right", "Up", "Down"], 1),
              finalAnswer: "Right",
              steps: [s("Recall Coriolis", "Right in N. hemisphere.", "B1")],
            }),
            vq({
              key: "phys11-env-3",
              difficulty: "standard",
              prompt: "Explain how the ITCZ affects Kenya's rainy seasons.",
              answer: text(
                "when the ITCZ moves over Kenya it brings moist converging air that rises and condenses, producing the long and short rains",
                "ITCZ brings moist air causing rain when over Kenya",
              ),
              finalAnswer:
                "When the ITCZ is near Kenya it brings moist converging air that produces rain",
              steps: [
                s("Identify mechanism", "Moist air convergence.", "M1"),
                s("Link to Kenya", "Rainy seasons.", "A1"),
              ],
            }),
            vq({
              key: "phys11-env-4",
              difficulty: "standard",
              prompt: "Name two forces that shape global wind patterns.",
              answer: text(
                "pressure gradient force and Coriolis effect (also friction)",
                "pressure gradient and Coriolis",
              ),
              finalAnswer: "Pressure gradient force and the Coriolis effect",
              steps: [
                s("Name one", "Pressure gradient.", "B1"),
                s("Name another", "Coriolis.", "B1"),
              ],
            }),
            vq({
              key: "phys11-env-5",
              difficulty: "advanced",
              prompt:
                "Explain why trade winds blow towards the equator rather than away from it.",
              answer: text(
                "warm air rises at the equator creating low pressure; cooler air at higher latitudes has higher pressure, so air flows from high pressure (poles) towards low pressure (equator), deflected by Coriolis into the trade wind belts",
                "air flows from high pressure at poles to low pressure at equator",
              ),
              finalAnswer:
                "Air flows from high pressure near the poles to low pressure at the equator, forming the trade winds",
              steps: [
                s("Identify pressures", "High at poles, low at equator.", "M1"),
                s("Explain flow", "High to low, deflected.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "introduction-to-rockets",
          title: "Introduction to rockets",
          summary:
            "Explain how rockets work using Newton's laws and the concept of escape velocity.",
          lesson: {
            objectives: [
              "Explain rocket propulsion using Newton's third law",
              "Calculate escape velocity",
              "Describe rocket staging and its advantages",
            ],
            explanation: [
              "A rocket works on Newton's third law: for every action there is an equal and opposite reaction. Hot gases expelled downward push the rocket upward. This is different from a jet engine, which pushes against the atmosphere — rockets carry their own oxidiser and work in space.",
              "Escape velocity is the minimum speed needed to escape a planet's gravitational pull without further propulsion: $v = \\sqrt{2GM/R}$. For Earth it is about 11.2 km/s. Rockets must reach this speed to leave Earth entirely.",
              "Rocket staging drops empty fuel tanks to reduce mass, allowing greater acceleration for the same thrust — this is why rockets have multiple stages. The Saturn V moon rocket had three stages.",
              "Kenya's space programme is growing: the Kenya Space Agency was established in 2017, and Kenyan students participate in regional satellite projects. Understanding rocket physics connects physics to space exploration and careers.",
            ],
            keyFacts: [
              {
                title: "Newton's third law",
                statement: "Exhaust gases push down; rocket pushes up.",
              },
              {
                title: "Escape velocity",
                statement: "$v = \\sqrt{2GM/R} \\approx 11.2$ km/s for Earth.",
              },
              {
                title: "Staging",
                statement:
                  "Dropping empty tanks reduces mass for greater acceleration.",
              },
              {
                title: "Rockets vs jets",
                statement: "Rockets carry oxidiser; work in vacuum.",
              },
            ],
            workedExample: {
              problem: "Explain why rockets carry their own oxygen supply.",
              steps: [
                "Jet engines need atmospheric oxygen for combustion.",
                "Space has no atmosphere.",
                "Rockets carry oxidiser to burn fuel anywhere.",
              ],
              answer:
                "Because there is no air in space to supply oxygen for fuel combustion, rockets must carry their own oxidiser",
            },
            commonMistakes: [
              "Thinking rockets push against air — they push against expelled gases",
              "Believing escape velocity depends on the rocket's mass — it depends on the planet",
              "Forgetting that staging reduces mass, increasing acceleration",
            ],
            realLifeLink:
              "Kenya Space Agency and regional satellite launches depend on these principles; space careers use this physics.",
            diagrams: [rocketFlow],
          },
          principles: [
            {
              kind: "law",
              title: "Newton's third law",
              statement: "Action-reaction: exhaust pushes rocket forward.",
            },
            {
              kind: "formula",
              title: "Escape velocity",
              statement: "$v = \\sqrt{2GM/R}$; ~11.2 km/s for Earth.",
            },
            {
              kind: "principle",
              title: "Staging",
              statement:
                "Dropping empty tanks reduces mass for greater acceleration.",
            },
          ],
          questions: [
            vq({
              key: "phys11-env-6",
              difficulty: "foundation",
              prompt: "Rocket propulsion is based on which of Newton's laws?",
              answer: mcq(
                ["First law", "Second law", "Third law", "Law of gravitation"],
                2,
              ),
              finalAnswer: "Third law",
              steps: [s("Recall principle", "Action-reaction.", "B1")],
            }),
            vq({
              key: "phys11-env-7",
              difficulty: "foundation",
              prompt: "Escape velocity for Earth is approximately:",
              answer: mcq(["1.2 km/s", "7.9 km/s", "11.2 km/s", "25 km/s"], 2),
              finalAnswer: "11.2 km/s",
              steps: [s("Recall value", "11.2 km/s.", "B1")],
            }),
            vq({
              key: "phys11-env-8",
              difficulty: "standard",
              prompt: "Explain how rocket staging helps a rocket reach space.",
              answer: text(
                "dropping empty fuel tanks reduces the rocket's mass, so the same thrust produces greater acceleration, allowing it to reach higher speeds",
                "reduces mass for greater acceleration",
              ),
              finalAnswer:
                "Staging reduces mass so thrust produces greater acceleration",
              steps: [
                s("Identify benefit", "Less mass.", "M1"),
                s("Link to result", "More acceleration.", "A1"),
              ],
            }),
            vq({
              key: "phys11-env-9",
              difficulty: "standard",
              prompt:
                "Why can a rocket work in space while a jet engine cannot?",
              answer: text(
                "rockets carry their own oxidiser so fuel can burn without air; jet engines need atmospheric oxygen",
                "rockets carry oxidiser; jets need air",
              ),
              finalAnswer:
                "Rockets carry their own oxidiser; jets need atmospheric oxygen",
              steps: [
                s("Jet requirement", "Needs air.", "M1"),
                s("Rocket advantage", "Self-contained.", "A1"),
              ],
            }),
            vq({
              key: "phys11-env-10",
              difficulty: "advanced",
              prompt:
                "A rocket of mass 1000 kg produces thrust of 20 000 N. Calculate its initial acceleration upward, ignoring gravity.",
              answer: num(20, "m/s²"),
              finalAnswer: "20 m/s²",
              steps: [
                s("$a = F/m = 20000/1000$", "Apply $F = ma$.", "M1"),
                s("$a = 20$ m/s²", "Calculate.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
