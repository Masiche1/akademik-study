import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 History and Citizenship, additional strand: World History. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const worldEventsTable = table(
  ["Event", "Period", "Significance"],
  [
    [
      "World War I",
      "1914–1918",
      "Redrew world borders; led to Treaty of Versailles",
    ],
    ["World War II", "1939–1945", "Major destruction; led to UN and Cold War"],
    ["Cold War", "1947–1991", "US-USSR rivalry without direct war"],
    [
      "Decolonisation",
      "1945–1975",
      "African and Asian nations gained independence",
    ],
    ["End of Cold War", "1989–1991", "Fall of Berlin Wall; USSR dissolved"],
  ],
  "Major world events of the 20th century",
);

const coldWarTable = table(
  ["Feature", "Capitalist bloc (USA)", "Communist bloc (USSR)"],
  [
    [
      "Economic system",
      "Free market, private property",
      "State-owned, planned economy",
    ],
    [
      "Political system",
      "Democracy, elections",
      "One-party state, no elections",
    ],
    [
      "Allies",
      "NATO, Western Europe, Japan",
      "Warsaw Pact, Eastern Europe, China",
    ],
    [
      "Key events",
      "Korean War, Vietnam War",
      "Cuban Missile Crisis, Afghanistan",
    ],
  ],
  "Cold War blocs",
);

export const worldHistory11: StrandSeed = {
  slug: "world-history",
  title: "World History",
  subStrands: [
    {
      slug: "20th-century-world-events",
      title: "20th-Century World Events",
      description:
        "Study major world events including the World Wars, Cold War and decolonisation.",
      concepts: [
        makeConcept({
          slug: "world-wars-and-their-effects",
          title: "World Wars and their effects",
          summary: "Describe World War I and II and their global consequences.",
          lesson: {
            objectives: [
              "Describe the causes of World War I and II",
              "Explain the main events of each war",
              "Analyse the global effects of the wars",
            ],
            explanation: [
              "World War I (1914–1918) was triggered by the assassination of Archduke Franz Ferdinand and the alliance system that dragged European powers into conflict. It introduced trench warfare, tanks and chemical weapons. The Treaty of Versailles punished Germany harshly, creating conditions for future conflict.",
              "World War II (1939–1945) began with Germany's invasion of Poland and expanded to include Japan's attack on Pearl Harbor. It involved the Holocaust, atomic bombs on Hiroshima and Nagasaki, and ended with Germany's surrender in May 1945 and Japan's in September 1945.",
              "The wars redrew world borders, destroyed economies and caused immense loss of life. They led to the creation of the United Nations, the division of Germany, and the rise of the USA and USSR as superpowers.",
              "Decolonisation followed the wars: African and Asian nations gained independence as European powers weakened. Kenya gained independence in 1963 as part of this global wave.",
            ],
            keyFacts: [
              {
                title: "WWI (1914–1918)",
                statement:
                  "Started by assassination of Archduke; trench warfare; Treaty of Versailles.",
              },
              {
                title: "WWII (1939–1945)",
                statement:
                  "Germany invaded Poland; Holocaust; atomic bombs; UN created.",
              },
              {
                title: "Treaty of Versailles",
                statement: "Punished Germany; contributed to WWII.",
              },
              {
                title: "Decolonisation",
                statement:
                  "African and Asian nations gained independence after WWII.",
              },
            ],
            workedExample: {
              problem:
                "Explain how World War II led to the creation of the United Nations.",
              steps: [
                "WWII showed the need for an organisation to prevent future wars.",
                "The UN was founded in 1945 to promote peace and cooperation.",
              ],
              answer:
                "WWII showed the need for an organisation to prevent future wars; the UN was created in 1945",
            },
            commonMistakes: [
              "Confusing the causes of WWI and WWII — WWI was alliances and assassination; WWII was appeasement and expansion",
              "Thinking the wars only affected Europe — they were global",
              "Ignoring that WWII led to the UN and Cold War",
            ],
            realLifeLink:
              "Kenya's independence in 1963 was part of the global decolonisation movement following WWII.",
            diagrams: [worldEventsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "World War I",
              statement:
                "Global conflict 1914–1918 triggered by assassination and alliances.",
            },
            {
              kind: "definition",
              title: "World War II",
              statement:
                "Global conflict 1939–1945 involving Holocaust and atomic weapons.",
            },
            {
              kind: "principle",
              title: "Consequences",
              statement:
                "Wars redrew borders, weakened Europe and led to decolonisation.",
            },
          ],
          questions: [
            vq({
              key: "hist11-world-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: worldEventsTable,
              answer: mcq(
                ["World War I", "World War II", "Cold War", "Decolonisation"],
                3,
              ),
              finalAnswer: "Decolonisation",
              steps: [
                s(
                  "African/Asian independence = decolonisation",
                  "Recall the event.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hist11-world-2",
              difficulty: "foundation",
              prompt: "World War I lasted from:",
              answer: mcq(
                ["1914–1918", "1939–1945", "1945–1991", "1918–1939"],
                0,
              ),
              finalAnswer: "1914–1918",
              steps: [s("WWI: 1914–1918", "Recall dates.", "B1")],
            }),
            vq({
              key: "hist11-world-3",
              difficulty: "standard",
              prompt: "State two effects of World War II.",
              answer: text(
                "creation of the UN and the Cold War; also decolonisation and atomic age",
                "UN created and Cold War began",
              ),
              finalAnswer:
                "Creation of the UN and the Cold War; also decolonisation",
              steps: [
                s("Name one effect", "UN created.", "B1"),
                s("Name another", "Cold War or decolonisation.", "B1"),
              ],
            }),
            vq({
              key: "hist11-world-4",
              difficulty: "standard",
              prompt:
                "Explain how the Treaty of Versailles contributed to World War II.",
              answer: text(
                "it harshly punished Germany, creating resentment and economic hardship that fuelled Nazi rise",
                "harsh punishment created resentment leading to WWII",
              ),
              finalAnswer:
                "Harsh punishment of Germany created resentment that contributed to WWII",
              steps: [
                s("Identify the treaty's effect", "Punished Germany.", "M1"),
                s("Link to WWII", "Resentment fuelled Nazi rise.", "A1"),
              ],
            }),
            vq({
              key: "hist11-world-5",
              difficulty: "advanced",
              prompt:
                "Kenya gained independence in 1963. Explain how this relates to the global decolonisation movement.",
              answer: text(
                "Kenya's independence was part of the wave of African nations gaining freedom after WWII as European powers weakened",
                "part of post-WWII African independence wave",
              ),
              finalAnswer:
                "Kenya's independence was part of the post-WWII decolonisation wave in Africa",
              steps: [
                s("Identify the global context", "Decolonisation.", "M1"),
                s(
                  "Connect to Kenya",
                  "1963 independence fits the pattern.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "cold-war",
          title: "The Cold War",
          summary:
            "Describe the Cold War rivalry between USA and USSR and its global impact.",
          lesson: {
            objectives: [
              "Define the Cold War",
              "Describe the two blocs",
              "Explain key Cold War events",
            ],
            explanation: [
              "The Cold War (1947–1991) was a period of political and military tension between the USA and USSR without direct warfare. It was a rivalry between capitalism and communism.",
              "The capitalist bloc (USA and allies) promoted free markets, democracy and private property. The communist bloc (USSR and allies) promoted state-owned economies, one-party rule and planned economies. Both sides built nuclear weapons and formed military alliances (NATO and Warsaw Pact).",
              "Key events included the Korean War, Vietnam War, Cuban Missile Crisis (1962), Space Race and proxy wars in Africa and Asia. The Cold War ended with the fall of the Berlin Wall (1989) and dissolution of the USSR (1991).",
              "The Cold War shaped global politics, technology and economics. It led to space exploration, nuclear deterrence and divided Europe for decades. Its end ushered in a new era of globalisation.",
            ],
            keyFacts: [
              {
                title: "Cold War",
                statement: "US-USSR rivalry 1947–1991 without direct war.",
              },
              {
                title: "Capitalist bloc",
                statement: "USA, NATO, free markets, democracy.",
              },
              {
                title: "Communist bloc",
                statement: "USSR, Warsaw Pact, planned economy.",
              },
              {
                title: "End",
                statement: "Fall of Berlin Wall 1989; USSR dissolved 1991.",
              },
            ],
            workedExample: {
              problem: "Why was it called a 'cold' war?",
              steps: [
                "The superpowers never fought directly.",
                "They competed through proxy wars, arms race and ideology.",
              ],
              answer:
                "Because there was no direct military conflict between USA and USSR",
            },
            commonMistakes: [
              "Thinking the Cold War was a hot war — it was tension without direct fighting",
              "Confusing NATO and Warsaw Pact — NATO = USA allies, Warsaw Pact = USSR allies",
              "Ignoring that proxy wars did cause real conflicts",
            ],
            realLifeLink:
              "Kenya remained non-aligned during the Cold War, receiving aid from both blocs.",
            diagrams: [coldWarTable, worldEventsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Cold War",
              statement:
                "Period of US-USSR tension without direct military conflict.",
            },
            {
              kind: "property",
              title: "Blocs",
              statement: "Capitalist (USA) vs communist (USSR) alliances.",
            },
            {
              kind: "principle",
              title: "End",
              statement: "Ended with fall of Berlin Wall and USSR dissolution.",
            },
          ],
          questions: [
            vq({
              key: "hist11-cold-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: coldWarTable,
              answer: mcq(["NATO", "Warsaw Pact", "UN", "African Union"], 1),
              finalAnswer: "Warsaw Pact",
              steps: [
                s(
                  "Warsaw Pact was USSR's military alliance",
                  "Recall Cold War alliances.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hist11-cold-2",
              difficulty: "foundation",
              prompt: "The Cold War was called 'cold' because:",
              answer: mcq(
                [
                  "It was fought in cold regions",
                  "There was no direct military conflict between USA and USSR",
                  "It lasted a short time",
                  "It was about economics only",
                ],
                1,
              ),
              finalAnswer: "No direct military conflict between USA and USSR",
              steps: [s("Cold = no direct war", "Recall the meaning.", "B1")],
            }),
            vq({
              key: "hist11-cold-3",
              difficulty: "standard",
              prompt:
                "State two differences between the capitalist and communist blocs.",
              answer: text(
                "capitalist: free markets, democracy; communist: state-owned, one-party rule",
                "free market vs planned; democracy vs one-party",
              ),
              finalAnswer:
                "Capitalist: free markets and democracy; communist: planned economy and one-party rule",
              steps: [
                s("Name one difference", "Economic system.", "B1"),
                s("Name another", "Political system.", "B1"),
              ],
            }),
            vq({
              key: "hist11-cold-4",
              difficulty: "standard",
              prompt: "Explain what ended the Cold War.",
              answer: text(
                "the fall of the Berlin Wall in 1989 and dissolution of the USSR in 1991",
                "fall of Berlin Wall and USSR dissolution",
              ),
              finalAnswer:
                "Fall of Berlin Wall (1989) and dissolution of USSR (1991)",
              steps: [
                s("Name the event", "Berlin Wall fell.", "M1"),
                s("Name the end", "USSR dissolved.", "A1"),
              ],
            }),
            vq({
              key: "hist11-cold-5",
              difficulty: "advanced",
              prompt:
                "Kenya adopted a 'non-aligned' position during the Cold War. Explain what this meant and one benefit.",
              answer: text(
                "non-aligned meant not joining either bloc; benefit was receiving aid from both USA and USSR",
                "not joining either side; could get aid from both",
              ),
              finalAnswer:
                "Not joining either bloc; could receive aid and support from both sides",
              steps: [
                s("Define non-alignment", "Not joining either bloc.", "M1"),
                s("State benefit", "Aid from both sides.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
