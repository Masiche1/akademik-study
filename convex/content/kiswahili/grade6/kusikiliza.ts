import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 6, kipengele: Kusikiliza na Kuzungumza.
 * Vipengele vidogo: matamshi na mazungumzo; fasihi simulizi. */

type Difficulty = QuestionSeed["difficulty"];

/** Swali la kuchagua jibu: alama 1, au alama 2 (njia na jibu) likiwa gumu. */
const mc = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  correct: number,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps:
      difficulty === "advanced"
        ? [
            s("Tumia kanuni kwa kila sehemu ya swali", reason, "M1"),
            s(options[correct], "Hili ndilo chaguo pekee linalofaa.", "A1"),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Swali la jibu fupi: orodhesha tahajia zote zinazokubalika. */
const tx = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  accepted: string[],
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: text(accepted),
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
  });

/* ------------------------------------------------------------------ */
/* 1. Vitate: r na l, b na p                                          */
/* ------------------------------------------------------------------ */

const vitateJedwali = (swali: boolean) =>
  table(
    ["Jozi", "Neno la kwanza", "Neno la pili"],
    [
      ["r na l", "kura (kupiga kura)", "kula (kutia chakula mdomoni)"],
      ["r na l", "ruka (kuruka)", "luka (kusuka nywele)"],
      ["b na p", "bata (ndege wa majini)", swali ? "?" : "pata (kupokea)"],
      ["b na p", "banda (nyumba ya kuku)", "panda (kupanda mti)"],
    ],
    "Vitate vya Kiswahili",
  );

const vitate = makeConcept({
  slug: "k6-vitate",
  title: "Vitate: r na l, b na p",
  summary:
    "Vitate ni maneno yanayofanana kwa matamshi lakini yana maana tofauti. Jifunze kutofautisha r na l, b na p.",
  lesson: {
    objectives: [
      "Kueleza vitate ni nini",
      "Kutamka na kutofautisha maneno yenye r na l, b na p",
      "Kutumia vitate kwa usahihi katika sentensi",
    ],
    explanation: [
      "Vitate ni maneno mawili au zaidi yanayokaribiana sana kwa sauti, lakini yana maana tofauti. Tofauti huwa katika sauti moja tu. Kwa mfano, kura na kula yanatofautiana kwa r na l.",
      "Tunaposikiliza, tunapaswa kuwa makini na sauti hiyo moja. Kura ni kitendo cha kuchagua kiongozi, lakini kula ni kutia chakula mdomoni. Ruka ni kuruka juu, lakini luka ni kusuka nywele.",
      "Jozi nyingine ni b na p. Bata ni ndege anayeogelea majini, lakini pata ni kupokea kitu. Banda ni nyumba ndogo ya kuku, lakini panda ni kupanda mti au kupanda mbegu.",
      "Ili kutamka vizuri, tamka polepole na sikiliza mwenzako. Kwa r, ulimi hupigapiga kwa haraka kwenye ufizi. Kwa l, ulimi hushikamana na ufizi kwa muda. Kwa b, midomo hufunguka kwa sauti, lakini kwa p midomo hufunguka bila sauti nzito.",
    ],
    keyFacts: [
      {
        title: "Vitate",
        statement: "Maneno yanayofanana kwa sauti lakini yana maana tofauti.",
      },
      { title: "r na l", statement: "kura na kula; ruka na luka." },
      { title: "b na p", statement: "bata na pata; banda na panda." },
      {
        title: "Ushauri",
        statement: "Sikiliza kwa makini na utamke polepole.",
      },
    ],
    workedExample: {
      problem:
        "Chagua neno sahihi: Wazee walikwenda kupiga ___ kumchagua mwenyekiti (kura au kula).",
      diagram: vitateJedwali(false),
      steps: [
        "Kupiga kitu kunahusu kuchagua kiongozi kwa kuweka alama.",
        "Kura inamaanisha uchaguzi, lakini kula inamaanisha kutia chakula mdomoni.",
        "Kwa hiyo neno linalofaa ni kura.",
      ],
      answer: "kura",
    },
    commonMistakes: [
      "Kutamka r na l kama sauti moja, kwa mfano kusema kula badala ya kura",
      "Kuchanganya b na p, kwa mfano kusema bata badala ya pata",
      "Kutosikiliza kwa makini sauti ya kwanza ya neno",
    ],
    realLifeLink:
      "Unapoitikia maagizo ya mwalimu darasani au unapoandika dikteshini, unahitaji kutofautisha maneno yanayofanana.",
    diagrams: [
      vitateJedwali(false),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Soma kwa sauti na usikilize maneno yanayofanana.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Vitate",
      statement:
        "Vitate ni maneno yanayokaribiana kwa sauti lakini yana maana tofauti.",
    },
    {
      kind: "convention",
      title: "Kusikiliza",
      statement: "Sauti moja tu inaweza kubadilisha maana ya neno.",
    },
  ],
  questions: [
    mc(
      "kis6-vitate-1",
      "foundation",
      "Maneno kura na kula yanatofautiana kwa sauti gani?",
      ["b na p", "r na l", "m na n", "k na g"],
      1,
      "Kura ina r na kula ina l.",
    ),
    mc(
      "kis6-vitate-2",
      "foundation",
      "Neno lipi linamaanisha ndege anayeogelea majini?",
      ["pata", "panda", "bata", "banda"],
      2,
      "Bata ni ndege wa majini.",
    ),
    mc(
      "kis6-vitate-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno lipi?",
      ["bata", "pata", "banda", "luka"],
      1,
      "Pata ni kupokea kitu na hutofautiana na bata kwa b na p.",
      vitateJedwali(true),
    ),
    mc(
      "kis6-vitate-4",
      "standard",
      "Ni sentensi ipi ina neno lililotumiwa vibaya?",
      [
        "Kamau alipanda mti.",
        "Bibi aliluka nywele za mjukuu wake.",
        "Tulipiga kula shuleni jana.",
        "Bata huogelea majini.",
      ],
      2,
      "Kupiga kula hakuna maana; tunasema kupiga kura.",
    ),
    mc(
      "kis6-vitate-5",
      "standard",
      "Soma mazungumzo. Wanjiru alibadilisha sauti gani?",
      [
        "Alibadilisha k kuwa r",
        "Alibadilisha u kuwa a",
        "Alibadilisha l kuwa k",
        "Alibadilisha r kuwa l",
      ],
      3,
      "Alisema kula badala ya kura, yaani alibadilisha r kuwa l.",
      passage(
        "dialogue",
        [
          "Mwalimu Otieno: Wanjiru, tamka neno kura.",
          "Wanjiru: Kula.",
          "Mwalimu Otieno: Sikiliza tena, kura.",
          "Wanjiru: Sasa nimesikia. Kura!",
        ],
        { title: "Darasani" },
      ),
    ),
    mc(
      "kis6-vitate-6",
      "advanced",
      "Soma sentensi iliyopangwa. Mtu akisema alibanda miche badala ya alipanda miche, kungekuwa na tatizo gani?",
      [
        "Maana ingebadilika kwa sababu banda ni nyumba ya wanyama, si kitendo cha kupanda",
        "Hakungekuwa na mabadiliko ya maana",
        "Sentensi ingekuwa na maana sawa",
        "Neno miche lingekuwa nomino ya pekee",
      ],
      0,
      "Kubadilisha p kuwa b hubadilisha maana ya neno.",
      sentenceSim(
        ["Mkulima", "alipanda", "miche", "na", "kuku", "walikaa", "bandani."],
        { interactive: false, hideResult: true },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Mjadala darasani                                                */
/* ------------------------------------------------------------------ */

const hatuaZaMjadala = flow(
  "Hatua za kushiriki mjadala",
  [
    ["Sikiliza hoja", "Sikiliza kwa makini mwenzako anaposema.", "ear"],
    [
      "Subiri zamu",
      "Nyoosha mkono na usubiri mwenyekiti akupe nafasi.",
      "timer",
    ],
    ["Toa hoja yako", "Sema wazo lako kwa sauti na ueleze sababu.", "people"],
    [
      "Heshimu maoni ya wengine",
      "Tumia maneno ya adabu hata unapopinga.",
      "heart",
    ],
    ["Hitimisha", "Fupisha hoja kuu na ukubali uamuzi wa darasa.", "check"],
  ],
  { caption: "Hatua tano za kushiriki mjadala." },
);

const mjadalaKifungu = passage(
  "dialogue",
  [
    "Mwalimu Njeri: Mada yetu ni kazi za nyumbani. Baraka, anza.",
    "Baraka: Ninaunga mkono kazi za nyumbani kwa sababu zinatusaidia kukumbuka tulichojifunza.",
    "Zawadi: Ninaheshimu maoni yako, Baraka, lakini ninapinga. Tunahitaji pia muda wa kusaidia wazazi na kupumzika.",
    "Mwalimu Njeri: Asanteni. Kwa hiyo darasa limekubaliana kupewa kazi kidogo kila siku.",
  ],
  { title: "Mjadala wa darasa la sita" },
);

const mjadala = makeConcept({
  slug: "k6-mjadala-darasani",
  title: "Mjadala darasani",
  summary:
    "Mjadala ni mazungumzo ambamo watu hutoa hoja zao kuhusu mada. Jifunze kusikiliza, kutoa hoja na kuheshimu maoni.",
  lesson: {
    objectives: [
      "Kueleza mjadala ni nini",
      "Kutoa hoja na kupinga kwa adabu",
      "Kufuata hatua za kushiriki mjadala darasani",
    ],
    explanation: [
      "Mjadala ni mazungumzo ambamo watu hutoa hoja zao kuhusu mada fulani. Mada inaweza kuwa kazi za nyumbani, usafi wa shule au kutunza mazingira. Kila mshiriki ana haki ya kusema, na wengine wana wajibu wa kusikiliza.",
      "Mjadala una mwenyekiti anayeongoza. Mshiriki hunyoosha mkono na kusubiri zamu yake. Kisha hutoa hoja na kueleza sababu. Kwa mfano: Ninaunga mkono wazo hili kwa sababu linatusaidia kujifunza vizuri.",
      "Unapopinga hoja ya mwenzako, tumia maneno ya adabu. Sema: Ninaheshimu maoni yako, lakini ninaona tofauti. Usitumie maneno ya kumdharau mtu. Lengo la mjadala si kushinda mtu bali kupata ukweli.",
      "Mwishoni, mwenyekiti au mwalimu hufupisha hoja kuu. Washiriki hukubali uamuzi wa wengi hata kama hoja yao haikushinda. Hii ni tabia ya raia mwema.",
    ],
    keyFacts: [
      {
        title: "Mjadala",
        statement: "Mazungumzo ya kutoa hoja kuhusu mada fulani.",
      },
      {
        title: "Zamu",
        statement: "Nyoosha mkono na usubiri mwenyekiti akupe nafasi.",
      },
      {
        title: "Adabu",
        statement: "Pinga hoja, si mtu: Ninaheshimu maoni yako, lakini ...",
      },
    ],
    workedExample: {
      problem:
        "Mwanafunzi anataka kupinga hoja ya mwenzake. Aseme nini kwa adabu?",
      diagram: hatuaZaMjadala,
      steps: [
        "Kwanza anaanza kwa kuonyesha heshima kwa mwenzake.",
        "Kisha anasema anaona tofauti na anatoa sababu yake.",
        "Hasemi maneno ya kumdharau mwenzake.",
      ],
      answer: "Ninaheshimu maoni yako, lakini ninaona tofauti kwa sababu ...",
    },
    commonMistakes: [
      "Kumkatiza mwenzako anaposema",
      "Kutoa maoni bila kueleza sababu",
      "Kutumia maneno ya kudharau badala ya kupinga hoja",
    ],
    realLifeLink:
      "Katika mkutano wa kijiji, kamati ya shule au mazungumzo ya familia, tunatumia ujuzi huu kutoa maoni kwa heshima.",
    diagrams: [
      hatuaZaMjadala,
      img(
        LANG_IMG.debate,
        "Wanafunzi wakijadiliana darasani",
        "Kila mshiriki hupata nafasi ya kuongea.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mjadala",
      statement: "Mjadala ni mazungumzo ya kutoa na kupinga hoja kuhusu mada.",
    },
    {
      kind: "convention",
      title: "Adabu ya mjadala",
      statement: "Subiri zamu yako na upinge hoja kwa heshima.",
    },
  ],
  questions: [
    mc(
      "kis6-mjadala-1",
      "foundation",
      "Mwanafunzi anapotaka kuongea katika mjadala anapaswa kufanya nini kwanza?",
      [
        "Kupiga kelele",
        "Kunyoosha mkono na kusubiri zamu",
        "Kumkatiza mwenzake",
        "Kuondoka darasani",
      ],
      1,
      "Kunyoosha mkono na kusubiri zamu ni adabu ya mjadala.",
    ),
    mc(
      "kis6-mjadala-2",
      "foundation",
      "Ni maneno yapi ya adabu ya kupinga hoja ya mwenzako?",
      [
        "Ninaheshimu maoni yako, lakini ninaona tofauti",
        "Wewe ni mjinga",
        "Nyamaza sasa",
        "Hujui kitu",
      ],
      0,
      "Kupinga hoja kwa heshima hakumdharau mtu.",
    ),
    mc(
      "kis6-mjadala-3",
      "standard",
      "Soma mazungumzo. Baraka anaunga mkono wazo gani?",
      [
        "Kutopewa kazi kabisa",
        "Kupewa kazi nyingi sana",
        "Kupewa kazi za nyumbani",
        "Kuacha masomo",
      ],
      2,
      "Baraka anasema kazi za nyumbani zinasaidia kukumbuka.",
      mjadalaKifungu,
    ),
    mc(
      "kis6-mjadala-4",
      "standard",
      "Zawadi anapinga kwa sababu gani?",
      [
        "Hapendi shule",
        "Hataki kusoma",
        "Mwalimu amekasirika",
        "Wanahitaji muda wa kusaidia wazazi na kupumzika",
      ],
      3,
      "Zawadi anataja kusaidia wazazi na kupumzika.",
      mjadalaKifungu,
    ),
    mc(
      "kis6-mjadala-5",
      "standard",
      "Kulingana na mchoro, hatua ipi inakuja baada ya Toa hoja yako?",
      ["Subiri zamu", "Hitimisha", "Heshimu maoni ya wengine", "Sikiliza hoja"],
      2,
      "Mchoro unaonyesha heshima kwa maoni ya wengine baada ya kutoa hoja.",
      hatuaZaMjadala,
    ),
    mc(
      "kis6-mjadala-6",
      "advanced",
      "Mwalimu Njeri alihitimisha mjadala. Ni muhtasari upi unafaa zaidi?",
      [
        "Baraka ameshinda na Zawadi hana hoja",
        "Darasa limekubaliana kupewa kazi kidogo kila siku baada ya kusikia hoja zote mbili",
        "Hakuna aliyekubaliana na mwenzake",
        "Mjadala umeahirishwa bila uamuzi",
      ],
      1,
      "Muhtasari hutaja hoja zote na uamuzi wa darasa.",
      mjadalaKifungu,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Methali na maana zake                                           */
/* ------------------------------------------------------------------ */

const methaliJedwali = (swali: boolean) =>
  table(
    ["Methali", "Maana"],
    [
      ["Haraka haraka haina baraka", "Kufanya jambo kwa pupa huleta hasara"],
      ["Subira huvuta heri", swali ? "?" : "Kuvumilia huleta mafanikio"],
      ["Umoja ni nguvu", "Watu wakishirikiana huwa na uwezo mkubwa"],
      ["Mtoto umleavyo ndivyo akuavyo", "Malezi mazuri hujenga tabia nzuri"],
    ],
    "Methali na maana zake",
  );

const methali = makeConcept({
  slug: "k6-methali",
  title: "Methali na maana zake",
  summary:
    "Methali ni msemo mfupi wenye hekima unaotumika kufundisha. Jifunze maana za methali za kawaida na jinsi ya kuzitumia.",
  lesson: {
    objectives: [
      "Kueleza methali ni nini",
      "Kutoa maana ya methali za kawaida",
      "Kuchagua methali inayofaa hali fulani",
    ],
    explanation: [
      "Methali ni msemo mfupi wenye hekima unaotumiwa kufundisha au kuonya. Methali ni sehemu ya fasihi simulizi, yaani fasihi inayopitishwa kwa mdomo kutoka kizazi hadi kizazi. Bibi na babu mara nyingi hutumia methali kuwafundisha wajukuu.",
      "Methali ina maana ya wazi na maana ya ndani. Maana ya wazi ni inavyosema moja kwa moja. Maana ya ndani ndiyo funzo. Kwa mfano, Haraka haraka haina baraka inafundisha kwamba kufanya jambo kwa pupa huleta hasara.",
      "Methali nyingine ni Subira huvuta heri, yaani kuvumilia huleta mafanikio. Umoja ni nguvu inafundisha kwamba watu wakishirikiana wanaweza kufanya mambo makubwa. Mtoto umleavyo ndivyo akuavyo inafundisha kwamba malezi huamua tabia.",
      "Ili kuchagua methali inayofaa, soma hali au tukio kisha utafute funzo lake. Kwa mfano, wanafunzi waliposafisha shule pamoja kwa haraka, methali ya Umoja ni nguvu inafaa.",
    ],
    keyFacts: [
      {
        title: "Methali",
        statement: "Msemo mfupi wenye hekima unaofundisha au kuonya.",
      },
      {
        title: "Maana ya ndani",
        statement: "Funzo la methali, si maneno yake ya wazi tu.",
      },
      {
        title: "Matumizi",
        statement: "Chagua methali kwa kutafuta funzo la tukio.",
      },
    ],
    workedExample: {
      problem:
        "Juma alikimbilia kuandika mtihani bila kusoma maswali vizuri akafeli. Ni methali ipi inafaa?",
      diagram: methaliJedwali(false),
      steps: [
        "Juma alifanya kazi kwa pupa bila kufikiri.",
        "Matokeo yake yalikuwa kufeli, yaani hasara.",
        "Methali ya Haraka haraka haina baraka inaeleza hali hiyo.",
      ],
      answer: "Haraka haraka haina baraka",
    },
    commonMistakes: [
      "Kueleza methali kwa maana ya wazi tu bila funzo lake",
      "Kubadilisha maneno ya methali, kwa mfano kusema Haraka haraka haina heri",
      "Kuchagua methali bila kufikiria tukio lenyewe",
    ],
    realLifeLink:
      "Wazee hutumia methali katika sherehe, mikutano na mazungumzo ya nyumbani kutoa ushauri kwa ufupi.",
    diagrams: [
      methaliJedwali(false),
      img(
        LANG_IMG.familyStory,
        "Bibi akisimulia hadithi kwa familia usiku",
        "Methali hupitishwa kwa mdomo nyumbani.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Methali",
      statement: "Methali ni msemo mfupi wenye hekima unaofundisha au kuonya.",
    },
    {
      kind: "convention",
      title: "Maana",
      statement: "Methali hueleweka kwa funzo lake la ndani.",
    },
  ],
  questions: [
    mc(
      "kis6-methali-1",
      "foundation",
      "Methali Umoja ni nguvu inafundisha nini?",
      [
        "Kila mtu afanye kazi peke yake",
        "Watu wakishirikiana wana nguvu",
        "Nguvu ni ya wazee tu",
        "Kazi ni ngumu",
      ],
      1,
      "Umoja unamaanisha kushirikiana.",
    ),
    tx(
      "kis6-methali-2",
      "foundation",
      "Kamilisha methali: Haraka haraka haina ___",
      ["baraka", "Baraka"],
      "baraka",
      "Methali kamili ni Haraka haraka haina baraka.",
    ),
    mc(
      "kis6-methali-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa maana gani?",
      [
        "Kupata haraka",
        "Kuvumilia huleta mafanikio",
        "Kukimbia huleta heri",
        "Kulala huleta heri",
      ],
      1,
      "Subira ni uvumilivu na heri ni mafanikio.",
      methaliJedwali(true),
    ),
    mc(
      "kis6-methali-4",
      "standard",
      "Soma kifungu. Ni methali ipi inafaa zaidi?",
      [
        "Haraka haraka haina baraka",
        "Mtoto umleavyo ndivyo akuavyo",
        "Subira huvuta heri",
        "Umoja ni nguvu",
      ],
      3,
      "Wanafunzi wengi walishirikiana na kusafisha mto kwa haraka.",
      passage(
        "prose",
        [
          "Wanafunzi wa darasa la sita walikusanyika karibu na mto wa kijiji. Kila mmoja alibeba jembe au ndoo. Waliondoa takataka zote kwa saa moja tu. Mzee Kipchumba alisema, Mmefanya kazi kubwa kwa pamoja.",
        ],
        { title: "Usafi wa mto" },
      ),
    ),
    mc(
      "kis6-methali-5",
      "standard",
      "Ni methali ipi inafaa mtu anayeshauriwa kuvumilia hadi mavuno?",
      [
        "Subira huvuta heri",
        "Umoja ni nguvu",
        "Haraka haraka haina baraka",
        "Mtoto umleavyo ndivyo akuavyo",
      ],
      0,
      "Kusubiri mavuno kunahitaji uvumilivu.",
    ),
    mc(
      "kis6-methali-6",
      "advanced",
      "Soma sentensi. Bibi alimfundisha Achieng kusema ukweli tangu akiwa mdogo, na sasa ni mkweli. Methali ipi inaeleza hali hii?",
      [
        "Haraka haraka haina baraka",
        "Subira huvuta heri",
        "Mtoto umleavyo ndivyo akuavyo",
        "Umoja ni nguvu",
      ],
      2,
      "Malezi ya mapema yamejenga tabia nzuri ya Achieng.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Nyimbo na ngonjera                                              */
/* ------------------------------------------------------------------ */

const ngonjeraKifungu = passage(
  "poem",
  [
    "Wa kwanza: Sikia rafiki yangu, miti ipandwe shuleni.",
    "Wa pili: Kwa nini ipandwe, niambie kwa makini?",
    "Wa kwanza: Hutupa kivuli kizuri na hewa safi nyumbani.",
    "Wa pili: Nimekubali kabisa, tupande miti nchini.",
  ],
  { title: "Ngonjera ya miti" },
);

const ainaYaKazi = net(
  "Ni wimbo au ngonjera?",
  [
    ["start", "Sikiliza kazi ya fasihi", 0.5, 0, "ear"],
    [
      "d1",
      "Wasemaji wawili wanajibizana kwa vina?",
      0.5,
      0.35,
      "people",
      "decision",
    ],
    ["ngonjera", "Ngonjera", 0.15, 0.8, "check", "result"],
    ["wimbo", "Wimbo", 0.85, 0.8, "bulb", "result"],
  ],
  [
    ["start", "d1"],
    ["d1", "ngonjera", "Ndiyo"],
    ["d1", "wimbo", "Hapana"],
  ],
  [
    ["Sikiliza", "Tazama jinsi kazi ya fasihi inavyotolewa.", "ear"],
    ["Swali la kuamua", "Je, wasemaji wawili wanajibizana kwa vina?", "search"],
    ["Ngonjera", "Ikiwa ndiyo, ni ngonjera.", "check"],
    ["Wimbo", "Ikiwa hapana na kuna mdundo wa kuimbwa, ni wimbo.", "bulb"],
  ],
);

const nyimboNgonjera = makeConcept({
  slug: "k6-nyimbo-ngonjera",
  title: "Nyimbo na ngonjera",
  summary:
    "Nyimbo huimbwa kwa mdundo na ngonjera ni mashairi ya wasemaji wawili wanaojibizana. Jifunze sifa na matumizi yake.",
  lesson: {
    objectives: [
      "Kueleza wimbo na ngonjera ni nini",
      "Kutambua vina vya mwisho katika ngonjera",
      "Kutofautisha wimbo na ngonjera",
    ],
    explanation: [
      "Wimbo ni kazi ya fasihi inayoimbwa kwa mdundo. Nyimbo zipo za aina nyingi: nyimbo za kuwaliwaza watoto, nyimbo za kazi shambani, nyimbo za harusi na nyimbo za shule. Wimbo mara nyingi huwa na kiitikio ambacho watu wote huimba pamoja.",
      "Ngonjera ni shairi ambalo wasemaji wawili au zaidi hujibizana. Mmoja huuliza na mwingine hujibu, au mmoja hutoa hoja na mwingine hupinga au kukubali. Ngonjera hutumika kujadili mada kama usafi, elimu au kutunza mazingira.",
      "Ngonjera ina vina, yaani sauti zinazorudiwa mwishoni mwa mistari. Katika ngonjera ya miti hapa chini, mistari yote inaisha kwa sauti -ni: shuleni, makini, nyumbani na nchini. Vina huifanya ngonjera iwe nzuri kusikiliza.",
      "Tunapowasilisha ngonjera darasani, tunatumia sauti iliyo wazi, tunasubiri zamu yetu na tunaonyesha hisia kwa uso na mikono. Hii huifanya hadhira ielewe ujumbe.",
    ],
    keyFacts: [
      {
        title: "Wimbo",
        statement:
          "Kazi ya fasihi inayoimbwa kwa mdundo, mara nyingi ikiwa na kiitikio.",
      },
      {
        title: "Ngonjera",
        statement: "Shairi la wasemaji wawili au zaidi wanaojibizana.",
      },
      { title: "Vina", statement: "Sauti zinazorudiwa mwishoni mwa mistari." },
    ],
    workedExample: {
      problem: "Tafuta vina vya mwisho katika ngonjera ya miti.",
      diagram: ngonjeraKifungu,
      steps: [
        "Soma neno la mwisho la kila mstari: shuleni, makini, nyumbani, nchini.",
        "Sauti ya mwisho katika kila neno ni -ni.",
      ],
      answer: "-ni",
    },
    commonMistakes: [
      "Kudhani ngonjera inaimbwa na mtu mmoja tu",
      "Kuchanganya vina na mwanzo wa mstari",
      "Kuimba ngonjera bila kusikiliza wasemaji wengine",
    ],
    realLifeLink:
      "Shuleni, ngonjera hutumika katika tamasha za muziki kutoa ujumbe kuhusu usafi, afya na mazingira.",
    diagrams: [ngonjeraKifungu, ainaYaKazi],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngonjera",
      statement:
        "Ngonjera ni shairi la wasemaji wawili au zaidi wanaojibizana.",
    },
    {
      kind: "convention",
      title: "Vina",
      statement: "Vina ni sauti zinazorudiwa mwishoni mwa mistari ya shairi.",
    },
  ],
  questions: [
    mc(
      "kis6-ngonjera-1",
      "foundation",
      "Ngonjera huwasilishwa na watu wangapi angalau?",
      ["Mmoja", "Wawili wanaojibizana", "Mia moja", "Hakuna"],
      1,
      "Ngonjera ina wasemaji wanaojibizana.",
    ),
    mc(
      "kis6-ngonjera-2",
      "foundation",
      "Wimbo ni nini?",
      [
        "Kazi ya fasihi inayoimbwa kwa mdundo",
        "Msemo mfupi wa hekima",
        "Kitendawili",
        "Sentensi ndefu",
      ],
      0,
      "Wimbo huimbwa kwa mdundo.",
    ),
    mc(
      "kis6-ngonjera-3",
      "standard",
      "Soma ngonjera. Vina vya mwisho ni vipi?",
      ["-a", "-ka", "-ni", "-mba"],
      2,
      "Mistari inaisha kwa shuleni, makini, nyumbani, nchini.",
      ngonjeraKifungu,
    ),
    mc(
      "kis6-ngonjera-4",
      "standard",
      "Wasemaji wawili wanajibizana kuhusu nini?",
      ["Kupika chakula", "Kupanda miti", "Kucheza mpira", "Kuvua samaki"],
      1,
      "Ngonjera inahusu miti ipandwe shuleni.",
      ngonjeraKifungu,
    ),
    mc(
      "kis6-ngonjera-5",
      "standard",
      "Kulingana na mchoro, kazi ya fasihi ambapo wawili hujibizana kwa vina ni ipi?",
      ["Kitendawili", "Methali", "Wimbo wa kuimba peke yake", "Ngonjera"],
      3,
      "Mchoro unaonyesha ndiyo inaongoza kwa ngonjera.",
      ainaYaKazi,
    ),
    mc(
      "kis6-ngonjera-6",
      "advanced",
      "Mwalimu anataka wanafunzi wawili wajadili kutunza maji kwa kujibizana kwa vina. Wanafaa kuandaa nini?",
      [
        "Methali",
        "Ngonjera, kwa sababu wawili hujibizana kuhusu hoja",
        "Kitendawili",
        "Wimbo wa kuimba peke yake",
      ],
      1,
      "Kujibizana kwa vina ni sifa ya ngonjera.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusikiliza6: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "matamshi-na-mazungumzo",
      title: "Matamshi na mazungumzo",
      description:
        "Vitate vya r na l, b na p; kushiriki mjadala darasani kwa adabu.",
      concepts: [vitate, mjadala],
    },
    {
      slug: "fasihi-simulizi",
      title: "Fasihi simulizi",
      description: "Methali na maana zake; nyimbo na ngonjera.",
      concepts: [methali, nyimboNgonjera],
    },
  ],
};
