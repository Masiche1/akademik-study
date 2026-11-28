import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 6 Pre-Technical Studies (Upper Primary).
 * Strand: Simple Machines — levers, pulleys and inclined planes in daily life. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const machineTable = table(
  ["Simple machine", "What it does", "Example in daily life"],
  [
    ["Lever", "A bar that turns on a fixed point (fulcrum)", "Seesaw, bottle opener, crowbar"],
    ["Pulley", "A wheel with a rope that lifts loads", "Flagpole, well, construction crane"],
    ["Inclined plane", "A sloping surface that makes lifting easier", "Ramp, staircase, slide"],
    ["Wheel and axle", "A wheel that turns a rod to move loads", "Wheelbarrow, steering wheel"],
    ["Screw", "An inclined plane wrapped around a rod", "Jar lid, screw, bolt"],
    ["Wedge", "Two sloping surfaces that split or hold", "Knife, axe, doorstop"],
  ],
  "Simple machines and examples",
);

const leverFlow = flow(
  "Parts of a lever",
  [
    ["Load", "The weight or object we want to move."],
    ["Fulcrum", "The fixed point the bar turns on."],
    ["Effort", "The force we apply to move the load."],
    ["Rule", "Longer effort arm makes lifting easier."],
  ],
  { caption: "A lever turns around a fixed point called the fulcrum." },
);

const dailyFlow = flow(
  "How simple machines make work easier",
  [
    ["Identify the machine", "Recognise lever, pulley or inclined plane."],
    ["See what it does", "It changes the direction or amount of force."],
    ["Find the advantage", "Less force or effort is needed than lifting directly."],
  ],
  { caption: "Machines make hard jobs easier by changing forces." },
);

/* ------------------------------------------------------------------ */
/* Strand: Simple Machines                                              */
/* ------------------------------------------------------------------ */

export const simpleMachines6: StrandSeed = {
  slug: "simple-machines",
  title: "Simple Machines",
  subStrands: [
    {
      slug: "kinds-of-simple-machines",
      title: "Kinds of Simple Machines",
      description:
        "Identify levers, pulleys, inclined planes and other simple machines and their parts.",
      concepts: [
        makeConcept({
          slug: "what-are-simple-machines",
          title: "What are simple machines?",
          summary:
            "Define simple machines and identify levers, pulleys, inclined planes and other examples.",
          lesson: {
            objectives: [
              "Define a simple machine",
              "Name the six simple machines",
              "Give an example of each type",
            ],
            explanation: [
              "A machine is something that helps us do work more easily. Simple machines are the most basic machines — they have few or no moving parts and make lifting, pulling or cutting easier.",
              "The six simple machines are the lever, pulley, inclined plane, wheel and axle, screw and wedge. A lever is a bar that turns on a fixed point. A pulley is a wheel with a rope that lifts loads. An inclined plane is a sloping surface.",
              "A wheel and axle is a wheel that turns a rod, like a wheelbarrow or steering wheel. A screw is an inclined plane wrapped around a rod, like a jar lid. A wedge has two sloping surfaces that split or hold things, like a knife or axe.",
              "We meet simple machines everywhere — at home, on farms, in workshops and on construction sites. They make hard jobs possible with less effort.",
            ],
            keyFacts: [
              {
                title: "Simple machine",
                statement: "A basic device that makes work easier.",
              },
              { title: "Lever", statement: "A bar that turns on a fulcrum." },
              { title: "Pulley", statement: "A wheel and rope that lifts loads." },
              {
                title: "Inclined plane",
                statement: "A sloping surface that eases lifting.",
              },
              {
                title: "Screw and wedge",
                statement: "A screw is a wrapped inclined plane; a wedge splits or holds.",
              },
            ],
            workedExample: {
              problem:
                "A flag is raised up a tall pole by pulling a rope. Which simple machine is used?",
              steps: [
                "The rope passes over a wheel at the top of the pole.",
                "A wheel with a rope that lifts a load is a pulley.",
              ],
              answer: "A pulley",
            },
            commonMistakes: [
              "Thinking machines must be big — simple machines are small and basic",
              "Confusing a screw with a wedge — a screw is a wrapped inclined plane",
              "Forgetting that the same object can combine machines",
            ],
            realLifeLink:
              "Kenyan builders, farmers and drivers use simple machines every day — ramps, pulleys on cranes and levers on jacks.",
            diagrams: [machineTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Simple machine",
              statement:
                "A basic device that makes work easier by changing force or direction.",
            },
            {
              kind: "definition",
              title: "Lever",
              statement: "A bar that turns on a fixed point called the fulcrum.",
            },
            {
              kind: "definition",
              title: "Pulley",
              statement: "A wheel with a rope used to lift or move loads.",
            },
          ],
          questions: [
            vq({
              key: "pts6-mach-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which simple machine is a sloping surface?",
              diagram: table(
                ["Simple machine", "Description"],
                [
                  ["Lever", "A bar on a fulcrum"],
                  ["?", "A sloping surface"],
                  ["Pulley", "A wheel with a rope"],
                ],
              ),
              answer: mcq(["Lever", "Inclined plane", "Screw", "Wedge"], 1),
              finalAnswer: "Inclined plane",
              steps: [
                s(
                  "Inclined plane is a slope",
                  "Match description to machine.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts6-mach-2",
              difficulty: "foundation",
              prompt: "What is a simple machine?",
              answer: mcq(
                [
                  "A basic device that makes work easier",
                  "A kind of food",
                  "A very big engine",
                  "A type of tool for measuring",
                ],
                0,
              ),
              finalAnswer: "A basic device that makes work easier",
              steps: [
                s(
                  "Recall the definition",
                  "Simple machines make work easier.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts6-mach-3",
              difficulty: "standard",
              prompt:
                "Name three simple machines and give one example of each.",
              answer: text(
                "lever — seesaw; pulley — flagpole; inclined plane — ramp",
                "any three with examples",
              ),
              finalAnswer: "Any three simple machines with correct examples",
              steps: [
                s("Name the first machine and example", "E.g. lever — seesaw.", "B1"),
                s("Name two more", "Pulley and inclined plane with examples.", "B1"),
              ],
            }),
            vq({
              key: "pts6-mach-4",
              difficulty: "standard",
              prompt:
                "A worker uses a wheelbarrow to move heavy sand. Which simple machine is the wheelbarrow an example of? Explain.",
              answer: text(
                "wheel and axle — the wheel turns the axle to move the load easily",
                "wheel and axle",
              ),
              finalAnswer: "Wheel and axle — the wheel turns the axle to move loads",
              steps: [
                s("Identify the machine", "Wheel and axle.", "M1"),
                s("Explain why", "Wheel turns the axle to move loads easily.", "A1"),
              ],
            }),
            vq({
              key: "pts6-mach-5",
              difficulty: "advanced",
              prompt:
                "A knife is described as both a wedge and a simple machine. Explain what a wedge is and why the knife works as one.",
              answer: text(
                "a wedge has two sloping surfaces that push materials apart; the knife's blade splits or cuts what it enters",
                "wedge splits materials; knife blade pushes them apart",
              ),
              finalAnswer:
                "A wedge splits materials apart; the knife blade works this way when cutting",
              steps: [
                s("Define wedge", "Two sloping surfaces that split or hold.", "M1"),
                s("Link to knife", "Blade pushes materials apart to cut.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "simple-machines-in-daily-life",
          title: "Simple machines in daily life",
          summary:
            "Describe how levers, pulleys and inclined planes make everyday tasks easier.",
          lesson: {
            objectives: [
              "Identify simple machines in daily activities",
              "Explain how levers make lifting easier",
              "Describe how pulleys and inclined planes reduce effort",
            ],
            explanation: [
              "Simple machines are not just for workshops — we use them every day. A seesaw is a lever: it turns on a fulcrum in the middle. A bottle opener is also a lever that lifts the bottle cap with little effort.",
              "A lever has three parts: the load (what we lift), the fulcrum (the fixed point it turns on) and the effort (the force we apply). Pushing down on a long seesaw near the end lifts a heavier person near the middle — a longer effort arm makes work easier.",
              "A pulley lifts loads by pulling a rope over a wheel. Raising a flag on a flagpole or drawing water from a well uses a pulley — it can even change the direction of the force so we pull down to lift up.",
              "An inclined plane is a ramp. Moving a heavy box up a ramp takes less effort than lifting it straight up, because we push along the slope instead. Staircases and slides are inclined planes too.",
            ],
            keyFacts: [
              {
                title: "Lever parts",
                statement: "Load, fulcrum and effort; a longer effort arm helps.",
              },
              {
                title: "Seesaw and bottle opener",
                statement: "Both are levers used at home and play.",
              },
              {
                title: "Pulley",
                statement: "Pull a rope over a wheel to lift loads, e.g. flagpoles.",
              },
              {
                title: "Inclined plane",
                statement: "A ramp reduces effort for lifting, e.g. stairs and slides.",
              },
            ],
            workedExample: {
              problem:
                "Loading a sack of maize onto a lorry is hard. How does a ramp (inclined plane) help?",
              steps: [
                "Lifting the sack straight up needs a large force.",
                "Pushing it up a ramp needs a smaller force over a longer distance.",
              ],
              answer: "The ramp lets us push with less force",
            },
            commonMistakes: [
              "Thinking machines always reduce the amount of work — they reduce effort, not work",
              "Forgetting that a pulley can change the direction of force",
              "Not recognising machines in everyday objects",
            ],
            realLifeLink:
              "Market loaders use ramps, well pullers use pulleys and everyone uses levers like scissors and bottle openers daily.",
            diagrams: [leverFlow, dailyFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Lever",
              statement:
                "A bar turning on a fulcrum, with load and effort on either side.",
            },
            {
              kind: "principle",
              title: "Mechanical advantage",
              statement:
                "Simple machines reduce the effort needed, though not the work done.",
            },
            {
              kind: "property",
              title: "Direction change",
              statement: "Pulleys and levers can change the direction of a force.",
            },
          ],
          questions: [
            vq({
              key: "pts6-life-1",
              difficulty: "foundation",
              prompt:
                "Study the diagram. Which part of the lever is the fixed point it turns on?",
              diagram: flow(
                "Parts of a lever",
                [
                  ["Load", "The weight we lift"],
                  ["?", "The fixed point it turns on"],
                  ["Effort", "The force we apply"],
                ],
              ),
              answer: mcq(["Load", "Fulcrum", "Effort", "Handle"], 1),
              finalAnswer: "Fulcrum",
              steps: [
                s(
                  "Fulcrum is the fixed point",
                  "Recall lever parts.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts6-life-2",
              difficulty: "foundation",
              prompt: "Which simple machine is a seesaw an example of?",
              answer: mcq(["Pulley", "Inclined plane", "Lever", "Wedge"], 2),
              finalAnswer: "Lever",
              steps: [
                s("Seesaw turns on a fulcrum", "It is a lever.", "B1"),
              ],
            }),
            vq({
              key: "pts6-life-3",
              difficulty: "standard",
              prompt:
                "State the three parts of a lever and what each one does.",
              answer: text(
                "load — the weight lifted; fulcrum — the fixed point; effort — the force applied",
                "load, fulcrum, effort with roles",
              ),
              finalAnswer: "Load, fulcrum and effort",
              steps: [
                s("Name the parts", "Load, fulcrum, effort.", "B1"),
                s("State their roles", "Weight, fixed point, applied force.", "B1"),
              ],
            }),
            vq({
              key: "pts6-life-4",
              difficulty: "standard",
              prompt:
                "Why is it easier to move a heavy box up a ramp than to lift it straight up?",
              answer: text(
                "the ramp spreads the lifting over a longer distance, so less force is needed at each push",
                "inclined plane reduces the effort needed",
              ),
              finalAnswer:
                "The ramp reduces the effort needed by spreading the lift over a longer distance",
              steps: [
                s("Identify the machine", "Inclined plane or ramp.", "M1"),
                s("Explain the advantage", "Less force over longer distance.", "A1"),
              ],
            }),
            vq({
              key: "pts6-life-5",
              difficulty: "advanced",
              prompt:
                "A flagpole uses a pulley so that pulling down on the rope raises the flag. Explain two ways this pulley helps.",
              answer: text(
                "it changes the direction of the force — pulling down lifts up; it lets a small force raise a heavy flag",
                "changes direction and reduces effort",
              ),
              finalAnswer:
                "The pulley changes the direction of force and reduces the effort needed",
              steps: [
                s("Direction advantage", "Pull down to lift up.", "M1"),
                s("Effort advantage", "Less force needed for heavy loads.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
