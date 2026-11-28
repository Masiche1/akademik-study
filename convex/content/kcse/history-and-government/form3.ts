import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseHistF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 History and Government — old 8-4-4 syllabus.
 * Covers: Kenya under Jomo Kenyatta, Kenya under Daniel arap
 * Moi and the one-party state, the multiparty transition,
 * and the constitution, government and citizenship. */

/* ------------------------------------------------------------------ */
/* Kenya under Jomo Kenyatta                                           */
/* ------------------------------------------------------------------ */

const kenyattaEra = makeConcept({
  slug: "kenya-under-jomo-kenyatta",
  title: "Kenya under Jomo Kenyatta",
  summary:
    "Describe Kenya's development under Jomo Kenyatta's presidency — nation-building, economy and challenges.",
  lesson: {
    objectives: [
      "Describe Kenyatta's role in nation-building",
      "Explain economic policies under Kenyatta",
      "Assess challenges and achievements of the early independence period",
    ],
    explanation: [
      "Jomo Kenyatta (1963–78) was Kenya's first president. He pursued nation-building through reconciliation — 'harambee' (pull together) philosophy — and the motto ' Harambee!' He led Kenya to adopt a republican constitution in 1964, making Kenya a republic within the Commonwealth.",
      "Economically, Kenyatta promoted Africanisation — transferring land and businesses from settlers to Africans. Land settlement schemes gave former squatters and landless Africans plots; the Million Acre Scheme resettled Kikuyu families. Cash crops (tea, coffee, sisal) were expanded; Kenya became self-sufficient in food by the 1970s.",
      "Challenges included ethnic tension (the 1969 Kisumu massacre after a visit by Kenyatta), the assassination of Tom Mboya (1969), regional inequalities, and the shift from multi-party to de facto one-party rule. KANU (Kenya African National Union) became the dominant party. Kenyatta died in 1978, succeeded by Daniel arap Moi.",
    ],
    keyFacts: [
      {
        title: "Harambee",
        statement:
          "'Pull together' — Kenyatta's philosophy of national unity and self-help.",
      },
      {
        title: "Africanisation",
        statement:
          "Transferring land and businesses from settlers to Africans.",
      },
      {
        title: "Million Acre Scheme",
        statement:
          "Resettled Kikuyu families on land formerly occupied by settlers.",
      },
    ],
    workedExample: {
      problem: "What was 'harambee' and how did it shape early Kenya?",
      steps: [
        "Harambee means 'pull together' — Kenyatta's call for national unity.",
        "It promoted self-help projects — communities building schools, clinics and water.",
        "It aimed to heal ethnic divisions after independence.",
      ],
      answer:
        "Harambee was Kenyatta's philosophy of national unity and community self-help.",
    },
    commonMistakes: [
      "Thinking Kenyatta ruled as prime minister throughout — Kenya became a republic in 1964",
      "Confusing Africanisation with land grabbing — it was a planned transfer policy",
      "Believing Kenya was multi-party throughout — KANU became dominant",
    ],
    realLifeLink:
      "Kenyatta's 'harambee' spirit still lives — communities still raise funds for schools and clinics through self-help.",
  },
  principles: [
    {
      kind: "convention",
      title: "Harambee",
      statement:
        "Kenyatta's philosophy of national unity and community self-help.",
    },
    {
      kind: "definition",
      title: "Africanisation",
      statement:
        "The transfer of land and businesses from settlers to Africans.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-hist-kenyatta-1",
      difficulty: "foundation",
      prompt: "Jomo Kenyatta served as Kenya's president from:",
      answer: {
        type: "mcq",
        options: ["1963–1978", "1964–1978", "1963–1982", "1964–1982"],
        correctIndex: 0,
      },
      finalAnswer: "1963–1978",
      steps: [
        s(
          "Kenyatta was Prime Minister 1963–64 then President 1964–78.",
          "Recall his presidency dates.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-kenyatta-2",
      difficulty: "foundation",
      prompt: "'Harambee' means:",
      answer: {
        type: "mcq",
        options: ["Freedom", "Pull together", "Land", "Unity government"],
        correctIndex: 1,
      },
      finalAnswer: "Pull together",
      steps: [
        s(
          "Harambee (Swahili) means 'pull together' — Kenyatta's call for national unity.",
          "Translate the motto.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-kenyatta-3",
      difficulty: "standard",
      prompt: "State two achievements of Kenyatta's presidency.",
      answer: {
        type: "text",
        accepted: [
          "Africanisation of land and businesses",
          "Expansion of cash crops (tea, coffee)",
          "Food self-sufficiency",
          "Nation-building through harambee",
        ],
      },
      finalAnswer:
        "Any two: Africanisation; cash crop expansion; food self-sufficiency; nation-building.",
      steps: [
        s(
          "Africanisation transferred land and businesses to Africans.",
          "Economic transformation.",
          "A1",
        ),
        s(
          "Cash crop expansion made Kenya a major exporter and food self-sufficient.",
          "Agricultural achievement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-kenyatta-4",
      difficulty: "standard",
      prompt: "Explain two challenges Kenya faced under Kenyatta.",
      answer: {
        type: "text",
        accepted: [
          "Ethnic tension — 1969 Kisumu massacre",
          "Assassination of Tom Mboya",
          "Shift to de facto one-party rule",
          "Regional inequalities",
        ],
      },
      finalAnswer:
        "Any two: ethnic tension; Mboya assassination; one-party dominance; regional inequalities.",
      steps: [
        s(
          "The 1969 Kisumu massacre after Kenyatta's visit showed deep ethnic tensions.",
          "Ethnic conflict.",
          "A1",
        ),
        s(
          "KANU dominance and the Mboya assassination raised concerns about democracy.",
          "Political challenges.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kenya under Daniel arap Moi and the one-party state                 */
/* ------------------------------------------------------------------ */

const moiEra = makeConcept({
  slug: "kenya-under-moi-and-one-party-state",
  title: "Kenya under Moi and the one-party state",
  summary:
    "Describe Kenya under Daniel arap Moi — the one-party state, economic challenges and political repression.",
  lesson: {
    objectives: [
      "Describe Moi's rise to power and his leadership style",
      "Explain the one-party state and its effects",
      "Assess the economic and political challenges of the era",
    ],
    explanation: [
      "Daniel arap Moi succeeded Kenyatta in 1978. He initially promised continuity but gradually consolidated power. In 1982 Kenya became a de jure one-party state — KANU was the only legal party. Political dissent was suppressed; critics were detained, and the 1982 coup attempt was brutally crushed.",
      "The Moi era saw economic decline: corruption became rampant ('goldenberg' scandals), the economy stagnated, and Kenya accumulated debt. Structural adjustment programmes in the 1980s forced liberalisation but also austerity. Unemployment rose, especially among youth.",
      "Despite repression, opposition grew: the Mwakenya movement (1979), the 1990s pro-democracy campaigns led by activists like Wangari Maathai and lawyers, and the release of political prisoners. International pressure and domestic protests forced Moi to reintroduce multi-party democracy in 1991. Moi won disputed elections in 1992 and 1997 but stepped down in 2002.",
    ],
    keyFacts: [
      {
        title: "One-party state",
        statement: "1982–1991 — KANU was the only legal political party.",
      },
      {
        title: "1982 coup attempt",
        statement:
          "Failed coup by junior air force officers — brutally suppressed.",
      },
      {
        title: "Goldenberg",
        statement:
          "Major corruption scandal involving the export of nonexistent gold.",
      },
    ],
    workedExample: {
      problem: "How did the one-party state affect Kenya's politics?",
      steps: [
        "KANU became the only legal party — no opposition allowed.",
        "Dissent was suppressed through detention and violence.",
        "This stifled democracy and accountability.",
      ],
      answer:
        "The one-party state banned opposition, suppressed dissent and undermined democracy and accountability.",
    },
    commonMistakes: [
      "Thinking Moi was always authoritarian — he initially promised reform",
      "Believing multi-party democracy came easily — it required sustained pressure",
      "Confusing the 1982 coup with Mau Mau — it was an air force mutiny, not a mass uprising",
    ],
    realLifeLink:
      "Wangari Maathai won the Nobel Peace Prize in 2004 for her pro-democracy and environmental work — a product of the Moi era's struggles.",
  },
  principles: [
    {
      kind: "definition",
      title: "One-party state",
      statement: "A political system where only one party is legally allowed.",
    },
    {
      kind: "convention",
      title: "KANU",
      statement: "Kenya African National Union — the ruling party 1963–2002.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-hist-moi-1",
      difficulty: "foundation",
      prompt: "Daniel arap Moi became president in:",
      answer: {
        type: "mcq",
        options: ["1978", "1982", "1988", "1992"],
        correctIndex: 0,
      },
      finalAnswer: "1978",
      steps: [
        s(
          "Moi succeeded Kenyatta on his death in August 1978.",
          "Recall the succession year.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-moi-2",
      difficulty: "foundation",
      prompt: "Kenya became a de jure one-party state in:",
      answer: {
        type: "mcq",
        options: ["1969", "1978", "1982", "1991"],
        correctIndex: 2,
      },
      finalAnswer: "1982",
      steps: [
        s(
          "The constitution was amended in 1982 to make KANU the only legal party.",
          "Recall the one-party date.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-moi-3",
      difficulty: "standard",
      prompt: "State two effects of the one-party state on Kenya.",
      answer: {
        type: "text",
        accepted: [
          "No legal opposition parties",
          "Suppression of dissent and detention of critics",
          "Corruption and lack of accountability",
          "Stifled democracy and press freedom",
        ],
      },
      finalAnswer:
        "Any two: no opposition; suppressed dissent; corruption; stifled democracy.",
      steps: [
        s(
          "Only KANU was legal — opposition was banned and critics detained.",
          "Political repression.",
          "A1",
        ),
        s(
          "Without opposition, accountability declined and corruption grew.",
          "Governance consequences.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-moi-4",
      difficulty: "standard",
      prompt: "Explain how multi-party democracy was restored in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Domestic pro-democracy campaigns and protests",
          "International pressure (donors, UN)",
          "Economic crisis forcing liberalisation",
          "Constitutional amendment in 1991",
        ],
      },
      finalAnswer:
        "Multi-party democracy was restored in 1991 after sustained domestic pressure, international pressure and economic crisis.",
      steps: [
        s(
          "Activists, lawyers and church leaders campaigned for reform throughout the 1980s.",
          "Domestic pressure.",
          "A1",
        ),
        s(
          "Donor pressure and economic crisis forced Moi to amend the constitution in 1991.",
          "External and economic factors.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Multiparty transition and Kibaki era                                */
/* ------------------------------------------------------------------ */

const multiparty = makeConcept({
  slug: "multiparty-transition-and-kibaki-era",
  title: "Multiparty transition and Kibaki era",
  summary:
    "Describe Kenya's multiparty elections of the 1990s and the Kibaki presidency.",
  lesson: {
    objectives: [
      "Describe the multiparty elections of 1992 and 1997",
      "Explain the 2002 transition and Kibaki's presidency",
      "Assess the challenges of the multiparty era",
    ],
    explanation: [
      "Multi-party democracy returned in 1991 but the 1992 and 1997 elections were flawed — KANU used state resources, electoral commission was compromised, and violence suppressed opposition. Moi won both, but the elections were widely criticised as neither free nor fair.",
      "In 2002, a united opposition — NARC (National Rainbow Coalition) — defeated KANU's Uhuru Kenyatta, ending 39 years of KANU rule. Mwai Kibaki became president promising zero tolerance for corruption and a new constitution. The 2005 referendum rejected his proposed constitution.",
      "The Kibaki era saw economic growth but also major crises: the 2007/08 post-election violence after a disputed election, the 2008 power-sharing agreement creating a coalition government, and the 2010 constitution. Kibaki stepped down in 2013 after serving his two terms.",
    ],
    keyFacts: [
      {
        title: "NARC 2002",
        statement:
          "National Rainbow Coalition — united opposition that ended KANU rule.",
      },
      {
        title: "2007/08 violence",
        statement:
          "Post-election ethnic violence after disputed results — over 1 000 killed.",
      },
      {
        title: "2010 constitution",
        statement:
          "New constitution promulgated after the post-election crisis — devolved power.",
      },
    ],
    workedExample: {
      problem: "Why was the 2002 election a turning point in Kenyan politics?",
      steps: [
        "It ended 39 years of KANU rule.",
        "A united opposition (NARC) defeated the ruling party.",
        "It showed multi-party democracy could work.",
      ],
      answer:
        "The 2002 election ended KANU's 39-year rule and proved multi-party democracy could deliver change.",
    },
    commonMistakes: [
      "Thinking 1992 was a free election — it was flawed and violent",
      "Confusing NARC with KANU — NARC was the opposition coalition",
      "Believing the 2010 constitution came immediately — it followed the 2007/08 crisis",
    ],
    realLifeLink:
      "The 2008 power-sharing agreement created Kenya's first coalition government — Kibaki as president, Odinga as prime minister.",
  },
  principles: [
    {
      kind: "definition",
      title: "NARC",
      statement:
        "National Rainbow Coalition — the opposition alliance that won in 2002.",
    },
    {
      kind: "convention",
      title: "Power-sharing",
      statement:
        "The 2008 coalition government formed after post-election violence.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-hist-multi-1",
      difficulty: "foundation",
      prompt: "The party that ended KANU's rule in 2002 was:",
      answer: {
        type: "mcq",
        options: ["KANU", "NARC", "FORD", "DP"],
        correctIndex: 1,
      },
      finalAnswer: "NARC",
      steps: [
        s(
          "NARC (National Rainbow Coalition) united the opposition and won in 2002.",
          "Identify the winning coalition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-multi-2",
      difficulty: "foundation",
      prompt: "The 2007/08 post-election violence resulted in approximately:",
      answer: {
        type: "mcq",
        options: [
          "100 deaths",
          "Over 1 000 deaths",
          "10 000 deaths",
          "No deaths",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Over 1 000 deaths",
      steps: [
        s(
          "The disputed 2007 election triggered violence killing over 1 000 people.",
          "Recall the death toll.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-multi-3",
      difficulty: "standard",
      prompt: "State two reasons the 1992 and 1997 elections were flawed.",
      answer: {
        type: "text",
        accepted: [
          "State resources used for ruling party campaigns",
          "Compromised electoral commission",
          "Violence and intimidation of opposition",
          "Media bias",
        ],
      },
      finalAnswer:
        "Any two: state resources; compromised commission; violence/intimidation; media bias.",
      steps: [
        s(
          "KANU used state resources and the electoral commission was not independent.",
          "Administrative unfairness.",
          "A1",
        ),
        s(
          "Opposition candidates faced violence and intimidation.",
          "Political repression.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-multi-4",
      difficulty: "standard",
      prompt:
        "Explain how the 2008 power-sharing agreement resolved the crisis.",
      answer: {
        type: "text",
        accepted: [
          "Created a coalition government",
          "Kibaki remained president, Odinga became prime minister",
          "Ended the violence",
          "Paved way for constitutional reform",
        ],
      },
      finalAnswer:
        "The power-sharing agreement created a coalition government that ended the violence and led to constitutional reform.",
      steps: [
        s(
          "The agreement created a coalition — Kibaki as president and Odinga as prime minister.",
          "Political compromise.",
          "A1",
        ),
        s(
          "It ended violence and set the stage for the 2010 constitution.",
          "Long-term reform outcome.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Constitution, government and citizenship                            */
/* ------------------------------------------------------------------ */

const constitutionGov = makeConcept({
  slug: "constitution-government-and-citizenship",
  title: "Constitution, government and citizenship",
  summary:
    "Describe Kenya's constitution, the structure of government and the rights and duties of citizens.",
  lesson: {
    objectives: [
      "Explain the importance of a constitution",
      "Describe the structure of Kenyan government",
      "Explain the rights and duties of citizens",
    ],
    explanation: [
      "A constitution is the supreme law of the land — it defines how government works, limits government power, and guarantees citizens' rights. Kenya's current constitution was promulgated in 2010, replacing the 1963 independence constitution. It introduced devolution, a stronger Bill of Rights and independent commissions.",
      "Kenya's government has three arms: the Executive (President, Deputy President, Cabinet) — implements laws and governs; the Legislature (National Assembly and Senate) — makes laws; the Judiciary (courts) — interprets laws and administers justice. The 2010 constitution devolved power to 47 county governments.",
      "Citizenship means membership of the Kenyan state with rights and duties. Rights include life, liberty, property, education, health, clean environment and participation in government. Duties include obeying the law, paying taxes, defending the country, protecting the environment and respecting others' rights. Good citizenship requires both enjoying rights and fulfilling duties.",
    ],
    keyFacts: [
      {
        title: "2010 constitution",
        statement:
          "Current constitution — introduced devolution, Bill of Rights, independent commissions.",
      },
      {
        title: "Three arms",
        statement:
          "Executive (implements), Legislature (makes laws), Judiciary (interprets).",
      },
      {
        title: "Devolution",
        statement:
          "Power shared with 47 county governments for local service delivery.",
      },
    ],
    workedExample: {
      problem: "Why is the constitution called the 'supreme law'?",
      steps: [
        "It is the highest law — all other laws must conform to it.",
        "It limits government power and protects citizens' rights.",
        "Courts can strike down laws that violate it.",
      ],
      answer:
        "The constitution is supreme because it is the highest law — all laws and government actions must conform to it.",
    },
    commonMistakes: [
      "Thinking rights have no duties — citizenship is reciprocal",
      "Confusing the three arms — executive implements, legislature legislates, judiciary judges",
      "Believing devolution replaced national government — power is shared, not transferred",
    ],
    realLifeLink:
      "The 2010 constitution was Kenya's third — the 1963 independence constitution and the 1964 republican constitution preceded it.",
  },
  principles: [
    {
      kind: "definition",
      title: "Constitution",
      statement:
        "The supreme law defining government structure, powers and citizens' rights.",
    },
    {
      kind: "definition",
      title: "Devolution",
      statement: "Transfer of powers from national to county governments.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-hist-const-1",
      difficulty: "foundation",
      prompt: "Kenya's current constitution was promulgated in:",
      answer: {
        type: "mcq",
        options: ["1963", "1964", "2010", "2015"],
        correctIndex: 2,
      },
      finalAnswer: "2010",
      steps: [
        s(
          "The current constitution was promulgated in August 2010.",
          "Recall the year.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-const-2",
      difficulty: "foundation",
      prompt: "The arm of government that makes laws is the:",
      answer: {
        type: "mcq",
        options: ["Executive", "Legislature", "Judiciary", "County government"],
        correctIndex: 1,
      },
      finalAnswer: "Legislature",
      steps: [
        s(
          "The Legislature (National Assembly and Senate) makes laws; Executive implements; Judiciary interprets.",
          "Match arm to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-const-3",
      difficulty: "standard",
      prompt: "State two rights and two duties of Kenyan citizens.",
      answer: {
        type: "text",
        accepted: [
          "Rights: life, liberty, education, health, property, clean environment",
          "Duties: obey law, pay taxes, defend country, protect environment",
        ],
      },
      finalAnswer:
        "Rights: life, liberty, education, health, property, clean environment. Duties: obey law, pay taxes, defend country, protect environment.",
      steps: [
        s(
          "Rights are guaranteed freedoms protected by the constitution.",
          "Examples of rights.",
          "A1",
        ),
        s(
          "Duties are obligations owed to the state and society.",
          "Examples of duties.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-hist-const-4",
      difficulty: "standard",
      prompt:
        "Explain why devolution is an important feature of the 2010 constitution.",
      answer: {
        type: "text",
        accepted: [
          "Brings government closer to citizens",
          "County governments deliver local services",
          "Reduces centralisation of power",
          "Allows local communities to address their needs",
        ],
      },
      finalAnswer:
        "Devolution brings services closer to citizens and allows counties to address local needs — improving accountability and development.",
      steps: [
        s(
          "47 county governments deliver services like health, agriculture and roads locally.",
          "Local service delivery.",
          "A1",
        ),
        s(
          "Devolution reduces centralisation and improves accountability.",
          "Governance benefit.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseHistGovF3: GradeSeed = {
  subject: "kcse-history-and-government",
  grade: 3,
  strands: [
    {
      slug: "kenya-since-independence",
      title: "Kenya Since Independence",
      subStrands: [
        {
          slug: "kenya-under-jomo-kenyatta",
          title: "Kenya under Jomo Kenyatta",
          description:
            "Nation-building, Africanisation and challenges 1963–78.",
          concepts: [kenyattaEra],
        },
        {
          slug: "kenya-under-moi",
          title: "Kenya under Moi and the one-party state",
          description:
            "One-party rule, economic decline and pro-democracy struggles 1978–2002.",
          concepts: [moiEra],
        },
        {
          slug: "multiparty-transition",
          title: "Multiparty transition and Kibaki era",
          description:
            "1990s multiparty elections, 2002 transition and post-election crisis.",
          concepts: [multiparty],
        },
      ],
    },
    {
      slug: "government-and-citizenship",
      title: "Government and Citizenship",
      subStrands: [
        {
          slug: "constitution-government-and-citizenship",
          title: "Constitution, government and citizenship",
          description:
            "The 2010 constitution, arms of government and citizens' rights/duties.",
          concepts: [constitutionGov],
        },
      ],
    },
    ...kcseHistF3Extra,
  ],
};
