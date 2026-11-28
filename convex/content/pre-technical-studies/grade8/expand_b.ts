import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 8 Pre-Technical Studies expansion strand B.
 * Strand: Mechanisms and Simple Machines (new — does not overlap
 * "Materials for Production" or "Tools and Equipment"). */

/** Variadic wrapper around `text` (which takes a string array). */
const t = (...accepted: string[]) => text(accepted);

const leverTable = table(
  ["Class", "Fulcrum position", "Example"],
  [
    ["First", "Between effort and load", "Scissors, see-saw, crowbar"],
    ["Second", "At one end", "Wheelbarrow, nutcracker"],
    ["Third", "At neither end", "Tweezers, fishing rod, tongs"],
  ],
  "The three classes of levers",
  "The class depends on where the fulcrum sits relative to effort and load.",
);

const machineFlow = flow(
  "Steps for using a simple machine safely",
  [
    ["Identify the machine", "Name the machine and the load it will move."],
    ["Check condition", "Inspect for damage, loose parts and sharp edges."],
    ["Position the machine", "Set fulcrum, pulley or ramp correctly."],
    ["Apply effort", "Push or pull smoothly, keeping body clear of the load."],
  ],
  { caption: "A simple machine makes work easier when used correctly." },
);

const energyRing = ring(
  "Energy transfer in a mechanism",
  [
    ["Muscle effort", "The person pushes, pulls or turns."],
    ["Machine", "Lever, pulley or gear changes the force."],
    ["Load", "The object moves or is held."],
    ["Useful work", "The load is lifted, cut or moved."],
  ],
  { caption: "Energy flows from effort, through the machine, to the load." },
);

const gearFlow = flow(
  "How a gear train transmits motion",
  [
    ["Driver gear", "The first gear receives effort from a handle or motor."],
    ["Meshing teeth", "Teeth interlock and turn the next gear."],
    ["Driven gear", "The last gear turns the output shaft or wheel."],
    ["Output", "The machine does work: lifting, cutting or driving."],
  ],
  { caption: "Gears mesh so turning one wheel turns another." },
);

export const preTechnicalStudies8ExpandB: StrandSeed = {
  slug: "mechanisms-and-simple-machines",
  title: "Mechanisms and Simple Machines",
  subStrands: [
    {
      slug: "levers-and-lever-systems",
      title: "Levers and Lever Systems",
      description:
        "Identify lever classes, describe their parts and explain how levers make work easier.",
      concepts: [
        makeConcept({
          slug: "classes-of-levers",
          title: "Classes of levers",
          summary:
            "Identify first, second and third class levers and give examples of each.",
          lesson: {
            objectives: [
              "Define a lever and its three parts",
              "Identify the three classes of levers",
              "Give examples of each lever class",
            ],
            explanation: [
              "A lever is a rigid bar that turns about a fixed point called the fulcrum to lift or move a load. The three parts of a lever are the fulcrum, the effort (the force you apply) and the load (the object being moved).",
              "Levers are grouped into three classes depending on where the fulcrum sits relative to the effort and the load. In a first class lever the fulcrum is between the effort and the load, as in scissors, a see-saw and a crowbar. In a second class lever the load is between the fulcrum and the effort, as in a wheelbarrow and a nutcracker. In a third class lever the effort is between the fulcrum and the load, as in tweezers, a fishing rod and tongs.",
              "The position of the fulcrum decides the advantage. A lever can give force advantage (a small effort moves a heavy load) or speed and distance advantage (a small movement of the effort moves the load a long way).",
              "Knowing the class helps us design and use machines correctly. Scissors use two first class levers joined together; a wheelbarrow is a second class lever; a pair of tongs is a third class lever. In Kenya, jua kali workers and farmers use levers such as crowbars, hoes and wheelbarrows every day.",
            ],
            keyFacts: [
              {
                title: "Lever parts",
                statement:
                  "Fulcrum, effort and load — the fulcrum is the fixed turning point.",
              },
              {
                title: "First class",
                statement:
                  "Fulcrum between effort and load — scissors, see-saw, crowbar.",
              },
              {
                title: "Second class",
                statement:
                  "Load between fulcrum and effort — wheelbarrow, nutcracker.",
              },
              {
                title: "Third class",
                statement:
                  "Effort between fulcrum and load — tweezers, fishing rod, tongs.",
              },
            ],
            workedExample: {
              problem:
                "A farmer lifts a heavy stone with a crowbar. The fulcrum is a stone placed under the bar. Which class of lever is this?",
              steps: [
                "The fulcrum is between the effort (hand at the long end) and the load (stone at the short end).",
                "Fulcrum between effort and load is the first class.",
              ],
              answer: "First class lever",
            },
            commonMistakes: [
              "Confusing the position of effort and load — always mark which force you apply and which object moves",
              "Thinking all levers give force advantage — some give speed and distance advantage",
              "Calling scissors a second class lever — scissors are two first class levers joined",
            ],
            realLifeLink:
              "Kenyan farmers use levers such as hoes, crowbars and wheelbarrows; scissors and tongs are used in every kitchen and workshop.",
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
              title: "Lever class",
              statement:
                "The class depends on whether the fulcrum is between, at the end of, or outside the effort and load.",
            },
            {
              kind: "property",
              title: "Mechanical advantage",
              statement:
                "A lever can trade effort for distance or vice versa.",
            },
          ],
          questions: [
            q1(
              "pts8b-lever-01",
              "foundation",
              "Which part of a lever is the fixed point it turns about?",
              mcq(
                ["The effort", "The fulcrum", "The load", "The handle"],
                1,
              ),
              "The fulcrum",
              ["The fulcrum is the fixed turning point of a lever."],
            ),
            q1(
              "pts8b-lever-02",
              "foundation",
              "In which class of lever is the fulcrum between the effort and the load?",
              mcq(
                ["First class", "Second class", "Third class", "All classes"],
                0,
              ),
              "First class",
              ["First class levers have the fulcrum between effort and load."],
            ),
            q1(
              "pts8b-lever-03",
              "foundation",
              "A wheelbarrow is an example of which class of lever?",
              mcq(
                ["First class", "Second class", "Third class", "Not a lever"],
                1,
              ),
              "Second class",
              ["In a wheelbarrow the load (wheels) is between the fulcrum and the effort (handles)."],
            ),
            q1(
              "pts8b-lever-04",
              "foundation",
              "Which of these is a first class lever?",
              mcq(
                ["Wheelbarrow", "Scissors", "Tweezers", "Fishing rod"],
                1,
              ),
              "Scissors",
              ["Scissors are two first class levers joined together."],
            ),
            q1(
              "pts8b-lever-17",
              "foundation",
              "Which simple machine is a rigid bar turning about a fulcrum?",
              mcq(
                ["Pulley", "Lever", "Inclined plane", "Screw"],
                1,
              ),
              "Lever",
              ["A lever is a rigid bar turning about a fulcrum."],
            ),
            q1(
              "pts8b-lever-20",
              "foundation",
              "Which of the following is NOT a part of a lever?",
              mcq(
                ["Fulcrum", "Effort", "Load", "Pulley"],
                3,
              ),
              "Pulley",
              ["A pulley is a separate simple machine."],
            ),
            q1(
              "pts8b-lever-23",
              "foundation",
              "Study the table. Which class of lever has the fulcrum at one end?",
              mcq(
                ["First class", "Second class", "Third class", "None"],
                1,
              ),
              "Second class",
              ["Second class levers have the fulcrum at one end."],
              leverTable,
            ),
            q1(
              "pts8b-lever-06",
              "standard",
              "Name the three parts of a lever.",
              t(
                "fulcrum, effort and load",
                "fulcrum effort load",
                "fulcrum, load and effort",
              ),
              "Fulcrum, effort and load",
              ["A lever has a fulcrum, an effort and a load."],
            ),
            q1(
              "pts8b-lever-07",
              "standard",
              "A see-saw has a student sitting on each end and the pivot in the middle. Which class of lever is it?",
              mcq(
                ["First class", "Second class", "Third class", "It is not a lever"],
                0,
              ),
              "First class",
              ["The fulcrum (pivot) is between the effort and the load."],
            ),
            q1(
              "pts8b-lever-08",
              "standard",
              "Give one example of a second class lever.",
              t(
                "wheelbarrow",
                "nutcracker",
                "wheelbarrow or nutcracker",
                "a wheelbarrow",
              ),
              "e.g. wheelbarrow or nutcracker",
              ["Second class: load between fulcrum and effort."],
            ),
            q1(
              "pts8b-lever-09",
              "standard",
              "Tweezers belong to which class of lever?",
              mcq(
                ["First class", "Second class", "Third class", "They are not levers"],
                2,
              ),
              "Third class",
              ["In tweezers the effort is between fulcrum and load."],
            ),
            q1(
              "pts8b-lever-10",
              "standard",
              "A crowbar is used to lift a rock. Where must the fulcrum be placed to give force advantage?",
              mcq(
                [
                  "Close to the load",
                  "Far from the load, near the effort",
                  "Exactly in the middle always",
                  "It makes no difference",
                ],
                0,
              ),
              "Close to the load",
              ["A fulcrum close to the load gives greater force advantage."],
            ),
            q1(
              "pts8b-lever-11",
              "standard",
              "Which statement about levers is correct?",
              mcq(
                [
                  "All levers reduce the effort needed",
                  "Levers can give force advantage or speed and distance advantage",
                  "Levers do not change the work done",
                  "Levers only work with wheels",
                ],
                1,
              ),
              "Levers can give force advantage or speed and distance advantage",
              ["Depending on fulcrum position, levers trade force for distance."],
            ),
            q1(
              "pts8b-lever-22",
              "standard",
              "A farmer uses a long crowbar to move a heavy rock. Why is the crowbar a first class lever?",
              mcq(
                [
                  "The load is between the fulcrum and effort",
                  "The fulcrum is placed between the effort and the load",
                  "The effort is between the fulcrum and load",
                  "It has no fulcrum",
                ],
                1,
              ),
              "The fulcrum is between the effort and the load",
              ["First class: fulcrum between effort and load."],
            ),
            q1(
              "pts8b-lever-42",
              "standard",
              "Which statement about lever classes is correct?",
              mcq(
                [
                  "First class levers always give speed advantage",
                  "The class is determined by the position of the fulcrum relative to effort and load",
                  "Third class levers have the fulcrum at one end",
                  "Second class levers have the effort between fulcrum and load",
                ],
                1,
              ),
              "The class depends on fulcrum position relative to effort and load",
              ["Lever class is defined by fulcrum position."],
            ),
            bq({
              key: "pts8b-lever-15",
              difficulty: "standard",
              prompt:
                "Classify each of the following as first, second or third class lever: (a) nutcracker, (b) tongs, (c) see-saw.",
              answer: text([
                "nutcracker second, tongs third, see-saw first",
                "second, third, first",
                "nutcracker 2, tongs 3, see-saw 1",
              ]),
              finalAnswer: "Nutcracker — second; tongs — third; see-saw — first",
              steps: [
                ["Nutcracker: load between fulcrum and effort.", "Second class lever.", "B1"],
                ["Tongs: effort between fulcrum and load.", "Third class lever.", "B1"],
                ["See-saw: fulcrum between effort and load.", "First class lever.", "B1"],
              ],
            }),
            bq({
              key: "pts8b-lever-16",
              difficulty: "standard",
              prompt:
                "A student says 'a lever always makes work easier'. Explain whether this is fully correct.",
              answer: text([
                "not fully correct — a lever can give force advantage or speed/distance advantage, but it cannot reduce the total work done",
                "it trades force for distance; work stays the same",
              ]),
              finalAnswer:
                "A lever trades force for distance; it cannot reduce the total work done",
              steps: [
                ["Levers change the force needed and the distance moved.", "Identify what a lever does.", "M1"],
                ["Work (force times distance) stays the same; only the trade-off changes.", "State the limitation.", "A1"],
              ],
            }),
            q1(
              "pts8b-lever-18",
              "standard",
              "Why is a pair of scissors considered two levers?",
              t(
                "each blade acts as a first class lever pivoting at the screw joint",
                "the two blades are joined first class levers",
              ),
              "Each blade is a first class lever pivoting at the screw",
              ["Scissors = two first class levers joined at the pivot screw."],
            ),
            q1(
              "pts8b-lever-12",
              "advanced",
              "A see-saw has a heavy adult on one end and a light child on the other. Where should the fulcrum be moved so the child can lift the adult?",
              t(
                "towards the child (the lighter load side)",
                "closer to the child",
                "move the pivot towards the lighter person",
              ),
              "Move the fulcrum towards the child (lighter load)",
              ["Moving the fulcrum closer to the heavy load increases the effort arm."],
            ),
            q1(
              "pts8b-lever-13",
              "advanced",
              "Scissors are described as which combination of levers?",
              mcq(
                ["Two second class levers", "Two first class levers", "Two third class levers", "One pulley and one lever"],
                1,
              ),
              "Two first class levers",
              ["Each blade of scissors is a first class lever; together they form scissors."],
            ),
            q1(
              "pts8b-lever-14",
              "advanced",
              "A fishing rod is a third class lever. What disadvantage does this class usually have?",
              mcq(
                [
                  "It cannot move any load",
                  "It requires a large effort to move a small load a long distance",
                  "It always breaks the load",
                  "It only works underwater",
                ],
                1,
              ),
              "It requires more effort but moves the load faster and farther",
              ["Third class levers trade effort for speed and distance."],
            ),
            q1(
              "pts8b-lever-19",
              "advanced",
              "A bottle opener lifts a bottle cap. The fulcrum is at the edge of the cap, the load is the cap and the effort is applied at the far end of the opener. Which class of lever is it, and why does it give force advantage?",
              t(
                "first class — the fulcrum is between effort and load, and the long effort arm multiplies the force",
                "first class lever with a long effort arm",
              ),
              "First class lever; the long effort arm gives force advantage",
              ["Fulcrum between effort and load = first class; long arm = more advantage."],
            ),
            bq({
              key: "pts8b-lever-21",
              difficulty: "advanced",
              prompt:
                "Compare a second class lever (wheelbarrow) and a third class lever (tweezers). Which gives force advantage and which gives speed advantage? Explain briefly.",
              answer: text([
                "wheelbarrow (second class) gives force advantage; tweezers (third class) give speed and distance advantage but need more effort",
                "second class = force advantage; third class = speed advantage",
              ]),
              finalAnswer:
                "Wheelbarrow gives force advantage; tweezers give speed and distance advantage",
              steps: [
                ["Identify the lever class of each tool.", "Wheelbarrow second class; tweezers third class.", "M1"],
                ["Compare the trade-off each class provides.", "Second class: force advantage; third class: speed/distance.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "lever-applications-and-safety",
          title: "Lever applications and safety",
          summary:
            "Apply levers in real situations and follow safe practices when using lever machines.",
          lesson: {
            objectives: [
              "Apply lever knowledge to real tools",
              "Explain how lever position affects force",
              "State safety rules for lever machines",
            ],
            explanation: [
              "Levers appear in many everyday tools. A hammer pulling a nail is a first class lever when the fulcrum is the curved head; a wheelbarrow carries loads as a second class lever; a fishing rod and tweezers work as third class levers.",
              "The longer the effort arm compared with the load arm, the greater the force advantage. Moving the fulcrum closer to the load increases the effort arm, so a smaller effort can move a heavier load — but the effort must move through a greater distance.",
              "Safety with levers means choosing the right lever for the job, checking that the fulcrum is stable, keeping hands clear of pinch points, and using smooth steady pressure. A loose or unstable fulcrum can slip and cause injury.",
              "In Kenyan contexts, levers are used in jua kali workshops (crowbars, hammers, pliers), on farms (hoes, wheelbarrows, digging sticks) and at home (tongs, scissors, bottle openers). Understanding levers helps repair and build more efficiently.",
            ],
            keyFacts: [
              {
                title: "Force advantage",
                statement:
                  "A longer effort arm than load arm gives force advantage.",
              },
              {
                title: "Fulcrum position",
                statement:
                  "Moving the fulcrum closer to the load increases advantage.",
              },
              {
                title: "Safety",
                statement:
                  "Stable fulcrum, hands clear of pinch points, steady pressure.",
              },
              {
                title: "Everyday levers",
                statement:
                  "Hammers, wheelbarrows, scissors, tongs, bottle openers.",
              },
            ],
            workedExample: {
              problem:
                "A student finds it hard to lift a heavy log with a short crowbar. Suggest two improvements.",
              steps: [
                "Use a longer crowbar to lengthen the effort arm.",
                "Place the fulcrum closer to the log to increase force advantage.",
              ],
              answer:
                "Use a longer crowbar and place the fulcrum nearer the load",
            },
            commonMistakes: [
              "Using a short effort arm when a heavy load is needed — no force advantage",
              "Placing the fulcrum on soft or unstable ground",
              "Putting fingers near the load where they can be pinched",
            ],
            realLifeLink:
              "Jua kali mechanics use crowbars and levers to lift vehicles and move heavy parts every day.",
            diagrams: [machineFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Leverage",
              statement:
                "The longer the effort arm relative to the load arm, the greater the force advantage.",
            },
            {
              kind: "principle",
              title: "Stability",
              statement:
                "The fulcrum must be stable and the load balanced to work safely.",
            },
            {
              kind: "property",
              title: "Trade-off",
              statement:
                "More force advantage means the effort moves through a greater distance.",
            },
          ],
          questions: [
            q1(
              "pts8b-lever-24",
              "foundation",
              "A hammer pulling out a nail acts as a lever. What is the fulcrum?",
              mcq(
                [
                  "The nail",
                  "The curved head of the hammer",
                  "The hand",
                  "The wood",
                ],
                1,
              ),
              "The curved head of the hammer",
              ["The hammer head rests on the wood and acts as the fulcrum."],
            ),
            q1(
              "pts8b-lever-25",
              "foundation",
              "To lift a heavy load with less effort using a lever, you should:",
              mcq(
                [
                  "Move the fulcrum closer to the load",
                  "Make the effort arm shorter",
                  "Add more load",
                  "Remove the fulcrum",
                ],
                0,
              ),
              "Move the fulcrum closer to the load (lengthen the effort arm)",
              ["Fulcrum near the load gives a longer effort arm and more advantage."],
            ),
            q1(
              "pts8b-lever-28",
              "foundation",
              "Which tool is NOT a lever?",
              mcq(
                ["Crowbar", "Scissors", "Wheelbarrow", "Measuring tape"],
                3,
              ),
              "Measuring tape",
              ["A measuring tape is not a lever; the others are."],
            ),
            q1(
              "pts8b-lever-33",
              "foundation",
              "Which everyday object is a second class lever?",
              mcq(
                ["Scissors", "Wheelbarrow", "Tweezers", "Fishing rod"],
                1,
              ),
              "Wheelbarrow",
              ["Wheelbarrow: load between fulcrum and effort."],
            ),
            q1(
              "pts8b-lever-37",
              "foundation",
              "Which of these is a third class lever?",
              mcq(
                ["Nutcracker", "See-saw", "Tweezers", "Wheelbarrow"],
                2,
              ),
              "Tweezers",
              ["Tweezers: effort between fulcrum and load."],
            ),
            q1(
              "pts8b-lever-40",
              "foundation",
              "Study the diagram description: effort at one end, load at the other, fulcrum in the middle. This is:",
              mcq(
                ["First class lever", "Second class lever", "Third class lever", "A pulley"],
                0,
              ),
              "First class lever",
              ["Fulcrum between effort and load = first class."],
            ),
            q1(
              "pts8b-lever-43",
              "foundation",
              "A knife sharpener uses a steel rod to push a blade along a stone. This is best described as:",
              mcq(
                ["A pulley system", "A lever", "A screw", "A wedge"],
                1,
              ),
              "A lever",
              ["A rigid bar turning about a fulcrum is a lever."],
            ),
            q1(
              "pts8b-lever-26",
              "standard",
              "State two safety rules when using a crowbar to lift something heavy.",
              t(
                "place the fulcrum on stable ground and keep hands clear of pinch points",
                "stable fulcrum, clear hands, steady pressure",
              ),
              "Stable fulcrum and hands clear of pinch points",
              ["Name any two correct safety rules."],
            ),
            q1(
              "pts8b-lever-27",
              "standard",
              "Why does a longer crowbar make lifting easier than a short one?",
              t(
                "the longer bar gives a longer effort arm, increasing force advantage",
                "longer effort arm = more force advantage",
              ),
              "Longer effort arm increases force advantage",
              ["Effort arm length relative to load arm decides advantage."],
            ),
            q1(
              "pts8b-lever-29",
              "standard",
              "Explain the trade-off when you gain force advantage with a lever.",
              t(
                "you must push or pull through a greater distance to move the load a shorter distance",
                "more distance of effort for less distance of load",
              ),
              "Effort moves through a greater distance",
              ["Force advantage trades distance."],
            ),
            q1(
              "pts8b-lever-34",
              "standard",
              "A bottle opener gives force advantage because:",
              mcq(
                [
                  "It has a very short handle",
                  "The effort arm is much longer than the load arm",
                  "It uses two fulcrums",
                  "It is made of plastic",
                ],
                1,
              ),
              "The effort arm is much longer than the load arm",
              ["Long effort arm = force advantage."],
            ),
            q1(
              "pts8b-lever-35",
              "standard",
              "What is the main safety risk when using a lever with a loose fulcrum?",
              t(
                "the fulcrum can slip, causing loss of control and injury",
                "slipping fulcrum causes accidents",
              ),
              "The fulcrum can slip and cause loss of control",
              ["An unstable fulcrum is a major hazard."],
            ),
            q1(
              "pts8b-lever-38",
              "standard",
              "A pair of pliers is used to grip a wire. Which lever class do pliers most closely resemble?",
              mcq(
                ["First class", "Second class", "Third class", "Not a lever"],
                0,
              ),
              "First class",
              ["Pliers pivot at a fulcrum between effort and load."],
            ),
            q1(
              "pts8b-lever-44",
              "standard",
              "Explain why it is safer to keep fingers away from the load when using a crowbar.",
              t(
                "the load can slip or the bar can pinch fingers, causing injury",
                "risk of pinching or crushing fingers",
              ),
              "Fingers can be pinched or crushed",
              ["Pinch points near the load are dangerous."],
            ),
            bq({
              key: "pts8b-lever-32",
              difficulty: "standard",
              prompt:
                "List the correct order of steps for safely using a crowbar to lift a heavy object.",
              answer: text([
                "check the bar and fulcrum, position fulcrum close to the load, apply steady pressure away from the body",
                "inspect, position fulcrum near load, push steadily",
              ]),
              finalAnswer:
                "Inspect, position fulcrum near the load, apply steady pressure",
              steps: [
                ["Check the crowbar and choose a stable fulcrum point.", "Preparation and safety.", "M1"],
                ["Place fulcrum close to the load and push smoothly.", "Apply the lever correctly.", "A1"],
              ],
            }),
            q1(
              "pts8b-lever-30",
              "advanced",
              "A student tries to lift a heavy stone with a stick but cannot. The fulcrum is far from the stone and the stick is short. Explain two changes that would help and why.",
              t(
                "use a longer stick to lengthen the effort arm; move the fulcrum closer to the stone to increase force advantage",
                "longer effort arm and fulcrum nearer the load",
              ),
              "Lengthen the effort arm and move the fulcrum nearer the load",
              ["Both changes increase the ratio of effort arm to load arm."],
            ),
            q1(
              "pts8b-lever-31",
              "advanced",
              "A see-saw balances a heavy adult against a light child only when the fulcrum is moved towards the child. Explain why.",
              t(
                "moving the fulcrum towards the lighter load lengthens the child's effort arm relative to the load arm",
                "the child's arm becomes longer so less force is needed",
              ),
              "The child's effort arm becomes longer relative to the load arm",
              ["Leverage depends on the relative lengths of the arms."],
            ),
            q1(
              "pts8b-lever-36",
              "advanced",
              "A class 8 student designs a lever to lift a heavy sack. She places the fulcrum near the middle. What is the best single change to increase force advantage?",
              mcq(
                [
                  "Move the fulcrum closer to the sack",
                  "Shorten the handle",
                  "Add more sacks",
                  "Use a weaker material",
                ],
                0,
              ),
              "Move the fulcrum closer to the sack",
              ["Fulcrum near the load lengthens the effort arm."],
            ),
            q1(
              "pts8b-lever-39",
              "advanced",
              "Two students lift the same rock. One uses a short stick with the fulcrum far from the rock; the other uses a long stick with the fulcrum near the rock. Who lifts it more easily and why?",
              t(
                "the student with the long stick and fulcrum near the rock — greater force advantage",
                "the second student; longer effort arm gives more advantage",
              ),
              "The student with the longer effort arm and fulcrum nearer the load",
              ["Both changes increase the effort-to-load arm ratio."],
            ),
            bq({
              key: "pts8b-lever-41",
              difficulty: "advanced",
              prompt:
                "A wheelbarrow carries a heavy load with less effort than lifting it directly. Explain how the lever arrangement produces this advantage, naming the class.",
              answer: text([
                "it is a second class lever; the load is between the fulcrum (wheel) and the effort (handles), giving force advantage",
                "second class lever with load between fulcrum and effort",
              ]),
              finalAnswer:
                "Second class lever — the load sits between fulcrum and effort, giving force advantage",
              steps: [
                ["Identify the fulcrum (wheel), effort (handles) and load (cargo).", "Analyse the lever arrangement.", "M1"],
                ["Load between fulcrum and effort = second class, giving force advantage.", "Classify and explain.", "A1"],
              ],
            }),
            q1(
              "pts8b-lever-45",
              "advanced",
              "A student wants to lift a heavy drum using a plank and a stone as fulcrum. Suggest the best fulcrum position and explain the trade-off involved.",
              t(
                "place the fulcrum close to the drum; this gives force advantage but the effort end must move through a greater distance",
                "fulcrum near the load for force advantage, but more effort distance",
              ),
              "Fulcrum near the load for force advantage, with greater effort distance",
              ["Force advantage always trades distance."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "pulleys-wheels-and-inclined-planes",
      title: "Pulleys, Wheels and Inclined Planes",
      description:
        "Describe pulleys, wheel and axle, inclined planes, screws and wedges and their uses.",
      concepts: [
        makeConcept({
          slug: "pulleys-and-wheel-and-axle",
          title: "Pulleys and wheel and axle",
          summary:
            "Identify fixed and movable pulleys and explain how wheel and axle machines work.",
          lesson: {
            objectives: [
              "Define a pulley and identify fixed and movable pulleys",
              "Describe the wheel and axle as a simple machine",
              "Give examples of pulley and wheel systems",
            ],
            explanation: [
              "A pulley is a wheel with a groove around its edge that a rope passes over. A fixed pulley stays in one place and only changes the direction of the force — it does not multiply force. A movable pulley moves with the load and can give a mechanical advantage of about 2, halving the effort needed to lift.",
              "A block and tackle combines several fixed and movable pulleys so a small effort can lift a heavy load. The more supporting rope sections, the greater the advantage — though the effort must pull through more rope.",
              "A wheel and axle is a large wheel fixed to a smaller axle so they turn together. Turning the wheel moves the axle with force advantage — the effort is applied at the large radius while the load moves at the small radius. Examples include a steering wheel, a tap handle, a windlass and a door knob.",
              "In Kenya, pulleys lift water from wells, hoist building materials and are used in workshops; wheel and axle systems appear in bicycles, cars, water pumps and wheelbarrows. Understanding these machines helps students design and use them safely.",
            ],
            keyFacts: [
              {
                title: "Fixed pulley",
                statement:
                  "Stays in place; changes direction of force only.",
              },
              {
                title: "Movable pulley",
                statement:
                  "Moves with the load; gives advantage of about 2.",
              },
              {
                title: "Wheel and axle",
                statement:
                  "Large wheel turns small axle; force advantage at the axle.",
              },
              {
                title: "Examples",
                statement:
                  "Well pulleys, steering wheels, tap handles, windlasses.",
              },
            ],
            workedExample: {
              problem:
                "A worker lifts a bucket of water from a well using a rope over a pulley fixed at the top. Is this a fixed or movable pulley, and does it give force advantage?",
              steps: [
                "The pulley stays in one place at the top.",
                "A fixed pulley only changes direction; it does not multiply force.",
              ],
              answer:
                "Fixed pulley — changes direction but no force advantage",
            },
            commonMistakes: [
              "Thinking every pulley gives force advantage — a fixed pulley only changes direction",
              "Confusing wheel and axle with a lever — they are different machines",
              "Forgetting that a movable pulley must be attached to the load to give advantage",
            ],
            realLifeLink:
              "Kenyan water points use pulleys to draw water; bicycles and vehicles use wheel and axle systems.",
            diagrams: [energyRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Pulley",
              statement:
                "A grooved wheel that a rope passes over to lift loads.",
            },
            {
              kind: "principle",
              title: "Fixed vs movable",
              statement:
                "Fixed pulleys change direction; movable pulleys multiply force.",
            },
            {
              kind: "property",
              title: "Wheel and axle",
              statement:
                "Effort at large radius moves load at small radius with advantage.",
            },
          ],
          questions: [
            q1(
              "pts8b-pull-01",
              "foundation",
              "What is a pulley?",
              mcq(
                [
                  "A lever with a fulcrum",
                  "A wheel with a groove that a rope passes over",
                  "A ramp for loading",
                  "A gear that turns",
                ],
                1,
              ),
              "A wheel with a groove that a rope passes over",
              ["A pulley is a grooved wheel for a rope."],
            ),
            q1(
              "pts8b-pull-02",
              "foundation",
              "A pulley that stays in one place is called:",
              mcq(
                ["Movable pulley", "Fixed pulley", "Block and tackle", "Wheel and axle"],
                1,
              ),
              "Fixed pulley",
              ["Fixed pulleys do not move with the load."],
            ),
            q1(
              "pts8b-pull-03",
              "foundation",
              "What does a fixed pulley do to the effort force?",
              mcq(
                [
                  "It doubles the force",
                  "It halves the force",
                  "It only changes the direction of the force",
                  "It removes the force",
                ],
                2,
              ),
              "It only changes the direction of the force",
              ["Fixed pulleys change direction, not magnitude."],
            ),
            q1(
              "pts8b-pull-04",
              "foundation",
              "A movable pulley gives a mechanical advantage of about:",
              mcq(["1", "2", "3", "4"], 1),
              "2",
              ["A movable pulley roughly halves the effort."],
            ),
            q1(
              "pts8b-pull-12",
              "foundation",
              "A bicycle wheel and axle gives force advantage because:",
              mcq(
                [
                  "The axle is larger than the wheel",
                  "The wheel is larger than the axle",
                  "It has no fulcrum",
                  "It uses two pulleys",
                ],
                1,
              ),
              "The wheel is larger than the axle",
              ["Large wheel, small axle gives force advantage."],
            ),
            q1(
              "pts8b-pull-16",
              "foundation",
              "Which of these is NOT a pulley system?",
              mcq(
                ["Well rope and pulley", "Block and tackle", "Flag pole pulley", "Door hinge"],
                3,
              ),
              "Door hinge",
              ["A door hinge is not a pulley."],
            ),
            q1(
              "pts8b-pull-19",
              "foundation",
              "A movable pulley attached to the load gives a mechanical advantage of about:",
              mcq(["1", "2", "3", "4"], 1),
              "2",
              ["The load is shared by two rope sections."],
            ),
            q1(
              "pts8b-pull-27",
              "foundation",
              "A wheel and axle consists of:",
              mcq(
                ["Two pulleys", "A large wheel fixed to a small axle", "A ramp and a block", "A rope and a hook"],
                1,
              ),
              "A large wheel fixed to a small axle",
              ["Wheel and axle = large wheel + small axle."],
            ),
            q1(
              "pts8b-pull-31",
              "foundation",
              "A rope passing over a grooved wheel is called:",
              mcq(
                ["A lever", "A pulley", "A wedge", "A screw"],
                1,
              ),
              "A pulley",
              ["Grooved wheel + rope = pulley."],
            ),
            q1(
              "pts8b-pull-05",
              "standard",
              "Name two examples of wheel and axle machines.",
              t(
                "steering wheel and tap handle",
                "door knob and windlass",
                "bicycle wheel and steering wheel",
              ),
              "e.g. steering wheel, tap handle, door knob",
              ["Any two correct wheel and axle examples."],
            ),
            q1(
              "pts8b-pull-06",
              "standard",
              "Why is a block and tackle useful for lifting heavy loads?",
              t(
                "it combines several pulleys so a small effort can lift a heavy load",
                "multiple pulleys multiply the force",
              ),
              "Multiple pulleys multiply the force",
              ["Block and tackle uses several pulleys for advantage."],
            ),
            q1(
              "pts8b-pull-07",
              "standard",
              "In a wheel and axle, where is the effort applied?",
              mcq(
                [
                  "At the small axle",
                  "At the large wheel",
                  "At the centre only",
                  "It does not matter",
                ],
                1,
              ),
              "At the large wheel",
              ["Effort goes on the large wheel; load is on the small axle."],
            ),
            q1(
              "pts8b-pull-08",
              "standard",
              "A well bucket is raised by a rope over a pulley fixed at the top. What is the main benefit of the pulley?",
              mcq(
                [
                  "It doubles the weight",
                  "It lets you pull downwards instead of lifting upwards",
                  "It removes friction completely",
                  "It makes the rope longer",
                ],
                1,
              ),
              "It lets you pull downwards instead of lifting upwards",
              ["Fixed pulley changes direction of force."],
            ),
            q1(
              "pts8b-pull-13",
              "standard",
              "Which machine uses a wheel and axle?",
              mcq(
                ["A hammer", "A steering wheel", "A saw", "A chisel"],
                1,
              ),
              "A steering wheel",
              ["Steering wheel turns the steering column (axle)."],
            ),
            q1(
              "pts8b-pull-14",
              "standard",
              "When you turn a tap handle, which simple machine are you using?",
              mcq(
                ["Pulley", "Wheel and axle", "Inclined plane", "Wedge"],
                1,
              ),
              "Wheel and axle",
              ["The handle is a wheel turning a small axle (the spindle)."],
            ),
            q1(
              "pts8b-pull-17",
              "standard",
              "What is the advantage of using a pulley to draw water from a well?",
              t(
                "you can pull downwards rather than lifting the heavy bucket upwards",
                "changes direction of force",
              ),
              "It changes the direction of the force",
              ["Pulling down is easier than lifting up."],
            ),
            q1(
              "pts8b-pull-21",
              "standard",
              "Which safety rule applies when using a pulley system?",
              mcq(
                [
                  "Stand under the load",
                  "Keep clear of the load path and check ropes for wear",
                  "Pull as fast as possible",
                  "Use wet ropes",
                ],
                1,
              ),
              "Keep clear of the load path and check ropes for wear",
              ["Safety: inspect ropes, stay clear of falling loads."],
            ),
            bq({
              key: "pts8b-pull-11",
              difficulty: "standard",
              prompt:
                "Distinguish between a fixed pulley and a movable pulley. Give one example of each.",
              answer: text([
                "fixed pulley stays in place and changes direction (e.g. flag pole); movable pulley moves with the load and gives advantage (e.g. block and tackle)",
                "fixed changes direction; movable multiplies force",
              ]),
              finalAnswer:
                "Fixed pulley changes direction; movable pulley multiplies force",
              steps: [
                ["Fixed pulley: stays in place, changes direction only.", "Recall fixed pulley behaviour.", "B1"],
                ["Movable pulley: moves with load, gives force advantage.", "Recall movable pulley behaviour.", "B1"],
              ],
            }),
            q1(
              "pts8b-pull-09",
              "advanced",
              "A construction worker uses a block and tackle with four supporting rope sections to lift a load. What is the approximate mechanical advantage?",
              mcq(
                ["1", "2", "4", "8"],
                2,
              ),
              "4",
              ["Each supporting rope section shares the load; four sections give advantage about 4."],
            ),
            q1(
              "pts8b-pull-10",
              "advanced",
              "Explain why a movable pulley is attached to the load rather than fixed to the ceiling.",
              t(
                "the load shares the rope tension between two sections, halving the effort needed",
                "two rope sections share the load",
              ),
              "Two rope sections share the load, giving advantage",
              ["Movable pulley splits the load between two rope sections."],
            ),
            q1(
              "pts8b-pull-15",
              "advanced",
              "A flag on a pole is raised using a fixed pulley. What is the mechanical advantage, and why is the pulley still useful?",
              mcq(
                [
                  "Advantage 2 — halves the effort",
                  "Advantage 1 — but it changes direction so you pull down instead of up",
                  "Advantage 4 — quarters the effort",
                  "No advantage and no use",
                ],
                1,
              ),
              "Advantage 1 — it changes direction of force",
              ["Fixed pulley gives no force advantage but changes direction."],
            ),
            q1(
              "pts8b-pull-18",
              "advanced",
              "A windlass (a drum with a crank) is used to lift heavy loads. Explain why it works as a wheel and axle.",
              t(
                "the crank handle is the large wheel and the drum is the small axle, giving force advantage",
                "large crank turns small drum = wheel and axle",
              ),
              "The large crank acts as the wheel turning the small drum axle",
              ["Effort on large wheel, load on small axle."],
            ),
            bq({
              key: "pts8b-pull-26",
              difficulty: "advanced",
              prompt:
                "Compare a single movable pulley with a block and tackle system for lifting a heavy engine. Which gives greater advantage and why?",
              answer: text([
                "block and tackle — it uses several pulleys so the load is shared by more rope sections, giving greater mechanical advantage",
                "block and tackle has more pulleys = more advantage",
              ]),
              finalAnswer:
                "Block and tackle — more pulleys share the load across more rope sections",
              steps: [
                ["Recall single movable pulley advantage.", "About 2.", "M1"],
                ["Recall block and tackle advantage.", "More pulleys = greater advantage.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "inclined-planes-screws-and-wedges",
          title: "Inclined planes, screws and wedges",
          summary:
            "Identify inclined planes, screws and wedges and explain how they make work easier.",
          lesson: {
            objectives: [
              "Define inclined plane, screw and wedge",
              "Give examples of each simple machine",
              "Explain the mechanical advantage of each",
            ],
            explanation: [
              "An inclined plane is a sloping surface that allows you to raise a load with less effort by spreading the work over a longer distance. A ramp, a hillside road, a slide and a staircase are inclined planes. The gentler the slope, the less effort needed but the longer the distance.",
              "A screw is an inclined plane wrapped around a cylinder. It converts rotary motion into linear motion and holds things together. Screws are used in wood joints, jacks, drills and vices. A longer screw thread gives greater mechanical advantage.",
              "A wedge is a moving inclined plane — two sloping surfaces that meet at a sharp edge. It splits, cuts or holds things apart. Examples include an axe, a knife, a chisel and a doorstop. The sharper the wedge, the less effort needed to split but the weaker it becomes.",
              "All three machines trade force for distance: you apply less force over a longer distance to do the same work. This is why loading a truck with a ramp is easier than lifting sacks directly, and why a sharp knife cuts better than a blunt one.",
            ],
            keyFacts: [
              {
                title: "Inclined plane",
                statement:
                  "Sloping surface; less effort over longer distance.",
              },
              {
                title: "Screw",
                statement:
                  "Inclined plane wrapped around a cylinder; converts rotation to linear motion.",
              },
              {
                title: "Wedge",
                statement:
                  "Moving inclined plane; splits, cuts or holds.",
              },
              {
                title: "Examples",
                statement: "Ramps, screws, jacks, axes, knives, chisels.",
              },
            ],
            workedExample: {
              problem:
                "Why is it easier to push a heavy box up a ramp than to lift it straight up?",
              steps: [
                "The ramp is an inclined plane.",
                "It spreads the lifting over a longer distance, reducing the force needed.",
              ],
              answer:
                "The ramp is an inclined plane that reduces force by increasing distance",
            },
            commonMistakes: [
              "Thinking an inclined plane reduces work — it only reduces force",
              "Confusing a screw with a bolt — a screw has a thread (inclined plane)",
              "Thinking a sharper wedge is always better — it splits easier but is weaker",
            ],
            realLifeLink:
              "Kenyan drivers use ramps to load lorries; carpenters use screws and chisels; cooks use knives — all inclined planes, screws and wedges.",
            diagrams: [machineFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Inclined plane",
              statement:
                "A sloping surface that reduces effort by increasing distance.",
            },
            {
              kind: "definition",
              title: "Screw",
              statement:
                "An inclined plane wrapped around a cylinder.",
            },
            {
              kind: "definition",
              title: "Wedge",
              statement:
                "A moving inclined plane used to split or hold.",
            },
          ],
          questions: [
            q1(
              "pts8b-incl-01",
              "foundation",
              "What is an inclined plane?",
              mcq(
                [
                  "A wheel with a groove",
                  "A sloping surface that reduces effort",
                  "A lever with a fulcrum",
                  "A rope and pulley",
                ],
                1,
              ),
              "A sloping surface that reduces effort",
              ["Inclined plane = sloping surface."],
            ),
            q1(
              "pts8b-incl-02",
              "foundation",
              "Which of these is an inclined plane?",
              mcq(
                ["A hammer", "A ramp", "A pulley", "A gear"],
                1,
              ),
              "A ramp",
              ["A ramp is an inclined plane."],
            ),
            q1(
              "pts8b-incl-03",
              "foundation",
              "A screw is best described as:",
              mcq(
                [
                  "A wheel and axle",
                  "An inclined plane wrapped around a cylinder",
                  "A fixed pulley",
                  "A wedge",
                ],
                1,
              ),
              "An inclined plane wrapped around a cylinder",
              ["Screw = inclined plane wrapped around a cylinder."],
            ),
            q1(
              "pts8b-incl-04",
              "foundation",
              "Which of these is a wedge?",
              mcq(
                ["A ramp", "An axe", "A pulley", "A screw"],
                1,
              ),
              "An axe",
              ["An axe is a wedge (moving inclined plane)."],
            ),
            q1(
              "pts8b-incl-12",
              "foundation",
              "A winding mountain road is an example of:",
              mcq(
                ["A pulley", "An inclined plane", "A wedge", "A screw"],
                1,
              ),
              "An inclined plane",
              ["The road is a sloping surface."],
            ),
            q1(
              "pts8b-incl-16",
              "foundation",
              "Which of these is NOT an inclined plane?",
              mcq(
                ["A slide", "A staircase", "A ramp", "A pulley"],
                3,
              ),
              "A pulley",
              ["Pulley is a different simple machine."],
            ),
            q1(
              "pts8b-incl-20",
              "foundation",
              "A screw converts:",
              mcq(
                [
                  "Linear motion into rotation",
                  "Rotation into linear motion",
                  "Heat into motion",
                  "Sound into light",
                ],
                1,
              ),
              "Rotation into linear motion",
              ["Turning a screw moves it forward linearly."],
            ),
            q1(
              "pts8b-incl-33",
              "foundation",
              "Which of these uses an inclined plane?",
              mcq(
                ["A pair of scissors", "A staircase", "A pulley", "A gear"],
                1,
              ),
              "A staircase",
              ["Stairs = inclined plane."],
            ),
            q1(
              "pts8b-incl-37",
              "foundation",
              "A ramp is used to load a truck. What simple machine is it?",
              mcq(
                ["Pulley", "Inclined plane", "Screw", "Wedge"],
                1,
              ),
              "Inclined plane",
              ["Ramp = inclined plane."],
            ),
            q1(
              "pts8b-incl-05",
              "standard",
              "Why is it easier to push a heavy box up a ramp than to lift it?",
              t(
                "the ramp spreads the work over a longer distance, reducing the force needed",
                "less force over longer distance",
              ),
              "Less force needed over a longer distance",
              ["Inclined plane trades distance for force."],
            ),
            q1(
              "pts8b-incl-06",
              "standard",
              "What is the mechanical advantage of a gentle slope compared to a steep slope?",
              mcq(
                [
                  "Gentle slope gives more advantage",
                  "Steep slope gives more advantage",
                  "Both are the same",
                  "Neither gives advantage",
                ],
                0,
              ),
              "Gentle slope gives more advantage",
              ["Gentler slope = longer distance = less force."],
            ),
            q1(
              "pts8b-incl-07",
              "standard",
              "Name two examples of screws used in construction.",
              t(
                "wood screws and coach screws",
                "screws in joints and jacks",
              ),
              "e.g. wood screws, coach screws",
              ["Any two screw examples."],
            ),
            q1(
              "pts8b-incl-08",
              "standard",
              "Why does a sharp knife cut better than a blunt one?",
              t(
                "a sharper wedge has less resistance and splits the material more easily",
                "sharp wedge = less force needed",
              ),
              "A sharper wedge needs less force to cut",
              ["Sharper wedge = better cutting."],
            ),
            q1(
              "pts8b-incl-13",
              "standard",
              "What happens to the effort needed if you make an inclined plane steeper?",
              mcq(
                [
                  "It decreases",
                  "It increases",
                  "It stays the same",
                  "It becomes zero",
                ],
                1,
              ),
              "It increases",
              ["Steeper slope = more force needed."],
            ),
            q1(
              "pts8b-incl-14",
              "standard",
              "A chisel is a wedge. What does it do?",
              t(
                "it splits or cuts material by driving a sharp edge through it",
                "splits material",
              ),
              "It splits or cuts material",
              ["Wedge = moving inclined plane."],
            ),
            q1(
              "pts8b-incl-17",
              "standard",
              "Why is a blunt knife dangerous even though it does not cut well?",
              t(
                "it requires more force, making it slip and causing injury",
                "more force needed = more slip risk",
              ),
              "It requires more force and is more likely to slip",
              ["Blunt tools need more force = dangerous."],
            ),
            q1(
              "pts8b-incl-23",
              "standard",
              "What is the main advantage of using a ramp instead of lifting directly?",
              mcq(
                [
                  "It makes the load lighter",
                  "It reduces the force needed",
                  "It removes friction",
                  "It speeds up the work",
                ],
                1,
              ),
              "It reduces the force needed",
              ["Inclined plane reduces force."],
            ),
            bq({
              key: "pts8b-incl-11",
              difficulty: "standard",
              prompt:
                "Classify each item as inclined plane, screw or wedge: (a) staircase, (b) wood screw, (c) knife.",
              answer: text([
                "staircase inclined plane, wood screw screw, knife wedge",
                "plane, screw, wedge",
                "a inclined plane, b screw, c wedge",
              ]),
              finalAnswer:
                "Staircase — inclined plane; wood screw — screw; knife — wedge",
              steps: [
                ["Staircase: sloping surface.", "Inclined plane.", "B1"],
                ["Wood screw: thread around cylinder.", "Screw.", "B1"],
                ["Knife: moving inclined plane.", "Wedge.", "B1"],
              ],
            }),
            bq({
              key: "pts8b-incl-19",
              difficulty: "standard",
              prompt:
                "A student wants to move a heavy drum into a truck. She can lift it directly or use a ramp. Explain which is easier and why.",
              answer: text([
                "the ramp is easier — it is an inclined plane that reduces the force needed by spreading work over a longer distance",
                "ramp easier; inclined plane reduces force",
              ]),
              finalAnswer:
                "The ramp is easier — inclined plane reduces force by increasing distance",
              steps: [
                ["Identify the ramp as an inclined plane.", "Ramp = inclined plane.", "M1"],
                ["Explain the force-distance trade-off.", "Less force over longer distance.", "A1"],
              ],
            }),
            q1(
              "pts8b-incl-09",
              "advanced",
              "A screw jack lifts a heavy vehicle. Explain how the screw thread acts as an inclined plane.",
              t(
                "the thread is an inclined plane wrapped around the cylinder; rotating it moves the load along the thread with force advantage",
                "thread = inclined plane wrapped around cylinder",
              ),
              "The thread is an inclined plane wrapped around a cylinder",
              ["Screw thread = inclined plane."],
            ),
            q1(
              "pts8b-incl-10",
              "advanced",
              "A doorstop is a wedge. Why does a thin wedge hold a door better than a thick one?",
              mcq(
                [
                  "Thin wedges are lighter",
                  "A thinner wedge has a sharper edge that resists being pushed out",
                  "Thick wedges are stronger",
                  "It does not matter",
                ],
                1,
              ),
              "A thinner wedge has a sharper edge that resists being pushed out",
              ["Sharper wedge resists removal better."],
            ),
            q1(
              "pts8b-incl-15",
              "advanced",
              "A car jack uses a screw thread to lift the car. Explain why turning the handle slowly lifts the car with less effort.",
              t(
                "the screw thread is an inclined plane; rotating it moves the load a small distance per turn with force advantage",
                "screw thread = inclined plane gives force advantage",
              ),
              "The screw thread acts as an inclined plane giving force advantage",
              ["Screw converts rotation to linear motion with advantage."],
            ),
            q1(
              "pts8b-incl-18",
              "advanced",
              "A wedge splits wood more easily when it is sharper. Explain the trade-off between sharpness and strength.",
              t(
                "a sharper wedge needs less force to split but is weaker and may break; a thicker wedge is stronger but needs more force",
                "sharp = easy but weak; blunt = hard but strong",
              ),
              "Sharper wedge = less force but weaker",
              ["Trade-off between force and strength."],
            ),
            q1(
              "pts8b-incl-22",
              "advanced",
              "A corkscrew uses a screw to pull a cork. Explain how the screw helps.",
              t(
                "the screw thread is an inclined plane; rotating it pulls the cork up with force advantage",
                "screw thread gives force advantage",
              ),
              "The screw thread gives force advantage to pull the cork",
              ["Screw = inclined plane wrapped around cylinder."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "mechanical-advantage-and-mechanisms",
      title: "Mechanical Advantage and Mechanisms",
      description:
        "Calculate mechanical advantage, describe efficiency and explain gears and linkages.",
      concepts: [
        makeConcept({
          slug: "mechanical-advantage-and-efficiency",
          title: "Mechanical advantage and efficiency",
          summary:
            "Calculate mechanical advantage and efficiency of simple machines.",
          lesson: {
            objectives: [
              "Define mechanical advantage",
              "Calculate mechanical advantage of levers and pulleys",
              "Explain mechanical efficiency and friction",
            ],
            explanation: [
              "Mechanical advantage (MA) is the ratio of the load to the effort: MA = Load / Effort. If a machine has an MA of 4, a 400 N load can be lifted with only 100 N of effort. MA greater than 1 means the machine multiplies force; MA of 1 means no force gain.",
              "For a lever, MA can also be calculated as effort arm / load arm. For a pulley system, MA equals the number of supporting rope sections. For an inclined plane, MA = length of slope / height of slope.",
              "Mechanical efficiency is the ratio of useful work output to work input, expressed as a percentage. No machine is 100% efficient because some energy is lost to friction, heat and noise. Efficiency = (useful work output / work input) x 100%.",
              "Friction is the main cause of inefficiency. Oiling moving parts, using bearings and keeping machines clean improves efficiency. A well-designed machine has high efficiency; a poorly maintained one wastes energy.",
            ],
            keyFacts: [
              {
                title: "Mechanical advantage",
                statement:
                  "MA = Load / Effort; MA > 1 means force is multiplied.",
              },
              {
                title: "Lever MA",
                statement: "MA = effort arm / load arm.",
              },
              {
                title: "Pulley MA",
                statement: "MA = number of supporting rope sections.",
              },
              {
                title: "Efficiency",
                statement:
                  "Efficiency = useful work out / work in x 100%; friction reduces it.",
              },
            ],
            workedExample: {
              problem:
                "A lever lifts a 600 N load with an effort of 150 N. What is the mechanical advantage?",
              steps: [
                "MA = Load / Effort = 600 / 150.",
                "MA = 4.",
              ],
              answer: "Mechanical advantage = 4",
            },
            commonMistakes: [
              "Inverting the formula — MA is load divided by effort, not effort divided by load",
              "Forgetting that efficiency is always less than 100%",
              "Confusing mechanical advantage with efficiency",
            ],
            realLifeLink:
              "Engineers calculate mechanical advantage when designing cranes, jacks and machines in Kenyan industries.",
            diagrams: [table(
              ["Machine", "MA formula", "Example"],
              [
                ["Lever", "effort arm / load arm", "MA = 4"],
                ["Pulley", "number of ropes", "MA = 3"],
                ["Inclined plane", "length / height", "MA = 5"],
              ],
              "Mechanical advantage formulas",
            )],
          },
          principles: [
            {
              kind: "definition",
              title: "Mechanical advantage",
              statement: "Ratio of load to effort; greater than 1 means force is multiplied.",
            },
            {
              kind: "principle",
              title: "Efficiency",
              statement:
                "Efficiency = useful work out / work in; always less than 100%.",
            },
            {
              kind: "property",
              title: "Friction",
              statement: "Friction reduces efficiency by wasting energy as heat.",
            },
          ],
          questions: [
            q1(
              "pts8b-ma-01",
              "foundation",
              "What is mechanical advantage?",
              mcq(
                [
                  "The speed of a machine",
                  "The ratio of load to effort",
                  "The weight of a machine",
                  "The distance a machine moves",
                ],
                1,
              ),
              "The ratio of load to effort",
              ["MA = Load / Effort."],
            ),
            q1(
              "pts8b-ma-02",
              "foundation",
              "A machine has a mechanical advantage of 4. This means:",
              mcq(
                [
                  "It is 4 times faster",
                  "A small effort can lift a load 4 times greater",
                  "It is 4 times heavier",
                  "It uses 4 times more energy",
                ],
                1,
              ),
              "A small effort can lift a load 4 times greater",
              ["MA = 4 means effort is multiplied by 4."],
            ),
            q1(
              "pts8b-ma-03",
              "foundation",
              "What is the formula for mechanical advantage?",
              mcq(
                [
                  "Effort / Load",
                  "Load / Effort",
                  "Load x Effort",
                  "Load - Effort",
                ],
                1,
              ),
              "Load / Effort",
              ["MA = Load / Effort."],
            ),
            q1(
              "pts8b-ma-12",
              "foundation",
              "Mechanical advantage greater than 1 means:",
              mcq(
                [
                  "The machine is slower",
                  "The machine multiplies force",
                  "The machine uses more energy",
                  "The machine is heavier",
                ],
                1,
              ),
              "The machine multiplies force",
              ["MA > 1 means force advantage."],
            ),
            q1(
              "pts8b-ma-16",
              "foundation",
              "What is the main cause of inefficiency in machines?",
              mcq(
                ["Too much paint", "Friction", "Too many parts", "Bright colours"],
                1,
              ),
              "Friction",
              ["Friction wastes energy as heat."],
            ),
            q1(
              "pts8b-ma-20",
              "foundation",
              "What does a mechanical advantage of 1 mean?",
              mcq(
                [
                  "The machine doubles force",
                  "No force advantage — effort equals load",
                  "The machine is broken",
                  "The machine is very efficient",
                ],
                1,
              ),
              "No force advantage — effort equals load",
              ["MA = 1 means no force multiplication."],
            ),
            q1(
              "pts8b-ma-26",
              "foundation",
              "A pulley system with 5 supporting rope sections has a mechanical advantage of:",
              num(5),
              "5",
              ["MA = number of ropes = 5."],
            ),
            q1(
              "pts8b-ma-31",
              "foundation",
              "What is the maximum possible efficiency of a machine?",
              mcq(
                ["50%", "75%", "100%", "200%"],
                2,
              ),
              "100%",
              ["No machine can exceed 100% efficiency."],
            ),
            q1(
              "pts8b-ma-47",
              "foundation",
              "What does mechanical advantage measure?",
              mcq(
                [
                  "Speed of a machine",
                  "Force multiplication",
                  "Weight of a machine",
                  "Distance moved",
                ],
                1,
              ),
              "Force multiplication",
              ["MA = how much force is multiplied."],
            ),
            q1(
              "pts8b-ma-04",
              "standard",
              "A lever lifts a 800 N load with an effort of 200 N. What is the mechanical advantage?",
              num(4),
              "4",
              ["MA = Load / Effort = 800 / 200 = 4."],
            ),
            q1(
              "pts8b-ma-05",
              "standard",
              "A pulley system has 3 supporting rope sections. What is its mechanical advantage?",
              num(3),
              "3",
              ["MA = number of supporting rope sections = 3."],
            ),
            q1(
              "pts8b-ma-06",
              "standard",
              "What is mechanical efficiency?",
              mcq(
                [
                  "How fast a machine works",
                  "The ratio of useful work output to work input",
                  "The weight a machine can lift",
                  "The number of moving parts",
                ],
                1,
              ),
              "The ratio of useful work output to work input",
              ["Efficiency = useful work out / work in."],
            ),
            q1(
              "pts8b-ma-13",
              "standard",
              "What is the formula for mechanical efficiency?",
              mcq(
                [
                  "Load / Effort",
                  "Useful work out / Work in x 100%",
                  "Effort / Load",
                  "Work in / Work out",
                ],
                1,
              ),
              "Useful work out / Work in x 100%",
              ["Efficiency formula."],
            ),
            q1(
              "pts8b-ma-14",
              "standard",
              "How can you improve the efficiency of a machine?",
              t(
                "reduce friction by oiling and maintaining moving parts",
                "oil and maintain parts",
              ),
              "Reduce friction by oiling and maintaining parts",
              ["Less friction = higher efficiency."],
            ),
            q1(
              "pts8b-ma-17",
              "standard",
              "A block and tackle has 4 supporting rope sections. What is its mechanical advantage?",
              num(4),
              "4",
              ["MA = number of supporting ropes = 4."],
            ),
            q1(
              "pts8b-ma-23",
              "standard",
              "What is the formula for mechanical advantage of a lever?",
              mcq(
                [
                  "Load arm / Effort arm",
                  "Effort arm / Load arm",
                  "Load / Effort",
                  "Effort / Load",
                ],
                1,
              ),
              "Effort arm / Load arm",
              ["Lever MA = effort arm / load arm."],
            ),
            bq({
              key: "pts8b-ma-11",
              difficulty: "standard",
              prompt:
                "A crane lifts a 1200 N load with an effort of 300 N. Calculate the mechanical advantage.",
              answer: num(4),
              finalAnswer: "MA = 4",
              steps: [
                ["Write the formula.", "MA = Load / Effort.", "M1"],
                ["Substitute values.", "MA = 1200 / 300 = 4.", "A1"],
              ],
            }),
            bq({
              key: "pts8b-ma-19",
              difficulty: "standard",
              prompt:
                "A machine requires 500 J of input work to produce 400 J of useful work. Calculate its efficiency.",
              answer: num(80, "%"),
              finalAnswer: "Efficiency = 80%",
              steps: [
                ["Write the formula.", "Efficiency = useful work / input work x 100%.", "M1"],
                ["Substitute values.", "400 / 500 x 100 = 80%.", "A1"],
              ],
            }),
            q1(
              "pts8b-ma-08",
              "advanced",
              "A machine has an MA of 5 and lifts a 1000 N load. What effort is needed?",
              num(200, "N"),
              "200 N",
              ["Effort = Load / MA = 1000 / 5 = 200 N."],
            ),
            q1(
              "pts8b-ma-09",
              "advanced",
              "A machine does 800 J of useful work but requires 1000 J of input work. What is its efficiency?",
              num(80, "%"),
              "80%",
              ["Efficiency = 800 / 1000 x 100 = 80%."],
            ),
            q1(
              "pts8b-ma-10",
              "advanced",
              "A lever has an effort arm of 60 cm and a load arm of 20 cm. What is its mechanical advantage?",
              num(3),
              "3",
              ["MA = effort arm / load arm = 60 / 20 = 3."],
            ),
            q1(
              "pts8b-ma-18",
              "advanced",
              "A lever has an effort arm of 80 cm and a load arm of 40 cm. If the load is 500 N, what effort is needed (ignore friction)?",
              num(250, "N"),
              "250 N",
              ["MA = 80/40 = 2; Effort = 500/2 = 250 N."],
            ),
            bq({
              key: "pts8b-ma-36",
              difficulty: "advanced",
              prompt:
                "A student says 'a machine with high mechanical advantage must have high efficiency'. Explain why this is not necessarily true.",
              answer: text([
                "MA is about force multiplication; efficiency is about work losses — a machine can have high MA but low efficiency due to friction",
                "MA and efficiency are different concepts",
              ]),
              finalAnswer:
                "MA and efficiency are different — high MA does not guarantee high efficiency",
              steps: [
                ["Define mechanical advantage.", "Force multiplication ratio.", "M1"],
                ["Define efficiency.", "Useful work / input work; friction reduces it.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "gears-linkages-and-machines-in-technology",
          title: "Gears, linkages and machines in technology",
          summary:
            "Describe gears, linkages and how simple machines combine in real technology.",
          lesson: {
            objectives: [
              "Explain how gears transmit motion",
              "Describe linkages and their uses",
              "Identify simple machines in everyday technology",
            ],
            explanation: [
              "Gears are toothed wheels that mesh together to transmit motion and change speed or direction. When two gears mesh, they turn in opposite directions. A small gear driving a large gear reduces speed but increases torque (turning force); a large gear driving a small gear increases speed but reduces torque.",
              "A gear train is a series of gears that work together to change speed, direction or torque. In a car, the gearbox is a gear train that lets the driver choose different speeds. In a bicycle, gears change how hard it is to pedal uphill or how fast you can go on flat ground.",
              "Linkages are systems of rods, levers and joints that transmit motion. Examples include bicycle brakes, door latches, scissor lifts and robotic arms. Linkages can convert linear motion to rotary motion or vice versa.",
              "Real machines combine several simple machines. A bicycle uses wheels and axles, gears, levers (brakes) and linkages. A car uses gears, pulleys (timing belt), levers and inclined planes (ramps for loading). Understanding how simple machines combine helps engineers design better machines.",
            ],
            keyFacts: [
              {
                title: "Gears",
                statement:
                  "Toothed wheels that transmit motion; mesh in opposite directions.",
              },
              {
                title: "Gear ratio",
                statement:
                  "Small driver + large driven = slower but more torque.",
              },
              {
                title: "Linkages",
                statement:
                  "Systems of rods and joints that transmit motion.",
              },
              {
                title: "Combined machines",
                statement:
                  "Bicycles, cars and machines combine multiple simple machines.",
              },
            ],
            workedExample: {
              problem:
                "A small gear with 10 teeth drives a large gear with 40 teeth. If the small gear turns at 100 rpm, what is the speed of the large gear?",
              steps: [
                "Gear ratio = 40 / 10 = 4.",
                "Large gear speed = 100 / 4 = 25 rpm.",
              ],
              answer: "25 rpm",
            },
            commonMistakes: [
              "Thinking all gears turn the same direction — meshing gears turn in opposite directions",
              "Confusing speed with torque — slower gears give more torque",
              "Thinking linkages are the same as gears — they use rods and joints, not teeth",
            ],
            realLifeLink:
              "Bicycles, cars, clocks and machines in Kenyan industries all use gears and linkages.",
            diagrams: [gearFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Gear",
              statement:
                "A toothed wheel that meshes with another to transmit motion.",
            },
            {
              kind: "principle",
              title: "Gear ratio",
              statement:
                "The ratio of teeth determines speed and torque trade-off.",
            },
            {
              kind: "definition",
              title: "Linkage",
              statement:
                "A system of rods and joints that transmits motion.",
            },
          ],
          questions: [
            q1(
              "pts8b-gear-01",
              "foundation",
              "What is a gear?",
              mcq(
                [
                  "A pulley with a rope",
                  "A toothed wheel that meshes with another gear",
                  "A lever with a fulcrum",
                  "An inclined plane",
                ],
                1,
              ),
              "A toothed wheel that meshes with another gear",
              ["Gears are toothed wheels."],
            ),
            q1(
              "pts8b-gear-02",
              "foundation",
              "When two gears mesh, they turn in:",
              mcq(
                ["The same direction", "Opposite directions", "Random directions", "No direction"],
                1,
              ),
              "Opposite directions",
              ["Meshing gears turn in opposite directions."],
            ),
            q1(
              "pts8b-gear-03",
              "foundation",
              "A small gear driving a large gear produces:",
              mcq(
                [
                  "Higher speed and less torque",
                  "Lower speed and more torque",
                  "Same speed and torque",
                  "No motion",
                ],
                1,
              ),
              "Lower speed and more torque",
              ["Small driver + large driven = slower, more torque."],
            ),
            q1(
              "pts8b-gear-09",
              "foundation",
              "Which of these uses gears?",
              mcq(
                ["A pencil", "A bicycle", "A book", "A ruler"],
                1,
              ),
              "A bicycle",
              ["Bicycles use gears."],
            ),
            q1(
              "pts8b-gear-12",
              "foundation",
              "Gears transmit motion by:",
              mcq(
                [
                  "Friction",
                  "Meshing teeth",
                  "Magnetism",
                  "Air pressure",
                ],
                1,
              ),
              "Meshing teeth",
              ["Gear teeth interlock to transmit motion."],
            ),
            q1(
              "pts8b-gear-20",
              "foundation",
              "Which simple machine uses toothed wheels?",
              mcq(
                ["Pulley", "Gear", "Wedge", "Inclined plane"],
                1,
              ),
              "Gear",
              ["Gears have teeth."],
            ),
            q1(
              "pts8b-gear-28",
              "foundation",
              "A gear train is:",
              mcq(
                [
                  "A single gear",
                  "A series of gears working together",
                  "A pulley system",
                  "A lever",
                ],
                1,
              ),
              "A series of gears working together",
              ["Gear train = multiple gears."],
            ),
            q1(
              "pts8b-gear-33",
              "foundation",
              "Which simple machine uses teeth to transmit motion?",
              mcq(
                ["Pulley", "Gear", "Wedge", "Inclined plane"],
                1,
              ),
              "Gear",
              ["Gears have teeth."],
            ),
            q1(
              "pts8b-gear-47",
              "foundation",
              "Which simple machine uses teeth?",
              mcq(
                ["Pulley", "Gear", "Wedge", "Inclined plane"],
                1,
              ),
              "Gear",
              ["Gears have teeth."],
            ),
            q1(
              "pts8b-gear-04",
              "standard",
              "What is a gear train?",
              t(
                "a series of gears that work together to change speed, direction or torque",
                "multiple gears working together",
              ),
              "A series of gears working together",
              ["Gear train = multiple gears."],
            ),
            q1(
              "pts8b-gear-05",
              "standard",
              "Where are gears used in a bicycle?",
              t(
                "in the chainring and rear wheel to change speed and make pedalling easier",
                "chainring and rear wheel",
              ),
              "Chainring and rear wheel",
              ["Bicycle gears change speed and torque."],
            ),
            q1(
              "pts8b-gear-06",
              "standard",
              "What is a linkage?",
              t(
                "a system of rods, levers and joints that transmit motion",
                "rods and joints transmitting motion",
              ),
              "A system of rods and joints that transmit motion",
              ["Linkage = rods + joints."],
            ),
            q1(
              "pts8b-gear-10",
              "standard",
              "What happens when a large gear drives a small gear?",
              mcq(
                [
                  "Speed decreases and torque increases",
                  "Speed increases and torque decreases",
                  "Speed and torque stay the same",
                  "The gears stop",
                ],
                1,
              ),
              "Speed increases and torque decreases",
              ["Large driver + small driven = faster, less torque."],
            ),
            q1(
              "pts8b-gear-13",
              "standard",
              "What is the advantage of using a linkage instead of a gear?",
              t(
                "linkages can transmit motion in complex paths without needing toothed wheels",
                "linkages work without teeth",
              ),
              "Linkages can transmit motion without toothed wheels",
              ["Linkages use rods/joints instead of teeth."],
            ),
            q1(
              "pts8b-gear-17",
              "standard",
              "What is the gear ratio?",
              t(
                "the ratio of the number of teeth on two meshing gears",
                "ratio of teeth on two gears",
              ),
              "Ratio of teeth on two meshing gears",
              ["Gear ratio = teeth ratio."],
            ),
            q1(
              "pts8b-gear-23",
              "standard",
              "What happens to torque when speed increases in a gear system?",
              mcq(
                [
                  "Torque increases",
                  "Torque decreases",
                  "Torque stays the same",
                  "Torque becomes zero",
                ],
                1,
              ),
              "Torque decreases",
              ["Speed and torque are inversely related in gears."],
            ),
            q1(
              "pts8b-gear-26",
              "standard",
              "What is the advantage of using gears in a machine?",
              t(
                "gears can change speed, direction and torque precisely",
                "gears change speed and torque",
              ),
              "Gears change speed, direction and torque",
              ["Gears provide precise control."],
            ),
            q1(
              "pts8b-gear-38",
              "standard",
              "What is the relationship between gear size and speed?",
              t(
                "larger gears turn slower but with more torque; smaller gears turn faster with less torque",
                "large = slow + torque; small = fast",
              ),
              "Larger gears = slower + more torque; smaller = faster",
              ["Size-speed-torque relationship."],
            ),
            bq({
              key: "pts8b-gear-11",
              difficulty: "standard",
              prompt:
                "Explain how a bicycle gear system helps a rider climb a hill.",
              answer: text([
                "the rider shifts to a lower gear (smaller chainring) so the wheel turns more times per pedal stroke, giving more torque and making climbing easier",
                "lower gear = more torque for climbing",
              ]),
              finalAnswer:
                "Lower gear gives more torque, making climbing easier",
              steps: [
                ["Identify the gear system on a bicycle.", "Chainring and rear wheel gears.", "M1"],
                ["Explain the effect of shifting to a lower gear.", "More torque, easier pedalling uphill.", "A1"],
              ],
            }),
            bq({
              key: "pts8b-gear-19",
              difficulty: "standard",
              prompt:
                "A car has a gearbox with multiple gears. Explain why the driver changes gears when going uphill.",
              answer: text([
                "the driver shifts to a lower gear to get more torque (turning force) for climbing",
                "lower gear = more torque uphill",
              ]),
              finalAnswer:
                "Lower gear gives more torque for climbing uphill",
              steps: [
                ["Identify the gear train in a car.", "Gearbox = gear train.", "M1"],
                ["Explain the effect of lower gear.", "More torque, less speed.", "A1"],
              ],
            }),
            q1(
              "pts8b-gear-07",
              "advanced",
              "A gear with 20 teeth drives a gear with 60 teeth. If the driver turns at 90 rpm, what is the speed of the driven gear?",
              num(30, "rpm"),
              "30 rpm",
              ["Ratio = 60/20 = 3; speed = 90/3 = 30 rpm."],
            ),
            q1(
              "pts8b-gear-08",
              "advanced",
              "A car gearbox is a gear train. Why does the driver need different gears?",
              t(
                "different gears provide different speed and torque for different driving conditions",
                "different gears for different speeds and torque",
              ),
              "Different gears for different speeds and torque",
              ["Gearbox changes speed/torque ratio."],
            ),
            q1(
              "pts8b-gear-14",
              "advanced",
              "A small gear with 15 teeth drives a large gear with 45 teeth. If the small gear turns at 120 rpm, what is the speed of the large gear?",
              num(40, "rpm"),
              "40 rpm",
              ["Ratio = 45/15 = 3; speed = 120/3 = 40 rpm."],
            ),
            q1(
              "pts8b-gear-24",
              "advanced",
              "A student builds a gear train with three gears. The first drives the second, the second drives the third. If the first turns clockwise, which way does the third turn?",
              mcq(
                [
                  "Clockwise",
                  "Counterclockwise",
                  "It depends on the number of teeth",
                  "It stops",
                ],
                0,
              ),
              "Clockwise",
              ["Three gears: first and third turn the same direction."],
            ),
            q1(
              "pts8b-gear-30",
              "advanced",
              "A student builds a gear train with two gears. The first has 30 teeth, the second has 10 teeth. If the first turns at 60 rpm, what is the speed of the second?",
              num(180, "rpm"),
              "180 rpm",
              ["Ratio = 30/10 = 3; speed = 60 x 3 = 180 rpm."],
            ),
          ],
        }),
      ],
    },
  ],
};
