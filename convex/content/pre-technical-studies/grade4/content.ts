import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 4 Pre-Technical Studies (Lower Primary).
 * Strand: Tools Around Us — simple hand tools, safe use, care. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const toolTable = table(
  ["Tool", "What it does", "Where it is used"],
  [
    ["Hammer", "Hits nails to hold things together", "Nailing wood, hanging pictures"],
    ["Screwdriver", "Turns screws in and out", "Tightening loose screws"],
    ["Saw", "Cuts wood and soft materials", "Cutting planks to length"],
    ["Knife", "Cuts soft things like rope or fruit", "Kitchen and classroom"],
    ["Ruler", "Measures lengths", "Drawing straight lines, measuring"],
    ["Brush", "Paints or cleans surfaces", "Painting, sweeping dust"],
  ],
  "Common simple tools and what they do",
);

const safetyFlow = flow(
  "Steps for using a tool safely",
  [
    ["Ask permission", "Always use tools only when an adult allows it."],
    ["Check the tool", "Make sure it is clean, sharp or ready, and not broken."],
    ["Use it correctly", "Hold and use the tool the way it is meant to be used."],
    ["Put it away", "Clean it and return it to its safe place after use."],
  ],
  { caption: "Safe tool use protects you and keeps tools working." },
);

const careTable = table(
  ["After using a tool", "Why it matters"],
  [
    ["Wipe it clean", "Dirt and dust can make tools rust or break."],
    ["Dry it well", "Water left on metal makes it rust."],
    ["Return it to its place", "Tools stay safe and are easy to find."],
    ["Tell an adult if broken", "A broken tool can injure someone."],
  ],
  "How to look after tools",
);

/* ------------------------------------------------------------------ */
/* Strand: Tools Around Us                                              */
/* ------------------------------------------------------------------ */

export const toolsAroundUs4: StrandSeed = {
  slug: "tools-around-us",
  title: "Tools Around Us",
  subStrands: [
    {
      slug: "common-tools-and-safe-use",
      title: "Common Tools and Safe Use",
      description:
        "Identify simple hand tools, what each one does, and rules for using them safely.",
      concepts: [
        makeConcept({
          slug: "common-simple-tools",
          title: "Common simple tools",
          summary:
            "Identify simple hand tools such as hammers, screwdrivers, saws and rulers and their uses.",
          lesson: {
            objectives: [
              "Name common simple tools",
              "Match each tool to its job",
              "Explain what hand tools help us do",
            ],
            explanation: [
              "A tool is something we use to help us do a job. Hand tools are tools we hold and move with our hands. They make work easier and faster.",
              "A hammer hits nails to join pieces of wood or to hang things. A screwdriver turns screws in and out to tighten or loosen them. A saw cuts wood and other soft materials into pieces.",
              "A ruler measures length and helps draw straight lines. A knife cuts soft things like fruit or rope. A brush paints and cleans surfaces. Each tool is made for a particular job.",
              "Tools are found at home, in school, on farms and in workshops. Choosing the right tool makes the job easier and safer.",
            ],
            keyFacts: [
              { title: "Tool", statement: "Something used to help do a job." },
              {
                title: "Hand tool",
                statement: "A tool we hold and use with our hands.",
              },
              {
                title: "Hammer",
                statement: "Hits nails to join or hang things.",
              },
              {
                title: "Screwdriver",
                statement: "Turns screws in and out.",
              },
              { title: "Saw", statement: "Cuts wood into pieces." },
            ],
            workedExample: {
              problem:
                "You want to hang a picture on the classroom wall. Which tool helps you, and what does it do?",
              steps: [
                "The picture needs a nail or screw in the wall.",
                "A hammer hits the nail in so the picture stays up.",
              ],
              answer: "A hammer — it drives the nail into the wall",
            },
            commonMistakes: [
              "Using the wrong tool for the job — a knife cannot drive a nail",
              "Thinking tools are toys — tools are for work, not play",
              "Forgetting that some tools can hurt if used wrongly",
            ],
            realLifeLink:
              "Carpenters, farmers and parents at home all use simple tools like hammers, saws and screwdrivers every day.",
            diagrams: [toolTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Tool",
              statement: "Something used to help us do a job.",
            },
            {
              kind: "definition",
              title: "Hand tool",
              statement: "A tool we hold and move with our hands.",
            },
            {
              kind: "principle",
              title: "Right tool for the job",
              statement: "Each tool is made to do one job well.",
            },
          ],
          questions: [
            vq({
              key: "pts4-tool-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which tool is used to turn screws in and out?",
              diagram: table(
                ["Tool", "Job"],
                [
                  ["Hammer", "Hits nails"],
                  ["?", "Turns screws"],
                  ["Saw", "Cuts wood"],
                ],
              ),
              answer: mcq(["Hammer", "Screwdriver", "Saw", "Ruler"], 1),
              finalAnswer: "Screwdriver",
              steps: [
                s(
                  "Screwdrivers turn screws",
                  "Match tool to job.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts4-tool-2",
              difficulty: "foundation",
              prompt: "What is a tool?",
              answer: mcq(
                [
                  "Something we use to help us do a job",
                  "A kind of food",
                  "A place to sleep",
                  "A type of animal",
                ],
                0,
              ),
              finalAnswer: "Something we use to help us do a job",
              steps: [
                s("Recall the definition of a tool", "Tools help us work.", "B1"),
              ],
            }),
            vq({
              key: "pts4-tool-3",
              difficulty: "standard",
              prompt: "Name two hand tools and state what each one does.",
              answer: text(
                "hammer hits nails; saw cuts wood; screwdriver turns screws; ruler measures",
                "any two tools with correct uses",
              ),
              finalAnswer: "Any two tools with correct uses",
              steps: [
                s("Name the first tool and its use", "E.g. hammer hits nails.", "B1"),
                s("Name the second tool and its use", "E.g. saw cuts wood.", "B1"),
              ],
            }),
            vq({
              key: "pts4-tool-4",
              difficulty: "standard",
              prompt:
                "You need to cut a piece of wood into two parts. Which tool would you use and why?",
              answer: text(
                "a saw, because it is made for cutting wood",
                "saw because it cuts wood",
              ),
              finalAnswer: "A saw, because it cuts wood",
              steps: [
                s("Identify the job", "Cutting wood.", "M1"),
                s("Choose and justify", "Saw cuts wood.", "A1"),
              ],
            }),
            vq({
              key: "pts4-tool-5",
              difficulty: "advanced",
              prompt:
                "Compare a hammer and a screwdriver. What is the same about them and what is different?",
              answer: text(
                "both are hand tools; hammer hits nails while screwdriver turns screws",
                "both hand tools but different jobs",
              ),
              finalAnswer:
                "Both are hand tools, but a hammer hits nails and a screwdriver turns screws",
              steps: [
                s("State the similarity", "Both are hand tools.", "M1"),
                s("State the difference", "Different jobs: nails vs screws.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "using-and-caring-for-tools",
          title: "Using and caring for tools",
          summary:
            "Follow safety rules when using tools and keep tools clean and in good condition.",
          lesson: {
            objectives: [
              "List safety rules for using tools",
              "Explain how to keep tools clean and safe",
              "Describe what to do if a tool is broken",
            ],
            explanation: [
              "Tools can hurt us if we are not careful, so we always use them safely. First, ask an adult for permission. Then check the tool is clean and not broken. Use the tool the right way — never play with tools.",
              "After using a tool, we should look after it. Wipe off dirt and dust so it does not rust. Dry metal tools well because water makes them rust. Return each tool to its proper place so it stays safe and easy to find.",
              "A clean, well-kept tool works better and lasts longer. If a tool is broken or damaged, tell an adult right away — a broken tool can injure someone. Never try to repair sharp tools yourself.",
              "Good tool care is a habit. When everyone keeps tools clean and safe, they last longer and everyone stays safe.",
            ],
            keyFacts: [
              {
                title: "Ask permission",
                statement: "Always use tools only when an adult allows it.",
              },
              {
                title: "Check before use",
                statement: "Make sure the tool is clean and not broken.",
              },
              {
                title: "Keep tools clean",
                statement: "Wipe off dirt and dry metal tools to stop rust.",
              },
              {
                title: "Put tools away",
                statement: "Return tools to their safe place after use.",
              },
            ],
            workedExample: {
              problem:
                "After using a hammer at home, what should you do before putting it away?",
              steps: [
                "Wipe off any dirt or dust from the hammer.",
                "Check it is not damaged, then put it in its safe place.",
              ],
              answer: "Clean it and return it to its place",
            },
            commonMistakes: [
              "Playing with tools instead of using them for work",
              "Leaving tools wet or dirty, which causes rust",
              "Using a broken tool without telling an adult",
            ],
            realLifeLink:
              "Builders and carpenters clean and store their tools carefully so they last for years.",
            diagrams: [safetyFlow, careTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Safe use",
              statement: "Ask permission, check the tool, use it correctly.",
            },
            {
              kind: "principle",
              title: "Tool care",
              statement: "Clean, dry and store tools properly after use.",
            },
            {
              kind: "property",
              title: "Rust",
              statement: "Water left on metal tools makes them rust.",
            },
          ],
          questions: [
            vq({
              key: "pts4-care-1",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which step comes first when using a tool?",
              diagram: flow(
                "Steps for using a tool safely",
                [
                  ["Ask permission", "An adult must allow it"],
                  ["?", "Next step"],
                  ["Use it correctly", "Hold it the right way"],
                ],
              ),
              answer: mcq(
                ["Put it away", "Check the tool", "Play with it", "Hide it"],
                1,
              ),
              finalAnswer: "Check the tool",
              steps: [
                s(
                  "After permission, check the tool",
                  "Recall the safety steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts4-care-2",
              difficulty: "foundation",
              prompt: "Why should we dry metal tools after use?",
              answer: mcq(
                [
                  "To make them rust faster",
                  "To stop them rusting",
                  "To make them heavier",
                  "To hide the dirt",
                ],
                1,
              ),
              finalAnswer: "To stop them rusting",
              steps: [
                s("Water causes rust", "Dry tools stay rust-free.", "B1"),
              ],
            }),
            vq({
              key: "pts4-care-3",
              difficulty: "standard",
              prompt:
                "State two things you should do after using a tool.",
              answer: text(
                "wipe it clean and return it to its place; also dry it and check for damage",
                "clean, dry, put away, tell adult if broken",
              ),
              finalAnswer: "Clean it and return it to its place",
              steps: [
                s("Name one care step", "Clean or dry it.", "B1"),
                s("Name another", "Return it to its place.", "B1"),
              ],
            }),
            vq({
              key: "pts4-care-4",
              difficulty: "standard",
              prompt:
                "Your class saw is broken. What should you do? Explain why.",
              answer: text(
                "tell an adult, because a broken tool can injure someone",
                "tell an adult; broken tools are dangerous",
              ),
              finalAnswer: "Tell an adult, because a broken tool can injure someone",
              steps: [
                s("Identify the action", "Tell an adult.", "M1"),
                s("Give the reason", "Broken tools can hurt people.", "A1"),
              ],
            }),
            vq({
              key: "pts4-care-5",
              difficulty: "advanced",
              prompt:
                "Explain why we should not leave tools lying around after use, giving two reasons.",
              answer: text(
                "someone could trip or be hurt; the tool could get lost or damaged",
                "safety and keeping tools in good condition",
              ),
              finalAnswer:
                "Someone could be hurt and the tool could get lost or damaged",
              steps: [
                s("Give safety reason", "Someone could trip or be hurt.", "M1"),
                s("Give care reason", "Tool could be lost or damaged.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
