import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 History and Government — expansion B.
 * Covers: colonial administration in detail, the Mau Mau emergency,
 * world wars and decolonisation, and post-independence challenges. */

const colonialAdmin = makeConcept({
  slug: "colonial-administration-detail",
  title: "Colonial administration in detail",
  summary:
    "Describe British colonial administration in Kenya — structures, policies and their effects on Africans.",
  lesson: {
    objectives: [
      "Describe colonial administrative structures",
      "Explain colonial economic and social policies",
      "Describe the impact on African societies",
    ],
    explanation: [
      "British rule in Kenya (1895-1963) operated through indirect rule — governing through African chiefs where possible, direct rule in settled areas. Administrator (later Governor) headed the colony; provinces divided into districts under District Officers (DOs); locations under chiefs and headmen. Native reserves confined Africans; White Highlands reserved for settlers. Legislative Council had elected (settler) and nominated (African) members — Africans had no real voice until 1944 (first African nominated member — Eliud Mathu).",
      "Economic policies favoured settlers: cash crop production on European farms (tea, coffee, sisal, wheat); African reserves limited to subsistence plus forced labour (hut tax, Kipande pass system); marketing boards (later) controlled produce prices favouring settlers; infrastructure (roads, railways) built for export not African development. Social policies: mission education (church-run schools — first formal education for Africans), Christianisation, urbanisation (Nairobi, Mombasa grew as administrative/commercial centres), pass laws restricting African movement.",
      "Impact on Africans: land alienation (best land to settlers — ~20% of population held most fertile land), forced labour and low wages, taxation (hut tax, poll tax) driving wage labour, restricted movement (Kipande), limited education (mission schools capped — 'adapted education' designed to keep Africans subordinate), destruction of traditional authority (chiefs became colonial agents), and creation of urban slums (Nairobi's Eastlands). These structures created deep inequalities — land, education, economic opportunity — persisting post-independence.",
    ],
    keyFacts: [
      { title: "Indirect rule", statement: "Governed through African chiefs." },
      {
        title: "White Highlands",
        statement: "Fertile land reserved for settlers.",
      },
      {
        title: "Kipande",
        statement: "Pass system restricting African movement.",
      },
    ],
    workedExample: {
      problem: "What was 'indirect rule'?",
      steps: [
        "British governed through African chiefs.",
        "Chiefs collected taxes, maintained order.",
      ],
      answer:
        "Indirect rule = colonial administration through African chiefs — cheaper but made chiefs agents of colonialism.",
    },
    commonMistakes: [
      "Thinking colonial rule was uniform — mixed direct/indirect methods",
      "Ignoring social impact — land, labour, education all transformed",
    ],
    realLifeLink:
      "Kenya's land and education inequalities trace to colonial structures — still debated today.",
  },
  principles: [
    {
      kind: "definition",
      title: "Indirect rule",
      statement: "Colonial governance through traditional African leaders.",
    },
    {
      kind: "principle",
      title: "Land alienation",
      statement: "Seizure of African land for settler agriculture.",
    },
  ],
  questions: [
    q1(
      "kchg-f2-x1-01",
      "foundation",
      "Indirect rule means:",
      mcq(
        [
          "Direct British administration",
          "Governing through African chiefs",
          "No governance",
          "Self-rule",
        ],
        1,
      ),
      "Governing through African chiefs",
      ["British used chiefs as intermediaries.", "Match term."],
    ),
    q1(
      "kchg-f2-x1-02",
      "foundation",
      "The Kipande was:",
      mcq(
        [
          "A tax",
          "A pass restricting African movement",
          "A chief's staff",
          "A school",
        ],
        1,
      ),
      "A pass restricting African movement",
      ["Kipande = identity pass for Africans.", "Match term."],
    ),
    q1(
      "kchg-f2-x1-03",
      "standard",
      "State two colonial economic policies favouring settlers.",
      text([
        "Cash crops on settler farms",
        "African reserves for subsistence",
        "Infrastructure for export",
        "Marketing boards favouring settlers",
        "Forced labour via hut tax",
        "Land for White Highlands",
      ]),
      "Any two.",
      ["Policies favoured settler agriculture.", "List policies."],
    ),
    q1(
      "kchg-f2-x1-04",
      "standard",
      "The first African nominated to the Legislative Council was:",
      mcq(["Jomo Kenyatta", "Eliud Mathu", "Oginga Odinga", "Tom Mboya"], 1),
      "Eliud Mathu",
      ["Mathu nominated 1944 — first African voice.", "Match person."],
    ),
    q1(
      "kchg-f2-x1-05",
      "standard",
      "Mission education was significant because:",
      mcq(
        [
          "It was free for all",
          "It was the first formal education for Africans — but limited",
          "It replaced African culture",
          "It trained only chiefs",
        ],
        1,
      ),
      "It was the first formal education for Africans — but limited",
      ["Church schools introduced western education.", "Match significance."],
    ),
  ],
});

const mauMau = makeConcept({
  slug: "mau-mau-emergency",
  title: "The Mau Mau emergency",
  summary:
    "Describe the Mau Mau uprising — causes, course, British response and consequences.",
  lesson: {
    objectives: [
      "Explain causes of the Mau Mau uprising",
      "Describe the course and British response",
      "Evaluate consequences and legacy",
    ],
    explanation: [
      "Causes: land alienation (Kikuyu lost fertile land to settlers), forced labour (hut tax, Kipande), political exclusion (no African representation), cultural suppression (mission education, urbanisation breaking traditional life), and economic exploitation (low wages, marketing boards). The movement began among Kikuyu in Central Province — oath-taking ceremonies, attacks on settler farms and loyalists. Jomo Kenyatta's moderate Kenya African Union (KAU) was blamed by Britain — he was arrested in 1952 as alleged 'leader' though historians debate his involvement.",
      "Course: October 1952 — Governor Baring declared State of Emergency after attacks on settlers. British deployed troops, declared war on 'Mau Mau' — a movement of forest fighters (land and freedom army) attacking settlers, loyalists, and African Home Guard. Britain responded brutally: detention camps (Pipeline camps, Hola massacre 1959 — 11 prisoners beaten to death), collective punishment, torture, villagisation (forced resettlement of ~1 million Kikuyu into guarded villages), and execution of leaders (Dedan Kimathi captured 1956, hanged 1957). ~90,000 killed (mostly Kikuyu civilians), ~160,000 detained.",
      "Consequences: exposed colonial brutality internationally (press, Labour opposition); forced Britain to accelerate reforms — Lyttleton Constitution 1954 (more African representation), Lennox-Boyd 1958, Lancaster House conferences leading to independence 1963. Mau Mau became symbol of anti-colonial resistance — Kimathi a national hero. Land issues unresolved — Mau Mau veterans fought for compensation and land titles (successful partially in 2010s). Legacy: trauma of emergency, land grievances, and contested memory — some Kikuyu collaborators vs freedom fighters.",
    ],
    keyFacts: [
      {
        title: "Emergency",
        statement: "Declared October 1952 after settler attacks.",
      },
      {
        title: "Detention",
        statement: "~160,000 detained; Hola massacre 1959.",
      },
      { title: "Consequences", statement: "Accelerated independence — 1963." },
    ],
    workedExample: {
      problem: "Why did Britain declare emergency in 1952?",
      steps: [
        "Mau Mau attacks on settlers and loyalists.",
        "Colonial control threatened.",
      ],
      answer:
        "Emergency declared after Mau Mau attacks — Britain responded with military and detention campaign.",
    },
    commonMistakes: [
      "Thinking Mau Mau was tribal violence — it was anti-colonial",
      "Believing Kenyatta led Mau Mau — historians debate his involvement",
    ],
    realLifeLink:
      "Mau Mau veterans still fight for land and compensation — legacy unresolved.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mau Mau",
      statement: "Kikuyu-led anti-colonial uprising 1952-1960.",
    },
    {
      kind: "principle",
      title: "State of emergency",
      statement: "Emergency powers used to suppress uprising.",
    },
  ],
  questions: [
    q1(
      "kchg-f2-x1-06",
      "foundation",
      "The Mau Mau uprising began mainly among the:",
      mcq(["Maasai", "Kikuyu", "Luo", "Kamba"], 1),
      "Kikuyu",
      ["Central Province Kikuyu were core.", "Match group."],
    ),
    q1(
      "kchg-f2-x1-07",
      "foundation",
      "State of Emergency was declared in:",
      mcq(["1945", "1952", "1960", "1963"], 1),
      "1952",
      ["October 1952 — after settler attacks.", "Match year."],
    ),
    q1(
      "kchg-f2-x1-08",
      "standard",
      "State two causes of Mau Mau.",
      text([
        "Land alienation",
        "Forced labour",
        "Political exclusion",
        "Economic exploitation",
        "Cultural suppression",
        "Low wages",
      ]),
      "Any two.",
      ["Grievances accumulated over decades.", "List causes."],
    ),
    q1(
      "kchg-f2-x1-09",
      "standard",
      "The Hola massacre occurred in:",
      mcq(["1952", "1959", "1963", "1948"], 1),
      "1959",
      ["11 prisoners beaten to death at Hola.", "Match year."],
    ),
    q1(
      "kchg-f2-x1-10",
      "standard",
      "Mau Mau's significance includes:",
      mcq(
        [
          "It achieved nothing",
          "It accelerated independence and exposed colonial brutality",
          "It ended all land problems",
          "It only affected Kikuyu",
        ],
        1,
      ),
      "It accelerated independence and exposed colonial brutality",
      [
        "Emergency forced Britain to reform — independence 1963.",
        "Match significance.",
      ],
    ),
  ],
});

const worldWars = makeConcept({
  slug: "world-wars-decolonisation",
  title: "World wars and decolonisation",
  summary:
    "Describe how the world wars affected Africa and accelerated decolonisation.",
  lesson: {
    objectives: [
      "Describe African involvement in world wars",
      "Explain how wars weakened colonial powers",
      "Describe decolonisation process",
    ],
    explanation: [
      "World War I (1914-1918): African troops (King's African Rifles) fought in East Africa against Germans (Battle of Tanga 1914). Africa became theatre — German East Africa campaign. War weakened Britain/France economically — less resources for colonies. It also exposed contradictions — African soldiers fought for freedom abroad while denied at home. Versailles Treaty (1919) — Germany lost colonies (Tanganyika to Britain mandate, Rwanda/Burundi to Belgium).",
      "World War II (1939-1945): African troops fought in Europe, North Africa, Burma — ~100,000+ Kenyans served (KAR). War accelerated change: colonies provided resources/labour; African soldiers saw European 'weakness' and returned with ideas of freedom. Atlantic Charter (1941) promised self-determination — though meant for Europe, inspired African nationalists. Post-war: Britain/France economically exhausted — couldn't sustain empire. UN pressure for decolonisation grew.",
      "Decolonisation: rapid 1945-1975 — India (1947), Ghana (1957 — first sub-Saharan), Nigeria, Kenya (1963), most African colonies by 1965. Methods varied: peaceful (Ghana, Kenya — negotiated), armed struggle (Algeria, Kenya Mau Mau), trusteeship (some UN mandates). Legacy: new nations inherited colonial borders (arbitrary — ethnic groups split), economic dependence, weak institutions. Kenya's independence (1963) came through constitutional negotiations (Lancaster House) after Mau Mau and nationalist pressure — peaceful transition compared to violent struggles elsewhere.",
    ],
    keyFacts: [
      {
        title: "African troops",
        statement: "~100,000+ Kenyans served in WWII.",
      },
      {
        title: "Decolonisation",
        statement: "1945-1975 — most colonies independent.",
      },
      {
        title: "Kenya 1963",
        statement: "Peaceful independence via Lancaster House.",
      },
    ],
    workedExample: {
      problem: "How did WWII accelerate decolonisation?",
      steps: [
        "Colonial powers exhausted economically.",
        "African soldiers returned with freedom ideas.",
      ],
      answer:
        "WWII weakened colonial economies and inspired African nationalism — accelerating independence movements.",
    },
    commonMistakes: [
      "Thinking Africa wasn't involved — African troops fought both wars",
      "Believing decolonisation was uniform — methods varied",
    ],
    realLifeLink:
      "Kenyan WWII veterans returned demanding rights — contributing to independence struggle.",
  },
  principles: [
    {
      kind: "principle",
      title: "Decolonisation",
      statement: "1945-1975 — collapse of European empires.",
    },
    {
      kind: "principle",
      title: "Nationalism",
      statement:
        "Wars exposed colonial contradictions — fuelled independence movements.",
    },
  ],
  questions: [
    q1(
      "kchg-f2-x1-11",
      "foundation",
      "Kenyan troops in WWII served mainly in:",
      mcq(
        [
          "Europe only",
          "North Africa, Europe and Burma",
          "Pacific only",
          "Home defence",
        ],
        1,
      ),
      "North Africa, Europe and Burma",
      ["KAR fought on multiple fronts.", "Match theatre."],
    ),
    q1(
      "kchg-f2-x1-12",
      "foundation",
      "Ghana became independent in:",
      mcq(["1945", "1957", "1963", "1975"], 1),
      "1957",
      ["First sub-Saharan African colony independent.", "Match year."],
    ),
    q1(
      "kchg-f2-x1-13",
      "standard",
      "State two ways the world wars affected Africa.",
      text([
        "African troops fought in both wars",
        "Colonial powers weakened economically",
        "Soldiers returned with freedom ideas",
        "Versailles redistributed German colonies",
        "War exposed colonial contradictions",
        "Accelerated nationalism",
      ]),
      "Any two.",
      ["Wars drained colonisers and inspired nationalists.", "List effects."],
    ),
    q1(
      "kchg-f2-x1-14",
      "standard",
      "Kenya's independence was achieved through:",
      mcq(
        [
          "Armed struggle only",
          "Peaceful constitutional negotiations (Lancaster House)",
          "UN mandate",
          "War with Britain",
        ],
        1,
      ),
      "Peaceful constitutional negotiations (Lancaster House)",
      [
        "Lancaster House conferences led to 1963 independence.",
        "Match method.",
      ],
    ),
    q1(
      "kchg-f2-x1-15",
      "standard",
      "A legacy of decolonisation is:",
      mcq(
        [
          "Perfect borders",
          "Arbitrary colonial borders splitting ethnic groups",
          "Immediate prosperity",
          "No challenges",
        ],
        1,
      ),
      "Arbitrary colonial borders splitting ethnic groups",
      ["Colonial borders ignored ethnic realities.", "Match legacy."],
    ),
  ],
});

const postIndependence = makeConcept({
  slug: "post-independence-issues-detail",
  title: "Post-independence challenges",
  summary:
    "Describe challenges facing independent Kenya — economic, social, political and ethnic issues.",
  lesson: {
    objectives: [
      "Describe economic challenges post-independence",
      "Explain social challenges — education, health, inequality",
      "Describe political and ethnic challenges",
    ],
    explanation: [
      "Economic challenges: dependence on primary exports (tea, coffee, flowers — vulnerable to price swings), limited industrialisation, unemployment (especially youth), poverty (~36% below poverty line), inequality (top 10% own ~40% income), debt burden, corruption, infrastructure deficits, and climate vulnerability (drought/floods affecting agriculture ~75% of population). Structural adjustment (1980s-90s) cut government spending — worsened services.",
      "Social challenges: education access improved but quality varies — ~1.4m children out of school (2022), exam-oriented system, high dropout. Health: progress in life expectancy but maternal/child mortality remain high, HIV/AIDS burden (though declining), doctor shortages (~1 per 1000 vs WHO 2.3). Inequality: urban-rural gap, regional disparities (north lagging), gender inequality (women ~33% of parliamentary seats after 2010 quotas). Urbanisation creating slums (Kibera ~700k people).",
      "Political and ethnic challenges: ethnic politics (politicians mobilise along ethnic lines — elections trigger violence: 1992, 1997, 2007 post-election crisis ~1300 killed), corruption (Transparency International ranks Kenya ~140/180), weak institutions (though improved post-2010 constitution — devolution to 47 counties), land issues (historical injustices unresolved — Mau Mau land, Ogiek evictions), security threats (Al-Shabaab terrorism — Westgate 2013, DusitD2 2019, Garissa 2015). Post-2010 reforms: devolution, Bill of Rights, independent commissions — still consolidating.",
    ],
    keyFacts: [
      {
        title: "Economic",
        statement: "Dependence on exports, unemployment, poverty.",
      },
      {
        title: "Social",
        statement: "Education gaps, health disparities, inequality.",
      },
      {
        title: "Political",
        statement: "Ethnic politics, corruption, security threats.",
      },
    ],
    workedExample: {
      problem: "Why is Kenya's economy vulnerable?",
      steps: [
        "Depends on few exports — price swings hurt.",
        "Limited industrialisation — few jobs.",
      ],
      answer:
        "Kenya depends on primary exports and lacks industrial jobs — making economy vulnerable to shocks.",
    },
    commonMistakes: [
      "Thinking independence solved all problems — challenges persist",
      "Ignoring ethnic dimension — politics often ethnic",
    ],
    realLifeLink:
      "Kenya's devolved government (2010) tries to address regional inequalities — still a work in progress.",
  },
  principles: [
    {
      kind: "principle",
      title: "Structural transformation",
      statement:
        "Economy must move beyond primary exports to industry/services.",
    },
    {
      kind: "principle",
      title: "Devolution",
      statement: "2010 constitution devolved power to 47 counties.",
    },
  ],
  questions: [
    q1(
      "kchg-f2-x1-16",
      "foundation",
      "About what percentage of Kenyans live below the poverty line?",
      text(["10%", "20%", "36%", "60%"]),
      "36%",
      ["Poverty remains significant.", "Estimate."],
    ),
    q1(
      "kchg-f2-x1-17",
      "foundation",
      "The 2010 constitution introduced:",
      mcq(
        [
          "One-party state",
          "Devolution to 47 counties",
          "Presidential term limits only",
          "No Bill of Rights",
        ],
        1,
      ),
      "Devolution to 47 counties",
      ["Power devolved to county governments.", "Match reform."],
    ),
    q1(
      "kchg-f2-x1-18",
      "standard",
      "State two economic challenges facing Kenya.",
      text([
        "Dependence on primary exports",
        "Youth unemployment",
        "Poverty",
        "Inequality",
        "Corruption",
        "Climate vulnerability",
        "Limited industrialisation",
      ]),
      "Any two.",
      ["Economy faces multiple structural issues.", "List challenges."],
    ),
    q1(
      "kchg-f2-x1-19",
      "standard",
      "The 2007 post-election violence resulted in approximately:",
      mcq(["100 deaths", "1,300 deaths", "10,000 deaths", "50 deaths"], 1),
      "1,300 deaths",
      ["~1,300 killed, 600,000 displaced.", "Match figure."],
    ),
    q1(
      "kchg-f2-x1-20",
      "standard",
      "Ethnic politics in Kenya refers to:",
      mcq(
        [
          "All politics being tribal",
          "Politicians mobilising voters along ethnic lines",
          "Ethnic groups having no politics",
          "Only one ethnic group voting",
        ],
        1,
      ),
      "Politicians mobilising voters along ethnic lines",
      ["Ethnic mobilisation fuels election violence.", "Match term."],
    ),
  ],
});

export const kcseHgF2Extra: StrandSeed[] = [
  {
    slug: "extra-history-f2",
    title: "Extra History F2",
    subStrands: [
      {
        slug: "colonial-admin",
        title: "Colonial administration",
        description: "Structures, policies and impacts of British rule.",
        concepts: [colonialAdmin],
      },
      {
        slug: "mau-mau",
        title: "Mau Mau emergency",
        description: "Causes, course, response and legacy.",
        concepts: [mauMau],
      },
      {
        slug: "world-wars",
        title: "World wars and decolonisation",
        description: "African involvement and independence movements.",
        concepts: [worldWars],
      },
      {
        slug: "post-independence-issues",
        title: "Post-independence challenges",
        description: "Economic, social, political and ethnic issues.",
        concepts: [postIndependence],
      },
    ],
  },
];
