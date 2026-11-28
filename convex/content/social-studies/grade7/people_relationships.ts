import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 7 Social Studies, Strand 2: People, Population and Relationships.
 * Sub-strands: Human Origin and Early Civilisation; Human Diversity and
 * Interpersonal Relationships; Peace and Conflict Resolution. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const originsTable = table(
  ["Group / site", "Where", "Why it matters"],
  [
    [
      "Australopithecus",
      "Eastern and southern Africa (e.g. Olduvai Gorge, Tanzania)",
      "Early human-like ancestors found in Africa",
    ],
    [
      "Homo habilis",
      "Olduvai Gorge, Tanzania",
      "'Handy man' — made and used simple stone tools",
    ],
    [
      "Homo erectus",
      "East Africa and beyond",
      "'Upright man' — walked fully upright and spread out of Africa",
    ],
    [
      "Homo sapiens",
      "Africa, then the rest of the world",
      "Modern humans — developed language, art and farming",
    ],
  ],
  "Early human ancestors and where they are found",
);

const civilisationTable = table(
  ["Civilisation", "Where in Africa", "Known for"],
  [
    [
      "Kingdom of Kush",
      "Nubia, along the Nile (Sudan)",
      "Gold, ironworking and pyramids at Meroë",
    ],
    [
      "Aksum",
      "Northern Ethiopia and Eritrea",
      "Stone monuments, trading and the Ge'ez script",
    ],
    ["Meroë", "Sudan", "Iron smelting and a royal city with pyramids"],
    [
      "Swahili city-states",
      "Kenya and Tanzania coast",
      "Trade in gold, ivory and spices with Arabia, India and China",
    ],
  ],
  "Early civilisations and kingdoms in Africa",
);

const toolsFlow = flow(
  "From stone tools to early civilisation",
  [
    [
      "Hunting and gathering",
      "Early humans moved from place to place following animals and plants.",
    ],
    [
      "Making tools",
      "Stone tools such as hand axes made hunting and cutting easier.",
    ],
    [
      "Settling down",
      "People learned to grow crops and keep animals, so they stayed in one place.",
    ],
    [
      "Villages and towns",
      "Settled life allowed people to build homes, store food and share work.",
    ],
    [
      "Early civilisations",
      "Organised societies with leaders, trade, writing and monuments grew up.",
    ],
  ],
  {
    caption:
      "Settling down, made possible by farming, was the turning point towards civilisation.",
  },
);

const diversityTable = table(
  ["Aspect", "Examples in Kenya"],
  [
    [
      "Ethnic groups",
      "Kikuyu, Luo, Luhya, Kalenjin, Kisii, Maasai, Turkana and over 40 others",
    ],
    ["Languages", "English, Kiswahili and many mother tongues"],
    [
      "Religions",
      "Christianity, Islam, Hinduism and African Traditional Religions",
    ],
    [
      "Cultures",
      "Different foods, dances, ceremonies, names and ways of greeting",
    ],
  ],
  "Kenya's diversity",
);

const conflictFlow = flow(
  "Steps for resolving a conflict peacefully",
  [
    ["Stay calm", "Take a breath and control your temper before reacting."],
    ["Listen", "Hear what the other person says without interrupting."],
    [
      "Say your side",
      "Explain how you feel using 'I' statements, e.g. 'I felt hurt when…'.",
    ],
    ["Find a solution", "Agree on a fair way forward that both sides accept."],
    ["Forgive and move on", "Let go of the grudge and rebuild trust."],
  ],
  {
    caption:
      "Peaceful resolution protects relationships and keeps peace in the community.",
  },
);

const conflictFlowMissing = flow(
  "Steps for resolving a conflict (one step missing)",
  [
    ["Stay calm", "Control your temper before reacting."],
    ["Listen", "Hear what the other person says."],
    ["?"],
    ["Find a solution", "Agree on a fair way forward."],
    ["Forgive and move on", "Rebuild trust."],
  ],
);

const causesTable = table(
  ["Cause of conflict", "Example"],
  [
    ["Competition for resources", "Two families want the same piece of land"],
    [
      "Misunderstanding",
      "A rumour that a classmate said something bad about you",
    ],
    ["Different opinions", "Disagreement about who should clean the classroom"],
    ["Unmet needs", "Feeling ignored or unfairly treated"],
  ],
  "Common causes of conflict",
);

/* ------------------------------------------------------------------ */
/* Strand: People, Population and Relationships                        */
/* ------------------------------------------------------------------ */

export const peopleRelationships: StrandSeed = {
  slug: "people-population-and-relationships",
  title: "People, Population and Relationships",
  subStrands: [
    {
      slug: "human-origin-and-early-civilisation",
      title: "Human Origin and Early Civilisation",
      description:
        "Trace human origins in Africa and learn about early civilisations and kingdoms on the continent.",
      concepts: [
        makeConcept({
          slug: "human-origins-and-early-civilisations-in-africa",
          title: "Human origins and early civilisations in Africa",
          summary:
            "Explain where humans came from, how early ancestors lived and name African civilisations such as Kush, Aksum and the Swahili city-states.",
          lesson: {
            objectives: [
              "Describe the main theories of human origin",
              "Name early human ancestors found in Africa and their tools",
              "Identify early civilisations and kingdoms in Africa",
            ],
            explanation: [
              "Most scientists believe that modern humans (Homo sapiens) first appeared in Africa. Fossils of our ancestors have been found at sites such as Olduvai Gorge in Tanzania, where Mary and Louis Leakey uncovered remains of human-like creatures going back millions of years.",
              "Early ancestors evolved from simple forms. Australopithecus walked on two legs but was still small-brained. Homo habilis, the 'handy man', made simple stone tools. Homo erectus walked fully upright and was the first to spread out of Africa into Asia and Europe. Homo sapiens developed language, art and later farming.",
              "As people learned to grow crops and keep animals, they settled in villages instead of moving constantly. Settled life allowed trade, organised government, writing and monumental buildings — the marks of civilisation. Africa had rich civilisations: the Kingdom of Kush in Nubia, famous for gold, iron and pyramids at Meroë; Aksum in Ethiopia, known for stone monuments; and the Swahili city-states on the Kenya–Tanzania coast, which traded gold, ivory and spices with Arabia, India and China.",
              "Kenya's own past includes early communities along the coast and inland, such as the Mijikenda and Pokomo, and later kingdoms such as the Wanga of Mumias. Learning this history helps learners value African achievement and see that civilisation is not only an import from elsewhere.",
            ],
            keyFacts: [
              {
                title: "Homo sapiens",
                statement: "Modern humans, first appearing in Africa.",
              },
              {
                title: "Olduvai Gorge",
                statement:
                  "Famous fossil site in Tanzania where early human remains were found.",
              },
              {
                title: "Kingdom of Kush",
                statement:
                  "African kingdom in Nubia known for gold, iron and pyramids at Meroë.",
              },
              {
                title: "Swahili city-states",
                statement:
                  "Coastal trading cities linking Africa with Arabia, India and China.",
              },
            ],
            workedExample: {
              problem:
                "A museum displays three skulls labelled Australopithecus, Homo habilis and Homo sapiens. Put them in the correct order from oldest to most recent.",
              steps: [
                "Australopithecus is the earliest of the three — an early human-like ancestor.",
                "Homo habilis came later and made stone tools.",
                "Homo sapiens, modern humans, is the most recent.",
              ],
              answer: "Australopithecus → Homo habilis → Homo sapiens",
            },
            commonMistakes: [
              "Thinking humans came from one single place outside Africa — fossil evidence points to Africa as the cradle of humanity",
              "Confusing Homo habilis ('handy man', tool maker) with Homo erectus ('upright man', first to leave Africa)",
              "Believing African civilisations had no monuments or trade — Kush had pyramids and Aksum had stone obelisks",
            ],
            realLifeLink:
              "The ruins of Gedi and Jumba la Mtwana on the Kenyan coast show the wealth of Swahili trade, while iron-smelting sites in western Kenya show ancient technology.",
            diagrams: [originsTable, civilisationTable, toolsFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Out of Africa",
              statement:
                "Fossil evidence shows that early humans evolved in Africa and Homo sapiens spread from there to the rest of the world.",
            },
            {
              kind: "definition",
              title: "Civilisation",
              statement:
                "An organised society with settled life, leaders, trade, writing or monuments.",
            },
            {
              kind: "property",
              title: "Stone tools",
              statement:
                "The making and use of tools marks the development of early human ancestors.",
            },
          ],
          questions: [
            vq({
              key: "ss7-origin-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Ancestor", "Known for"],
                [
                  ["Australopithecus", "Walking on two legs"],
                  ["Homo habilis", "Making simple stone tools"],
                  ["Homo erectus", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Making simple stone tools",
                  "Walking fully upright and spreading out of Africa",
                  "Developing farming and writing",
                  "Being the most recent human",
                ],
                1,
              ),
              finalAnswer: "Walking fully upright and spreading out of Africa",
              steps: [
                s(
                  "Homo erectus is the 'upright man' that left Africa",
                  "Recall the ancestor's features.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-origin-2",
              difficulty: "foundation",
              prompt:
                "Where in Africa were many early human fossils, including those of Homo habilis, discovered?",
              answer: mcq(
                [
                  "Olduvai Gorge, Tanzania",
                  "Lake Victoria, Kenya",
                  "Mount Kenya",
                  "The Indian Ocean coast",
                ],
                0,
              ),
              finalAnswer: "Olduvai Gorge, Tanzania",
              steps: [
                s(
                  "Olduvai Gorge is the famous fossil site in Tanzania",
                  "Recall the site.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-origin-3",
              difficulty: "standard",
              prompt:
                "Name two early civilisations or kingdoms in Africa and one thing each is known for.",
              answer: text(
                "Kush — gold, iron and pyramids at Meroë; Aksum — stone monuments; Swahili city-states — coastal trade",
                "kingdom of kush and aksum or swahili city states with correct features",
              ),
              finalAnswer:
                "Kush (gold, iron, pyramids at Meroë) and Aksum (stone monuments) or the Swahili city-states (coastal trade)",
              steps: [
                s(
                  "Name one African civilisation correctly",
                  "Recall Kush, Aksum or the Swahili city-states.",
                  "B1",
                ),
                s(
                  "Give a correct feature for each named civilisation",
                  "Match features to civilisations.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-origin-4",
              difficulty: "standard",
              prompt:
                "Explain how learning to grow crops and keep animals changed the way early humans lived.",
              answer: text(
                "people settled in one place instead of moving constantly, which allowed villages, storage, trade and organised societies to develop",
                "settling down led to villages, food storage, trade and civilisation",
              ),
              finalAnswer:
                "Farming allowed people to settle in villages, store food and build organised societies — the start of civilisation",
              steps: [
                s(
                  "Farming removed the need to move constantly",
                  "Link farming to settled life.",
                  "M1",
                ),
                s(
                  "Settled life allowed villages, storage, trade and organisation",
                  "Link settled life to civilisation.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-origin-5",
              difficulty: "advanced",
              prompt:
                "A learner claims: 'Civilisation began in Europe and Africa only received it later.' Use evidence from African history to challenge this claim.",
              answer: text(
                "African civilisations such as Kush had pyramids and ironworking, Aksum had monumental stone architecture and the Swahili city-states ran international trade long before European contact",
                "Kush, Aksum and Swahili city-states show advanced African civilisations before European contact",
              ),
              finalAnswer:
                "Kush (pyramids, iron), Aksum (monuments) and the Swahili city-states (international trade) prove Africa had advanced civilisations before European contact",
              steps: [
                s(
                  "Give at least two examples of advanced African civilisations",
                  "Provide evidence.",
                  "M1",
                ),
                s(
                  "Show they existed before significant European contact",
                  "Link evidence to the claim.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "human-diversity-and-interpersonal-relationships",
      title: "Human Diversity and Interpersonal Relationships",
      description:
        "Appreciate Kenya's diversity and build respectful relationships with people who are different from you.",
      concepts: [
        makeConcept({
          slug: "diversity-and-interpersonal-relationships",
          title: "Diversity and interpersonal relationships",
          summary:
            "Explain what diversity is, give examples from Kenya and describe respectful ways to relate to people who are different.",
          lesson: {
            objectives: [
              "Define diversity and identify its forms in Kenya",
              "Explain why diversity is a strength",
              "Describe respectful behaviour towards people who are different",
            ],
            explanation: [
              "Diversity means difference. Kenya is one of the most diverse countries in the world: over 40 ethnic groups, many languages, several religions and a wide range of foods, dances, clothes and customs. Every learner in a classroom may come from a different background.",
              "Diversity is not a problem to solve; it is a resource. Different communities bring different knowledge — farming techniques, music, stories, medicines and skills. When people share these, everyone benefits. The National Cohesion and Integration Commission exists because leaders recognised that diversity strengthens Kenya only when people respect each other.",
              "Interpersonal relationships are the relationships between people: friendships, family ties, classroom relationships. Good relationships are built on respect, honesty, kindness, empathy (understanding how others feel) and good communication.",
              "Respecting diversity does not mean giving up your own culture. It means learning about others, avoiding stereotypes (fixed wrong ideas about groups), and treating every person as an individual. Mocking someone's language, food or customs hurts relationships and can cause conflict.",
            ],
            keyFacts: [
              {
                title: "Diversity",
                statement:
                  "Difference among people in ethnicity, language, religion, culture and other ways.",
              },
              {
                title: "Strength",
                statement:
                  "Different communities contribute different knowledge, skills and ideas.",
              },
              {
                title: "Respect",
                statement:
                  "Treating people as individuals and valuing their differences.",
              },
            ],
            workedExample: {
              problem:
                "A new learner joins your class and speaks a language most classmates do not understand. Describe two respectful ways to relate to her.",
              steps: [
                "Learn a few words of her language to welcome her.",
                "Invite her to share foods, songs or stories from her culture.",
                "Avoid mocking her accent or language.",
              ],
              answer:
                "Learn some of her language, invite her to share her culture, and never mock her accent or customs",
            },
            commonMistakes: [
              "Thinking diversity means one group is better than another",
              "Using stereotypes like 'all people from that region are the same'",
              "Forcing others to abandon their culture instead of respecting it",
            ],
            realLifeLink:
              "Kenyan musicians such as Bien and Sauti Sol blend languages and cultures, showing how diversity creates richer art and bigger audiences.",
            diagrams: [diversityTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Diversity",
              statement:
                "Difference among people in ethnicity, language, religion, culture and other ways.",
            },
            {
              kind: "property",
              title: "Strength in diversity",
              statement:
                "Different groups contribute different knowledge and skills that benefit everyone.",
            },
            {
              kind: "principle",
              title: "Respect",
              statement:
                "Treat each person as an individual; value differences rather than mocking them.",
            },
          ],
          questions: [
            vq({
              key: "ss7-div-1",
              difficulty: "foundation",
              prompt: "Diversity means:",
              answer: mcq(
                [
                  "Everyone being the same",
                  "Differences among people in ethnicity, language, religion and culture",
                  "Only differences in height and age",
                  "Having many people in one place",
                ],
                1,
              ),
              finalAnswer:
                "Differences among people in ethnicity, language, religion and culture",
              steps: [
                s(
                  "Diversity is difference among people",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-div-2",
              difficulty: "foundation",
              prompt: "Which of these is an example of diversity in Kenya?",
              answer: mcq(
                [
                  "All learners wearing the same uniform",
                  "Over 40 ethnic groups with different languages and cultures",
                  "One religion being practised by everyone",
                  "Everyone eating the same food daily",
                ],
                1,
              ),
              finalAnswer:
                "Over 40 ethnic groups with different languages and cultures",
              steps: [
                s(
                  "Many ethnic groups, languages and religions is diversity",
                  "Match the example.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-div-3",
              difficulty: "standard",
              prompt:
                "Explain why diversity is a strength rather than a weakness for Kenya.",
              answer: text(
                "different communities bring different knowledge, skills, foods, music and ideas which benefit everyone when shared",
                "diversity adds many skills and ideas that enrich society",
              ),
              finalAnswer:
                "Diversity is a strength because different communities contribute different knowledge, skills and ideas that benefit everyone",
              steps: [
                s(
                  "Identify the resources diversity brings",
                  "Name skills, knowledge or culture.",
                  "M1",
                ),
                s(
                  "Explain that sharing them benefits everyone",
                  "Link to benefit.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-div-4",
              difficulty: "standard",
              prompt:
                "A classmate keeps mocking your friend's accent. Explain why this behaviour damages interpersonal relationships.",
              answer: text(
                "mocking hurts feelings, makes the friend feel unwelcome and can turn a small joke into a serious conflict",
                "it hurts feelings and creates conflict",
              ),
              finalAnswer:
                "Mocking hurts feelings, makes the person feel unwelcome and can escalate into conflict",
              steps: [
                s(
                  "Identify the emotional harm",
                  "Explain hurt feelings.",
                  "B1",
                ),
                s(
                  "Link it to damaged trust or conflict",
                  "Show the relationship impact.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-div-5",
              difficulty: "advanced",
              prompt:
                "Some people say: 'To have peace, everyone should speak one language and practise one culture.' Discuss this statement with reference to Kenya's diversity.",
              answer: text(
                "the statement ignores that Kenya's strength comes from its many cultures; peace comes from respect and understanding between groups, not from forcing everyone to be the same; Kiswahili and English already unite Kenyans without erasing diversity",
                "peace is built on respect between different groups, not uniformity; unity does not require sameness",
              ),
              finalAnswer:
                "Peace requires respect between different groups, not uniformity; Kenya's unity is built on shared citizenship while respecting diversity",
              steps: [
                s(
                  "Challenge the assumption that sameness creates peace",
                  "Critique the statement.",
                  "M1",
                ),
                s(
                  "Argue that respect and shared citizenship unite a diverse nation",
                  "Give the counter-argument.",
                  "A1",
                ),
              ],
              notes: [
                "Accept well-argued answers that recognise both sides of the debate.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "peace-and-conflict-resolution",
          title: "Peace and conflict resolution",
          summary:
            "Identify causes of conflict and use peaceful steps to resolve disagreements.",
          lesson: {
            objectives: [
              "Define conflict and name its common causes",
              "Explain why peaceful resolution is better than fighting",
              "Apply steps to resolve a conflict in school or at home",
            ],
            explanation: [
              "Conflict is a disagreement or struggle between people. It is normal in any community — two friends disagreeing about a game, siblings fighting over chores, or communities disputing land. Conflict itself is not bad; how people handle it matters.",
              "Common causes of conflict include competition for limited resources (land, water, money), misunderstanding or rumour, different opinions, and unmet needs such as feeling ignored or treated unfairly. Many conflicts start small but grow when people refuse to talk.",
              "Peaceful resolution follows clear steps: stay calm, listen to the other side, say how you feel honestly, find a fair solution together and then forgive and move on. Fighting or using insults may feel satisfying for a moment but damages trust and can lead to violence.",
              "Mediators and elders in Kenyan communities have used these steps for generations — sitting under a tree to talk until agreement is reached. Schools teach conflict resolution because learners who can solve disagreements peacefully become adults who build a peaceful nation.",
            ],
            keyFacts: [
              {
                title: "Conflict",
                statement: "A disagreement or struggle between people.",
              },
              {
                title: "Causes",
                statement:
                  "Competition for resources, misunderstanding, different opinions and unmet needs.",
              },
              {
                title: "Peaceful steps",
                statement:
                  "Stay calm, listen, speak honestly, find a solution, forgive.",
              },
            ],
            workedExample: {
              problem:
                "Two friends fight over who should water the school garden. Apply the steps of peaceful resolution.",
              steps: [
                "Both stay calm instead of shouting.",
                "Each listens to why the other feels it is their turn.",
                "They speak honestly: 'I feel it is unfair because I did it yesterday.'",
                "They agree a fair rota: one waters on Monday/Wednesday/Friday, the other Tuesday/Thursday.",
                "They shake hands and drop the grudge.",
              ],
              answer: "Agree a fair watering rota and forgive each other",
            },
            commonMistakes: [
              "Responding to conflict with insults or violence instead of talking",
              "Refusing to listen because you are sure you are right",
              "Letting small disagreements grow by gossiping instead of resolving them directly",
            ],
            realLifeLink:
              "The truth and reconciliation processes after Kenya's 2007–2008 post-election violence showed how communities can heal through dialogue, apologies and agreed ways forward.",
            diagrams: [conflictFlow, conflictFlowMissing, causesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Conflict",
              statement: "A disagreement or struggle between people.",
            },
            {
              kind: "property",
              title: "Causes",
              statement:
                "Conflicts often arise from competition for resources, misunderstanding, different opinions or unmet needs.",
            },
            {
              kind: "principle",
              title: "Peaceful resolution",
              statement:
                "Stay calm, listen, speak honestly, find a fair solution and forgive.",
            },
          ],
          questions: [
            vq({
              key: "ss7-conf-1",
              difficulty: "foundation",
              prompt: "A conflict is:",
              answer: mcq(
                [
                  "Always a sign of hatred",
                  "A disagreement or struggle between people",
                  "Only a fight with weapons",
                  "Something that can never be resolved",
                ],
                1,
              ),
              finalAnswer: "A disagreement or struggle between people",
              steps: [
                s(
                  "Conflict is a disagreement between people",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-conf-2",
              difficulty: "foundation",
              prompt: "Which of the following is a common cause of conflict?",
              answer: mcq(
                [
                  "People listening to each other",
                  "Competition for limited resources such as land or water",
                  "Everyone sharing fairly",
                  "Saying sorry after a mistake",
                ],
                1,
              ),
              finalAnswer:
                "Competition for limited resources such as land or water",
              steps: [
                s(
                  "Competition for resources is a listed cause",
                  "Recall the causes.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-conf-3",
              difficulty: "standard",
              prompt:
                "Complete the missing step in resolving a conflict peacefully.",
              diagram: conflictFlowMissing,
              answer: text(
                "say your side",
                "say how you feel",
                "express your feelings",
                "talk honestly",
              ),
              finalAnswer: "Say your side / express how you feel honestly",
              steps: [
                s(
                  "After listening, each person explains their feelings honestly",
                  "Recall the steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-conf-4",
              difficulty: "standard",
              prompt:
                "Two brothers fight daily over whose turn it is to wash dishes. Explain how they can resolve the conflict peacefully.",
              answer: text(
                "agree a fair rota or share the task, discuss it calmly and honestly, and forgive each other",
                "make a fair arrangement such as a rota and communicate calmly",
              ),
              finalAnswer:
                "Agree a fair rota or share the task through calm, honest discussion",
              steps: [
                s(
                  "Propose a fair arrangement such as a rota",
                  "Give a practical solution.",
                  "M1",
                ),
                s(
                  "Resolve through calm communication, not fighting",
                  "Apply peaceful steps.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-conf-5",
              difficulty: "advanced",
              prompt:
                "A rumour spreads in class that your friend cheated in a test. She is angry and wants to fight the person who started it. Describe how she could resolve this peacefully instead.",
              answer: text(
                "stay calm, find out the truth directly, speak honestly with the person, avoid fighting or spreading more rumours, and if needed involve a teacher",
                "verify the truth, talk calmly with the person involved and involve a teacher if needed",
              ),
              finalAnswer:
                "Stay calm, verify the rumour, talk honestly with the person involved and involve a teacher if the conflict continues",
              steps: [
                s(
                  "Choose calm verification over fighting or rumour",
                  "Apply the calm and listening steps.",
                  "M1",
                ),
                s(
                  "Use honest dialogue and adult help if needed",
                  "Apply the solution and escalation steps.",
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
