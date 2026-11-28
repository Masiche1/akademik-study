import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  net,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 7 Social Studies (Junior School), expansion strand B.
 * Strand 5: Political Development and Governance. Sub-strands cover
 * political development in Africa up to 1900, Kenya's constitution and
 * governance, human rights and citizenship, and African diasporas.
 * None of these topics appear in the existing grade 7 strands
 * (personal development; human origin, diversity and conflict). */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const systemsTable = table(
  ["Type of society", "How it was organised", "Examples"],
  [
    [
      "Kingdom",
      "A king or queen ruled with chiefs beneath; wealth and tribute flowed to the centre",
      "Asante in Ghana, Zulu in South Africa",
    ],
    [
      "Chieftaincy",
      "A chief led a smaller area, often with elders deciding by consensus",
      "Many Bantu communities of eastern and central Africa",
    ],
    [
      "Acephalous society",
      "No single ruler; decisions were made by elders or family heads",
      "The Ogiek and other hunter-gatherer communities",
    ],
    [
      "Clan or lineage",
      "Families traced common ancestry and settled disputes through elders",
      "Maasai sections and many pastoral communities",
    ],
  ],
  "Ways African societies organised politically before colonial rule",
);

const colonialFlow = flow(
  "How colonial rule changed African political systems",
  [
    [
      "Traditional systems",
      "Chiefs, kings and elders governed according to custom and consensus.",
    ],
    [
      "European contact",
      "Explorers, traders and missionaries arrived, followed by colonial powers seeking land and resources.",
    ],
    [
      "Colonial rule",
      "European powers divided Africa into colonies and imposed their own governors and laws.",
    ],
    [
      "Resistance and change",
      "People resisted through wars and protest; some traditional leaders were co-opted while others were removed.",
    ],
    [
      "Independence",
      "After the Second World War colonies gained independence and began building their own constitutions.",
    ],
  ],
  {
    caption:
      "Colonial rule replaced traditional systems but did not erase them completely.",
  },
);

const armsNet = net(
  "The three arms of government in Kenya",
  [
    ["exec", "Executive", 0.5, 0.08, "human", "process"],
    ["const", "2010 Constitution", 0.5, 0.5, "box", "store"],
    ["leg", "Legislature", 0.08, 0.82, "people", "process"],
    ["jud", "Judiciary", 0.92, 0.82, "scale", "process"],
  ],
  [
    ["const", "exec", "limits powers"],
    ["const", "leg", "makes laws"],
    ["const", "jud", "interprets laws"],
    ["leg", "exec", "passes laws", { bend: 0.15 }],
    ["exec", "jud", "enforces decisions", { bend: -0.15 }],
  ],
  [
    [
      "The Constitution is supreme",
      "Every arm of government must act within the Constitution.",
    ],
    [
      "Legislature",
      "Parliament (National Assembly and Senate) makes laws.",
    ],
    [
      "Executive",
      "The President, Deputy President and Cabinet implement laws.",
    ],
    [
      "Judiciary",
      "Courts interpret the law and settle disputes.",
    ],
  ],
  {
    caption:
      "Separation of powers stops any one arm from becoming too powerful.",
  },
);

const lawFlow = flow(
  "How a bill becomes law in Kenya",
  [
    [
      "Drafting",
      "A Member of Parliament or Ministry drafts a proposed law called a bill.",
    ],
    [
      "First reading",
      "The bill is introduced in Parliament and published for public comment.",
    ],
    [
      "Second and third readings",
      "Members debate and vote; if passed it goes to committee for detailed study.",
    ],
    [
      "Presidential assent",
      "The President signs the bill into law, or returns it to Parliament with reasons.",
    ],
    [
      "Implementation",
      "Government ministries and agencies put the law into practice.",
    ],
  ],
  {
    caption: "The law-making process involves debate, public input and checks.",
  },
);

const rightsTable = table(
  ["Category", "Examples", "Who is protected"],
  [
    [
      "Civil and political",
      "Right to life, freedom of speech, fair trial, vote",
      "Every person in Kenya",
    ],
    [
      "Economic",
      "Right to work, own property, fair wages",
      "Workers and property owners",
    ],
    [
      "Social",
      "Right to education, health care, housing",
      "Children, patients, tenants",
    ],
    [
      "Cultural",
      "Right to practise one's culture, use one's language",
      "All communities",
    ],
  ],
  "Categories of human rights in Kenya's Bill of Rights",
);

const rightsFlow = flow(
  "What happens when a right is violated",
  [
    [
      "Report",
      "Tell a teacher, parent, chief, police officer or a rights organisation such as the Kenya National Commission on Human Rights.",
    ],
    [
      "Investigation",
      "The relevant body checks whether the right was really violated.",
    ],
    [
      "Remedy",
      "The offender may be punished, the victim compensated, or the practice stopped.",
    ],
    [
      "Prevention",
      "Laws, education and community awareness stop similar violations recurring.",
    ],
  ],
  {
    caption: "Rights are protected by reporting violations and seeking remedies.",
  },
);

const dutiesTable = table(
  ["Right", "Matching duty"],
  [
    ["Right to vote", "Vote in elections and respect the results"],
    ["Right to education", "Attend school regularly and work hard"],
    ["Right to a clean environment", "Avoid littering and protect water sources"],
    ["Right to safety", "Obey laws and report crimes"],
  ],
  "Every right has a matching responsibility",
);

const diasporaFlow = ring(
  "Causes of the African diaspora",
  [
    [
      "Capture and enslavement",
      "Millions of Africans were captured and shipped across the Atlantic between the 1500s and 1800s.",
      "warning",
    ],
    [
      "Colonial labour migration",
      "Colonial powers moved Africans to work on farms, mines and construction in other regions.",
      "shovel",
    ],
    [
      "Wars and persecution",
      "People fled conflicts, political persecution and drought to survive.",
      "shield",
    ],
    [
      "Seeking opportunities",
      "Many moved voluntarily for education, work and a better life abroad.",
      "globe",
    ],
  ],
  {
    centre: "People leave Africa",
    caption:
      "For different reasons, millions of Africans and their descendants now live outside the continent.",
  },
);

const diasporaTable = table(
  ["Effect", "Example"],
  [
    [
      "Cultural spread",
      "African music, dance, food and religion shaped cultures in the Americas and Caribbean",
    ],
    [
      "Remittances",
      "Diaspora communities send billions of shillings home to families each year",
    ],
    [
      "Brain drain",
      "Skilled professionals leave for better pay, weakening local services",
    ],
    [
      "Diaspora engagement",
      "Diaspora groups invest in businesses, schools and development projects back home",
    ],
    [
      "Identity and return",
      "Descendants reconnect with African heritage through visits, culture and Pan-African movements",
    ],
  ],
  "Effects of the African diaspora",
);

const diasporaFlowMissing = flow(
  "The journey of the African diaspora (one cause missing)",
  [
    ["Leaving home", "People left Africa for different reasons."],
    ["?", "Millions were captured and forced onto ships."],
    ["Life abroad", "Diaspora communities formed in the Americas and beyond."],
    ["Links continue", "Remittances, culture and return visits keep ties alive."],
  ],
);

/* ------------------------------------------------------------------ */
/* Strand: Political Development and Governance                         */
/* ------------------------------------------------------------------ */

export const socialStudies7ExpandB: StrandSeed = {
  slug: "political-development-and-governance",
  title: "Political Development and Governance",
  subStrands: [
    {
      slug: "political-development-in-africa-and-kenya",
      title: "Political Development in Africa and Kenya",
      description:
        "Trace how African societies organised politically before colonial rule and understand Kenya's constitution and the three arms of government.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "political-systems-in-africa-up-to-1900",
          title: "Political systems in Africa up to 1900",
          summary:
            "Describe how African societies such as the Asante, the Zulu and the Ogiek organised politically before colonial rule.",
          lesson: {
            objectives: [
              "Define chieftaincy, kingdom and acephalous society",
              "Give examples of African political systems before 1900",
              "Explain how colonial rule changed traditional systems",
            ],
            explanation: [
              "Before colonial rule, African societies were politically organised in different ways. Some were kingdoms ruled by kings or queens, like the Asante of Ghana and the Zulu of South Africa. In a kingdom, the ruler was supported by chiefs and elders, and wealth such as gold or cattle flowed to the centre.",
              "Many societies were chieftaincies — smaller areas led by a chief who governed with the advice of elders. Decisions were often made by consensus, meaning people discussed until most agreed. Some communities, like the Ogiek hunter-gatherers, had acephalous societies with no single ruler; elders or family heads made decisions for the group.",
              "These systems were not primitive or chaotic. They had rules, courts, rituals and ways of resolving disputes. From the 1500s onward, European explorers, traders and missionaries arrived, and by the late 1800s colonial powers divided Africa into colonies, imposed governors and changed the political map. Independence in the 1960s brought new constitutions, but many traditional leaders still hold respect in their communities.",
            ],
            keyFacts: [
              {
                title: "Kingdom",
                statement:
                  "A society ruled by a king or queen with chiefs beneath; examples include Asante and Zulu.",
              },
              {
                title: "Chieftaincy",
                statement:
                  "A smaller area led by a chief who governs with elders, often by consensus.",
              },
              {
                title: "Acephalous society",
                statement:
                  "A society with no single ruler, like the Ogiek, where elders decide.",
              },
              {
                title: "Colonial change",
                statement:
                  "European powers replaced or weakened traditional political systems during colonial rule.",
              },
            ],
            workedExample: {
              problem:
                "The Zulu kingdom had a king, army regiments and age sets. The Ogiek had no king and elders settled disputes. Classify each as a kingdom or an acephalous society.",
              steps: [
                "The Zulu had a central ruler and organised military: a kingdom.",
                "The Ogiek had no single ruler and elders decided: an acephalous society.",
              ],
              answer: "Zulu — kingdom; Ogiek — acephalous society",
            },
            commonMistakes: [
              "Thinking traditional African systems had no leadership — chiefs, kings and elders all governed",
              "Confusing a chieftaincy with a kingdom — a kingdom is larger and more centralised",
              "Believing colonial rule created all African political organisation — it replaced earlier systems",
            ],
            realLifeLink:
              "In Kenya today, the Luhya have Batsotso, Batsamia and other traditional leaders, while the Maasai still recognise laibons — showing traditional systems survived alongside modern government.",
            diagrams: [systemsTable, colonialFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Kingdom",
              statement:
                "A political system ruled by a king or queen, supported by chiefs and elders.",
            },
            {
              kind: "definition",
              title: "Chieftaincy",
              statement:
                "A smaller political unit led by a chief who governs with elders, often by consensus.",
            },
            {
              kind: "principle",
              title: "Diverse systems",
              statement:
                "Africa had many political systems — kingdoms, chieftaincies and acephalous societies — before colonial rule.",
            },
          ],
          questions: [
            q1(
              "ss7b-polsys-01",
              "foundation",
              "A kingdom is best described as:",
              mcq([
                "A small family with no leader",
                "A society ruled by a king or queen supported by chiefs and elders",
                "A group that meets only during harvest",
                "A colony ruled by a foreign governor",
              ], 1),
              "A society ruled by a king or queen supported by chiefs and elders",
              ["Recall the definition of a kingdom."],
            ),
            q1(
              "ss7b-polsys-02",
              "foundation",
              "Which African kingdom is correctly matched with its region?",
              mcq([
                "Asante — South Africa",
                "Zulu — Ghana",
                "Asante — Ghana",
                "Zulu — Egypt",
              ], 2),
              "Asante — Ghana",
              ["The Asante kingdom was in present-day Ghana; the Zulu were in South Africa."],
              systemsTable,
            ),
            q1(
              "ss7b-polsys-03",
              "foundation",
              "An acephalous society is one that:",
              mcq([
                "Has a king ruling from a palace",
                "Has no single ruler; decisions are made by elders",
                "Is ruled by a foreign power",
                "Has only one family",
              ], 1),
              "Has no single ruler; decisions are made by elders",
              ["Acephalous means leaderless at the top."],
            ),
            q1(
              "ss7b-polsys-04",
              "foundation",
              "The Ogiek are an example of:",
              mcq(["A kingdom", "A chieftaincy", "An acephalous society", "A colony"], 2),
              "An acephalous society",
              ["The Ogiek had no single ruler; elders made decisions."],
            ),
            q1(
              "ss7b-polsys-05",
              "foundation",
              "In many African chieftaincies, decisions were made mainly by:",
              mcq([
                "The youngest member",
                "A foreign governor",
                "Elders through discussion and consensus",
                "A written constitution",
              ], 2),
              "Elders through discussion and consensus",
              ["Consensus means agreeing after discussion."],
            ),
            q1(
              "ss7b-polsys-06",
              "foundation",
              "What is consensus?",
              mcq([
                "A vote by the king only",
                "A decision reached when most people agree after discussion",
                "A law written by foreigners",
                "A punishment decided by soldiers",
              ], 1),
              "A decision reached when most people agree after discussion",
              ["Consensus is agreement through discussion."],
            ),
            q1(
              "ss7b-polsys-07",
              "foundation",
              "Which of these was a feature of the Asante kingdom?",
              mcq([
                "It had no organised army",
                "It was ruled by a king with chiefs beneath him",
                "It was ruled entirely by European governors",
                "It had no contact with trade",
              ], 1),
              "It was ruled by a king with chiefs beneath him",
              ["The Asante had a centralised kingdom with chiefs."],
            ),
            q1(
              "ss7b-polsys-08",
              "foundation",
              "Name two types of African political system that existed before colonial rule.",
              text([
                "kingdom and chieftaincy",
                "kingdom, chieftaincy, acephalous society",
                "kingdoms and clan or lineage systems",
              ]),
              "e.g. kingdom and chieftaincy",
              ["Any two correct types.", "Recall the systems table."],
            ),
            q1(
              "ss7b-polsys-09",
              "foundation",
              "A chief who governs a smaller area with the help of elders leads a:",
              mcq(["Kingdom", "Chieftaincy", "Republic", "Colony"], 1),
              "Chieftaincy",
              ["A chieftaincy is smaller and led by a chief."],
            ),
            q1(
              "ss7b-polsys-10",
              "standard",
              "Explain two ways in which traditional African political systems were organised.",
              text([
                "some were centralised kingdoms with kings and chiefs; others were chieftaincies or acephalous societies where elders decided by consensus",
                "kingdoms had rulers and armies while acephalous societies had elder councils",
                "centralised systems like Asante and Zulu, decentralised systems like Ogiek",
              ]),
              "Kingdoms were centralised under rulers; chieftaincies and acephalous societies relied on chiefs and elders",
              ["Must describe two different systems.", "Give correct examples."],
            ),
            q1(
              "ss7b-polsys-11",
              "standard",
              "Why were African traditional political systems NOT simply 'primitive' or 'chaotic'?",
              text([
                "they had rules, courts, rituals, leadership structures and ways of resolving disputes",
                "they were organised with chiefs, elders, laws and customs",
                "they had clear leadership and dispute-resolution methods",
              ]),
              "Because they had organised leadership, rules, courts and dispute-resolution methods",
              ["Must give organised features.", "Avoid calling them primitive."],
            ),
            q1(
              "ss7b-polsys-12",
              "standard",
              "Study the flow chart. Which event came FIRST in changing African political systems?",
              mcq(
                [
                  "Independence of colonies",
                  "European contact by explorers and traders",
                  "Imposition of colonial rule",
                  "Traditional systems of chiefs and kings",
                ],
                3,
              ),
              "Traditional systems of chiefs and kings",
              ["Traditional systems existed before European contact."],
              colonialFlow,
            ),
            q1(
              "ss7b-polsys-13",
              "standard",
              "What did colonial rule do to traditional African political systems?",
              mcq(
                [
                  "It strengthened all traditional kingdoms",
                  "It replaced or weakened them by imposing foreign governors and laws",
                  "It had no effect on them",
                  "It created the first African constitutions",
                ],
                1,
              ),
              "It replaced or weakened them by imposing foreign governors and laws",
              ["Colonial powers imposed their own systems."],
            ),
            q1(
              "ss7b-polsys-14",
              "standard",
              "After independence, African countries began building:",
              mcq([
                "Colonial governments",
                "Their own constitutions and political systems",
                "Foreign trading companies",
                "Traditional kingdoms only",
              ], 1),
              "Their own constitutions and political systems",
              ["Independence brought self-rule and new constitutions."],
            ),
            q1(
              "ss7b-polsys-15",
              "standard",
              "Compare a kingdom and an acephalous society, giving one example of each.",
              text([
                "a kingdom has a king or queen ruling with chiefs, like the Asante or Zulu; an acephalous society has no single ruler and elders decide, like the Ogiek",
                "kingdom = centralised rule (Zulu); acephalous = elder-led (Ogiek)",
                "kingdoms are ruled by kings while acephalous societies are ruled by elders without a king",
              ]),
              "A kingdom is ruled by a king or queen with chiefs (e.g. Asante); an acephalous society has no single ruler and elders decide (e.g. Ogiek)",
              ["Must contrast with examples.", "Correct example for each."],
            ),
            q1(
              "ss7b-polsys-16",
              "standard",
              "Some African leaders resisted colonial rule while others co-operated with it. Give one reason why a leader might co-operate.",
              text([
                "to protect their people, gain access to new tools or keep some authority under the new system",
                "to avoid punishment or to benefit from trade and education",
                "co-operation could protect communities and preserve influence",
              ]),
              "e.g. to protect their people or retain some influence under the new system",
              ["Accept any reasonable reason.", "Think of protection or benefit."],
            ),
            q1(
              "ss7b-polsys-17",
              "standard",
              "The Maasai recognise age sets and laibons as part of their political organisation. This shows that:",
              mcq([
                "All Maasai live in one kingdom",
                "Traditional political organisation can exist alongside modern government",
                "The Maasai have no leadership",
                "Age sets are a colonial invention",
              ], 1),
              "Traditional political organisation can exist alongside modern government",
              ["Traditional systems survived colonial and post-independence rule."],
            ),
            q1(
              "ss7b-polsys-18",
              "advanced",
              "A historian says: 'African societies before 1900 had no politics because they had no written constitutions.' Evaluate this claim with evidence.",
              text([
                "the claim is wrong — kingdoms like Asante had kings, chiefs, armies and laws; chieftaincies and acephalous societies used elders and customs for governance; written constitutions are not the only form of political organisation",
                "politics existed through kings, chiefs, elders, consensus and customary law, not only written constitutions",
                "false — traditional systems were organised politically without written constitutions",
              ]),
              "The claim is wrong: African societies had kings, chiefs, elders, armies and customary laws — politics does not require written constitutions",
              ["Must refute with evidence.", "Mention at least two systems."],
            ),
            q1(
              "ss7b-polsys-19",
              "advanced",
              "Explain how the arrival of European powers changed the political map of Africa.",
              text([
                "colonial powers divided Africa into colonies at the Berlin Conference, imposed governors and borders that ignored ethnic groups, replacing or weakening traditional rulers",
                "Europeans drew colonial boundaries, installed foreign administrators and dismantled many traditional political systems",
                "colonialism introduced foreign rule and new borders that disrupted existing political organisation",
              ]),
              "Colonial powers divided Africa into colonies with imposed borders and governors, disrupting traditional political systems",
              ["Must mention imposed borders/rule.", "Link to change in political organisation."],
            ),
            q1(
              "ss7b-polsys-20",
              "advanced",
              "Why might a modern Kenyan still respect a traditional chief or elder even though they have no constitutional power?",
              text([
                "because they represent cultural identity, settle community disputes by custom and command respect earned over generations",
                "traditional leaders carry cultural authority and help resolve disputes locally",
                "they embody heritage and community leadership beyond formal government",
              ]),
              "Because they represent cultural identity, settle disputes by custom and hold respect earned over generations",
              ["Must link to culture or community role.", "Go beyond 'they are leaders'."],
            ),
            q1(
              "ss7b-polsys-21",
              "advanced",
              "Some African countries kept elements of traditional systems after independence. Give one benefit and one problem of this.",
              text([
                "benefit: cultural continuity and local legitimacy; problem: tension between customary and constitutional law, or unequal treatment of groups",
                "benefit: preserves culture and community trust; problem: conflicts with modern rights or national laws",
                "benefit: strengthens identity; problem: may clash with constitutional equality",
              ]),
              "Benefit: cultural continuity and legitimacy; problem: possible conflict with constitutional law or equal rights",
              ["Must give both sides.", "Balanced judgement."],
            ),
            bq({
              key: "ss7b-polsys-22",
              difficulty: "standard",
              prompt:
                "Describe the political organisation of ONE African society before 1900 and explain how colonial rule affected it.",
              answer: text([
                "the Asante kingdom had a king, chiefs and organised military before 1900; colonial rule later made Ghana a British colony and weakened the kingdom's independence",
                "the Zulu had a centralised kingdom under Shaka; British colonial rule later took control of the region",
                "a chieftaincy or acephalous society like the Ogiek was governed by elders; colonial rule imposed foreign administration over the area",
              ]),
              finalAnswer:
                "e.g. The Asante kingdom (king, chiefs, army) was later made a British colony, weakening its independence",
              steps: [
                [
                  "Name the society and describe its political organisation correctly.",
                  "Correct description of a system.",
                  "M1",
                ],
                [
                  "Explain the effect of colonial rule on that society.",
                  "Correct link to colonial change.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any well-described society: Asante, Zulu, Ogiek, Maasai or a chieftaincy.",
              ],
            }),
            q1(
              "ss7b-polsys-23",
              "advanced",
              "In the flow chart, what does the step 'Independence' lead to?",
              mcq(
                [
                  "Immediate return to kingdoms",
                  "Building new constitutions and political systems",
                  "Permanent colonial rule",
                  "Disappearance of all leaders",
                ],
                1,
              ),
              "Building new constitutions and political systems",
              ["After independence, countries created their own governments."],
              colonialFlow,
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "kenyas-constitution-and-government",
          title: "Kenya's constitution and government",
          summary:
            "Explain the 2010 Constitution, the three arms of government and how a bill becomes law.",
          lesson: {
            objectives: [
              "Describe the 2010 Constitution of Kenya",
              "Name the three arms of government and their roles",
              "Outline the steps by which a bill becomes law",
            ],
            explanation: [
              "A constitution is the supreme law of a country — the highest set of rules that every person and every government must follow. Kenya's current constitution was adopted in 2010 after a referendum. It created a devolved system: power is shared between the national government and 47 county governments, each with a governor and county assembly.",
              "Government is divided into three arms to prevent any one person or group from having too much power. The executive (President, Deputy President and Cabinet) implements laws and policies. The legislature (National Assembly and Senate) makes laws and represents the people. The judiciary (courts) interprets the law and settles disputes. The Constitution sits above all three and checks their powers.",
              "A proposed law called a bill passes through Parliament: it is drafted, published for public comment, debated in readings, and if passed it goes to the President for assent — the President's signature that turns it into law. If the President returns it, Parliament can pass it again with a special majority.",
            ],
            keyFacts: [
              {
                title: "Constitution",
                statement:
                  "The supreme law of the land; Kenya's was adopted in 2010.",
              },
              {
                title: "Devolution",
                statement:
                  "Sharing power between national and 47 county governments.",
              },
              {
                title: "Three arms",
                statement:
                  "Executive implements, legislature makes laws, judiciary interprets them.",
              },
              {
                title: "Assent",
                statement:
                  "The President's signature that turns an approved bill into law.",
              },
            ],
            workedExample: {
              problem:
                "A court rules that a county government acted unconstitutionally. Which arm of government made this decision and why?",
              steps: [
                "Courts interpret the law and settle disputes: that is the judiciary.",
                "The ruling checks the county government against the Constitution.",
              ],
              answer:
                "The judiciary — it interprets the Constitution and checks that government acts within it",
            },
            commonMistakes: [
              "Thinking the President makes laws — the legislature makes laws; the President only gives assent",
              "Believing county governments are independent countries — they are part of one Kenya",
              "Forgetting that the Constitution is above all three arms of government",
            ],
            realLifeLink:
              "When Parliament debated the 2010 Constitution, citizens voted in a referendum — showing that the supreme law belongs to the people, not just leaders.",
            diagrams: [armsNet, lawFlow, rightsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Constitution",
              statement:
                "The supreme law of a country that all persons and governments must obey.",
            },
            {
              kind: "principle",
              title: "Separation of powers",
              statement:
                "Executive, legislature and judiciary are separated so no one arm becomes too powerful.",
            },
            {
              kind: "principle",
              title: "Rule of law",
              statement:
                "Everyone, including leaders, is subject to the law and the Constitution.",
            },
          ],
          questions: [
            q1(
              "ss7b-const-01",
              "foundation",
              "A constitution is:",
              mcq([
                "A list of political party members",
                "The supreme law of a country that everyone must obey",
                "A type of election",
                "A government ministry",
              ], 1),
              "The supreme law of a country that everyone must obey",
              ["The constitution is the highest law."],
            ),
            q1(
              "ss7b-const-02",
              "foundation",
              "Kenya's current constitution was adopted in:",
              mcq(["1963", "1978", "2010", "1992"], 2),
              "2010",
              ["The 2010 Constitution replaced the earlier one after a referendum."],
            ),
            q1(
              "ss7b-const-03",
              "foundation",
              "Which year did Kenyans vote for the current constitution in a referendum?",
              mcq(["2010", "2013", "2002", "1982"], 0),
              "2010",
              ["The constitution was adopted in 2010."],
            ),
            q1(
              "ss7b-const-04",
              "foundation",
              "Devolution in Kenya means:",
              mcq([
                "Giving all power to the President",
                "Sharing power between national and county governments",
                "Abolishing county governments",
                "Importing foreign laws",
              ], 1),
              "Sharing power between national and county governments",
              ["Devolution shares power to the counties."],
            ),
            q1(
              "ss7b-const-05",
              "foundation",
              "How many county governments does Kenya have under the 2010 Constitution?",
              mcq(["10", "23", "34", "47"], 3),
              "47",
              ["Kenya has 47 counties."],
            ),
            q1(
              "ss7b-const-06",
              "foundation",
              "The arm of government that MAKES laws is:",
              mcq([
                "The executive",
                "The judiciary",
                "The legislature",
                "The police",
              ], 2),
              "The legislature",
              ["Parliament makes laws."],
            ),
            q1(
              "ss7b-const-07",
              "foundation",
              "The President and Cabinet form part of the:",
              mcq([
                "Legislature",
                "Judiciary",
                "Executive",
                "County assembly",
              ], 2),
              "Executive",
              ["The executive implements laws."],
            ),
            q1(
              "ss7b-const-08",
              "foundation",
              "Courts that interpret the law belong to the:",
              mcq([
                "Executive",
                "Legislature",
                "Judiciary",
                "Media",
              ], 2),
              "Judiciary",
              ["The judiciary settles disputes and interprets laws."],
            ),
            q1(
              "ss7b-const-09",
              "foundation",
              "A proposed law before it is passed is called a:",
              mcq(["Act", "Bill", "Edict", "Decree only"], 1),
              "Bill",
              ["A bill becomes an Act (law) after assent."],
            ),
            q1(
              "ss7b-const-10",
              "standard",
              "Name the three arms of government in Kenya.",
              text([
                "executive, legislature and judiciary",
                "the executive, the parliament and the courts",
                "president and cabinet, parliament, courts",
              ]),
              "Executive, legislature and judiciary",
              ["All three must be named.", "Recall the arms of government."],
            ),
            q1(
              "ss7b-const-11",
              "standard",
              "Why did Kenya adopt a new constitution in 2010?",
              text([
                "to share power through devolution, strengthen rights and improve governance after years of one-party rule",
                "to devolve power to counties and expand democratic rights",
                "to replace the old constitution with a more democratic one",
              ]),
              "To devolve power to counties, expand rights and improve democratic governance",
              ["Must link to devolution or rights.", "Context: post one-party era."],
            ),
            q1(
              "ss7b-const-12",
              "standard",
              "Study the network diagram. What is the role of the Constitution in relation to the three arms?",
              mcq(
                [
                  "It is just another law made by Parliament",
                  "It is the supreme law that limits and guides all three arms",
                  "It applies only to the judiciary",
                  "It can be ignored by the President",
                ],
                1),
              "It is the supreme law that limits and guides all three arms",
              ["The Constitution is above all arms."],
              armsNet,
            ),
            q1(
              "ss7b-const-13",
              "standard",
              "What does 'assent' mean in the law-making process?",
              mcq(
                [
                  "The first debate in Parliament",
                  "The President's signature approving a bill into law",
                  "A court ruling on a law",
                  "The publication of a bill",
                ],
                1,
              ),
              "The President's signature approving a bill into law",
              ["Assent means formal approval."],
            ),
            q1(
              "ss7b-const-14",
              "standard",
              "Put these steps of law-making in the correct order: assent, drafting, debate in Parliament, public comment.",
              mcq(
                [
                  "Debate, drafting, public comment, assent",
                  "Drafting, public comment, debate in Parliament, assent",
                  "Assent, drafting, debate, public comment",
                  "Public comment, assent, drafting, debate",
                ],
                1,
              ),
              "Drafting, public comment, debate in Parliament, assent",
              ["Bills are drafted, commented on, debated, then assented."],
              lawFlow,
            ),
            q1(
              "ss7b-const-15",
              "advanced",
              "A Member of Parliament wants to change the law on school fees. Which arm does this person belong to, and what must happen for the change to become law?",
              text([
                "the legislature; the bill must pass through Parliament with debate and votes, then receive presidential assent",
                "MPs are in the legislature; the bill needs parliamentary approval and the President's signature",
                "legislature; the bill must be debated, passed by Parliament and signed by the President",
              ]),
              "The legislature; the bill must be debated and passed by Parliament, then signed by the President",
              ["Correct arm + process.", "Assent is required."],
            ),
            q1(
              "ss7b-const-16",
              "standard",
              "Why is separation of powers important in Kenya?",
              text([
                "it prevents any one arm from becoming too powerful and protects citizens from abuse of power",
                "it stops one arm controlling everything and ensures checks and balances",
                "it divides authority so no single institution dominates",
              ]),
              "It prevents any one arm from becoming too powerful and protects citizens from abuse",
              ["Must mention preventing abuse of power.", "Link to checks."],
            ),
            q1(
              "ss7b-const-17",
              "standard",
              "What is the role of a county government in Kenya?",
              mcq(
                [
                  "It makes national laws only",
                  "It provides local services like health, roads and markets within its county",
                  "It controls foreign policy",
                  "It interprets the Constitution",
                ],
                1,
              ),
              "It provides local services like health, roads and markets within its county",
              ["Counties deliver devolved services."],
            ),
            q1(
              "ss7b-const-18",
              "advanced",
              "A county assembly passes a by-law that contradicts the national Constitution. What should happen and which principle is involved?",
              text([
                "the courts can declare it unconstitutional because the Constitution is supreme; this is the principle of rule of law and judicial review",
                "the law is invalid since the Constitution is supreme over all laws; courts enforce this",
                "judges can strike it down as unconstitutional — the Constitution overrides all other laws",
              ]),
              "The courts can declare it unconstitutional because the Constitution is supreme over all laws",
              ["Must cite constitutional supremacy.", "Mention courts/role of judiciary."],
            ),
            q1(
              "ss7b-const-19",
              "advanced",
              "Explain how the three arms of government check each other in Kenya.",
              text([
                "Parliament makes laws but the President can refuse assent; courts can strike down unconstitutional laws; the executive must act within the law",
                "each arm limits the others: Parliament legislates, courts review laws and the executive enforces within constitutional limits",
                "checks include presidential veto power, judicial review and legislative oversight of the executive",
              ]),
              "Parliament makes laws, the President can refuse assent, and courts can strike down unconstitutional laws — each arm checks the others",
              ["Must give at least two checks.", "Show mutual limitation."],
            ),
            q1(
              "ss7b-const-20",
              "advanced",
              "Evaluate whether devolution has been good for Kenya. Give one advantage and one challenge.",
              text([
                "advantage: services reach locals faster and citizens participate in county decisions; challenge: some counties lack funds or capacity, and national-countty roles can overlap",
                "advantage: local ownership of services; challenge: uneven capacity and resources between counties",
                "advantage: accountability at local level; challenge: weak implementation in some counties",
              ]),
              "Advantage: faster, locally relevant services; challenge: uneven resources or capacity between counties",
              ["Must give both sides.", "Balanced evaluation."],
            ),
            q1(
              "ss7b-const-21",
              "advanced",
              "Why is public participation important when a bill is being made? Use the law-making process to support your answer.",
              text([
                "bills are published for public comment before debate, so citizens can suggest changes and MPs represent the people rather than making laws in secret",
                "public comment lets citizens influence laws and ensures Parliament represents the people",
                "it makes law-making democratic and accountable to citizens",
              ]),
              "Public comment lets citizens influence laws and keeps law-making accountable and democratic",
              ["Must link to the drafting/first-reading stage.","Democracy angle."],
            ),
            bq({
              key: "ss7b-const-22",
              difficulty: "standard",
              prompt:
                "A new bill to improve school feeding is introduced in Parliament. Outline the main steps it must pass through to become law.",
              answer: text([
                "the bill is drafted, published for public comment, debated and passed by Parliament, then signed by the President (assent) and implemented by ministries",
                "drafting, public consultation, parliamentary debate and vote, presidential assent, implementation",
                "bill drafted, first and second readings, committee review, passed by Parliament, signed by President",
              ]),
              finalAnswer:
                "Drafted, published for comment, debated and passed by Parliament, then signed by the President",
              steps: [
                [
                  "List the main stages of law-making.",
                  "Correct sequence of stages.",
                  "M1",
                ],
                [
                  "Include parliamentary passage and presidential assent.",
                  "Must mention assent or Parliament's role.",
                  "A1",
                ],
              ],
              notes: ["Accept simplified but correct sequences."],
            }),
            q1(
              "ss7b-const-23",
              "foundation",
              "Which of the following is a responsibility of the EXECUTIVE?",
              mcq([
                "Making laws",
                "Implementing laws and policies",
                "Interpreting the Constitution",
                "Electing senators",
              ], 1),
              "Implementing laws and policies",
              ["The executive carries out government work."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "human-rights-and-citizenship",
      title: "Human Rights and Citizenship",
      description:
        "Learn what human rights are, the duties of citizens and how rights are protected in Kenya.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "human-rights-and-freedoms",
          title: "Human rights and freedoms",
          summary:
            "Define human rights, identify their categories and explain what happens when a right is violated.",
          lesson: {
            objectives: [
              "Define human rights",
              "Identify categories of rights with examples",
              "Explain how rights are protected in Kenya",
            ],
            explanation: [
              "Human rights are the basic freedoms and entitlements every person has simply because they are human — they are not gifts from governments. The Universal Declaration of Human Rights (1948) lists them, and Kenya's 2010 Constitution includes a detailed Bill of Rights.",
              "Rights come in categories. Civil and political rights include life, freedom of speech, freedom of religion, fair trial and the right to vote. Economic rights include the right to work, own property and earn a fair wage. Social rights include education, health care and housing. Cultural rights protect the right to practise one's culture and language.",
              "Rights are not unlimited — they must be balanced against the rights of others and public order. A right to free movement, for example, does not allow dangerous driving. When a right is violated, the victim can report to police, a teacher, a chief, the Kenya National Commission on Human Rights or a court. Remedies include punishment for offenders, compensation for victims and changes to unfair practices.",
            ],
            keyFacts: [
              {
                title: "Human rights",
                statement:
                  "Basic freedoms and entitlements every person has by being human.",
              },
              {
                title: "UDHR",
                statement:
                  "The Universal Declaration of Human Rights, adopted in 1948.",
              },
              {
                title: "Categories",
                statement:
                  "Civil/political, economic, social and cultural rights.",
              },
              {
                title: "Bill of Rights",
                statement:
                  "Kenya's 2010 Constitution protects rights in detail.",
              },
            ],
            workedExample: {
              problem:
                "Classify each right: (a) right to education; (b) right to vote; (c) right to own property.",
              steps: [
                "Education is a social right — it concerns welfare and development.",
                "Voting is a civil and political right.",
                "Owning property is an economic right.",
              ],
              answer:
                "(a) social, (b) civil and political, (c) economic",
            },
            commonMistakes: [
              "Thinking rights are privileges granted by the government — they belong to every person",
              "Believing rights have no limits — they must respect others' rights and public order",
              "Thinking only adults have rights — children have rights too",
            ],
            realLifeLink:
              "When Kenya adopted the 2010 Constitution, it expanded rights including the right to health care and a clean environment — rights Kenyans can now claim in court.",
            diagrams: [rightsTable, rightsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Human rights",
              statement:
                "Basic freedoms and entitlements every person has simply for being human.",
            },
            {
              kind: "principle",
              title: "Universality",
              statement:
                "Rights belong to everyone regardless of age, sex, religion, ethnicity or wealth.",
            },
            {
              kind: "principle",
              title: "Interdependence",
              statement:
                "Rights must be balanced with the rights of others and the public interest.",
            },
          ],
          questions: [
            q1(
              "ss7b-rights-01",
              "foundation",
              "Human rights are:",
              mcq([
                "Privileges given only to government officials",
                "Basic freedoms every person has simply for being human",
                "Rules made by schools",
                "Rewards for good behaviour only",
              ], 1),
              "Basic freedoms every person has simply for being human",
              ["Rights are inherent, not granted."],
            ),
            q1(
              "ss7b-rights-02",
              "foundation",
              "The Universal Declaration of Human Rights was adopted in:",
              mcq(["1945", "1948", "1963", "2010"], 1),
              "1948",
              ["The UDHR dates from 1948."],
            ),
            q1(
              "ss7b-rights-03",
              "foundation",
              "The right to vote is a:",
              mcq([
                "Social right",
                "Economic right",
                "Civil and political right",
                "Cultural right only",
              ], 2),
              "Civil and political right",
              ["Voting is political participation."],
              rightsTable,
            ),
            q1(
              "ss7b-rights-04",
              "foundation",
              "The right to education is a:",
              mcq([
                "Economic right",
                "Social right",
                "Civil and political right",
                "No right at all",
              ], 1),
              "Social right",
              ["Education is a social right."],
            ),
            q1(
              "ss7b-rights-05",
              "foundation",
              "The right to own property is a:",
              mcq([
                "Economic right",
                "Social right",
                "Cultural right",
                "Political right only",
              ], 0),
              "Economic right",
              ["Property relates to economic life."],
            ),
            q1(
              "ss7b-rights-06",
              "foundation",
              "Who has human rights in Kenya?",
              mcq([
                "Only adults",
                "Only citizens",
                "Every person, regardless of age or status",
                "Only government workers",
              ], 2),
              "Every person, regardless of age or status",
              ["Rights are universal."],
            ),
            q1(
              "ss7b-rights-07",
              "foundation",
              "Kenya's Bill of Rights is found in:",
              mcq([
                "The Old Testament",
                "School rules",
                "The 2010 Constitution",
                "The census form",
              ], 2),
              "The 2010 Constitution",
              ["The Constitution contains the Bill of Rights."],
            ),
            q1(
              "ss7b-rights-08",
              "foundation",
              "The right to practise one's culture and language is a:",
              mcq([
                "Economic right",
                "Political right",
                "Cultural right",
                "No right",
              ], 2),
              "Cultural right",
              ["Culture and language relate to identity."],
            ),
            q1(
              "ss7b-rights-09",
              "foundation",
              "Name TWO civil and political rights.",
              text([
                "right to life and right to vote",
                "freedom of speech and fair trial",
                "right to life, freedom of speech, fair trial, vote",
              ]),
              "e.g. right to life and freedom of speech",
              ["Any two correct civil/political rights."],
            ),
            q1(
              "ss7b-rights-10",
              "standard",
              "Explain why human rights are called 'universal'.",
              text([
                "because they belong to every human being regardless of nationality, age, race, religion or status",
                "every person everywhere has them simply by being human",
                "they apply to all people without discrimination",
              ]),
              "Because every human being has them regardless of nationality, age, race or status",
              ["Must convey 'all people'.", "Mention non-discrimination."],
            ),
            q1(
              "ss7b-rights-11",
              "standard",
              "A school refuses to admit a girl because she is pregnant. Which right is being violated and what category does it belong to?",
              text([
                "the right to education, a social right; she cannot be denied education because of pregnancy",
                "right to education (social right) — discrimination violates it",
                "education is a social right and must not be denied",
              ]),
              "The right to education, a social right, is violated by discrimination",
              ["Correct right + category.", "Note the discrimination."],
            ),
            q1(
              "ss7b-rights-12",
              "standard",
              "Do human rights have limits? Explain with an example.",
              text([
                "yes — rights must be balanced with others' rights and public order, e.g. free speech does not allow false accusations that harm others",
                "rights are limited by the rights of others and public safety, like freedom of movement does not permit reckless driving",
                "yes, they cannot override others' rights or endanger public order",
              ]),
              "Yes — rights are limited by other people's rights and public order",
              ["Must give an example.", "Balance, not unlimited."],
            ),
            q1(
              "ss7b-rights-13",
              "standard",
              "Study the flow chart. Name TWO places a victim of a rights violation can report the matter.",
              text([
                "police, teacher, chief, Kenya National Commission on Human Rights, court",
                "police or KNCHR or a court or a teacher or parent",
                "any two: police, KNCHR, courts, teachers, chiefs, parents",
              ]),
              "e.g. police and the Kenya National Commission on Human Rights",
              ["Any two valid reporting channels."],
              rightsFlow,
            ),
            q1(
              "ss7b-rights-14",
              "standard",
              "What is the difference between a right and a privilege?",
              text([
                "a right belongs to everyone by being human; a privilege is a special benefit granted to only some people",
                "rights are universal and inherent; privileges are special permissions for certain groups",
                "rights you cannot lose; privileges are given to few",
              ]),
              "A right is universal and inherent to all people; a privilege is a special benefit granted to only some",
              ["Must contrast universal vs special.","Clear distinction."],
            ),
            q1(
              "ss7b-rights-15",
              "standard",
              "Children have the right to protection from harmful work and abuse. Which document specifically protects children's rights?",
              mcq([
                "The Kenya Defence Forces manual",
                "The Convention on the Rights of the Child",
                "The census questionnaire",
                "The national anthem",
              ], 1),
              "The Convention on the Rights of the Child",
              ["CRC protects children specifically."],
            ),
            q1(
              "ss7b-rights-16",
              "advanced",
              "A worker is paid less than the minimum wage. Which right is violated and what remedy might apply?",
              text([
                "the right to fair wages (economic right); the worker can report to labour authorities or a court for compensation",
                "economic right to fair pay; remedy is reporting to authorities or courts for payment of owed wages",
                "right to fair wages violated; seek remedy through labour office or court",
              ]),
              "The right to fair wages (economic) is violated; remedy is reporting to labour authorities or courts",
              ["Right + remedy.", "Economic category."],
            ),
            q1(
              "ss7b-rights-17",
              "standard",
              "Why does Kenya need a Bill of Rights in its Constitution rather than relying only on laws?",
              text([
                "constitutional rights are supreme and cannot be easily changed by ordinary laws or governments, protecting citizens from abuse",
                "constitutional rights are higher law, harder to remove, so governments cannot easily take them away",
                "putting rights in the Constitution makes them supreme and protected from ordinary legislation",
              ]),
              "Constitutional rights are supreme law, harder to change, so they protect citizens from abuse by governments",
              ["Must mention supremacy/protection.", "Contrast with ordinary laws."],
            ),
            q1(
              "ss7b-rights-18",
              "advanced",
              "A freedom fighter argues: 'Rights are Western ideas imposed on Africa.' Evaluate this claim using the UDHR and African experience.",
              text([
                "the claim is partly wrong — rights like dignity, community and fairness are universal values; the UDHR was written with global input including African delegates, and Kenya's own Constitution now guarantees rights",
                "rights are universal human values, not only Western; the UDHR involved many nations and Kenya adopted rights in its Constitution",
                "the claim ignores that rights protect all humans; UDHR is global and Kenya's Constitution enshrines them",
              ]),
              "The claim is wrong: rights are universal values, the UDHR involved global input, and Kenya's Constitution guarantees them",
              ["Must challenge with evidence.", "Mention UDHR or Kenya's constitution."],
            ),
            q1(
              "ss7b-rights-19",
              "advanced",
              "Two rights appear to conflict: a community wants to ban a minority religion's meeting, citing public order; the minority claims freedom of religion. How should this be resolved?",
              text([
                "both rights must be balanced — freedom of religion cannot be denied without strong justification, but the meeting must not threaten public order; courts weigh both claims",
                "balance is needed: protect religious freedom while ensuring public safety, possibly by regulating time/place rather than banning",
                "courts should weigh freedom of religion against genuine public-order concerns and choose a proportionate solution",
              ]),
              "Balance both rights — freedom of religion protected while ensuring genuine public order; a proportionate solution is needed",
              ["Must weigh both claims.", "Avoid one-sided answer."],
            ),
            q1(
              "ss7b-rights-20",
              "advanced",
              "Explain three ways Kenya protects human rights in practice.",
              text([
                "the Constitution's Bill of Rights, courts that hear rights cases, the Kenya National Commission on Human Rights, and public awareness/education",
                "constitutional protection, judicial review, KNCHR investigations and civic education",
                "Bill of Rights, courts, KNCHR and education about rights",
              ]),
              "e.g. Bill of Rights in the Constitution, courts, KNCHR and civic education",
              ["Any three valid mechanisms.", "Be specific to Kenya."],
            ),
            bq({
              key: "ss7b-rights-21",
              difficulty: "standard",
              prompt:
                "A pupil's right to education is threatened when her family cannot afford fees. Identify the right category and suggest two steps she or her community could take.",
              answer: text([
                "social right; steps: report to the school administration or sub-county education office, contact the Kenya National Commission on Human Rights or a legal aid organisation, or seek a bursary/scholarship",
                "right to education is social; report to education officials, KNCHR or seek financial aid",
                "social right — escalate to education officers, KNCHR or legal aid; seek scholarships",
              ]),
              finalAnswer:
                "The right to education (social right); report to education officials, KNCHR or seek financial aid",
              steps: [
                [
                  "Identify the right and its category correctly.",
                  "Education = social right.",
                  "B1",
                ],
                [
                  "Suggest two practical steps.",
                  "Any two valid actions.",
                  "M1",
                ],
                [
                  "Steps are realistic and linked to protection of rights.",
                  "Quality of suggestions.",
                  "A1",
                ],
              ],
              notes: ["Accept school administration, county officials, KNCHR, legal aid, bursaries."],
            }),
            q1(
              "ss7b-rights-22",
              "foundation",
              "Which of the following is a SOCIAL right?",
              mcq([
                "Right to vote",
                "Right to own land",
                "Right to health care",
                "Right to free speech",
              ], 2),
              "Right to health care",
              ["Health care is a social right."],
            ),
            q1(
              "ss7b-rights-23",
              "advanced",
              "Why is it important that human rights are written in the Constitution rather than only in ordinary laws? Give two reasons.",
              text([
                "constitutional rights are supreme over ordinary laws and harder for future governments to remove; they apply to everyone and can be enforced by courts",
                "they cannot easily be changed by parliament and they bind all government action",
                "supremacy and protection from arbitrary change",
              ]),
              "They are supreme law and harder to change, and courts can enforce them against any government",
              ["Two linked reasons.","Supremacy + enforceability/change difficulty."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "citizenship-and-responsibilities",
          title: "Citizenship and responsibilities",
          summary:
            "Define citizenship, list citizens' rights and duties, and explain national identity.",
          lesson: {
            objectives: [
              "Define citizenship and citizen",
              "Distinguish rights from responsibilities of citizens",
              "Describe how citizenship is acquired in Kenya",
            ],
            explanation: [
              "A citizen is a legal member of a country who owes loyalty to it and enjoys its protection. Kenya recognises citizenship by birth (born in Kenya or born abroad to Kenyan parents), by registration (e.g. married to a Kenyan or long-term resident) and by naturalisation (a foreigner who has lived in Kenya for the required period and applies successfully).",
              "Citizenship comes with both rights and responsibilities. Rights include voting, protection by the law, access to public services and the right to live and work anywhere in Kenya. Responsibilities — also called duties or obligations — include obeying the law, paying taxes, voting in elections, defending the country when required, protecting the environment and respecting other citizens' rights.",
              "Every right has a matching responsibility: the right to vote depends on citizens actually voting; the right to education depends on learners attending school; the right to a clean environment depends on everyone refusing to litter. A good citizen balances enjoying rights with performing duties.",
              "Kenya's national identity — the flag, anthem and motto 'Harambee' — expresses shared citizenship. Upholding national values such as patriotism, social justice, unity and rule of law makes citizenship meaningful beyond holding a passport.",
            ],
            keyFacts: [
              {
                title: "Citizen",
                statement:
                  "A legal member of a country who owes loyalty and enjoys protection.",
              },
              {
                title: "Acquisition",
                statement:
                  "By birth, registration or naturalisation.",
              },
              {
                title: "Responsibilities",
                statement:
                  "Obey laws, pay taxes, vote, protect environment, defend country.",
              },
              {
                title: "National identity",
                statement:
                  "Flag, anthem and motto 'Harambee' express shared citizenship.",
              },
            ],
            workedExample: {
              problem:
                "Amina was born in Nairobi to Kenyan parents but lives in Canada. Is she a Kenyan citizen? Explain how.",
              steps: [
                "She was born abroad to Kenyan parents.",
                "Citizenship passes by descent through Kenyan parents even if born abroad.",
              ],
              answer:
                "Yes — citizenship by descent through her Kenyan parents, regardless of birthplace",
            },
            commonMistakes: [
              "Thinking only people born in Kenya can be citizens — descent and naturalisation also count",
              "Confusing rights with responsibilities — citizens have both",
              "Believing voting is only a right — it is also a civic responsibility",
            ],
            realLifeLink:
              "Kenya's diaspora citizens can vote in elections even while living abroad — a right given to citizens by the 2010 Constitution.",
            diagrams: [dutiesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Citizen",
              statement:
                "A legal member of a country who owes loyalty and enjoys its protection.",
            },
            {
              kind: "principle",
              title: "Rights and duties",
              statement:
                "Citizenship balances rights (benefits) with responsibilities (duties).",
            },
            {
              kind: "principle",
              title: "Civic responsibility",
              statement:
                "Good citizens obey laws, pay taxes, vote and protect the community.",
            },
          ],
          questions: [
            q1(
              "ss7b-citizen-01",
              "foundation",
              "A citizen is:",
              mcq([
                "Any visitor to Kenya",
                "A legal member of a country who owes loyalty and enjoys protection",
                "Only a government worker",
                "Someone born in Nairobi only",
              ], 1),
              "A legal member of a country who owes loyalty and enjoys protection",
              ["Citizenship is a legal membership."],
            ),
            q1(
              "ss7b-citizen-02",
              "foundation",
              "Citizenship in Kenya can be acquired by:",
              mcq([
                "Birth only",
                "Birth, registration and naturalisation",
                "Buying a passport",
                "Living in Kenya for one day",
              ], 1),
              "Birth, registration and naturalisation",
              ["Three ways: birth, registration, naturalisation."],
            ),
            q1(
              "ss7b-citizen-03",
              "foundation",
              "A person born abroad to Kenyan parents is:",
              mcq([
                "Not a Kenyan citizen",
                "A Kenyan citizen by descent",
                "A visitor only",
                "Automatically a citizen of the birth country only",
              ], 1),
              "A Kenyan citizen by descent",
              ["Citizenship passes through Kenyan parents."],
            ),
            q1(
              "ss7b-citizen-04",
              "foundation",
              "Naturalisation means:",
              mcq([
                "Being born in Kenya",
                "A foreigner becoming a citizen after meeting legal requirements",
                "Losing citizenship",
                "Registering a birth",
              ], 1),
              "A foreigner becoming a citizen after meeting legal requirements",
              ["Naturalisation grants citizenship to foreigners."],
            ),
            q1(
              "ss7b-citizen-05",
              "foundation",
              "Which of the following is a RESPONSIBILITY of a Kenyan citizen?",
              mcq([
                "Receiving free health care",
                "Paying taxes",
                "Voting in elections is optional only",
                "Travelling abroad",
              ], 1),
              "Paying taxes",
              ["Paying taxes is a duty, not a right."],
            ),
            q1(
              "ss7b-citizen-06",
              "foundation",
              "The right to vote matches which responsibility?",
              mcq([
                "Paying taxes",
                "Voting in elections and respecting results",
                "Defending the country",
                "Keeping the environment clean",
              ], 1),
              "Voting in elections and respecting results",
              ["Rights pair with matching duties."],
              dutiesTable,
            ),
            q1(
              "ss7b-citizen-07",
              "foundation",
              "Kenya's national motto is:",
              mcq(["Harambee", "Umoja", "Nairobae", "Jambo"], 0),
              "Harambee",
              ["Harambee means 'pull together'."],
            ),
            q1(
              "ss7b-citizen-08",
              "foundation",
              "Name TWO responsibilities of a citizen.",
              text([
                "obeying laws and paying taxes",
                "voting and protecting the environment",
                "obey law, pay tax, vote, defend country, protect environment",
              ]),
              "e.g. obeying laws and paying taxes",
              ["Any two valid responsibilities."],
            ),
            q1(
              "ss7b-citizen-09",
              "foundation",
              "A refugee who has lived in Kenya for ten years and meets legal requirements may become a citizen through:",
              mcq([
                "Birth",
                "Registration",
                "Naturalisation",
                "Tourism",
              ], 2),
              "Naturalisation",
              ["Foreigners become citizens by naturalisation."],
            ),
            q1(
              "ss7b-citizen-10",
              "standard",
              "Distinguish between a citizen's rights and responsibilities with one example of each.",
              text([
                "rights are benefits like voting and protection by law; responsibilities are duties like obeying laws and paying taxes",
                "rights include voting and services; responsibilities include obeying laws and paying taxes",
                "rights = what you may do; responsibilities = what you must do, e.g. vote vs pay taxes",
              ]),
              "Rights are benefits (e.g. voting); responsibilities are duties (e.g. paying taxes)",
              ["Must define both + examples.", "Clear contrast."],
            ),
            q1(
              "ss7b-citizen-11",
              "standard",
              "Why should citizens vote in elections even when they are unhappy with all candidates?",
              text([
                "voting is both a right and a responsibility; participation keeps democracy alive and gives citizens a voice in choosing leaders",
                "voting expresses the people's will and is a civic duty; abstaining weakens democracy",
                "because it is a responsibility and helps choose accountable leaders",
              ]),
              "Voting is a civic responsibility that keeps democracy alive and gives citizens a voice",
              ["Duty + democracy reason.","Balanced argument."],
            ),
            q1(
              "ss7b-citizen-12",
              "standard",
              "A person says: 'I have rights, so I do not need to do anything for my country.' Explain why this view is wrong.",
              text([
                "rights come with responsibilities — paying taxes, obeying laws, voting and protecting the environment are the duties that make rights meaningful",
                "every right has a matching duty; enjoying rights while refusing duties harms society",
                "citizenship requires balancing rights with responsibilities",
              ]),
              "Rights come with responsibilities — taxes, laws, voting and environmental care",
              ["Must link rights to duties.","Reject the one-sided view."],
            ),
            q1(
              "ss7b-citizen-13",
              "standard",
              "Study the table. Which duty MATCHES the right to a clean environment?",
              mcq(
                [
                  "Paying taxes on time",
                  "Refusing to litter and protecting water sources",
                  "Voting in elections",
                  "Defending the country in war",
                ],
                1,
              ),
              "Refusing to litter and protecting water sources",
              ["Each right has a matching duty."],
              dutiesTable,
            ),
            q1(
              "ss7b-citizen-14",
              "standard",
              "Explain how a Kenyan citizen living abroad can still participate in national life.",
              text([
                "diaspora citizens can vote in elections, send remittances, invest in businesses and represent Kenya internationally",
                "they can vote, invest and maintain cultural ties through diaspora organisations",
                "through voting rights, remittances and investments back home",
              ]),
              "Diaspora citizens can vote in elections, send remittances and invest in Kenya",
              ["Any two valid forms.","Mention diaspora."],
            ),
            q1(
              "ss7b-citizen-15",
              "standard",
              "What are national values? Give two examples relevant to Kenyan citizenship.",
              text([
                "shared principles guiding how citizens should live together, e.g. patriotism, social justice, unity, rule of law, mutual respect",
                "values like patriotism, social justice, unity in diversity, rule of law",
                "e.g. patriotism and rule of law — principles for good citizenship",
              ]),
              "Shared principles such as patriotism, social justice, unity and rule of law",
              ["Any two correct national values."],
            ),
            q1(
              "ss7b-citizen-16",
              "standard",
              "Why might a country want citizens to pay taxes?",
              text([
                "taxes fund public services like schools, hospitals, roads and security that benefit all citizens",
                "taxes pay for government services and national development",
                "they finance public goods citizens rely on",
              ]),
              "Taxes fund public services like schools, hospitals and security",
              ["Must link taxes to services.","Explain purpose."],
            ),
            q1(
              "ss7b-citizen-17",
              "standard",
              "Compare citizenship by birth and naturalisation.",
              text([
                "citizenship by birth is automatic for those born in Kenya or to Kenyan parents; naturalisation is granted to foreigners who apply and meet legal requirements",
                "birth is automatic through birthplace or descent; naturalisation is earned by foreigners meeting conditions",
                "by birth = automatic; naturalisation = applied for by foreigners",
              ]),
              "Birth citizenship is automatic; naturalisation is granted to qualifying foreigners",
              ["Must contrast automatic vs applied.","Correct examples."],
            ),
            q1(
              "ss7b-citizen-18",
              "advanced",
              "A dual citizen holds Kenyan and British passports. Discuss one advantage and one problem this might create.",
              text([
                "advantage: access to opportunities in both countries; problem: divided loyalty, complex tax obligations or conflicting duties in times of crisis",
                "advantage: more opportunities; problem: divided allegiance or legal/tax complications",
                "advantage: flexibility; problem: questions of loyalty or dual obligations",
              ]),
              "Advantage: opportunities in two countries; problem: divided loyalty or complex obligations",
              ["Both sides.","Reasoned discussion."],
            ),
            q1(
              "ss7b-citizen-19",
              "advanced",
              "Some argue: 'Kenya should make voting compulsory like Australia.' Present arguments for and against.",
              text([
                "for: higher turnout makes elections truly representative; against: voting is a right, and forcing people may produce uninformed votes or violate freedom of choice",
                "for: ensures participation and legitimacy; against: it is a right, and compulsion may not create genuine engagement",
                "for: democratic legitimacy; against: individual freedom and possible apathy",
              ]),
              "For: legitimacy and representation; against: voting is a right and compulsion may not create genuine engagement",
              ["Both sides argued.","Balanced evaluation."],
            ),
            q1(
              "ss7b-citizen-20",
              "advanced",
              "Explain how national symbols like the flag and anthem strengthen citizenship.",
              text([
                "they create shared identity and remind citizens of common values, history and belonging to one nation",
                "symbols unite citizens around shared identity and patriotism",
                "they foster a sense of belonging and national unity",
              ]),
              "They create shared identity and remind citizens of common values and belonging",
              ["Identity + unity.","Link symbols to citizenship."],
            ),
            bq({
              key: "ss7b-citizen-21",
              difficulty: "standard",
              prompt:
                "A community notices plastic waste in the river. Relate this problem to citizenship by naming the matching right and duty, and suggest one action.",
              answer: text([
                "right to a clean environment; duty to protect the environment; action: organise a clean-up or stop littering and report polluters",
                "right: clean environment; duty: protect it; action: community clean-up or refuse to dump waste",
                "clean environment right matched by environmental protection duty; organise clean-up",
              ]),
              finalAnswer:
                "Right to a clean environment matched by the duty to protect it; organise a clean-up or stop littering",
              steps: [
                [
                  "Identify the matching right and duty.",
                  "Clean environment right + protection duty.",
                  "B1",
                ],
                [
                  "Suggest a realistic civic action.",
                  "Any practical action.",
                  "M1",
                ],
                [
                  "Action follows from the duty identified.",
                  "Logical link.",
                  "A1",
                ],
              ],
              notes: ["Accept clean-ups, reporting polluters, refusing to litter."],
            }),
            q1(
              "ss7b-citizen-22",
              "foundation",
              "Which is a RIGHT of a Kenyan citizen?",
              mcq([
                "Paying taxes",
                "Obeying traffic laws",
                "Access to public services such as schools and hospitals",
                "Defending the country",
              ], 2),
              "Access to public services such as schools and hospitals",
              ["Services are rights; taxes/laws are duties."],
            ),
            q1(
              "ss7b-citizen-23",
              "advanced",
              "Kenya recognises dual citizenship. Give one way this can benefit Kenya and one way it can challenge national loyalty.",
              text([
                "benefit: diaspora citizens invest, remit money and bring skills; challenge: divided allegiance or citizens with conflicting obligations during crises",
                "benefit: remittances and investment; challenge: questions of loyalty or dual duties",
                "benefit: links to global opportunities; problem: loyalty concerns",
              ]),
              "Benefit: diaspora investment and skills; challenge: divided loyalty or conflicting obligations",
              ["Both sides.","Kenya-specific reasoning."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "african-diasporas",
      title: "African Diasporas",
      description:
        "Understand why millions of Africans and their descendants live outside Africa and the effects of this movement.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "african-diaspora-meaning-and-causes",
          title: "The African diaspora: meaning and causes",
          summary:
            "Define the African diaspora and explain the historical and modern causes of African migration.",
          lesson: {
            objectives: [
              "Define the African diaspora",
              "Explain historical causes like the slave trade and colonial labour",
              "Describe modern causes of African migration",
            ],
            explanation: [
              "The African diaspora refers to people of African descent living outside the African continent and their descendants. It includes Africans who moved voluntarily for work or study and those forced to leave — most tragically, the millions captured and shipped across the Atlantic Ocean during the transatlantic slave trade between the 1500s and 1800s.",
              "Historical causes included the slave trade, colonial labour migration (Africans moved to work on plantations, mines and construction in other regions), wars, famine and political persecution. Many were taken to the Americas, the Caribbean, Europe and the Middle East, where their descendants formed distinct cultures.",
              "Modern causes include seeking better education and jobs, escaping conflict or drought, family reunification and the search for safety. Today, African diasporas are found worldwide — large communities in the United States, United Kingdom, Canada, the Middle East and increasingly Asia. Kenya itself has a large diaspora, with citizens in Europe, North America and the Gulf states.",
            ],
            keyFacts: [
              {
                title: "African diaspora",
                statement:
                  "People of African descent living outside Africa and their descendants.",
              },
              {
                title: "Slave trade",
                statement:
                  "Millions of Africans were forcibly taken across the Atlantic between the 1500s and 1800s.",
              },
              {
                title: "Colonial labour",
                statement:
                  "Colonial powers moved Africans to work on farms, mines and projects elsewhere.",
              },
              {
                title: "Modern migration",
                statement:
                  "People move for education, jobs, safety and family reunification.",
              },
            ],
            workedExample: {
              problem:
                "A Kenyan nurse moves to Saudi Arabia for a higher salary. Is she part of the African diaspora? Explain.",
              steps: [
                "She is an African living outside Africa.",
                "Diaspora includes voluntary migrants as well as those forced to leave.",
              ],
              answer:
                "Yes — she is part of the African diaspora because she is a Kenyan living and working abroad",
            },
            commonMistakes: [
              "Thinking the diaspora only means slaves — it includes all Africans abroad and their descendants",
              "Believing migration is always forced — many move voluntarily for opportunities",
              "Thinking diaspora communities lose all African culture — many preserve and adapt it",
            ],
            realLifeLink:
              "Kenya's diaspora sent home over KSh 400 billion in remittances in recent years — money that supports families, schools and businesses.",
            diagrams: [diasporaFlow, diasporaTable],
          },
          principles: [
            {
              kind: "definition",
              title: "African diaspora",
              statement:
                "People of African descent living outside Africa and their descendants.",
            },
            {
              kind: "property",
              title: "Causes",
              statement:
                "Diaspora resulted from forced migration (slave trade) and voluntary migration (work, study, safety).",
            },
            {
              kind: "principle",
              title: "Continued ties",
                statement:
                "Diaspora communities keep economic, cultural and family links with Africa.",
            },
          ],
          questions: [
            q1(
              "ss7b-diaspora-01",
              "foundation",
              "The African diaspora refers to:",
              mcq([
                "Only people who were enslaved",
                "People of African descent living outside Africa and their descendants",
                "Africans visiting Africa",
                "Tourists in Africa",
              ], 1),
              "People of African descent living outside Africa and their descendants",
              ["Diaspora = Africans abroad + descendants."],
              diasporaFlow,
            ),
            q1(
              "ss7b-diaspora-02",
              "foundation",
              "The transatlantic slave trade occurred mainly between:",
              mcq(["1900 and 2000", "The 1500s and 1800s", "1950 and 1975", "2000 and 2020"], 1),
              "The 1500s and 1800s",
              ["The slave trade lasted roughly 1500s–1800s."],
            ),
            q1(
              "ss7b-diaspora-03",
              "foundation",
              "Which was a HISTORICAL cause of the African diaspora?",
              mcq([
                "Looking for better schools",
                "The transatlantic slave trade",
                "Family reunification",
                "International sports",
              ], 1),
              "The transatlantic slave trade",
              ["Slave trade is the major historical cause."],
            ),
            q1(
              "ss7b-diaspora-04",
              "foundation",
              "Colonial labour migration happened when:",
              mcq([
                "Africans chose to holiday abroad",
                "Colonial powers moved Africans to work on plantations, mines and construction elsewhere",
                "Africans traded voluntarily with Europe",
                "Air travel became cheap",
              ], 1),
              "Colonial powers moved Africans to work on plantations, mines and construction elsewhere",
              ["Colonial powers organised labour migration."],
            ),
            q1(
              "ss7b-diaspora-05",
              "foundation",
              "A modern cause of African migration is:",
              mcq([
                "Being captured by traders",
                "Seeking better education or job opportunities abroad",
                "Forced enslavement",
                "Colonial labour drafts only",
              ], 1),
              "Seeking better education or job opportunities abroad",
              ["Modern migration is often voluntary."],
            ),
            q1(
              "ss7b-diaspora-06",
              "foundation",
              "Which region received many enslaved Africans during the slave trade?",
              mcq([
                "East Asia",
                "The Americas and the Caribbean",
                "Australia",
                "The Arctic",
              ], 1),
              "The Americas and the Caribbean",
              ["Enslaved Africans went mainly to the Americas."],
            ),
            q1(
              "ss7b-diaspora-07",
              "foundation",
              "The descendants of enslaved Africans in the Americas are part of the:",
              mcq([
                "Colonial administration",
                "African diaspora",
                "Slave traders' families only",
                "Indigenous tribes of Africa",
              ], 1),
              "African diaspora",
              ["Diaspora includes descendants abroad."],
            ),
            q1(
              "ss7b-diaspora-08",
              "foundation",
              "A Kenyan student studying medicine in Canada is part of the diaspora because she:",
              mcq([
                "Was enslaved",
                "Is an African living and studying outside Africa",
                "Is a tourist",
                "Works for the government",
              ], 1),
              "Is an African living and studying outside Africa",
              ["Voluntary migrants count as diaspora."],
            ),
            q1(
              "ss7b-diaspora-09",
              "foundation",
              "Name TWO destinations where large African diasporas live today.",
              text([
                "United States and United Kingdom",
                "Europe, North America and the Middle East",
                "USA, UK, Canada, Middle East",
              ]),
              "e.g. United States and United Kingdom",
              ["Any two correct destinations."],
            ),
            q1(
              "ss7b-diaspora-10",
              "standard",
              "Distinguish between FORCED and VOLUNTARY African migration with one example of each.",
              text([
                "forced: enslaved Africans shipped across the Atlantic; voluntary: Kenyans moving abroad for work, study or family",
                "forced = slave trade; voluntary = seeking jobs, education or safety",
                "forced migration was coerced (slavery); voluntary was chosen (work, study)",
              ]),
              "Forced: slave trade; voluntary: migration for work, study or family",
              ["Correct example for each.","Clear distinction."],
            ),
            q1(
              "ss7b-diaspora-11",
              "standard",
              "Explain how the slave trade created the African diaspora.",
              text([
                "millions of Africans were captured and shipped to the Americas and Caribbean, where they and their descendants formed new societies",
                "enslaved Africans were taken across the Atlantic and their descendants grew into diaspora communities",
                "forced transport of Africans created permanent communities abroad",
              ]),
              "Millions of enslaved Africans were taken to the Americas, where their descendants formed diaspora communities",
              ["Captivity + descendants abroad.","Historical link."],
            ),
            q1(
              "ss7b-diaspora-12",
              "standard",
              "Study the cycle diagram. Which cause is MISSING from the list?",
              mcq(
                [
                  "Pursuit of education and work opportunities",
                  "Capture and enslavement",
                  "Colonial labour migration",
                  "Wars and persecution",
                ],
                0,
              ),
              "Pursuit of education and work opportunities",
              ["Modern voluntary migration for opportunities."],
              diasporaFlow,
            ),
            q1(
              "ss7b-diaspora-13",
              "standard",
              "A family flees drought and conflict in Somalia to Kenya. Are they part of the African diaspora? Explain carefully.",
              text([
                "they are African migrants but within Africa — the diaspora specifically means Africans living OUTSIDE the continent; intra-African migration is different",
                "not technically — diaspora means Africans outside Africa; moving to Kenya is regional migration",
                "no, because they moved within Africa, not outside the continent",
              ]),
              "Not technically — the diaspora means Africans living outside Africa; moving within Africa is different",
              ["Key distinction: outside vs within Africa.","Nuanced answer."],
            ),
            q1(
              "ss7b-diaspora-14",
              "standard",
              "Why did colonial powers move Africans to other regions?",
              text([
                "to provide cheap labour for plantations, mines and construction projects in colonies",
                "colonial economies needed labour for farms, mines and infrastructure",
                "to supply workers for colonial enterprises",
              ]),
              "To provide cheap labour for plantations, mines and construction in colonies",
              ["Labour demand + colonial economics."],
            ),
            q1(
              "ss7b-diaspora-15",
              "standard",
              "Kenya has one of Africa's largest diasporas. Give TWO reasons Kenyans migrate abroad.",
              text([
                "better jobs and higher salaries, and access to quality education",
                "employment opportunities and education, sometimes also family reunification or safety",
                "work opportunities and study abroad",
              ]),
              "e.g. better jobs/higher pay and quality education",
              ["Any two valid reasons."],
            ),
            q1(
              "ss7b-diaspora-16",
              "standard",
              "What happened to the cultures of enslaved Africans in the Americas?",
              text([
                "they blended African traditions with new languages and religions, creating distinct diaspora cultures like jazz, reggae-influenced music and Creole languages",
                "African cultures mixed with American/Caribbean cultures forming new hybrid identities",
                "they preserved some African elements while adapting to new societies",
              ]),
              "They blended African traditions with new languages and religions, creating distinct hybrid cultures",
              ["Cultural blending.","Examples welcome."],
            ),
            q1(
              "ss7b-diaspora-17",
              "advanced",
              "Compare the causes of the HISTORICAL diaspora with MODERN migration.",
              text([
                "historical: mostly forced (slave trade, colonial labour); modern: mostly voluntary (jobs, education, family) though conflict still forces some",
                "historical was coercion; modern is mostly choice for opportunity",
                "forced vs voluntary, with exceptions in both eras",
              ]),
              "Historical diaspora was mostly forced; modern migration is mostly voluntary for opportunities",
              ["Contrast eras.","Note exceptions."],
            ),
            q1(
              "ss7b-diaspora-18",
              "advanced",
              "Evaluate the claim: 'The African diaspora is only a problem because it drains Africa of its people.'",
              text([
                "the claim is one-sided — diaspora does cause brain drain, but it also brings remittances, skills, investment, cultural exchange and political advocacy that benefit Africa",
                "diaspora has costs (brain drain) and benefits (remittances, investment, skills, advocacy)",
                "partly true but incomplete — migration has both negative and positive effects",
              ]),
              "The claim is incomplete: diaspora causes brain drain but also brings remittances, investment, skills and advocacy",
              ["Must weigh both sides.","Avoid one-sided verdict."],
            ),
            q1(
              "ss7b-diaspora-19",
              "advanced",
              "Explain how the transatlantic slave trade affected African societies beyond the loss of people.",
              text([
                "it destabilised states through raiding and warfare, disrupted economies and families, and created lasting trauma and demographic imbalance",
                "it caused warfare, economic disruption, family breakdown and long-term demographic damage",
                "beyond deaths, it fuelled conflict, weakened states and caused lasting social damage",
              ]),
              "It fuelled warfare, weakened states, disrupted economies and families, and caused lasting trauma",
              ["Beyond individual loss.","Societal impacts."],
            ),
            q1(
              "ss7b-diaspora-20",
              "advanced",
              "A Kenyan professional returns after 15 years abroad with new skills and capital. How might she contribute to Kenya's development?",
              text([
                "she can invest in businesses, create jobs, transfer skills to local workers, mentor young professionals and bring international networks",
                "through investment, job creation, skills transfer and mentorship",
                "returnee expertise, capital and networks boost development",
              ]),
              "She can invest, create jobs, transfer skills and bring international networks",
              ["Concrete contributions.","Return-migration angle."],
            ),
            bq({
              key: "ss7b-diaspora-21",
              difficulty: "standard",
              prompt:
                "A classmate says all Africans abroad are part of the diaspora 'because they all left for the same reason.' Correct this statement.",
              answer: text([
                "people leave for different reasons — slavery, colonial labour, war, persecution and voluntary opportunities — and diaspora includes both forced and voluntary migrants plus their descendants",
                "reasons differ: forced (slave trade) and voluntary (jobs, study); diaspora also includes descendants born abroad",
                "migration causes vary and diaspora includes descendants, not just migrants themselves",
              ]),
              finalAnswer:
                "Migration causes differ (forced and voluntary) and the diaspora includes descendants born abroad",
              steps: [
                [
                  "Identify that causes of migration are varied.",
                  "Multiple causes recognised.",
                  "M1",
                ],
                [
                  "Correct the claim with definition of diaspora.",
                  "Includes descendants and all causes.",
                  "A1",
                ],
              ],
              notes: ["Accept answers covering variety of causes and descendants."],
            }),
            q1(
              "ss7b-diaspora-22",
              "foundation",
              "The word 'diaspora' comes from a Greek word meaning:",
              mcq([
                "Homecoming",
                "Scattering or spreading abroad",
                "Tribal gathering",
                "Royal court",
              ], 1),
              "Scattering or spreading abroad",
              ["Diaspora means scattered people."],
            ),
            q1(
              "ss7b-diaspora-23",
              "advanced",
              "Some countries now offer special citizenship or investment visas to attract diaspora returnees. Suggest TWO benefits a country might expect.",
              text([
                "remittances and foreign investment, plus skills and networks transferred back; also tourism and cultural promotion",
                "investment, skills transfer, job creation and international business links",
                "economic benefits: capital, expertise and trade connections",
              ]),
              "e.g. investment, skills transfer and business networks",
              ["Any two economic/cultural benefits."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "effects-of-the-african-diaspora",
          title: "Effects of the African diaspora",
          summary:
            "Analyse the positive and negative effects of the African diaspora on Africa and on diaspora communities.",
          lesson: {
            objectives: [
              "Identify positive effects of the diaspora on Africa",
              "Identify negative effects such as brain drain",
              "Explain cultural effects on diaspora communities",
            ],
            explanation: [
              "The African diaspora has mixed effects. On the negative side, 'brain drain' occurs when doctors, engineers, teachers and scientists leave for better pay abroad, weakening health and education services at home. Families are separated, and some migrants face exploitation, racism or difficult living conditions in foreign countries.",
              "On the positive side, diaspora communities send huge remittances — money that supports families, schools, clinics and businesses. Diaspora professionals bring back skills, ideas and international networks. Many invest in businesses back home, a process called diaspora investment or 'diaspora direct investment'.",
              "Culturally, the diaspora has enriched the world: African music (jazz, blues, reggae drew on African roots), cuisine, fashion and religions spread globally. In return, diaspora communities often preserve African languages, foods and traditions abroad. Modern Pan-African movements encourage descendants to reconnect with African heritage, and some countries now run programmes to attract skilled returnees.",
            ],
            keyFacts: [
              {
                title: "Brain drain",
                statement:
                  "Loss of skilled professionals when they migrate for better opportunities.",
              },
              {
                title: "Remittances",
                statement:
                  "Money sent by migrants to families back home — a major income source.",
              },
              {
                title: "Diaspora investment",
                statement:
                  "Diaspora communities investing in businesses and projects in Africa.",
              },
              {
                title: "Cultural spread",
                statement:
                  "African music, food, religion and art influenced world cultures.",
              },
            ],
            workedExample: {
              problem:
                "Classify each as a positive or negative effect of the diaspora: (a) remittances supporting families; (b) loss of doctors to foreign hospitals; (c) African music influencing global pop.",
              steps: [
                "Remittances help families: positive.",
                "Losing doctors weakens local health services: negative.",
                "Music influence enriches cultures: positive.",
              ],
              answer:
                "(a) positive, (b) negative, (c) positive",
            },
            commonMistakes: [
              "Listing only negative effects — remittances, investment and cultural exchange are major positives",
              "Confusing brain drain with all migration — some returnees bring skills back ('brain gain')",
              "Thinking diaspora cultures lost African identity — many preserve and celebrate it",
            ],
            realLifeLink:
              "Kenyan diaspora professionals have funded schools, hospitals and tech startups through organisations like the Kenya Community Abroad, showing how distance can still drive development.",
            diagrams: [diasporaTable, diasporaFlowMissing],
          },
          principles: [
            {
              kind: "definition",
              title: "Brain drain",
              statement:
                "The loss of skilled professionals when they migrate to other countries.",
            },
            {
              kind: "definition",
              title: "Remittances",
              statement:
                "Money sent by migrants to support families and communities back home.",
            },
            {
              kind: "principle",
              title: "Mixed effects",
              statement:
                "The diaspora brings both costs (brain drain, family separation) and benefits (remittances, skills, culture).",
            },
          ],
          questions: [
            q1(
              "ss7b-effects-01",
              "foundation",
              "Brain drain means:",
              mcq([
                "Brain surgery abroad",
                "The loss of skilled professionals when they migrate for better opportunities",
                "Draining water resources",
                "Forgetting one's culture",
              ], 1),
              "The loss of skilled professionals when they migrate for better opportunities",
              ["Brain drain = skilled people leaving."],
              diasporaTable,
            ),
            q1(
              "ss7b-effects-02",
              "foundation",
              "Remittances are:",
              mcq([
                "Foreign aid from governments",
                "Money sent by migrants to support families back home",
                "Loans from banks",
                "Payment for exports",
              ], 1),
              "Money sent by migrants to support families back home",
              ["Remittances = money sent home."],
            ),
            q1(
              "ss7b-effects-03",
              "foundation",
              "Which is a NEGATIVE effect of the African diaspora on Africa?",
              mcq([
                "Remittances sent home",
                "Skilled doctors and engineers leaving for better pay",
                "Diaspora investment in businesses",
                "Cultural exchange",
              ], 1),
              "Skilled doctors and engineers leaving for better pay",
              ["Brain drain is the negative effect."],
            ),
            q1(
              "ss7b-effects-04",
              "foundation",
              "Which is a POSITIVE effect of the diaspora?",
              mcq([
                "Loss of teachers to foreign schools",
                "Families separated for years",
                "Remittances that fund education and businesses",
                "Brain drain",
              ], 2),
              "Remittances that fund education and businesses",
              ["Remittances are a positive effect."],
            ),
            q1(
              "ss7b-effects-05",
              "foundation",
              "African music influenced which global genres?",
              mcq([
                "Classical European music only",
                "Jazz, blues and reggae among others",
                "Chinese opera",
                "Indian classical",
              ], 1),
              "Jazz, blues and reggae among others",
              ["African roots shaped many genres."],
            ),
            q1(
              "ss7b-effects-06",
              "foundation",
              "Diaspora investment means:",
              mcq([
                "Investing only in foreign companies",
                "Diaspora communities investing in businesses and projects back in Africa",
                "Selling African land",
                "Importing foreign goods",
              ], 1),
              "Diaspora communities investing in businesses and projects back in Africa",
              ["Diaspora investment = investing back home."],
            ),
            q1(
              "ss7b-effects-07",
              "foundation",
              "Family separation is an example of a:",
              mcq(["Positive effect", "Negative effect", "Cultural effect only", "No effect"], 1),
              "Negative effect",
              ["Separation causes hardship."],
            ),
            q1(
              "ss7b-effects-08",
              "foundation",
              "Diaspora communities abroad often preserve African:",
              mcq([
                "Languages, foods and traditions",
                "Only the flag",
                "Nothing",
                "Colonial laws",
              ], 0),
              "Languages, foods and traditions",
              ["Culture is preserved abroad."],
            ),
            q1(
              "ss7b-effects-09",
              "foundation",
              "Name TWO positive effects of the African diaspora on Africa.",
              text([
                "remittances and skills/knowledge transfer",
                "remittances, investment, cultural exchange",
                "money sent home and diaspora investment",
              ]),
              "e.g. remittances and skills transfer",
              ["Any two correct positives."],
            ),
            q1(
              "ss7b-effects-10",
              "standard",
              "Explain how brain drain harms a country's development.",
              text([
                "when doctors, teachers and engineers leave, hospitals, schools and industries lose skilled staff, lowering service quality and slowing development",
                "it weakens essential services because skilled workers are scarce and training replacements is costly",
                "loss of professionals reduces capacity in health, education and industry",
              ]),
              "It weakens services because skilled professionals are scarce, lowering quality in health, education and industry",
              ["Must link to service quality.","Development impact."],
            ),
            q1(
              "ss7b-effects-11",
              "standard",
              "A Kenyan doctor works in London and sends money home monthly. Give TWO effects this has on Kenya.",
              text([
                "positive: remittances support her family; negative: Kenya loses a doctor (brain drain)",
                "remittances help families but her absence weakens local health services",
                "money inflow positive; loss of medical skill negative",
              ]),
              "Positive: remittances; negative: Kenya loses a skilled doctor",
              ["Both effects needed.","Correct classification."],
            ),
            q1(
              "ss7b-effects-12",
              "standard",
              "Why do diaspora communities send remittances?",
              text([
                "to support families back home with food, school fees, medical care and business investments",
                "out of family obligation and to improve relatives' living standards",
                "to help dependants and invest in home communities",
              ]),
              "To support families with food, school fees, health care and investments",
              ["Family support + development.","Motivation."],
            ),
            q1(
              "ss7b-effects-13",
              "standard",
              "Study the diagram. Which step is MISSING in the diaspora story?",
              mcq(
                [
                  "Capture and forced enslavement",
                  "People leaving home voluntarily",
                  "Diaspora communities forming abroad",
                  "Remittances flowing home",
                ],
                0,
              ),
              "Capture and forced enslavement",
              ["The slave trade is a key historical cause."],
              diasporaFlowMissing,
            ),
            q1(
              "ss7b-effects-14",
              "standard",
              "How has the diaspora influenced African-American culture? Give two examples.",
              text([
                "music genres like jazz and blues, religious traditions, food, literature and language (Creole) reflect African roots",
                "jazz/blues music, Christian gospel traditions and African-American literature",
                "music, religion, food and language carry African influences",
              ]),
              "e.g. jazz and blues music and gospel religious traditions",
              ["Any two cultural influences."],
            ),
            q1(
              "ss7b-effects-15",
              "standard",
              "What is 'brain gain' and how does it differ from brain drain?",
              text([
                "brain gain is when skilled diaspora members return with new skills or when skills are gained through diaspora networks; brain drain is the loss of professionals abroad",
                "brain gain = skills returned or gained via diaspora; brain drain = skills lost abroad",
                "brain gain reverses brain drain through return migration and knowledge flows",
              ]),
              "Brain gain is skills returned through returnees or diaspora networks; brain drain is skills lost abroad",
              ["Contrast the two.","Correct definitions."],
            ),
            q1(
              "ss7b-effects-16",
              "standard",
              "Explain one negative effect of migration on the MIGRANT (not on Africa).",
              text([
                "migrants may face exploitation, discrimination, loneliness, difficult working conditions or legal insecurity in foreign countries",
                "hardship abroad: racism, low pay, separation from family, uncertain status",
                "exploitation and discrimination are common migrant hardships",
              ]),
              "Migrants may face discrimination, exploitation, family separation or insecure legal status",
              ["Migrant-side negative.","Not Africa-side."],
            ),
            q1(
              "ss7b-effects-17",
              "standard",
              "Many African countries now run 'diaspora engagement' programmes. What do these aim to achieve?",
              text([
                "to attract diaspora skills, investment and ideas back home through forums, investment incentives and return programmes",
                "engage diaspora professionals and investors to contribute to national development",
                "harness diaspora capital and expertise for growth",
              ]),
              "To attract diaspora investment, skills and ideas back to Africa",
              ["Purpose of engagement programmes."],
            ),
            q1(
              "ss7b-effects-18",
              "advanced",
              "Evaluate whether remittances are an unqualified good for African economies.",
              text([
                "they reduce poverty and fund services, but they can also create dependency, inflate local prices and mask the need for job creation",
                "remittances help families but risks include dependency and less pressure for local jobs",
                "mostly positive but with risks of dependency and distorted incentives",
              ]),
              "Remittances reduce poverty but risks include dependency and masking the need for local jobs",
              ["Balanced evaluation.","Both sides."],
            ),
            q1(
              "ss7b-effects-19",
              "advanced",
              "How did the slave trade's legacy continue AFTER slavery was abolished?",
              text([
                "through systemic racism, economic inequality, social marginalisation and cultural erasure affecting diaspora descendants for generations",
                "racism, inequality and loss of identity persisted in diaspora societies",
                "legacy of discrimination and inequality continued long after abolition",
              ]),
              "Legacy of racism, inequality and marginalisation persisted for generations",
              ["Post-abolition impacts.","Historical depth."],
            ),
            q1(
              "ss7b-effects-20",
              "advanced",
              "Suggest THREE ways Kenya could maximise benefits from its large diaspora.",
              text([
                "create diaspora investment funds, offer tax incentives and dual citizenship benefits, and run skills-transfer programmes for returnees",
                "investment schemes, skills exchange programmes and diaspora bonds",
                "incentivise investment, transfer skills and engage diaspora organisations",
              ]),
              "e.g. diaspora investment funds, skills-transfer programmes and tax incentives",
              ["Any three practical policies."],
            ),
            bq({
              key: "ss7b-effects-21",
              difficulty: "standard",
              prompt:
                "A county hospital loses three doctors to foreign hospitals every year. Analyse TWO consequences and suggest ONE solution.",
              answer: text([
                "consequence: longer waiting times and lower care quality (brain drain); consequence: county spends money training doctors who leave; solution: improve pay and conditions or train more local staff",
                "brain drain weakens services and wastes training investment; solution: better pay, rural allowances or bonded scholarships",
                "services decline and training costs rise; retain staff through incentives",
              ]),
              finalAnswer:
                "Consequences: weaker health services and wasted training costs; solution: better incentives or bonded training",
              steps: [
                [
                  "Identify two consequences of losing doctors.",
                  "Service quality + cost/training impact.",
                  "M1",
                ],
                [
                  "Suggest a realistic solution.",
                  "Pay, conditions, bonding or more training.",
                  "A1",
                ],
              ],
              notes: ["Accept incentives, bonding schemes, training more staff."],
            }),
            q1(
              "ss7b-effects-22",
              "foundation",
              "Which of the following is a NEGATIVE effect of migration on families?",
              mcq([
                "Receiving remittances",
                "Parents and children living apart for long periods",
                "Learning new cultures",
                "Sending gifts home",
              ], 1),
              "Parents and children living apart for long periods",
              ["Separation strains families."],
            ),
            q1(
              "ss7b-effects-23",
              "advanced",
              "'The diaspora is Africa's greatest untapped resource.' Discuss this statement.",
              text([
                "the statement has merit — diaspora capital, skills and networks are vast and underused; but it is also a cost (brain drain) and depends on whether Africa creates conditions to attract them back",
                "diaspora offers huge potential through remittances, skills and investment but realising it requires good policies and opportunities at home",
                "it is a resource if Africa engages it effectively; otherwise it remains a loss of talent",
              ]),
              "Diaspora is a vast resource of capital and skills, but harnessing it requires effective policies at home",
              ["Balanced discussion.","Policy angle."],
            ),
          ],
        }),
      ],
    },
  ],
};
