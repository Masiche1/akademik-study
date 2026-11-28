import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 History & Government — expansion.
 * Covers: Kenya's foreign policy detail, IGOs, global issues
 * and citizenship in depth. */

const foreignPolicy = makeConcept({
  slug: "kenya-foreign-policy-depth",
  title: "Kenya's foreign policy in depth",
  summary:
    "Analyse Kenya's foreign policy — principles, objectives, institutions and key relationships.",
  lesson: {
    objectives: [
      "Explain foreign policy principles and objectives",
      "Describe institutions responsible for foreign policy",
      "Evaluate Kenya's key bilateral relationships",
    ],
    explanation: [
      "Foreign policy principles: peaceful coexistence; non-alignment (historically — not joining military blocs); good neighbourliness; respect for sovereignty and territorial integrity; peaceful settlement of disputes; protection of nationals abroad; economic diplomacy (trade, investment); multilateralism (UN, AU, EAC); African solidarity.",
      "Foreign policy objectives: promote peace and security in region (Somalia, South Sudan conflicts); protect and advance economic interests (trade, investment, tourism); attract foreign investment and aid; safeguard Kenyan nationals abroad (diaspora ~3 million); promote regional integration (EAC, IGAD); champion democracy and human rights; secure borders against terrorism (al-Shabaab threat from Somalia); water diplomacy (Nile waters — Kenya shares Lake Victoria basin).",
      "Institutions: Ministry of Foreign Affairs (lead ministry — embassies, consulates, treaties); President (supreme foreign policy authority — state visits, summits); Parliament (ratifies treaties, approves ambassadors, debates foreign policy); Cabinet (policy formulation); National Security Council; Kenya Defence Forces (peacekeeping — Kenya contributes troops to AMISOM/ATMIS Somalia, UN missions); diaspora engagement (Diaspora Directorate, Dual Citizenship Act 2023?). Key relationships: USA (major ally — AGOA, security cooperation, HIV/AIDS programme PEPFAR); UK (historical ties, trade, Commonwealth); China (major creditor and trade partner — SGR, ports); EU (EPA trade, development aid); African Union/EAC (regional integration); Somalia (security, trade — despite tensions); South Sudan (trade corridor); Uganda (oil pipeline plans, border disputes).",
    ],
    keyFacts: [
      {
        title: "Principles",
        statement: "Peaceful coexistence, non-alignment, multilateralism.",
      },
      {
        title: "Institutions",
        statement: "Foreign Ministry, President, Parliament, KDF.",
      },
      { title: "Key partners", statement: "USA, UK, China, EU, AU/EAC." },
    ],
    workedExample: {
      problem: "Why is Somalia important to Kenya's foreign policy?",
      steps: [
        "Al-Shabaab attacks from Somali soil.",
        "Trade, refugees, piracy also link countries.",
      ],
      answer:
        "Somalia is critical — security threat, trade partner, source of refugees — shapes Kenya's Horn of Africa policy.",
    },
    commonMistakes: [
      "Confusing foreign policy with domestic policy",
      "Thinking only President makes foreign policy — multiple institutions involved",
    ],
    realLifeLink:
      "Kenyan troops serve in ATMIS (Somalia) and UN peacekeeping — foreign policy in action.",
  },
  principles: [
    {
      kind: "definition",
      title: "Foreign policy",
      statement: "How a state conducts relations with other states.",
    },
    {
      kind: "principle",
      title: "Economic diplomacy",
      statement: "Using foreign relations for trade and investment.",
    },
  ],
  questions: [
    q1(
      "kchist-f4-x1-01",
      "foundation",
      "Kenya's foreign policy is led by:",
      mcq(
        [
          "Parliament",
          "Ministry of Foreign Affairs",
          "Central Bank",
          "KDF only",
        ],
        1,
      ),
      "Ministry of Foreign Affairs",
      ["Lead ministry — embassies, treaties, diplomacy.", "Match institution."],
    ),
    q1(
      "kchist-f4-x1-02",
      "foundation",
      "Non-alignment means:",
      mcq(
        [
          "Joining NATO",
          "Not joining military blocs — independent foreign policy",
          "Only African alliances",
          "No foreign relations",
        ],
        1,
      ),
      "Not joining military blocs — independent foreign policy",
      ["Kenya historically non-aligned during Cold War.", "Match term."],
    ),
    q1(
      "kchist-f4-x1-03",
      "standard",
      "Name two Kenya foreign policy objectives.",
      text([
        "Promote regional peace and security",
        "Protect economic interests — trade, investment",
        "Safeguard nationals abroad",
        "Promote regional integration",
        "Champion democracy and human rights",
        "Secure borders against terrorism",
      ]),
      "Any two.",
      ["Multiple objectives guide policy.", "List objectives."],
    ),
    q1(
      "kchist-f4-x1-04",
      "standard",
      "Which country is Kenya's largest trading partner?",
      mcq(["USA", "China", "UK", "India"], 1),
      "China",
      ["China ~25% of Kenya's imports.", "Match partner."],
    ),
    q1(
      "kchist-f4-x1-05",
      "standard",
      "The President's role in foreign policy includes:",
      mcq(
        [
          "Only signing treaties",
          "State visits, summits, supreme foreign policy authority",
          "Only trade deals",
          "Only military decisions",
        ],
        1,
      ),
      "State visits, summits, supreme foreign policy authority",
      ["Head of state — leads diplomacy.", "Match role."],
    ),
  ],
});

const igos = makeConcept({
  slug: "international-organisations-depth",
  title: "International organisations in depth",
  summary:
    "Study major IGOs — UN, AU, EAC, IGAD, COMESA, ECOWAS and their roles.",
  lesson: {
    objectives: [
      "Describe the UN structure and functions",
      "Compare African regional organisations",
      "Evaluate Kenya's membership and participation",
    ],
    explanation: [
      "United Nations (1945): six main organs — General Assembly (all member states — one vote each, resolutions non-binding except budget); Security Council (15 members — 5 permanent with veto: USA, UK, France, Russia, China; 10 elected — maintains international peace, authorises sanctions, peacekeeping); ECOSOC (economic and social issues); Trusteeship Council (former colonies); International Court of Justice (disputes between states); Secretariat (administration — Secretary-General). Kenya member since 1963 — participated in peacekeeping, hosted UN agencies (UNEP HQ in Nairobi, UN-Habitat).",
      "African Union (2002, successor to OAU 1963): 55 member states; organs — Assembly (heads of state), Executive Council (foreign ministers), Pan-African Parliament, Commission (executive — chairperson), Peace and Security Council; objectives — continental unity, peace, economic integration (AfCFTA), development; challenges — funding (member contributions low), conflicts (Sudan, South Sudan, DRC), governance issues. IGAD (Intergovernmental Authority on Development — 8 members: Kenya, Uganda, Ethiopia, Somalia, Sudan, South Sudan, Djibouti, Eritrea): regional cooperation — drought resilience (ICPAC climate centre in Nairobi), trade, infrastructure, peace mediation (South Sudan, Somalia); headquartered Djibouti.",
      "EAC (East African Community — revived 2000): Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DRC — customs union, common market, monetary union goal; benefits — free movement of goods/people (EAC passport), joint infrastructure (SGR connections, pipelines planned), political federation aspiration; challenges — tariff disputes, non-tariff barriers, unequal benefits, political will. COMESA (Common Market for Eastern and Southern Africa — 21 members): free trade area, customs union, common market goals; challenges — overlapping memberships (countries in multiple blocs — Kenya in EAC, COMESA, AfCFTA), implementation gaps. ECOWAS (Economic Community of West African States — 15 members): West African bloc — economic integration, peacekeeping (ECOMOG in Liberia/Sierra Leone), challenges — coups in Mali, Burkina Faso, Guinea, Niger — withdrawals.",
    ],
    keyFacts: [
      {
        title: "UN organs",
        statement: "GA, Security Council, ECOSOC, ICJ, Secretariat.",
      },
      { title: "AU", statement: "55 members — continental unity, AfCFTA." },
      { title: "EAC", statement: "7 members — customs union, common market." },
    ],
    workedExample: {
      problem:
        "How does the UN Security Council differ from the General Assembly?",
      steps: [
        "GA: all members, one vote, non-binding resolutions.",
        "SC: 15 members, 5 veto powers, binding decisions.",
      ],
      answer:
        "GA is universal and deliberative; Security Council is small and can enforce decisions.",
    },
    commonMistakes: [
      "Confusing AU with UN — continental vs global",
      "Thinking all UN resolutions are binding — only SC resolutions bind",
    ],
    realLifeLink:
      "Nairobi hosts UNEP and UN-Habitat — Kenya as diplomatic hub.",
  },
  principles: [
    {
      kind: "definition",
      title: "IGO",
      statement: "Intergovernmental organisation — states cooperate.",
    },
    {
      kind: "principle",
      title: "Subsidiarity",
      statement: "Decisions at lowest effective level.",
    },
  ],
  questions: [
    q1(
      "kchist-f4-x1-06",
      "foundation",
      "The UN Security Council has how many permanent members?",
      mcq(["5", "10", "15", "7"], 0),
      "5",
      ["USA, UK, France, Russia, China — veto power.", "Match number."],
    ),
    q1(
      "kchist-f4-x1-07",
      "foundation",
      "The African Union succeeded the:",
      mcq(["UN", "OAU — Organisation of African Unity", "ECOWAS", "SADC"], 1),
      "OAU — Organisation of African Unity",
      ["AU founded 2002, OAU 1963.", "Match predecessor."],
    ),
    q1(
      "kchist-f4-x1-08",
      "standard",
      "Name two EAC member states besides Kenya.",
      text(["Uganda", "Tanzania", "Rwanda", "Burundi", "South Sudan", "DRC"]),
      "Any two.",
      ["7 members total.", "List members."],
    ),
    q1(
      "kchist-f4-x1-09",
      "standard",
      "IGAD is headquartered in:",
      mcq(["Nairobi", "Djibouti", "Addis Ababa", "Kampala"], 1),
      "Djibouti",
      ["8-member Horn of Africa bloc.", "Match HQ."],
    ),
    q1(
      "kchist-f4-x1-10",
      "standard",
      "UNEP is headquartered in:",
      mcq(["New York", "Nairobi", "Geneva", "Paris"], 1),
      "Nairobi",
      ["UN Environment Programme — Kenya hosts.", "Match location."],
    ),
  ],
});

const globalIssues = makeConcept({
  slug: "global-issues-depth",
  title: "Global issues and Kenya",
  summary:
    "Analyse global issues affecting Kenya — climate change, terrorism, refugees, health and digital divide.",
  lesson: {
    objectives: [
      "Describe global issues affecting Kenya",
      "Analyse Kenya's responses",
      "Evaluate international cooperation",
    ],
    explanation: [
      "Climate change: impacts — droughts/floods (2008-09, 2016-17, 2023 El Niño), agriculture losses, food insecurity, disease spread (malaria highlands), water scarcity, coastal erosion; responses — renewable energy (geothermal ~50%), climate-smart agriculture, early warning systems, reforestation (billion trees), drought insurance (KLIP), National Climate Change Act 2016; international — Paris Agreement, Green Climate Fund access; challenges — funding, technology, competing priorities (development vs environment).",
      "Terrorism and security: al-Shabaab threat — attacks (Westgate 2013, Garissa 2015, DusitD2 2019); responses — AMISOM/ATMIS deployment, border security, counter-terrorism laws, community engagement, deradicalisation; challenges — porous Somalia border, poverty/alienation as recruitment drivers, refugee camps as security risks (Dadaab); regional — Kenya-Uganda-ET-Somalia cooperation, AU mission. Piracy — reduced but still monitored (Gulf of Aden).",
      "Refugees and migration: Kenya hosts ~600,000 refugees (Somalia — Dadaab largest camp ~230,000; South Sudan; Ethiopia; DRC); challenges — camp dependency, security, environmental degradation, funding cuts (burden-sharing — Kenya wants repatriation); responses — refugee act 2021 (right to work, education), urban refugee programme (Kakuma integration), international burden-sharing; migration — Kenyan diaspora ~3 million (remittances ~KSh 400bn — second forex earner), brain drain, deportation issues; trafficking — human trafficking for labour/sex — Kenya source and transit country.",
      "Health and digital divide: health — HIV/AIDS (prevalence ~4.5% — declining but significant), malaria (major killer — highlands expansion), maternal/child health (improving but gaps remain), non-communicable diseases (diabetes, hypertension rising), COVID-19 response; responses — UHC (Universal Health Coverage under SHIF/SHA), bed nets, ART programmes, vaccination campaigns; challenges — health worker shortage, rural-urban disparities. Digital divide — access gap (urban vs rural internet, gender gap — women less access), affordability, digital literacy; opportunities — mobile money (M-Pesa financial inclusion ~80%), e-government (eCitizen), edtech, telemedicine; challenges — cybersecurity, data privacy, misinformation.",
    ],
    keyFacts: [
      {
        title: "Climate",
        statement: "Droughts, floods, sea level rise — adaptation needed.",
      },
      {
        title: "Terrorism",
        statement: "Al-Shabaab — regional security threat.",
      },
      {
        title: "Refugees",
        statement: "~600,000 hosted — Dadaab largest camp.",
      },
    ],
    workedExample: {
      problem: "How does climate change affect Kenya's agriculture?",
      steps: [
        "Erratic rainfall — droughts and floods.",
        "Crop failures — food insecurity.",
      ],
      answer:
        "Climate change disrupts rainfall patterns — threatening food security and livelihoods.",
    },
    commonMistakes: [
      "Thinking global issues don't affect Kenya — they do directly",
      "Confusing refugees and migrants — different legal categories",
    ],
    realLifeLink:
      "Dadaab refugee camp — world's largest — hosting Somalis since 1991.",
  },
  principles: [
    {
      kind: "definition",
      title: "Climate change",
      statement: "Long-term shifts in global weather patterns.",
    },
    {
      kind: "principle",
      title: "Burden-sharing",
      statement: "International responsibility for refugees.",
    },
  ],
  questions: [
    q1(
      "kchist-f4-x1-11",
      "foundation",
      "Kenya hosts approximately how many refugees?",
      mcq(["100,000", "300,000", "600,000", "1 million"], 2),
      "600,000",
      ["~600,000 — Dadaab largest camp.", "Match figure."],
    ),
    q1(
      "kchist-f4-x1-12",
      "foundation",
      "Al-Shabaab is based primarily in:",
      mcq(["Kenya", "Somalia", "Ethiopia", "Uganda"], 1),
      "Somalia",
      ["Threatens Kenya's northern border.", "Match country."],
    ),
    q1(
      "kchist-f4-x1-13",
      "standard",
      "Name two global issues affecting Kenya.",
      text([
        "Climate change",
        "Terrorism/security",
        "Refugee crisis",
        "Health challenges — HIV/malaria",
        "Digital divide",
        "Food insecurity",
      ]),
      "Any two.",
      ["Multiple global challenges.", "List issues."],
    ),
    q1(
      "kchist-f4-x1-14",
      "standard",
      "Kenyan diaspora remittances are approximately:",
      mcq(["KSh 100bn", "KSh 400bn", "KSh 50bn", "KSh 1 trillion"], 1),
      "KSh 400bn",
      ["Second largest forex earner after tourism.", "Match figure."],
    ),
    q1(
      "kchist-f4-x1-15",
      "standard",
      "The digital divide refers to:",
      mcq(
        [
          "Too many phones",
          "Gap in access to digital technology between groups",
          "Fast internet everywhere",
          "Government websites only",
        ],
        1,
      ),
      "Gap in access to digital technology between groups",
      ["Urban-rural, gender, income gaps.", "Match concept."],
    ),
  ],
});

const citizenship = makeConcept({
  slug: "citizenship-depth",
  title: "Citizenship in depth",
  summary:
    "Study citizenship rights, duties and challenges in Kenya — national identity and civic participation.",
  lesson: {
    objectives: [
      "Explain constitutional rights and freedoms",
      "Describe citizens' duties",
      "Analyse citizenship challenges",
    ],
    explanation: [
      "Constitutional rights (2010): life, human dignity; equality and freedom from discrimination; freedom of movement; privacy; freedom of conscience/religion; freedom of expression/media; access to information; association/assembly/petition; labour relations; property rights; housing; healthcare; education; food; clean environment; economic/social rights. Limitations — reasonable limits in democratic society (public order, security, health); emergency powers (Art 58 — suspension during emergency); children's rights special protection; disabled persons rights.",
      "Citizens' duties: defend Kenya and assist in emergencies; cooperate with government — obey laws, pay taxes, participate in elections; promote national cohesion and unity — reject tribalism, corruption, violence; protect environment — sustainable use, waste management; protect national property; respect others' rights; work honestly and diligently. Responsibilities beyond legal — community service, mentoring youth, promoting peace, supporting vulnerable groups.",
      "Challenges: ethnic marginalisation — certain communities excluded (small tribes, coastal, northern — 'we are not all Kenyans' grievances); corruption — 'man eating' erodes citizenship trust; youth unemployment — disillusionment, recruitment by extremist groups; tribalism in politics — voting by ethnicity, ethnic clashes (2007/08, 2017); gender inequality — women underrepresented despite 2/3 gender rule struggles; apathy — low voter turnout, cynicism; education quality — graduates unemployed, 'certificate without skills'; identity questions — 'who is a Kenyan?' — Asian/Kenyan, Somali/Kenyan, statelessness (Shona, Nubian); digital citizenship — misinformation, cybercrime; responsibilities vs rights — emphasis on rights creates 'entitlement' culture without duties.",
    ],
    keyFacts: [
      {
        title: "Rights",
        statement: "Bill of Rights — civil, political, socio-economic.",
      },
      { title: "Duties", statement: "Defend Kenya, obey laws, promote unity." },
      {
        title: "Challenges",
        statement: "Marginalisation, corruption, tribalism, apathy.",
      },
    ],
    workedExample: {
      problem: "What are citizens' main duties under the constitution?",
      steps: [
        "Defend Kenya, cooperate with government.",
        "Promote cohesion, protect environment/property.",
      ],
      answer:
        "Citizens must defend Kenya, obey laws, pay taxes, vote, promote unity and protect resources.",
    },
    commonMistakes: [
      "Thinking rights have no limits — reasonable limits exist",
      "Confusing rights and duties — both required",
    ],
    realLifeLink:
      "Kenya's 2010 constitution expanded rights — but implementation and civic education lag.",
  },
  principles: [
    {
      kind: "definition",
      title: "Bill of Rights",
      statement: "Constitutional guarantee of freedoms.",
    },
    {
      kind: "principle",
      title: "Civic responsibility",
      statement: "Duties complementing rights.",
    },
  ],
  questions: [
    q1(
      "kchist-f4-x1-16",
      "foundation",
      "The Bill of Rights is found in which part of the constitution?",
      mcq(["Preamble", "Chapter 4", "Chapter 8", "Schedule 1"], 1),
      "Chapter 4",
      ["Fundamental rights and freedoms.", "Match chapter."],
    ),
    q1(
      "kchist-f4-x1-17",
      "foundation",
      "Citizens' duties include:",
      mcq(
        [
          "Only voting",
          "Defending Kenya, obeying laws, paying taxes, promoting unity",
          "Only paying taxes",
          "Only working",
        ],
        1,
      ),
      "Defending Kenya, obeying laws, paying taxes, promoting unity",
      ["Constitutional and civic duties.", "Match duties."],
    ),
    q1(
      "kchist-f4-x1-18",
      "standard",
      "Name two citizenship challenges in Kenya.",
      text([
        "Ethnic marginalisation",
        "Corruption",
        "Tribalism in politics",
        "Youth unemployment",
        "Gender inequality",
        "Voter apathy",
      ]),
      "Any two.",
      ["Multiple challenges to national unity.", "List challenges."],
    ),
    q1(
      "kchist-f4-x1-19",
      "standard",
      "Freedom of expression can be limited when:",
      mcq(
        [
          "Never",
          "Reasonable limits — public order, security, health",
          "Only by courts",
          "Only by police",
        ],
        1,
      ),
      "Reasonable limits — public order, security, health",
      ["Rights balanced with public interest.", "Match limit."],
    ),
    q1(
      "kchist-f4-x1-20",
      "standard",
      "Statelessness refers to:",
      mcq(
        [
          "Having two countries",
          "Lacking citizenship of any country",
          "Only voting rights",
          "Being under 18",
        ],
        1,
      ),
      "Lacking citizenship of any country",
      ["Shona, Nubian communities affected.", "Match term."],
    ),
  ],
});

export const kcseHistF4Extra: StrandSeed[] = [
  {
    slug: "extra-history-f4",
    title: "Extra History & Government F4",
    subStrands: [
      {
        slug: "foreign-policy",
        title: "Foreign policy",
        description: "Principles, objectives, institutions, relationships.",
        concepts: [foreignPolicy],
      },
      {
        slug: "international-orgs",
        title: "International organisations",
        description: "UN, AU, EAC, IGAD, COMESA.",
        concepts: [igos],
      },
      {
        slug: "global-issues",
        title: "Global issues",
        description: "Climate, terrorism, refugees, health, digital.",
        concepts: [globalIssues],
      },
      {
        slug: "citizenship",
        title: "Citizenship",
        description: "Rights, duties, challenges.",
        concepts: [citizenship],
      },
    ],
  },
];
