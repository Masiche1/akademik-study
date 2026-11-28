import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 History and Citizenship, Strand 1: Themes in Kenyan History
 * and Citizenship. Sub-strands: Introduction to History and Citizenship;
 * Linguistic Groups in Kenya; Establishment of Colonial Rule. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const sourcesTable = table(
  ["Source type", "What it is", "Examples"],
  [
    [
      "Primary source",
      "Created at the time of the event by people who witnessed or took part in it",
      "Letters, photographs, official records, artefacts",
    ],
    [
      "Secondary source",
      "Created later by someone who studies earlier evidence",
      "History textbooks, documentaries, museum exhibitions",
    ],
    [
      "Oral tradition",
      "Stories and knowledge passed down by word of mouth",
      "Kalenjin tales of origin, Gikuyu creation stories",
    ],
  ],
  "Sources of historical evidence",
);

const rightsDutiesTable = table(
  ["Rights", "Duties and responsibilities"],
  [
    ["Right to life", "Respect the lives of others"],
    ["Right to education", "Take part in learning and value education"],
    ["Right to vote", "Register and vote in elections"],
    ["Freedom of expression", "Speak responsibly and respect others' views"],
    ["Right to own property", "Pay taxes and respect others' property"],
  ],
  "Rights and duties of a Kenyan citizen",
);

const groupsTable = table(
  ["Linguistic group", "Language family", "Examples", "Main regions"],
  [
    [
      "Bantu",
      "Bantu (Niger-Congo)",
      "Kikuyu, Luhya, Kisii, Kamba, Meru",
      "Central, Western, Coast, Eastern highlands",
    ],
    [
      "Nilotic",
      "Nilotic (Nilo-Saharan)",
      "Luo, Kalenjin, Maasai, Turkana",
      "Nyanza, Rift Valley, North Eastern",
    ],
    [
      "Cushitic",
      "Cushitic (Afro-Asiatic)",
      "Somali, Rendille, Borana (Oromo)",
      "North Eastern and parts of Coast",
    ],
  ],
  "Major linguistic groups in Kenya",
);

const colonialFlow = flow(
  "How colonial rule was established in Kenya",
  [
    [
      "1884-85 Berlin Conference",
      "European powers divided Africa among themselves without consulting Africans.",
    ],
    [
      "1888 Imperial British East Africa Company",
      "A private company administered the interior for Britain.",
    ],
    [
      "1895 British East Africa Protectorate",
      "Britain took direct control of the territory.",
    ],
    [
      "1920 Kenya Colony",
      "Kenya became a formal colony; white settlers were given land in the White Highlands.",
    ],
    [
      "Resistance and independence",
      "Kenyans resisted colonial rule; independence was achieved in 1963.",
    ],
  ],
  {
    caption:
      "Colonial rule in Kenya grew from company control to a formal colony within about 35 years.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Themes in Kenyan History and Citizenship                     */
/* ------------------------------------------------------------------ */

export const kenyanHistory: StrandSeed = {
  slug: "themes-in-kenyan-history-and-citizenship",
  title: "Themes in Kenyan History and Citizenship",
  subStrands: [
    {
      slug: "introduction-to-history-and-citizenship",
      title: "Introduction to History and Citizenship",
      description:
        "Understand what history is, the sources historians use, and what citizenship means for a Kenyan.",
      concepts: [
        makeConcept({
          slug: "meaning-of-history-and-citizenship",
          title: "The meaning of history and citizenship",
          summary:
            "Define history and its sources, and explain citizenship, rights, duties and national values in Kenya.",
          lesson: {
            objectives: [
              "Define history and identify its sources",
              "Explain why studying history matters",
              "Define citizenship and list the rights and duties of a Kenyan citizen",
            ],
            explanation: [
              "History is the study of past events, the people involved and the reasons things happened. Historians do not simply memorise dates — they ask questions like 'why did this happen?', 'what evidence supports it?' and 'what can we learn from it?' Understanding history helps us understand the present: many of today's institutions, boundaries and conflicts have roots in the past.",
              "Historians rely on sources of evidence. Primary sources are created at the time of the event by people who witnessed or took part in it — letters, photographs, official records, artefacts and oral accounts. Secondary sources are created later by people who study earlier evidence — textbooks, documentaries and museum displays. Oral tradition, such as creation stories and tales of origin, is a vital source for societies that did not keep written records.",
              "Citizenship means membership of a state, carrying both rights and duties. A Kenyan citizen has rights such as the right to life, education, vote and own property — protected by the Constitution of Kenya 2010, the supreme law of the land. Rights come with responsibilities: citizens must obey the law, pay taxes, respect others' rights, take part in community development and vote in elections. Good citizenship also means practising national values such as patriotism, unity, integrity, tolerance and social justice.",
              "Studying history and citizenship together shows how the two connect. History explains how Kenya became the country it is — the communities that lived here, the impact of colonial rule and the struggle for independence. Citizenship asks what we owe that country today. An informed citizen who knows where Kenya came from is better placed to participate in building its future.",
            ],
            keyFacts: [
              {
                title: "History",
                statement:
                  "The study of past events, the people involved and the reasons things happened.",
              },
              {
                title: "Primary source",
                statement:
                  "Evidence created at the time of the event by eyewitnesses or participants.",
              },
              {
                title: "Citizenship",
                statement: "Membership of a state, carrying rights and duties.",
              },
              {
                title: "Constitution",
                statement:
                  "The supreme law of Kenya; the 2010 Constitution guarantees citizens' rights.",
              },
            ],
            workedExample: {
              problem:
                "A student finds a letter written by a freedom fighter in 1952, and a history textbook published in 2020. Classify each as a primary or secondary source.",
              steps: [
                "The 1952 letter was created at the time of the events by someone directly involved — a primary source.",
                "The 2020 textbook was written later by someone studying earlier evidence — a secondary source.",
              ],
              answer:
                "The letter is a primary source; the textbook is a secondary source.",
            },
            commonMistakes: [
              "Thinking history is only about memorising dates and names",
              "Confusing primary sources (created at the time) with secondary sources (written later)",
              "Believing rights come without responsibilities — every right has a matching duty",
              "Thinking oral traditions are unreliable — they are important sources where written records are absent",
            ],
            realLifeLink:
              "The 2010 Constitution is Kenya's highest law. It guarantees rights like education and health care, which is why the government builds schools and clinics — and it also lists duties like paying taxes and obeying the law.",
            diagrams: [sourcesTable, rightsDutiesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "History",
              statement:
                "The study of past events and the reasons things happened.",
            },
            {
              kind: "definition",
              title: "Primary source",
              statement:
                "Evidence created at the time of an event by eyewitnesses or participants.",
            },
            {
              kind: "definition",
              title: "Citizenship",
              statement: "Membership of a state, with rights and duties.",
            },
            {
              kind: "law",
              title: "Supreme law",
              statement:
                "The Constitution of Kenya 2010 is the supreme law of the land.",
            },
          ],
          questions: [
            vq({
              key: "hc10-intro-1",
              difficulty: "foundation",
              prompt: "Which of the following best defines history?",
              answer: mcq(
                [
                  "The study of future events",
                  "The study of past events and the reasons things happened",
                  "The study of geography only",
                  "A list of important dates",
                ],
                1,
              ),
              finalAnswer:
                "The study of past events and the reasons things happened",
              steps: [
                s(
                  "History studies the past and explains why events happened",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-intro-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Source", "Example"],
                [
                  ["Primary source", "A photograph taken in 1963"],
                  ["Secondary source", "?"],
                ],
              ),
              answer: mcq(
                [
                  "A diary written during the event",
                  "A history textbook published in 2020",
                  "An official record from the time",
                  "An artefact found at a dig",
                ],
                1,
              ),
              finalAnswer: "A history textbook published in 2020",
              steps: [
                s(
                  "A textbook written later is a secondary source",
                  "Recall the source types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-intro-3",
              difficulty: "standard",
              prompt:
                "Explain what is meant by citizenship, giving one right and one duty of a Kenyan citizen.",
              answer: text(
                "citizenship is membership of a state with rights and duties; e.g. the right to education comes with the duty to learn, or the right to vote comes with the duty to register and vote",
                "membership of a state; a right such as education with a matching duty",
              ),
              finalAnswer:
                "Citizenship is membership of a state carrying rights and duties — e.g. right to education, duty to learn",
              steps: [
                s(
                  "Define citizenship correctly",
                  "Membership with rights and duties.",
                  "M1",
                ),
                s(
                  "Give one correct right and one matching duty",
                  "Right/duty pair.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "hc10-intro-4",
              difficulty: "standard",
              prompt:
                "State two reasons why it is important for Kenyans to study history.",
              answer: text(
                "it helps us understand how present-day Kenya came to be and why things are the way they are; it teaches lessons from the past to avoid repeating mistakes",
                "understand the present through the past; learn lessons to shape the future",
              ),
              finalAnswer:
                "It explains the present and teaches lessons for the future",
              steps: [
                s(
                  "Link past events to understanding the present",
                  "Historical explanation.",
                  "B1",
                ),
                s(
                  "Mention learning lessons for the future",
                  "Application.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-intro-5",
              difficulty: "advanced",
              prompt:
                "Explain how the study of history and citizenship are connected, using Kenya's struggle for independence as an example.",
              answer: text(
                "history explains how Kenyans fought colonial rule and won independence in 1963, and citizenship explains what Kenyans owe that independent nation today — rights like voting and duties like national service and paying taxes",
                "history shows how independence was won; citizenship shows the rights and duties that come with it",
              ),
              finalAnswer:
                "History explains how Kenya gained independence; citizenship defines the rights and duties of the independent nation",
              steps: [
                s(
                  "Explain the historical side",
                  "Independence struggle 1963.",
                  "M1",
                ),
                s(
                  "Explain the citizenship side and link them",
                  "Rights and duties of citizens.",
                  "A1",
                ),
              ],
              notes: [
                "Award marks for any clear link between past struggle and present civic duties.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "linguistic-groups-in-kenya",
      title: "Linguistic Groups in Kenya",
      description:
        "Identify the major linguistic groups of Kenya, their language families and their contribution to national identity.",
      concepts: [
        makeConcept({
          slug: "major-linguistic-groups-in-kenya",
          title: "Major linguistic groups in Kenya",
          summary:
            "Describe the Bantu, Nilotic and Cushitic language families, give examples and explain how languages shape Kenyan identity.",
          lesson: {
            objectives: [
              "Identify the major linguistic groups in Kenya",
              "Match groups to their language families and regions",
              "Explain how languages contribute to national integration",
            ],
            explanation: [
              "Kenya is home to more than 40 ethnic communities, each with its own language or dialect. Linguists group these languages into families based on shared origins. The Bantu family is the largest — spoken by the majority of Kenyans, including the Kikuyu, Luhya, Kisii, Kamba, Meru and Mijikenda communities. Bantu languages are also spoken across much of East, Central and Southern Africa.",
              "The Nilotic family includes the Luo, Kalenjin (Nandi, Kipsigis, Keiyo), Maasai and Turkana communities, concentrated in Nyanza and the Rift Valley. The Cushitic family includes Somali, Rendille and Borana (Oromo) speakers, mainly in North Eastern Kenya and parts of the Coast. Smaller communities speak languages from Asian and European families.",
              "Languages are more than tools of communication — they carry culture, history and identity. Proverb, song and story in a community's language preserve its wisdom. Kenya manages this diversity through national languages: Kiswahili, spoken widely as a lingua franca and adopted as the national language, and English, the official language of government, education and business. Together they allow Kenyans from different communities to communicate.",
              "This diversity is a strength, but it can also divide. Historical events and politics have sometimes been used to favour some communities over others, feeding ethnic tension. National integration means building a shared Kenyan identity that respects every community's language and culture while uniting all under one nation. Government policies, national symbols and inter-community programmes all work toward this goal.",
            ],
            keyFacts: [
              {
                title: "Bantu",
                statement:
                  "Largest family: Kikuyu, Luhya, Kisii, Kamba, Meru and others.",
              },
              {
                title: "Nilotic",
                statement:
                  "Luo, Kalenjin, Maasai, Turkana — mainly Nyanza and Rift Valley.",
              },
              {
                title: "Cushitic",
                statement:
                  "Somali, Rendille, Borana — mainly North Eastern and parts of the Coast.",
              },
              {
                title: "National languages",
                statement:
                  "Kiswahili is the national language; English is the official language.",
              },
            ],
            workedExample: {
              problem:
                "The Nandi community of the Rift Valley speaks Kalenjin. To which major linguistic group and language family does Kalenjin belong?",
              steps: [
                "Kalenjin is one of the Nilotic communities of Kenya.",
                "Nilotic languages belong to the Nilotic branch of the Nilo-Saharan family.",
              ],
              answer:
                "Kalenjin belongs to the Nilotic linguistic group, in the Nilotic (Nilo-Saharan) language family.",
            },
            commonMistakes: [
              "Confusing ethnic groups with language families — one family contains many groups",
              "Saying Kenya has only three languages — it has over 40 community languages",
              "Thinking English is the national language — Kiswahili is the national language; English is the official language",
              "Believing linguistic diversity is only a problem — it is also a cultural strength",
            ],
            realLifeLink:
              "When Kenyans from different counties meet in Nairobi, Kiswahili lets them talk easily. That is why it was chosen as the national language — it unites people who speak dozens of different home languages.",
            diagrams: [groupsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Language family",
              statement:
                "A group of related languages sharing a common origin.",
            },
            {
              kind: "property",
              title: "Bantu",
              statement:
                "The largest linguistic family in Kenya: Kikuyu, Luhya, Kisii, Kamba, Meru.",
            },
            {
              kind: "property",
              title: "Nilotic",
              statement:
                "Luo, Kalenjin, Maasai, Turkana — mainly Nyanza and Rift Valley.",
            },
            {
              kind: "property",
              title: "Cushitic",
              statement:
                "Somali, Rendille, Borana — mainly North Eastern Kenya.",
            },
          ],
          questions: [
            vq({
              key: "hc10-lang-1",
              difficulty: "foundation",
              prompt:
                "Which of the following is the largest linguistic group in Kenya?",
              answer: mcq(["Nilotic", "Cushitic", "Bantu", "Asian"], 2),
              finalAnswer: "Bantu",
              steps: [
                s(
                  "Bantu is spoken by the majority of Kenyans",
                  "Recall the families.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-lang-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Community", "Linguistic group"],
                [
                  ["Luo", "Nilotic"],
                  ["Kikuyu", "?"],
                  ["Somali", "Cushitic"],
                ],
              ),
              answer: mcq(["Nilotic", "Cushitic", "Bantu", "European"], 2),
              finalAnswer: "Bantu",
              steps: [
                s(
                  "Kikuyu is a Bantu community",
                  "Match community to group.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-lang-3",
              difficulty: "standard",
              prompt:
                "Name two communities that belong to the Nilotic linguistic group and state where they are mainly found in Kenya.",
              answer: text(
                "e.g. Luo and Kalenjin (or Maasai, Turkana), found mainly in Nyanza and the Rift Valley",
                "any two of Luo, Kalenjin, Maasai, Turkana in Nyanza/Rift Valley",
              ),
              finalAnswer:
                "Two Nilotic communities, e.g. Luo and Kalenjin, found mainly in Nyanza and the Rift Valley",
              steps: [
                s(
                  "Name two correct Nilotic communities",
                  "Recall examples.",
                  "B1",
                ),
                s(
                  "State their main regions correctly",
                  "Nyanza/Rift Valley.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-lang-4",
              difficulty: "standard",
              prompt:
                "Explain why Kiswahili is important for national integration in Kenya.",
              answer: text(
                "Kiswahili is the national language spoken widely across Kenya, so people from different linguistic communities can communicate with each other and build a shared national identity",
                "it lets Kenyans from different language communities communicate as one nation",
              ),
              finalAnswer:
                "Kiswahili lets Kenyans from all language communities communicate, supporting national unity",
              steps: [
                s(
                  "Explain Kiswahili's role as a lingua franca",
                  "Widely spoken national language.",
                  "M1",
                ),
                s(
                  "Link it to national integration",
                  "Shared communication builds unity.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "hc10-lang-5",
              difficulty: "advanced",
              prompt:
                "Discuss how Kenya's linguistic diversity can be both a strength and a challenge to national integration.",
              answer: text(
                "strength: many languages preserve rich cultures, traditions and knowledge; challenge: differences can fuel ethnic suspicion and conflict, so policies promoting Kiswahili, inter-community dialogue and shared national identity are needed",
                "diversity preserves culture but can divide; national languages and integration policies help unite",
              ),
              finalAnswer:
                "Diversity preserves culture (strength) but can cause division (challenge); Kiswahili and integration policies help unify",
              steps: [
                s("Give a correct strength", "Cultural richness.", "M1"),
                s(
                  "Give a correct challenge and a solution",
                  "Division plus Kiswahili/integration.",
                  "A1",
                ),
              ],
              notes: ["Both sides must be addressed for full marks."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "establishment-of-colonial-rule",
      title: "Establishment of Colonial Rule",
      description:
        "Trace how European powers divided Africa, how Britain established colonial rule in Kenya, and how Kenyans resisted it.",
      concepts: [
        makeConcept({
          slug: "colonial-rule-in-kenya",
          title: "The establishment of colonial rule in Kenya",
          summary:
            "Describe the scramble for Africa, the stages of British control in Kenya, settler land alienation and African resistance.",
          lesson: {
            objectives: [
              "Explain the scramble for Africa and the Berlin Conference",
              "Outline the stages of British rule in Kenya from protectorate to colony",
              "Describe settler land alienation and African resistance to colonial rule",
            ],
            explanation: [
              "By the late 19th century, European powers were racing to claim African territory — the 'Scramble for Africa'. In 1884-85 the Berlin Conference divided Africa into zones of European influence without consulting or involving Africans. Britain gained influence along the East African coast, where Arab traders had long operated.",
              "British control of Kenya grew in stages. In 1888 the Imperial British East Africa Company, a private trading company, administered the interior. In 1895 the British government took over directly, declaring the British East Africa Protectorate. In 1920 Kenya became a formal colony. Colonial rule was exercised through a governor and a hierarchy of provincial and district officials, while chiefs were used to administer local populations.",
              "The colony was run largely for the benefit of white settlers, who were given fertile land in the so-called White Highlands. African communities were confined to reserves — the 'native reserves' — losing their best land. The Kipande system forced African men to carry identity documents restricting their movement. Labour was exploited on settler farms and in the railways, with low wages and harsh conditions.",
              "Kenyans resisted colonial rule throughout. Communities such as the Nandi fought under leaders like Koitalel arap Samoei against land loss and taxation. The Mau Mau uprising of the 1950s was the largest armed resistance, demanding land and freedom. Repression was severe, but resistance — combined with changing world politics — forced Britain to negotiate. Kenya became independent on 12 December 1963 under Prime Minister Jomo Kenyatta, and a republic in 1964.",
            ],
            keyFacts: [
              {
                title: "Berlin Conference",
                statement:
                  "1884-85; European powers divided Africa without consulting Africans.",
              },
              {
                title: "Protectorate",
                statement:
                  "1895: British government took direct control of Kenya.",
              },
              {
                title: "Colony",
                statement:
                  "1920: Kenya became a formal British colony; settlers got the White Highlands.",
              },
              {
                title: "Independence",
                statement: "12 December 1963; Kenya became a republic in 1964.",
              },
            ],
            workedExample: {
              problem:
                "Arrange these events in the correct order: (a) Kenya becomes a colony, (b) Berlin Conference, (c) British East Africa Protectorate declared, (d) Independence.",
              steps: [
                "Berlin Conference came first: 1884-85.",
                "Then the Protectorate in 1895, the Colony in 1920, and independence in 1963.",
              ],
              answer: "b, c, a, d",
            },
            commonMistakes: [
              "Confusing the Protectorate (1895) with the Colony (1920)",
              "Thinking colonialism benefited all Kenyans equally — it favoured settlers and extracted resources",
              "Forgetting that independence was achieved through both armed and political resistance",
              "Dating independence to 1964 — independence was 1963; 1964 was when Kenya became a republic",
            ],
            realLifeLink:
              "Many place names and institutions in Kenya today date from the colonial era — from Nairobi's railway history to county boundaries drawn by administrators. Understanding colonial rule explains why some regions developed faster than others.",
            diagrams: [colonialFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Berlin Conference",
              statement:
                "1884-85 divided Africa among European powers without African consent.",
            },
            {
              kind: "convention",
              title: "British East Africa Protectorate",
              statement: "Declared in 1895; direct British government control.",
            },
            {
              kind: "convention",
              title: "Kenya Colony",
              statement: "Established 1920; settler land alienation followed.",
            },
            {
              kind: "convention",
              title: "Independence",
              statement: "12 December 1963; republic declared 1964.",
            },
          ],
          questions: [
            vq({
              key: "hc10-col-1",
              difficulty: "foundation",
              prompt: "What was the Berlin Conference of 1884-85?",
              answer: mcq(
                [
                  "A meeting where African leaders chose their colonial powers",
                  "A conference where European powers divided Africa among themselves",
                  "The treaty that gave Kenya independence",
                  "A conference on the abolition of slavery",
                ],
                1,
              ),
              finalAnswer:
                "A conference where European powers divided Africa among themselves",
              steps: [
                s(
                  "Recall what the Berlin Conference decided",
                  "Scramble for Africa.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-col-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing step?",
              diagram: flow("Stages of British rule in Kenya", [
                [
                  "Imperial British East Africa Company",
                  "1888: private company administers the interior.",
                ],
                [
                  "British East Africa Protectorate",
                  "1895: British government takes direct control.",
                ],
                ["?", "1920: Kenya becomes a formal colony."],
              ]),
              answer: mcq(
                [
                  "Kenya Republic",
                  "Kenya Colony",
                  "British East Africa",
                  "Dominion of Kenya",
                ],
                1,
              ),
              finalAnswer: "Kenya Colony",
              steps: [
                s(
                  "In 1920 Kenya became the Kenya Colony",
                  "Recall the stage.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-col-3",
              difficulty: "standard",
              prompt:
                "State two ways in which white settlers benefited from colonial rule in Kenya.",
              answer: text(
                "they were given fertile land in the White Highlands while Africans were confined to reserves; they used cheap African labour on their farms",
                "land in the White Highlands and cheap African labour",
              ),
              finalAnswer:
                "Settlers got fertile White Highlands land and cheap African labour",
              steps: [
                s(
                  "State the land alienation",
                  "White Highlands vs native reserves.",
                  "B1",
                ),
                s(
                  "State the labour exploitation",
                  "Cheap labour on settler farms.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-col-4",
              difficulty: "standard",
              prompt:
                "Explain two methods Kenyans used to resist colonial rule.",
              answer: text(
                "armed resistance such as the Mau Mau uprising of the 1950s, and earlier community resistance like the Nandi wars; also political and labour resistance such as strikes and nationalist movements",
                "armed resistance (Mau Mau, Nandi) and political/labour resistance (strikes, nationalism)",
              ),
              finalAnswer:
                "Armed resistance (e.g. Mau Mau, Nandi) and political resistance (strikes, nationalist movements)",
              steps: [
                s(
                  "Give an armed resistance example",
                  "Mau Mau or Nandi.",
                  "B1",
                ),
                s(
                  "Give a political or labour resistance example",
                  "Strikes/nationalism.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "hc10-col-5",
              difficulty: "advanced",
              prompt:
                "Evaluate the effects of settler land alienation on African communities in colonial Kenya.",
              answer: text(
                "it forced Africans onto small, often infertile native reserves causing land shortages and poverty; it destroyed traditional farming systems; it created a landless labour force dependent on settler farms; and it planted grievances that fuelled resistance and later demands for land reform after independence",
                "land loss, reserves, poverty, labour dependency and lasting grievances",
              ),
              finalAnswer:
                "Land alienation confined Africans to small reserves, caused poverty and labour dependency, and fuelled lasting grievances",
              steps: [
                s(
                  "Describe the immediate effects",
                  "Reserves, land shortage, poverty.",
                  "M1",
                ),
                s(
                  "Describe the long-term effects",
                  "Grievances and post-independence land issues.",
                  "A1",
                ),
              ],
              notes: ["Credit any three well-explained effects."],
            }),
          ],
        }),
      ],
    },
  ],
};
