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

/* KICD Kiswahili Gredi ya 9, mkondo: Kusikiliza na Kuzungumza.
 * Vijimkondo: kuzungumza hadharani; fasihi simulizi. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const hotubaPassage = passage(
  "prose",
  [
    "Mheshimiwa Mwalimu Mkuu, walimu wapendwa na wanafunzi wenzangu, hamjambo? Naitwa Halima Wanjiru, na leo nimesimama mbele yenu kuzungumzia jambo moja muhimu: kupanda miti.",
    "Wenzangu, miti ni uhai. Inatupa hewa safi, kivuli, matunda na mvua. Je, tutakaa kimya hadi mito yetu ikauke? Je, tutasubiri hadi watoto wetu wakose hata kivuli cha kukaa?",
    "Tazama shule yetu. Mwaka jana tulikata miti kumi ili kujenga darasa, lakini hatukupanda hata mmoja. Matokeo yake, uwanja wetu una joto kali na vumbi jingi. Huu ni ushahidi kwamba tumeumia sisi wenyewe.",
    "Nawasihi: kila mwanafunzi apande mti mmoja kabla ya mwisho wa muhula huu. Tukipanda miti mia tano, tutakuwa na shule ya kijani na kesho iliyo bora.",
    "Kwa hivyo, wenzangu, tusingoje kesho. Tuchukue jembe, tuchimbe shimo, tupande mti leo! Asanteni sana.",
  ],
  {
    title: "Tupande Miti, Tuokoe Kesho",
    source: "Hotuba ya mwanafunzi katika mkutano wa shule",
  },
);

const mbinuHotubaTable = (missing: boolean) =>
  table(
    ["Mbinu", "Maana", "Mfano"],
    [
      [
        "Swali la balagha",
        missing
          ? "?"
          : "Swali ambalo halitaki jibu bali huwafikirisha wasikilizaji",
        "Je, tutakaa kimya hadi mito ikauke?",
      ],
      [
        "Mfano halisi",
        "Kutaja tukio la kweli linaloungwa mkono na ushahidi",
        "Mwaka jana tulikata miti kumi shuleni",
      ],
      [
        "Wito wa kutenda",
        "Kuwaomba wasikilizaji wachukue hatua",
        "Tuchukue jembe, tupande mti leo!",
      ],
      [
        "Kurudia maneno",
        "Kurudia neno au wazo ili lishike akilini",
        "Miti ni uhai, miti ni kesho",
      ],
    ],
    "Mbinu za kushawishi katika hotuba",
  );

const mfumoHotubaFlow = (missing: boolean) =>
  flow(
    "Muundo wa hotuba ya kushawishi",
    [
      [
        "Salamu na utangulizi",
        "Wasalimie wasikilizaji kwa heshima, jitambulishe na utaje mada.",
        "people",
      ],
      [
        "Mada na lengo",
        "Eleza kwa ufupi unachotaka kuwashawishi wasikilizaji kukubali.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Hoja na ushahidi",
            "Toa sababu zenye nguvu pamoja na mifano halisi, takwimu au maswali ya balagha.",
            "layers",
          ],
      [
        "Hitimisho na wito",
        "Rudia wazo kuu kwa ufupi kisha wahimize wasikilizaji kutenda.",
        "check",
      ],
    ],
    {
      caption:
        "Hotuba nzuri hufuata mpangilio huu ili wasikilizaji waelewe na washawishike.",
    },
  );

const mahojianoPassage = passage(
  "dialogue",
  [
    "Neema (mwanahabari): Hamjambo wasikilizaji! Leo tuko Kisumu tukizungumza na Bi. Atieno Odhiambo, mkulima wa mboga. Karibu, Bi. Atieno.",
    "Bi. Atieno: Asante, Neema. Nimefurahi kuwa hapa.",
    "Neema: Ulianzaje kilimo cha mboga?",
    "Bi. Atieno: Nilianza mwaka wa 2015 kwa kipande kidogo cha ardhi nyuma ya nyumba yangu. Nilipanda sukuma wiki na mchicha.",
    "Neema: Ni changamoto gani kubwa uliyokumbana nayo?",
    "Bi. Atieno: Ukosefu wa maji wakati wa kiangazi. Hata hivyo, nilichimba kisima kidogo na sasa ninamwagilia mashamba yangu.",
    "Neema: Umesema ulichimba kisima. Je, ulipata msaada kutoka kwa mtu yeyote?",
    "Bi. Atieno: Ndiyo, kikundi chetu cha akina mama kilinikopesha pesa.",
    "Neema: Una ushauri gani kwa vijana?",
    "Bi. Atieno: Wasidharau kilimo. Kinaweza kuwa chanzo kizuri cha mapato.",
    "Neema: Asante sana, Bi. Atieno, kwa muda wako. Wasikilizaji, tukutane wiki ijayo.",
  ],
  {
    title: "Mahojiano na mkulima wa mboga",
    source: "Kipindi cha redio ya jamii",
  },
);

const maswaliTable = (missing: boolean) =>
  table(
    ["Aina ya swali", "Maelezo", "Mfano"],
    [
      [
        "Swali funge",
        "Hujibiwa kwa neno moja au fupi kama ndiyo au la",
        "Je, unapenda kilimo?",
      ],
      [
        "Swali wazi",
        missing ? "?" : "Humpa mhojiwa nafasi ya kueleza kwa urefu",
        "Ulianzaje kilimo cha mboga?",
      ],
      [
        "Swali la ufuatiliaji",
        "Hufuata jibu la mhojiwa ili kupata maelezo zaidi",
        "Umesema ulichimba kisima; nani alikusaidia?",
      ],
    ],
    "Aina za maswali katika mahojiano",
  );

const mahojianoFlow = (missing: boolean) =>
  flow(
    "Hatua za mahojiano",
    [
      [
        "Kujiandaa",
        "Tafiti kuhusu mhojiwa na uandike maswali muhimu mapema.",
        "search",
      ],
      [
        "Salamu na utambulisho",
        "Msalimie mhojiwa, mtambulishe kwa wasikilizaji na umkaribishe.",
        "people",
      ],
      [
        "Kuuliza maswali",
        "Uliza maswali wazi kwa mpangilio, moja baada ya jingine.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "Kusikiliza na kufuatilia",
            "Sikiliza kwa makini kisha uliza maswali ya ufuatiliaji kuhusu jibu ulilopata.",
            "eye",
          ],
      [
        "Shukrani na kuhitimisha",
        "Mshukuru mhojiwa kisha ufunge mahojiano kwa heshima.",
        "check",
      ],
    ],
    { caption: "Mhoji mzuri hujiandaa, huuliza na husikiliza." },
  );

const igizoPassage = passage(
  "dialogue",
  [
    "Mwenyekiti Ochieng: (Akigonga meza) Wanakijiji wenzangu, tumekusanyika leo kujadili tatizo la maji.",
    "Bi. Mwajuma: (Akiinua ndoo tupu kwa hasira) Mwenyekiti, wiki mbili sasa hatujapata tone la maji! Watoto wanachelewa shuleni kwa sababu ya kutafuta maji.",
    "Mzee Kamau: (Akitikisa kichwa polepole) Tatizo hili ni la zamani. Bomba lilipasuka, hakuna aliyelitengeneza.",
    "Baraka: (Akisimama) Napendekeza kila familia ichange pesa, tununue mabomba mapya.",
    "Mwenyekiti Ochieng: Wazo zuri, Baraka. Tuunde kamati ya kufuatilia mradi huu.",
    "Bi. Mwajuma: (Akitabasamu) Sasa naona matumaini. Umoja ni nguvu!",
  ],
  { title: "Maji ya Kijiji", source: "Igizo fupi la wanafunzi" },
);

const vipengeleIgizoTable = (missing: boolean) =>
  table(
    ["Kipengele", "Maana"],
    [
      ["Wahusika", "Watu wanaoigiza majukumu katika igizo"],
      ["Mandhari", "Mahali na wakati ambapo igizo linatendeka"],
      ["Mazungumzo", "Maneno yanayosemwa na wahusika"],
      [
        "Maelekezo ya jukwaani",
        missing
          ? "?"
          : "Maneno ya mabano yanayoonyesha vitendo, hisia na sauti za mhusika",
      ],
      [
        "Vifaa na mavazi",
        "Vitu vinavyotumika kuonyesha uhalisia, kama ndoo au kofia",
      ],
    ],
    "Vipengele vya maigizo",
  );

const andaaIgizoFlow = (missing: boolean) =>
  flow(
    "Kuandaa na kuigiza igizo",
    [
      [
        "Kuchagua mada",
        "Chagua jambo la kijamii linalowahusu wasikilizaji, kama maji au usafi.",
        "search",
      ],
      [
        "Kuandika hati",
        "Andika mazungumzo na maelekezo ya jukwaani kwa kila mhusika.",
        "hand",
      ],
      ["Kugawa wahusika", "Kila mwanafunzi apewe jukumu linalomfaa.", "people"],
      missing
        ? ["?"]
        : [
            "Mazoezi",
            "Fanyeni mazoezi mara kadhaa ili kukariri maneno na kuboresha vitendo.",
            "timer",
          ],
      [
        "Kuigiza mbele ya hadhira",
        "Igizeni kwa sauti inayosikika na hisia zinazolingana na maneno.",
        "eye",
      ],
    ],
    { caption: "Maandalizi mazuri hufanya igizo livutie." },
  );

const vitanzaTable = (missing: boolean) =>
  table(
    ["Kitanza ndimi", "Sauti ya kuzoeza"],
    [
      ["Mama mmoja mwenye mwana mnene alimnunulia mnazi mwingi", "m na n"],
      ["Shangazi Shani alishona shuka ya shabaha", missing ? "?" : "sh"],
      ["Kuku wa Kaka alikula kokwa kali", "k"],
      ["Pata papai la papa pale pwani", "p"],
    ],
    "Mifano ya vitanza ndimi",
  );

const semiTable = table(
  ["Aina ya semi", "Mfano", "Maana"],
  [
    [
      "Methali",
      "Chovya chovya humaliza buyu la asali",
      "Kuchukua kidogo kidogo mara nyingi hatimaye humaliza kitu kikubwa",
    ],
    ["Nahau", "Kupiga moyo konde", "Kujitia ujasiri"],
    ["Nahau", "Kuvunja moyo", "Kukatisha tamaa"],
    [
      "Tashbihi",
      "Mkali kama simba",
      'Kulinganisha mtu na simba kwa kutumia neno "kama"',
    ],
  ],
  "Semi na maana zake",
);

/* ------------------------------------------------------------------ */
/* 1. Hotuba ya kushawishi                                            */
/* ------------------------------------------------------------------ */

const hotuba = makeConcept({
  slug: "k9-hotuba-ya-kushawishi",
  title: "Hotuba ya kushawishi",
  summary:
    "Jifunze muundo wa hotuba ya kushawishi na mbinu za kuwafanya wasikilizaji wakubaliane nawe.",
  lesson: {
    objectives: [
      "Kueleza lengo na muundo wa hotuba ya kushawishi",
      "Kutambua mbinu za kushawishi kama swali la balagha na wito wa kutenda",
      "Kutoa hotuba fupi yenye hoja na ushahidi",
    ],
    explanation: [
      "Hotuba ni mazungumzo rasmi yanayotolewa mbele ya hadhira. Hotuba ya kushawishi hulenga kuwafanya wasikilizaji wakubali wazo fulani au wachukue hatua. Mwanafunzi anayewahimiza wenzake kupanda miti shuleni anatoa hotuba ya kushawishi.",
      "Hotuba nzuri ina muundo wazi. Huanza kwa salamu na utangulizi, kisha mzungumzaji hutaja mada na lengo lake. Baada ya hapo hutoa hoja zenye ushahidi, na mwishowe hutoa hitimisho lenye wito wa kutenda. Mpangilio huu humsaidia msikilizaji kufuata mawazo bila kuchanganyikiwa.",
      'Mzungumzaji hutumia mbinu mbalimbali ili kushawishi. Swali la balagha, kama "Je, tutakaa kimya hadi mito ikauke?", huwafikirisha wasikilizaji bila kuhitaji jibu. Mifano halisi na takwimu huonyesha kwamba hoja ni za kweli. Kurudia maneno muhimu na kuwaomba wasikilizaji watende huimarisha ujumbe.',
      "Mbali na maneno, mzungumzaji hutumia sauti na mwili. Sema kwa sauti inayosikika, tazama wasikilizaji machoni, tumia ishara za mikono kwa kiasi na usisome moja kwa moja kutoka karatasini. Heshima kwa wasikilizaji, hata wanapotofautiana nawe, ni sehemu ya adabu ya kuzungumza hadharani.",
    ],
    keyFacts: [
      {
        title: "Lengo",
        statement:
          "Hotuba ya kushawishi huwafanya wasikilizaji wakubali wazo au watende.",
      },
      {
        title: "Muundo",
        statement:
          "Salamu na utangulizi, mada, hoja na ushahidi, hitimisho na wito.",
      },
      {
        title: "Mbinu",
        statement:
          "Swali la balagha, mfano halisi, kurudia maneno na wito wa kutenda.",
      },
    ],
    workedExample: {
      problem:
        'Katika hotuba ya Halima, "Je, tutakaa kimya hadi mito yetu ikauke?" ni mbinu gani ya kushawishi?',
      diagram: mbinuHotubaTable(false),
      steps: [
        "Tazama kama swali hili linahitaji jibu: halihitaji, linawafikirisha wasikilizaji tu.",
        "Swali la namna hii huitwa swali la balagha.",
      ],
      answer: "Ni swali la balagha.",
    },
    commonMistakes: [
      "Kuanza hotuba bila kuwasalimu wasikilizaji",
      "Kutoa maoni bila ushahidi au mfano halisi",
      "Kumaliza hotuba bila wito wa kutenda, hivyo wasikilizaji hawajui wafanye nini",
    ],
    realLifeLink:
      "Hotuba ya kushawishi hutolewa katika mikutano ya shule, midahalo, kampeni za afya na mikutano ya wazazi, na hata katika harambee za kijiji.",
    diagrams: [
      mfumoHotubaFlow(false),
      mbinuHotubaTable(false),
      img(
        LANG_IMG.debate,
        "Mwanafunzi anatoa hotuba mbele ya wenzake",
        "Mzungumzaji mzuri hutazama wasikilizaji na kusema kwa sauti inayosikika.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa hotuba",
      statement:
        "Hotuba ina salamu na utangulizi, hoja na ushahidi, na hitimisho lenye wito.",
    },
    {
      kind: "definition",
      title: "Swali la balagha",
      statement:
        "Swali la balagha ni swali linalouliza ili kufikirisha, si ili kupata jibu.",
    },
  ],
  questions: [
    vq({
      key: "kis9-hotuba-1",
      difficulty: "foundation",
      prompt: "Lengo kuu la hotuba ya kushawishi ni lipi?",
      answer: mcq(
        [
          "Kuwachekesha wasikilizaji",
          "Kuwafanya wasikilizaji wakubali wazo au watende",
          "Kuwasomea hadithi ndefu",
          "Kuwapa wasikilizaji kazi ya nyumbani",
        ],
        1,
      ),
      finalAnswer: "Kuwafanya wasikilizaji wakubali wazo au watende",
      steps: [
        s(
          "Hotuba ya kushawishi hulenga kubadilisha mawazo au matendo",
          "Mzungumzaji anataka wasikilizaji wakubali na wachukue hatua.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-hotuba-2",
      difficulty: "foundation",
      prompt: "Mzungumzaji huanzaje hotuba yake?",
      answer: mcq(
        [
          "Kwa kutoa wito wa kutenda",
          "Kwa kurudia hoja zote",
          "Kwa salamu na kuwatambua wasikilizaji",
          "Kwa kuwaaga wasikilizaji",
        ],
        2,
      ),
      finalAnswer: "Kwa salamu na kuwatambua wasikilizaji",
      steps: [
        s(
          "Hotuba huanza kwa salamu na utangulizi",
          "Hii ni ishara ya heshima kwa hadhira.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-hotuba-3",
      difficulty: "standard",
      prompt:
        'Soma hotuba. "Je, tutakaa kimya hadi mito yetu ikauke?" ni mbinu gani ya kushawishi?',
      diagram: hotubaPassage,
      answer: mcq(
        ["Tashbihi", "Swali la balagha", "Methali", "Kitendawili"],
        1,
      ),
      finalAnswer: "Swali la balagha",
      steps: [
        s(
          "Swali halitaki jibu",
          "Linawafikirisha wasikilizaji, hivyo ni swali la balagha.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-hotuba-4",
      difficulty: "standard",
      prompt: "Mchoro unaonyesha muundo wa hotuba. Hatua inayokosekana ni ipi?",
      diagram: mfumoHotubaFlow(true),
      answer: mcq(
        [
          "Kuwaaga wasikilizaji",
          "Hoja na ushahidi",
          "Kuomba msamaha",
          "Kusoma methali",
        ],
        1,
      ),
      finalAnswer: "Hoja na ushahidi",
      steps: [
        s(
          "Hoja hutolewa baada ya kutaja mada na kabla ya hitimisho",
          "Hapa ndipo mzungumzaji huwashawishi wasikilizaji.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-hotuba-5",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Swali la balagha lina maana gani? Chagua maelezo yanayokosekana.",
      diagram: mbinuHotubaTable(true),
      answer: mcq(
        [
          "Swali linalohitaji jibu refu",
          "Swali ambalo halitaki jibu bali huwafikirisha wasikilizaji",
          "Swali la mtihani",
          "Swali la kuomba pesa",
        ],
        1,
      ),
      finalAnswer: "Swali ambalo halitaki jibu bali huwafikirisha wasikilizaji",
      steps: [
        s(
          "Swali la balagha hufikirisha",
          "Mzungumzaji hatarajii jibu kutoka kwa wasikilizaji.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-hotuba-6",
      difficulty: "advanced",
      prompt:
        "Soma hotuba ya Halima. Kauli ipi inaonyesha wito wa kutenda uliotolewa mwishoni mwa hotuba?",
      diagram: hotubaPassage,
      answer: mcq(
        [
          '"Miti ni uhai."',
          '"Mwaka jana tulikata miti kumi."',
          '"Tuchukue jembe, tuchimbe shimo, tupande mti leo!"',
          '"Naitwa Halima Wanjiru."',
        ],
        2,
      ),
      finalAnswer: '"Tuchukue jembe, tuchimbe shimo, tupande mti leo!"',
      steps: [
        s(
          "Wito wa kutenda huwaomba wasikilizaji wachukue hatua",
          "Mzungumzaji anawahimiza wasikilizaji kufanya jambo.",
          "M1",
        ),
        s(
          "Kauli hiyo inaomba kupanda mti leo",
          "Hii ni hatua ya wazi, kwa hivyo ndiyo wito.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Mahojiano                                                       */
/* ------------------------------------------------------------------ */

const mahojiano = makeConcept({
  slug: "k9-mahojiano",
  title: "Mahojiano",
  summary:
    "Jifunze jinsi ya kuendesha mahojiano: kujiandaa, kuuliza maswali wazi na kusikiliza kwa makini.",
  lesson: {
    objectives: [
      "Kueleza majukumu ya mhoji na mhojiwa",
      "Kutofautisha swali funge, swali wazi na swali la ufuatiliaji",
      "Kuendesha mahojiano mafupi kwa adabu na mpangilio",
    ],
    explanation: [
      "Mahojiano ni mazungumzo ya kuulizana maswali na kujibu kati ya watu wawili au zaidi kwa lengo la kupata habari. Anayeuliza maswali huitwa mhoji, na anayejibu huitwa mhojiwa. Mahojiano hufanyika redioni, kwenye runinga, magazetini, shuleni na hata kazini.",
      "Mhoji makini hujiandaa kabla ya mahojiano. Hutafiti kuhusu mhojiwa, huandika maswali na huamua mpangilio wake. Mahojiano huanza kwa salamu na utambulisho, kisha maswali huulizwa moja baada ya jingine. Mwishoni, mhoji humshukuru mhojiwa.",
      'Maswali ni moyo wa mahojiano. Swali funge hujibiwa kwa neno moja au ndiyo na la, kama "Je, unapenda kilimo?". Swali wazi humpa mhojiwa nafasi ya kueleza, kama "Ulianzaje kilimo cha mboga?". Swali la ufuatiliaji hufuata jibu la mhojiwa ili kupata maelezo zaidi, kama "Umesema ulichimba kisima; nani alikusaidia?".',
      "Mhoji na mhojiwa wote wanahitaji adabu. Mhoji asimkatize mhojiwa, atumie lugha ya heshima na asimlazimishe kujibu swali analoona ni la siri. Mhojiwa naye ajibu kwa ukweli, kwa sauti inayosikika na kwa lugha rahisi.",
    ],
    keyFacts: [
      {
        title: "Mhoji na mhojiwa",
        statement: "Mhoji huuliza maswali; mhojiwa hujibu.",
      },
      {
        title: "Swali wazi",
        statement:
          "Humpa mhojiwa nafasi ya kueleza kwa urefu; ni bora kuliko swali funge.",
      },
      {
        title: "Ufuatiliaji",
        statement: "Swali la ufuatiliaji huchimba zaidi jibu alilotoa mhojiwa.",
      },
    ],
    workedExample: {
      problem:
        'Neema anamwuliza Bi. Atieno, "Ulianzaje kilimo cha mboga?". Ni swali la aina gani?',
      diagram: maswaliTable(false),
      steps: [
        "Je, linaweza kujibiwa kwa ndiyo au la? Hapana.",
        "Linamwacha mhojiwa aeleze kwa urefu.",
      ],
      answer: "Ni swali wazi.",
    },
    commonMistakes: [
      "Kuuliza maswali funge tu, hivyo mhojiwa hapati nafasi ya kueleza",
      "Kumkatiza mhojiwa anapojibu",
      "Kusahau kumshukuru mhojiwa mwishoni mwa mahojiano",
    ],
    realLifeLink:
      "Unaposikia mwanahabari akimhoji mwanariadha redioni, au unapomhoji babu yako kuhusu maisha ya zamani kwa kazi ya shule, unatumia ujuzi huu.",
    diagrams: [mahojianoFlow(false), maswaliTable(false), mahojianoPassage],
  },
  principles: [
    {
      kind: "convention",
      title: "Adabu ya mahojiano",
      statement:
        "Mhoji humsalimu mhojiwa, huuliza kwa heshima, husikiliza na humshukuru mwishoni.",
    },
    {
      kind: "definition",
      title: "Swali wazi",
      statement:
        "Swali wazi hukaribisha maelezo marefu badala ya jibu la neno moja.",
    },
  ],
  questions: [
    vq({
      key: "kis9-mahojiano-1",
      difficulty: "foundation",
      prompt: "Mtu anayeuliza maswali katika mahojiano huitwa nani?",
      answer: mcq(["Mhojiwa", "Mhoji", "Mtazamaji", "Msimamizi"], 1),
      finalAnswer: "Mhoji",
      steps: [
        s("Anayeuliza maswali ni mhoji", "Anayejibu huitwa mhojiwa.", "B1"),
      ],
    }),
    vq({
      key: "kis9-mahojiano-2",
      difficulty: "foundation",
      prompt:
        "Mtu anayejibu maswali katika mahojiano huitwa nani? Andika neno moja.",
      answer: text(["mhojiwa", "Mhojiwa."]),
      finalAnswer: "Mhojiwa",
      steps: [
        s("Anayejibu maswali ni mhojiwa", "Hurejelea mtu anayehojiwa.", "B1"),
      ],
    }),
    vq({
      key: "kis9-mahojiano-3",
      difficulty: "standard",
      prompt: "Soma mahojiano. Ni changamoto gani kubwa aliyoitaja Bi. Atieno?",
      diagram: mahojianoPassage,
      answer: mcq(
        [
          "Ukosefu wa mbegu",
          "Ukosefu wa maji wakati wa kiangazi",
          "Wizi wa mboga",
          "Ukosefu wa soko",
        ],
        1,
      ),
      finalAnswer: "Ukosefu wa maji wakati wa kiangazi",
      steps: [
        s(
          "Bi. Atieno alitaja ukosefu wa maji wakati wa kiangazi",
          "Alisema alichimba kisima kutatua tatizo hilo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mahojiano-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Swali wazi lina sifa gani? Chagua maelezo yanayokosekana.",
      diagram: maswaliTable(true),
      answer: mcq(
        [
          "Hujibiwa kwa ndiyo au la tu",
          "Humpa mhojiwa nafasi ya kueleza kwa urefu",
          "Halihitaji mhojiwa",
          "Hurudia jibu la awali",
        ],
        1,
      ),
      finalAnswer: "Humpa mhojiwa nafasi ya kueleza kwa urefu",
      steps: [
        s(
          "Swali wazi huacha nafasi ya maelezo",
          "Linatofautiana na swali funge.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mahojiano-5",
      difficulty: "standard",
      prompt:
        "Chagua sentensi iliyopangwa vizuri kutoka kwa maneno yaliyo kwenye kadi.",
      diagram: sentenceSim(
        ["Tafadhali,", "unaweza", "kutueleza", "ulianzaje", "biashara", "hii?"],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Unaweza tafadhali, kutueleza biashara ulianzaje hii?",
          "Tafadhali, unaweza kutueleza ulianzaje biashara hii?",
          "Hii biashara ulianzaje, unaweza tafadhali kutueleza?",
          "Kutueleza tafadhali, ulianzaje unaweza hii biashara?",
        ],
        1,
      ),
      finalAnswer: "Tafadhali, unaweza kutueleza ulianzaje biashara hii?",
      steps: [
        s(
          'Swali la heshima huanza na "tafadhali"',
          "Kisha maneno hufuata mpangilio wa kawaida wa sentensi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mahojiano-6",
      difficulty: "advanced",
      prompt:
        'Mhoji akishasikiliza jibu la mhojiwa kisha akauliza, "Umesema ulichimba kisima. Je, ulipata msaada kutoka kwa mtu yeyote?", amefanya hatua ipi kwenye mchoro? Chagua hatua inayokosekana.',
      diagram: mahojianoFlow(true),
      answer: mcq(
        [
          "Kujiandaa",
          "Kusikiliza na kufuatilia",
          "Shukrani na kuhitimisha",
          "Salamu na utambulisho",
        ],
        1,
      ),
      finalAnswer: "Kusikiliza na kufuatilia",
      steps: [
        s(
          "Mhoji amerejelea jibu la mhojiwa",
          "Amesikiliza alichosema kuhusu kisima.",
          "M1",
        ),
        s(
          "Ameuliza swali la ufuatiliaji",
          "Hatua hii ni kusikiliza na kufuatilia.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Maigizo                                                         */
/* ------------------------------------------------------------------ */

const maigizo = makeConcept({
  slug: "k9-maigizo",
  title: "Maigizo",
  summary:
    "Jifunze vipengele vya maigizo, maelekezo ya jukwaani na hatua za kuandaa na kuigiza igizo.",
  lesson: {
    objectives: [
      "Kueleza maana ya maigizo na vipengele vyake",
      "Kutambua maelekezo ya jukwaani na kuyatumia katika uigizaji",
      "Kuandaa na kuigiza igizo fupi la kijamii",
    ],
    explanation: [
      "Maigizo ni sanaa ya kuonyesha matukio kwa vitendo na mazungumzo mbele ya hadhira. Wahusika huigiza majukumu kana kwamba ni watu halisi. Maigizo hutumika kuburudisha, kuelimisha na kuonya jamii kuhusu mambo kama usafi, maji safi, uhifadhi wa mazingira na umoja.",
      "Igizo lina vipengele muhimu. Wahusika ndio wanaoigiza, mandhari ni mahali na wakati wa tukio, na mazungumzo ni maneno wanayosema. Maelekezo ya jukwaani, ambayo mara nyingi huandikwa ndani ya mabano, huonyesha vitendo, hisia na jinsi ya kusema. Vifaa na mavazi huongeza uhalisia, kwa mfano ndoo tupu katika igizo kuhusu uhaba wa maji.",
      'Katika igizo "Maji ya Kijiji", Bi. Mwajuma anainua ndoo tupu kwa hasira. Maelekezo hayo yanatuonyesha hisia zake bila kuhitaji maneno mengi. Mzee Kamau anatikisa kichwa polepole, ishara ya huzuni na uchovu. Mwigizaji mzuri hutumia sauti, uso na mwili ili kuwasilisha hisia hizi.',
      "Kuandaa igizo kuna hatua zake. Kwanza chagua mada, kisha andika hati, gawa wahusika, fanya mazoezi na hatimaye igiza mbele ya hadhira. Mazoezi ni muhimu kwa sababu huwasaidia waigizaji kukariri maneno, kujiamini na kushirikiana vizuri.",
    ],
    keyFacts: [
      {
        title: "Maigizo",
        statement:
          "Sanaa ya kuonyesha matukio kwa vitendo na mazungumzo mbele ya hadhira.",
      },
      {
        title: "Maelekezo ya jukwaani",
        statement: "Huandikwa ndani ya mabano na huonyesha vitendo na hisia.",
      },
      { title: "Hatua", statement: "Mada, hati, wahusika, mazoezi, uigizaji." },
    ],
    workedExample: {
      problem:
        'Katika igizo "Maji ya Kijiji", maelekezo "(Akiinua ndoo tupu kwa hasira)" yanaonyesha nini kuhusu Bi. Mwajuma?',
      diagram: igizoPassage,
      steps: [
        "Maelekezo haya yako ndani ya mabano, hivyo ni maelekezo ya jukwaani.",
        'Yanataja neno "hasira" na kitendo cha kuinua ndoo tupu.',
        "Hii inaonyesha kwamba amekasirika kwa sababu ya ukosefu wa maji.",
      ],
      answer: "Anaonyesha hasira kwa sababu ya ukosefu wa maji.",
    },
    commonMistakes: [
      "Kusoma maelekezo ya jukwaani kwa sauti kana kwamba ni sehemu ya mazungumzo",
      "Kuigiza bila mazoezi, hivyo kusahau maneno",
      "Kuongea kwa sauti ya chini isiyosikika kwa hadhira",
    ],
    realLifeLink:
      "Maigizo hutumiwa katika tamasha za muziki na drama za shule, na katika kampeni za afya na usafi mitaani na vijijini.",
    diagrams: [vipengeleIgizoTable(false), andaaIgizoFlow(false), igizoPassage],
  },
  principles: [
    {
      kind: "definition",
      title: "Maelekezo ya jukwaani",
      statement:
        "Ni maneno ya mabano yanayoonyesha vitendo, hisia na jinsi ya kusema.",
    },
    {
      kind: "convention",
      title: "Hatua za igizo",
      statement: "Mada, hati, wahusika, mazoezi na uigizaji.",
    },
  ],
  questions: [
    vq({
      key: "kis9-maigizo-1",
      difficulty: "foundation",
      prompt: "Maigizo ni nini?",
      answer: mcq(
        [
          "Kuandika barua ndefu",
          "Kuonyesha matukio kwa vitendo na mazungumzo mbele ya hadhira",
          "Kusoma kimya kimya",
          "Kuhesabu namba",
        ],
        1,
      ),
      finalAnswer:
        "Kuonyesha matukio kwa vitendo na mazungumzo mbele ya hadhira",
      steps: [
        s(
          "Maigizo ni sanaa ya kuonyesha matukio",
          "Wahusika huigiza majukumu mbele ya watu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-maigizo-2",
      difficulty: "foundation",
      prompt: "Maneno yaliyo ndani ya mabano katika igizo huonyesha nini?",
      answer: mcq(
        [
          "Jina la mwandishi",
          "Vitendo na hisia za mhusika",
          "Idadi ya wahusika",
          "Kichwa cha igizo",
        ],
        1,
      ),
      finalAnswer: "Vitendo na hisia za mhusika",
      steps: [
        s(
          "Ni maelekezo ya jukwaani",
          "Huonyesha jinsi mhusika anavyotenda na kuhisi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-maigizo-3",
      difficulty: "standard",
      prompt:
        "Soma igizo. Ni nani alipendekeza kila familia ichange pesa kununua mabomba mapya?",
      diagram: igizoPassage,
      answer: mcq(
        ["Mzee Kamau", "Bi. Mwajuma", "Baraka", "Mwenyekiti Ochieng"],
        2,
      ),
      finalAnswer: "Baraka",
      steps: [
        s(
          "Baraka alipendekeza kuchanga pesa",
          "Alisema kila familia ichange ili wanunue mabomba mapya.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-maigizo-4",
      difficulty: "standard",
      prompt:
        "Katika igizo, Bi. Mwajuma anainua ndoo tupu. Maelekezo hayo yanaonyesha hisia gani?",
      diagram: igizoPassage,
      answer: mcq(["Furaha", "Hasira", "Hofu", "Kicheko"], 1),
      finalAnswer: "Hasira",
      steps: [
        s(
          'Maelekezo yanasema "kwa hasira"',
          "Anakasirika kwa sababu ya ukosefu wa maji.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-maigizo-5",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha hatua za kuandaa igizo. Hatua inayokosekana ni ipi?",
      diagram: andaaIgizoFlow(true),
      answer: mcq(
        ["Mazoezi", "Kuvunja jukwaa", "Kuandika mtihani", "Kuuza tikiti"],
        0,
      ),
      finalAnswer: "Mazoezi",
      steps: [
        s(
          "Mazoezi hufanywa baada ya kugawa wahusika na kabla ya uigizaji",
          "Waigizaji hukariri maneno na kuboresha vitendo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-maigizo-6",
      difficulty: "advanced",
      prompt:
        'Soma igizo "Maji ya Kijiji". Ni funzo gani kuu la igizo hili, na kauli ipi inaliunga mkono?',
      diagram: igizoPassage,
      answer: mcq(
        [
          'Maji ni ghali; "Bomba lilipasuka"',
          'Umoja wa wanajamii hutatua matatizo; "Umoja ni nguvu!"',
          'Watoto wasichelewe shuleni; "Wanachelewa shuleni"',
          'Viongozi wana makosa; "Hakuna aliyelitengeneza"',
        ],
        1,
      ),
      finalAnswer: 'Umoja wa wanajamii hutatua matatizo; "Umoja ni nguvu!"',
      steps: [
        s(
          "Wanakijiji wanakubaliana kuchanga na kuunda kamati",
          "Wanashirikiana kutatua tatizo la maji.",
          "M1",
        ),
        s(
          'Bi. Mwajuma anasema "Umoja ni nguvu!"',
          "Kauli hii inasisitiza funzo la umoja.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Vitanza ndimi na semi                                           */
/* ------------------------------------------------------------------ */

const vitanzaSemi = makeConcept({
  slug: "k9-vitanza-ndimi-semi",
  title: "Vitanza ndimi na semi",
  summary:
    "Tamka vitanza ndimi kwa ufasaha na uelewe maana na matumizi ya methali, nahau na tashbihi.",
  lesson: {
    objectives: [
      "Kutamka vitanza ndimi kwa ufasaha",
      "Kueleza maana ya methali, nahau na tashbihi",
      "Kutumia semi katika sentensi na mazungumzo",
    ],
    explanation: [
      'Kitanza ndimi ni sentensi au kifungu cha maneno yenye sauti zinazokaribiana, ambacho ni kigumu kutamka haraka bila kukosea. Kina dhima ya kuburudisha na kuzoeza ulimi matamshi sahihi. Mfano ni "Shangazi Shani alishona shuka ya shabaha". Kuvitamka polepole kwanza kisha haraka hukusaidia kuvizoea.',
      'Semi ni maneno ya kisanaa yanayotumika kuwasilisha ujumbe kwa ufupi na kwa kuvutia. Tanzu zake ni methali, nahau, tashbihi na misemo. Methali ni msemo mfupi wenye hekima, kama "Chovya chovya humaliza buyu la asali". Nahau ni kauli ambayo maana yake si ile ya maneno yenyewe, kama "kupiga moyo konde" ambayo ina maana ya kujitia ujasiri.',
      'Tashbihi ni semi inayolinganisha vitu viwili kwa kutumia neno "kama", "mithili ya" au "ja". Mfano ni "mkali kama simba". Semi hizi huupamba mtindo wa mzungumzaji na kufanya ujumbe uwe na nguvu zaidi. Hutumika katika hotuba, hadithi, mazungumzo ya kila siku na mashairi.',
      "Katika jamii za Kenya, babu na bibi hutumia semi kuwafunza vijana. Wakati wa hadithi chini ya mti, wasimulizi hutumia nahau na methali kuongeza ladha ya masimulizi. Unapojifunza semi, jizoeze kuziandika na kuzitumia kwenye sentensi zako mwenyewe.",
    ],
    keyFacts: [
      {
        title: "Kitanza ndimi",
        statement:
          "Kifungu cha maneno chenye sauti zinazokaribiana, kigumu kutamka haraka.",
      },
      {
        title: "Nahau",
        statement: "Kauli yenye maana tofauti na maneno yake halisi.",
      },
      {
        title: "Tashbihi",
        statement: 'Ulinganisho unaotumia "kama", "mithili ya" au "ja".',
      },
    ],
    workedExample: {
      problem: '"Mkali kama simba" ni aina gani ya semi?',
      diagram: semiTable,
      steps: [
        "Tazama kama inalinganisha vitu viwili: mtu na simba.",
        'Inatumia neno "kama".',
      ],
      answer: "Ni tashbihi.",
    },
    commonMistakes: [
      "Kuchukua maana halisi ya nahau badala ya maana yake ya mfano",
      "Kuchanganya methali na nahau",
      "Kutamka kitanza ndimi haraka mno bila kuzingatia sauti",
    ],
    realLifeLink:
      "Utaisikia methali na nahau katika hotuba za viongozi, nyimbo na hadithi za babu na bibi, na kwenye mitihani ya Kiswahili.",
    diagrams: [
      vitanzaTable(false),
      semiTable,
      img(
        LANG_IMG.storyteller,
        "Bibi akisimulia hadithi chini ya mti",
        "Wasimulizi hutumia semi kuongeza ladha ya hadithi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nahau",
      statement:
        "Nahau ni kauli ambayo maana yake ni tofauti na maana ya maneno yake halisi.",
    },
    {
      kind: "definition",
      title: "Tashbihi",
      statement:
        'Tashbihi hulinganisha vitu viwili kwa kutumia "kama", "mithili ya" au "ja".',
    },
  ],
  questions: [
    vq({
      key: "kis9-vitanza-1",
      difficulty: "foundation",
      prompt: "Kitanza ndimi ni nini?",
      answer: mcq(
        [
          "Kifungu cha maneno chenye sauti zinazokaribiana kinachokuwa kigumu kutamka haraka",
          "Wimbo wa harusi",
          "Barua ya kirafiki",
          "Orodha ya majina",
        ],
        0,
      ),
      finalAnswer:
        "Kifungu cha maneno chenye sauti zinazokaribiana kinachokuwa kigumu kutamka haraka",
      steps: [
        s(
          "Kitanza ndimi huchanganya sauti zinazokaribiana",
          "Humsaidia mtu kuzoea matamshi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-vitanza-2",
      difficulty: "foundation",
      prompt: 'Nahau "kupiga moyo konde" ina maana gani?',
      answer: mcq(["Kuogopa", "Kujitia ujasiri", "Kulala", "Kukimbia"], 1),
      finalAnswer: "Kujitia ujasiri",
      steps: [
        s(
          "Kupiga moyo konde ni kujitia ujasiri",
          "Mtu hukabili jambo gumu bila hofu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-vitanza-3",
      difficulty: "standard",
      prompt:
        'Tazama jedwali. Kitanza ndimi "Shangazi Shani alishona shuka ya shabaha" kinazoeza sauti gani?',
      diagram: vitanzaTable(true),
      answer: mcq(["k", "p", "sh", "m na n"], 2),
      finalAnswer: "sh",
      steps: [
        s(
          'Maneno mengi yanaanza na "sh"',
          'Shangazi, Shani, alishona, shuka na shabaha yote yana "sh".',
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-vitanza-4",
      difficulty: "standard",
      prompt:
        "Chagua methali iliyopangwa vizuri kutoka kwa maneno yaliyo kwenye kadi.",
      diagram: sentenceSim(["Haraka", "haraka", "haina", "baraka."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Haina haraka haraka baraka.",
          "Haraka haraka haina baraka.",
          "Baraka haraka haina haraka.",
          "Haraka baraka haraka haina.",
        ],
        1,
      ),
      finalAnswer: "Haraka haraka haina baraka.",
      steps: [
        s(
          'Methali sahihi ni "Haraka haraka haina baraka"',
          "Inatuonya tusifanye mambo kwa pupa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-vitanza-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi iliyo na tashbihi?",
      answer: mcq(
        [
          "Mwalimu alipiga moyo konde.",
          "Haraka haraka haina baraka.",
          "Juma ni mwepesi kama upepo.",
          "Kuku wa Kaka alikula kokwa kali.",
        ],
        2,
      ),
      finalAnswer: "Juma ni mwepesi kama upepo.",
      steps: [
        s(
          'Sentensi hii inalinganisha Juma na upepo kwa kutumia "kama"',
          "Hiyo ndiyo tashbihi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-vitanza-6",
      difficulty: "advanced",
      prompt:
        'Sentensi ipi inatumia nahau "kuvunja moyo" kwa usahihi? Tazama jedwali kwa maana yake.',
      diagram: semiTable,
      answer: mcq(
        [
          "Matokeo mabaya yalimvunja moyo Tabu, akataka kuacha masomo.",
          "Mvulana alivunja moyo wa chungwa.",
          "Baba alivunja moyo wa nyumba.",
          "Mwalimu alivunja moyo wa kitabu.",
        ],
        0,
      ),
      finalAnswer:
        "Matokeo mabaya yalimvunja moyo Tabu, akataka kuacha masomo.",
      steps: [
        s(
          "Kuvunja moyo kunamaanisha kukatisha tamaa",
          "Sentensi sahihi inaonyesha mtu aliyekatishwa tamaa.",
          "M1",
        ),
        s(
          "Sentensi ya kwanza inalingana na maana hiyo",
          "Matokeo mabaya yalimkatisha Tabu tamaa.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kusikiliza9: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "kuzungumza-hadharani",
      title: "Kuzungumza hadharani",
      description: "Hotuba ya kushawishi na mahojiano kwa adabu na mpangilio.",
      concepts: [hotuba, mahojiano],
    },
    {
      slug: "fasihi-simulizi",
      title: "Fasihi simulizi",
      description: "Maigizo, vitanza ndimi na semi za Kiswahili.",
      concepts: [maigizo, vitanzaSemi],
    },
  ],
};
