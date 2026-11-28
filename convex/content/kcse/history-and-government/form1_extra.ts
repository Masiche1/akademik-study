import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 History and Government — expansion                     */
/* Covers: pre-colonial economies, colonial economies, African         */
/* resistance and citizenship rights.                                  */
/* ------------------------------------------------------------------ */

const preColonialEconomies = makeConcept({
  slug: "pre-colonial-economies",
  title: "Pre-colonial economies",
  summary:
    "Describe the economic activities of pre-colonial Kenyan societies — agriculture, pastoralism, hunting, gathering and trade.",
  lesson: {
    objectives: [
      "Describe economic activities of pre-colonial societies",
      "Explain the role of trade in pre-colonial Kenya",
      "Describe barter and currency before colonialism",
    ],
    explanation: [
      "Pre-colonial Kenyan societies practised diverse economies adapted to their environments. Agricultural societies (Kikuyu, Luhya, Gusii in highlands) grew yams, millet, sorghum, bananas using shifting cultivation and mixed farming. Pastoral societies (Maasai, Turkana, Somali, Kalenjin) herded cattle, sheep, goats — wealth measured in livestock; dairy products supplemented diet. Hunter-gatherers (Okiek, some coastal groups) lived off wild game, fruits, honey.",
      "Trade existed between communities — long-distance trade routes connected interior to coast. Items traded: ivory, animal skins, slaves (unfortunately), iron tools, salt, beads, cowrie shells (used as currency), copper and brass. The Swahili coast traded with Arabs, Persians, Indians and Chinese — bringing cloth, porcelain, glass beads in exchange for ivory, rhino horn and slaves. Inland, Kamba traders acted as middlemen carrying goods between coast and interior.",
      "Currency before colonialism: barter (direct exchange of goods — 1 goat for 3 baskets of millet), commodity money (cowrie shells, salt, iron bars — items with intrinsic value used as medium of exchange), and later coins introduced by Arab traders (Sultan of Zanzibar issued coins). Economic systems were largely subsistence — producing for family needs with some surplus traded. No formal banking, taxation or written records.",
    ],
    keyFacts: [
      {
        title: "Subsistence",
        statement: "Most production for family consumption.",
      },
      {
        title: "Trade routes",
        statement: "Interior-coast routes for ivory, slaves, goods.",
      },
      {
        title: "Barter/cowries",
        statement: "Exchange without money; cowrie shells as currency.",
      },
    ],
    workedExample: {
      problem: "How did the Maasai economy work?",
      steps: [
        "Pastoralism — herding cattle, sheep, goats.",
        "Livestock = wealth; traded for grain.",
      ],
      answer:
        "Maasai were pastoralists — livestock provided food, wealth and status; traded surplus for grain.",
    },
    commonMistakes: [
      "Thinking pre-colonial Africa had no trade — extensive trade existed",
      "Believing all societies farmed — pastoralism and hunting also thrived",
    ],
    realLifeLink:
      "Kenya's current livestock economy and informal trade echo pre-colonial patterns.",
  },
  principles: [
    {
      kind: "definition",
      title: "Subsistence economy",
      statement:
        "Production mainly for family consumption, little surplus trade.",
    },
    {
      kind: "definition",
      title: "Barter",
      statement: "Direct exchange of goods without money.",
    },
  ],
  questions: [
    q1(
      "kchg-f1-x1-01",
      "foundation",
      "The Maasai were primarily:",
      mcq(["Farmers", "Pastoralists (herders)", "Fishermen", "Traders"], 1),
      "Pastoralists (herders)",
      ["Maasai herded cattle, sheep, goats.", "Match economy."],
    ),
    q1(
      "kchg-f1-x1-02",
      "foundation",
      "Cowrie shells were used as:",
      mcq(
        ["Food", "Currency before colonialism", "Building material", "Weapons"],
        1,
      ),
      "Currency before colonialism",
      ["Cowries served as commodity money.", "Match item."],
    ),
    q1(
      "kchg-f1-x1-03",
      "standard",
      "State two economic activities of pre-colonial societies.",
      text([
        "Agriculture",
        "Pastoralism",
        "Hunting and gathering",
        "Long-distance trade",
        "Craft production",
        "Iron working",
      ]),
      "Any two.",
      ["Farming, herding, hunting, trading all existed.", "List activities."],
    ),
    bq({
      key: "kchg-f1-x1-04",
      difficulty: "standard",
      prompt: "Describe pre-colonial trade in Kenya.",
      answer: text([
        "Routes linked interior to coast",
        "Traded ivory, slaves, iron, salt, beads",
        "Swahili coast traded with Arabs, Indians, Chinese",
        "Kamba acted as middlemen",
      ]),
      finalAnswer:
        "Trade routes connected interior to coast — ivory, slaves, goods exchanged for cloth, beads, porcelain.",
      steps: [
        ["Interior-coast routes carried ivory and goods.", "Routes.", "B1"],
        [
          "Swahili coast traded internationally; Kamba middlemen linked regions.",
          "Participants.",
          "A1",
        ],
      ],
    }),
    q1(
      "kchg-f1-x1-05",
      "standard",
      "Barter means:",
      mcq(
        [
          "Using coins",
          "Direct exchange of goods without money",
          "Banking",
          "Taxation",
        ],
        1,
      ),
      "Direct exchange of goods without money",
      ["Barter = goods for goods.", "Match term."],
    ),
  ],
});

const colonialEconomies = makeConcept({
  slug: "colonial-economies",
  title: "Colonial economies",
  summary:
    "Describe how colonialism transformed Kenya's economy — cash crops, labour, infrastructure and exploitation.",
  lesson: {
    objectives: [
      "Describe colonial economic policies",
      "Explain introduction of cash crops",
      "Describe labour and infrastructure changes",
    ],
    explanation: [
      "British colonialism (1895-1963) transformed Kenya's economy to serve British interests. Cash crops were introduced — tea, coffee, sisal, cotton, pyrethrum — grown on European settler farms in the White Highlands. Africans were confined to 'native reserves' (small, infertile areas) while settlers took fertile land. Africans were forced to provide labour — through hut tax (payable in labour or cash), Kipande registration, and low wages on settler farms.",
      "Infrastructure served colonial needs: the Uganda Railway (1896-1901) linked Mombasa to Kisumu — mainly for strategic and settler transport, not African development. Roads, ports and later the Mombasa-Nairobi highway connected produce to export ports. Processing industries (coffee curing, tea factories, sisal processing) were established but profits flowed to British firms.",
      "Consequences: land alienation (Africans lost ~best land to settlers — Kikuyu most affected), forced labour and low wages, taxation (hut tax, poll tax) forcing Africans into wage economy, dependence on cash crops for export, destruction of traditional crafts (imported manufactured goods), and creation of urban centres (Nairobi grew as railway depot). These structures created inequalities persisting after independence.",
    ],
    keyFacts: [
      {
        title: "Cash crops",
        statement: "Tea, coffee, sisal, cotton — for export.",
      },
      {
        title: "White Highlands",
        statement: "Fertile land reserved for European settlers.",
      },
      {
        title: "Uganda Railway",
        statement: "Linked Mombasa to Lake Victoria — settler transport.",
      },
    ],
    workedExample: {
      problem: "How did the hut tax affect Africans?",
      steps: [
        "Tax payable in cash or labour.",
        "Forced Africans into wage labour.",
      ],
      answer:
        "The hut tax forced Africans to earn cash — driving them into wage labour on settler farms.",
    },
    commonMistakes: [
      "Thinking colonialism only took land — also forced labour and taxation",
      "Believing infrastructure was for Africans — it served settlers",
    ],
    realLifeLink:
      "Kenya's export-oriented agriculture and land inequalities trace back to colonial economic structures.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cash crop",
      statement: "Crop grown for sale rather than family consumption.",
    },
    {
      kind: "principle",
      title: "Land alienation",
      statement: "Colonial seizure of African land for settler farms.",
    },
  ],
  questions: [
    q1(
      "kchg-f1-x1-06",
      "foundation",
      "The White Highlands were reserved for:",
      mcq(["Africans", "European settlers", "Indians", "Arabs"], 1),
      "European settlers",
      ["Best land given to settlers; Africans to reserves.", "Match policy."],
    ),
    q1(
      "kchg-f1-x1-07",
      "foundation",
      "The Uganda Railway linked:",
      mcq(
        [
          "Mombasa to Nairobi",
          "Mombasa to Kisumu (Lake Victoria)",
          "Nairobi to Mombasa only",
          "Kisumu to Uganda",
        ],
        1,
      ),
      "Mombasa to Kisumu (Lake Victoria)",
      ["Railway connected coast to lake — 1896-1901.", "Match route."],
    ),
    q1(
      "kchg-f1-x1-08",
      "standard",
      "State two cash crops introduced by colonialists.",
      text(["Tea", "Coffee", "Sisal", "Cotton", "Pyrethrum", "Wheat"]),
      "Any two.",
      [
        "Tea, coffee, sisal, cotton, pyrethrum grown for export.",
        "List crops.",
      ],
    ),
    bq({
      key: "kchg-f1-x1-09",
      difficulty: "standard",
      prompt: "How did the hut tax force Africans into wage labour?",
      answer: text([
        "Tax payable in cash or labour",
        "Africans had to earn money to pay",
        "Led to migration to settler farms for work",
      ]),
      finalAnswer:
        "Hut tax required cash payment — forcing Africans to seek wage labour on settler farms.",
      steps: [
        ["Tax could be paid in cash or labour.", "Tax mechanism.", "B1"],
        ["No cash → had to work for wages.", "Effect.", "A1"],
      ],
    }),
    q1(
      "kchg-f1-x1-10",
      "standard",
      "Native reserves were:",
      mcq(
        [
          " fertile land for Africans",
          "Small, often infertile areas for Africans",
          "Settler farms",
          "Government land",
        ],
        1,
      ),
      "Small, often infertile areas for Africans",
      [
        "Africans confined to reserves while settlers took fertile land.",
        "Match policy.",
      ],
    ),
  ],
});

const resistance = makeConcept({
  slug: "african-resistance-detail",
  title: "African resistance to colonial rule",
  summary:
    "Describe key African resistance movements — Nandi, Mau Mau, Maji Maji influence — and their significance.",
  lesson: {
    objectives: [
      "Describe early resistance movements",
      "Describe the Mau Mau uprising",
      "Explain the significance of resistance",
    ],
    explanation: [
      "Africans resisted colonialism from the start. Early resistances: Nandi resistance (1895-1905) — Koitalel arap Samoei and leaders resisted British land seizure and forced labour; the Nandi were defeated after Samoei's assassination. Taita Hills resistance, Kikuyu land protests, and coastal resistance. The Giriama and other groups resisted hut tax and labour demands.",
      "The Mau Mau uprising (1952-1960) was the most significant — Kikuyu-led movement against land alienation, forced labour and political exclusion. Fighters (Mau Mau) attacked settler farms and loyalists; British declared state of emergency, used detention camps, torture and collective punishment — ~90,000 killed, ~160,000 detained. Jomo Kenyatta was arrested as alleged leader. The uprising exposed colonial brutality and accelerated independence.",
      "Significance of resistance: demonstrated African agency and unwillingness to submit; cost Britain politically and morally; forced reforms (land, political representation); heroes like Dedan Kimathi became symbols of freedom; and resistance preserved African identity against cultural imperialism. Despite defeat, movements paved the way for independence — Kenya became independent in 1963 partly because colonial rule became untenable.",
    ],
    keyFacts: [
      {
        title: "Nandi resistance",
        statement: "1895-1905 — resisted land seizure and labour.",
      },
      {
        title: "Mau Mau",
        statement: "1952-1960 — Kikuyu uprising against colonial rule.",
      },
      {
        title: "Significance",
        statement: "Resistance accelerated independence.",
      },
    ],
    workedExample: {
      problem: "Why did the Mau Mau uprising occur?",
      steps: [
        "Africans resisted land alienation and forced labour.",
        "Political exclusion fuelled rebellion.",
      ],
      answer:
        "Mau Mau was a Kikuyu-led uprising against land alienation, forced labour and political exclusion — Britain responded with emergency rule.",
    },
    commonMistakes: [
      "Thinking Africans passively accepted colonialism — resistance was widespread",
      "Believing Mau Mau was just tribal — it was anti-colonial",
    ],
    realLifeLink:
      "Mau Mau heroes (Dedan Kimathi) are national heroes — resistance shaped modern Kenya.",
  },
  principles: [
    {
      kind: "principle",
      title: "African agency",
      statement: "Africans actively resisted colonialism throughout.",
    },
    {
      kind: "definition",
      title: "Mau Mau",
      statement: "Kikuyu-led anti-colonial uprising 1952-1960.",
    },
  ],
  questions: [
    q1(
      "kchg-f1-x1-11",
      "foundation",
      "The Mau Mau uprising was led mainly by:",
      mcq(["Maasai", "Kikuyu", "Luo", "Somali"], 1),
      "Kikuyu",
      ["Mau Mau was primarily a Kikuyu movement.", "Match group."],
    ),
    q1(
      "kchg-f1-x1-12",
      "foundation",
      "Koitalel arap Samoei led resistance among the:",
      mcq(["Kikuyu", "Nandi", "Kamba", "Taita"], 1),
      "Nandi",
      ["Samoei led Nandi resistance 1895-1905.", "Match leader."],
    ),
    q1(
      "kchg-f1-x1-13",
      "standard",
      "State two causes of the Mau Mau uprising.",
      text([
        "Land alienation",
        "Forced labour",
        "Political exclusion",
        "Low wages",
        "Taxation",
        "Cultural suppression",
      ]),
      "Any two.",
      [
        "Grievances included land loss, forced labour, exclusion.",
        "List causes.",
      ],
    ),
    bq({
      key: "kchg-f1-x1-14",
      difficulty: "standard",
      prompt: "What was the British response to Mau Mau?",
      answer: text([
        "State of emergency declared",
        "Detention camps, torture, collective punishment",
        "~90,000 killed, ~160,000 detained",
        "Jomo Kenyatta arrested",
      ]),
      finalAnswer:
        "Britain declared emergency — detention camps, torture, collective punishment; accelerated independence.",
      steps: [
        ["Emergency rule and detention camps used.", "Repression.", "B1"],
        [
          "Brutality exposed colonialism and sped independence.",
          "Effect.",
          "A1",
        ],
      ],
    }),
    q1(
      "kchg-f1-x1-15",
      "standard",
      "Resistance movements were significant because they:",
      mcq(
        [
          "Had no effect",
          "Showed African agency and accelerated independence",
          "Only caused deaths",
          "Ended all problems",
        ],
        1,
      ),
      "Showed African agency and accelerated independence",
      ["Resistance proved colonial rule untenable.", "Match significance."],
    ),
  ],
});

const citizenship = makeConcept({
  slug: "rights-and-citizenship",
  title: "Rights and citizenship",
  summary:
    "Describe citizens' rights and responsibilities under Kenya's constitution.",
  lesson: {
    objectives: [
      "Define citizenship and rights",
      "List fundamental rights in Kenya's constitution",
      "Describe citizens' responsibilities",
    ],
    explanation: [
      "Citizenship is membership of a state with associated rights and duties. Kenya's 2010 Constitution (Chapter 4 — Bill of Rights) guarantees fundamental rights: life, human dignity, equality and freedom from discrimination, freedom of expression, association, assembly, religion, movement, property, privacy, and socio-economic rights (health, education, housing, clean water). These are justiciable — enforceable in court.",
      "Key rights include: right to life (no arbitrary deprivation), equality before law (no discrimination on grounds of race, gender, religion, etc.), freedom of expression (speech, media), freedom of religion, freedom of movement, right to property (not arbitrary deprivation — requires fair compensation), and children's rights (education, protection from harmful work). Human rights are universal — apply to all people in Kenya.",
      "Citizens' responsibilities: obeying the law, paying taxes, defending the country (military service when required), protecting the environment, promoting national cohesion, and participating in civic life (voting, community service). Rights come with duties — freedom of expression doesn't permit hate speech; property rights come with environmental responsibilities. The Bill of Rights also limits government power — protecting citizens from abuse.",
    ],
    keyFacts: [
      {
        title: "Bill of Rights",
        statement: "Kenya's 2010 Constitution Chapter 4 — fundamental rights.",
      },
      {
        title: "Equality",
        statement: "No discrimination on race, gender, religion, etc.",
      },
      {
        title: "Responsibilities",
        statement: "Obey law, pay taxes, protect environment, participate.",
      },
    ],
    workedExample: {
      problem: "What does 'justiciable rights' mean?",
      steps: [
        "Rights can be enforced in court.",
        "Citizens can sue if rights violated.",
      ],
      answer:
        "Justiciable rights are enforceable in court — citizens can challenge violations legally.",
    },
    commonMistakes: [
      "Thinking rights are absolute — they have limits and responsibilities",
      "Confusing rights with privileges — rights are fundamental entitlements",
    ],
    realLifeLink:
      "Kenyan citizens can petition courts when rights are violated — the Bill of Rights empowers individuals.",
  },
  principles: [
    {
      kind: "definition",
      title: "Citizenship",
      statement: "Membership of a state carrying rights and responsibilities.",
    },
    {
      kind: "definition",
      title: "Bill of Rights",
      statement:
        "Constitutional guarantee of fundamental rights (2010 Constitution).",
    },
  ],
  questions: [
    q1(
      "kchg-f1-x1-16",
      "foundation",
      "Kenya's Bill of Rights is in the:",
      mcq(
        [
          "Old constitution",
          "2010 Constitution — Chapter 4",
          "Penal code",
          "Education act",
        ],
        1,
      ),
      "2010 Constitution — Chapter 4",
      ["Chapter 4 guarantees fundamental rights.", "Match source."],
    ),
    q1(
      "kchg-f1-x1-17",
      "foundation",
      "Which is NOT a fundamental right?",
      mcq(
        [
          "Freedom of expression",
          "Right to property",
          "Right to vote",
          "Right to own a private jet",
        ],
        3,
      ),
      "Right to own a private jet",
      [
        "Fundamental rights include expression, property, movement etc. — not luxury items.",
        "Match right.",
      ],
    ),
    q1(
      "kchg-f1-x1-18",
      "standard",
      "State two citizens' responsibilities.",
      text([
        "Obey the law",
        "Pay taxes",
        "Defend the country",
        "Protect the environment",
        "Participate in civic life",
        "Promote national cohesion",
      ]),
      "Any two.",
      ["Rights come with duties.", "List responsibilities."],
    ),
    bq({
      key: "kchg-f1-x1-19",
      difficulty: "standard",
      prompt: "What does 'justiciable' mean for rights?",
      answer: text([
        "Rights can be enforced in court",
        "Citizens can sue when rights violated",
        "Rights are guaranteed by constitution",
      ]),
      finalAnswer:
        "Justiciable rights are enforceable in court — citizens can challenge violations.",
      steps: [
        ["Justiciable = can be taken to court.", "Meaning.", "B1"],
        ["Constitution guarantees enforce these rights.", "Enforcement.", "A1"],
      ],
    }),
    q1(
      "kchg-f1-x1-20",
      "standard",
      "The right to equality means:",
      mcq(
        [
          "Everyone is identical",
          "No discrimination on grounds of race, gender, religion etc.",
          "All jobs are equal",
          "All people earn the same",
        ],
        1,
      ),
      "No discrimination on grounds of race, gender, religion etc.",
      ["Equality = non-discrimination.", "Match right."],
    ),
  ],
});

export const kcseHgF1Extra: StrandSeed[] = [
  {
    slug: "extra-history",
    title: "Extra History & Government",
    subStrands: [
      {
        slug: "pre-colonial-economies",
        title: "Pre-colonial economies",
        description: "Economic activities and trade before colonialism.",
        concepts: [preColonialEconomies],
      },
      {
        slug: "colonial-economies",
        title: "Colonial economies",
        description:
          "Cash crops, labour systems and infrastructure under colonial rule.",
        concepts: [colonialEconomies],
      },
      {
        slug: "resistance",
        title: "African resistance",
        description: "Early resistance and the Mau Mau uprising.",
        concepts: [resistance],
      },
      {
        slug: "citizenship",
        title: "Rights and citizenship",
        description: "Fundamental rights and citizens' responsibilities.",
        concepts: [citizenship],
      },
    ],
  },
];
