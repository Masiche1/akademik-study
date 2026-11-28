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
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 4, kipengele: Kusikiliza na Kuzungumza.
 * Vipengele vidogo: matamshi na kusikiliza; mazungumzo. */

type Difficulty = QuestionSeed["difficulty"];

/** Swali la kuchagua jibu: alama 1, au alama 2 (njia na jibu) likiwa la juu. */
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
            s("Tumia kanuni kwa kila sehemu", reason, "M1"),
            s(options[correct], "Hili ndilo jibu pekee linalofaa.", "A1"),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Swali la jibu fupi: orodhesha tahajia na njia zote zinazokubalika. */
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
/* 1. Sauti na silabi za Kiswahili                                    */
/* ------------------------------------------------------------------ */

const silabiJedwali = (swali: boolean) =>
  table(
    ["Neno", "Silabi", "Idadi ya silabi"],
    [
      ["mama", "ma-ma", "2"],
      ["kitabu", "ki-ta-bu", "3"],
      ["shule", "shu-le", "2"],
      ["chakula", swali ? "?" : "cha-ku-la", "3"],
      ["mwalimu", "mwa-li-mu", "3"],
    ],
    "Maneno na silabi zake",
  );

const irabuJedwali = table(
  ["Irabu", "Neno lenye irabu hiyo"],
  [
    ["a", "mama, baba, maji"],
    ["e", "embe, shule, mbegu"],
    ["i", "kiti, mji, sisi"],
    ["o", "Kisumu, mkono, kuku"],
    ["u", "ugali, kiatu, mtu"],
  ],
  "Irabu tano za Kiswahili",
);

const saut = makeConcept({
  slug: "k4-sauti-silabi",
  title: "Sauti na silabi za Kiswahili",
  summary:
    "Kiswahili kina irabu tano na silabi zinazoishia kwa irabu. Jifunze kusikiliza, kutamka na kutenganisha maneno kwa silabi.",
  lesson: {
    objectives: [
      "Kutaja irabu tano za Kiswahili",
      "Kutenganisha maneno rahisi kuwa silabi",
      "Kutamka maneno kwa uwazi na kwa sauti sahihi",
    ],
    explanation: [
      "Kiswahili kina irabu tano: a, e, i, o na u. Kila irabu hutamkwa kwa sauti ileile kila mara. Kwa mfano, a katika mama na a katika maji ina sauti moja. Hilo hurahisisha kusoma na kutamka maneno ya Kiswahili.",
      "Silabi ni sehemu ya neno inayotamkwa kwa pumzi moja. Katika Kiswahili, silabi nyingi huishia kwa irabu. Neno mama lina silabi mbili: ma-ma. Neno kitabu lina silabi tatu: ki-ta-bu. Ukipiga makofi kila unapotamka sehemu ya neno, unahesabu silabi.",
      "Silabi inaweza kuwa irabu peke yake, kama a katika a-sa-nte. Inaweza kuwa konsonanti moja na irabu, kama ba, ke na ku. Pia inaweza kuwa konsonanti mbili na irabu, kama shu katika shu-le na mwa katika mwa-li-mu.",
      "Ukisikiliza kwa makini na kutamka kila silabi vizuri, utasoma na kuandika kwa usahihi. Mwalimu atakapotamka neno, sikiliza, kisha kurudia polepole silabi kwa silabi.",
    ],
    keyFacts: [
      {
        title: "Irabu",
        statement: "Irabu za Kiswahili ni tano: a, e, i, o, u.",
      },
      {
        title: "Silabi",
        statement:
          "Sehemu ya neno inayotamkwa kwa pumzi moja, kwa mfano ki-ta-bu.",
      },
      {
        title: "Kuhesabu silabi",
        statement: "Piga makofi kila unapotamka sehemu moja ya neno.",
      },
      {
        title: "Silabi nyingi",
        statement: "Silabi nyingi za Kiswahili huishia kwa irabu.",
      },
    ],
    workedExample: {
      problem: "Tenganisha neno “mwalimu” kuwa silabi na uhesabu silabi zake.",
      diagram: silabiJedwali(false),
      steps: [
        "Tamka neno polepole huku ukipiga makofi: mwa-li-mu.",
        "Makofi ni matatu, kwa hiyo silabi ni tatu.",
        "Kila silabi huishia kwa irabu: a, i na u.",
      ],
      answer: "mwa-li-mu: silabi tatu.",
    },
    commonMistakes: [
      "Kutamka irabu kwa sauti tofauti kila mara, kwa mfano kutamka e kama i",
      "Kuacha silabi moja unapotamka neno refu, kwa mfano kusema “kitbu” badala ya “kitabu”",
      "Kutenganisha silabi kwa herufi moja moja, kwa mfano “m-a-m-a” badala ya “ma-ma”",
    ],
    realLifeLink:
      "Unapoimba wimbo darasani au kusoma kwa sauti, kujua silabi hukusaidia kutamka maneno vizuri na kuyaandika bila makosa.",
    diagrams: [
      irabuJedwali,
      silabiJedwali(false),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Kusoma kwa sauti pamoja hukusaidia kutamka silabi vizuri.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Silabi",
      statement: "Silabi ni sehemu ya neno inayotamkwa kwa pumzi moja.",
    },
    {
      kind: "property",
      title: "Irabu",
      statement: "Kiswahili kina irabu tano: a, e, i, o na u.",
    },
  ],
  questions: [
    mc(
      "kis4-sauti-1",
      "foundation",
      "Kiswahili kina irabu ngapi?",
      ["Nne", "Sita", "Tano", "Saba"],
      2,
      "Irabu ni a, e, i, o na u.",
    ),
    mc(
      "kis4-sauti-2",
      "foundation",
      "Neno “kitabu” lina silabi ngapi?",
      ["Mbili", "Tatu", "Nne", "Moja"],
      1,
      "Ki-ta-bu ni silabi tatu.",
    ),
    mc(
      "kis4-sauti-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa silabi za neno “chakula”. Ni zipi?",
      ["cha-kul-a", "chak-u-la", "cha-ku-la", "ch-a-ku-la"],
      2,
      "Chakula hutenganishwa kuwa cha-ku-la.",
      silabiJedwali(true),
    ),
    mc(
      "kis4-sauti-4",
      "standard",
      "Ni neno lipi limetenganishwa kuwa silabi kwa usahihi?",
      ["shu-le", "sh-ule", "shul-e", "s-hu-le"],
      0,
      "Shule hutenganishwa shu-le, silabi mbili.",
    ),
    tx(
      "kis4-sauti-5",
      "standard",
      "Unganisha silabi hizi kuunda neno: ki + ti",
      ["kiti"],
      "kiti",
      "Ki na ti zikiunganishwa hutoa neno kiti.",
      table(
        ["Silabi ya kwanza", "Silabi ya pili", "Neno"],
        [["ki", "ti", "?"]],
        "Unganisha silabi",
      ),
    ),
    mc(
      "kis4-sauti-6",
      "advanced",
      "Ni neno lipi lina silabi nne?",
      ["mama", "kitabu", "mwalimu", "mwanafunzi"],
      3,
      "Mwa-na-fu-nzi ni silabi nne; maneno mengine yana silabi mbili au tatu.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Kusikiliza na kufuata maagizo                                   */
/* ------------------------------------------------------------------ */

const kunawaMikono = (swali: boolean) =>
  flow(
    "Kunawa mikono",
    [
      ["Fungua maji", "Fungua bomba au mimina maji kwenye chombo.", "droplet"],
      ["Lowesha mikono", "Lowesha mikono yote miwili.", "hand"],
      [
        swali ? "?" : "Paka sabuni na usugue",
        swali
          ? undefined
          : "Sugua viganja, mgongo wa mikono na kati ya vidole.",
        "bubbles",
      ],
      ["Osha kwa maji safi", "Ondoa sabuni yote kwa maji safi.", "droplets"],
      ["Kausha", "Futa mikono kwa kitambaa safi.", "check"],
    ],
    { caption: "Maagizo ya kunawa mikono, hatua kwa hatua." },
  );

const maagizoDarasani = passage(
  "notice",
  [
    "Maagizo ya mwalimu:",
    "Kwanza, fungua daftari lako.",
    "Pili, andika tarehe ya leo.",
    "Tatu, chora mti mkubwa.",
    "Mwisho, mpe jirani yako daftari lako.",
  ],
  { title: "Kazi ya darasani" },
);

const maagizo = makeConcept({
  slug: "k4-maagizo",
  title: "Kusikiliza na kufuata maagizo",
  summary:
    "Maagizo ni maneno yanayokuambia ufanye nini. Jifunze kusikiliza kwa makini na kufuata hatua kwa mpangilio.",
  lesson: {
    objectives: [
      "Kueleza maana ya kusikiliza kwa makini",
      "Kufuata maagizo yenye hatua kadhaa kwa mpangilio",
      "Kutoa maagizo mafupi na wazi kwa wenzako",
    ],
    explanation: [
      "Maagizo ni maneno yanayokuambia ufanye nini na kwa mpangilio gani. Mwalimu anaweza kusema: “Funga mlango.” Mama anaweza kusema: “Osha vyombo.” Unapofuata maagizo vizuri, kazi hufanyika kwa usalama na kwa haraka.",
      "Kusikiliza kwa makini kunamaanisha kunyamaza, kumtazama anayeongea na kutafakari maneno yake. Usimkatize mzungumzaji. Kama hukuelewa, subiri aishe, kisha uulize kwa heshima: “Tafadhali, unaweza kurudia?”",
      "Maagizo yenye hatua nyingi hutumia maneno ya mpangilio: kwanza, pili, tatu, kisha, baadaye na mwisho. Maneno haya hukuonyesha hatua ipi ifanywe kwanza. Ukiyasikia, jikumbushe mpangilio wake akilini.",
      "Unapotoa maagizo kwa wengine, tumia sentensi fupi na wazi. Anza na kitenzi cha amri, kama fungua, andika au chora. Ongeza maneno ya mpangilio ili msikilizaji asichanganyikiwe.",
    ],
    keyFacts: [
      {
        title: "Maagizo",
        statement: "Maneno yanayokuambia ufanye nini na kwa mpangilio gani.",
      },
      {
        title: "Kusikiliza kwa makini",
        statement: "Kunyamaza, kutazama mzungumzaji na kutafakari anachosema.",
      },
      {
        title: "Maneno ya mpangilio",
        statement: "Kwanza, pili, tatu, kisha, baadaye, mwisho.",
      },
      {
        title: "Kuuliza kwa adabu",
        statement: "Sema: “Tafadhali, unaweza kurudia?”",
      },
    ],
    workedExample: {
      problem:
        "Mwalimu amesema: “Kwanza, fungua daftari. Pili, andika tarehe. Tatu, chora mti.” Unafanya nini baada ya kuandika tarehe?",
      diagram: maagizoDarasani,
      steps: [
        "Sikiliza maneno ya mpangilio: kwanza, pili, tatu.",
        "Andika tarehe ni hatua ya pili.",
        "Hatua inayofuata, ya tatu, ni kuchora mti mkubwa.",
      ],
      answer: "Baada ya kuandika tarehe, unachora mti mkubwa.",
    },
    commonMistakes: [
      "Kuanza kazi kabla mwalimu hajamaliza kutoa maagizo",
      "Kuruka hatua au kubadilisha mpangilio wa hatua",
      "Kuogopa kuuliza swali wakati hukuelewa agizo",
    ],
    realLifeLink:
      "Nyumbani na shuleni unafuata maagizo kila siku, kama kunawa mikono kabla ya kula au kupika chai kwa hatua sahihi.",
    diagrams: [maagizoDarasani, kunawaMikono(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Maagizo",
      statement:
        "Maagizo ni maneno yanayoeleza kitu cha kufanya na kwa mpangilio upi.",
    },
    {
      kind: "convention",
      title: "Kusikiliza",
      statement:
        "Msikilizaji mzuri hunyamaza, hutazama mzungumzaji na huuliza kwa adabu.",
    },
  ],
  questions: [
    mc(
      "kis4-maagizo-1",
      "foundation",
      "Kusikiliza kwa makini kunamaanisha nini?",
      [
        "Kuongea na jirani wakati mwalimu anaongea",
        "Kunyamaza na kumtazama anayeongea",
        "Kuchora kitabuni",
        "Kutoka nje ya darasa",
      ],
      1,
      "Msikilizaji makini hunyamaza na hutazama mzungumzaji.",
    ),
    mc(
      "kis4-maagizo-2",
      "foundation",
      "Mwalimu amesema: “Simama wima.” Unafanya nini?",
      ["Unakaa chini", "Unalala", "Unaimba", "Unasimama wima"],
      3,
      "Agizo ni kusimama wima.",
    ),
    mc(
      "kis4-maagizo-3",
      "standard",
      "Soma maagizo ya mwalimu. Baada ya kuandika tarehe, unafanya nini?",
      [
        "Unampa jirani daftari",
        "Unafungua daftari",
        "Unachora mti mkubwa",
        "Unaenda nyumbani",
      ],
      2,
      "Hatua ya tatu ni kuchora mti mkubwa.",
      maagizoDarasani,
    ),
    mc(
      "kis4-maagizo-4",
      "standard",
      "Tazama hatua za kunawa mikono. Hatua ya tatu iliyoandikwa ? ni ipi?",
      [
        "Kukausha mikono",
        "Kupaka sabuni na kusugua",
        "Kufungua maji",
        "Kula chakula",
      ],
      1,
      "Baada ya kulowesha mikono, tunapaka sabuni na kusugua.",
      kunawaMikono(true),
    ),
    tx(
      "kis4-maagizo-5",
      "standard",
      "Katika maagizo ya mwalimu, unampa nani daftari lako mwishoni?",
      [
        "jirani yako",
        "jirani",
        "kumpa jirani",
        "kumpa jirani yako",
        "jirani yako daftari",
      ],
      "jirani yako",
      "Hatua ya mwisho ni kumpa jirani daftari.",
      maagizoDarasani,
    ),
    mc(
      "kis4-maagizo-6",
      "advanced",
      "Soma maagizo. Wanafunzi wanafanya nini baada ya kufungua ukurasa wa saba?",
      [
        "Wanaandika aya ya pili",
        "Wanasoma aya ya pili kimya",
        "Wanasoma kwa sauti kubwa",
        "Wanafunga vitabu",
      ],
      1,
      "Agizo la tatu ni kusoma aya ya pili kimya; hawaruhusiwi kuandika.",
      passage(
        "prose",
        [
          "Mwalimu alisema: “Chukueni vitabu vyenu. Fungueni ukurasa wa saba. Someni aya ya pili kimya. Msiandike chochote hadi nitakaposema.”",
        ],
        { title: "Darasa la Gredi 4" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Salamu na maneno ya adabu                                       */
/* ------------------------------------------------------------------ */

const salamuJedwali = (swali: boolean) =>
  table(
    ["Hali", "Salamu", "Jibu"],
    [
      ["Kumsalimu mzee au mtu mzima", "Shikamoo", "Marahaba"],
      ["Kumsalimu mtu mmoja", "Hujambo?", swali ? "?" : "Sijambo"],
      ["Kuwasalimu watu wengi", "Hamjambo?", "Hatujambo"],
      ["Kushukuru", "Asante", "Karibu"],
      ["Kuomba msamaha", "Samahani", "Usijali"],
    ],
    "Salamu na majibu yake",
  );

const mtiWaSalamu = net(
  "Kuchagua salamu sahihi",
  [
    ["start", "Unamsalimu nani?", 0.5, 0, "search"],
    ["d1", "Ni mzee au mtu mzima?", 0.5, 0.25, "human", "decision"],
    ["r1", "Shikamoo", 0.12, 0.6, "heart", "result"],
    ["d2", "Ni mtu mmoja?", 0.72, 0.55, "people", "decision"],
    ["r2", "Hujambo?", 0.55, 1, "hand", "result"],
    ["r3", "Hamjambo?", 0.92, 1, "people", "result"],
  ],
  [
    ["start", "d1"],
    ["d1", "r1", "Ndiyo"],
    ["d1", "d2", "Hapana"],
    ["d2", "r2", "Ndiyo"],
    ["d2", "r3", "Hapana"],
  ],
  [
    [
      "Mzee au mtu mzima",
      "Mheshimu mtu mzima kwa kusema Shikamoo. Atakujibu Marahaba.",
      "human",
    ],
    ["Mtu mmoja wa rika lako", "Sema Hujambo? Atakujibu Sijambo.", "hand"],
    ["Watu wengi", "Sema Hamjambo? Watakujibu Hatujambo.", "people"],
  ],
  { aspect: 0.85, caption: "Anza juu na ufuate majibu ya ndiyo au hapana." },
);

const salamu = makeConcept({
  slug: "k4-salamu",
  title: "Salamu na maneno ya adabu",
  summary:
    "Salamu na maneno ya adabu hudhihirisha heshima. Jifunze kusalimu watu mbalimbali na kutumia maneno kama tafadhali, asante na samahani.",
  lesson: {
    objectives: [
      "Kutoa salamu zinazofaa kwa watu mbalimbali",
      "Kujibu salamu kwa usahihi",
      "Kutumia maneno ya adabu: tafadhali, asante, samahani na pole",
    ],
    explanation: [
      "Salamu ni maneno tunayosema tunapokutana au kuagana. Katika jamii za Kenya, salamu ni ishara ya heshima. Tunamsalimu mzee kwa kusema “Shikamoo”, naye hujibu “Marahaba”. Tunamsalimu rafiki kwa kusema “Hujambo?”, naye hujibu “Sijambo”.",
      "Tunapowasalimu watu wengi tunasema “Hamjambo?”, nao hujibu “Hatujambo”. Pia tunaweza kusalimu kulingana na wakati: “Habari za asubuhi?” na “Habari za mchana?”. Jibu la kawaida ni “Nzuri” au “Salama”.",
      "Maneno ya adabu hufanya mazungumzo yawe ya heshima. Tunasema “Tafadhali” tunapoomba kitu, “Asante” tunaposaidiwa na “Samahani” tunapokosea. Tunasema “Pole” mtu anapopata shida au anapougua. Mtu anayeshukuru hujibiwa “Karibu”.",
      "Mgeni anapofika nyumbani, hubisha hodi. Mwenyeji hujibu “Karibu”. Wakati wa kuondoka tunasema “Kwa heri”. Tukitumia maneno haya kila siku, tunapendwa na kuheshimiwa na watu wote.",
    ],
    keyFacts: [
      {
        title: "Shikamoo",
        statement: "Salamu kwa mzee au mtu mzima. Jibu lake ni Marahaba.",
      },
      {
        title: "Hujambo na Hamjambo",
        statement: "Hujambo kwa mtu mmoja, hamjambo kwa watu wengi.",
      },
      {
        title: "Maneno ya adabu",
        statement: "Tafadhali, asante, samahani, pole, karibu.",
      },
      { title: "Kuagana", statement: "Kwa heri ni salamu ya kuagana." },
    ],
    workedExample: {
      problem:
        "Unamsalimu Mzee Kamau ambaye ni babu wa rafiki yako. Utasema nini na atajibu nini?",
      diagram: mtiWaSalamu,
      steps: [
        "Mzee Kamau ni mtu mzima, kwa hiyo unatumia salamu ya heshima.",
        "Unasema: Shikamoo.",
        "Atakujibu: Marahaba.",
      ],
      answer: "Utasema Shikamoo, naye atajibu Marahaba.",
    },
    commonMistakes: [
      "Kumsalimu mzee kwa “Mambo!” badala ya “Shikamoo”",
      "Kutumia “Hujambo?” kwa watu wengi badala ya “Hamjambo?”",
      "Kusahau kusema “asante” au “tafadhali” unapoomba msaada",
    ],
    realLifeLink:
      "Unapoamkia wazazi, walimu na majirani kila asubuhi, na unapotumia maneno ya adabu sokoni au dukani, unaonyesha malezi mema.",
    diagrams: [salamuJedwali(false), mtiWaSalamu],
  },
  principles: [
    {
      kind: "convention",
      title: "Heshima",
      statement: "Mtu mzima husalimiwa kwa Shikamoo, na jibu lake ni Marahaba.",
    },
    {
      kind: "convention",
      title: "Idadi",
      statement: "Hujambo hutumika kwa mtu mmoja na hamjambo kwa watu wengi.",
    },
  ],
  questions: [
    mc(
      "kis4-salamu-1",
      "foundation",
      "Unamsalimuje babu yako?",
      ["Mambo!", "Shikamoo", "Hamjambo", "Kwa heri"],
      1,
      "Mtu mzima husalimiwa kwa Shikamoo.",
    ),
    mc(
      "kis4-salamu-2",
      "foundation",
      "Babu amekusalimu “Shikamoo” na wewe ni mtoto. Jibu lake ni lipi?",
      ["Sijambo", "Hatujambo", "Marahaba", "Karibu"],
      2,
      "Mzee hujibu Shikamoo kwa Marahaba.",
    ),
    mc(
      "kis4-salamu-3",
      "standard",
      "Tazama jedwali. Jibu la “Hujambo?” lililoandikwa ? ni lipi?",
      ["Sijambo", "Marahaba", "Hatujambo", "Usijali"],
      0,
      "Hujambo? hujibiwa Sijambo.",
      salamuJedwali(true),
    ),
    mc(
      "kis4-salamu-4",
      "standard",
      "Unawasalimu wanafunzi wenzako wengi darasani. Utasema nini?",
      ["Hujambo?", "Shikamoo", "Pole", "Hamjambo?"],
      3,
      "Watu wengi husalimiwa kwa Hamjambo?",
      mtiWaSalamu,
    ),
    tx(
      "kis4-salamu-5",
      "standard",
      "Soma mazungumzo. Otieno alitumia neno gani kuomba msamaha?",
      ["samahani", "Samahani"],
      "samahani",
      "Otieno alisema Samahani baada ya kumgonga Atieno.",
      passage(
        "dialogue",
        [
          "Otieno: Samahani, Atieno. Sikukuona.",
          "Atieno: Usijali, Otieno.",
          "Otieno: Asante.",
        ],
        { title: "Mlangoni" },
      ),
    ),
    mc(
      "kis4-salamu-6",
      "advanced",
      "Unataka kuazima kalamu ya rafiki yako. Ni sentensi ipi ina adabu zaidi?",
      [
        "Nipe kalamu yako!",
        "Mimi nataka kalamu.",
        "Tafadhali, naomba kalamu yako.",
        "Kalamu iko wapi, nipe.",
      ],
      2,
      "Neno tafadhali na kuomba kwa upole huonyesha adabu.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Vitendawili na hadithi fupi                                     */
/* ------------------------------------------------------------------ */

const kitendawili = (swali: string) =>
  passage(
    "dialogue",
    ["Mtegaji: Kitendawili!", "Wasikilizaji: Tega!", `Mtegaji: ${swali}`],
    { title: "Kitendawili" },
  );

const hadithiYaMbuzi = passage(
  "prose",
  [
    "Wanjiku alikuwa na mbuzi mmoja mweupe aitwaye [Mweupe]. Kila asubuhi alimpeleka malishoni karibu na mto.",
    "Siku moja, Mweupe alipotea. Wanjiku alilia sana. Alimtafuta kwa saa nyingi.",
    "Mwishowe, alimsikia akilia kichakani. Wanjiku alifurahi. Tangu siku hiyo, alimfunga kwa kamba alipokuwa akimlisha.",
  ],
  { title: "Mbuzi wa Wanjiku" },
);

const sehemuZaHadithi = table(
  ["Sehemu", "Inaeleza nini", "Katika hadithi ya Wanjiku"],
  [
    ["Mwanzo", "Wahusika na mahali", "Wanjiku na mbuzi wake Mweupe"],
    ["Kati", "Tatizo au tukio kuu", "Mweupe alipotea"],
    [
      "Mwisho",
      "Jinsi tatizo lilivyoisha",
      "Wanjiku alimpata na kumfunga kwa kamba",
    ],
  ],
  "Sehemu tatu za hadithi",
);

const vitendawili = makeConcept({
  slug: "k4-vitendawili",
  title: "Vitendawili na hadithi fupi",
  summary:
    "Vitendawili ni maneno ya fumbo yanayohitaji jibu. Hadithi fupi zina mwanzo, kati na mwisho. Jifunze kuvitega, kuvitegua na kusimulia hadithi.",
  lesson: {
    objectives: [
      "Kutega na kutegua vitendawili",
      "Kusimulia hadithi fupi yenye mwanzo, kati na mwisho",
      "Kueleza funzo la hadithi",
    ],
    explanation: [
      "Kitendawili ni maneno ya fumbo yanayoelezea kitu bila kukitaja. Msikilizaji hufikiri na kutafuta jibu. Mtegaji huanza kwa kusema “Kitendawili!”, na wasikilizaji hujibu “Tega!”. Kisha mtegaji hutoa fumbo lake.",
      "Mfano wa kitendawili: “Nina meno mengi lakini siumi. Nywele za Amina hupendeza nikizipitia. Mimi ni nini?” Jibu ni kitana. Ili kutegua kitendawili, sikiliza vidokezo vyote, kisha fikiria kitu chenye sifa hizo.",
      "Hadithi fupi husimulia matukio ya wahusika. Ina sehemu tatu: mwanzo unaowatambulisha wahusika na mahali, kati unaoeleza tatizo, na mwisho unaoeleza tatizo lilivyoisha. Hadithi nyingi hutufundisha funzo.",
      "Unaposimulia hadithi, tumia sauti inayoeleweka, sema kwa mpangilio na tumia maneno kama kisha, baadaye na mwishowe. Tazama wasikilizaji wako na usiongee haraka sana.",
    ],
    keyFacts: [
      { title: "Kitendawili", statement: "Maneno ya fumbo yanayohitaji jibu." },
      {
        title: "Kutega",
        statement: "Mtegaji husema Kitendawili! na wasikilizaji hujibu Tega!",
      },
      { title: "Hadithi", statement: "Ina mwanzo, kati na mwisho." },
      { title: "Funzo", statement: "Ujumbe tunaojifunza kutokana na hadithi." },
    ],
    workedExample: {
      problem:
        "Tegua kitendawili: “Nina meno mengi lakini siumi. Nywele za Amina hupendeza nikizipitia. Mimi ni nini?”",
      diagram: kitendawili(
        "Nina meno mengi lakini siumi. Nywele za Amina hupendeza nikizipitia. Mimi ni nini?",
      ),
      steps: [
        "Kidokezo cha kwanza: nina meno mengi lakini siumi.",
        "Kidokezo cha pili: hupitishwa kwenye nywele.",
        "Kitu chenye meno na kinachopitishwa kwenye nywele ni kitana.",
      ],
      answer: "Kitana.",
    },
    commonMistakes: [
      "Kujibu kabla ya mtegaji kumaliza kitendawili",
      "Kusimulia mwisho wa hadithi kabla ya mwanzo na kati",
      "Kusahau kutaja funzo la hadithi",
    ],
    realLifeLink:
      "Jioni nyumbani au kijijini, watoto na wazee hutegeana vitendawili na kusimuliana hadithi kwa furaha.",
    diagrams: [
      img(
        LANG_IMG.familyStory,
        "Bibi akisimulia hadithi kwa familia usiku",
        "Hadithi na vitendawili husimuliwa jioni nyumbani.",
      ),
      sehemuZaHadithi,
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Kutega",
      statement: "Mtegaji husema Kitendawili! na wasikilizaji hujibu Tega!",
    },
    {
      kind: "property",
      title: "Hadithi",
      statement: "Hadithi ina mwanzo, kati na mwisho na hutoa funzo.",
    },
  ],
  questions: [
    mc(
      "kis4-vitendawili-1",
      "foundation",
      "Mtu akisema “Kitendawili!” unajibu nini?",
      ["Asante", "Tega!", "Kwa heri", "Pole"],
      1,
      "Wasikilizaji hujibu Tega!",
    ),
    mc(
      "kis4-vitendawili-2",
      "foundation",
      "Kitendawili ni nini?",
      [
        "Wimbo mrefu",
        "Barua ya rafiki",
        "Orodha ya vitu",
        "Maneno ya fumbo yanayohitaji jibu",
      ],
      3,
      "Kitendawili ni fumbo linalotegwa na kutegulewa.",
    ),
    tx(
      "kis4-vitendawili-3",
      "standard",
      "Tegua kitendawili hiki.",
      ["jua", "Jua", "ni jua"],
      "jua",
      "Kitu kinachoamka asubuhi, kinaleta mwanga na joto na kutua jioni ni jua.",
      kitendawili(
        "Naamka kila asubuhi, ninaleta mwanga na joto, na jioni ninatua. Mimi ni nini?",
      ),
    ),
    mc(
      "kis4-vitendawili-4",
      "standard",
      "Tegua kitendawili hiki.",
      ["kisu", "kikapu", "kitana", "kiatu"],
      2,
      "Kitu chenye meno mengi kinachopitishwa kwenye nywele ni kitana.",
      kitendawili(
        "Nina meno mengi lakini siumi. Nywele za Amina hupendeza nikizipitia. Mimi ni nini?",
      ),
    ),
    tx(
      "kis4-vitendawili-5",
      "standard",
      "Soma hadithi. Mbuzi wa Wanjiku aliitwaje?",
      ["Mweupe", "mweupe"],
      "Mweupe",
      "Hadithi inasema mbuzi aliitwa Mweupe.",
      hadithiYaMbuzi,
    ),
    mc(
      "kis4-vitendawili-6",
      "advanced",
      "Soma hadithi. Ni funzo lipi linalofaa zaidi?",
      [
        "Tuwatunze wanyama wetu kwa uangalifu",
        "Mbuzi hawapendi mto",
        "Usiende malishoni",
        "Kulia hakusaidii kamwe",
      ],
      0,
      "Wanjiku alimfunga mbuzi baada ya kumpoteza; funzo ni kutunza wanyama kwa uangalifu.",
      hadithiYaMbuzi,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusikiliza4: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "matamshi-na-kusikiliza",
      title: "Matamshi na kusikiliza",
      description:
        "Sauti na silabi za Kiswahili; kusikiliza na kufuata maagizo.",
      concepts: [saut, maagizo],
    },
    {
      slug: "mazungumzo",
      title: "Mazungumzo",
      description: "Salamu na maneno ya adabu; vitendawili na hadithi fupi.",
      concepts: [salamu, vitendawili],
    },
  ],
};
