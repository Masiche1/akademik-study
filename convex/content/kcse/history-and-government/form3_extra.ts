import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 History & Government — expansion.
 * Covers: pre-colonial political systems detail, colonial policies,
 * decolonisation world context, and constitutional development. */

const precolonialPolities = makeConcept({
  slug: "precolonial-political-systems",
  title: "Pre-colonial political systems",
  summary:
    "Describe the political organisation of major pre-colonial Kenyan communities — kingdoms, stateless societies and their features.",
  lesson: {
    objectives: [
      "Describe the Wanga, Taita-Taveta and coastal city-state systems",
      "Explain stateless societies and their organisation",
      "Compare centralised and decentralised systems",
    ],
    explanation: [
      "Kenya's pre-colonial political systems varied widely. Centralised states had defined rulers: the Wanga Kingdom (Nyanza — Mumia dynasty, capital at Eluhaya, ruled through territorial chiefs, famous for iron-working and trade); Taita-Taveta (Taita Hills — Mwangeka dynasty, fortified strongholds called 'nzi' defending against raiders); Miji Kenda city-states (Mombasa, Malindi, Pate, Lamu — coral-stone towns governed by councils of elders, ruled by liwali/Sheikh, patrician families); Buganda-influenced western societies.",
      "Stateless societies lacked centralised rulers: the Kikuyu (riika age-sets and mbari clan councils governed; land held communally through githaka); the Luhya (bucindu — circumcision-based age groups, village councils); the Luo (ruoth — semi-centralised chieftaincies like Rachuodhi Ruma; elders governed); the Kalenjin (kokwot — age-set based councils, e.g. Nandi under Koitalel arap Samoei). Stateless did not mean lawless — councils, age-sets and religious leaders enforced order.",
      "Features common to all: land as communal or lineage property; elders' councils as judicial bodies; age-sets/secret societies for defence and initiation; religion and politics intertwined (councils consulted diviners, sacrifices for rain); succession through clans or age-sets. Centralised systems enabled larger territorial control, standing armies and tribute — vulnerable to conquest but more resilient to external pressure. Stateless systems dispersed power — hard to conquer as a whole but vulnerable to divide-and-rule. These systems shaped later colonial indirect rule (e.g. appointing chiefs).",
    ],
    keyFacts: [
      {
        title: "Wanga",
        statement: "Centralised kingdom — Mumia dynasty, Nyanza.",
      },
      {
        title: "Miji Kenda",
        statement: "Coral city-states — Mombasa, Malindi, Pate, Lamu.",
      },
      {
        title: "Stateless",
        statement: "Kikuyu, Luhya, Luo, Kalenjin — elder councils.",
      },
    ],
    workedExample: {
      problem: "How did stateless societies maintain order?",
      steps: [
        "Age-sets and clan councils enforced rules.",
        "Elders settled disputes — no single ruler needed.",
      ],
      answer:
        "Order maintained through age-sets, clan councils and elders — decentralised governance.",
    },
    commonMistakes: [
      "Thinking stateless = primitive — they had sophisticated governance",
      "Confusing centralised states with all pre-colonial societies",
    ],
    realLifeLink:
      "The Miji Kenda city-states later resisted Portuguese — Fort Jesus at Mombasa marks this.",
  },
  principles: [
    {
      kind: "definition",
      title: "Stateless society",
      statement: "No central ruler — councils and age-sets govern.",
    },
    {
      kind: "principle",
      title: "Indirect rule",
      statement: "Colonial use of traditional chiefs/powers.",
    },
  ],
  questions: [
    q1(
      "kchist-f3-x1-01",
      "foundation",
      "The Wanga Kingdom was located in:",
      mcq(
        [
          "Coast",
          "Nyanza — ruled by Mumia dynasty",
          "Eastern Kenya",
          "Northern Kenya",
        ],
        1,
      ),
      "Nyanza — ruled by Mumia dynasty",
      ["Wanga = Mumia, Eluhaya capital.", "Match kingdom."],
    ),
    q1(
      "kchist-f3-x1-02",
      "foundation",
      "A stateless society is one:",
      mcq(
        [
          "With a king",
          "Without a centralised ruler — councils govern",
          "With no laws",
          "Only on the coast",
        ],
        1,
      ),
      "Without a centralised ruler — councils govern",
      ["Kikuyu, Luhya, Luo, Kalenjin were stateless.", "Match term."],
    ),
    q1(
      "kchist-f3-x1-03",
      "standard",
      "Name two Miji Kenda city-states.",
      text(["Mombasa", "Malindi", "Pate", "Lamu", "Zanzibar", "Brava"]),
      "Any two.",
      ["Four main Swahili city-states.", "List states."],
    ),
    q1(
      "kchist-f3-x1-04",
      "standard",
      "Age-sets in pre-colonial societies were used for:",
      mcq(
        [
          "Farming only",
          "Social organisation — initiation, defence, succession",
          "Trade only",
          "Religious worship only",
        ],
        1,
      ),
      "Social organisation — initiation, defence, succession",
      ["Age-sets structured society.", "Match function."],
    ),
    q1(
      "kchist-f3-x1-05",
      "standard",
      "Which community had a ruoth (semi-centralised chieftaincy)?",
      mcq(["Kikuyu", "Luo", "Kamba", "Taita"], 1),
      "Luo",
      ["Rumu, Rachuodhi Ruma ruled Luo.", "Match community."],
    ),
  ],
});

const colonialPolicies = makeConcept({
  slug: "colonial-policies-depth",
  title: "Colonial policies in depth",
  summary:
    "Analyse colonial economic, social and political policies — land alienation, labour, education and their impact.",
  lesson: {
    objectives: [
      "Explain land alienation and the African reserves",
      "Describe colonial labour and taxation policies",
      "Evaluate education and social policies",
    ],
    explanation: [
      "Land alienation: the Crown Lands Ordinance 1902 declared all 'waste and unoccupied' land Crown property — ignoring African communal ownership. European settlers acquired prime highland land for the White Highlands (scheduled areas) — by 1930s settlers held ~20% of land but best agricultural areas. Africans confined to 'reserves' — Native Reserves Order 1906/1912 — ~7% of land for ~98% of population. Squatter system forced Africans onto settler land as labourers. Landless urban workers increased in Nairobi/Mombasa.",
      "Labour and taxation: colonial economy needed cheap African labour — hut tax (1902) and later graduated tax forced cash needs; labour tax required men to work for settlers/beisa for months; kipande (identity pass) controlled movement — introduced 1918/1921, tightened 1939; recruitment through chiefs and labour bureaus. Africans paid taxes in cash — forcing wage labour — creating migrant labour system (men left families in reserves). Forced labour used in construction (railway, roads). Impact: families disrupted, cash economy imposed, traditional agriculture undermined, land pressure in reserves causing soil erosion and famine.",
      "Education and social policies: colonial education designed to produce clerks and labourers, not leaders — 'adapted education' (1930s Phelps-Stokes report) aimed at agricultural/vocational training; few Africans reached secondary school (Alliance/Kenyatta College); missionaries ran most schools but curriculum limited; colour bar in civil service — Africans in junior posts only; pass laws and urban restrictions; medical services focused on settler health — African health neglected until later; dual legal system — European law for settlers, customary law for Africans (Native Courts Ordinance 1911). These policies created grievances fueling nationalism.",
    ],
    keyFacts: [
      {
        title: "Crown Lands 1902",
        statement: "All unoccupied land became Crown property.",
      },
      {
        title: "Kipande",
        statement: "Pass controlling African movement — 1918/1921.",
      },
      {
        title: "Native Reserves",
        statement: "~7% of land for ~98% of population.",
      },
    ],
    workedExample: {
      problem: "How did taxation force Africans into wage labour?",
      steps: [
        "Hut and graduated taxes required cash payment.",
        "Africans had to work for settlers for wages.",
      ],
      answer:
        "Taxes in cash forced wage labour — men migrated to settler farms and towns.",
    },
    commonMistakes: [
      "Thinking land was 'empty' before settlers — Africans owned it communally",
      "Ignoring kipande's role in controlling African movement",
    ],
    realLifeLink:
      "Land grievances from alienation remain central to Kenyan politics — land reform debates continue.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kipande",
      statement: "Identity pass controlling African movement.",
    },
    {
      kind: "principle",
      title: "Adapted education",
      statement:
        "Colonial policy limiting African education to vocational roles.",
    },
  ],
  questions: [
    q1(
      "kchist-f3-x1-06",
      "foundation",
      "The Crown Lands Ordinance 1902 declared:",
      mcq(
        [
          "All land private",
          "All unoccupied land Crown property",
          "Only coastal land British",
          "Land for Africans only",
        ],
        1,
      ),
      "All unoccupied land Crown property",
      ["Ignored African communal ownership.", "Match ordinance."],
    ),
    q1(
      "kchist-f3-x1-07",
      "foundation",
      "The kipande was:",
      mcq(
        [
          "A tax",
          "An identity pass controlling African movement",
          "A school",
          "A land title",
        ],
        1,
      ),
      "An identity pass controlling African movement",
      ["Introduced 1918/1921, tightened 1939.", "Match term."],
    ),
    q1(
      "kchist-f3-x1-08",
      "standard",
      "State two effects of land alienation on Africans.",
      text([
        "Confined to Native Reserves — ~7% of land",
        "Lost best agricultural land to settlers",
        "Forced labour on settler farms",
        "Urban migration",
        "Cash economy imposed",
        "Soil erosion in reserves",
      ]),
      "Any two.",
      ["Land loss and displacement were major impacts.", "List effects."],
    ),
    q1(
      "kchist-f3-x1-09",
      "standard",
      "'Adapted education' aimed to:",
      mcq(
        [
          "Create African leaders",
          "Train Africans as clerks and labourers",
          "Give Africans universities",
          "Eliminate education",
        ],
        1,
      ),
      "Train Africans as clerks and labourers",
      ["1930s policy — limited African advancement.", "Match policy."],
    ),
    q1(
      "kchist-f3-x1-10",
      "standard",
      "The Native Courts Ordinance 1911:",
      mcq(
        [
          "Gave Africans full rights",
          "Created dual legal system — customary law for Africans",
          "Abolished African courts",
          "Applied European law to all",
        ],
        1,
      ),
      "Created dual legal system — customary law for Africans",
      ["Separate legal systems by race.", "Match ordinance."],
    ),
  ],
});

const decolonisation = makeConcept({
  slug: "decolonisation-world-context",
  title: "Decolonisation in world context",
  summary:
    "Describe the global context of African decolonisation — World War II, UN, Cold War and pan-Africanism.",
  lesson: {
    objectives: [
      "Explain how WWII changed colonial attitudes",
      "Describe the UN and pan-African movements",
      "Analyse the role of the Cold War",
    ],
    explanation: [
      "World War II (1939-45) accelerated decolonisation: African soldiers who fought alongside Europeans saw themselves as equals — returned with political expectations; wartime labour demands weakened colonial economies; Britain exhausted, needed to cut costs — colonies became liabilities; Atlantic Charter (1941) promised self-determination — though applied to Europe, Africans cited it; Italy's defeat in Ethiopia (1941) ended the last major African colony myth of European invincibility.",
      "International institutions: United Nations founded 1945 — Trusteeship Council oversaw former mandates (Tanganyika, Rwanda/Burundi); UN Declaration on Decolonisation 1960 — 'Declaration on the Granting of Independence to Colonial Countries' — accelerated African independence; OAU founded 1963 (Addis Ababa — Haile Selassie) — pan-African organisation promoting unity and liberation; Casablanca Group (radical — immediate independence, African unity) vs Monrovia Group (gradual — sovereignty first) — reconciled; All-African People's Conference 1958 (Accra — Kwame Nkrumah) — first gathering of African nationalists.",
      "Cold War context: US and USSR competed for African influence — both supported decolonisation rhetorically but backed different regimes; West supported moderate nationalists (Kenya's Kenyatta — 'African socialism'); East supported radical movements (Tanzania's Nyerere — ujamaa; Kenya's Odinga radical wing); Congo crisis 1960-65 — Cold War proxy battleground; Kenya's independence 1963 — Western-backed (Jomo Kenyatta released 1961, Lancaster House conferences 1960/62); non-alignment — Bandung Conference 1955, NAM 1961 — newly independent states avoided superpower blocs. Decolonisation was not just African choice — global power shifts enabled it.",
    ],
    keyFacts: [
      {
        title: "WWII",
        statement: "Weakened Europe, raised African expectations.",
      },
      {
        title: "UN 1960",
        statement: "Declaration on Decolonisation accelerated independence.",
      },
      { title: "OAU", statement: "Founded 1963 — pan-African unity." },
    ],
    workedExample: {
      problem: "Why did WWII accelerate decolonisation?",
      steps: [
        "Britain exhausted — colonies costly.",
        "African soldiers returned with expectations.",
      ],
      answer:
        "WWII weakened colonisers economically and raised African political awareness.",
    },
    commonMistakes: [
      "Thinking decolonisation was purely African struggle — global context mattered",
      "Confusing OAU (1963) with UN (1945)",
    ],
    realLifeLink:
      "The OAU evolved into the African Union (2002) — still promoting continental unity.",
  },
  principles: [
    {
      kind: "definition",
      title: "Decolonisation",
      statement: "End of colonial rule — political independence.",
    },
    {
      kind: "principle",
      title: "Pan-Africanism",
      statement: "Idea of African unity and liberation.",
    },
  ],
  questions: [
    q1(
      "kchist-f3-x1-11",
      "foundation",
      "The UN Declaration on Decolonisation was in:",
      mcq(["1945", "1960", "1955", "1963"], 1),
      "1960",
      ["UN resolution accelerated African independence.", "Match year."],
    ),
    q1(
      "kchist-f3-x1-12",
      "foundation",
      "The OAU was founded in:",
      mcq(["1958 Accra", "1963 Addis Ababa", "1960 Nigeria", "1945 London"], 1),
      "1963 Addis Ababa",
      ["Organisation of African Unity — Haile Selassie.", "Match year/place."],
    ),
    q1(
      "kchist-f3-x1-13",
      "standard",
      "Name two ways WWII accelerated decolonisation.",
      text([
        "Britain exhausted — colonies costly",
        "African soldiers returned with expectations",
        "Atlantic Charter promised self-determination",
        "Italy defeated in Ethiopia 1941",
        "Colonial economies weakened",
        "US/USSR rivalry",
      ]),
      "Any two.",
      [
        "WWII weakened colonisers and raised African aspirations.",
        "List factors.",
      ],
    ),
    q1(
      "kchist-f3-x1-14",
      "standard",
      "The Casablanca Group advocated:",
      mcq(
        [
          "Gradual independence",
          "Immediate independence and African unity",
          "Colonial retention",
          "European federation",
        ],
        1,
      ),
      "Immediate independence and African unity",
      ["Radical bloc vs gradualist Monrovia Group.", "Match group."],
    ),
    q1(
      "kchist-f3-x1-15",
      "standard",
      "Non-alignment meant:",
      mcq(
        [
          "Joining NATO",
          "Avoiding superpower blocs — independent foreign policy",
          "Joining Warsaw Pact",
          "No foreign policy",
        ],
        1,
      ),
      "Avoiding superpower blocs — independent foreign policy",
      ["Bandung 1955, NAM 1961 — newly free states.", "Match term."],
    ),
  ],
});

const constitutionalDevelopment = makeConcept({
  slug: "constitutional-development-depth",
  title: "Constitutional development in Kenya",
  summary:
    "Describe the evolution of Kenya's constitutions — independence, 1963, 1964, 1969 and 2010.",
  lesson: {
    objectives: [
      "Describe Kenya's independence constitution (1963)",
      "Explain the 1964 and 1969 constitutions",
      "Analyse the 2010 constitution's key features",
    ],
    explanation: [
      "Independence Constitution (1963): negotiated at Lancaster House conferences (1960, 1962) — Kenyatta and Odinga released 1961, elections 1963. Features: independence as Dominion of Kenya (Queen as head of state, Governor-General); bicameral legislature (Senate representing regions + House of Representatives); majimbo/regionalism — semi-autonomous regions (coast, north-eastern, Rift Valley, Nyanza, Central, Eastern, Western, Nairobi) — designed to protect minorities but proved unworkable; Bill of Rights; independent judiciary; citizenship defined.",
      "1964 and 1969 constitutions: Kenya became republic April 1964 — Kenyatta president; Senate abolished June 1964 — unicameral National Assembly; majimbo replaced by provinces — centralisation began. 1969 constitution after Kenyatta's death? No — 1969 after 1966 Limuru conference; introduced one-party state tendencies: KANU dominance, opposition MPs crossed floor 1966 (KPU formed then dissolved); 1969 constitution strengthened executive — president could declare one-party state (Kenya became de facto one-party under KANU); KPU leaders detained after 1969 election violence; regionalism fully abandoned — provinces created.",
      "2010 constitution: replacing Moi-era 8-4-4 and subsequent amendments — promulgated August 27, 2010 after 2008 post-election violence and 2005 referendum rejection. Key features: devolution — 47 county governments with elected governors, assemblies, budgets (functions: health, agriculture, water, trade); Chapter 10 — national values and principles (equity, transparency, participation); strengthened Bill of Rights — socio-economic rights added; independent commissions (IEBC, JSC, DPP, EACC, CRA); Senate restored (county representation); two-round presidential election — winner needs >50% + 25% in 24 counties; presidential term limits (2 terms); Chapter Six leadership and integrity — vetting of officials; independent judiciary strengthened. Widest public participation — 'We the People' draft.",
    ],
    keyFacts: [
      {
        title: "1963",
        statement:
          "Independence constitution — majimbo, Senate, Queen as head.",
      },
      {
        title: "1964",
        statement: "Republic — Senate abolished, centralisation began.",
      },
      {
        title: "2010",
        statement: "Devolution, 47 counties, strengthened rights.",
      },
    ],
    workedExample: {
      problem: "What was majimbo and why did it fail?",
      steps: [
        "Regional self-government for minorities.",
        "Proved unworkable — replaced by provinces 1964.",
      ],
      answer:
        "Majimbo = semi-autonomous regions — abandoned for centralisation in 1964.",
    },
    commonMistakes: [
      "Confusing 1963 independence constitution with 2010 — very different systems",
      "Thinking Kenya was always a republic — became one in 1964",
    ],
    realLifeLink:
      "The 2010 constitution created 47 counties — county governments now deliver health, water, agriculture.",
  },
  principles: [
    {
      kind: "definition",
      title: "Majimbo",
      statement: "Regional self-government system in 1963 constitution.",
    },
    {
      kind: "principle",
      title: "Devolution",
      statement: "Constitutional transfer of power to county governments.",
    },
  ],
  questions: [
    q1(
      "kchist-f3-x1-16",
      "foundation",
      "The 1963 independence constitution provided for:",
      mcq(
        [
          "One-party state",
          "Majimbo regionalism and Senate",
          "Devolution to counties",
          "Presidential term limits",
        ],
        1,
      ),
      "Majimbo regionalism and Senate",
      ["Semi-autonomous regions — later abandoned.", "Match feature."],
    ),
    q1(
      "kchist-f3-x1-17",
      "foundation",
      "Kenya became a republic in:",
      mcq(["1963", "1964", "1969", "2010"], 1),
      "1964",
      ["April 1964 — Senate abolished.", "Match year."],
    ),
    q1(
      "kchist-f3-x1-18",
      "standard",
      "Name two key features of the 2010 constitution.",
      text([
        "Devolution — 47 counties",
        "Chapter 10 national values",
        "Strengthened Bill of Rights",
        "Independent commissions",
        "Two-round presidential election",
        "Presidential term limits",
        "Senate restored",
      ]),
      "Any two.",
      ["Devolution and rights are major 2010 features.", "List features."],
    ),
    q1(
      "kchist-f3-x1-19",
      "standard",
      "The 2010 constitution was promulgated on:",
      mcq(
        [
          "December 12, 1963",
          "August 27, 2010",
          "June 1, 1964",
          "January 1, 1969",
        ],
        1,
      ),
      "August 27, 2010",
      ["After 2005 referendum rejection and 2008 violence.", "Match date."],
    ),
    q1(
      "kchist-f3-x1-20",
      "standard",
      "Under the 2010 constitution, a president must win:",
      mcq(
        [
          "Simple majority",
          ">50% of votes AND 25% in 24 counties",
          "Two-thirds of parliament",
          "Majority of counties only",
        ],
        1,
      ),
      ">50% of votes AND 25% in 24 counties",
      ["Two-round system — prevents regional candidates.", "Match rule."],
    ),
  ],
});

export const kcseHistF3Extra: StrandSeed[] = [
  {
    slug: "extra-history-f3",
    title: "Extra History & Government F3",
    subStrands: [
      {
        slug: "precolonial-polities",
        title: "Pre-colonial polities",
        description: "Centralised and stateless systems in detail.",
        concepts: [precolonialPolities],
      },
      {
        slug: "colonial-policies",
        title: "Colonial policies",
        description: "Land, labour, education and legal policies.",
        concepts: [colonialPolicies],
      },
      {
        slug: "decolonisation",
        title: "Decolonisation",
        description: "WWII, UN, pan-Africanism, Cold War context.",
        concepts: [decolonisation],
      },
      {
        slug: "constitutional-development",
        title: "Constitutional development",
        description: "1963, 1964, 1969 and 2010 constitutions.",
        concepts: [constitutionalDevelopment],
      },
    ],
  },
];
