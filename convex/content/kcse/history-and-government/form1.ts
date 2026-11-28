import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseHgF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 History and Government — old 8-4-4 syllabus.
 * Covers: pre-colonial African societies, contact with the
 * outside world, colonisation, the struggle for independence,
 * and post-independence Kenya with citizenship. */

/* ------------------------------------------------------------------ */
/* Pre-colonial African societies                                       */
/* ------------------------------------------------------------------ */

const preColonial = makeConcept({
  slug: "pre-colonial-african-societies",
  title: "Pre-colonial African societies",
  summary:
    "Describe the political, economic and social organisation of African societies before European contact.",
  lesson: {
    objectives: [
      "Describe the political organisation of pre-colonial societies",
      "Explain economic activities and social institutions",
      "Assess the achievements and limitations of these societies",
    ],
    explanation: [
      "Pre-colonial African societies were organised at different levels. Many were acephalous — without centralised kings — governed by councils of elders, such as the Gikuyu, Luo and Luhya. Others were centralised kingdoms with kings or chiefs: the Buganda kingdom in Uganda, the Sokoto Caliphate in West Africa, and the Omani-influenced coastal settlements.",
      "Economically, most societies were subsistence-based: shifting cultivation, pastoralism and fishing. The Swahili city-states on the East African coast traded gold, ivory, slaves and spices with Arabia, India and China. Socially, kinship and age-sets organised life; initiation marked passage to adulthood; and religion centred on ancestors and nature spirits.",
      "These societies had achievements — complex political systems, long-distance trade, iron-working and strong social cohesion — but also limitations: no written records in most areas, frequent inter-community conflict, and vulnerability to external exploitation. Contact with outsiders would expose these weaknesses.",
    ],
    keyFacts: [
      {
        title: "Acephalous societies",
        statement:
          "Societies without centralised rulers, governed by elders — e.g. Gikuyu, Luo, Luhya.",
      },
      {
        title: "Swahili city-states",
        statement:
          "Coastal trading towns linked to Arabia, India and China by monsoon winds.",
      },
      {
        title: "Subsistence economy",
        statement:
          "Most societies produced only enough food for their own needs.",
      },
    ],
    workedExample: {
      problem:
        "Why is Buganda described as a centralised kingdom while the Gikuyu are acephalous?",
      steps: [
        "Buganda had a king (Kabaka) with centralised authority over chiefs and provinces.",
        "The Gikuyu were governed by councils of elders with no single ruler.",
        "Centralised means power concentrated at the top; acephalous means no head.",
      ],
      answer:
        "Buganda had a Kabaka ruling centrally; the Gikuyu had elder councils with no single ruler.",
    },
    commonMistakes: [
      "Thinking all African societies had kings — many were acephalous",
      "Believing pre-colonial societies had no trade — Swahili city-states traded widely",
      "Assuming they were 'primitive' — they had complex political and social systems",
    ],
    realLifeLink:
      "The Gikuyu system of elder councils (riika and njama) still influences modern Kenyan community decision-making.",
  },
  principles: [
    {
      kind: "definition",
      title: "Acephalous society",
      statement:
        "A society without a centralised ruler, governed by councils or elders.",
    },
    {
      kind: "definition",
      title: "Centralised kingdom",
      statement:
        "A society with a king or paramount chief holding supreme authority.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-hist-precolonial-1",
      difficulty: "foundation",
      prompt:
        "Which of the following was a centralised kingdom in pre-colonial East Africa?",
      answer: {
        type: "mcq",
        options: ["The Gikuyu", "Buganda", "The Luo", "The Luhya"],
        correctIndex: 1,
      },
      finalAnswer: "Buganda",
      steps: [
        s(
          "Buganda had a Kabaka with centralised authority; the Gikuyu, Luo and Luhya were acephalous.",
          "Distinguish centralised from acephalous societies.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-precolonial-2",
      difficulty: "foundation",
      prompt: "The Swahili city-states traded mainly in:",
      answer: {
        type: "mcq",
        options: [
          "Industrial goods",
          "Gold, ivory, slaves and spices",
          "Oil and gas",
          "Weapons only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Gold, ivory, slaves and spices",
      steps: [
        s(
          "Swahili city-states traded gold, ivory, slaves and spices across the Indian Ocean.",
          "Recall the main trade goods of the coast.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-precolonial-3",
      difficulty: "standard",
      prompt: "State two features of acephalous societies.",
      answer: {
        type: "text",
        accepted: [
          "Governed by councils of elders",
          "No centralised ruler or king",
          "Decisions made by consensus",
          "Authority distributed among clans",
        ],
      },
      finalAnswer:
        "Any two: elder councils; no central ruler; consensus decision-making; distributed clan authority.",
      steps: [
        s(
          "Acephalous societies have no king; elders and councils govern.",
          "The defining feature is the absence of central authority.",
          "A1",
        ),
        s(
          "Decisions are made through consultation and consensus.",
          "Power is distributed rather than concentrated.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-precolonial-4",
      difficulty: "standard",
      prompt: "Give two limitations of pre-colonial African societies.",
      answer: {
        type: "text",
        accepted: [
          "No written records in most societies",
          "Frequent inter-community conflicts",
          "Vulnerability to external exploitation",
          "Limited technology compared to outsiders",
        ],
      },
      finalAnswer:
        "Any two: no written records; inter-community conflicts; vulnerability to exploitation; limited technology.",
      steps: [
        s(
          "Most societies relied on oral tradition — no written history.",
          "Lack of records made them vulnerable to distortion.",
          "A1",
        ),
        s(
          "Inter-community warfare and no central defence made them easy targets for outsiders.",
          "Division weakened resistance to external forces.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Contact with the outside world                                       */
/* ------------------------------------------------------------------ */

const contact = makeConcept({
  slug: "contact-with-the-outside-world",
  title: "Contact with the outside world",
  summary:
    "Describe Arab and European contact with Africa and the changes each brought.",
  lesson: {
    objectives: [
      "Describe Arab contact through trade and Islam",
      "Describe European contact through exploration and trade",
      "Explain the effects of each type of contact on African societies",
    ],
    explanation: [
      "Arab contact began over a thousand years ago through monsoon trade. Arab traders from Oman and Yemen sailed to the Swahili coast, exchanging cloth, beads and firearms for gold, ivory and slaves. Many coastal communities converted to Islam, adopting Arabic script, new architecture and Islamic law. The result was the Swahili civilisation — a fusion of African and Arab culture.",
      "European contact began in the late 15th century when Portuguese explorers rounded the Cape of Good Hope. The Portuguese established forts like Fort Jesus in Mombasa and tried to control Indian Ocean trade. Later came the British, French and Germans seeking trade routes, missionaries and raw materials. European contact brought new diseases, guns and the idea of formal colonial rule.",
      "Arab contact was mainly commercial and cultural — it changed religion, language and architecture but left African political systems largely intact. European contact was more disruptive — it introduced Christianity, Western education, firearms and eventually direct colonial administration, fundamentally altering African societies.",
    ],
    keyFacts: [
      {
        title: "Arab contact",
        statement:
          "Over 1 000 years of trade; brought Islam, Arabic and Swahili culture.",
      },
      {
        title: "European contact",
        statement:
          "Late 15th century onwards; Portuguese first, then British, French, Germans.",
      },
      {
        title: "Fort Jesus",
        statement:
          "Portuguese fort built in Mombasa in 1593 to control Indian Ocean trade.",
      },
    ],
    workedExample: {
      problem:
        "How did Arab and European contact differ in their impact on African societies?",
      steps: [
        "Arab contact was mainly trade — it brought Islam and cultural exchange.",
        "European contact brought missionaries, guns and later colonial rule.",
        "Arab contact changed culture; European contact changed political systems.",
      ],
      answer:
        "Arab contact was commercial and cultural; European contact was political and disruptive, leading to colonisation.",
    },
    commonMistakes: [
      "Thinking all outsiders came at the same time — Arabs came centuries before Europeans",
      "Believing contact was always peaceful — both involved conflict and exploitation",
      "Confusing the Portuguese with the British — Portuguese came first in the 15th century",
    ],
    realLifeLink:
      "The Swahili language — a fusion of Bantu and Arabic — is still spoken along Kenya's coast today.",
  },
  principles: [
    {
      kind: "definition",
      title: "Swahili civilisation",
      statement:
        "A fusion of African and Arab culture that developed on the East African coast through trade.",
    },
    {
      kind: "convention",
      title: "Monsoon winds",
      statement:
        "Seasonal winds that enabled regular trade between Arabia and the East African coast.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-hist-contact-1",
      difficulty: "foundation",
      prompt: "The first Europeans to reach the East African coast were the:",
      answer: {
        type: "mcq",
        options: ["British", "French", "Portuguese", "Germans"],
        correctIndex: 2,
      },
      finalAnswer: "Portuguese",
      steps: [
        s(
          "Portuguese explorers reached the East African coast in the late 15th century and built Fort Jesus in Mombasa.",
          "Identify the first European power in the region.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-contact-2",
      difficulty: "foundation",
      prompt: "Arab traders brought which religion to the East African coast?",
      answer: {
        type: "mcq",
        options: [
          "Christianity",
          "Islam",
          "Hinduism",
          "Traditional African religion",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Islam",
      steps: [
        s(
          "Arab traders introduced Islam to the Swahili coast over a thousand years ago.",
          "Match the trader group to their religion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-contact-3",
      difficulty: "standard",
      prompt:
        "State two effects of Arab contact on East African coastal societies.",
      answer: {
        type: "text",
        accepted: [
          "Spread of Islam",
          "Development of Swahili language and culture",
          "Introduction of Arabic script and architecture",
          "Growth of long-distance trade",
        ],
      },
      finalAnswer:
        "Any two: spread of Islam; Swahili language/culture; Arabic script/architecture; long-distance trade.",
      steps: [
        s(
          "Many coastal communities converted to Islam and adopted Arabic customs.",
          "Religion was a major cultural import.",
          "A1",
        ),
        s(
          "A new language — Swahili — emerged, blending Bantu and Arabic.",
          "Language and architecture changed through contact.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-contact-4",
      difficulty: "standard",
      prompt:
        "Explain why European contact was more disruptive than Arab contact.",
      answer: {
        type: "text",
        accepted: [
          "Europeans brought missionaries and new religion",
          "Europeans introduced firearms and technology",
          "Europeans eventually imposed colonial rule",
          "European contact led to exploitation and land alienation",
        ],
      },
      finalAnswer:
        "European contact brought Christianity, guns, technology and eventually colonial administration — changing political systems fundamentally.",
      steps: [
        s(
          "Europeans came with missionaries, guns and industrial goods — more than just trade goods.",
          "Their impact was deeper than Arab trade.",
          "A1",
        ),
        s(
          "European powers eventually colonised Africa, imposing foreign rule.",
          "Colonialism was the most disruptive consequence.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Colonisation                                                         */
/* ------------------------------------------------------------------ */

const colonisation = makeConcept({
  slug: "colonisation-of-kenya",
  title: "Colonisation of Kenya",
  summary:
    "Describe how Kenya became a British colony and the effects of colonial rule.",
  lesson: {
    objectives: [
      "Explain the reasons for British colonisation of Kenya",
      "Describe the establishment of the East Africa Protectorate and colony",
      "Assess the effects of colonial rule on Kenya",
    ],
    explanation: [
      "Britain colonised Kenya for several reasons: to control the source of the Nile (strategic), to get raw materials and markets for British goods, to spread Christianity and 'civilisation', and because of the competition with other European powers (the Scramble for Africa). The British East Africa Company first administered the area from 1888 but failed financially; the British government took over in 1895, declaring the East Africa Protectorate.",
      "In 1920 the protectorate became the Colony and Protectorate of Kenya. White settlers were given land in the fertile highlands — the 'White Highlands' — displacing African communities. Africans were confined to 'reserves' (later called native reserves), creating land hunger that fuelled nationalist demands.",
      "Colonial rule had mixed effects. Positive: construction of the Kenya-Uganda Railway, introduction of cash crops (tea, coffee, sisal), Western education and healthcare. Negative: land alienation, forced labour (especially on settler farms and infrastructure), racial segregation (residential and social), heavy taxation of Africans to fund European projects, and the banning of African political organisations.",
    ],
    keyFacts: [
      {
        title: "East Africa Protectorate",
        statement:
          "Declared by Britain in 1895 after the British East Africa Company failed.",
      },
      {
        title: "White Highlands",
        statement:
          "Fertile highland land reserved for European settlers, displacing Africans.",
      },
      {
        title: "Native reserves",
        statement:
          "Areas where Africans were confined, often overcrowded and infertile.",
      },
    ],
    workedExample: {
      problem: "Why did the British establish the Kenya-Uganda Railway?",
      steps: [
        "Britain needed to control the source of the Nile and link Uganda to the coast.",
        "The railway connected Mombasa to Lake Victoria.",
        "It also opened the interior for settlement and trade.",
      ],
      answer:
        "To control the Nile source, link Uganda to the coast and open the interior for settlement and trade.",
    },
    commonMistakes: [
      "Thinking Kenya was always a British colony — it was first a protectorate (1895)",
      "Believing the railway was built for Africans — it served colonial strategic and economic interests",
      "Confusing the British East Africa Company with the British government — the Company failed first",
    ],
    realLifeLink:
      "The Kenya-Uganda Railway, completed in 1901, is still a vital transport link and a symbol of colonial infrastructure.",
  },
  principles: [
    {
      kind: "definition",
      title: "Protectorate",
      statement:
        "A territory under a power's 'protection' — effectively colonial rule without formal annexation.",
    },
    {
      kind: "principle",
      title: "Land alienation",
      statement:
        "The taking of African land for European settlement, a major cause of African grievance.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-hist-colony-1",
      difficulty: "foundation",
      prompt: "The East Africa Protectorate was declared in:",
      answer: {
        type: "mcq",
        options: ["1885", "1895", "1902", "1920"],
        correctIndex: 1,
      },
      finalAnswer: "1895",
      steps: [
        s(
          "Britain declared the East Africa Protectorate in 1895 after the British East Africa Company failed.",
          "Recall the date of formal British administration.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-colony-2",
      difficulty: "foundation",
      prompt: "The White Highlands were reserved for:",
      answer: {
        type: "mcq",
        options: [
          "Africans",
          "Indian traders",
          "European settlers",
          "Arab merchants",
        ],
        correctIndex: 2,
      },
      finalAnswer: "European settlers",
      steps: [
        s(
          "The fertile highlands were reserved for white settlers, displacing African communities.",
          "Identify who received the best land.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-colony-3",
      difficulty: "standard",
      prompt: "State two positive effects of colonial rule in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Construction of the Kenya-Uganda Railway",
          "Introduction of cash crops (tea, coffee, sisal)",
          "Western education and healthcare",
          "Development of transport infrastructure",
        ],
      },
      finalAnswer:
        "Any two: railway construction; cash crops; education and healthcare; transport infrastructure.",
      steps: [
        s(
          "The railway and roads opened the interior and created infrastructure.",
          "Infrastructure development was a colonial achievement.",
          "A1",
        ),
        s(
          "Cash crops and Western education were introduced for colonial benefit but left lasting systems.",
          "Some changes had long-term value.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-colony-4",
      difficulty: "standard",
      prompt:
        "Explain how land alienation created African grievances against colonial rule.",
      answer: {
        type: "text",
        accepted: [
          "Africans lost fertile highland land to settlers",
          "Native reserves were overcrowded and infertile",
          "Landlessness created economic hardship",
          "Land was central to African identity and livelihood",
        ],
      },
      finalAnswer:
        "Settlers took the best land; Africans were confined to overcrowded reserves, causing landlessness and grievance.",
      steps: [
        s(
          "The White Highlands took the most fertile land from African communities.",
          "Land was the main economic resource lost.",
          "A1",
        ),
        s(
          "Native reserves were small and often infertile, causing overcrowding and poverty.",
          "The remaining land could not support the population.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Struggle for independence                                            */
/* ------------------------------------------------------------------ */

const independence = makeConcept({
  slug: "struggle-for-independence",
  title: "Struggle for independence",
  summary:
    "Describe the political organisations and leaders that fought for Kenya's independence.",
  lesson: {
    objectives: [
      "Trace the main political organisations of the struggle",
      "Identify key leaders and their contributions",
      "Explain why independence was achieved in 1963",
    ],
    explanation: [
      "The struggle began with early protests: the Nandi resistance under Koitalel arap Samoei (who was killed in 1905) and later the Kikuyu Central Association (KCA) formed in 1924 to petition for land and rights. The Kenya African Union (KAU) under James Gichuru and later Jomo Kenyatta became the first nationwide African political party, but it was moderate and achieved little.",
      "In 1952 the Mau Mau uprising erupted — a violent rebellion by Kikuyu, Embu and Meru against colonial rule, land alienation and forced labour. The British declared a state of emergency and detained thousands. Though militarily defeated by 1956, Mau Mau forced Britain to address African grievances.",
      "The Mau Mau emergency led to constitutional reforms: the Lancaster House conferences (1960–62) produced a new constitution with majority African representation. Jomo Kenyatta, imprisoned during the emergency, became the face of nationalism. Kenya gained internal self-government in 1963 and full independence on 12 December 1963.",
    ],
    keyFacts: [
      {
        title: "KAU",
        statement:
          "Kenya African Union (1924) — first nationwide African political party.",
      },
      {
        title: "Mau Mau",
        statement:
          "Armed uprising 1952–1956 against colonial rule; militarily defeated but politically effective.",
      },
      {
        title: "Independence",
        statement:
          "12 December 1963; Jomo Kenyatta became first Prime Minister.",
      },
    ],
    workedExample: {
      problem:
        "How did the Mau Mau uprising contribute to independence even though it was militarily defeated?",
      steps: [
        "Mau Mau exposed the brutality of colonial rule to the world.",
        "It forced Britain to negotiate constitutional reform at Lancaster House.",
        "The emergency made continued colonial rule untenable.",
      ],
      answer:
        "Mau Mau forced constitutional reform and made colonial rule unsustainable, paving the way for independence.",
    },
    commonMistakes: [
      "Thinking independence came peacefully — Mau Mau was a violent struggle",
      "Confusing KAU with Mau Mau — KAU was political, Mau Mau was armed",
      "Believing Kenyatta led Mau Mau — he was a political leader, not a Mau Mau fighter",
    ],
    realLifeLink:
      "Mau Mau veterans were only officially recognised and compensated by the British government in 2013 — over 50 years after the uprising.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nationalism",
      statement:
        "The desire of a people to govern themselves and control their own affairs.",
    },
    {
      kind: "convention",
      title: "Lancaster House",
      statement:
        "Conferences (1960–62) that produced Kenya's independence constitution.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-hist-indep-1",
      difficulty: "foundation",
      prompt: "Kenya gained independence on:",
      answer: {
        type: "mcq",
        options: [
          "12 December 1963",
          "12 December 1964",
          "1 June 1963",
          "12 December 1965",
        ],
        correctIndex: 0,
      },
      finalAnswer: "12 December 1963",
      steps: [
        s(
          "Kenya became independent on 12 December 1963, with Jomo Kenyatta as first Prime Minister.",
          "Recall the exact date of independence.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-indep-2",
      difficulty: "foundation",
      prompt: "The Mau Mau uprising took place mainly among which communities?",
      answer: {
        type: "mcq",
        options: [
          "Somali and Borana",
          "Kikuyu, Embu and Meru",
          "Luo and Luhya",
          "Kalenjin and Maasai",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Kikuyu, Embu and Meru",
      steps: [
        s(
          "Mau Mau was primarily a Kikuyu, Embu and Meru uprising against land alienation and colonial rule.",
          "Identify the communities most affected by land loss in the Central Province.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-indep-3",
      difficulty: "standard",
      prompt:
        "State two contributions of Jomo Kenyatta to Kenya's independence.",
      answer: {
        type: "text",
        accepted: [
          "Led the Kenya African Union (KAU)",
          "Imprisoned during the Mau Mau emergency",
          "Became the face of African nationalism",
          "First Prime Minister at independence",
        ],
      },
      finalAnswer:
        "Any two: led KAU; imprisoned during emergency; face of nationalism; first Prime Minister.",
      steps: [
        s(
          "Kenyatta led KAU and later became the symbol of African nationalism.",
          "He was the political leader of the struggle.",
          "A1",
        ),
        s(
          "He was imprisoned by the British but released to lead negotiations for independence.",
          "His imprisonment made him a martyr figure.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-indep-4",
      difficulty: "standard",
      prompt: "Explain how the Mau Mau emergency contributed to independence.",
      answer: {
        type: "text",
        accepted: [
          "Exposed colonial brutality to international opinion",
          "Forced Britain to negotiate at Lancaster House",
          "Made colonial rule economically and politically unsustainable",
          "Led to constitutional reforms with African majority",
        ],
      },
      finalAnswer:
        "Mau Mau forced constitutional reform and made continued colonial rule untenable, leading to independence.",
      steps: [
        s(
          "The emergency revealed the violence of colonial rule to the world.",
          "International pressure mounted on Britain.",
          "A1",
        ),
        s(
          "Britain had to negotiate at Lancaster House to produce a constitution with African majority rule.",
          "Reform was the price of stability.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Post-independence Kenya and citizenship                             */
/* ------------------------------------------------------------------ */

const postIndependence = makeConcept({
  slug: "post-independence-kenya-and-citizenship",
  title: "Post-independence Kenya and citizenship",
  summary:
    "Describe Kenya's development since independence and the rights and duties of citizens.",
  lesson: {
    objectives: [
      "Describe major developments in post-independence Kenya",
      "Explain the rights and duties of citizens",
      "Identify challenges facing Kenya today",
    ],
    explanation: [
      "Since independence Kenya has had four presidents: Jomo Kenyatta (1963–78), Daniel arap Moi (1978–2002), Mwai Kibaki (2002–2013) and Uhuru Kenyatta (2013–2022), followed by William Ruto. The country adopted a new constitution in 2010, devolving power to 47 counties. Challenges include ethnic politics, corruption, unemployment, poverty and terrorism.",
      "Citizenship means membership of a state with rights and duties. Rights include life, liberty, property, education, health and participation in government. Duties include obeying the law, paying taxes, defending the country, protecting the environment and respecting others' rights.",
      "Kenya's national symbols — flag, anthem, coat of arms, public seal — represent the nation. National values include unity, patriotism, social justice, equity and rule of law. Good citizenship requires contributing to national development while respecting the rights of others.",
    ],
    keyFacts: [
      {
        title: "2010 Constitution",
        statement:
          "Introduced devolution — power shared between national government and 47 counties.",
      },
      {
        title: "Citizenship",
        statement:
          "Membership of a state carrying rights (life, liberty, education) and duties (law, taxes, defence).",
      },
      {
        title: "National values",
        statement:
          "Unity, patriotism, social justice, equity, rule of law and human dignity.",
      },
    ],
    workedExample: {
      problem: "What is the difference between a citizen's right and duty?",
      steps: [
        "Rights are what the state guarantees to citizens — life, liberty, education.",
        "Duties are what citizens owe the state — obey laws, pay taxes, defend the nation.",
        "Rights are protected by law; duties are enforced by law.",
      ],
      answer:
        "Rights are guaranteed freedoms; duties are obligations citizens owe to the state and society.",
    },
    commonMistakes: [
      "Thinking rights have no duties — citizenship is reciprocal",
      "Confusing national symbols — the flag, anthem and coat of arms are distinct",
      "Believing devolution removed national government — power is shared, not transferred",
    ],
    realLifeLink:
      "The 2010 Constitution's devolution created 47 county governments, bringing services closer to citizens.",
  },
  principles: [
    {
      kind: "definition",
      title: "Citizenship",
      statement: "Legal membership of a state carrying rights and duties.",
    },
    {
      kind: "principle",
      title: "Devolution",
      statement:
        "The transfer of some powers from national government to county governments.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-hist-post-1",
      difficulty: "foundation",
      prompt: "Kenya's current constitution was adopted in:",
      answer: {
        type: "mcq",
        options: ["1963", "1992", "2010", "2015"],
        correctIndex: 2,
      },
      finalAnswer: "2010",
      steps: [
        s(
          "The current constitution was promulgated in 2010, introducing devolution to 47 counties.",
          "Recall the year of the new constitution.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-post-2",
      difficulty: "foundation",
      prompt: "Which of the following is a duty of a Kenyan citizen?",
      answer: {
        type: "mcq",
        options: [
          "Right to education",
          "Right to life",
          "Paying taxes",
          "Right to vote",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Paying taxes",
      steps: [
        s(
          "Paying taxes is a duty; the others are rights.",
          "Distinguish rights from duties.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-post-3",
      difficulty: "standard",
      prompt: "State two rights and two duties of citizens.",
      answer: {
        type: "text",
        accepted: [
          "Right to life, liberty, education, health, property",
          "Duty to obey law, pay taxes, defend country, protect environment",
        ],
      },
      finalAnswer:
        "Rights: life, liberty, education, health, property. Duties: obey law, pay taxes, defend country, protect environment.",
      steps: [
        s(
          "Rights are guaranteed freedoms protected by the constitution.",
          "Examples: life, liberty, education, property.",
          "A1",
        ),
        s(
          "Duties are obligations owed to the state and society.",
          "Examples: obey laws, pay taxes, defend the country.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-hist-post-4",
      difficulty: "standard",
      prompt: "Explain what devolution means and give one example.",
      answer: {
        type: "text",
        accepted: [
          "Transfer of powers from national to county governments",
          "47 counties with their own governments",
          "County-level services like health and agriculture",
          "Citizens participate in county decisions",
        ],
      },
      finalAnswer:
        "Devolution transfers powers to 47 county governments so services are delivered closer to citizens.",
      steps: [
        s(
          "The 2010 constitution devolved power to county governments.",
          "Power is shared, not removed from national government.",
          "A1",
        ),
        s(
          "Counties deliver services like health, agriculture and local infrastructure.",
          "Devolution brings government closer to the people.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseHistGovF1: GradeSeed = {
  subject: "kcse-history-and-government",
  grade: 1,
  strands: [
    {
      slug: "pre-colonial-africa",
      title: "Pre-colonial Africa",
      subStrands: [
        {
          slug: "pre-colonial-african-societies",
          title: "Pre-colonial African societies",
          description:
            "Political, economic and social organisation before European contact.",
          concepts: [preColonial],
        },
      ],
    },
    {
      slug: "colonial-kenya",
      title: "Colonial Kenya",
      subStrands: [
        {
          slug: "contact-with-the-outside-world",
          title: "Contact with the outside world",
          description: "Arab and European contact with East Africa.",
          concepts: [contact],
        },
        {
          slug: "colonisation-of-kenya",
          title: "Colonisation of Kenya",
          description:
            "British colonisation, land alienation and colonial rule.",
          concepts: [colonisation],
        },
      ],
    },
    {
      slug: "independence-kenya",
      title: "Independence Kenya",
      subStrands: [
        {
          slug: "struggle-for-independence",
          title: "Struggle for independence",
          description: "Political organisations, Mau Mau and the road to 1963.",
          concepts: [independence],
        },
        {
          slug: "post-independence-kenya",
          title: "Post-independence Kenya and citizenship",
          description:
            "Developments since 1963 and the rights and duties of citizens.",
          concepts: [postIndependence],
        },
      ],
    },
    ...kcseHgF1Extra,
  ],
};
