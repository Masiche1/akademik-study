import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";

/* Free-text answer helper (variadic, same shape as the science `text`). */
const text = (...accepted: (string | string[])[]): Answer => ({
  type: "text",
  accepted: accepted.flatMap((a) => (Array.isArray(a) ? a : [a])),
});

/* KICD Grade 8 Pre-Technical Studies (Junior School) — expansion strand.
 * New strand: Machines, Mechanisms and Energy — levers and mechanical
 * advantage, other simple machines, gears, linkages and cams, energy
 * sources and energy conversion/efficiency.
 * Question keys are prefixed "pts8a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const leverTable = table(
  ["Lever class", "Arrangement", "Examples"],
  [
    ["Class 1", "Fulcrum between load and effort", "Seesaw, crowbar, scissors"],
    ["Class 2", "Load between fulcrum and effort", "Wheelbarrow, nutcracker"],
    [
      "Class 3",
      "Effort between fulcrum and load",
      "Tweezers, forceps, fishing rod",
    ],
  ],
  "The three classes of levers",
);

const machineTable = table(
  ["Simple machine", "How it helps", "Example"],
  [
    ["Lever", "Multiplies force around a fulcrum", "Crowbar, seesaw"],
    [
      "Pulley",
      "Changes direction or multiplies force",
      "Flag pole, well pulley",
    ],
    [
      "Inclined plane",
      "Spreads effort over a longer distance",
      "Loading ramp, stairs",
    ],
    ["Wedge", "Splits or cuts material apart", "Axe, knife, nail"],
    [
      "Screw",
      "Turns a small force into a large gripping force",
      "Bolt, jar lid, drill bit",
    ],
    [
      "Wheel and axle",
      "Rotates a load around a fixed axle",
      "Steering wheel, bicycle gear",
    ],
  ],
  "The six simple machines",
);

const gearTable = table(
  ["Term", "Meaning"],
  [
    ["Gear", "A toothed wheel that meshes with another gear"],
    ["Driver gear", "The gear that is turned first"],
    ["Driven gear", "The gear that is turned by the driver"],
    ["Gear ratio", "Teeth on driven gear divided by teeth on driver gear"],
    [
      "Idler gear",
      "A middle gear that transfers motion without changing ratio",
    ],
  ],
  "Parts and terms of gear systems",
);

const mechanismTable = table(
  ["Mechanism", "What it does", "Example"],
  [
    [
      "Linkage",
      "Rigid links joined by pins transmit motion",
      "Pantograph, bicycle brake",
    ],
    [
      "Cam and follower",
      "A shaped cam pushes a follower up and down",
      "Engine valve, sewing machine",
    ],
    [
      "Crank and slider",
      "A crank turns circular motion into back-and-forth motion",
      "Pump handle, piston engine",
    ],
    [
      "Four-bar linkage",
      "Four links and four joints form a flexible mechanism",
      "Windscreen wiper, door linkage",
    ],
    [
      "Pantograph",
      "A four-bar linkage that copies and enlarges drawings",
      "Copying a map or design",
    ],
  ],
  "Common mechanisms and their uses",
);

const energySourceTable = table(
  ["Energy source", "Type", "Kenyan example"],
  [
    ["Solar", "Renewable", "Solar panels and solar water heaters"],
    [
      "Hydro",
      "Renewable",
      "Hydroelectric dams such as Turkwel and Seven Forks",
    ],
    ["Wind", "Renewable", "Wind turbines in Turkana and other windy areas"],
    ["Geothermal", "Renewable", "Olkaria geothermal power station"],
    ["Biomass", "Renewable", "Firewood, charcoal and biogas"],
    ["Fossil fuels", "Non-renewable", "Petrol, diesel and kerosene"],
    [
      "Nuclear",
      "Non-renewable",
      "Used in power stations elsewhere in the world",
    ],
  ],
  "Energy sources and their types",
);

const energyFormsTable = table(
  ["Form of energy", "Example"],
  [
    ["Mechanical", "A moving bicycle or a raised hammer"],
    ["Heat (thermal)", "A hot jiko or boiling water"],
    ["Light", "A bulb or the sun"],
    ["Sound", "A ringing bell or a playing radio"],
    ["Electrical", "Current in a wire or a charged battery"],
    ["Chemical", "Stored in food, fuel and batteries"],
    ["Nuclear", "Released when certain atoms split"],
  ],
  "Forms of energy",
);

const conversionFlow = flow(
  "Energy conversions in familiar devices",
  [
    ["Chemical energy", "Stored in the fuel or food."],
    ["Thermal energy", "Released when fuel burns or food is digested."],
    ["Mechanical energy", "Motion of parts, wheels or turbines."],
    ["Electrical energy", "Generated in dynamos and power stations."],
    ["Light and sound", "Useful outputs such as bulb light and radio sound."],
  ],
  {
    caption:
      "Energy changes form through a device; some is always lost as heat and sound.",
  },
);

const camCycle = ring(
  "One turn of a cam and follower",
  [
    [
      "Follower at lowest point",
      "The flat or low part of the cam is under the follower.",
    ],
    [
      "Cam pushes follower up",
      "The rising part of the cam lifts the follower.",
    ],
    ["Follower at highest point", "The peak of the cam holds the follower up."],
    ["Cam lets follower down", "The falling part lets the follower drop back."],
  ],
  {
    centre: "One full turn",
    caption: "A cam converts steady rotation into repeated up-and-down motion.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Machines, Mechanisms and Energy                              */
/* ------------------------------------------------------------------ */

export const preTechnicalStudies8ExpandA: StrandSeed = {
  slug: "machines-mechanisms-and-energy",
  title: "Machines, Mechanisms and Energy",
  subStrands: [
    /* ---------------- Sub-strand 1 ---------------- */
    {
      slug: "simple-machines-and-mechanical-advantage",
      title: "Simple Machines and Mechanical Advantage",
      description:
        "Explain levers, pulleys, inclined planes, wheels and axles, screws and wedges and how they multiply force.",
      concepts: [
        makeConcept({
          slug: "levers-and-mechanical-advantage",
          title: "Levers and mechanical advantage",
          summary:
            "Identify the parts and classes of levers and use mechanical advantage to solve problems.",
          lesson: {
            objectives: [
              "Define a lever and name its parts",
              "Classify levers into three classes",
              "Calculate mechanical advantage",
            ],
            explanation: [
              "A lever is a rigid bar that turns about a fixed point called the fulcrum. The effort is the force you apply, the load is the weight or resistance you move, and the fulcrum is the pivot. Levers let you lift heavy loads with less effort by trading distance for force.",
              "Levers are classified by where the load, effort and fulcrum sit. In a class 1 lever the fulcrum is between the load and the effort, like a seesaw or crowbar. In a class 2 lever the load is between the fulcrum and the effort, like a wheelbarrow or nutcracker. In a class 3 lever the effort is between the fulcrum and the load, like tweezers or a fishing rod — it does not multiply force but increases speed and distance of the load.",
              "Mechanical advantage (MA) is the number of times a machine multiplies the effort. MA equals load divided by effort, and it also equals the effort arm length divided by the load arm length. A crowbar with an effort arm four times the load arm has an MA of 4, so a 200 N effort can lift an 800 N load.",
              "Real levers are not perfectly efficient — friction at the fulcrum wastes some effort. Even so, choosing the right class of lever and the right arm lengths makes heavy work much easier.",
            ],
            keyFacts: [
              {
                title: "Lever parts",
                statement:
                  "Fulcrum (pivot), effort (applied force) and load (resistance).",
              },
              {
                title: "Class 1",
                statement: "Fulcrum between load and effort — seesaw, crowbar.",
              },
              {
                title: "Class 2",
                statement:
                  "Load between fulcrum and effort — wheelbarrow, nutcracker.",
              },
              {
                title: "Mechanical advantage",
                statement: "MA = load / effort = effort arm / load arm.",
              },
            ],
            workedExample: {
              problem:
                "A crowbar lifts a rock. The effort arm is 60 cm and the load arm is 20 cm. What is the mechanical advantage?",
              steps: ["MA = effort arm / load arm.", "MA = 60 / 20 = 3."],
              answer: "Mechanical advantage = 3",
            },
            commonMistakes: [
              "Swapping load and effort in the MA formula — MA = load / effort, not effort / load",
              "Forgetting that class 3 levers do not multiply force",
              "Ignoring friction — real MA is slightly less than the ideal value",
            ],
            realLifeLink:
              "Kenyan farmers use crowbars and wheelbarrows daily; jua kali workers use levers in scissors, pliers and tin openers.",
            diagrams: [leverTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Lever",
              statement:
                "A rigid bar that turns about a fixed point called the fulcrum.",
            },
            {
              kind: "principle",
              title: "Force multiplication",
              statement:
                "A longer effort arm relative to the load arm gives greater mechanical advantage.",
            },
            {
              kind: "property",
              title: "Class 3 trade-off",
              statement:
                "Class 3 levers sacrifice force for speed and range of movement.",
            },
          ],
          questions: [
            q1(
              "pts8a-lv-01",
              "foundation",
              "What is the fixed point about which a lever turns called?",
              mcq(["Load", "Effort", "Fulcrum", "Arm"], 2),
              "Fulcrum",
              ["The fulcrum is the pivot of a lever.", "Recall lever parts."],
            ),
            q1(
              "pts8a-lv-02",
              "foundation",
              "Which of these is an example of a class 1 lever?",
              mcq(["Wheelbarrow", "Seesaw", "Tweezers", "Fishing rod"], 1),
              "Seesaw",
              [
                "In a seesaw the fulcrum is between load and effort.",
                "Class 1 arrangement.",
              ],
            ),
            q1(
              "pts8a-lv-03",
              "foundation",
              "In a wheelbarrow, where is the load positioned?",
              mcq(
                [
                  "Between the fulcrum and the effort",
                  "On the effort side of the fulcrum",
                  "At the fulcrum",
                  "Outside the lever entirely",
                ],
                0,
              ),
              "Between the fulcrum and the effort",
              ["A wheelbarrow is a class 2 lever.", "Recall the arrangement."],
            ),
            q1(
              "pts8a-lv-04",
              "foundation",
              "Tweezers are an example of which class of lever?",
              mcq(["Class 1", "Class 2", "Class 3", "Not a lever"], 2),
              "Class 3",
              [
                "Effort is between fulcrum and load in tweezers.",
                "Identify the class.",
              ],
            ),
            q1(
              "pts8a-lv-05",
              "foundation",
              "Mechanical advantage is calculated as —",
              mcq(
                [
                  "Effort divided by load",
                  "Load divided by effort",
                  "Fulcrum divided by arm",
                  "Arm length times weight",
                ],
                1,
              ),
              "Load divided by effort",
              ["MA = load / effort.", "Recall the formula."],
            ),
            q1(
              "pts8a-lv-06",
              "foundation",
              "A lever has a load of 60 N and an effort of 20 N. What is its mechanical advantage?",
              num(3),
              "3",
              ["MA = 60 / 20 = 3.", "Divide load by effort."],
            ),
            q1(
              "pts8a-lv-07",
              "foundation",
              "Which part of a lever do you push or pull on?",
              mcq(["Fulcrum", "Load", "Effort", "Pivot"], 2),
              "Effort",
              ["Effort is the applied force.", "Match the term."],
            ),
            q1(
              "pts8a-lv-08",
              "foundation",
              "A seesaw has the fulcrum in the middle. Which class of lever is it?",
              mcq(["Class 1", "Class 2", "Class 3", "Compound lever"], 0),
              "Class 1",
              ["Fulcrum between load and effort.", "Class 1 lever."],
            ),
            q1(
              "pts8a-lv-09",
              "foundation",
              "Name two class 1 levers.",
              text([
                "crowbar and seesaw",
                "scissors and crowbar",
                "see-saw and pliers",
              ]),
              "e.g. crowbar and seesaw",
              [
                "Class 1 levers have the fulcrum between load and effort.",
                "Give any two valid examples.",
              ],
            ),
            q1(
              "pts8a-lv-10",
              "standard",
              "A nutcracker has the load between the fulcrum and your hand. Which class is it and why does it make cracking easy?",
              text([
                "class 2 — the load is between fulcrum and effort so a small effort multiplies force",
                "class 2 lever, load between fulcrum and effort",
              ]),
              "Class 2 — load between fulcrum and effort",
              [
                "Identify the arrangement first.",
                "Class 2 levers multiply force because the effort arm is longer.",
              ],
            ),
            q1(
              "pts8a-lv-11",
              "standard",
              "The effort arm of a lever is 80 cm and the load arm is 20 cm. What is the mechanical advantage?",
              num(4),
              "4",
              ["MA = effort arm / load arm = 80 / 20 = 4.", "Use arm lengths."],
            ),
            q1(
              "pts8a-lv-12",
              "standard",
              "A crowbar has a mechanical advantage of 5. How much effort is needed to lift a 250 N rock?",
              num(50, "N"),
              "50 N",
              [
                "Effort = load / MA = 250 / 5 = 50 N.",
                "Rearrange the MA formula.",
              ],
            ),
            bq({
              key: "pts8a-lv-13",
              difficulty: "standard",
              prompt:
                "A wheelbarrow carries a 120 N load with a mechanical advantage of 3. Calculate the effort needed and state one reason real effort may be slightly higher.",
              answer: text([
                "40 N; friction at the wheel and handles wastes some effort",
                "effort 40 N, friction reduces real MA",
              ]),
              finalAnswer:
                "40 N — friction makes the real effort slightly higher",
              steps: [
                ["Effort = load / MA", "Rearrange MA = load / effort.", "M1"],
                ["120 / 3 = 40 N", "Compute the effort.", "A1"],
                [
                  "Friction at the wheel and fulcrum wastes effort",
                  "Real machines are less than 100% efficient.",
                  "B1",
                ],
              ],
              notes: [
                "Accept 40 N with any valid reason such as friction or the wheel's resistance.",
              ],
            }),
            q1(
              "pts8a-lv-14",
              "standard",
              "Which class of lever typically gives mechanical advantage greater than 1?",
              mcq(
                [
                  "Only class 3",
                  "Class 1 or class 2",
                  "Only class 1",
                  "None of them",
                ],
                1,
              ),
              "Class 1 or class 2",
              [
                "Class 3 levers have MA less than 1.",
                "Classes 1 and 2 can multiply force.",
              ],
            ),
            q1(
              "pts8a-lv-15",
              "standard",
              "A fishing rod bends to throw a line far. Which class of lever is it and what does it trade?",
              text([
                "class 3 — trades force for speed and distance",
                "class 3 lever, sacrifices force for speed",
              ]),
              "Class 3 — trades force for speed and distance",
              [
                "Effort between fulcrum and load.",
                "Class 3 increases speed, not force.",
              ],
            ),
            q1(
              "pts8a-lv-16",
              "standard",
              "In a pair of scissors, the blades are joined at a pivot. Which lever class are the blades?",
              mcq(["Class 1", "Class 2", "Class 3", "Compound only"], 0),
              "Class 1",
              [
                "Fulcrum (pivot) is between the load and the effort.",
                "Scissors are class 1 levers.",
              ],
            ),
            q1(
              "pts8a-lv-17",
              "standard",
              "A class 3 lever has an effort arm of 10 cm and a load arm of 30 cm. What is its mechanical advantage?",
              num(0.33, undefined, 0.01),
              "0.33",
              [
                "MA = 10 / 30 = 0.33, less than 1.",
                "Class 3 levers reduce force.",
              ],
            ),
            q1(
              "pts8a-lv-18",
              "standard",
              "Why do farmers use a crowbar to move heavy stones instead of lifting them by hand?",
              text([
                "the crowbar multiplies force so less effort is needed",
                "mechanical advantage reduces the effort required",
              ]),
              "The crowbar multiplies force, so less effort is needed",
              [
                "A lever trades distance for force.",
                "MA greater than 1 reduces effort.",
              ],
            ),
            bq({
              key: "pts8a-lv-19",
              difficulty: "standard",
              prompt:
                "Identify the load, effort and fulcrum in a wheelbarrow, and state its lever class.",
              answer: text([
                "load = the load in the barrow, effort = lifting handles, fulcrum = wheel; class 2",
                "fulcrum at wheel, load in middle, effort on handles; class 2",
              ]),
              finalAnswer:
                "Fulcrum at the wheel, load between wheel and handles — class 2",
              steps: [
                [
                  "Fulcrum: the wheel touches the ground",
                  "The wheel is the pivot.",
                  "B1",
                ],
                [
                  "Load: contents of the barrow; Effort: lifting the handles",
                  "Load sits between fulcrum and effort.",
                  "B1",
                ],
                ["Class 2 lever", "Load between fulcrum and effort.", "A1"],
              ],
            }),
            q1(
              "pts8a-lv-20",
              "advanced",
              "A lever has MA = 4 and must lift a 320 N load. Calculate the effort required, assuming no friction.",
              num(80, "N"),
              "80 N",
              ["Effort = load / MA = 320 / 4 = 80 N.", "Apply the formula."],
            ),
            q1(
              "pts8a-lv-21",
              "advanced",
              "Compare a class 1 lever and a class 3 lever for lifting a heavy box onto a shelf. Which would you choose and why?",
              text([
                "class 1 — it multiplies force, while class 3 does not",
                "class 1 lever because it has MA greater than 1",
              ]),
              "Class 1 — it multiplies force; class 3 does not",
              [
                "Class 3 trades force for speed.",
                "Choose the lever that reduces effort.",
              ],
            ),
            bq({
              key: "pts8a-lv-22",
              difficulty: "advanced",
              prompt:
                "A bottle opener has an effort arm of 12 cm and a load arm of 3 cm. (a) Calculate its mechanical advantage. (b) Explain why it makes opening a bottle cap easy.",
              answer: text([
                "MA = 4; the small effort is multiplied four times to overcome the tight cap",
                "mechanical advantage 4, force is multiplied",
              ]),
              finalAnswer:
                "MA = 4 — a small effort is multiplied to beat the cap's resistance",
              steps: [
                [
                  "MA = effort arm / load arm = 12 / 3",
                  "Use arm lengths.",
                  "M1",
                ],
                ["MA = 4", "Compute the ratio.", "A1"],
                [
                  "A small effort lifts a larger resisting force",
                  "Explain the force multiplication.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-lv-23",
              "advanced",
              "Two levers lift the same load. Lever A has MA = 3 and lever B has MA = 6. Which needs less effort and how many times less?",
              mcq(
                [
                  "Lever A, half the effort",
                  "Lever B, half the effort of A",
                  "Both need equal effort",
                  "Lever A needs more effort",
                ],
                1,
              ),
              "Lever B — it needs half the effort of lever A",
              [
                "Higher MA means less effort for the same load.",
                "MA 6 doubles MA 3, halving effort.",
              ],
            ),
            q1(
              "pts8a-lv-24",
              "advanced",
              "A class 1 lever and a class 2 lever both have MA = 4. For the same load, do they need the same effort? Explain.",
              text([
                "yes — same MA means same effort for the same load, only the arrangement differs",
                "same effort because MA is the same",
              ]),
              "Yes — the same MA gives the same effort for the same load",
              [
                "MA already captures the force multiplication.",
                "Arrangement differs, MA is what matters.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "other-simple-machines",
          title:
            "Pulleys, inclined planes, wheels and axles, screws and wedges",
          summary:
            "Describe the remaining simple machines and calculate their mechanical advantage.",
          lesson: {
            objectives: [
              "Name the six simple machines",
              "Explain how pulleys, inclined planes, screws, wedges and wheels and axles work",
              "Calculate mechanical advantage of simple machines",
            ],
            explanation: [
              "Besides the lever, there are five other simple machines: the pulley, inclined plane, wedge, screw and wheel and axle. All of them trade force for distance — you push or pull over a longer distance or through a bigger angle to move a load with less effort.",
              "A fixed pulley only changes the direction of the force (MA = 1); a movable pulley halves the effort (MA = 2); a block and tackle with several ropes gives even higher MA. An inclined plane, like a ramp, lets you push a load up a gentle slope instead of lifting it straight up — MA equals the slope length divided by its height.",
              "A screw is really an inclined plane wrapped around a shaft; turning it drives a nail or lifts a jack. A wedge is two inclined planes back to back that split wood or cut material. A wheel and axle rotates a load around a fixed axle — MA equals the radius of the wheel divided by the radius of the axle.",
              "Choosing a machine depends on the job: pull a flag with a fixed pulley, lift water from a well with a movable pulley, load a truck over a ramp, cut with an axe or knife, tighten with a screw, and steer a bicycle with the wheel and axle.",
            ],
            keyFacts: [
              {
                title: "Six simple machines",
                statement:
                  "Lever, pulley, inclined plane, wedge, screw, wheel and axle.",
              },
              {
                title: "Pulley MA",
                statement: "Fixed = 1, movable = 2, block and tackle higher.",
              },
              {
                title: "Inclined plane MA",
                statement: "MA = length of slope / height of slope.",
              },
              {
                title: "Wheel and axle MA",
                statement: "MA = radius of wheel / radius of axle.",
              },
            ],
            workedExample: {
              problem:
                "A ramp is 6 m long and raises a load 2 m high. What is its mechanical advantage?",
              steps: ["MA = length / height.", "MA = 6 / 2 = 3."],
              answer: "Mechanical advantage = 3",
            },
            commonMistakes: [
              "Thinking a fixed pulley multiplies force — it only changes direction",
              "Using height instead of slope length in the inclined plane formula",
              "Confusing a wedge (splits material) with a screw (fastens)",
            ],
            realLifeLink:
              "Kenyan builders load trucks over ramps, farmers draw water with pulley systems, and everyone uses knives, bolts and bicycle gears daily.",
            diagrams: [machineTable, conversionFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Simple machine",
              statement:
                "A device that changes the size or direction of a force with little or no moving parts.",
            },
            {
              kind: "principle",
              title: "Trade distance for force",
              statement:
                "Machines multiply force by increasing the distance or angle over which effort is applied.",
            },
            {
              kind: "property",
              title: "Compound machines",
              statement:
                "Combining simple machines, like a screw and lever in a drill, gives greater advantage.",
            },
          ],
          questions: [
            q1(
              "pts8a-sm-01",
              "foundation",
              "Which of these is NOT one of the six simple machines?",
              mcq(["Lever", "Pulley", "Battery", "Screw"], 2),
              "Battery",
              [
                "The six are lever, pulley, inclined plane, wedge, screw, wheel and axle.",
                "Battery is not a simple machine.",
              ],
            ),
            q1(
              "pts8a-sm-02",
              "foundation",
              "What is the mechanical advantage of a fixed pulley?",
              num(1),
              "1",
              [
                "A fixed pulley only changes direction, MA = 1.",
                "Recall pulley types.",
              ],
            ),
            q1(
              "pts8a-sm-03",
              "foundation",
              "A movable pulley gives a mechanical advantage of —",
              num(2),
              "2",
              [
                "The effort arm is twice the load arm.",
                "Movable pulley MA = 2.",
              ],
            ),
            q1(
              "pts8a-sm-04",
              "foundation",
              "A loading ramp for a truck is an example of which simple machine?",
              mcq(["Wedge", "Inclined plane", "Pulley", "Screw"], 1),
              "Inclined plane",
              [
                "A ramp spreads effort over a longer distance.",
                "Inclined plane.",
              ],
            ),
            q1(
              "pts8a-sm-05",
              "foundation",
              "A screw is essentially —",
              mcq(
                [
                  "A wheel and axle",
                  "An inclined plane wrapped around a shaft",
                  "A wedge",
                  "A fixed pulley",
                ],
                1,
              ),
              "An inclined plane wrapped around a shaft",
              [
                "The thread of a screw is an inclined plane.",
                "Screw structure.",
              ],
            ),
            q1(
              "pts8a-sm-06",
              "foundation",
              "Which tool uses a wedge to split wood?",
              mcq(["Hammer", "Axe", "Pulley", "Ramp"], 1),
              "Axe",
              [
                "An axe blade is a wedge that splits wood.",
                "Identify the wedge.",
              ],
            ),
            q1(
              "pts8a-sm-07",
              "foundation",
              "A steering wheel and its axle together form which simple machine?",
              mcq(["Lever", "Pulley", "Wheel and axle", "Screw"], 2),
              "Wheel and axle",
              [
                "Wheel and axle rotate a load around a fixed axle.",
                "Match the machine.",
              ],
            ),
            q1(
              "pts8a-sm-08",
              "foundation",
              "A ramp is 8 m long and 2 m high. What is its mechanical advantage?",
              num(4),
              "4",
              [
                "MA = length / height = 8 / 2 = 4.",
                "Apply the inclined plane formula.",
              ],
            ),
            q1(
              "pts8a-sm-09",
              "foundation",
              "Name two uses of a pulley.",
              text([
                "lifting a flag and drawing water from a well",
                "raising loads and changing direction of force",
              ]),
              "e.g. raising a flag and drawing water from a well",
              [
                "Pulleys lift loads and redirect force.",
                "Give any two valid uses.",
              ],
            ),
            q1(
              "pts8a-sm-10",
              "standard",
              "Why is it easier to push a heavy box up a ramp than to lift it straight up?",
              text([
                "the ramp spreads the effort over a longer distance so less force is needed at each point",
                "inclined plane trades distance for force",
              ]),
              "The ramp spreads effort over a longer distance, reducing force",
              ["Longer path, smaller force.", "Inclined plane principle."],
            ),
            q1(
              "pts8a-sm-11",
              "standard",
              "A wheel has radius 30 cm and its axle radius is 5 cm. What is the mechanical advantage?",
              num(6),
              "6",
              [
                "MA = wheel radius / axle radius = 30 / 5 = 6.",
                "Apply wheel and axle formula.",
              ],
            ),
            q1(
              "pts8a-sm-12",
              "standard",
              "A block and tackle has four supporting ropes. What is its approximate mechanical advantage?",
              num(4),
              "4",
              [
                "Each supporting rope shares the load; four ropes give MA about 4.",
                "Count supporting strands.",
              ],
            ),
            bq({
              key: "pts8a-sm-13",
              difficulty: "standard",
              prompt:
                "Compare a fixed pulley and a movable pulley. State the mechanical advantage of each and one job for each.",
              answer: text([
                "fixed MA = 1, changes direction (raising a flag); movable MA = 2, halves effort (lifting a load)",
                "fixed pulley MA 1 direction change; movable pulley MA 2 force gain",
              ]),
              finalAnswer:
                "Fixed: MA 1, changes direction; movable: MA 2, halves the effort",
              steps: [
                [
                  "Fixed pulley: MA = 1, only changes direction",
                  "State MA and job.",
                  "B1",
                ],
                [
                  "Movable pulley: MA = 2, halves the effort",
                  "State MA and job.",
                  "A1",
                ],
                [
                  "Give one example job for each",
                  "Flag raising vs load lifting.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-sm-14",
              "standard",
              "What does a wedge do to material?",
              mcq(
                [
                  "Joins two pieces together",
                  "Splits or cuts material apart",
                  "Measures the material",
                  "Polishes the surface",
                ],
                1,
              ),
              "Splits or cuts material apart",
              [
                "Wedges are two inclined planes back to back.",
                "Wedge function.",
              ],
            ),
            q1(
              "pts8a-sm-15",
              "standard",
              "Give two examples of the wheel and axle in daily life.",
              text([
                "bicycle gear and steering wheel",
                "door handle and grinding wheel",
              ]),
              "e.g. bicycle gear and steering wheel",
              [
                "Wheel and axle rotate loads around an axle.",
                "Any two valid examples.",
              ],
            ),
            q1(
              "pts8a-sm-16",
              "standard",
              "What is the formula for the mechanical advantage of an inclined plane?",
              mcq(
                [
                  "Height divided by length",
                  "Length divided by height",
                  "Length times height",
                  "Height times width",
                ],
                1,
              ),
              "Length divided by height",
              ["MA = slope length / slope height.", "Recall the formula."],
            ),
            q1(
              "pts8a-sm-17",
              "standard",
              "A ramp 5 m long raises a load 1 m high. Calculate the mechanical advantage.",
              num(5),
              "5",
              ["MA = 5 / 1 = 5.", "Divide length by height."],
            ),
            bq({
              key: "pts8a-sm-18",
              difficulty: "standard",
              prompt:
                "A worker wants to lift a 300 N drum onto a truck 1.5 m high. Using a ramp 6 m long, (a) find the MA and (b) state the ideal effort needed.",
              answer: text([
                "MA = 4, ideal effort = 75 N",
                "mechanical advantage 4, effort 75 N",
              ]),
              finalAnswer: "MA = 4; ideal effort = 75 N",
              steps: [
                [
                  "MA = length / height = 6 / 1.5",
                  "Apply inclined plane formula.",
                  "M1",
                ],
                ["MA = 4", "Compute MA.", "A1"],
                [
                  "Effort = load / MA = 300 / 4 = 75 N",
                  "Apply effort formula.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-sm-19",
              "standard",
              "A flag is raised up a pole using a rope and wheel at the top. Which pulley arrangement is used and what does it do?",
              mcq(
                [
                  "Movable pulley that halves the effort",
                  "Fixed pulley that changes the direction of pull",
                  "Block and tackle with four ropes",
                  "No pulley is used",
                ],
                1,
              ),
              "Fixed pulley that changes the direction of pull",
              [
                "The pulley at the top is fixed.",
                "Fixed pulleys redirect force.",
              ],
            ),
            q1(
              "pts8a-sm-20",
              "advanced",
              "Two ramps raise the same load to the same height. Ramp A is 4 m long, ramp B is 8 m long. Which needs less effort and why?",
              text([
                "ramp B — longer slope means greater MA and less effort",
                "the longer ramp B needs less force",
              ]),
              "Ramp B — the longer slope gives greater mechanical advantage",
              [
                "Same height, longer length gives higher MA.",
                "MA = length / height.",
              ],
            ),
            bq({
              key: "pts8a-sm-21",
              difficulty: "advanced",
              prompt:
                "A screw jack lifts a 2000 N car. The handle is 40 cm from the screw axis and the screw pitch is 1 cm. (a) State the mechanical advantage of the screw part alone. (b) Explain why the handle makes lifting easier.",
              answer: text([
                "MA = 40; the long handle gives a large effort arm compared with the screw pitch",
                "mechanical advantage 40 from handle radius over pitch",
              ]),
              finalAnswer:
                "MA = 40 — the long handle multiplies the small turning effort",
              steps: [
                [
                  "MA = handle radius / screw pitch = 40 / 1",
                  "Apply the screw formula.",
                  "M1",
                ],
                ["MA = 40", "Compute the ratio.", "A1"],
                [
                  "Longer effort arm means less force needed to turn",
                  "Explain the trade-off.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-sm-22",
              "advanced",
              "A compound machine combines a pulley and a lever. Why is its overall mechanical advantage higher than either machine alone?",
              text([
                "the advantages multiply because the output force of one machine feeds the next",
                "mechanical advantages of combined machines multiply",
              ]),
              "The advantages multiply — output of one machine drives the next",
              [
                "Machines in series multiply MA.",
                "Compound machine principle.",
              ],
            ),
            q1(
              "pts8a-sm-23",
              "advanced",
              "Which simple machine would you use to (a) cut a rope and (b) open a tight jar? Give one reason for each.",
              text([
                "(a) wedge/knife blade splits the rope; (b) screw lid needs turning force multiplied by threads",
                "wedge for cutting, screw for the jar lid",
              ]),
              "Wedge for the rope; screw threads for the jar lid",
              ["Match machine to job.", "Wedges split, screws fasten/turn."],
            ),
            q1(
              "pts8a-sm-24",
              "advanced",
              "The screw pitch is halved while the handle stays the same. What happens to the mechanical advantage and the effort needed?",
              text([
                "MA doubles and the effort needed is halved",
                "mechanical advantage increases, effort decreases",
              ]),
              "MA doubles and effort is halved",
              [
                "MA = radius / pitch; smaller pitch gives larger MA.",
                "Reason through the formula.",
              ],
            ),
          ],
        }),
      ],
    },
    /* ---------------- Sub-strand 2 ---------------- */
    {
      slug: "mechanisms-and-motion",
      title: "Mechanisms and Motion",
      description:
        "Describe gears, linkages, cams and crank mechanisms and how they transmit and transform motion.",
      concepts: [
        makeConcept({
          slug: "gears-and-gear-trains",
          title: "Gears and gear trains",
          summary:
            "Explain how gears mesh, the gear ratio, direction of rotation and the role of idler gears.",
          lesson: {
            objectives: [
              "Define gear terms such as driver, driven, ratio and idler",
              "Explain direction of rotation in meshing gears",
              "Calculate gear ratios and relate them to speed and torque",
            ],
            explanation: [
              "A gear is a toothed wheel that meshes with another gear to transmit motion. The driver gear is the one turned first; the driven gear is turned by it. Because the teeth interlock, meshing gears always rotate in opposite directions.",
              "The gear ratio compares the teeth on the driven gear to the teeth on the driver gear. A driver with 20 teeth turning a driven gear with 10 teeth has a ratio of 10/20 = 1/2, meaning the driven gear turns twice as fast. Conversely, a small driver turning a large driven gear makes the driven gear turn slower but with more turning force (torque).",
              "When three or more gears mesh in a train, an idler gear sits between driver and driven. The idler does not change the overall ratio but it does change the direction of rotation — two meshing gears reverse direction, so the driven gear in a three-gear train rotates the same way as the driver.",
              "Gears are used in bicycles, cars, watches, grinding machines and wind turbines. Choosing gear sizes lets a designer trade speed for force: small driver to large driven slows the output and increases torque; the reverse gives faster but weaker motion.",
            ],
            keyFacts: [
              {
                title: "Meshing gears",
                statement: "Gears in mesh rotate in opposite directions.",
              },
              {
                title: "Gear ratio",
                statement:
                  "Ratio = teeth on driven gear / teeth on driver gear.",
              },
              {
                title: "Speed effect",
                statement:
                  "More driven teeth means slower but stronger rotation.",
              },
              {
                title: "Idler gear",
                statement:
                  "A middle gear that changes direction without changing the ratio.",
              },
            ],
            workedExample: {
              problem:
                "A driver gear has 12 teeth and turns a driven gear with 36 teeth. What is the gear ratio and what happens to speed?",
              steps: [
                "Ratio = 36 / 12 = 3.",
                "The driven gear turns 3 times slower.",
              ],
              answer: "Ratio 3:1 — driven gear turns 3 times slower",
            },
            commonMistakes: [
              "Inverting the ratio — it is driven teeth / driver teeth",
              "Forgetting meshing gears turn in opposite directions",
              "Thinking an idler changes the ratio — it only changes direction",
            ],
            realLifeLink:
              "Bicycle gears let riders climb hills (low gear, more force) or sprint on flat roads (high gear, more speed).",
            diagrams: [gearTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Gear",
              statement:
                "A toothed wheel that transmits motion by meshing with another gear.",
            },
            {
              kind: "principle",
              title: "Speed-torque trade-off",
              statement:
                "Larger driven gears give more torque and less speed; smaller give more speed and less torque.",
            },
            {
              kind: "principle",
              title: "Direction rule",
              statement:
                "Two meshing gears turn in opposite directions; an idler restores direction.",
            },
          ],
          questions: [
            q1(
              "pts8a-gg-01",
              "foundation",
              "What is a gear?",
              mcq(
                [
                  "A smooth wheel that slides on a belt",
                  "A toothed wheel that meshes with another gear",
                  "A type of pulley",
                  "A lever with teeth",
                ],
                1,
              ),
              "A toothed wheel that meshes with another gear",
              [
                "Gears transmit motion through interlocking teeth.",
                "Definition of a gear.",
              ],
            ),
            q1(
              "pts8a-gg-02",
              "foundation",
              "Which gear is turned first in a gear pair?",
              mcq(
                ["Driven gear", "Idler gear", "Driver gear", "Output gear"],
                2,
              ),
              "Driver gear",
              ["The driver supplies the motion.", "Driver vs driven."],
            ),
            q1(
              "pts8a-gg-03",
              "foundation",
              "Two gears mesh together. How do they rotate relative to each other?",
              mcq(
                [
                  "Same direction",
                  "Opposite directions",
                  "One stops",
                  "Randomly",
                ],
                1,
              ),
              "Opposite directions",
              [
                "Interlocking teeth force opposite rotation.",
                "Direction rule.",
              ],
            ),
            q1(
              "pts8a-gg-04",
              "foundation",
              "A driver gear with 20 teeth turns a driven gear with 10 teeth. What is the gear ratio?",
              mcq(["2:1", "1:2", "20:10 only", "10:20 as speed"], 1),
              "1:2",
              [
                "Ratio = driven / driver = 10 / 20 = 1/2.",
                "Compute the ratio.",
              ],
            ),
            q1(
              "pts8a-gg-05",
              "foundation",
              "What is the purpose of an idler gear?",
              mcq(
                [
                  "To increase the gear ratio",
                  "To change direction of rotation without changing the ratio",
                  "To make gears turn faster",
                  "To reduce friction completely",
                ],
                1,
              ),
              "To change direction of rotation without changing the ratio",
              [
                "The idler reverses direction twice, restoring it.",
                "Idler function.",
              ],
            ),
            q1(
              "pts8a-gg-06",
              "foundation",
              "A large driven gear compared with the driver makes the output —",
              mcq(
                [
                  "Faster but weaker",
                  "Slower but with more turning force",
                  "Unchanged",
                  "Stop completely",
                ],
                1,
              ),
              "Slower but with more turning force",
              [
                "More driven teeth slows rotation and increases torque.",
                "Speed-torque trade-off.",
              ],
            ),
            q1(
              "pts8a-gg-07",
              "foundation",
              "Give two examples of machines that use gears.",
              text(["bicycle and car", "watch and grinding machine"]),
              "e.g. bicycle and car",
              [
                "Gears are common in vehicles and machines.",
                "Any two valid examples.",
              ],
            ),
            q1(
              "pts8a-gg-08",
              "foundation",
              "In a bicycle, shifting to a low gear helps you climb a hill because it —",
              mcq(
                [
                  "Makes you pedal faster only",
                  "Gives more turning force at the wheel",
                  "Removes the need to pedal",
                  "Makes the wheels bigger",
                ],
                1,
              ),
              "Gives more turning force at the wheel",
              ["Low gear trades speed for torque.", "Bicycle gearing."],
            ),
            q1(
              "pts8a-gg-09",
              "foundation",
              "Two meshing gears must have teeth that —",
              mcq(
                [
                  "Are different sizes to grip",
                  "Match so they can interlock",
                  "Are made of different materials",
                  "Point in the same direction",
                ],
                1,
              ),
              "Match so they can interlock",
              [
                "Teeth must be compatible to mesh.",
                "Gear meshing requirement.",
              ],
            ),
            q1(
              "pts8a-gg-10",
              "standard",
              "Explain why two meshing gears rotate in opposite directions.",
              text([
                "the teeth push against each other so when one turns clockwise the other is forced counter-clockwise",
                "interlocking teeth force opposite rotation",
              ]),
              "The teeth push against each other, forcing opposite rotation",
              ["Think of two meshing cogs.", "Explain the contact force."],
            ),
            q1(
              "pts8a-gg-11",
              "standard",
              "A driver gear with 15 teeth turns at 60 rpm. The driven gear has 45 teeth. At what speed does the driven gear turn?",
              num(20, "rpm"),
              "20 rpm",
              [
                "Ratio = 45/15 = 3, so speed = 60/3 = 20 rpm.",
                "Speed is inversely proportional to teeth.",
              ],
            ),
            bq({
              key: "pts8a-gg-12",
              difficulty: "standard",
              prompt:
                "A driver gear has 18 teeth and turns a driven gear with 9 teeth at 30 rpm input. (a) Find the gear ratio. (b) Find the output speed.",
              answer: text([
                "ratio 1:2, output speed 60 rpm",
                "gear ratio 0.5, driven turns twice as fast",
              ]),
              finalAnswer: "Ratio 1:2 — output speed 60 rpm",
              steps: [
                [
                  "Ratio = driven / driver = 9 / 18 = 1/2",
                  "Apply the ratio formula.",
                  "M1",
                ],
                [
                  "Output = input / ratio = 30 / 0.5 = 60 rpm",
                  "Speed is inversely related.",
                  "A1",
                ],
                [
                  "The driven gear turns twice as fast",
                  "State the speed change.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-gg-13",
              "standard",
              "What does an idler gear do in a three-gear train?",
              mcq(
                [
                  "Doubles the speed",
                  "Changes the direction of rotation without changing the ratio",
                  "Stops the gears jamming",
                  "Increases torque",
                ],
                1,
              ),
              "Changes the direction of rotation without changing the ratio",
              [
                "Two reversals restore the original direction.",
                "Idler purpose.",
              ],
            ),
            q1(
              "pts8a-gg-14",
              "standard",
              "A driver with 24 teeth turns a driven gear with 8 teeth. What is the gear ratio?",
              num(0.33, undefined, 0.01),
              "0.33",
              ["Ratio = 8 / 24 = 0.33.", "Compute driven/driver."],
            ),
            q1(
              "pts8a-gg-15",
              "standard",
              "In a gear train, driver -> idler -> driven. If the driver turns clockwise, which way does the driven gear turn?",
              mcq(
                ["Counter-clockwise", "Clockwise", "It stops", "It vibrates"],
                1,
              ),
              "Clockwise",
              [
                "Two meshing reversals restore direction.",
                "Track direction through the train.",
              ],
            ),
            bq({
              key: "pts8a-gg-16",
              difficulty: "standard",
              prompt:
                "A clock mechanism uses gears. Explain two reasons gears are preferred over belts for transmitting motion inside a machine.",
              answer: text([
                "gears give a precise fixed ratio and do not slip; belts can stretch and slip",
                "no slipping and exact ratio; also compact and precise",
              ]),
              finalAnswer:
                "Gears give a precise ratio and do not slip, unlike belts",
              steps: [
                [
                  "Gears maintain an exact tooth ratio",
                  "Precision advantage.",
                  "B1",
                ],
                [
                  "Gears cannot slip like belts can",
                  "No-slip advantage.",
                  "A1",
                ],
                [
                  "Belt stretching and slipping is avoided",
                  "Contrast with belts.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-gg-17",
              "standard",
              "Which gives more turning force at the output: a small driver turning a large driven gear, or a large driver turning a small driven gear?",
              mcq(
                [
                  "Large driver to small driven",
                  "Small driver to large driven",
                  "Both give the same",
                  "Neither gives turning force",
                ],
                1,
              ),
              "Small driver to large driven",
              [
                "Slower output means more torque.",
                "Speed-torque relationship.",
              ],
            ),
            q1(
              "pts8a-gg-18",
              "standard",
              "A grinding machine's motor gear has 40 teeth and the grinding wheel gear has 10 teeth. The motor turns at 120 rpm. At what speed does the wheel turn?",
              num(480, "rpm"),
              "480 rpm",
              [
                "Ratio = 10/40 = 0.25, so speed = 120 / 0.25 = 480 rpm.",
                "Small driven gear spins faster.",
              ],
            ),
            bq({
              key: "pts8a-gg-19",
              difficulty: "standard",
              prompt:
                "A bicycle has a driver gear with 44 teeth and a driven gear with 16 teeth. (a) Find the gear ratio. (b) State whether this is a high or low gear and why.",
              answer: text([
                "ratio 4/11 (about 0.36); high gear because the driven gear turns faster",
                "0.36 ratio, high gear, more speed less force",
              ]),
              finalAnswer: "Ratio about 0.36 — a high gear giving more speed",
              steps: [
                ["Ratio = 16 / 44 = 0.36", "Apply ratio formula.", "M1"],
                [
                  "Driven gear turns faster than driver",
                  "Small driven gear spins faster.",
                  "A1",
                ],
                ["High gear — speed over force", "Classify the gear.", "B1"],
              ],
            }),
            q1(
              "pts8a-gg-20",
              "advanced",
              "A gear train has driver (20 teeth) -> idler (30 teeth) -> driven (10 teeth). Find the overall gear ratio and state the output speed if input is 90 rpm.",
              text([
                "ratio 1:2, output 180 rpm",
                "overall ratio 0.5, driven turns at 180 rpm",
              ]),
              "Overall ratio 1:2 — output 180 rpm",
              [
                "Idler does not affect ratio; ratio = 10/20 = 0.5.",
                "Speed = 90 / 0.5 = 180 rpm.",
              ],
            ),
            q1(
              "pts8a-gg-21",
              "advanced",
              "Why are gears preferred over friction belts in precision machines like clocks and lathes?",
              text([
                "gears give an exact ratio and cannot slip, so timing and precision are maintained",
                "no slipping and exact ratio keeps timing accurate",
              ]),
              "Gears give an exact ratio and cannot slip, keeping timing precise",
              [
                "Belts stretch and slip; gears interlock teeth.",
                "Precision argument.",
              ],
            ),
            bq({
              key: "pts8a-gg-22",
              difficulty: "advanced",
              prompt:
                "A wind turbine gearbox must turn a slow turbine at 30 rpm into 1500 rpm at the generator. (a) What type of gear ratio is needed? (b) Explain the trade-off involved.",
              answer: text([
                "a step-up ratio (small driver to large driven inverted: large speed increase); trades torque for speed",
                "step-up gearing increases speed but reduces torque",
              ]),
              finalAnswer:
                "Step-up ratio — speed increases 50 times but torque drops",
              steps: [
                [
                  "1500/30 = 50 times speed increase needed",
                  "Find the speed factor.",
                  "M1",
                ],
                [
                  "A step-up gear ratio achieves this",
                  "Identify ratio type.",
                  "A1",
                ],
                [
                  "Higher speed means lower torque at the output",
                  "State the trade-off.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-gg-23",
              "advanced",
              "If the driver gear doubles its teeth while the driven gear stays the same, what happens to the gear ratio, output speed and torque?",
              text([
                "ratio halves, output speed doubles, torque halves",
                "ratio decreases, speed increases, torque decreases",
              ]),
              "Ratio halves, output speed doubles, torque halves",
              [
                "Ratio = driven/driver; doubling driver halves ratio.",
                "Reason through each effect.",
              ],
            ),
            q1(
              "pts8a-gg-24",
              "advanced",
              "Two gears mesh and one is made slightly larger so its teeth no longer match. What problem occurs?",
              mcq(
                [
                  "They spin faster",
                  "The teeth jam or wear because they cannot mesh properly",
                  "Nothing changes",
                  "The gears fuse together",
                ],
                1,
              ),
              "The teeth jam or wear because they cannot mesh properly",
              [
                "Mismatched teeth cannot interlock smoothly.",
                "Gear compatibility.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "linkages-cams-and-mechanisms",
          title: "Linkages, cams and mechanisms",
          summary:
            "Describe linkages, cams, crank mechanisms and four-bar systems and how they transform motion.",
          lesson: {
            objectives: [
              "Define mechanism and linkage",
              "Explain how cams and crank sliders transform motion",
              "Identify common mechanisms and their applications",
            ],
            explanation: [
              "A mechanism is a system of parts working together to transmit or transform motion. A linkage is a mechanism made of rigid links (bars) connected by joints such as pins or pivots. Linkages can change the direction, speed or type of motion between input and output.",
              "A cam is a shaped wheel or plate that pushes a follower up and down as it rotates — converting smooth rotation into repeated up-and-down motion. In an engine, cams open and close the valves. A crank and slider turns circular motion into back-and-forth motion, as in a piston pump or the handle of a sewing machine.",
              "The four-bar linkage has four links joined at four pivots and is extremely versatile. A pantograph is a special four-bar linkage that copies a drawing and can enlarge or reduce it. Scissor lifts, windscreen wipers, door linkages and robot arms all use variations of these mechanisms.",
              "Choosing a mechanism depends on the motion needed: gears for continuous rotation with a fixed ratio, linkages for complex paths, cams for timed repeated strokes, and crank sliders for converting rotation to linear motion. Combining mechanisms creates machines.",
            ],
            keyFacts: [
              {
                title: "Mechanism",
                statement:
                  "A system of parts working together to transmit or transform motion.",
              },
              {
                title: "Linkage",
                statement: "Rigid links joined by pins that transmit motion.",
              },
              {
                title: "Cam",
                statement: "A shaped wheel that pushes a follower up and down.",
              },
              {
                title: "Four-bar linkage",
                statement:
                  "Four links and four joints — used in wipers, lifts and pantographs.",
              },
            ],
            workedExample: {
              problem:
                "A sewing machine needle must move up and down while the wheel turns steadily. Which mechanism achieves this?",
              steps: [
                "Continuous rotation must become repeated linear motion.",
                "A cam or crank and slider does this.",
              ],
              answer:
                "A cam (or crank and slider) converts rotation to up-and-down motion",
            },
            commonMistakes: [
              "Confusing a cam (shaped wheel pushing a follower) with a gear (toothed wheel)",
              "Thinking linkages only move in straight lines — they can trace curves",
              "Forgetting that a pantograph is a four-bar linkage, not a separate invention",
            ],
            realLifeLink:
              "Car engines, sewing machines, bicycle brakes, windscreen wipers and robotic arms all depend on mechanisms.",
            diagrams: [mechanismTable, camCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Mechanism",
              statement: "Parts arranged to transmit or transform motion.",
            },
            {
              kind: "principle",
              title: "Motion transformation",
              statement:
                "Mechanisms convert rotation to linear motion, change direction, or trace paths.",
            },
            {
              kind: "property",
              title: "Four-bar versatility",
              statement:
                "The four-bar linkage is the most common mechanism because its motion can be shaped by link lengths.",
            },
          ],
          questions: [
            q1(
              "pts8a-mc-01",
              "foundation",
              "What is a mechanism?",
              mcq(
                [
                  "A single simple tool",
                  "A system of parts working together to transmit or transform motion",
                  "A type of material",
                  "A drawing of a machine",
                ],
                1,
              ),
              "A system of parts working together to transmit or transform motion",
              ["Mechanisms combine parts to move things.", "Definition."],
            ),
            q1(
              "pts8a-mc-02",
              "foundation",
              "What is a linkage?",
              mcq(
                [
                  "A rope connecting two points",
                  "Rigid links joined by pins that transmit motion",
                  "A type of gear",
                  "A battery connection",
                ],
                1,
              ),
              "Rigid links joined by pins that transmit motion",
              ["Linkages are rigid bars joined at joints.", "Definition."],
            ),
            q1(
              "pts8a-mc-03",
              "foundation",
              "What does a cam do?",
              mcq(
                [
                  "Stores energy",
                  "Pushes a follower up and down as it rotates",
                  "Multiplies electrical current",
                  "Measures distance",
                ],
                1,
              ),
              "Pushes a follower up and down as it rotates",
              ["Cams convert rotation to repeated strokes.", "Cam function."],
            ),
            q1(
              "pts8a-mc-04",
              "foundation",
              "A pantograph is used to —",
              mcq(
                [
                  "Cut metal",
                  "Copy and enlarge or reduce drawings",
                  "Measure angles",
                  "Store water",
                ],
                1,
              ),
              "Copy and enlarge or reduce drawings",
              ["Pantographs trace and scale drawings.", "Pantograph use."],
            ),
            q1(
              "pts8a-mc-05",
              "foundation",
              "A crank and slider converts —",
              mcq(
                [
                  "Linear motion to rotation",
                  "Circular motion to back-and-forth motion",
                  "Heat to light",
                  "Sound to electricity",
                ],
                1,
              ),
              "Circular motion to back-and-forth motion",
              [
                "The slider moves linearly as the crank rotates.",
                "Crank-slider function.",
              ],
            ),
            q1(
              "pts8a-mc-06",
              "foundation",
              "Name two examples of mechanisms.",
              text(["gear train and cam", "pantograph and four-bar linkage"]),
              "e.g. gear train and cam",
              [
                "Mechanisms transmit or transform motion.",
                "Any two valid examples.",
              ],
            ),
            q1(
              "pts8a-mc-07",
              "foundation",
              "How many links and joints does a four-bar linkage have?",
              mcq(
                [
                  "Two links, two joints",
                  "Four links, four joints",
                  "Three links, three joints",
                  "Five links, four joints",
                ],
                1,
              ),
              "Four links, four joints",
              [
                "A four-bar has four links joined at four pivots.",
                "Count links and joints.",
              ],
            ),
            q1(
              "pts8a-mc-08",
              "foundation",
              "A scissor lift that raises a platform uses which type of mechanism?",
              mcq(["Cam", "Linkage", "Gear only", "Pulley only"], 1),
              "Linkage",
              [
                "Crossed links form a scissor mechanism.",
                "Scissor lift mechanism.",
              ],
            ),
            q1(
              "pts8a-mc-09",
              "foundation",
              "Where are cams commonly used?",
              mcq(
                [
                  "In simple levers",
                  "In engines and sewing machines to time moving parts",
                  "In static structures",
                  "In batteries",
                ],
                1,
              ),
              "In engines and sewing machines to time moving parts",
              ["Cams produce timed repeated motion.", "Cam applications."],
            ),
            q1(
              "pts8a-mc-10",
              "standard",
              "How does a linkage transmit motion between two parts?",
              text([
                "rigid links joined by pins push and pull each other so motion passes from one link to the next",
                "through connected rigid links pivoting at joints",
              ]),
              "Through rigid links joined by pins that push and pull",
              [
                "Links transfer force between joints.",
                "Explain linkage motion.",
              ],
            ),
            q1(
              "pts8a-mc-11",
              "standard",
              "What motion does a cam follower produce?",
              mcq(
                [
                  "Continuous rotation",
                  "Up-and-down or reciprocating motion",
                  "Random vibration",
                  "Steady linear motion",
                ],
                1,
              ),
              "Up-and-down or reciprocating motion",
              ["The follower rides the cam profile.", "Follower motion."],
            ),
            bq({
              key: "pts8a-mc-12",
              difficulty: "standard",
              prompt:
                "Explain how a pantograph can copy a small drawing and produce a larger one.",
              answer: text([
                "the pantograph is a four-bar linkage; moving the pen at one point makes the pencil at another point trace the same shape scaled up",
                "linked bars keep proportions so motion is copied and enlarged",
              ]),
              finalAnswer:
                "Linked bars copy the motion and scale it up proportionally",
              steps: [
                [
                  "Pantograph is a four-bar linkage",
                  "Identify the mechanism.",
                  "B1",
                ],
                [
                  "Input motion at one joint drives output at another",
                  "Motion is transmitted through links.",
                  "M1",
                ],
                [
                  "Link proportions scale the drawing larger",
                  "Explain the enlargement.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts8a-mc-13",
              "standard",
              "A pump handle moves a piston up and down. Which mechanism is this an example of?",
              mcq(["Cam", "Crank and slider", "Gear", "Pulley"], 1),
              "Crank and slider",
              [
                "Rotation becomes reciprocating motion.",
                "Identify the mechanism.",
              ],
            ),
            q1(
              "pts8a-mc-14",
              "standard",
              "Give two applications of the four-bar linkage.",
              text([
                "windscreen wiper and door linkage",
                "pantograph and scissor mechanism",
              ]),
              "e.g. windscreen wiper and door linkage",
              ["Four-bar linkages are versatile.", "Any two valid examples."],
            ),
            bq({
              key: "pts8a-mc-15",
              difficulty: "standard",
              prompt:
                "A bicycle brake lever, handlebar and cable form a mechanism. Explain how pulling the lever stops the wheel.",
              answer: text([
                "pulling the lever pulls the cable which tightens the brake shoes against the wheel rim",
                "lever pulls cable, cable squeezes brake pads on wheel",
              ]),
              finalAnswer:
                "The lever pulls a cable that presses brake shoes against the wheel",
              steps: [
                [
                  "Lever multiplies the hand force",
                  "Input force is amplified.",
                  "B1",
                ],
                [
                  "Cable transmits the pull to the brake",
                  "Force travels through the cable.",
                  "M1",
                ],
                [
                  "Brake shoes press the wheel rim to stop it",
                  "Friction stops the wheel.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts8a-mc-16",
              "standard",
              "What is a cam follower?",
              mcq(
                [
                  "The person who operates a machine",
                  "The part that rides on a cam and is pushed by its shape",
                  "A type of gear tooth",
                  "A safety guard",
                ],
                1,
              ),
              "The part that rides on a cam and is pushed by its shape",
              [
                "The follower contacts the cam surface.",
                "Cam follower definition.",
              ],
            ),
            q1(
              "pts8a-mc-17",
              "standard",
              "Give two examples of machines that use cams.",
              text([
                "car engine valves and sewing machine needle",
                "automatic door closer and cam timer",
              ]),
              "e.g. car engine valves and sewing machine",
              ["Cams time repeated motion.", "Any two valid examples."],
            ),
            bq({
              key: "pts8a-mc-18",
              difficulty: "standard",
              prompt:
                "A student must design a mechanism that converts the steady rotation of a hand drill into up-and-down motion for a pump. Suggest two possible mechanisms and justify one choice.",
              answer: text([
                "cam and follower or crank and slider; cam is better for timed strokes, crank slider for direct conversion",
                "cam follower or crank-slider mechanism",
              ]),
              finalAnswer:
                "Cam and follower or crank and slider — both convert rotation to reciprocating motion",
              steps: [
                ["Identify suitable mechanisms", "Cam or crank-slider.", "B1"],
                [
                  "Explain the motion conversion",
                  "Rotation becomes up-and-down.",
                  "M1",
                ],
                [
                  "Justify the chosen mechanism",
                  "Cam for timed strokes or crank for simplicity.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts8a-mc-19",
              "standard",
              "Which of these is NOT a mechanism?",
              mcq(
                [
                  "Gear train",
                  "Four-bar linkage",
                  "Cam and follower",
                  "A single nail",
                ],
                3,
              ),
              "A single nail",
              [
                "A nail has no moving parts working together.",
                "Identify non-mechanism.",
              ],
            ),
            q1(
              "pts8a-mc-20",
              "advanced",
              "Explain why a four-bar linkage can produce complex motion paths even though it has only four links.",
              text([
                "the lengths and arrangement of the links determine the path traced by the output point",
                "link proportions shape the motion path",
              ]),
              "Link lengths and arrangement determine the motion path",
              [
                "Change link lengths, change the path.",
                "Four-bar versatility.",
              ],
            ),
            bq({
              key: "pts8a-mc-21",
              difficulty: "advanced",
              prompt:
                "Compare gears and linkages for transmitting motion. Give one advantage of each.",
              answer: text([
                "gears give exact fixed ratio and no slip; linkages are flexible, compact and can change motion direction",
                "gears precise ratio, linkages flexible motion",
              ]),
              finalAnswer:
                "Gears give exact ratio; linkages are flexible and compact",
              steps: [
                [
                  "Gears: exact tooth ratio, no slip",
                  "State gear advantage.",
                  "B1",
                ],
                [
                  "Linkages: flexible paths, direction change, compact",
                  "State linkage advantage.",
                  "A1",
                ],
                [
                  "Choose based on the motion needed",
                  "Match mechanism to job.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-mc-22",
              "advanced",
              "A robot arm uses several linkages and joints. Why is a linkage system better than a single rigid arm for reaching different points?",
              text([
                "multiple joints let the arm bend and reach a range of positions",
                "joints allow flexible movement to many positions",
              ]),
              "Multiple joints let the arm bend and reach many positions",
              ["Each joint adds a degree of freedom.", "Linkage flexibility."],
            ),
            q1(
              "pts8a-mc-23",
              "advanced",
              "A cam is designed with a sharp peak instead of a smooth curve. What effect does this have on the follower?",
              text([
                "the follower experiences a sudden sharp movement rather than a smooth rise and fall",
                "sudden jerky motion instead of smooth",
              ]),
              "The follower moves suddenly rather than smoothly",
              ["Cam profile controls follower motion.", "Cam shape effect."],
            ),
            bq({
              key: "pts8a-mc-24",
              difficulty: "advanced",
              prompt:
                "A student wants to build a simple mechanism that lifts a small weight when a wheel is turned. Evaluate whether a cam, a crank and slider, or a linkage is most suitable and justify your choice.",
              answer: text([
                "a cam or crank-slider converts rotation to lifting motion; a linkage alone may not provide the needed motion",
                "cam or crank-slider best for converting rotation to lifting",
              ]),
              finalAnswer:
                "Cam or crank and slider — they convert rotation to up-and-down lifting motion",
              steps: [
                [
                  "Need rotation-to-linear motion conversion",
                  "Identify the requirement.",
                  "M1",
                ],
                [
                  "Cam or crank-slider provides this",
                  "Choose the mechanism.",
                  "A1",
                ],
                [
                  "Linkage alone may not lift the weight",
                  "Explain why linkage is less suitable.",
                  "B1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    /* ---------------- Sub-strand 3 ---------------- */
    {
      slug: "energy-for-machines",
      title: "Energy for Machines",
      description:
        "Identify energy sources and forms, energy conversions in machines, and efficiency and conservation.",
      concepts: [
        makeConcept({
          slug: "sources-and-forms-of-energy",
          title: "Sources and forms of energy",
          summary:
            "Classify energy sources as renewable or non-renewable and identify the main forms of energy.",
          lesson: {
            objectives: [
              "Define energy",
              "Name the main forms of energy",
              "Distinguish renewable from non-renewable sources",
            ],
            explanation: [
              "Energy is the ability to do work — to move things, heat things, light things or power machines. Energy exists in several forms: mechanical (moving objects), heat, light, sound, electrical, chemical (stored in fuel and food), and nuclear (released when atoms split).",
              "Energy sources are divided into renewable and non-renewable. Renewable sources are replaced naturally and include solar, wind, hydro, geothermal and biomass. Non-renewable sources are used up and cannot be replaced quickly — fossil fuels like petrol, diesel and kerosene, and nuclear fuel.",
              "Kenya has rich renewable resources: the sun for solar power, rivers and dams for hydroelectricity (Turbana, Seven Forks), wind in Turkana for turbines, geothermal heat at Olkaria, and biomass such as firewood, charcoal and biogas. Fossil fuels are imported and expensive.",
              "Choosing an energy source depends on availability, cost, reliability and environmental impact. Solar suits sunny rural areas; hydro needs rivers; geothermal needs hot rocks underground; wind needs steady windy sites. Biogas from farm waste is a growing Kenyan solution.",
            ],
            keyFacts: [
              {
                title: "Energy",
                statement: "The ability to do work.",
              },
              {
                title: "Forms of energy",
                statement:
                  "Mechanical, heat, light, sound, electrical, chemical, nuclear.",
              },
              {
                title: "Renewable",
                statement:
                  "Solar, wind, hydro, geothermal, biomass — replaced naturally.",
              },
              {
                title: "Non-renewable",
                statement:
                  "Fossil fuels and nuclear — used up and not quickly replaced.",
              },
            ],
            workedExample: {
              problem:
                "Classify the following as renewable or non-renewable: solar, petrol, wind, coal.",
              steps: [
                "Renewable: solar, wind.",
                "Non-renewable: petrol, coal.",
              ],
              answer: "Renewable: solar, wind; non-renewable: petrol, coal",
            },
            commonMistakes: [
              "Thinking biomass like firewood is non-renewable — it is renewable if replanted",
              "Confusing geothermal (renewable heat from Earth) with fossil fuels",
              "Assuming all electricity is non-renewable — it depends on the source",
            ],
            realLifeLink:
              "Kenyan homes increasingly use solar panels and biogas, while the national grid uses hydro and geothermal power.",
            diagrams: [energySourceTable, energyFormsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Energy",
              statement: "The ability to do work.",
            },
            {
              kind: "principle",
              title: "Renewable vs non-renewable",
              statement:
                "Renewable sources are naturally replaced; non-renewable are finite.",
            },
            {
              kind: "property",
              title: "Kenya's advantage",
              statement:
                "Abundant sun, wind, rivers and geothermal heat make Kenya rich in renewables.",
            },
          ],
          questions: [
            q1(
              "pts8a-es-01",
              "foundation",
              "What is energy?",
              mcq(
                [
                  "The weight of an object",
                  "The ability to do work",
                  "A type of machine",
                  "A measure of speed",
                ],
                1,
              ),
              "The ability to do work",
              [
                "Energy powers motion, heat, light and machines.",
                "Definition.",
              ],
            ),
            q1(
              "pts8a-es-02",
              "foundation",
              "A stretched elastic band stores which form of energy?",
              mcq(["Heat", "Mechanical", "Electrical", "Sound"], 1),
              "Mechanical",
              ["Elastic stores mechanical energy.", "Identify the form."],
            ),
            q1(
              "pts8a-es-03",
              "foundation",
              "Which of these is a renewable energy source?",
              mcq(["Petrol", "Solar", "Coal", "Diesel"], 1),
              "Solar",
              ["Solar is naturally replaced.", "Renewable classification."],
            ),
            q1(
              "pts8a-es-04",
              "foundation",
              "Which of these is a non-renewable energy source?",
              mcq(["Wind", "Kerosene", "Biomass", "Geothermal"], 1),
              "Kerosene",
              ["Kerosene is a fossil fuel.", "Non-renewable source."],
            ),
            q1(
              "pts8a-es-05",
              "foundation",
              "Name three renewable energy sources found in Kenya.",
              text(["solar, hydro and geothermal", "wind, solar and biogas"]),
              "e.g. solar, hydro and geothermal",
              ["Kenya has abundant renewables.", "Any three valid examples."],
            ),
            q1(
              "pts8a-es-06",
              "foundation",
              "Where in Kenya is geothermal energy generated?",
              mcq(["Turkana", "Olkaria", "Nairobi", "Mombasa"], 1),
              "Olkaria",
              [
                "Olkaria geothermal station is in the Rift Valley.",
                "Kenyan geothermal site.",
              ],
            ),
            q1(
              "pts8a-es-07",
              "foundation",
              "Chemical energy is stored in —",
              mcq(
                [
                  "A moving wheel",
                  "Food, fuel and batteries",
                  "A hot pan",
                  "A ringing bell",
                ],
                1,
              ),
              "Food, fuel and batteries",
              ["Chemical bonds store energy.", "Chemical energy examples."],
            ),
            q1(
              "pts8a-es-08",
              "foundation",
              "Name two forms of energy.",
              text(["heat and light", "electrical and mechanical"]),
              "e.g. heat and light",
              ["Energy has many forms.", "Any two valid forms."],
            ),
            q1(
              "pts8a-es-09",
              "foundation",
              "Biomass as an energy source includes —",
              mcq(["Petrol", "Firewood and biogas", "Coal", "Nuclear fuel"], 1),
              "Firewood and biogas",
              [
                "Biomass comes from living or once-living matter.",
                "Biomass examples.",
              ],
            ),
            q1(
              "pts8a-es-10",
              "standard",
              "Explain the difference between renewable and non-renewable energy sources.",
              text([
                "renewable sources are naturally replaced while non-renewable sources are used up and cannot be quickly replaced",
                "renewable replaced naturally, non-renewable finite",
              ]),
              "Renewable sources are replaced naturally; non-renewable are finite",
              ["Renewable vs finite supply.", "Core distinction."],
            ),
            bq({
              key: "pts8a-es-11",
              difficulty: "standard",
              prompt:
                "Classify each as renewable or non-renewable: solar, diesel, wind, natural gas, hydro, nuclear.",
              answer: text([
                "renewable: solar, wind, hydro; non-renewable: diesel, natural gas, nuclear",
                "solar wind hydro renewable; diesel gas nuclear non-renewable",
              ]),
              finalAnswer:
                "Renewable: solar, wind, hydro; non-renewable: diesel, natural gas, nuclear",
              steps: [
                ["List renewable sources", "Solar, wind, hydro.", "B1"],
                [
                  "List non-renewable sources",
                  "Diesel, natural gas, nuclear.",
                  "A1",
                ],
                ["All six classified correctly", "Check each source.", "B1"],
              ],
            }),
            q1(
              "pts8a-es-12",
              "standard",
              "Hydroelectric power uses energy from —",
              mcq(
                [
                  "Burning coal",
                  "Moving water turning turbines",
                  "Splitting atoms",
                  "Sunlight directly",
                ],
                1,
              ),
              "Moving water turning turbines",
              [
                "Water's kinetic energy drives turbines.",
                "Hydro power principle.",
              ],
            ),
            q1(
              "pts8a-es-13",
              "standard",
              "Give two reasons solar power is well suited to many parts of Kenya.",
              text([
                "Kenya has strong sunshine year-round and solar panels need little maintenance",
                "abundant sunlight and low operating costs",
              ]),
              "Strong sunshine and low running costs",
              ["Climate suits solar.", "Economic and practical reasons."],
            ),
            bq({
              key: "pts8a-es-14",
              difficulty: "standard",
              prompt:
                "Fossil fuels such as petrol and diesel are called non-renewable. Explain what this means and why it matters for the future.",
              answer: text([
                "they take millions of years to form and are being used up faster than they are replaced",
                "finite supply, will run out",
              ]),
              finalAnswer: "They are finite and will eventually run out",
              steps: [
                [
                  "Fossil fuels formed over millions of years",
                  "Long formation time.",
                  "B1",
                ],
                [
                  "They cannot be replaced quickly once used",
                  "Finite supply.",
                  "M1",
                ],
                [
                  "Future energy security requires renewables",
                  "State the implication.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts8a-es-15",
              "standard",
              "Energy transformations occur when —",
              mcq(
                [
                  "Energy is created from nothing",
                  "Energy changes from one form to another",
                  "Energy disappears",
                  "Machines stop working",
                ],
                1,
              ),
              "Energy changes from one form to another",
              [
                "Energy is never created or destroyed, only transformed.",
                "Energy transformation.",
              ],
            ),
            q1(
              "pts8a-es-16",
              "standard",
              "Give two examples of energy transformations in daily life.",
              text([
                "battery chemical to electrical, bulb electrical to light",
                "food chemical to mechanical in the body",
              ]),
              "e.g. battery chemical to electrical; bulb electrical to light",
              [
                "Energy changes form in devices.",
                "Any two valid transformations.",
              ],
            ),
            q1(
              "pts8a-es-17",
              "standard",
              "Wind energy is generated where —",
              mcq(
                [
                  "Near the equator only",
                  "In windy areas such as Turkana",
                  "Underwater",
                  "In forests",
                ],
                1,
              ),
              "In windy areas such as Turkana",
              ["Wind turbines need steady wind.", "Wind energy location."],
            ),
            bq({
              key: "pts8a-es-18",
              difficulty: "standard",
              prompt:
                "Give two advantages of using renewable energy sources over fossil fuels.",
              answer: text([
                "renewables do not run out and produce less pollution",
                "sustainable supply and cleaner environment",
              ]),
              finalAnswer: "Renewables are sustainable and cleaner",
              steps: [
                [
                  "Renewables are naturally replaced",
                  "Sustainability advantage.",
                  "B1",
                ],
                [
                  "They produce less pollution and greenhouse gases",
                  "Environmental advantage.",
                  "A1",
                ],
                ["Both advantages stated", "Complete the answer.", "B1"],
              ],
            }),
            q1(
              "pts8a-es-19",
              "standard",
              "Biogas is produced from —",
              mcq(
                [
                  "Petrol refining",
                  "Decomposition of organic waste such as animal dung",
                  "Splitting uranium",
                  "Burning coal",
                ],
                1,
              ),
              "Decomposition of organic waste such as animal dung",
              [
                "Biogas comes from anaerobic digestion of waste.",
                "Biogas production.",
              ],
            ),
            q1(
              "pts8a-es-20",
              "advanced",
              "A school in a sunny rural area must choose between solar and diesel generators. Evaluate which is better long-term and give two reasons.",
              text([
                "solar — no fuel cost after installation and no pollution; diesel needs constant fuel purchases",
                "solar is cheaper long-term and cleaner",
              ]),
              "Solar — lower running cost and cleaner, despite higher initial cost",
              [
                "Compare running costs and environment.",
                "Evaluate suitability.",
              ],
            ),
            bq({
              key: "pts8a-es-21",
              difficulty: "advanced",
              prompt:
                "Compare geothermal and solar energy for electricity generation in Kenya. Give one advantage and one limitation of each.",
              answer: text([
                "geothermal: reliable constant power but site-specific near volcanic areas; solar: abundant and flexible but intermittent at night",
                "geothermal reliable but location-bound; solar flexible but intermittent",
              ]),
              finalAnswer:
                "Geothermal is reliable but site-bound; solar is flexible but intermittent",
              steps: [
                [
                  "Geothermal: constant supply near Olkaria-type sites",
                  "State advantage and limitation.",
                  "B1",
                ],
                [
                  "Solar: works anywhere sunny but stops at night",
                  "State advantage and limitation.",
                  "A1",
                ],
                ["Both sources compared fairly", "Balanced evaluation.", "B1"],
              ],
            }),
            q1(
              "pts8a-es-22",
              "advanced",
              "Why is nuclear energy classified as non-renewable even though it produces large amounts of power?",
              text([
                "uranium fuel is finite and takes long to form, like fossil fuels",
                "nuclear fuel is limited and cannot be quickly replaced",
              ]),
              "Nuclear fuel is finite and cannot be quickly replaced",
              [
                "Renewable depends on supply, not power output.",
                "Classification reasoning.",
              ],
            ),
            q1(
              "pts8a-es-23",
              "advanced",
              "A community has abundant sunshine but no rivers or wind. Which renewable source is most practical and why?",
              mcq(["Hydro", "Solar", "Geothermal", "Tidal"], 1),
              "Solar",
              [
                "Sunshine is the available resource.",
                "Match source to resource.",
              ],
            ),
            bq({
              key: "pts8a-es-24",
              difficulty: "advanced",
              prompt:
                "A farmer wants to reduce reliance on firewood for cooking. Suggest two renewable alternatives and explain one benefit of each.",
              answer: text([
                "biogas from farm waste reduces indoor smoke; solar cookers use free sunshine with no fuel cost",
                "biogas cleaner cooking; solar cooker free energy",
              ]),
              finalAnswer:
                "Biogas and solar cooking — both reduce smoke and fuel cost",
              steps: [
                [
                  "Suggest biogas from animal waste",
                  "First alternative.",
                  "B1",
                ],
                ["Suggest solar cooking", "Second alternative.", "A1"],
                [
                  "Explain benefits: less smoke, lower cost",
                  "State the advantage of each.",
                  "B1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "energy-conversion-and-efficiency",
          title: "Energy conversion and efficiency",
          summary:
            "Trace energy conversions in machines, calculate efficiency and explain energy conservation.",
          lesson: {
            objectives: [
              "Trace energy conversions in familiar devices",
              "Calculate efficiency as useful output over total input",
              "Explain conservation of energy and ways to save energy",
            ],
            explanation: [
              "Every machine transforms energy from one form to another. A battery converts chemical energy to electrical; a bulb converts electrical to light and heat; a dynamo converts mechanical to electrical; an engine converts chemical energy in fuel to heat, then to mechanical motion.",
              "No machine is perfectly efficient — some input energy is always wasted, usually as heat and sound. Efficiency is the percentage of input energy that becomes useful output: efficiency = useful output / total input x 100%. An electric motor that uses 100 J of electrical energy to produce 75 J of mechanical work has an efficiency of 75%.",
              "The law of conservation of energy states that energy is never created or destroyed, only converted from one form to another. The 'lost' energy in a machine becomes heat, sound or motion of the surroundings — it is still there, just not useful.",
              "Saving energy means reducing waste: switch off unused lights and appliances, use energy-efficient bulbs and machines, maintain equipment so it runs smoothly, and choose renewable sources. Energy conservation lowers costs and reduces pollution.",
            ],
            keyFacts: [
              {
                title: "Energy conversion",
                statement:
                  "Machines transform energy from one form to another.",
              },
              {
                title: "Efficiency",
                statement: "Efficiency = useful output / total input x 100%.",
              },
              {
                title: "Conservation",
                statement:
                  "Energy is never created or destroyed, only transformed.",
              },
              {
                title: "Energy losses",
                statement: "Wasted energy usually becomes heat and sound.",
              },
            ],
            workedExample: {
              problem:
                "A machine uses 200 J of energy and produces 150 J of useful work. What is its efficiency?",
              steps: [
                "Efficiency = useful output / total input x 100%.",
                "Efficiency = 150 / 200 x 100% = 75%.",
              ],
              answer: "75% efficiency",
            },
            commonMistakes: [
              "Thinking efficiency can exceed 100% — it cannot",
              "Forgetting to multiply by 100 when calculating efficiency",
              "Believing wasted energy disappears — it becomes heat and sound",
            ],
            realLifeLink:
              "Kenyan homes save money and reduce pollution by using solar lamps, energy-saving bulbs and biogas instead of kerosene.",
            diagrams: [conversionFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Efficiency",
              statement:
                "The percentage of input energy that becomes useful output.",
            },
            {
              kind: "principle",
              title: "Conservation of energy",
              statement: "Energy is transformed, never created or destroyed.",
            },
            {
              kind: "principle",
              title: "Reduce waste",
              statement:
                "Better design and maintenance reduce energy losses as heat and sound.",
            },
          ],
          questions: [
            q1(
              "pts8a-ec-01",
              "foundation",
              "What is energy conversion?",
              mcq(
                [
                  "Creating energy from nothing",
                  "Changing energy from one form to another",
                  "Destroying energy",
                  "Storing energy forever",
                ],
                1,
              ),
              "Changing energy from one form to another",
              ["Machines transform energy.", "Definition."],
            ),
            q1(
              "pts8a-ec-02",
              "foundation",
              "An electric bulb converts electrical energy mainly into —",
              mcq(
                ["Heat only", "Light and heat", "Sound", "Mechanical motion"],
                1,
              ),
              "Light and heat",
              ["Bulbs produce light and some heat.", "Bulb conversion."],
            ),
            q1(
              "pts8a-ec-03",
              "foundation",
              "A battery converts chemical energy into —",
              mcq(["Light", "Electrical energy", "Sound", "Nuclear energy"], 1),
              "Electrical energy",
              [
                "Batteries release stored chemical energy as electricity.",
                "Battery conversion.",
              ],
            ),
            q1(
              "pts8a-ec-04",
              "foundation",
              "A dynamo converts mechanical energy into —",
              mcq(["Heat", "Electrical energy", "Light", "Chemical energy"], 1),
              "Electrical energy",
              [
                "Dynamos generate electricity from motion.",
                "Dynamo conversion.",
              ],
            ),
            q1(
              "pts8a-ec-05",
              "foundation",
              "Give two examples of energy conversion.",
              text([
                "battery chemical to electrical, motor electrical to mechanical",
                "engine chemical to mechanical, solar light to electrical",
              ]),
              "e.g. battery chemical to electrical; solar light to electrical",
              ["Devices transform energy forms.", "Any two valid conversions."],
            ),
            q1(
              "pts8a-ec-06",
              "foundation",
              "Efficiency is calculated as —",
              mcq(
                [
                  "Input divided by output",
                  "Useful output divided by total input, times 100",
                  "Output times input",
                  "Input minus output",
                ],
                1,
              ),
              "Useful output divided by total input, times 100",
              ["Efficiency = useful/total x 100%.", "Formula."],
            ),
            q1(
              "pts8a-ec-07",
              "foundation",
              "A machine uses 100 J and produces 40 J of useful work. Its efficiency is —",
              num(40, "%"),
              "40%",
              ["40 / 100 x 100% = 40%.", "Compute efficiency."],
            ),
            q1(
              "pts8a-ec-08",
              "foundation",
              "Most of the 'lost' energy in a machine becomes —",
              mcq(
                ["Light", "Heat and sound", "Electricity", "Chemical energy"],
                1,
              ),
              "Heat and sound",
              [
                "Friction and resistance produce heat and sound.",
                "Energy losses.",
              ],
            ),
            q1(
              "pts8a-ec-09",
              "foundation",
              "What does 'conserving energy' mean?",
              mcq(
                [
                  "Creating more energy",
                  "Using less energy by reducing waste",
                  "Destroying unused energy",
                  "Ignoring energy use",
                ],
                1,
              ),
              "Using less energy by reducing waste",
              ["Conservation means saving energy.", "Definition."],
            ),
            q1(
              "pts8a-ec-10",
              "standard",
              "Why can no machine be 100% efficient?",
              text([
                "some energy is always lost as heat, sound or friction",
                "friction and resistance always waste some energy",
              ]),
              "Some energy is always lost as heat, sound or friction",
              ["Perfect efficiency is impossible.", "Explain the limit."],
            ),
            q1(
              "pts8a-ec-11",
              "standard",
              "A motor uses 200 J of electrical energy to produce 150 J of mechanical work. Calculate its efficiency.",
              num(75, "%"),
              "75%",
              ["150 / 200 x 100% = 75%.", "Apply efficiency formula."],
            ),
            bq({
              key: "pts8a-ec-12",
              difficulty: "standard",
              prompt:
                "Trace the energy conversions in a battery-powered torch: from the battery to the bulb to the light you see.",
              answer: text([
                "chemical energy in battery -> electrical energy in circuit -> light and heat from bulb",
                "chemical to electrical to light",
              ]),
              finalAnswer: "Chemical -> electrical -> light (and heat)",
              steps: [
                [
                  "Battery stores chemical energy",
                  "Identify first form.",
                  "B1",
                ],
                [
                  "Circuit carries electrical energy to bulb",
                  "Identify second form.",
                  "M1",
                ],
                [
                  "Bulb emits light and heat",
                  "Identify final useful form.",
                  "A1",
                ],
              ],
            }),
            q1(
              "pts8a-ec-13",
              "standard",
              "State the law of conservation of energy.",
              text([
                "energy cannot be created or destroyed, only converted from one form to another",
                "energy is conserved, only transformed",
              ]),
              "Energy cannot be created or destroyed, only transformed",
              ["Energy is always conserved.", "State the law."],
            ),
            q1(
              "pts8a-ec-14",
              "standard",
              "Give two ways to conserve energy at home.",
              text([
                "switch off unused lights and use energy-efficient bulbs",
                "unplug appliances and maintain machines",
              ]),
              "e.g. switch off unused lights and use efficient bulbs",
              ["Reduce waste.", "Any two valid ways."],
            ),
            bq({
              key: "pts8a-ec-15",
              difficulty: "standard",
              prompt:
                "An engine uses 500 J of fuel energy and produces 200 J of useful mechanical work. (a) Calculate efficiency. (b) State where the remaining energy goes.",
              answer: text([
                "40% efficiency; the rest is lost as heat and sound",
                "efficiency 40%, losses as heat",
              ]),
              finalAnswer:
                "40% efficient — remaining 300 J lost as heat and sound",
              steps: [
                ["Efficiency = 200 / 500 x 100%", "Apply formula.", "M1"],
                ["Efficiency = 40%", "Compute.", "A1"],
                ["300 J lost as heat and sound", "Where the rest goes.", "B1"],
              ],
            }),
            q1(
              "pts8a-ec-16",
              "standard",
              "Which device is most likely to have the highest efficiency?",
              mcq(
                [
                  "An old kerosene lamp",
                  "A modern LED bulb",
                  "A coal stove",
                  "A friction match",
                ],
                1,
              ),
              "A modern LED bulb",
              ["LEDs waste very little energy as heat.", "Compare efficiency."],
            ),
            q1(
              "pts8a-ec-17",
              "standard",
              "A solar panel converts —",
              mcq(
                [
                  "Heat to electricity",
                  "Light to electrical energy",
                  "Sound to light",
                  "Chemical to heat",
                ],
                1,
              ),
              "Light to electrical energy",
              [
                "Solar panels turn sunlight into electricity.",
                "Solar conversion.",
              ],
            ),
            q1(
              "pts8a-ec-18",
              "standard",
              "In a hydroelectric dam, trace the energy conversions from water to electricity.",
              text([
                "water's mechanical/kinetic energy turns turbines -> mechanical to electrical in generator",
                "kinetic energy of water to mechanical then electrical",
              ]),
              "Water's kinetic energy -> turbine mechanical -> generator electrical",
              ["Trace each stage.", "Hydro conversion chain."],
            ),
            bq({
              key: "pts8a-ec-19",
              difficulty: "standard",
              prompt:
                "Two bulbs use the same electrical energy. Bulb A produces 80 J of light; bulb B produces 50 J. (a) Which is more efficient? (b) What happens to the rest of the energy in each?",
              answer: text([
                "bulb A is more efficient; the rest becomes heat in both",
                "A more efficient, losses as heat",
              ]),
              finalAnswer: "Bulb A — more light output, losses become heat",
              steps: [
                [
                  "Compare useful output for same input",
                  "More light means higher efficiency.",
                  "M1",
                ],
                [
                  "Bulb A (80 J) is more efficient",
                  "Identify the better bulb.",
                  "A1",
                ],
                [
                  "Remaining energy becomes heat in both",
                  "State the losses.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-ec-20",
              "advanced",
              "A machine has an efficiency of 60%. If it uses 1000 J of input energy, how much useful work does it produce and how much is wasted?",
              text(["600 J useful, 400 J wasted", "600 J output, 400 J lost"]),
              "600 J useful work, 400 J wasted",
              ["60% of 1000 = 600 J useful.", "Wasted = 1000 - 600 = 400 J."],
            ),
            bq({
              key: "pts8a-ec-21",
              difficulty: "advanced",
              prompt:
                "A generator converts mechanical energy to electrical energy at 90% efficiency. It produces 900 J of electrical energy. (a) Calculate the mechanical input required. (b) Suggest one way to reduce the energy loss.",
              answer: text([
                "1000 J input; reduce friction with lubrication or better bearings",
                "input 1000 J, reduce friction",
              ]),
              finalAnswer:
                "1000 J mechanical input — reduce friction to cut losses",
              steps: [
                [
                  "Input = output / efficiency = 900 / 0.9",
                  "Rearrange efficiency formula.",
                  "M1",
                ],
                ["Input = 1000 J", "Compute the input.", "A1"],
                [
                  "Lubricate or improve bearings to reduce friction",
                  "Suggest a loss-reduction method.",
                  "B1",
                ],
              ],
            }),
            q1(
              "pts8a-ec-22",
              "advanced",
              "Explain why the efficiency of a machine can never exceed 100% using the law of conservation of energy.",
              text([
                "energy cannot be created, so output cannot exceed input; losses must go somewhere",
                "output cannot exceed input because energy is conserved",
              ]),
              "Output cannot exceed input because energy is conserved",
              ["Conservation forbids creating energy.", "Link to the law."],
            ),
            q1(
              "pts8a-ec-23",
              "advanced",
              "A school wants to reduce electricity costs. Suggest three energy conservation measures and explain the benefit of each.",
              text([
                "use LED bulbs (less heat wasted), switch off unused appliances (no standby waste), maintain equipment (less friction loss)",
                "LED bulbs, switch off unused, maintain machines",
              ]),
              "LED bulbs, switching off unused appliances, and maintaining equipment",
              [
                "Each measure reduces waste.",
                "Any three valid measures with benefits.",
              ],
            ),
            q1(
              "pts8a-ec-24",
              "advanced",
              "A car engine is only about 25% efficient. Where does most of the fuel's energy go?",
              text([
                "lost as heat through the exhaust and engine block, plus friction and sound",
                "mostly heat loss and friction",
              ]),
              "Mostly heat through exhaust and engine block, plus friction",
              [
                "Internal combustion wastes most energy as heat.",
                "Engine losses.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
