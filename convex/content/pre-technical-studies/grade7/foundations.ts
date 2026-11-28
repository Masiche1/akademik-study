import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 7 Pre-Technical Studies.
 * Strand: Foundations of Pre-Technical Studies — safety and communication. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const safetyTable = table(
  ["Hazard", "Why it is dangerous", "Safe practice"],
  [
    [
      "Sharp tools (chisels, blades)",
      "Cuts and deep wounds",
      "Cut away from the body; store tools in a box or rack",
    ],
    [
      "Power tools",
      "Electric shock, flying splinters",
      "Check cables, wear goggles, unplug before adjusting",
    ],
    [
      "Fumes and dust",
      "Breathing problems, eye irritation",
      "Work in a ventilated area; wear a mask if needed",
    ],
    [
      "Hot surfaces and soldering irons",
      "Severe burns",
      "Use heat-resistant mats; never touch hot metal",
    ],
    [
      "Cluttered floor",
      "Trips and falls",
      "Keep walkways clear; store materials off the floor",
    ],
  ],
  "Workshop hazards and safe practice",
);

const safetyFlow = flow(
  "What to do when an accident happens",
  [
    ["Stay calm", "Do not panic; panic makes the situation worse."],
    ["Stop the activity", "Switch off machines and make the area safe."],
    ["Get help", "Call or fetch the teacher or first-aider immediately."],
    [
      "Give first aid",
      "Only give first aid you have been trained in; do not move a seriously injured person.",
    ],
    ["Report", "Tell the teacher what happened so the area can be made safer."],
  ],
  { caption: "Knowing what to do in an emergency saves lives." },
);

const communicationTable = table(
  ["Situation at work", "Good communication", "Poor communication"],
  [
    [
      "Asking for a tool",
      "'Please pass me the hammer when you are done.'",
      "Grabbing the tool or shouting",
    ],
    [
      "Reporting a fault",
      "'The saw guard is loose; it needs fixing before we cut.'",
      "Saying nothing and working anyway",
    ],
    [
      "Receiving instructions",
      "Repeat the steps back to check understanding",
      "Nodding without understanding",
    ],
    [
      "Finishing a task",
      "'I have finished; please check my work.'",
      "Walking away without telling anyone",
    ],
  ],
  "Communicating in the workshop",
);

/* ------------------------------------------------------------------ */
/* Strand: Foundations of Pre-Technical Studies                         */
/* ------------------------------------------------------------------ */

export const foundations: StrandSeed = {
  slug: "foundations-of-pre-technical-studies",
  title: "Foundations of Pre-Technical Studies",
  subStrands: [
    {
      slug: "safety-in-the-workshop",
      title: "Safety in the Workshop",
      description:
        "Recognise workshop hazards and practise safe habits that prevent accidents.",
      concepts: [
        makeConcept({
          slug: "workshop-safety-rules-and-first-aid",
          title: "Workshop safety rules and first aid",
          summary:
            "Identify common workshop hazards, follow safety rules and know what to do when someone is hurt.",
          lesson: {
            objectives: [
              "Name common hazards in a workshop or laboratory",
              "State safe practices for using tools and machines",
              "Describe the correct response to an accident",
            ],
            explanation: [
              "Pre-Technical Studies takes place in workshops and laboratories with sharp tools, machines and materials. Every workshop has hazards; the aim of safety rules is not to stop work but to make work safe.",
              "Sharp tools such as chisels and craft knives cause the most common injuries — deep cuts. Always cut away from your body and hand, keep tools sharp (a blunt tool slips more easily), and store them in a box or on a rack, never loose on the bench. Power tools add the risks of electric shock and flying splinters: check cables, unplug before adjusting, and wear eye protection.",
              "Heat is another hazard. Soldering irons and hot metals cause severe burns; use heat-resistant mats and never touch heated metal until it cools. Fumes and dust from cutting wood, metal or plastics irritate the lungs and eyes — work in ventilated spaces and use masks when needed. A cluttered floor causes trips and falls.",
              "If an accident happens: stay calm, stop the activity and make the area safe, get help from the teacher or first-aider, give only the first aid you have been trained in, and report what happened. Basic first aid includes cleaning and covering cuts, cooling burns with clean water and not moving seriously injured people.",
            ],
            keyFacts: [
              {
                title: "Cutting",
                statement:
                  "Cut away from the body; keep tools sharp and stored safely.",
              },
              {
                title: "Power tools",
                statement:
                  "Check cables, unplug before adjusting, wear eye protection.",
              },
              {
                title: "Burns",
                statement: "Cool with clean water; never touch hot metal.",
              },
              {
                title: "Accident response",
                statement:
                  "Stay calm, stop activity, get help, give trained first aid, report.",
              },
            ],
            workedExample: {
              problem:
                "A learner wants to cut a piece of wood for a model. List three safety rules she should follow.",
              steps: [
                "Check the chisel or saw is sharp and in good condition.",
                "Cut away from the body and hands.",
                "Wear eye protection and keep the bench clear.",
              ],
              answer:
                "Use a sharp, undamaged tool; cut away from the body; wear eye protection and keep the workspace clear",
            },
            commonMistakes: [
              "Forcing a blunt tool — blunt tools slip and cause worse injuries than sharp ones",
              "Running with or waving tools, even jokingly",
              "Touching hot metal or soldering irons to 'test' if they are still hot",
            ],
            realLifeLink:
              "Construction sites and factories in Kenya follow the same safety rules learners practise in school workshops — PPE, machine guards and accident reporting are legally required.",
            diagrams: [safetyTable, safetyFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Hazard",
              statement: "Anything in the workshop that can cause injury.",
            },
            {
              kind: "principle",
              title: "Safe tool use",
              statement:
                "Keep tools sharp, cut away from the body and store tools safely.",
            },
            {
              kind: "principle",
              title: "Accident response",
              statement:
                "Stay calm, make the area safe, get help, give trained first aid and report.",
            },
          ],
          questions: [
            vq({
              key: "ss7-pts-safe-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Hazard", "Safe practice"],
                [
                  ["Sharp tools", "Cut away from the body"],
                  ["Fumes and dust", "Work in a ventilated area"],
                  ["Cluttered floor", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Sweep the floor",
                  "Keep walkways clear and store materials off the floor",
                  "Add more clutter",
                  "Block the door",
                ],
                1,
              ),
              finalAnswer:
                "Keep walkways clear and store materials off the floor",
              steps: [
                s(
                  "A clear floor prevents trips and falls",
                  "Recall the safe practice.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-safe-2",
              difficulty: "foundation",
              prompt: "Why should a chisel or craft knife always be sharp?",
              answer: mcq(
                [
                  "Sharp tools look better",
                  "A blunt tool slips more easily and is more likely to cause injury",
                  "Sharp tools cut faster so work is finished early",
                  "Teachers prefer sharp tools",
                ],
                1,
              ),
              finalAnswer:
                "A blunt tool slips more easily and is more likely to cause injury",
              steps: [
                s(
                  "Blunt tools require force and slip, causing deeper cuts",
                  "Recall the safety reasoning.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-safe-3",
              difficulty: "standard",
              prompt:
                "A learner gets a small cut while using a saw. Describe the correct first steps.",
              answer: text(
                "stay calm, stop cutting and make the area safe, clean and cover the cut, and tell the teacher or first-aider",
                "clean and cover the cut and report to the teacher",
              ),
              finalAnswer:
                "Stay calm, stop the activity, clean and cover the cut, and tell the teacher or first-aider",
              steps: [
                s(
                  "Give immediate safe first aid",
                  "Clean and cover the wound.",
                  "B1",
                ),
                s(
                  "Report to the responsible adult",
                  "Tell the teacher/first-aider.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-safe-4",
              difficulty: "standard",
              prompt:
                "Explain two hazards of using a power tool such as an electric drill in a school workshop.",
              answer: text(
                "electric shock from damaged cables and flying splinters or dust that can injure eyes and lungs; safety measures include checking cables, unplugging before adjusting and wearing eye protection",
                "electric shock and flying debris; use checked cables, eye protection and unplug before adjusting",
              ),
              finalAnswer:
                "Electric shock and flying splinters/dust; prevented by checking cables, wearing eye protection and unplugging before adjusting",
              steps: [
                s(
                  "Name two hazards correctly",
                  "Identify shock and debris.",
                  "M1",
                ),
                s(
                  "Give matching safety measures",
                  "Link to cable checks and eye protection.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-safe-5",
              difficulty: "advanced",
              prompt:
                "Design a short safety checklist for learners using a workshop for the first time. Include at least five items and explain why the workshop should have one posted.",
              answer: text(
                "checklist items such as: wear closed shoes and eye protection, keep tools sharp and stored safely, cut away from the body, keep the floor clear, unplug machines before adjusting, know where the first-aid kit is; posted so everyone remembers the rules and accidents are prevented",
                "any five valid safety rules plus the reason that posting reminds users and prevents accidents",
              ),
              finalAnswer:
                "Five valid safety rules (PPE, sharp tools, cut away from body, clear floor, unplug before adjusting); posted to remind users and prevent accidents",
              steps: [
                s(
                  "List at least five correct rules",
                  "Cover PPE, tools, cutting, floor, electricity.",
                  "M1",
                ),
                s(
                  "Explain the purpose of posting",
                  "Reminders prevent accidents.",
                  "A1",
                ),
              ],
              notes: ["Accept any five correct workshop safety rules."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "communication-in-the-work-environment",
      title: "Communication in the Work Environment",
      description:
        "Communicate clearly and respectfully in a workshop or workplace to get work done safely and efficiently.",
      concepts: [
        makeConcept({
          slug: "effective-communication-at-work",
          title: "Effective communication at work",
          summary:
            "Use clear spoken and written communication in the workshop: instructions, reports and feedback.",
          lesson: {
            objectives: [
              "Explain why communication matters in technical work",
              "Give examples of good and poor workshop communication",
              "Write a short clear work report",
            ],
            explanation: [
              "Pre-Technical Studies is about making things — models, repairs, food products, garments. Making things safely and correctly depends on communication: instructions must be understood, problems must be reported, and finished work must be checked.",
              "Good communication is clear, polite and specific. 'Pass the 150 mm nail' is better than 'give me that thing'. In the workshop, always confirm instructions by repeating them: 'So I cut two pieces, each 20 cm long?' This catches misunderstandings before mistakes are made.",
              "Reporting problems is part of good communication, not complaining. Telling the teacher 'the blade is loose and vibrates' prevents accidents and bad work. Similarly, when you finish a task, say so and ask for checking — silent pride leads to undetected mistakes.",
              "Written communication matters too. A work report states what was done, materials used, problems met and what was learned. Clear records help others repeat the work and help you improve. In shops and factories, job cards and work orders are standard written communication.",
            ],
            keyFacts: [
              {
                title: "Clear instructions",
                statement: "Be specific: say exactly what, where and how.",
              },
              {
                title: "Confirm understanding",
                statement: "Repeat instructions back to check you understood.",
              },
              {
                title: "Report problems",
                statement:
                  "Tell the responsible person about faults immediately.",
              },
              {
                title: "Work report",
                statement:
                  "Records what was done, materials used, problems and lessons.",
              },
            ],
            workedExample: {
              problem:
                "Rewrite this unclear instruction as good workshop communication: 'Get the wood and do the cut like we discussed.'",
              steps: [
                "Specify what: a piece of wood 30 cm long.",
                "Specify how: cut it square with the saw, not the chisel.",
                "Specify check: ask for confirmation before cutting.",
              ],
              answer:
                "'Please cut a piece of wood 30 cm long, square, with the saw. Tell me when it is done so I can check it.'",
            },
            commonMistakes: [
              "Using vague words like 'that thing' or 'like we discussed' instead of naming the tool or measurement",
              "Assuming others understood instructions without confirming",
              "Hiding mistakes or faults instead of reporting them",
            ],
            realLifeLink:
              "In Kenyan industries, workers use job cards and tool-box talks to communicate safety and quality — poor communication is a leading cause of accidents and defective products.",
            diagrams: [communicationTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Clarity",
              statement:
                "Say exactly what is needed: tool, size, place and method.",
            },
            {
              kind: "principle",
              title: "Confirmation",
              statement: "Repeat instructions back to verify understanding.",
            },
            {
              kind: "principle",
              title: "Reporting",
              statement: "Report faults and finished work promptly.",
            },
          ],
          questions: [
            vq({
              key: "ss7-pts-comm-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Situation", "Good communication"],
                [
                  ["Asking for a tool", "Polite, specific request"],
                  ["Reporting a fault", "Describe the fault clearly"],
                  ["Receiving instructions", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Nodding without listening",
                  "Repeat the steps back to check understanding",
                  "Ignoring the instructions",
                  "Asking someone else to do it",
                ],
                1,
              ),
              finalAnswer: "Repeat the steps back to check understanding",
              steps: [
                s(
                  "Repeating instructions confirms understanding",
                  "Recall good communication.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-comm-2",
              difficulty: "foundation",
              prompt: "Which instruction is clearest for a workshop task?",
              answer: mcq(
                [
                  "'Get that wood over there.'",
                  "'Cut a piece of wood 30 cm long with the saw.'",
                  "'Do the thing we discussed yesterday.'",
                  "'Handle it carefully.'",
                ],
                1,
              ),
              finalAnswer: "Cut a piece of wood 30 cm long with the saw",
              steps: [
                s(
                  "It names the material, size and tool",
                  "Check for specificity.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-comm-3",
              difficulty: "standard",
              prompt:
                "Explain why reporting a loose machine guard is good communication, not complaining.",
              answer: text(
                "reporting a fault alerts others to danger and prevents accidents and bad work; it is responsible communication that keeps everyone safe",
                "it warns others of danger and prevents accidents",
              ),
              finalAnswer:
                "Reporting the fault warns others of danger, preventing accidents and defective work",
              steps: [
                s(
                  "Identify the safety purpose of reporting",
                  "Link to accident prevention.",
                  "M1",
                ),
                s(
                  "Explain it protects others, not just yourself",
                  "Show responsible communication.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-comm-4",
              difficulty: "standard",
              prompt:
                "List three things a short work report should include after a workshop task.",
              answer: text(
                "what was done, materials used, and problems met or lessons learned",
                "task, materials, problems/learning",
              ),
              finalAnswer:
                "What was done, materials used, and problems met or lessons learned",
              steps: [
                s("State the task or what was done", "First element.", "B1"),
                s(
                  "State materials and problems/lessons",
                  "Remaining elements.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-pts-comm-5",
              difficulty: "advanced",
              prompt:
                "You finish a model aeroplane but it does not fly straight. Write a short message to your teacher that reports the problem clearly and asks for help.",
              answer: text(
                "a polite, specific report naming the problem (the model veers to one side), what was tried (checked wing balance) and a request for guidance",
                "clear report of the fault, what was checked and a request for help",
              ),
              finalAnswer:
                "A polite message naming the fault (veers to one side), what was checked, and a request for guidance",
              steps: [
                s(
                  "Describe the problem specifically",
                  "Name the fault observed.",
                  "M1",
                ),
                s(
                  "Include what was tried and a clear request",
                  "Complete the report.",
                  "A1",
                ),
              ],
              notes: [
                "Accept any report that is specific, polite and requests help.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
