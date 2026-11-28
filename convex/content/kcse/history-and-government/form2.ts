import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseHgF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 History and Government — old 8-4-4 syllabus.
 * Covers: colonial administration, settler impact, African
 * response and nationalism, the Mau Mau emergency, world
 * wars, decolonisation and post-independence challenges. */

/* ------------------------------------------------------------------ */
/* Colonial administration and settler impact                          */
/* ------------------------------------------------------------------ */

const colonialAdmin = makeConcept({
  slug: "colonial-administration-and-settler-impact",
  title: "Colonial administration and settler impact",
  summary:
    "Describe how the British administered Kenya and the impact of settler rule on Africans.",
  lesson: {
    objectives: [
      "Describe the British colonial administration in Kenya",
      "Explain the impact of settler rule on African communities",
      "Assess the social and economic consequences of colonisation",
    ],
    explanation: [
      "Britain administered Kenya through a Governor based in Nairobi, assisted by a Legislative Council (with African representation only after 1944) and Executive Council. The administration was indirect — it ruled through African chiefs where possible but maintained ultimate control. The Kenya-Uganda Railway (completed 1901) opened the interior; the Mombasa port handled trade.",
      "Settler impact was profound. White settlers took the fertile highlands — the 'White Highlands' — displacing Kikuyu, Maasai, Nandi and other communities. Africans were confined to reserves, often in dry or infertile areas. Land alienation destroyed traditional farming systems and created a landless African population forced to work as squatters or wage labourers on settler farms.",
      "The colonial economy was extractive: Africans paid heavy taxes (hut tax, poll tax) to fund European projects; Africans were forced into labour (carrying goods during construction, working on settler farms); and African agriculture was neglected while cash crops for export were promoted. The result was poverty, landlessness and resentment that fuelled nationalism.",
    ],
    keyFacts: [
      {
        title: "White Highlands",
        statement:
          "Fertile highland land reserved for European settlers — the main source of African grievance.",
      },
      {
        title: "Indirect rule",
        statement:
          "British ruled through African chiefs while retaining ultimate authority.",
      },
      {
        title: "Hut tax",
        statement:
          "A colonial tax on African huts forcing men into wage labour.",
      },
    ],
    workedExample: {
      problem:
        "How did the White Highlands policy create African landlessness?",
      steps: [
        "Settlers were given the most fertile highland land.",
        "Africans were moved to reserves — often dry or overcrowded.",
        "Many lost access to traditional grazing and farming land.",
      ],
      answer:
        "Settlers took the best land; Africans were confined to inadequate reserves, creating landlessness and poverty.",
    },
    commonMistakes: [
      "Thinking colonisation was only political — it was also economic and social",
      "Believing Africans had no land before settlers — they had traditional systems disrupted",
      "Confusing indirect rule with self-governance — chiefs ruled under British direction",
    ],
    realLifeLink:
      "The land issue from colonial times remains central to Kenyan politics — debates over land ownership persist today.",
  },
  principles: [
    {
      kind: "definition",
      title: "Indirect rule",
      statement:
        "Colonial administration through local chiefs under ultimate foreign control.",
    },
    {
      kind: "principle",
      title: "Land alienation",
      statement:
        "The taking of African land for European settlement — the root cause of African grievance.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-hist-admin-1",
      difficulty: "foundation",
      prompt: "The White Highlands were reserved for:",
      answer: {
        type: "mcq",
        options: [
          "Africans",
          "European settlers",
          "Indian traders",
          "Arab merchants",
        ],
        correctIndex: 1,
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
      key: "kcse-f2-hist-admin-2",
      difficulty: "foundation",
      prompt: "Indirect rule means:",
      answer: {
        type: "mcq",
        options: [
          "Africans ruled themselves completely",
          "British ruled through African chiefs under ultimate control",
          "Chiefs were elected democratically",
          "No administration existed",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "British ruled through African chiefs under ultimate control",
      steps: [
        s(
          "Indirect rule used African chiefs as intermediaries but retained British authority.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-admin-3",
      difficulty: "standard",
      prompt: "State two effects of the hut tax on African communities.",
      answer: {
        type: "text",
        accepted: [
          "Forced men into wage labour to earn cash",
          "Disrupted traditional subsistence economy",
          "Created resentment against colonial rule",
          "Pushed Africans onto settler farms as squatters",
        ],
      },
      finalAnswer:
        "Any two: forced wage labour; disrupted subsistence economy; resentment; squatter labour.",
      steps: [
        s(
          "The hut tax required cash payment, forcing men to seek wage work.",
          "Cash needs drove men to settler farms.",
          "A1",
        ),
        s(
          "This disrupted traditional farming and created resentment.",
          "Economic coercion bred political discontent.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-admin-4",
      difficulty: "standard",
      prompt: "Explain how land alienation contributed to African nationalism.",
      answer: {
        type: "text",
        accepted: [
          "Loss of ancestral land caused deep resentment",
          "Landlessness created economic hardship",
          "Land was central to African identity",
          "Grievances united different communities against colonial rule",
        ],
      },
      finalAnswer:
        "Land alienation caused resentment and hardship, uniting Africans in opposition to colonial rule.",
      steps: [
        s(
          "Losing land destroyed livelihoods and cultural identity.",
          "Land was the core of African life.",
          "A1",
        ),
        s(
          "Shared grievance against landlessness united different communities.",
          "Common injustice fuelled nationalism.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* African response and early nationalism                              */
/* ------------------------------------------------------------------ */

const africanResponse = makeConcept({
  slug: "african-response-and-nationalism",
  title: "African response and early nationalism",
  summary:
    "Describe African political organisations, trade unions and early nationalist movements.",
  lesson: {
    objectives: [
      "Trace the development of African political organisation",
      "Describe trade union and labour movements",
      "Explain the rise of African nationalism in the 1950s",
    ],
    explanation: [
      "Early African resistance included armed uprisings — the Nandi resistance under Koitalel arap Samoei (1905) and later the Giriama resistance. After these were defeated, Africans turned to political organisation: the Kikuyu Central Association (KCA, 1924) petitioned for land and rights; the Kavirondo Taxpayers Association and other groups emerged regionally.",
      "In 1944 the Kenya African Union (KAU) was formed — the first nationwide African political party. It was moderate, led by James Gichuru and later Jomo Kenyatta, focusing on constitutional petitioning. Meanwhile, trade unions emerged — the Labour Trade Union of Kenya (LTUK) under Makhan Singh and Fred Kubai organised workers against low wages and poor conditions.",
      "Nationalism grew in the 1950s as Africans demanded self-government. The KAU was banned in 1952 for alleged Mau Mau links; the Mau Mau emergency followed. The emergency radicalised politics — Kenyatta was imprisoned, and new parties emerged after his release in 1961.",
    ],
    keyFacts: [
      {
        title: "KAU (1944)",
        statement:
          "Kenya African Union — first nationwide African political party.",
      },
      {
        title: "LTUK",
        statement:
          "Labour Trade Union of Kenya — organised workers for better wages and conditions.",
      },
      {
        title: "Nandi resistance",
        statement:
          "Armed resistance led by Koitalel arap Samoei, defeated in 1905.",
      },
    ],
    workedExample: {
      problem:
        "How did African political organisation change after armed resistance failed?",
      steps: [
        "Armed uprisings were defeated militarily.",
        "Africans turned to political organisation — KCA, KAU, trade unions.",
        "Constitutional petitioning and mass mobilisation replaced armed struggle.",
      ],
      answer:
        "Africans shifted from armed resistance to political organisation and constitutional demands.",
    },
    commonMistakes: [
      "Thinking nationalism started in 1952 — it began with early associations like KCA (1924)",
      "Confusing KAU with Mau Mau — KAU was political, Mau Mau was armed",
      "Believing only Kikuyu resisted — all communities had nationalist movements",
    ],
    realLifeLink:
      "The KAU's moderate nationalism laid the groundwork for independence; its leaders became the first government.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nationalism",
      statement:
        "The political movement demanding self-government and independence for a people.",
    },
    {
      kind: "convention",
      title: "KAU",
      statement:
        "Kenya African Union (1944) — first nationwide African political party.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-hist-response-1",
      difficulty: "foundation",
      prompt: "The Kenya African Union (KAU) was formed in:",
      answer: {
        type: "mcq",
        options: ["1924", "1934", "1944", "1954"],
        correctIndex: 2,
      },
      finalAnswer: "1944",
      steps: [
        s(
          "KAU was formed in 1944 — the first nationwide African political party.",
          "Recall the formation date.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-response-2",
      difficulty: "foundation",
      prompt: "The Labour Trade Union of Kenya (LTUK) was led by:",
      answer: {
        type: "mcq",
        options: [
          "Jomo Kenyatta",
          "Makhan Singh and Fred Kubai",
          "Oginga Odinga",
          "Tom Mboya",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Makhan Singh and Fred Kubai",
      steps: [
        s(
          "Makhan Singh and Fred Kubai led LTUK — the first major African trade union.",
          "Identify the labour leaders.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-response-3",
      difficulty: "standard",
      prompt:
        "State two ways African political organisations challenged colonial rule.",
      answer: {
        type: "text",
        accepted: [
          "Petitioned for land rights and representation",
          "Organised workers through trade unions",
          "Demanded constitutional reforms",
          "Mobilised masses for self-government",
        ],
      },
      finalAnswer:
        "Any two: petitioned for rights; organised workers; demanded constitutional reform; mobilised for self-government.",
      steps: [
        s(
          "Organisations petitioned the colonial government for land, representation and rights.",
          "Constitutional pressure was the main method.",
          "A1",
        ),
        s(
          "Trade unions organised workers for better conditions and political rights.",
          "Labour movements supported nationalism.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-response-4",
      difficulty: "standard",
      prompt: "Explain why the KAU was banned in 1952.",
      answer: {
        type: "text",
        accepted: [
          "Colonial authorities accused it of Mau Mau links",
          "It demanded self-government too strongly",
          "The Mau Mau emergency gave pretext for banning",
          "It was seen as a threat to colonial rule",
        ],
      },
      finalAnswer:
        "The KAU was banned during the Mau Mau emergency — accused of links to the uprising and demanding self-government.",
      steps: [
        s(
          "The Mau Mau emergency (1952) gave colonial authorities the pretext to ban KAU.",
          "Emergency powers were used against nationalists.",
          "A1",
        ),
        s(
          "KAU's demands for self-government were seen as a threat to colonial rule.",
          "Nationalist demands challenged colonial authority.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Mau Mau emergency                                                    */
/* ------------------------------------------------------------------ */

const mauMau = makeConcept({
  slug: "mau-mau-emergency",
  title: "The Mau Mau emergency",
  summary:
    "Describe the Mau Mau uprising, its causes, course and consequences for Kenya's independence.",
  lesson: {
    objectives: [
      "Explain the causes of the Mau Mau uprising",
      "Describe the course of the emergency",
      "Assess the consequences of Mau Mau for independence",
    ],
    explanation: [
      "The Mau Mau uprising (1952–1956) was an armed rebellion mainly by Kikuyu, Embu and Meru against colonial rule. Causes included land alienation, forced labour, the colour bar (racial discrimination), the destruction of traditional culture through missionary education, and poverty. Mau Mau fighters — the Land and Freedom Army — attacked settler farms and African 'loyalists'.",
      "Britain declared a state of emergency in October 1952, arrested Jomo Kenyatta and other leaders, and imprisoned thousands in detention camps. The rebellion was militarily defeated by 1956 through mass detention, villagisation (forced resettlement into 'protected villages') and military operations. However, Mau Mau exposed the brutality of colonial rule — torture, killings and land seizures — to the world.",
      "Mau Mau's consequences were paradoxical: militarily defeated, it was politically effective. It forced Britain to address African grievances — the emergency led to constitutional reform, the Lancaster House conferences (1960–62) and ultimately independence in 1963. The Kikuyu were branded as rebels; the memory of Mau Mau remained suppressed until the 2000s.",
    ],
    keyFacts: [
      {
        title: "Mau Mau",
        statement:
          "Armed uprising 1952–1956 by Kikuyu, Embu and Meru against colonial rule.",
      },
      {
        title: "State of emergency",
        statement:
          "Declared October 1952; Kenyatta arrested; mass detention followed.",
      },
      {
        title: "Protected villages",
        statement:
          "Forced resettlement of Africans into fortified villages to cut Mau Mau support.",
      },
    ],
    workedExample: {
      problem:
        "Why is Mau Mau described as both a military failure and political success?",
      steps: [
        "Militarily, Mau Mau was defeated by 1956 through detention and villagisation.",
        "Politically, it exposed colonial brutality and forced constitutional reform.",
        "The emergency led to Lancaster House and independence.",
      ],
      answer:
        "Mau Mau lost militarily but forced Britain to negotiate — leading to independence.",
    },
    commonMistakes: [
      "Thinking Mau Mau was only Kikuyu — it involved Kikuyu, Embu and Meru",
      "Believing Mau Mau won militarily — it was defeated but politically effective",
      "Confusing Mau Mau with KAU — Mau Mau was armed, KAU was political",
    ],
    realLifeLink:
      "Mau Mau veterans received official recognition and compensation from Britain only in 2013 — over 50 years after the uprising.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mau Mau",
      statement:
        "Armed uprising (1952–56) against colonial rule, mainly Kikuyu, Embu and Meru.",
    },
    {
      kind: "principle",
      title: "Villagisation",
      statement:
        "Forced resettlement into protected villages to isolate rebels from support.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-hist-mau-1",
      difficulty: "foundation",
      prompt: "The Mau Mau uprising took place mainly among:",
      answer: {
        type: "mcq",
        options: [
          "Luo and Luhya",
          "Kikuyu, Embu and Meru",
          "Somali and Borana",
          "Kalenjin and Maasai",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Kikuyu, Embu and Meru",
      steps: [
        s(
          "Mau Mau was primarily a Kikuyu, Embu and Meru uprising in the Central Province.",
          "Identify the communities most affected by land alienation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-mau-2",
      difficulty: "foundation",
      prompt: "The state of emergency in Kenya was declared in:",
      answer: {
        type: "mcq",
        options: ["1942", "1952", "1962", "1972"],
        correctIndex: 1,
      },
      finalAnswer: "1952",
      steps: [
        s(
          "Britain declared a state of emergency in October 1952 in response to Mau Mau.",
          "Recall the emergency date.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-mau-3",
      difficulty: "standard",
      prompt: "State two causes of the Mau Mau uprising.",
      answer: {
        type: "text",
        accepted: [
          "Land alienation and landlessness",
          "Forced labour and the hut tax",
          "Racial discrimination (colour bar)",
          "Poverty and unemployment",
        ],
      },
      finalAnswer:
        "Any two: land alienation; forced labour/tax; racial discrimination; poverty.",
      steps: [
        s(
          "Land alienation and forced labour created deep resentment.",
          "Economic exploitation was a major cause.",
          "A1",
        ),
        s(
          "The colour bar and racial discrimination denied Africans dignity and opportunity.",
          "Social injustice fuelled the uprising.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-mau-4",
      difficulty: "standard",
      prompt:
        "Explain how Mau Mau contributed to Kenya's independence despite being militarily defeated.",
      answer: {
        type: "text",
        accepted: [
          "Exposed colonial brutality to international opinion",
          "Forced Britain to negotiate constitutional reform",
          "Made continued colonial rule untenable",
          "Led to Lancaster House conferences and majority African rule",
        ],
      },
      finalAnswer:
        "Mau Mau forced constitutional reform and made colonial rule unsustainable, leading to independence.",
      steps: [
        s(
          "The emergency revealed the violence of colonial rule — torture, killings, land seizures.",
          "International pressure mounted on Britain.",
          "A1",
        ),
        s(
          "Britain had to negotiate at Lancaster House for a constitution with African majority.",
          "Reform was the price of stability.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* World wars and decolonisation                                       */
/* ------------------------------------------------------------------ */

const worldWars = makeConcept({
  slug: "world-wars-and-decolonisation",
  title: "World wars and decolonisation",
  summary:
    "Describe Kenya's role in the world wars and the wave of African decolonisation.",
  lesson: {
    objectives: [
      "Describe Kenya's involvement in both world wars",
      "Explain the effects of the wars on African nationalism",
      "Describe the decolonisation of Africa after 1945",
    ],
    explanation: [
      "Kenya contributed to both world wars. In WWI (1914–18), the King's African Rifles (KAR) fought in East Africa; over 75 000 Kenyans served, many as porters. In WWII (1939–45), Kenyans fought in Burma, Italy and other theatres — over 200 000 served. The wars exposed Africans to the world and to ideals of freedom and self-determination.",
      "The wars had profound effects. African soldiers returned with new ideas about democracy and self-rule; they had fought alongside Europeans as equals. The wars weakened European economies and colonial powers — Britain and France were exhausted. The Atlantic Charter (1941) promised self-determination for all peoples, giving African nationalists a moral basis for independence.",
      "Decolonisation swept Africa after 1945: Ghana became independent in 1957 (the first sub-Saharan colony), followed by Nigeria (1960), Kenya (1963), and most of Africa by 1975. Decolonisation was driven by nationalist movements, the weakening of colonial powers, international pressure (UN, USA, USSR) and the moral case against colonialism. Some countries gained independence peacefully; others through armed struggle.",
    ],
    keyFacts: [
      {
        title: "KAR",
        statement:
          "King's African Rifles — Kenyan soldiers who fought in both world wars.",
      },
      {
        title: "Ghana 1957",
        statement: "First sub-Saharan African colony to gain independence.",
      },
      {
        title: "Atlantic Charter",
        statement:
          "1941 document promising self-determination — inspired African nationalists.",
      },
    ],
    workedExample: {
      problem:
        "How did Kenya's involvement in WWII contribute to independence?",
      steps: [
        "Kenyan soldiers fought abroad and saw how Europeans lived.",
        "They returned with ideas about democracy and self-rule.",
        "The wars weakened colonial powers and inspired nationalism.",
      ],
      answer:
        "WWII exposed Kenyans to democratic ideals and weakened colonial powers, accelerating the push for independence.",
    },
    commonMistakes: [
      "Thinking Kenyans didn't fight in the wars — they served in large numbers",
      "Believing decolonisation was purely voluntary — many colonies fought for independence",
      "Confusing the Atlantic Charter with a treaty — it was a declaration of principles",
    ],
    realLifeLink:
      "Kenyan veterans of WWII returned to find their land still taken — their service made them demand the freedom they had fought for abroad.",
  },
  principles: [
    {
      kind: "definition",
      title: "Decolonisation",
      statement:
        "The process by which colonial powers granted independence to their colonies.",
    },
    {
      kind: "convention",
      title: "Atlantic Charter",
      statement:
        "1941 declaration promising self-determination — inspired African nationalism.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-hist-wars-1",
      difficulty: "foundation",
      prompt: "The first sub-Saharan African colony to gain independence was:",
      answer: {
        type: "mcq",
        options: ["Nigeria", "Kenya", "Ghana", "Tanzania"],
        correctIndex: 2,
      },
      finalAnswer: "Ghana",
      steps: [
        s(
          "Ghana became independent in 1957 — the first sub-Saharan colony.",
          "Identify the pioneer of African independence.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-wars-2",
      difficulty: "foundation",
      prompt: "The King's African Rifles (KAR) fought in:",
      answer: {
        type: "mcq",
        options: [
          "Only WWI",
          "Only WWII",
          "Both world wars",
          "The Mau Mau war",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Both world wars",
      steps: [
        s(
          "KAR units fought in East Africa in WWI and in Burma, Italy and elsewhere in WWII.",
          "Kenyan soldiers served in both wars.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-wars-3",
      difficulty: "standard",
      prompt:
        "State two ways the world wars contributed to African nationalism.",
      answer: {
        type: "text",
        accepted: [
          "Africans fought as equals with Europeans",
          "Exposure to democratic ideals of freedom",
          "Weakened colonial powers' economies",
          "Atlantic Charter promised self-determination",
        ],
      },
      finalAnswer:
        "Any two: fought as equals; exposure to democracy; weakened colonial powers; self-determination ideals.",
      steps: [
        s(
          "African soldiers fought alongside Europeans and saw different ways of life.",
          "Combat experience broadened horizons.",
          "A1",
        ),
        s(
          "The wars exhausted colonial powers and promoted ideas of self-determination.",
          "War weakened empire and inspired nationalism.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-wars-4",
      difficulty: "standard",
      prompt: "Explain why decolonisation swept Africa after 1945.",
      answer: {
        type: "text",
        accepted: [
          "Nationalist movements demanded independence",
          "Colonial powers were economically and militarily weakened",
          "International pressure (UN, USA, USSR)",
          "Moral case against colonialism grew",
        ],
      },
      finalAnswer:
        "Decolonisation followed nationalist demands, weakened colonial powers, international pressure and moral arguments.",
      steps: [
        s(
          "African nationalist movements grew stronger after WWII.",
          "Internal demand drove independence.",
          "A1",
        ),
        s(
          "Colonial powers were exhausted and faced international pressure to decolonise.",
          "External forces also pushed for independence.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Post-independence challenges                                        */
/* ------------------------------------------------------------------ */

const postIndependence = makeConcept({
  slug: "post-independence-challenges",
  title: "Post-independence challenges",
  summary:
    "Describe the challenges facing Kenya after independence — ethnicity, corruption, development and governance.",
  lesson: {
    objectives: [
      "Describe the challenges of nation-building after independence",
      "Explain ethnic politics and its effects",
      "Assess development challenges including poverty and corruption",
    ],
    explanation: [
      "After independence Kenya faced the challenge of building a nation from diverse ethnic communities. Ethnic politics emerged — leaders favoured their own communities in jobs, land and resources, creating tension. The 1969 Kisumu massacre, the 1982 coup attempt and the 2007/08 post-election violence showed how ethnic divisions could destabilise the country.",
      "Corruption became a major problem — embezzlement of public funds, nepotism and misuse of office. It undermined development, eroded public trust and deterred investment. Poverty remained widespread despite growth; unemployment, especially among youth, created social problems.",
      "Kenya also faced governance challenges: one-party rule under KANU (1969–1991), authoritarian tendencies, press restrictions and human rights abuses. The reintroduction of multi-party democracy in 1991, the 2002 peaceful transition and the 2010 constitution were responses to these challenges. Kenya continues to grapple with inequality, devolution teething problems and security threats.",
    ],
    keyFacts: [
      {
        title: "Ethnic politics",
        statement:
          "Leaders favouring their own ethnic communities in jobs, land and resources.",
      },
      {
        title: "Corruption",
        statement:
          "Embezzlement of public funds and misuse of office — a persistent problem.",
      },
      {
        title: "2007/08 violence",
        statement:
          "Post-election ethnic violence that killed over 1 000 people.",
      },
    ],
    workedExample: {
      problem:
        "How did ethnic politics threaten Kenya's stability after independence?",
      steps: [
        "Leaders distributed resources along ethnic lines.",
        "Other communities felt excluded and resentful.",
        "Election periods triggered ethnic violence (2007/08).",
      ],
      answer:
        "Ethnic favouritism created resentment and periodic violence, threatening national unity.",
    },
    commonMistakes: [
      "Thinking independence solved all problems — new challenges emerged",
      "Believing corruption is only a modern problem — it dates to early independence",
      "Confusing multi-party democracy with stability — Kenya has had both democratic and authoritarian periods",
    ],
    realLifeLink:
      "The 2010 constitution was partly a response to post-election violence — it devolved power and strengthened institutions.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ethnic politics",
      statement:
        "Politics based on favouring one's own ethnic community in resource allocation.",
    },
    {
      kind: "definition",
      title: "Corruption",
      statement:
        "The misuse of public office for private gain — embezzlement, bribery, nepotism.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-hist-post-1",
      difficulty: "foundation",
      prompt: "Ethnic politics in Kenya refers to:",
      answer: {
        type: "mcq",
        options: [
          "Politics based on policy",
          "Leaders favouring their own ethnic community",
          "Politics free of ethnic bias",
          "International relations",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Leaders favouring their own ethnic community",
      steps: [
        s(
          "Ethnic politics means distributing jobs, land and resources along ethnic lines.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-post-2",
      difficulty: "foundation",
      prompt: "The 2007/08 post-election violence in Kenya resulted in:",
      answer: {
        type: "mcq",
        options: [
          "Peaceful transition",
          "Over 1 000 deaths and mass displacement",
          "No casualties",
          "Immediate constitutional reform",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Over 1 000 deaths and mass displacement",
      steps: [
        s(
          "The disputed 2007 election triggered ethnic violence killing over 1 000 people.",
          "Recall the scale of the violence.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-post-3",
      difficulty: "standard",
      prompt: "State two effects of corruption on Kenya's development.",
      answer: {
        type: "text",
        accepted: [
          "Erodes public trust in government",
          "Deters foreign investment",
          "Diverts funds from development projects",
          "Worsens poverty and inequality",
        ],
      },
      finalAnswer:
        "Any two: erodes trust; deters investment; diverts development funds; worsens poverty.",
      steps: [
        s(
          "Corruption diverts public funds from schools, hospitals and roads.",
          "Development resources are stolen.",
          "A1",
        ),
        s(
          "It erodes public trust and deters investors who fear doing business.",
          "Corruption damages governance and economy.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-hist-post-4",
      difficulty: "standard",
      prompt:
        "Explain how the 2010 constitution responded to Kenya's challenges.",
      answer: {
        type: "text",
        accepted: [
          "Introduced devolution to 47 counties",
          "Strengthened checks and balances",
          "Expanded Bill of Rights",
          "Created independent commissions",
        ],
      },
      finalAnswer:
        "The 2010 constitution devolved power, strengthened institutions and expanded rights to address governance failures.",
      steps: [
        s(
          "Devolution brought government closer to citizens and reduced ethnic favouritism at the centre.",
          "Power sharing addressed centralisation problems.",
          "A1",
        ),
        s(
          "Stronger institutions and a Bill of Rights addressed accountability and rights abuses.",
          "Constitutional reform strengthened governance.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseHistGovF2: GradeSeed = {
  subject: "kcse-history-and-government",
  grade: 2,
  strands: [
    {
      slug: "colonial-rule",
      title: "Colonial Rule",
      subStrands: [
        {
          slug: "colonial-administration",
          title: "Colonial administration and settler impact",
          description:
            "British administration, land alienation and colonial economics.",
          concepts: [colonialAdmin],
        },
      ],
    },
    {
      slug: "african-nationalism",
      title: "African Nationalism",
      subStrands: [
        {
          slug: "african-response",
          title: "African response and early nationalism",
          description:
            "Political organisations, trade unions and early nationalist movements.",
          concepts: [africanResponse],
        },
        {
          slug: "mau-mau-emergency",
          title: "The Mau Mau emergency",
          description:
            "Causes, course and consequences of the 1952–56 uprising.",
          concepts: [mauMau],
        },
      ],
    },
    {
      slug: "world-context",
      title: "World Context",
      subStrands: [
        {
          slug: "world-wars-and-decolonisation",
          title: "World wars and decolonisation",
          description:
            "Kenya in the world wars and the wave of African independence.",
          concepts: [worldWars],
        },
      ],
    },
    {
      slug: "post-independence",
      title: "Post-Independence",
      subStrands: [
        {
          slug: "post-independence-challenges",
          title: "Post-independence challenges",
          description:
            "Ethnic politics, corruption, development and governance challenges.",
          concepts: [postIndependence],
        },
      ],
    },
    ...kcseHgF2Extra,
  ],
};
