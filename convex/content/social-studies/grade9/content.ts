import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 9 Social Studies (Junior School).
 * Strands: Governance, Citizenship and National Values; Peace and Security. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const governanceTable = table(
  ["Level", "Who governs", "Example in Kenya"],
  [
    [
      "National",
      "President, Parliament, national government",
      "Making laws, defence, foreign affairs",
    ],
    [
      "County",
      "Governor and Members of County Assembly",
      "Health services, county roads, agriculture",
    ],
    [
      "Local",
      "Chiefs, assistant chiefs and village elders",
      "Resolving local disputes, community development",
    ],
  ],
  "Levels of governance in Kenya",
);

const rightsTable = table(
  ["Right", "What it means", "Example"],
  [
    [
      "Right to education",
      "Every child may go to school",
      "Free primary and secondary education",
    ],
    [
      "Right to health",
      "Access to healthcare services",
      "Hospitals and clinics provide treatment",
    ],
    [
      "Right to a clean environment",
      "Live in a safe and healthy environment",
      "Clean water and air",
    ],
    [
      "Right to equality",
      "Treated fairly regardless of background",
      "No discrimination in jobs or school",
    ],
  ],
  "Selected constitutional rights",
);

const conflictFlow = flow(
  "Steps for resolving conflict peacefully",
  [
    ["Stay calm", "Control anger and avoid insults or threats."],
    ["Listen", "Hear what the other person says without interrupting."],
    ["Identify the cause", "Find out what the disagreement is really about."],
    [
      "Negotiate a win-win",
      "Agree on a solution both sides accept, or seek mediation.",
    ],
  ],
  {
    caption:
      "Peaceful resolution protects relationships and prevents violence.",
  },
);

const conflictTable = table(
  ["Type of conflict", "Cause", "Peaceful response"],
  [
    [
      "Family dispute",
      "Disagreement over chores or money",
      "Family meeting and compromise",
    ],
    [
      "Land dispute",
      "Unclear boundaries or inheritance",
      "Community elders or court mediation",
    ],
    [
      "Resource conflict",
      "Competition for water or grazing",
      "Shared rules and fair allocation",
    ],
    [
      "Political tension",
      "Different opinions or election results",
      "Dialogue through leaders and institutions",
    ],
  ],
  "Common conflicts and peaceful responses",
);

/* ------------------------------------------------------------------ */
/* Strand: Governance, Citizenship and National Values                   */
/* ------------------------------------------------------------------ */

export const governanceCitizenshipAndValues: StrandSeed = {
  slug: "governance-citizenship-and-values",
  title: "Governance, Citizenship and National Values",
  subStrands: [
    {
      slug: "levels-of-governance-and-citizenship",
      title: "Levels of Governance and Citizenship",
      description:
        "Explain the levels of government in Kenya and the rights and responsibilities of citizens.",
      concepts: [
        makeConcept({
          slug: "levels-of-government-in-kenya",
          title: "Levels of government in Kenya",
          summary:
            "Describe national, county and local governance and what each level does.",
          lesson: {
            objectives: [
              "Explain what governance means",
              "Describe the three levels of government in Kenya",
              "Identify the functions of each level",
            ],
            explanation: [
              "Governance is the way a country or community is governed — how laws are made, decisions taken and resources managed. Kenya has three levels of government: national, county and local.",
              "The national government, led by the President, makes laws for the whole country. It handles defence, foreign affairs, currency, immigration and major infrastructure. Parliament (the National Assembly and Senate) makes and reviews laws.",
              "County governments, led by Governors, manage county-level services: health, agriculture, roads within the county, water and markets. Each county has a Members of County Assembly (MCA) who represent the people.",
              "Local governance is at the grassroots: chiefs, assistant chiefs and village elders help resolve disputes, mobilise communities for development projects and relay government information. Citizens participate by voting, paying taxes and following laws.",
              "Devolution — sharing power between national and county governments — was introduced by the 2010 Constitution. It brings decision-making closer to the people so services are delivered more effectively.",
            ],
            keyFacts: [
              {
                title: "Governance",
                statement:
                  "The way a country or community is governed: laws, decisions and resources.",
              },
              {
                title: "National government",
                statement:
                  "Makes laws for the whole country: defence, foreign affairs, currency.",
              },
              {
                title: "County government",
                statement:
                  "Manages county services: health, agriculture, roads, water.",
              },
              {
                title: "Local governance",
                statement:
                  "Chiefs and elders resolve disputes and mobilise communities.",
              },
              {
                title: "Devolution",
                statement:
                  "Sharing power between national and county governments under the 2010 Constitution.",
              },
            ],
            workedExample: {
              problem:
                "A county wants to build a new health centre. Which level of government is responsible and why?",
              steps: [
                "Health services are a county function under devolution.",
                "The county government, through the Governor and MCA, should plan and fund it.",
              ],
              answer:
                "The county government, because health is a county function",
            },
            commonMistakes: [
              "Thinking only the national government makes decisions — counties and locals also govern",
              "Confusing a Member of County Assembly with a Member of Parliament",
              "Believing devolution means counties are independent countries — they are part of Kenya",
            ],
            realLifeLink:
              "Kenya's 47 counties each have their own assembly and governor, bringing services like healthcare and agriculture closer to communities.",
            diagrams: [governanceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Governance",
              statement:
                "The system by which a country or community is governed.",
            },
            {
              kind: "property",
              title: "Levels",
              statement:
                "National, county and local levels share governing responsibilities.",
            },
            {
              kind: "property",
              title: "Devolution",
              statement:
                "The 2010 Constitution devolved powers to county governments.",
            },
          ],
          questions: [
            vq({
              key: "ss9-gov-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Level", "Example function"],
                [
                  ["National", "Defence and foreign affairs"],
                  ["County", "Health and agriculture"],
                  ["Local", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Making national laws",
                  "Resolving local disputes",
                  "Printing money",
                  "Foreign trade",
                ],
                1,
              ),
              finalAnswer: "Resolving local disputes",
              steps: [
                s(
                  "Local governance handles community-level matters like disputes",
                  "Recall local functions.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-gov-2",
              difficulty: "foundation",
              prompt: "Devolution in Kenya means:",
              answer: mcq(
                [
                  "Kenya becoming independent counties",
                  "Sharing power between national and county governments",
                  "Only chiefs governing villages",
                  "Removing the national government",
                ],
                1,
              ),
              finalAnswer:
                "Sharing power between national and county governments",
              steps: [
                s(
                  "Devolution shares power under the 2010 Constitution",
                  "Recall the meaning of devolution.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-gov-3",
              difficulty: "standard",
              prompt: "State two functions of the county government in Kenya.",
              answer: text(
                "health services and agriculture; also roads, water, markets and county planning",
                "health, agriculture, roads, water, markets",
              ),
              finalAnswer: "Health, agriculture, roads, water and markets",
              steps: [
                s("Name one county function", "Health or agriculture.", "B1"),
                s("Name another", "Roads, water or markets.", "B1"),
              ],
            }),
            vq({
              key: "ss9-gov-4",
              difficulty: "standard",
              prompt:
                "Explain the role of chiefs and village elders in local governance.",
              answer: text(
                "they resolve local disputes, mobilise communities for development and relay government information to residents",
                "resolve disputes, mobilise communities and share information",
              ),
              finalAnswer:
                "They resolve disputes, mobilise communities and relay government information",
              steps: [
                s("Give one role", "Dispute resolution.", "M1"),
                s("Give another", "Mobilisation or information sharing.", "A1"),
              ],
            }),
            vq({
              key: "ss9-gov-5",
              difficulty: "advanced",
              prompt:
                "A county has limited funds but many people need healthcare. Explain one challenge of devolution and suggest how the county can address it.",
              answer: text(
                "counties may have unequal resources; the county can prioritise spending, partner with national government or NGOs, and improve revenue collection",
                "unequal resources; prioritise, partner and improve revenue",
              ),
              finalAnswer:
                "Unequal resources are a challenge; counties can prioritise, partner and improve revenue collection",
              steps: [
                s(
                  "Identify the challenge",
                  "Unequal resources between counties.",
                  "M1",
                ),
                s(
                  "Suggest solutions",
                  "Prioritise, partner, improve revenue.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "rights-and-responsibilities-of-citizens",
          title: "Rights and Responsibilities of Citizens",
          summary:
            "Describe citizens' constitutional rights and their duties to the nation.",
          lesson: {
            objectives: [
              "Define a right and a responsibility",
              "State key constitutional rights in Kenya",
              "List citizens' responsibilities",
            ],
            explanation: [
              "A right is something a person is entitled to have or do — like education, health care and equality before the law. The 2010 Constitution of Kenya guarantees many rights. A responsibility is something a person must do — like obeying laws, paying taxes and protecting the environment.",
              "Key rights include the right to life, education, health, a clean environment, freedom of expression and equality. Rights are not absolute: they must be exercised without harming others. For example, freedom of expression does not include hate speech.",
              "Citizens have responsibilities that match their rights. They must obey the law, pay taxes that fund services, vote responsibly, protect public property, respect others' rights and participate in community development. Rights without responsibilities lead to chaos.",
              "Some groups have special protections: children have the right to protection from harm and education; persons with disabilities have the right to accessible services; women have rights to equality and protection from discrimination.",
            ],
            keyFacts: [
              {
                title: "Right",
                statement: "Something a person is entitled to have or do.",
              },
              {
                title: "Responsibility",
                statement:
                  "Something a person must do to uphold the community.",
              },
              {
                title: "2010 Constitution",
                statement:
                  "Guarantees rights such as life, education, health and equality.",
              },
              {
                title: "Citizens' duties",
                statement:
                  "Obey laws, pay taxes, vote, protect property and respect others.",
              },
            ],
            workedExample: {
              problem:
                "A student says: 'I have the right to education, so I can skip school whenever I want.' Explain why this is wrong.",
              steps: [
                "The right to education means the state must provide schooling.",
                "The student also has the responsibility to attend and learn.",
              ],
              answer:
                "The right guarantees access to education, but the student must attend and take responsibility for learning",
            },
            commonMistakes: [
              "Thinking rights are unlimited — they must not harm others",
              "Confusing a right with a privilege — rights are guaranteed by the Constitution",
              "Believing only adults have responsibilities — children also have duties",
            ],
            realLifeLink:
              "Kenya's 'Tuungane' and community policing programmes rely on citizens exercising both rights and responsibilities for safety.",
            diagrams: [rightsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Right",
              statement: "An entitlement guaranteed by the Constitution.",
            },
            {
              kind: "definition",
              title: "Responsibility",
              statement: "A duty a citizen must fulfil to the community.",
            },
            {
              kind: "principle",
              title: "Balance",
              statement:
                "Rights must be exercised responsibly and without harming others.",
            },
          ],
          questions: [
            vq({
              key: "ss9-rights-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Right", "Meaning"],
                [
                  ["Right to education", "Access to schooling"],
                  ["Right to health", "Access to healthcare"],
                  ["Right to equality", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Only for adults",
                  "Treated fairly regardless of background",
                  "Freedom to do anything",
                  "Only in cities",
                ],
                1,
              ),
              finalAnswer: "Treated fairly regardless of background",
              steps: [
                s(
                  "Equality means fair treatment for all",
                  "Recall the meaning of equality.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-rights-2",
              difficulty: "foundation",
              prompt: "Which of the following is a citizen's responsibility?",
              answer: mcq(
                [
                  "Demanding free services without paying taxes",
                  "Obeying laws and paying taxes",
                  "Ignoring public property",
                  "Spreading false information",
                ],
                1,
              ),
              finalAnswer: "Obeying laws and paying taxes",
              steps: [
                s(
                  "Responsibilities include obeying laws and paying taxes",
                  "Recall citizens' duties.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-rights-3",
              difficulty: "standard",
              prompt: "State two constitutional rights of children in Kenya.",
              answer: text(
                "the right to education and the right to protection from harm; also health and a clean environment",
                "education and protection from harm",
              ),
              finalAnswer: "Right to education and protection from harm",
              steps: [
                s("Name one right", "Education.", "B1"),
                s("Name another", "Protection from harm or health.", "B1"),
              ],
            }),
            vq({
              key: "ss9-rights-4",
              difficulty: "standard",
              prompt: "Explain why rights must be exercised responsibly.",
              answer: text(
                "rights must not harm others; freedom of expression, for example, does not include hate speech or defamation",
                "rights must not harm others; limits prevent abuse",
              ),
              finalAnswer:
                "Rights must not harm others; they have limits to prevent abuse",
              steps: [
                s("State the principle", "Rights must not harm others.", "M1"),
                s(
                  "Give an example",
                  "No hate speech under free expression.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss9-rights-5",
              difficulty: "advanced",
              prompt:
                "A community complains that the county has not provided clean water despite residents paying taxes. Using the concept of rights and responsibilities, explain both sides of the issue.",
              answer: text(
                "residents have the right to clean water and the county has a responsibility to provide it; residents also have a responsibility to pay taxes and report problems",
                "right to water vs responsibility to provide; residents pay taxes and report",
              ),
              finalAnswer:
                "Residents have a right to clean water and the county must provide it; residents must pay taxes and report issues",
              steps: [
                s(
                  "State the right",
                  "Clean water is a constitutional right.",
                  "M1",
                ),
                s(
                  "State both responsibilities",
                  "County provides service; residents pay taxes and report.",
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

/* ------------------------------------------------------------------ */
/* Strand: Peace and Security                                           */
/* ------------------------------------------------------------------ */

export const peaceAndSecurity: StrandSeed = {
  slug: "peace-and-security",
  title: "Peace and Security",
  subStrands: [
    {
      slug: "conflict-resolution-and-peacebuilding",
      title: "Conflict Resolution and Peacebuilding",
      description:
        "Identify causes of conflict and explain peaceful ways to resolve disputes.",
      concepts: [
        makeConcept({
          slug: "causes-and-peaceful-resolution-of-conflict",
          title: "Causes and peaceful resolution of conflict",
          summary:
            "Identify causes of conflict and describe steps for peaceful resolution.",
          lesson: {
            objectives: [
              "Define conflict and its causes",
              "Describe the steps of peaceful conflict resolution",
              "Explain the role of mediation",
            ],
            explanation: [
              "Conflict is a disagreement or dispute between people or groups. Conflicts arise from many causes: competition for resources like land and water, different beliefs or values, misunderstandings, greed and historical injustices.",
              "In Kenya, conflicts include family disputes, land disagreements, competition for grazing land and political tension. If not handled well, small conflicts can grow into violence. Peaceful resolution protects relationships and prevents harm.",
              "Peaceful resolution follows steps: stay calm, listen to both sides, identify the real cause, negotiate a solution both sides accept. If direct negotiation fails, mediation helps — a neutral third party helps the disputing parties reach agreement. Courts and elders also resolve conflicts formally.",
              "Peacebuilding goes beyond resolving one conflict. It means creating conditions where conflicts do not start: promoting justice, equality, dialogue and tolerance. Programmes like national cohesion initiatives and community peace committees help Kenyans live together peacefully.",
            ],
            keyFacts: [
              {
                title: "Conflict",
                statement:
                  "A disagreement or dispute between people or groups.",
              },
              {
                title: "Causes",
                statement:
                  "Competition for resources, different beliefs, misunderstandings, greed and injustice.",
              },
              {
                title: "Peaceful resolution",
                statement:
                  "Calm discussion, listening, identifying causes and negotiating.",
              },
              {
                title: "Mediation",
                statement:
                  "A neutral third party helps disputing parties reach agreement.",
              },
            ],
            workedExample: {
              problem:
                "Two neighbours argue over a boundary wall. Describe how they could resolve the conflict peacefully.",
              steps: [
                "Meet calmly and listen to each other's view.",
                "Check the land title or involve a surveyor and elder.",
                "Agree on a boundary and sign a written agreement.",
              ],
              answer:
                "Calm discussion, verification of boundaries and a written agreement",
            },
            commonMistakes: [
              "Thinking conflict is always bad — healthy disagreement can lead to better solutions",
              "Believing violence is the only way to win a dispute — peaceful methods protect everyone",
              "Ignoring that small unresolved conflicts can grow into violence",
            ],
            realLifeLink:
              "Kenya's National Cohesion and Integration Commission and community peace committees work to prevent election-related violence and promote dialogue.",
            diagrams: [conflictFlow, conflictTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Conflict",
              statement: "A disagreement or dispute between people or groups.",
            },
            {
              kind: "principle",
              title: "Peaceful resolution",
              statement:
                "Conflicts should be resolved through dialogue, negotiation and mediation, not violence.",
            },
            {
              kind: "definition",
              title: "Mediation",
              statement: "Assisted negotiation by a neutral third party.",
            },
          ],
          questions: [
            vq({
              key: "ss9-conf-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: flow("Steps for resolving conflict", [
                ["Stay calm", "Control anger"],
                ["Listen", "Hear both sides"],
                ["Identify cause", "Find the real issue"],
                ["Negotiate", "Agree on a solution"],
              ]),
              answer: mcq(
                [
                  "Fight",
                  "Use violence",
                  "Seek mediation if needed",
                  "Ignore the problem",
                ],
                2,
              ),
              finalAnswer: "Seek mediation if needed",
              steps: [
                s(
                  "If negotiation fails, a neutral mediator can help",
                  "Recall conflict resolution steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-conf-2",
              difficulty: "foundation",
              prompt:
                "Which of the following is a common cause of conflict in Kenya?",
              answer: mcq(
                [
                  "Competition for land and water",
                  "Following the law",
                  "Paying taxes",
                  "Voting peacefully",
                ],
                0,
              ),
              finalAnswer: "Competition for land and water",
              steps: [
                s(
                  "Resource competition is a common cause of conflict",
                  "Recall causes of conflict.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-conf-3",
              difficulty: "standard",
              prompt: "Explain the role of mediation in conflict resolution.",
              answer: text(
                "a neutral third party helps the disputing sides listen to each other and reach an agreement they both accept",
                "a neutral person helps parties reach agreement",
              ),
              finalAnswer:
                "A neutral third party helps disputing parties reach an agreement",
              steps: [
                s("Define mediation", "Neutral third party assists.", "M1"),
                s("Explain its purpose", "Help parties reach agreement.", "A1"),
              ],
            }),
            vq({
              key: "ss9-conf-4",
              difficulty: "standard",
              prompt: "State two causes of conflict in Kenyan communities.",
              answer: text(
                "competition for resources like land and water; political differences or election disputes",
                "resource competition and political differences",
              ),
              finalAnswer:
                "Competition for resources and political differences",
              steps: [
                s("Name one cause", "Resource competition.", "B1"),
                s("Name another", "Political or belief differences.", "B1"),
              ],
            }),
            vq({
              key: "ss9-conf-5",
              difficulty: "advanced",
              prompt:
                "After an election, supporters of two parties clash in a town. Suggest three peaceful steps leaders could take to restore peace.",
              answer: text(
                "leaders should call for calm and dialogue; set up mediation committees; address grievances through legal channels and reconciliation meetings",
                "call for calm, mediate and address grievances legally",
              ),
              finalAnswer:
                "Call for calm and dialogue, set up mediation and address grievances through legal and reconciliation processes",
              steps: [
                s("Give one step", "Call for calm/dialogue.", "M1"),
                s(
                  "Give two more",
                  "Mediation and legal grievance process.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "national-values-and-peacebuilding",
          title: "National Values and Peacebuilding",
          summary:
            "Explain Kenyan national values and how they promote peace and unity.",
          lesson: {
            objectives: [
              "State Kenya's national values",
              "Explain how values promote peace",
              "Describe peacebuilding initiatives in Kenya",
            ],
            explanation: [
              "The 2010 Constitution lists national values that guide how Kenyans should live together: patriotism, national unity, sharing and devolution of power, rule of law, democracy, human dignity, social justice, equality, human rights, sustainability and peace.",
              "These values promote peace by encouraging respect for diversity, fair treatment, justice and dialogue. When people feel valued and treated fairly, conflict is less likely. National unity means recognising that all Kenyans — regardless of tribe, religion or region — belong to one nation.",
              "Peacebuilding means creating lasting peace, not just stopping violence. Initiatives include the Bomas of Kenya peace education, community peace committees, the National Cohesion and Integration Commission and school peace clubs. These teach tolerance, conflict resolution and respect for others.",
              "Kenya's diversity is a strength: over 40 ethnic communities, many languages and religions. National values help Kenyans celebrate this diversity while maintaining unity. Symbols like the national flag, anthem and coat of arms remind citizens of shared identity.",
            ],
            keyFacts: [
              {
                title: "National values",
                statement:
                  "Patriotism, unity, rule of law, democracy, human dignity, equality and peace.",
              },
              {
                title: "National unity",
                statement:
                  "Recognising all Kenyans as one people despite diversity.",
              },
              {
                title: "Peacebuilding",
                statement:
                  "Creating lasting peace through values, education and institutions.",
              },
              {
                title: "Diversity",
                statement:
                  "Kenya has many ethnic communities, languages and religions — a strength when united.",
              },
            ],
            workedExample: {
              problem:
                "Explain how the value of 'human dignity' helps prevent conflict in a diverse community.",
              steps: [
                "Human dignity means every person deserves respect regardless of background.",
                "When people respect each other's dignity, discrimination and violence decrease.",
              ],
              answer:
                "Respecting human dignity reduces discrimination and promotes peaceful coexistence",
            },
            commonMistakes: [
              "Thinking national values only apply to leaders — they guide all citizens",
              "Believing unity means sameness — unity celebrates diversity within one nation",
              "Ignoring that peacebuilding requires ongoing effort, not one-time events",
            ],
            realLifeLink:
              "Kenya's 'Harambee' spirit and national symbols like the flag and anthem unite people from all 47 counties.",
            diagrams: [conflictTable],
          },
          principles: [
            {
              kind: "definition",
              title: "National values",
              statement:
                "Principles in the Constitution guiding how Kenyans live together.",
            },
            {
              kind: "definition",
              title: "Peacebuilding",
              statement:
                "Creating lasting peace through values, education and institutions.",
            },
            {
              kind: "principle",
              title: "Unity in diversity",
              statement:
                "Kenya's many communities form one nation through shared values.",
            },
          ],
          questions: [
            vq({
              key: "ss9-values-1",
              difficulty: "foundation",
              prompt: "Which of the following is a Kenyan national value?",
              answer: mcq(
                ["Tribalism", "National unity", "Discrimination", "Corruption"],
                1,
              ),
              finalAnswer: "National unity",
              steps: [
                s(
                  "National unity is a constitutional value",
                  "Recall national values.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-values-2",
              difficulty: "foundation",
              prompt: "Peacebuilding means:",
              answer: mcq(
                [
                  "Only stopping violence temporarily",
                  "Creating lasting peace through values, education and institutions",
                  "Sending soldiers everywhere",
                  "Ignoring conflicts",
                ],
                1,
              ),
              finalAnswer:
                "Creating lasting peace through values, education and institutions",
              steps: [
                s(
                  "Peacebuilding creates lasting conditions for peace",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss9-values-3",
              difficulty: "standard",
              prompt:
                "State two national values from Kenya's 2010 Constitution.",
              answer: text(
                "patriotism and national unity; also rule of law, democracy, equality, human dignity and peace",
                "patriotism, national unity, rule of law, democracy, equality",
              ),
              finalAnswer:
                "Patriotism, national unity, rule of law, democracy and equality",
              steps: [
                s("Name one value", "Patriotism or unity.", "B1"),
                s("Name another", "Rule of law or democracy.", "B1"),
              ],
            }),
            vq({
              key: "ss9-values-4",
              difficulty: "standard",
              prompt:
                "Explain how national values help Kenya manage its diversity.",
              answer: text(
                "values like unity, equality and human dignity encourage respect across ethnic, religious and regional differences, creating one nation from many communities",
                "values promote respect and unity despite diversity",
              ),
              finalAnswer:
                "National values promote respect and unity across Kenya's diverse communities",
              steps: [
                s("Identify the values", "Unity, equality, dignity.", "M1"),
                s(
                  "Explain their effect",
                  "Respect across differences, one nation.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss9-values-5",
              difficulty: "advanced",
              prompt:
                "A county experiences tension between farmers and herders over grazing land. Suggest how national values and peacebuilding could help resolve this.",
              answer: text(
                "leaders can promote dialogue using values of equality and human dignity; set up mediation; create shared grazing rules; address historical grievances through reconciliation",
                "dialogue, mediation, shared rules and reconciliation",
              ),
              finalAnswer:
                "Promote dialogue and mediation, create shared grazing rules and address grievances through reconciliation",
              steps: [
                s("Apply values", "Dialogue using equality and dignity.", "M1"),
                s(
                  "Suggest practical steps",
                  "Mediation, shared rules, reconciliation.",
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
