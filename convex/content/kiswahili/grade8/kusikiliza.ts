import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 8, mkondo: Kusikiliza na Kuzungumza.
 * Vijalizo: matamshi na mazungumzo; fasihi simulizi. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const vitateTable = (missing: boolean) =>
  table(
    ["Neno", "Maana yake", "Kitate chake", "Maana ya kitate"],
    [
      [
        "tamu",
        "yenye ladha kama ya sukari",
        missing ? "?" : "damu",
        "kiowevu chekundu kinachozunguka mwilini",
      ],
      [
        "saba",
        "namba baada ya sita",
        "shaba",
        "madini yanayotumiwa kutengeneza sufuria na waya",
      ],
      ["sana", "kupita kiasi", "zana", "vifaa vya kufanyia kazi"],
      [
        "pata",
        "kupokea au kuweza kupata kitu",
        "bata",
        "ndege afugwaye anayeogelea majini",
      ],
      [
        "kamba",
        "uzi mnene wa kufungia vitu",
        "gamba",
        "ganda gumu la nje la kobe au kaa",
      ],
    ],
    "Vitate vya kawaida",
  );

const vitateDialogue = passage(
  "dialogue",
  [
    "Mwalimu Njeri: Otieno, tafadhali soma sentensi uliyoandika kwa sauti.",
    "Otieno: Chai hii ni damu sana.",
    "Mwalimu Njeri: Hebu tuambie, ulimaanisha nini?",
    "Otieno: Nilimaanisha kuwa chai hii ni tamu sana. Nimetamka d badala ya t.",
    "Mwalimu Njeri: Umeona? Kubadilisha sauti moja tu kunabadilisha maana kabisa. Ndiyo sababu tunahitaji matamshi sahihi.",
  ],
  { title: "Darasani", caption: "Otieno alitamka neno vibaya." },
);

const mjadalaFlow = (missing: boolean) =>
  flow(
    "Hatua za mjadala",
    [
      [
        "Kuchagua mada",
        "Mada yenye pande mbili huchaguliwa, kwa mfano 'Wanafunzi wapewe muda zaidi wa michezo shuleni'.",
        "search",
      ],
      [
        "Kuteua viongozi",
        "Huteuliwa mwenyekiti, katibu na wazungumzaji wa upande unaounga mkono na unaopinga.",
        "people",
      ],
      [
        "Kufungua mjadala",
        "Mwenyekiti huwakaribisha wote, hutaja mada na kueleza kanuni za mjadala.",
        "human",
      ],
      missing
        ? ["?"]
        : [
            "Kutoa hoja kwa zamu",
            "Upande unaounga mkono na upande unaopinga hutoa hoja kwa zamu. Kila mzungumzaji huheshimu muda wake.",
            "hand",
          ],
      [
        "Maswali na michango",
        "Wasikilizaji huuliza maswali na kutoa maoni mafupi baada ya kuruhusiwa na mwenyekiti.",
        "ear",
      ],
      [
        "Kufunga mjadala",
        "Mwenyekiti hufupisha hoja kuu, kisha hupigwa kura kuamua upande ulioshawishi zaidi.",
        "check",
      ],
    ],
    { caption: "Mwenyekiti huongoza kila hatua." },
  );

const mjadalaDialogue = passage(
  "dialogue",
  [
    "Mwenyekiti: Mabibi na mabwana, hamjambo? Karibuni kwenye mjadala wa leo. Mada yetu ni: Wanafunzi wapewe muda zaidi wa michezo shuleni.",
    "Mwenyekiti: Upande unaounga mkono utaanza. Mheshimiwa Kamau, karibu.",
    "Kamau: Asante, Mheshimiwa Mwenyekiti. Naunga mkono mada hii kwa sababu michezo huimarisha afya ya wanafunzi. Aidha, michezo hujenga ushirikiano na nidhamu.",
    "Mwenyekiti: Asante, Kamau. Sasa ni zamu ya upande unaopinga. Mheshimiwa Fatuma, una dakika mbili.",
    "Fatuma: Ahsante, Mheshimiwa Mwenyekiti. Napinga mada hii. Muda wa masomo ni mfupi na tukiupunguza, mitihani itatushinda.",
    "Mwenyekiti: Je, kuna swali kutoka kwa wasikilizaji?",
    "Wanjiru: Mheshimiwa Mwenyekiti, nauliza upande unaopinga: je, michezo haiwezi kuongeza umakinifu darasani?",
    "Mwenyekiti: Asante. Muda wetu umekwisha, kwa hiyo tutapiga kura sasa.",
  ],
  {
    title: "Mjadala shuleni",
    caption: "Mjadala wa wanafunzi wa gredi ya nane.",
  },
);

const methaliTable = (missing: boolean) =>
  table(
    ["Methali", "Maana yake"],
    [
      [
        "Haba na haba hujaza kibaba",
        missing
          ? "?"
          : "Vitu vidogo vikiongezwa polepole hufikia kiasi kikubwa",
      ],
      [
        "Mtaka cha mvunguni sharti ainame",
        "Anayetaka kitu lazima afanye juhudi",
      ],
      ["Subira huvuta heri", "Uvumilivu huleta mafanikio"],
      [
        "Umoja ni nguvu, utengano ni udhaifu",
        "Tukishirikiana tunakuwa na nguvu, tukitengana tunadhoofika",
      ],
      [
        "Samaki mkunje angali mbichi",
        "Mtoto afundishwe tabia nzuri angali mdogo",
      ],
    ],
    "Methali na maana zake",
  );

const nahauTable = (missing: boolean) =>
  table(
    ["Nahau", "Maana yake"],
    [
      ["kupiga moyo konde", "kuvumilia jambo gumu kwa ujasiri"],
      ["kuvunja mbavu", missing ? "?" : "kuchekesha sana"],
      ["kula chumvi nyingi", "kuwa na umri mkubwa na uzoefu mwingi"],
      ["kukata tamaa", "kukosa matumaini"],
      ["kuchemsha bongo", "kufikiri sana"],
    ],
    "Nahau na maana zake",
  );

const nganoFlow = (missing: boolean) =>
  flow(
    "Muundo wa ngano",
    [
      [
        "Fomula ya kuanzia",
        "Msimulizi huanza kwa 'Paukwa!' na wasikilizaji hujibu 'Pakawa!'.",
        "ear",
      ],
      [
        "Utangulizi",
        "Wahusika, mahali na wakati hutambulishwa, mara nyingi kwa maneno 'Hapo zamani za kale'.",
        "house",
      ],
      missing
        ? ["?"]
        : [
            "Mgogoro",
            "Tatizo hujitokeza na kuleta mvutano kati ya wahusika.",
            "warning",
          ],
      [
        "Kilele na suluhisho",
        "Tatizo hufikia kilele, kisha hutatuliwa kwa ujanja au ushujaa.",
        "cog",
      ],
      [
        "Funzo na fomula ya mwisho",
        "Msimulizi hutoa funzo kisha humaliza kwa 'Hadithi yangu imeishia hapa'.",
        "check",
      ],
    ],
    { caption: "Ngano nyingi hufuata mpangilio huu." },
  );

const nganoPassage = passage(
  "prose",
  [
    "Paukwa! Pakawa!",
    "Hapo zamani za kale, karibu na Mto Tana, aliishi sungura mjanja na ndovu mkubwa mwenye tamaa. Wanyama wote walichota maji kwenye kisima kimoja.",
    "Siku moja kiangazi kilipozidi, ndovu alikataa kuwaruhusu wanyama wengine kunywa maji. Alisema kwa sauti kubwa, 'Kisima hiki ni changu peke yangu!'",
    "Wanyama wadogo walilia kwa huzuni. Sungura alifikiri kwa muda, kisha akaenda kwa ndovu. 'Mheshimiwa, nimeona kisima kikubwa zaidi kule kilimani. Maji yake ni matamu kuliko haya,' alisema.",
    "Ndovu, kwa tamaa yake, alikimbilia kilimani. Alipofika hakuona kisima chochote. Alirudi akiwa amechoka na mwenye kiu kali.",
    "Alipofika kisimani, alikuta wanyama wote wamekunywa maji na kuacha kiasi cha kutosha. Ndovu alijifunza kuwa tamaa huleta hasara, na tangu siku hiyo akashiriki maji na wote.",
    "Hadithi yangu imeishia hapa.",
  ],
  { title: "Sungura na Ndovu", source: "Ngano ya kubuni" },
);

const mbinuTable = table(
  ["Mbinu ya usimulizi", "Inavyotumiwa"],
  [
    [
      "Matumizi ya sauti",
      "Msimulizi hubadilisha sauti kulingana na mhusika, kwa mfano sauti nzito ya ndovu",
    ],
    ["Ishara na vitendo", "Hutumia mikono na uso kuonyesha hisia"],
    ["Nyimbo", "Wimbo huwashirikisha wasikilizaji na kuipamba hadithi"],
    ["Maswali kwa hadhira", "Msimulizi huuliza, 'Mnadhani nini kilitokea?'"],
    ["Tashihisi (uhuishi)", "Wanyama huzungumza na kutenda kama binadamu"],
  ],
  "Mbinu za usimulizi wa ngano",
);

/* ------------------------------------------------------------------ */
/* 1. Vitate                                                          */
/* ------------------------------------------------------------------ */

const vitate = makeConcept({
  slug: "k8-vitate",
  title: "Vitate: maneno yanayokaribiana kimatamshi",
  summary:
    "Vitate ni maneno yanayofanana kwa matamshi lakini yana maana tofauti. Jifunze kuyatamka na kuyatumia kwa usahihi.",
  lesson: {
    objectives: [
      "Kueleza maana ya vitate",
      "Kutofautisha vitate vya kawaida kwa matamshi na maana",
      "Kutumia vitate ipasavyo katika sentensi",
    ],
    explanation: [
      "Vitate ni maneno yanayokaribiana sana kimatamshi, yaani yanasikika kama yanafanana, lakini yana maana tofauti. Mara nyingi hutofautiana kwa sauti moja tu. Kwa mfano, 'tamu' na 'damu' hutofautiana kwa sauti ya mwanzo: t na d.",
      "Kukosea sauti moja kunaweza kubadilisha ujumbe wote. Mtoto akisema, 'Nimepata bata', mama atafikiri amepata ndege. Akisema, 'Nimepata pata', ujumbe haueleweki. Kwa hiyo, msikilizaji makini husikiliza kila sauti kwa makini.",
      "Mifano mingine ya vitate ni 'saba' na 'shaba', 'sana' na 'zana', 'pata' na 'bata', na 'kamba' na 'gamba'. Katika kila jozi, maana za maneno mawili hazihusiani hata kidogo. Mwalimu Njeri huwafundisha wanafunzi wake wa Kisauni kuvitamka kwa sauti, kimoja baada ya kingine, ili masikio yao yazoee tofauti.",
      "Ili kujifunza vitate, soma maneno kwa sauti, sikiliza mwenzako akitamka, na utunge sentensi ukitumia kila neno. Muktadha wa sentensi pia hukusaidia kujua neno lililokusudiwa.",
    ],
    keyFacts: [
      {
        title: "Maana",
        statement:
          "Vitate ni maneno yanayokaribiana kimatamshi lakini yana maana tofauti.",
      },
      {
        title: "Tofauti",
        statement:
          "Mara nyingi hutofautiana kwa sauti moja, kama t na d katika tamu na damu.",
      },
      {
        title: "Mifano",
        statement: "tamu na damu, saba na shaba, sana na zana, pata na bata.",
      },
      {
        title: "Hatari",
        statement:
          "Kutamka vibaya kunaweza kubadilisha maana ya sentensi nzima.",
      },
    ],
    workedExample: {
      problem: "Chagua neno sahihi: 'Chai hii ni ___ sana.' (tamu au damu)",
      diagram: vitateTable(false),
      steps: [
        "Tafuta maana inayotakiwa: ladha ya chai.",
        "Angalia jedwali: 'tamu' ni yenye ladha kama ya sukari, na 'damu' ni kiowevu mwilini.",
        "Chai haiwezi kuwa na damu, kwa hiyo neno la ladha linafaa.",
      ],
      answer: "tamu",
    },
    commonMistakes: [
      "Kufikiri kuwa maneno yanayofanana kimatamshi yana maana moja",
      "Kutamka d badala ya t, au s badala ya sh",
      "Kuchagua kitate bila kusoma sentensi nzima kuona muktadha",
    ],
    realLifeLink:
      "Unaposoma habari kwenye redio au kuagiza vitu sokoni, kutamka na kusikia kila sauti vizuri huzuia kuelewana vibaya.",
    diagrams: [vitateTable(false), vitateDialogue],
  },
  principles: [
    {
      kind: "definition",
      title: "Vitate",
      statement:
        "Vitate ni maneno yanayokaribiana kimatamshi lakini yana maana tofauti.",
    },
  ],
  questions: [
    vq({
      key: "kis8-vitate-1",
      difficulty: "foundation",
      prompt: "Vitate ni nini?",
      answer: mcq(
        [
          "Maneno yenye maana moja kabisa",
          "Maneno yanayokaribiana kimatamshi lakini yana maana tofauti",
          "Maneno yanayoandikwa kwa herufi kubwa",
          "Maneno yanayopingana kimaana",
        ],
        1,
      ),
      finalAnswer:
        "Maneno yanayokaribiana kimatamshi lakini yana maana tofauti",
      steps: [
        s(
          "Vitate hukaribiana kimatamshi",
          "Maana zake hutofautiana, kama tamu na damu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-vitate-2",
      difficulty: "foundation",
      prompt: "Tazama jedwali. Kitate cha neno 'tamu' ni kipi?",
      diagram: vitateTable(true),
      answer: text(["damu", "Damu"]),
      finalAnswer: "damu",
      steps: [
        s("Tamu na damu hutofautiana kwa sauti ya kwanza", "t na d.", "B1"),
      ],
    }),
    vq({
      key: "kis8-vitate-3",
      difficulty: "standard",
      prompt:
        "Soma mazungumzo. Otieno alitaka kusema 'tamu' lakini alitamka neno gani?",
      diagram: vitateDialogue,
      answer: mcq(["bata", "zana", "damu", "gamba"], 2),
      finalAnswer: "damu",
      steps: [
        s("Alisema 'Chai hii ni damu sana'", "Alitamka d badala ya t.", "B1"),
      ],
    }),
    vq({
      key: "kis8-vitate-4",
      difficulty: "standard",
      prompt:
        "Chagua neno sahihi: 'Fundi alibeba ___ zake zote za kazi: nyundo, msumeno na bisibisi.'",
      diagram: vitateTable(false),
      answer: mcq(["sana", "saba", "shaba", "zana"], 3),
      finalAnswer: "zana",
      steps: [
        s(
          "Nyundo na msumeno ni vifaa vya kazi",
          "Maana ya 'zana' ni vifaa vya kufanyia kazi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-vitate-5",
      difficulty: "standard",
      prompt: "Ni jozi ipi ya maneno ni vitate?",
      diagram: vitateTable(false),
      answer: mcq(
        ["mtoto na watoto", "saba na shaba", "kuku na mayai", "soma na andika"],
        1,
      ),
      finalAnswer: "saba na shaba",
      steps: [
        s(
          "Vitate hukaribiana kimatamshi",
          "Saba na shaba hutofautiana kwa sauti moja, s na sh.",
          "B1",
        ),
        s("Maana zake ni tofauti", "Saba ni namba, shaba ni madini.", "B1"),
      ],
    }),
    vq({
      key: "kis8-vitate-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi ambayo vitate vimetumika kwa usahihi?",
      diagram: vitateTable(false),
      answer: mcq(
        [
          "Mgonjwa alipoteza tamu nyingi baada ya ajali.",
          "Mkulima alinunua saba za kulimia shambani.",
          "Mgonjwa alipoteza damu nyingi, na muuguzi akamwongezea maji matamu.",
          "Babu alikula shaba kwa chakula cha jioni.",
        ],
        2,
      ),
      finalAnswer:
        "Mgonjwa alipoteza damu nyingi, na muuguzi akamwongezea maji matamu.",
      steps: [
        s(
          "Mtu hupoteza damu baada ya ajali, si tamu",
          "Damu ni kiowevu mwilini.",
          "M1",
        ),
        s(
          "Maji matamu hunywewa; saba na shaba hazifai katika sentensi nyingine",
          "Sentensi ya tatu pekee ina maana kamili.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Mjadala                                                         */
/* ------------------------------------------------------------------ */

const mjadala = makeConcept({
  slug: "k8-mjadala",
  title: "Mjadala",
  summary:
    "Mjadala ni mazungumzo ya kupanga hoja kuhusu mada yenye pande mbili. Jifunze hatua zake, majukumu na lugha ya heshima.",
  lesson: {
    objectives: [
      "Kutaja hatua za mjadala kwa mpangilio",
      "Kueleza majukumu ya mwenyekiti, wazungumzaji na wasikilizaji",
      "Kutoa hoja na kupinga hoja kwa heshima",
    ],
    explanation: [
      "Mjadala ni mazungumzo yaliyopangwa ambapo watu wawili au zaidi hutoa hoja kuhusu mada yenye pande mbili. Upande mmoja huunga mkono mada, na upande mwingine hupinga. Lengo si kushinda kwa kelele, bali kushawishi wasikilizaji kwa hoja zenye mantiki.",
      "Mjadala una viongozi na washiriki. Mwenyekiti huongoza mjadala, huwapa watu zamu na huhakikisha nidhamu. Katibu huandika yaliyosemwa. Wazungumzaji wa kila upande hutoa hoja zao, na wasikilizaji hushiriki kwa kuuliza maswali baada ya kupewa ruhusa.",
      "Kila hoja nzuri ina sababu na mfano. Kwa mfano, Kamau alisema michezo huimarisha afya kwa sababu mwili hupata mazoezi. Fatuma alipinga kwa kusema muda wa masomo ni mfupi. Hoja ya kupinga hujibu hoja ya upande mwingine, kwa mfano, 'Michezo ipo wakati wa mapumziko, kwa hiyo hatuhitaji muda zaidi.'",
      "Lugha ya mjadala ni ya heshima. Mzungumzaji huanza kwa 'Mheshimiwa Mwenyekiti', hutumia maneno kama 'aidha', 'hata hivyo' na 'kwa hiyo', na hakatizi mwenzake. Matusi na kelele havikubaliki. Sauti inapaswa kuwa wazi, ya wastani, na macho yaelekee kwa wasikilizaji.",
    ],
    keyFacts: [
      {
        title: "Pande mbili",
        statement: "Upande unaounga mkono mada na upande unaopinga.",
      },
      {
        title: "Mwenyekiti",
        statement: "Huongoza mjadala, hutoa zamu na kulinda nidhamu.",
      },
      { title: "Hoja", statement: "Kila hoja iwe na sababu na mfano." },
      {
        title: "Lugha",
        statement:
          "Tumia lugha ya heshima: 'Mheshimiwa Mwenyekiti', 'kwa maoni yangu'.",
      },
    ],
    workedExample: {
      problem: "Nani huwapa wazungumzaji zamu ya kuongea katika mjadala?",
      diagram: mjadalaFlow(false),
      steps: [
        "Angalia hatua za mjadala: mwenyekiti hufungua na kuongoza kila hatua.",
        "Mwenyekiti ndiye anayetaja nani aongee na lini.",
      ],
      answer: "Mwenyekiti",
    },
    commonMistakes: [
      "Kuongea bila kupewa ruhusa na mwenyekiti",
      "Kutoa maoni bila sababu wala mfano",
      "Kumtusi mpinzani badala ya kupinga hoja yake",
    ],
    realLifeLink:
      "Mikutano ya kijiji, vikao vya klabu ya shule na mijadala ya bunge hufuata kanuni hizi hizi za heshima na utaratibu.",
    diagrams: [
      mjadalaFlow(false),
      mjadalaDialogue,
      img(
        LANG_IMG.debate,
        "Mwanafunzi akitoa hoja mbele ya darasa",
        "Mzungumzaji hutazama wasikilizaji na kuongea kwa sauti wazi.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Heshima katika mjadala",
      statement:
        "Mzungumzaji hunena baada ya kupewa zamu na mwenyekiti, na hupinga hoja, si mtu.",
    },
    {
      kind: "definition",
      title: "Hoja",
      statement: "Hoja ni wazo linaloungwa mkono na sababu au mfano.",
    },
  ],
  questions: [
    vq({
      key: "kis8-mjadala-1",
      difficulty: "foundation",
      prompt: "Nani huongoza mjadala na kuwapa wazungumzaji zamu?",
      answer: mcq(["Katibu", "Mwenyekiti", "Msikilizaji", "Mpinzani"], 1),
      finalAnswer: "Mwenyekiti",
      steps: [
        s(
          "Mwenyekiti ndiye kiongozi wa mjadala",
          "Hutoa zamu na hulinda nidhamu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-mjadala-2",
      difficulty: "foundation",
      prompt: "Soma mazungumzo. Mada ya mjadala ilikuwa ipi?",
      diagram: mjadalaDialogue,
      answer: mcq(
        [
          "Wanafunzi wapewe kazi nyingi za nyumbani",
          "Mitihani iondolewe shuleni",
          "Wanafunzi wapewe muda zaidi wa michezo shuleni",
          "Shule zijengwe karibu na soko",
        ],
        2,
      ),
      finalAnswer: "Wanafunzi wapewe muda zaidi wa michezo shuleni",
      steps: [
        s("Mwenyekiti alitaja mada mwanzoni", "Mada ni mchezo shuleni.", "B1"),
      ],
    }),
    vq({
      key: "kis8-mjadala-3",
      difficulty: "standard",
      prompt: "Tazama chati ya hatua za mjadala. Hatua inayokosekana ni ipi?",
      diagram: mjadalaFlow(true),
      answer: mcq(
        [
          "Wazungumzaji wa pande zote hutoa hoja kwa zamu",
          "Wasikilizaji huondoka ukumbini",
          "Katibu hufunga daftari",
          "Mada hubadilishwa ghafla",
        ],
        0,
      ),
      finalAnswer: "Wazungumzaji wa pande zote hutoa hoja kwa zamu",
      steps: [
        s(
          "Baada ya kufungua mjadala, wazungumzaji hutoa hoja",
          "Hatua hii hufuata kabla ya maswali.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-mjadala-4",
      difficulty: "standard",
      prompt: "Katika mazungumzo, Kamau alitoa hoja gani kuunga mkono mada?",
      diagram: mjadalaDialogue,
      answer: mcq(
        [
          "Michezo huimarisha afya na hujenga ushirikiano",
          "Muda wa masomo ni mfupi",
          "Mitihani itawashinda wanafunzi",
          "Michezo ipo wakati wa mapumziko",
        ],
        0,
      ),
      finalAnswer: "Michezo huimarisha afya na hujenga ushirikiano",
      steps: [
        s(
          "Kamau alisema michezo huimarisha afya na hujenga ushirikiano na nidhamu",
          "Hoja za Fatuma ni zile zinazopinga.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-mjadala-5",
      difficulty: "standard",
      prompt:
        "Mzungumzaji anapaswa kuanzaje hotuba yake kwa heshima mbele ya mwenyekiti?",
      answer: mcq(
        [
          "Hebu nyamaza, nataka kuongea!",
          "Mheshimiwa Mwenyekiti, asante kwa kunipa nafasi",
          "Wewe, sikiliza vizuri",
          "Naanza bila kusema chochote",
        ],
        1,
      ),
      finalAnswer: "Mheshimiwa Mwenyekiti, asante kwa kunipa nafasi",
      steps: [
        s(
          "Mjadala hutumia lugha ya heshima",
          "Mwenyekiti huitwa 'Mheshimiwa'.",
          "B1",
        ),
        s("Mzungumzaji hushukuru kwa nafasi", "Hii huonyesha adabu.", "B1"),
      ],
    }),
    vq({
      key: "kis8-mjadala-6",
      difficulty: "advanced",
      prompt:
        "Kamau alisema, 'Michezo huimarisha afya ya wanafunzi.' Ni jibu lipi la kupinga hoja hii kwa heshima na kwa hoja yenye nguvu?",
      diagram: mjadalaDialogue,
      answer: mcq(
        [
          "Kamau hajui kitu, ni mjinga!",
          "Hoja yako ni nzuri, lakini wanafunzi tayari hupata mazoezi wakati wa mapumziko, na muda zaidi wa michezo ungepunguza masomo",
          "Sikubaliani na wewe kwa sababu sikupendi",
          "Mjadala huu haufai kuendelea",
        ],
        1,
      ),
      finalAnswer:
        "Hoja yako ni nzuri, lakini wanafunzi tayari hupata mazoezi wakati wa mapumziko, na muda zaidi wa michezo ungepunguza masomo",
      steps: [
        s(
          "Mpinzani hupinga hoja, si mtu",
          "Jibu la kwanza na la tatu linatukana na kukosa hoja.",
          "M1",
        ),
        s(
          "Jibu la pili lina sababu na heshima",
          "Linajibu hoja ya Kamau moja kwa moja.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Methali na nahau                                                */
/* ------------------------------------------------------------------ */

const methaliNahau = makeConcept({
  slug: "k8-methali-nahau",
  title: "Methali na nahau",
  summary:
    "Methali ni misemo ya hekima, na nahau ni maneno yenye maana ya kisitiari. Jifunze maana na matumizi yake.",
  lesson: {
    objectives: [
      "Kueleza tofauti kati ya methali na nahau",
      "Kufafanua maana ya methali na nahau za kawaida",
      "Kutumia methali na nahau ipasavyo katika mazungumzo",
    ],
    explanation: [
      "Methali ni sentensi fupi yenye hekima ambayo hutoa mafunzo kuhusu maisha. Methali ina muundo uliowekwa na huwa haibadilishwi. Kwa mfano, 'Haba na haba hujaza kibaba' hufundisha kuwa tukiweka akiba kidogo kidogo tutapata kiasi kikubwa. Wazee hutumia methali kuonya, kushauri na kufundisha vijana.",
      "Nahau ni kikundi cha maneno chenye maana tofauti na maana ya kawaida ya maneno hayo. Nahau haikamilishi sentensi peke yake; huingizwa ndani ya sentensi. Kwa mfano, 'kuvunja mbavu' haimaanishi kuvunja mifupa, bali kuchekesha sana. Sentensi: 'Mchekeshaji alituvunja mbavu jana.'",
      "Tofauti kuu ni hii. Methali ni sentensi kamili yenye funzo, na nahau ni kifungu cha maneno kinachotumika ndani ya sentensi. Methali hufundisha, nahau hupamba lugha. Nahau huweza kubadilika kwa nyakati: 'alipiga moyo konde', 'atapiga moyo konde'.",
      "Methali na nahau hupatikana katika fasihi simulizi, nyimbo, hadithi na hotuba. Msikilizaji makini hutambua muktadha na hupata maana iliyokusudiwa. Mama Wanjiru akimwambia mwanawe, 'Mtaka cha mvunguni sharti ainame', anamhimiza afanye bidii ili apate anachotaka.",
    ],
    keyFacts: [
      { title: "Methali", statement: "Sentensi fupi ya hekima inayofundisha." },
      {
        title: "Nahau",
        statement: "Kikundi cha maneno chenye maana ya kisitiari.",
      },
      {
        title: "Tofauti",
        statement:
          "Methali ni sentensi kamili; nahau huingia ndani ya sentensi.",
      },
      {
        title: "Matumizi",
        statement: "Hutumika kushauri, kuonya, kuchekesha na kupamba lugha.",
      },
    ],
    workedExample: {
      problem: "Eleza maana ya methali 'Haba na haba hujaza kibaba'.",
      diagram: methaliTable(false),
      steps: [
        "Kibaba ni kipimo kidogo cha nafaka.",
        "Vitu vidogo vikiongezwa mara kwa mara, hujaza kibaba.",
        "Funzo: weka akiba kidogo kidogo.",
      ],
      answer: "Vitu vidogo vikiongezwa polepole hufikia kiasi kikubwa",
    },
    commonMistakes: [
      "Kuchukua maana ya nahau neno kwa neno, kwa mfano kufikiri kuvunja mbavu ni kuumia",
      "Kubadilisha maneno ya methali",
      "Kusema methali ni sawa na nahau",
    ],
    realLifeLink:
      "Wazazi, wazee na walimu hutumia methali na nahau katika mazungumzo ya kila siku, hotuba za harusi na mikutano.",
    diagrams: [
      methaliTable(false),
      nahauTable(false),
      sentenceSim(["Haba", "na", "haba", "hujaza", "kibaba."], {
        hint: "Panga maneno ya methali",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Methali",
      statement: "Methali ni msemo mfupi wa hekima unaofundisha.",
    },
    {
      kind: "definition",
      title: "Nahau",
      statement:
        "Nahau ni kikundi cha maneno chenye maana tofauti na maana ya kawaida ya maneno yake.",
    },
  ],
  questions: [
    vq({
      key: "kis8-methali-1",
      difficulty: "foundation",
      prompt: "Methali ni nini?",
      answer: mcq(
        [
          "Neno moja lenye maana mbili",
          "Msemo mfupi wa hekima unaofundisha",
          "Wimbo wa harusi",
          "Hadithi ndefu ya wanyama",
        ],
        1,
      ),
      finalAnswer: "Msemo mfupi wa hekima unaofundisha",
      steps: [
        s(
          "Methali hutoa hekima na mafunzo",
          "Ni sentensi fupi yenye funzo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-methali-2",
      difficulty: "foundation",
      prompt:
        "Tazama maneno yaliyopangwa. Ni methali ipi imepangwa kwa usahihi?",
      diagram: sentenceSim(["Haba", "na", "haba", "hujaza", "kibaba."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Kibaba haba hujaza na haba.",
          "Hujaza haba na kibaba haba.",
          "Haba na haba hujaza kibaba.",
          "Na haba haba kibaba hujaza.",
        ],
        2,
      ),
      finalAnswer: "Haba na haba hujaza kibaba.",
      steps: [
        s(
          "Methali haibadilishwi muundo wake",
          "Mpangilio sahihi ni 'Haba na haba hujaza kibaba'.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-methali-3",
      difficulty: "standard",
      prompt: "Nahau 'kuvunja mbavu' ina maana gani?",
      diagram: nahauTable(true),
      answer: mcq(
        [
          "Kuumia mifupa",
          "Kuchekesha sana",
          "Kupigana vikali",
          "Kulia kwa uchungu",
        ],
        1,
      ),
      finalAnswer: "Kuchekesha sana",
      steps: [
        s(
          "Nahau hubeba maana ya kisitiari",
          "Kuvunja mbavu ni kuchekesha sana.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-methali-4",
      difficulty: "standard",
      prompt: "Methali 'Mtaka cha mvunguni sharti ainame' inafundisha nini?",
      diagram: methaliTable(false),
      answer: mcq(
        [
          "Anayetaka kitu lazima afanye juhudi",
          "Vitu vya mvunguni ni vya gharama",
          "Tusiingie chini ya kitanda",
          "Wageni wapokewe kwa furaha",
        ],
        0,
      ),
      finalAnswer: "Anayetaka kitu lazima afanye juhudi",
      steps: [
        s(
          "Kuinama ni kufanya juhudi",
          "Mtu hupata kitu cha mvunguni kwa kuinama.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-methali-5",
      difficulty: "standard",
      prompt:
        "Katika sentensi 'Babu amekula chumvi nyingi, kwa hiyo anajua mambo mengi', nahau 'kula chumvi nyingi' inamaanisha nini?",
      diagram: nahauTable(false),
      answer: mcq(
        [
          "Kupenda chakula chenye chumvi",
          "Kuwa na umri mkubwa na uzoefu mwingi",
          "Kuugua ugonjwa wa shinikizo la damu",
          "Kuwa mchoyo",
        ],
        1,
      ),
      finalAnswer: "Kuwa na umri mkubwa na uzoefu mwingi",
      steps: [
        s(
          "Sentensi inasema babu 'anajua mambo mengi'",
          "Muktadha unaonyesha uzoefu.",
          "B1",
        ),
        s(
          "Nahau hii humaanisha uzee na uzoefu",
          "Si kula chumvi kihalisi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-methali-6",
      difficulty: "advanced",
      prompt:
        "Wanafunzi wa gredi ya nane walishirikiana kusafisha mto, na wakamaliza kazi kwa saa moja tu. Ni methali ipi inafaa kuelezea hali hii?",
      diagram: methaliTable(false),
      answer: mcq(
        [
          "Haba na haba hujaza kibaba",
          "Samaki mkunje angali mbichi",
          "Umoja ni nguvu, utengano ni udhaifu",
          "Subira huvuta heri",
        ],
        2,
      ),
      finalAnswer: "Umoja ni nguvu, utengano ni udhaifu",
      steps: [
        s("Wanafunzi walishirikiana", "Kushirikiana ni umoja.", "M1"),
        s(
          "Kazi ilikamilika haraka kwa sababu ya umoja",
          "Methali inayoeleza nguvu ya umoja ndiyo inayofaa.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Ngano                                                           */
/* ------------------------------------------------------------------ */

const ngano = makeConcept({
  slug: "k8-ngano",
  title: "Ngano: sifa na mbinu za usimulizi",
  summary:
    "Ngano ni hadithi za jadi zinazosimuliwa kwa mdomo. Jifunze sifa, muundo na mbinu za kusimulia.",
  lesson: {
    objectives: [
      "Kutaja sifa za ngano",
      "Kueleza muundo wa ngano kwa mpangilio",
      "Kutambua mbinu za usimulizi zinazotumiwa na msimulizi",
    ],
    explanation: [
      "Ngano ni hadithi za kubuni zinazosimuliwa kwa mdomo na kupitishwa kutoka kizazi hadi kizazi. Mara nyingi huwa na wanyama kama wahusika, na hufundisha maadili. Bibi huwasimulia wajukuu usiku chini ya mti au karibu na moto.",
      "Ngano huwa na sifa fulani. Huanza kwa fomula kama 'Paukwa! Pakawa!' na kuishia kwa 'Hadithi yangu imeishia hapa'. Wahusika wake ni wanyama wanaozungumza kama binadamu, mbinu inayoitwa tashihisi. Pia huwa na funzo wazi, kama vile tamaa ni mbaya.",
      "Muundo wa ngano una hatua kadhaa: fomula ya kuanzia, utangulizi, mgogoro, kilele na suluhisho, na funzo pamoja na fomula ya mwisho. Katika 'Sungura na Ndovu', mgogoro ni ndovu kukataa wanyama wengine kunywa maji, na suluhisho ni ujanja wa sungura.",
      "Msimulizi hutumia mbinu mbalimbali ili kuvutia wasikilizaji: kubadilisha sauti kwa kila mhusika, kutumia ishara na vitendo, kuimba nyimbo, na kuuliza maswali kwa wasikilizaji. Hadhira nayo hushiriki kwa kujibu 'Pakawa!' na kuimba pamoja.",
    ],
    keyFacts: [
      {
        title: "Fomula",
        statement:
          "Huanza kwa 'Paukwa! Pakawa!' na kuishia kwa 'Hadithi yangu imeishia hapa'.",
      },
      {
        title: "Wahusika",
        statement: "Mara nyingi wanyama wenye tabia za binadamu (tashihisi).",
      },
      {
        title: "Funzo",
        statement: "Ngano hufundisha maadili kama uaminifu na kuepuka tamaa.",
      },
      {
        title: "Hadhira",
        statement: "Wasikilizaji hushiriki kwa kujibu na kuimba.",
      },
    ],
    workedExample: {
      problem: "Taja tatizo kuu (mgogoro) katika ngano ya 'Sungura na Ndovu'.",
      diagram: nganoFlow(false),
      steps: [
        "Mgogoro ni tatizo linalojitokeza baada ya utangulizi.",
        "Ndovu alikataa wanyama wengine kunywa maji ya kisima.",
      ],
      answer: "Ndovu alikataa wanyama wengine kunywa maji",
    },
    commonMistakes: [
      "Kufikiri kuwa ngano ni habari za kweli",
      "Kusahau fomula ya kuanzia au ya kumalizia",
      "Kutaja hadhira kama watazamaji wasio na jukumu, ilhali hushiriki",
    ],
    realLifeLink:
      "Bibi na babu zetu bado husimulia ngano kwa wajukuu, na redio na vitabu vya watoto huzihifadhi.",
    diagrams: [
      img(
        LANG_IMG.storyteller,
        "Bibi akisimulia hadithi chini ya mti",
        "Ngano husimuliwa jioni chini ya mti au karibu na moto.",
      ),
      nganoFlow(false),
      nganoPassage,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngano",
      statement:
        "Ngano ni hadithi ya kubuni ya jadi inayosimuliwa kwa mdomo ikifundisha maadili.",
    },
  ],
  questions: [
    vq({
      key: "kis8-ngano-1",
      difficulty: "foundation",
      prompt: "Ngano ni nini?",
      answer: mcq(
        [
          "Hadithi ya kubuni ya jadi inayosimuliwa kwa mdomo na yenye funzo",
          "Barua rasmi ya kuomba kazi",
          "Orodha ya maneno ya kamusi",
          "Wimbo wa taifa",
        ],
        0,
      ),
      finalAnswer:
        "Hadithi ya kubuni ya jadi inayosimuliwa kwa mdomo na yenye funzo",
      steps: [
        s(
          "Ngano ni hadithi za jadi",
          "Husimuliwa kwa mdomo na hufundisha maadili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ngano-2",
      difficulty: "foundation",
      prompt: "Ni maneno gani ambayo msimulizi hutumia kuanza ngano?",
      answer: mcq(
        ["Mwisho wa hadithi", "Paukwa! Pakawa!", "Hodi hodi!", "Pole sana!"],
        1,
      ),
      finalAnswer: "Paukwa! Pakawa!",
      steps: [
        s(
          "Fomula ya kuanzia ngano",
          "Msimulizi husema 'Paukwa!' na wasikilizaji hujibu 'Pakawa!'.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ngano-3",
      difficulty: "standard",
      prompt: "Soma ngano. Ndovu ni mhusika wa aina gani?",
      diagram: nganoPassage,
      answer: mcq(["Mkarimu", "Mwenye tamaa", "Mwoga", "Mcheshi"], 1),
      finalAnswer: "Mwenye tamaa",
      steps: [
        s(
          "Ndovu alikataa wengine kunywa maji ya kisima",
          "Alitaka kisima kiwe chake peke yake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ngano-4",
      difficulty: "standard",
      prompt: "Tazama chati ya muundo wa ngano. Hatua inayokosekana ni ipi?",
      diagram: nganoFlow(true),
      answer: mcq(
        [
          "Mgogoro",
          "Wimbo wa mwisho",
          "Jina la mwandishi",
          "Orodha ya wahusika",
        ],
        0,
      ),
      finalAnswer: "Mgogoro",
      steps: [
        s(
          "Tatizo hujitokeza baada ya utangulizi",
          "Hatua hii huitwa mgogoro.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ngano-5",
      difficulty: "standard",
      prompt: "Funzo kuu la ngano ya 'Sungura na Ndovu' ni lipi?",
      diagram: nganoPassage,
      answer: mcq(
        [
          "Tamaa huleta hasara na tunapaswa kushiriki rasilimali",
          "Wanyama wakubwa ni bora kuliko wadogo",
          "Mto Tana una maji matamu",
          "Kiangazi hutokea kila mwezi",
        ],
        0,
      ),
      finalAnswer: "Tamaa huleta hasara na tunapaswa kushiriki rasilimali",
      steps: [
        s(
          "Ndovu alijifunza kuwa tamaa ni mbaya",
          "Hadithi inaishia kwa ndovu kushiriki maji.",
          "B1",
        ),
        s(
          "Funzo ni kuepuka tamaa na kushirikiana",
          "Hii ndiyo ujumbe wa hadithi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ngano-6",
      difficulty: "advanced",
      prompt:
        "Msimulizi hubadilisha sauti kwa ndovu na sungura, huimba wimbo wa wanyama, na kuwauliza wasikilizaji, 'Mnadhani sungura alifanya nini?' Ni mbinu zipi za usimulizi anazotumia?",
      diagram: mbinuTable,
      answer: mcq(
        [
          "Tashihisi, takriri na chuku",
          "Matumizi ya sauti, nyimbo na maswali kwa hadhira",
          "Fomula ya kuanzia, funzo na mgogoro",
          "Methali, nahau na vitendawili",
        ],
        1,
      ),
      finalAnswer: "Matumizi ya sauti, nyimbo na maswali kwa hadhira",
      steps: [
        s(
          "Kubadilisha sauti ni matumizi ya sauti",
          "Kuimba ni matumizi ya nyimbo.",
          "M1",
        ),
        s(
          "Kuuliza wasikilizaji ni maswali kwa hadhira",
          "Mbinu zote tatu zimo kwenye jedwali.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kusikiliza8: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "matamshi-na-mazungumzo",
      title: "Matamshi na mazungumzo",
      description:
        "Vitate vinavyokaribiana kimatamshi na mjadala wenye hoja na heshima.",
      concepts: [vitate, mjadala],
    },
    {
      slug: "fasihi-simulizi",
      title: "Fasihi simulizi",
      description: "Methali, nahau na ngano zenye sifa na mbinu za usimulizi.",
      concepts: [methaliNahau, ngano],
    },
  ],
};
