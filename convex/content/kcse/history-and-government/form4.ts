import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseHistF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 History and Government — old 8-4-4 syllabus.
 * Covers: Kenya's foreign policy, regional and international
 * organisations, and global issues (environment, human
 * rights, terrorism, globalisation). */

/* ------------------------------------------------------------------ */
/* Kenya's foreign policy                                              */
/* ------------------------------------------------------------------ */

const foreignPolicy = makeConcept({
  slug: "kenyas-foreign-policy",
  title: "Kenya's foreign policy",
  summary:
    "Describe the principles and objectives of Kenya's foreign policy and its regional and global role.",
  lesson: {
    objectives: [
      "Define foreign policy and its guiding principles",
      "Describe Kenya's key foreign policy objectives",
      "Explain Kenya's role in regional and international affairs",
    ],
    explanation: [
      "Foreign policy is the set of principles and actions a state uses in its relations with other states. Kenya's foreign policy is guided by principles of peaceful coexistence, non-alignment (historically), respect for sovereignty, territorial integrity, and promotion of democracy and human rights.",
      "Key objectives include: protecting Kenya's territorial integrity and security; promoting regional peace and stability (especially in Somalia and South Sudan); attracting foreign investment and trade; maintaining good relations with neighbours and major powers; and contributing to global peacekeeping and development.",
      "Kenya plays an active regional role — it has mediated in South Sudan, Somalia and the Great Lakes conflicts; contributes troops to UN peacekeeping missions (e.g., MONUSCO in DR Congo); hosts refugees (Somalia, South Sudan, DRC); and promotes regional integration through the EAC and IGAD. Kenya also works with the AU, UN and Commonwealth.",
    ],
    keyFacts: [
      {
        title: "Foreign policy",
        statement:
          "The principles and actions guiding a state's relations with other states.",
      },
      {
        title: "Peacekeeping",
        statement:
          "Kenya contributes troops to UN missions — e.g., MONUSCO in DR Congo.",
      },
      {
        title: "Regional mediation",
        statement:
          "Kenya has mediated conflicts in Somalia, South Sudan and the Great Lakes.",
      },
    ],
    workedExample: {
      problem: "Why does Kenya participate in UN peacekeeping missions?",
      steps: [
        "Kenya wants to promote regional and global peace.",
        "Peacekeeping enhances Kenya's international reputation.",
        "It contributes to stability in conflict zones affecting Kenya.",
      ],
      answer:
        "Kenya participates to promote peace, enhance its reputation and contribute to regional stability.",
    },
    commonMistakes: [
      "Thinking foreign policy is only about war — it covers trade, diplomacy and cooperation",
      "Believing Kenya is isolated — it is actively involved regionally and globally",
      "Confusing foreign policy with domestic policy — foreign policy deals with other states",
    ],
    realLifeLink:
      "Kenya has hosted peace talks for South Sudan and Somalia — a regional mediator role.",
  },
  principles: [
    {
      kind: "definition",
      title: "Foreign policy",
      statement:
        "The principles guiding a state's relations with other states.",
    },
    {
      kind: "principle",
      title: "Peaceful coexistence",
      statement:
        "Kenya's foreign policy promotes peace, stability and cooperation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-hist-fp-1",
      difficulty: "foundation",
      prompt: "Foreign policy refers to:",
      answer: {
        type: "mcq",
        options: [
          "Domestic governance",
          "A state's relations with other states",
          "Economic policy only",
          "Military strategy only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A state's relations with other states",
      steps: [
        s(
          "Foreign policy covers all relations with other states — diplomatic, economic and military.",
          "Match the term to its scope.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-fp-2",
      difficulty: "foundation",
      prompt: "Kenya contributes troops to UN peacekeeping missions including:",
      answer: {
        type: "mcq",
        options: [
          "MONUSCO in DR Congo",
          "NATO in Europe",
          "UN in Korea",
          "AU in Libya",
        ],
        correctIndex: 0,
      },
      finalAnswer: "MONUSCO in DR Congo",
      steps: [
        s(
          "Kenya has contributed troops to MONUSCO — the UN mission in DR Congo.",
          "Identify Kenya's peacekeeping role.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-fp-3",
      difficulty: "standard",
      prompt: "State two objectives of Kenya's foreign policy.",
      answer: {
        type: "text",
        accepted: [
          "Protect territorial integrity and security",
          "Promote regional peace and stability",
          "Attract foreign investment and trade",
          "Maintain good relations with neighbours",
        ],
      },
      finalAnswer:
        "Any two: security; regional peace; investment/trade; good relations.",
      steps: [
        s(
          "Kenya seeks to protect its security and promote regional stability.",
          "Security and peace objectives.",
          "A1",
        ),
        s(
          "It aims to attract investment and maintain good relations with neighbours and major powers.",
          "Economic and diplomatic objectives.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-fp-4",
      difficulty: "standard",
      prompt: "Explain Kenya's role as a regional mediator.",
      answer: {
        type: "text",
        accepted: [
          "Hosted peace talks for South Sudan and Somalia",
          "Mediated in Great Lakes conflicts",
          "Promotes regional stability through IGAD and EAC",
          "Contributes to AU peacekeeping",
        ],
      },
      finalAnswer:
        "Kenya mediates regional conflicts (South Sudan, Somalia, Great Lakes) through IGAD, EAC and AU — promoting stability.",
      steps: [
        s(
          "Kenya has hosted peace negotiations for South Sudan and Somalia.",
          "Regional mediation role.",
          "A1",
        ),
        s(
          "Through IGAD, EAC and the AU, Kenya promotes regional peace and cooperation.",
          "Institutional role.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Regional and international organisations                            */
/* ------------------------------------------------------------------ */

const organisations = makeConcept({
  slug: "regional-and-international-organisations",
  title: "Regional and international organisations",
  summary:
    "Describe the roles of the AU, UN, EAC, COMESA, IGAD and Commonwealth in Kenya's affairs.",
  lesson: {
    objectives: [
      "Identify major regional and international organisations",
      "Describe their purposes and Kenya's membership",
      "Explain how these organisations affect Kenya",
    ],
    explanation: [
      "The United Nations (UN) is the global body for peace, security and development — Kenya is a member and contributes troops to peacekeeping. The African Union (AU) is the continental body promoting African unity, peace and development — headquartered in Addis Ababa.",
      "Regional organisations include: the East African Community (EAC) — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DRC, Somalia — promoting economic integration; COMESA (Common Market for Eastern and Southern Africa) — 21 member states for trade; IGAD (Intergovernmental Authority on Development) — Horn of Africa cooperation on drought, conflict and trade; and the Commonwealth — 56 member states (mostly former British colonies) promoting democracy and development.",
      "These organisations affect Kenya through trade agreements (EAC, COMESA), peacekeeping (UN, AU), development programmes (UN agencies, World Bank, IMF), and diplomatic forums. Kenya uses them to advance its interests — trade access, security cooperation and development funding.",
    ],
    keyFacts: [
      {
        title: "UN",
        statement:
          "Global body for peace, security and development — Kenya is a member.",
      },
      {
        title: "AU",
        statement:
          "African Union — continental body for unity, peace and development.",
      },
      {
        title: "EAC",
        statement:
          "East African Community — 8 member states for economic integration.",
      },
    ],
    workedExample: {
      problem: "How does EAC membership benefit Kenya?",
      steps: [
        "EAC gives preferential access to a market of 300+ million people.",
        "Free movement of goods, services and people.",
        "Common infrastructure and political cooperation.",
      ],
      answer:
        "EAC membership gives Kenya access to a large regional market, free movement and political cooperation.",
    },
    commonMistakes: [
      "Confusing the AU with the UN — AU is continental, UN is global",
      "Thinking regional organisations only do trade — they also handle security and development",
      "Believing membership is passive — Kenya actively uses these forums",
    ],
    realLifeLink:
      "Kenya's EAC membership enables duty-free trade with Uganda and Tanzania — a major export market.",
  },
  principles: [
    {
      kind: "definition",
      title: "Regional organisation",
      statement:
        "A body of neighbouring states cooperating on shared interests.",
    },
    {
      kind: "definition",
      title: "International organisation",
      statement:
        "A global body like the UN promoting peace, security and development.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-hist-orgs-1",
      difficulty: "foundation",
      prompt: "The African Union is headquartered in:",
      answer: {
        type: "mcq",
        options: ["Nairobi", "Addis Ababa", "Kampala", "Dar es Salaam"],
        correctIndex: 1,
      },
      finalAnswer: "Addis Ababa",
      steps: [
        s(
          "The AU headquarters is in Addis Ababa, Ethiopia.",
          "Identify the AU's location.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-orgs-2",
      difficulty: "foundation",
      prompt:
        "The EAC (East African Community) currently has how many member states?",
      answer: {
        type: "mcq",
        options: ["3", "5", "8", "21"],
        correctIndex: 2,
      },
      finalAnswer: "8",
      steps: [
        s(
          "The EAC has 8 members: Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DRC and Somalia.",
          "Count the members.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-orgs-3",
      difficulty: "standard",
      prompt: "State two benefits of EAC membership for Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Preferential access to regional market",
          "Free movement of goods and people",
          "Common infrastructure and cooperation",
          "Political integration",
        ],
      },
      finalAnswer:
        "Any two: market access; free movement; infrastructure; political cooperation.",
      steps: [
        s(
          "EAC gives Kenya access to a market of over 300 million people.",
          "Economic benefit.",
          "A1",
        ),
        s(
          "Free movement of goods and people and common infrastructure facilitate trade.",
          "Integration benefits.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-orgs-4",
      difficulty: "standard",
      prompt: "Explain the difference between the UN and the AU.",
      answer: {
        type: "text",
        accepted: [
          "UN is global; AU is continental (Africa only)",
          "UN deals with all countries; AU only African states",
          "UN focuses on peace/security; AU on African unity",
          "Kenya belongs to both",
        ],
      },
      finalAnswer:
        "The UN is a global body for all nations; the AU is a continental body for African states only.",
      steps: [
        s(
          "The UN has 193 members worldwide; the AU has 55 African states.",
          "Scope difference.",
          "A1",
        ),
        s(
          "Both promote peace and development but at different levels.",
          "Purpose difference.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Global issues                                                       */
/* ------------------------------------------------------------------ */

const globalIssues = makeConcept({
  slug: "global-issues",
  title: "Global issues",
  summary:
    "Describe global issues affecting Kenya — environmental degradation, human rights, terrorism and globalisation.",
  lesson: {
    objectives: [
      "Describe major global issues affecting Kenya",
      "Explain how these issues affect Kenya specifically",
      "Discuss Kenya's responses to global challenges",
    ],
    explanation: [
      "Environmental degradation is a global issue — climate change, deforestation, pollution and biodiversity loss affect Kenya through droughts, floods, food insecurity and water scarcity. Kenya responds through afforestation, climate-smart agriculture and participation in international agreements.",
      "Human rights — the rights of all people to dignity, freedom and equality — is a global concern. Kenya's constitution guarantees human rights; the country faces challenges including police brutality, gender inequality and child labour. International bodies like the UN Human Rights Council monitor compliance.",
      "Terrorism — the use of violence for political aims — affects Kenya through attacks by Al-Shabaab (e.g., Westgate 2013, Garissa 2015, DusitD2 2019). Kenya responds through counter-terrorism operations and regional cooperation. Globalisation — increasing economic, cultural and political integration — brings both opportunities (trade, investment, technology) and challenges (competition, cultural loss, inequality).",
    ],
    keyFacts: [
      {
        title: "Al-Shabaab",
        statement:
          "Somali-based terrorist group attacking Kenya — Westgate, Garissa, DusitD2.",
      },
      {
        title: "Human rights",
        statement:
          "Rights of all people to dignity, freedom and equality — guaranteed by Kenya's constitution.",
      },
      {
        title: "Globalisation",
        statement:
          "Increasing integration of economies, cultures and politics worldwide.",
      },
    ],
    workedExample: {
      problem:
        "How does climate change affect Kenya differently from developed countries?",
      steps: [
        "Kenya depends heavily on rain-fed agriculture.",
        "Erratic rainfall directly threatens food security.",
        "Limited resources reduce adaptation capacity.",
      ],
      answer:
        "Climate change hits Kenya harder because rain-fed agriculture dominates and adaptation resources are limited.",
    },
    commonMistakes: [
      "Thinking global issues only affect other countries — Kenya is directly affected",
      "Confusing terrorism with ordinary crime — terrorism is politically motivated violence",
      "Believing globalisation is only positive — it has costs too",
    ],
    realLifeLink:
      "Kenya's Garissa University attack (2015) killed 148 students — the deadliest terrorist attack in Kenya's history.",
  },
  principles: [
    {
      kind: "definition",
      title: "Terrorism",
      statement:
        "The use of violence and intimidation for political or ideological aims.",
    },
    {
      kind: "definition",
      title: "Globalisation",
      statement:
        "The increasing integration of world economies, cultures and politics.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-hist-global-1",
      difficulty: "foundation",
      prompt: "The group responsible for major terrorist attacks in Kenya is:",
      answer: {
        type: "mcq",
        options: ["Boko Haram", "Al-Shabaab", "ISIS", "Al-Qaeda"],
        correctIndex: 1,
      },
      finalAnswer: "Al-Shabaab",
      steps: [
        s(
          "Al-Shabaab, based in Somalia, has carried out attacks in Kenya — Westgate, Garissa, DusitD2.",
          "Identify the group.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-global-2",
      difficulty: "foundation",
      prompt: "Globalisation refers to:",
      answer: {
        type: "mcq",
        options: [
          "Isolation of countries",
          "Increasing integration of world economies and cultures",
          "Only economic trade",
          "Military alliances",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Increasing integration of world economies and cultures",
      steps: [
        s(
          "Globalisation is the increasing interconnectedness of economies, cultures and politics.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-global-3",
      difficulty: "standard",
      prompt: "State two ways climate change affects Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Erratic rainfall threatening agriculture",
          "More frequent droughts and floods",
          "Water scarcity and food insecurity",
          "Loss of biodiversity",
        ],
      },
      finalAnswer:
        "Any two: erratic rainfall; droughts/floods; water scarcity/food insecurity; biodiversity loss.",
      steps: [
        s(
          "Rain-fed agriculture is vulnerable to changing rainfall patterns.",
          "Agricultural impact.",
          "A1",
        ),
        s(
          "Droughts and floods increase, threatening water and food security.",
          "Resource impacts.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-hist-global-4",
      difficulty: "standard",
      prompt: "Explain two challenges Kenya faces from globalisation.",
      answer: {
        type: "text",
        accepted: [
          "Competition from cheaper imports",
          "Cultural influence and loss of traditions",
          "Inequality between skilled and unskilled",
          "Dependency on foreign markets and capital",
        ],
      },
      finalAnswer:
        "Any two: import competition; cultural influence; inequality; dependency on foreign markets.",
      steps: [
        s(
          "Kenyan producers compete with cheaper imports — threatening local industries.",
          "Economic challenge.",
          "A1",
        ),
        s(
          "Globalisation brings cultural influence and can widen inequality.",
          "Social challenges.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseHistGovF4: GradeSeed = {
  subject: "kcse-history-and-government",
  grade: 4,
  strands: [
    {
      slug: "foreign-policy",
      title: "Foreign Policy",
      subStrands: [
        {
          slug: "kenyas-foreign-policy",
          title: "Kenya's foreign policy",
          description:
            "Principles, objectives and Kenya's role in regional and global affairs.",
          concepts: [foreignPolicy],
        },
      ],
    },
    {
      slug: "international-relations",
      title: "International Relations",
      subStrands: [
        {
          slug: "regional-and-international-organisations",
          title: "Regional and international organisations",
          description: "AU, UN, EAC, COMESA, IGAD and Commonwealth.",
          concepts: [organisations],
        },
      ],
    },
    {
      slug: "global-issues",
      title: "Global Issues",
      subStrands: [
        {
          slug: "global-issues",
          title: "Global issues",
          description:
            "Environment, human rights, terrorism and globalisation.",
          concepts: [globalIssues],
        },
      ],
    },
    ...kcseHistF4Extra,
  ],
};
