import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 History and Citizenship.
 * Strand: History and Citizenship — African history and civic responsibility. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const kingdomsTable = table(
  ["Kingdom / Empire", "Region", "Known for"],
  [
    [
      "Kingdom of Kush",
      "Nubia (Sudan)",
      "Gold, ironworking, pyramids at Meroë",
    ],
    ["Aksum", "Ethiopia/Eritrea", "Stone monuments, trade, Ge'ez script"],
    [
      "Mali Empire",
      "West Africa",
      "Wealth of Mansa Musa, Timbuktu scholarship",
    ],
    ["Great Zimbabwe", "Southern Africa", "Stone ruins, gold trade"],
    ["Buganda", "Uganda", "Centralised kingdom, kabaka system"],
  ],
  "Pre-colonial African kingdoms",
);

const rightsTable = table(
  ["Right / Responsibility", "Example"],
  [
    ["Right to education", "Access to free basic education"],
    ["Right to health", "Access to healthcare services"],
    ["Right to vote", "Participate in elections"],
    ["Responsibility to obey laws", "Pay taxes, respect property"],
    ["Responsibility to community", "Volunteer, keep environment clean"],
  ],
  "Rights and responsibilities of citizens",
);

/* ------------------------------------------------------------------ */
/* Strand: History and Citizenship                                      */
/* ------------------------------------------------------------------ */

export const historyCitizenship11: StrandSeed = {
  slug: "history-and-citizenship",
  title: "History and Citizenship",
  subStrands: [
    {
      slug: "pre-colonial-african-kingdoms",
      title: "Pre-colonial African Kingdoms",
      description:
        "Study major pre-colonial African kingdoms and their achievements.",
      concepts: [
        makeConcept({
          slug: "major-pre-colonial-african-kingdoms",
          title: "Major pre-colonial African kingdoms",
          summary:
            "Describe the achievements of kingdoms such as Kush, Aksum, Mali and Great Zimbabwe.",
          lesson: {
            objectives: [
              "Name major pre-colonial African kingdoms",
              "Describe their economic, political and cultural achievements",
              "Explain their significance in African history",
            ],
            explanation: [
              "Before European colonisation, Africa had powerful kingdoms and empires with sophisticated political systems, trade networks and cultural achievements. These civilisations demonstrate that Africa had rich history independent of external influence.",
              "The Kingdom of Kush in Nubia (modern Sudan) was famous for gold, ironworking and the pyramids of Meroë. Aksum in Ethiopia/Eritrea built stone obelisks and traded with Rome, India and Arabia. The Mali Empire in West Africa was renowned for the wealth of Mansa Musa and the scholarly city of Timbuktu.",
              "Great Zimbabwe in southern Africa had impressive stone ruins and controlled gold trade routes. Buganda in Uganda had a centralised kingdom with the kabaka system. These kingdoms had armies, taxation systems, law codes and diplomatic relations.",
              "Studying these kingdoms counters the myth that Africa had no history before colonisation. It also helps learners appreciate African achievements in governance, trade, architecture and scholarship.",
            ],
            keyFacts: [
              {
                title: "Kush",
                statement:
                  "Nubian kingdom known for gold, iron and pyramids at Meroë.",
              },
              {
                title: "Aksum",
                statement:
                  "Ethiopian kingdom known for stone monuments and trade.",
              },
              {
                title: "Mali",
                statement:
                  "West African empire famous for Mansa Musa and Timbuktu.",
              },
              {
                title: "Great Zimbabwe",
                statement:
                  "Southern African kingdom with stone ruins and gold trade.",
              },
            ],
            workedExample: {
              problem: "Name two achievements of the Kingdom of Kush.",
              steps: [
                "Kush was known for gold mining and ironworking.",
                "It built pyramids at Meroë and traded extensively.",
              ],
              answer: "Gold/ironworking and pyramids at Meroë",
            },
            commonMistakes: [
              "Thinking Africa had no organised states before colonisation",
              "Confusing the location of kingdoms — Kush was in Nubia, not Egypt",
              "Ignoring cultural achievements like architecture and scholarship",
            ],
            realLifeLink:
              "The ruins of Great Zimbabwe and the obelisks of Aksum are UNESCO World Heritage sites, attracting tourists and scholars from around the world.",
            diagrams: [kingdomsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Pre-colonial kingdom",
              statement:
                "An African state with organised governance before European colonisation.",
            },
            {
              kind: "property",
              title: "Achievements",
              statement:
                "Political organisation, trade, architecture and scholarship.",
            },
          ],
          questions: [
            vq({
              key: "hist11-af-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Kingdom", "Known for"],
                [
                  ["Kush", "Gold and pyramids"],
                  ["Aksum", "Stone monuments"],
                  ["Mali", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Pyramids at Meroë",
                  "Wealth of Mansa Musa and Timbuktu scholarship",
                  "Stone ruins in Zimbabwe",
                  "Kabaka system",
                ],
                1,
              ),
              finalAnswer: "Wealth of Mansa Musa and Timbuktu scholarship",
              steps: [
                s(
                  "Mali is famous for Mansa Musa and Timbuktu",
                  "Recall the kingdom's achievements.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hist11-af-2",
              difficulty: "foundation",
              prompt:
                "Which kingdom built the stone ruins known as Great Zimbabwe?",
              answer: mcq(
                ["Kush", "Aksum", "Great Zimbabwe kingdom", "Buganda"],
                2,
              ),
              finalAnswer: "Great Zimbabwe kingdom",
              steps: [
                s(
                  "Great Zimbabwe ruins are in southern Africa",
                  "Recall the site.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hist11-af-3",
              difficulty: "standard",
              prompt: "Describe two achievements of the Kingdom of Kush.",
              answer: text(
                "gold mining and ironworking; pyramids at Meroë; extensive trade",
                "gold, iron, pyramids, trade",
              ),
              finalAnswer: "Gold/ironworking and pyramids at Meroë",
              steps: [
                s("Name one achievement", "Gold or iron.", "B1"),
                s("Name another", "Pyramids or trade.", "B1"),
              ],
            }),
            vq({
              key: "hist11-af-4",
              difficulty: "standard",
              prompt:
                "Explain why studying pre-colonial African kingdoms is important.",
              answer: text(
                "it counters the myth that Africa had no history before colonisation and highlights African achievements in governance, trade and culture",
                "shows Africa had rich history and achievements",
              ),
              finalAnswer:
                "It demonstrates Africa had organised states and achievements before colonisation",
              steps: [
                s(
                  "State the myth being challenged",
                  "No history before colonisation.",
                  "M1",
                ),
                s(
                  "Give the significance",
                  "Achievements in governance/trade/culture.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "hist11-af-5",
              difficulty: "advanced",
              prompt: "Compare the economic foundations of Kush and Mali.",
              answer: text(
                "Kush relied on gold, ironworking and Nile trade; Mali relied on gold and salt trade across the Sahara, especially through Timbuktu",
                "Kush: gold/iron/Nile trade; Mali: gold/salt/Sahara trade",
              ),
              finalAnswer:
                "Kush thrived on gold, iron and Nile trade; Mali on gold and salt trade via Sahara routes",
              steps: [
                s("Describe Kush's economy", "Gold, iron, Nile.", "M1"),
                s("Describe Mali's economy", "Gold, salt, Sahara.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "citizenship-and-constitutional-rights",
      title: "Citizenship and Constitutional Rights",
      description:
        "Understand the rights and responsibilities of citizens under the Kenyan Constitution.",
      concepts: [
        makeConcept({
          slug: "rights-and-responsibilities-of-citizens",
          title: "Rights and responsibilities of citizens",
          summary:
            "Identify constitutional rights and explain citizens' responsibilities in a democracy.",
          lesson: {
            objectives: [
              "Define citizenship and constitutional rights",
              "List key rights of Kenyan citizens",
              "Explain responsibilities that accompany rights",
            ],
            explanation: [
              "Citizenship is the status of being a legal member of a country with rights and duties. The Kenyan Constitution (2010) guarantees fundamental rights and freedoms to all citizens, including the right to life, dignity, equality, education, health and political participation.",
              "Rights are entitlements that the state must protect. The Bill of Rights in Chapter Four of the Constitution lists these. For example, every citizen has the right to education, the right to vote in elections, and the right to freedom of expression and association.",
              "Rights come with responsibilities. Citizens must obey the law, pay taxes, respect the rights of others, participate in community development and defend the country when called upon. Freedom of expression does not include hate speech or incitement to violence.",
              "Active citizenship means not just enjoying rights but also fulfilling duties: voting, volunteering, keeping the environment clean, paying taxes honestly and reporting corruption. A democracy works only when citizens are both rights-conscious and responsible.",
            ],
            keyFacts: [
              {
                title: "Citizenship",
                statement:
                  "Legal membership of a country with rights and duties.",
              },
              {
                title: "Bill of Rights",
                statement:
                  "Chapter Four of the Constitution listing fundamental rights.",
              },
              {
                title: "Right to vote",
                statement: "Citizens can participate in elections.",
              },
              {
                title: "Responsibility",
                statement:
                  "Obey laws, pay taxes, respect others, participate in community.",
              },
            ],
            workedExample: {
              problem:
                "A citizen refuses to pay taxes, claiming taxes are unfair. Explain why this is wrong.",
              steps: [
                "Paying taxes is a constitutional responsibility.",
                "Taxes fund public services like roads, schools and hospitals.",
                "Refusing to pay is illegal and harms the community.",
              ],
              answer:
                "Taxes are a legal duty that funds public services; refusal is unlawful",
            },
            commonMistakes: [
              "Thinking rights are absolute — they must be balanced with responsibilities",
              "Confusing freedom of expression with permission to spread hate speech",
              "Believing citizenship only means voting — it includes many duties",
            ],
            realLifeLink:
              "Kenya's Independent Electoral and Boundaries Commission (IEBC) conducts elections where citizens exercise their right to vote and choose leaders.",
            diagrams: [rightsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Citizenship",
              statement:
                "Legal membership of a country with rights and duties.",
            },
            {
              kind: "property",
              title: "Bill of Rights",
              statement:
                "Constitutional guarantee of fundamental rights and freedoms.",
            },
            {
              kind: "principle",
              title: "Rights and duties",
              statement:
                "Rights must be balanced with responsibilities such as obeying laws and paying taxes.",
            },
          ],
          questions: [
            vq({
              key: "hist11-cit-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Right/Responsibility", "Example"],
                [
                  ["Right to education", "Free basic education"],
                  ["Right to vote", "Participate in elections"],
                  ["Responsibility", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Ignore laws",
                  "Obey laws and pay taxes",
                  "Avoid community work",
                  "Criticise leaders without facts",
                ],
                1,
              ),
              finalAnswer: "Obey laws and pay taxes",
              steps: [
                s(
                  "Responsibilities include obeying laws and paying taxes",
                  "Recall citizen duties.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hist11-cit-2",
              difficulty: "foundation",
              prompt:
                "The Bill of Rights is found in which part of the Kenyan Constitution?",
              answer: mcq(
                [
                  "Chapter One",
                  "Chapter Four",
                  "Chapter Ten",
                  "Chapter Twenty",
                ],
                1,
              ),
              finalAnswer: "Chapter Four",
              steps: [
                s(
                  "Bill of Rights is Chapter Four",
                  "Recall the Constitution structure.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hist11-cit-3",
              difficulty: "standard",
              prompt:
                "Explain why rights must be balanced with responsibilities.",
              answer: text(
                "rights allow citizens to enjoy freedoms, but responsibilities ensure those freedoms do not harm others; a democracy needs both",
                "rights need responsibilities to protect others and maintain order",
              ),
              finalAnswer:
                "Rights must be balanced with responsibilities so freedoms do not harm others and society functions",
              steps: [
                s(
                  "Explain the purpose of rights",
                  "Freedoms and entitlements.",
                  "M1",
                ),
                s(
                  "Explain the need for responsibilities",
                  "Protect others and order.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "hist11-cit-4",
              difficulty: "standard",
              prompt: "Name two responsibilities of a Kenyan citizen.",
              answer: text(
                "obey the law and pay taxes; also respect others' rights, participate in community, defend the country",
                "obey laws, pay taxes, respect others, participate",
              ),
              finalAnswer:
                "Obey laws, pay taxes, respect others' rights, participate in community",
              steps: [
                s("Name one responsibility", "Any valid duty.", "B1"),
                s("Name another", "Any second valid duty.", "B1"),
              ],
            }),
            vq({
              key: "hist11-cit-5",
              difficulty: "advanced",
              prompt:
                "A student says: 'I have the right to say whatever I want, so I can insult my teacher online.' Evaluate this statement using the concept of rights and responsibilities.",
              answer: text(
                "freedom of expression is a right but not absolute; it does not protect hate speech, defamation or harassment; the student has a responsibility to respect others' dignity",
                "right is not absolute; must respect others' dignity",
              ),
              finalAnswer:
                "Freedom of expression is limited; insults and harassment violate others' rights and are irresponsible",
              steps: [
                s(
                  "Acknowledge the right to expression",
                  "It is a constitutional right.",
                  "M1",
                ),
                s(
                  "Explain its limits",
                  "No hate speech, defamation, harassment.",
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
