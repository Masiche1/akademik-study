import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 History and Citizenship, additional strands:
 * Themes in African History and Citizenship; Themes in Contemporary History and Citizenship. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const kingdomTable = table(
  ["Kingdom", "Region", "Key achievement"],
  [
    ["Kush", "Nubia (Sudan)", "Ironworking, pyramids at Meroe"],
    ["Aksum", "Ethiopia/Eritrea", "Stone monuments, trade with Rome/India"],
    ["Ghana", "West Africa", "Gold-salt trade, organised bureaucracy"],
    ["Mali", "West Africa", "Wealth of Mansa Musa, Timbuktu learning"],
    ["Songhai", "West Africa", "Largest West African empire"],
    ["Great Zimbabwe", "Southern Africa", "Stone enclosures, gold trade"],
  ],
  "Major pre-colonial African civilisations",
);

const conflictTable = table(
  ["Type", "Description", "African example"],
  [
    ["Intra-state conflict", "Within one country", "Rwandan genocide 1994"],
    [
      "Inter-state conflict",
      "Between two countries",
      "Ethiopia-Eritrea war 1998–2000",
    ],
    ["Regional conflict", "Across a region", "Great Lakes conflicts"],
  ],
  "Types of conflicts in Africa",
);

export const africanHistory11: StrandSeed = {
  slug: "african-history",
  title: "Themes in African History and Citizenship",
  subStrands: [
    {
      slug: "civilisations-colonialism-and-conflicts",
      title: "Civilisations, Colonialism and Conflicts",
      description:
        "Study African civilisations, colonial administration, independence challenges and conflicts.",
      concepts: [
        makeConcept({
          slug: "african-civilisations-and-colonial-rule",
          title: "African civilisations and colonial rule",
          summary:
            "Describe major African civilisations and the impact of colonial administration.",
          lesson: {
            objectives: [
              "Identify major African civilisations and their achievements",
              "Explain how colonial rule was administered",
              "Describe the effects of colonialism on African societies",
            ],
            explanation: [
              "Before colonialism, Africa had sophisticated civilisations: Kush in Nubia built ironworks and pyramids; Aksum in Ethiopia/Eritrea traded with Rome and India; Ghana, Mali and Songhai in West Africa controlled gold-salt trade routes; Great Zimbabwe in southern Africa had massive stone enclosures.",
              "Colonial powers — Britain, France, Germany, Belgium, Portugal and Italy — divided Africa at the Berlin Conference of 1884–85 without consulting Africans. Colonial administration used indirect rule (through local chiefs, as the British did) or direct rule (French assimilation policy).",
              "Colonialism brought infrastructure (railways, ports) but also exploitation: cash crops replaced food crops, taxes forced labour, and artificial borders divided ethnic groups creating lasting conflicts.",
              "Kenya was colonised by Britain from 1895 as the East Africa Protectorate, becoming a colony in 1920. The Mau Mau uprising of 1952–60 and negotiations led to independence in 1963.",
            ],
            keyFacts: [
              {
                title: "Berlin Conference",
                statement: "1884–85 partition of Africa by European powers.",
              },
              {
                title: "Indirect rule",
                statement: "British system ruling through local chiefs.",
              },
              {
                title: "Mali Empire",
                statement:
                  "West African empire famous for Mansa Musa's wealth.",
              },
              {
                title: "Kenya independence",
                statement: "1963 after Mau Mau and negotiations.",
              },
            ],
            workedExample: {
              problem:
                "Explain two negative effects of colonial rule on African economies.",
              steps: [
                "Cash crops replaced food crops → food insecurity.",
                "Taxes forced Africans into wage labour on settler farms.",
              ],
              answer:
                "Cash crop economies reduced food production; forced labour and taxes exploited African workers",
            },
            commonMistakes: [
              "Thinking Africans welcomed colonialism — resistance was widespread",
              "Believing colonial borders reflected ethnic boundaries — they were arbitrary",
              "Forgetting that some civilisations like Great Zimbabwe were sophisticated states",
            ],
            realLifeLink:
              "Kenya's colonial legacy — land dispossession and ethnic divisions — still shapes politics and land issues today.",
            diagrams: [kingdomTable, conflictTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Colonialism",
              statement: "European political and economic control of Africa.",
            },
            {
              kind: "principle",
              title: "Indirect rule",
              statement: "Colonial administration through local chiefs.",
            },
            {
              kind: "definition",
              title: "Berlin Conference",
              statement:
                "1884–85 meeting that partitioned Africa among European powers.",
            },
          ],
          questions: [
            vq({
              key: "hist11-afr-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which civilisation was located in West Africa?",
              diagram: kingdomTable,
              answer: mcq(["Kush", "Aksum", "Mali", "Great Zimbabwe"], 2),
              finalAnswer: "Mali",
              steps: [s("Check region column", "West Africa.", "B1")],
            }),
            vq({
              key: "hist11-afr-2",
              difficulty: "foundation",
              prompt: "The Berlin Conference of 1884–85:",
              answer: mcq(
                [
                  "Ended slavery in Africa",
                  "Partitioned Africa among European powers",
                  "Gave Africa independence",
                  "Created the African Union",
                ],
                1,
              ),
              finalAnswer: "Partitioned Africa among European powers",
              steps: [s("Recall event", "Division of Africa.", "B1")],
            }),
            vq({
              key: "hist11-afr-3",
              difficulty: "standard",
              prompt:
                "Explain what indirect rule was and which colonial power used it.",
              answer: text(
                "indirect rule was administering colonies through local chiefs and traditional institutions; the British used it in Nigeria, Kenya and other colonies",
                "British rule through local chiefs",
              ),
              finalAnswer:
                "Indirect rule administered through local chiefs — used by the British",
              steps: [
                s("Define", "Rule via chiefs.", "M1"),
                s("Identify power", "British.", "A1"),
              ],
            }),
            vq({
              key: "hist11-afr-4",
              difficulty: "standard",
              prompt: "Give two effects of colonialism on African economies.",
              answer: text(
                "cash crops replaced food crops; forced labour and taxes exploited workers; infrastructure was built mainly for resource extraction",
                "cash crops, forced labour, exploitation",
              ),
              finalAnswer:
                "Cash crop dependence and exploitation through forced labour and taxes",
              steps: [
                s("Effect 1", "Cash crops.", "B1"),
                s("Effect 2", "Forced labour/taxes.", "B1"),
              ],
            }),
            vq({
              key: "hist11-afr-5",
              difficulty: "advanced",
              prompt:
                "Explain why artificial colonial borders created lasting conflicts in Africa.",
              answer: text(
                "borders divided ethnic groups and combined rival groups in one country, creating tensions that erupted into conflicts after independence",
                "divided ethnic groups, combined rivals",
              ),
              finalAnswer:
                "They divided ethnic groups and combined rivals, creating post-independence conflicts",
              steps: [
                s("Explain division", "Ethnic groups split.", "M1"),
                s("Explain consequence", "Post-independence conflicts.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "independence-challenges-and-conflicts",
          title: "Independence, challenges and conflicts",
          summary:
            "Describe political developments in independent Africa, internal conflicts and their causes.",
          lesson: {
            objectives: [
              "Describe political developments in independent Africa",
              "Explain causes of internal conflicts",
              "Discuss challenges facing African states",
            ],
            explanation: [
              "After independence in the 1960s, African states faced challenges: weak economies dependent on raw material exports, ethnic divisions inherited from colonial borders, military coups, and neo-colonial economic control.",
              "Many countries adopted different political systems — multiparty democracies (Kenya, Ghana), one-party states (Tanzania under Nyerere), and military regimes. Some leaders became authoritarian, suppressing opposition.",
              "Internal conflicts include civil wars, ethnic violence and coups. Causes include competition for resources, ethnic marginalisation, weak institutions, corruption and external interference. Examples: Rwanda 1994, Somalia's state collapse, South Sudan's civil war.",
              "Regional conflicts involve neighbouring states — Ethiopia-Eritrea border war (1998–2000), conflicts in the Great Lakes region involving Rwanda, DRC and Uganda.",
              "Conflict resolution requires addressing root causes: good governance, economic opportunity, ethnic inclusion and regional cooperation through bodies like the African Union and ECOWAS.",
            ],
            keyFacts: [
              {
                title: "Neo-colonialism",
                statement:
                  "Continued economic control by former colonial powers.",
              },
              {
                title: "Intra-state conflict",
                statement: "Conflict within one country.",
              },
              {
                title: "Inter-state conflict",
                statement: "Conflict between two countries.",
              },
              {
                title: "AU",
                statement: "African Union — promotes peace and cooperation.",
              },
            ],
            workedExample: {
              problem:
                "Classify the following as intra-state or inter-state conflict: (a) Rwandan genocide, (b) Ethiopia-Eritrea war.",
              steps: [
                "Rwanda = within one country → intra-state.",
                "Ethiopia-Eritrea = between two countries → inter-state.",
              ],
              answer: "(a) Intra-state; (b) Inter-state",
            },
            commonMistakes: [
              "Thinking independence solved all problems — new challenges emerged",
              "Believing all conflicts are ethnic — resources and governance also matter",
              "Confusing intra-state (within) with inter-state (between)",
            ],
            realLifeLink:
              "Kenya's 2007 post-election violence and ongoing regional conflicts in the Great Lakes show these challenges persist.",
            diagrams: [conflictTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Intra-state conflict",
              statement: "Conflict within a single country.",
            },
            {
              kind: "definition",
              title: "Inter-state conflict",
              statement: "Conflict between two or more countries.",
            },
            {
              kind: "principle",
              title: "Conflict causes",
              statement: "Resources, ethnicity, weak institutions, corruption.",
            },
          ],
          questions: [
            vq({
              key: "hist11-afr-6",
              difficulty: "foundation",
              prompt:
                "Study the table. The Ethiopian-Eritrean war was an example of:",
              diagram: conflictTable,
              answer: mcq(
                [
                  "Intra-state conflict",
                  "Inter-state conflict",
                  "Regional conflict",
                  "Civil war",
                ],
                1,
              ),
              finalAnswer: "Inter-state conflict",
              steps: [s("Check definition", "Between two countries.", "B1")],
            }),
            vq({
              key: "hist11-afr-7",
              difficulty: "foundation",
              prompt: "Neo-colonialism refers to:",
              answer: mcq(
                [
                  "Direct European rule",
                  "Continued economic control by former colonial powers",
                  "African independence movements",
                  "Military coups in Africa",
                ],
                1,
              ),
              finalAnswer:
                "Continued economic control by former colonial powers",
              steps: [
                s("Recall term", "Economic not political control.", "B1"),
              ],
            }),
            vq({
              key: "hist11-afr-8",
              difficulty: "standard",
              prompt:
                "Give two causes of internal conflicts in African states.",
              answer: text(
                "competition for resources and ethnic marginalisation; also weak institutions and corruption",
                "resource competition, ethnic marginalisation, weak institutions",
              ),
              finalAnswer:
                "Resource competition, ethnic marginalisation and weak institutions",
              steps: [
                s("Cause 1", "Resources/ethnicity.", "B1"),
                s("Cause 2", "Governance.", "B1"),
              ],
            }),
            vq({
              key: "hist11-afr-9",
              difficulty: "standard",
              prompt:
                "Explain how the African Union contributes to peace in Africa.",
              answer: text(
                "the AU promotes regional cooperation, mediates conflicts, deploys peacekeeping missions and encourages good governance",
                "mediation, peacekeeping, cooperation",
              ),
              finalAnswer:
                "It promotes cooperation, mediates disputes and deploys peacekeeping missions",
              steps: [
                s("Role 1", "Mediation/cooperation.", "M1"),
                s("Role 2", "Peacekeeping.", "A1"),
              ],
            }),
            vq({
              key: "hist11-afr-10",
              difficulty: "advanced",
              prompt:
                "Discuss two challenges facing independent African states since the 1960s.",
              answer: text(
                "economic dependence on raw materials and neo-colonial control; ethnic divisions and weak political institutions leading to conflicts",
                "economic dependence and ethnic/political instability",
              ),
              finalAnswer:
                "Economic dependence on raw materials and ethnic/political instability",
              steps: [
                s("Challenge 1", "Economy.", "M1"),
                s("Challenge 2", "Politics/ethnicity.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

export const contemporaryHistory11: StrandSeed = {
  slug: "contemporary-history",
  title: "Themes in Contemporary History and Citizenship",
  subStrands: [
    {
      slug: "digital-divide-peace-and-inclusivity",
      title: "Digital Divide, Peace and Inclusivity",
      description:
        "Examine the digital divide, peace and conflict transformation, and inclusivity in modern society.",
      concepts: [
        makeConcept({
          slug: "the-digital-divide",
          title: "The digital divide",
          summary:
            "Explain what the digital divide is, its causes in Kenya and its effects on education and opportunity.",
          lesson: {
            objectives: [
              "Define the digital divide",
              "Explain its causes in Kenya",
              "Discuss its effects on education and opportunity",
            ],
            explanation: [
              "The digital divide is the gap between people who have access to digital technology (computers, internet, smartphones) and those who do not. It exists between urban and rural areas, rich and poor, and between age groups.",
              "In Kenya, causes include: high cost of devices and data, poor internet infrastructure in rural areas, low digital literacy, and electricity shortages. While mobile penetration is high, reliable internet access remains concentrated in cities.",
              "The divide affects education — students without internet cannot access online learning resources; opportunity — job applications and business increasingly require digital skills; and participation — government services are moving online.",
              "Efforts to bridge the divide include the government's Digital Literacy Programme, cheaper data bundles, community internet centres, and solar-powered connectivity projects in rural areas.",
            ],
            keyFacts: [
              {
                title: "Digital divide",
                statement:
                  "Gap in access to digital technology and the internet.",
              },
              {
                title: "Causes in Kenya",
                statement: "Cost, infrastructure, literacy, electricity.",
              },
              {
                title: "Effects",
                statement: "Education, opportunity and participation gaps.",
              },
              {
                title: "Solutions",
                statement:
                  "Digital literacy programmes, cheaper data, community centres.",
              },
            ],
            workedExample: {
              problem:
                "Explain two ways the digital divide affects Kenyan students.",
              steps: [
                "Students without internet miss online learning resources.",
                "They may fall behind in digital skills needed for exams and jobs.",
              ],
              answer:
                "Limited access to online learning and lower digital skills disadvantage students in education and future opportunities",
            },
            commonMistakes: [
              "Thinking mobile phone ownership equals internet access — data costs are a barrier",
              "Believing the divide is only about devices — literacy and infrastructure matter too",
              "Assuming urban-rural divide is the only one — income and age also divide",
            ],
            realLifeLink:
              "Kenya's Digital Literacy Programme aims to give every primary school child digital skills — a direct response to the divide.",
            diagrams: [conflictTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Digital divide",
              statement:
                "Inequality in access to digital technology and internet.",
            },
            {
              kind: "principle",
              title: "Causes",
              statement: "Cost, infrastructure, literacy, electricity access.",
            },
            {
              kind: "principle",
              title: "Effects",
              statement: "Education, opportunity and civic participation gaps.",
            },
          ],
          questions: [
            vq({
              key: "hist11-con-1",
              difficulty: "foundation",
              prompt: "The digital divide refers to:",
              answer: mcq(
                [
                  "Difference in phone brands",
                  "Gap in access to digital technology and internet",
                  "Digital vs analogue TV",
                  "Speed of computers",
                ],
                1,
              ),
              finalAnswer:
                "Gap in access to digital technology and the internet",
              steps: [s("Recall definition", "Access gap.", "B1")],
            }),
            vq({
              key: "hist11-con-2",
              difficulty: "foundation",
              prompt:
                "Which is a major cause of the digital divide in rural Kenya?",
              answer: mcq(
                [
                  "Too many smartphones",
                  "Poor internet infrastructure",
                  "Excess electricity",
                  "High literacy",
                ],
                1,
              ),
              finalAnswer: "Poor internet infrastructure",
              steps: [s("Recall causes", "Infrastructure lacking.", "B1")],
            }),
            vq({
              key: "hist11-con-3",
              difficulty: "standard",
              prompt:
                "Explain two effects of the digital divide on Kenyan students.",
              answer: text(
                "students without internet cannot access online learning resources; they may lack digital skills needed for exams and future jobs",
                "miss online resources and digital skills",
              ),
              finalAnswer:
                "Miss online learning resources and lack digital skills for exams and jobs",
              steps: [
                s("Effect 1", "Learning access.", "M1"),
                s("Effect 2", "Skills gap.", "A1"),
              ],
            }),
            vq({
              key: "hist11-con-4",
              difficulty: "standard",
              prompt:
                "Name two strategies Kenya is using to bridge the digital divide.",
              answer: text(
                "Digital Literacy Programme in schools; cheaper data bundles and community internet centres",
                "digital literacy programme and community centres",
              ),
              finalAnswer:
                "Digital Literacy Programme and community internet centres/cheaper data",
              steps: [
                s("Strategy 1", "School programme.", "B1"),
                s("Strategy 2", "Infrastructure/access.", "B1"),
              ],
            }),
            vq({
              key: "hist11-con-5",
              difficulty: "advanced",
              prompt:
                "Discuss why bridging the digital divide is important for Kenya's development.",
              answer: text(
                "it ensures equal access to education and economic opportunities; reduces inequality; enables participation in the digital economy and e-government services",
                "equal opportunity, reduced inequality, digital economy participation",
              ),
              finalAnswer:
                "It ensures equal opportunity, reduces inequality and enables participation in the digital economy",
              steps: [
                s("Reason 1", "Equal opportunity.", "M1"),
                s("Reason 2", "Development/economy.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "peace-conflict-transformation-and-inclusivity",
          title: "Peace, conflict transformation and inclusivity",
          summary:
            "Explain conflict transformation, the role of dialogue and the importance of inclusivity in society.",
          lesson: {
            objectives: [
              "Define conflict transformation",
              "Explain the role of dialogue and mediation",
              "Describe inclusivity and interdependence",
            ],
            explanation: [
              "Conflict transformation goes beyond stopping violence — it addresses the root causes of conflict and transforms relationships and structures so conflict does not recur. It involves dialogue, mediation, reconciliation and institutional reform.",
              "In Kenya, conflict transformation was used after the 2007 post-election violence through the National Accord, power-sharing and the Truth, Justice and Reconciliation Commission. Community peace committees and peace clubs in schools promote dialogue.",
              "Inclusivity means ensuring all groups — regardless of ethnicity, gender, disability, religion or age — can participate fully in society and benefit from development. Interdependence means people rely on each other across differences, making cooperation necessary.",
              "Kenya's 2010 Constitution promotes inclusivity through devolution, gender quotas and protection of marginalised groups. However, challenges remain in fully realising these ideals.",
            ],
            keyFacts: [
              {
                title: "Conflict transformation",
                statement:
                  "Addressing root causes to prevent conflict recurrence.",
              },
              {
                title: "Dialogue",
                statement:
                  "Communication between conflicting parties to find solutions.",
              },
              {
                title: "Inclusivity",
                statement: "Full participation of all groups in society.",
              },
              {
                title: "Interdependence",
                statement: "Mutual reliance between different groups.",
              },
            ],
            workedExample: {
              problem:
                "Explain how dialogue can transform a community conflict over water.",
              steps: [
                "Bring conflicting parties together.",
                "Identify shared interests (water for all).",
                "Agree on fair sharing rules.",
              ],
              answer:
                "Dialogue helps parties find shared interests and agree on fair water-sharing rules, transforming competition into cooperation",
            },
            commonMistakes: [
              "Thinking peace means absence of conflict — it means managing conflict constructively",
              "Believing dialogue is weak — it is a powerful conflict resolution tool",
              "Confusing inclusivity with just tolerance — it means full participation",
            ],
            realLifeLink:
              "Kenya's community peace committees resolve local conflicts before they escalate — a model of conflict transformation.",
            diagrams: [conflictTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Conflict transformation",
              statement:
                "Addressing root causes to prevent conflict recurrence.",
            },
            {
              kind: "principle",
              title: "Dialogue",
              statement:
                "Open communication between parties to find solutions.",
            },
            {
              kind: "definition",
              title: "Inclusivity",
              statement: "Full participation of all groups in society.",
            },
          ],
          questions: [
            vq({
              key: "hist11-con-6",
              difficulty: "foundation",
              prompt: "Conflict transformation means:",
              answer: mcq(
                [
                  "Stopping violence temporarily",
                  "Addressing root causes to prevent recurrence",
                  "Ignoring conflicts",
                  "Using military force",
                ],
                1,
              ),
              finalAnswer: "Addressing root causes to prevent recurrence",
              steps: [s("Recall definition", "Root causes.", "B1")],
            }),
            vq({
              key: "hist11-con-7",
              difficulty: "foundation",
              prompt: "Inclusivity means:",
              answer: mcq(
                [
                  "Only majority groups participate",
                  "All groups can fully participate in society",
                  "Excluding minorities",
                  "Separate development",
                ],
                1,
              ),
              finalAnswer: "All groups can fully participate in society",
              steps: [s("Recall definition", "Full participation.", "B1")],
            }),
            vq({
              key: "hist11-con-8",
              difficulty: "standard",
              prompt: "Explain how dialogue helps resolve community conflicts.",
              answer: text(
                "dialogue allows parties to express concerns, identify shared interests and agree on solutions, building trust and preventing escalation",
                "express concerns, find shared interests, build trust",
              ),
              finalAnswer:
                "Dialogue lets parties share concerns, find common ground and build trust",
              steps: [
                s("Process", "Communication.", "M1"),
                s("Outcome", "Trust/solutions.", "A1"),
              ],
            }),
            vq({
              key: "hist11-con-9",
              difficulty: "standard",
              prompt: "Give two examples of inclusivity in Kenyan society.",
              answer: text(
                "gender quotas in parliament; devolution giving counties representation; protection of persons with disabilities",
                "gender quotas, devolution, disability rights",
              ),
              finalAnswer:
                "Gender quotas, devolution and disability protection",
              steps: [
                s("Example 1", "Gender quotas.", "B1"),
                s("Example 2", "Devolution/disability.", "B1"),
              ],
            }),
            vq({
              key: "hist11-con-10",
              difficulty: "advanced",
              prompt:
                "Discuss why interdependence makes inclusivity necessary for peace.",
              answer: text(
                "when groups depend on each other for resources, services and security, excluding any group harms everyone; inclusivity ensures all contribute and benefit, reducing conflict",
                "mutual dependence requires all groups included",
              ),
              finalAnswer:
                "Interdependence means exclusion harms all, so inclusivity is necessary for lasting peace",
              steps: [
                s("Explain dependence", "Mutual reliance.", "M1"),
                s("Link to peace", "Inclusion prevents conflict.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
