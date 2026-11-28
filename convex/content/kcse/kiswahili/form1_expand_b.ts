import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 Kiswahili — expansion B.
 * Fasihi simulizi (ushairi, tamthilia, hotuba), ufahamu wa kusoma,
 * maandishi (insha ya Kusisimua, barua fupi ya kirafiki), usahihi wa
 * matamshi na msamiati, na usemi na mawasiliano. */

const ushairi = makeConcept({
  slug: "ushairi-wa-mashairi",
  title: "Ushairi na mashairi",
  summary:
    "Tambua vipengele vya ushairi: mshororo, kifungu, vina, silabi na aina za mashairi.",
  lesson: {
    objectives: [
      "Kufafanua ushairi na vipengele vyake",
      "Kutofautisha mshororo, kifungu na vina",
      "Kutambua tofauti kati ya ushairi wa jadi na wa kisasa",
    ],
    explanation: [
      "Ushairi ni aina ya fasihi inayotumia lugha ya kishairi yenye mapigo, vina na hisia. Mshairi hupangwa katika mishororo (mistari) na vifungu (mistari inayofanana). Mshororo ni mstari mmoja wa shairi; kifungu ni kikundi cha mishororo kinachofanana.",
      "Vina ni silabi zinazorudiwa mwishoni mwa mishororo na hufanya ushairi usomeke kwa mpigo. Silabi ni kipande cha neno chenye irabu moja. Ushairi wa jadi hutumia mpangilio mkali wa silabi na vina; ushairi wa kisasa una mpangilio huru zaidi lakini bado una hisia na vina.",
      "Aina za ushairi ni nyimbo, mashairi ya mapenzi, ya shujaa, ya dini na ya kisasa. Ushairi hutumiwa kuhimiza, kufundisha na kufurahisha — mashairi ya jadi yanahifadhi utamaduni wetu.",
    ],
    keyFacts: [
      {
        title: "Mshororo",
        statement: "Mstari mmoja wa shairi.",
      },
      {
        title: "Kifungu",
        statement: "Kikundi cha mishororo kinachofanana.",
      },
      {
        title: "Vina",
        statement: "Silabi zinazorudiwa mwishoni mwa mishororo.",
      },
      {
        title: "Ushairi wa jadi vs kisasa",
        statement: "Jadi: mpangilio mkali; kisasa: mpangilio huru zaidi.",
      },
    ],
    workedExample: {
      problem: "Shairi lina mistari minne inayofanana. Ni nini kinachoitwa?",
      steps: [
        "Mistari inayofanana huitwa mishororo.",
        "Kikundi cha mishororo huitwa kifungu.",
      ],
      answer: "Kifungu",
    },
    commonMistakes: [
      "Kuchanganya mshororo na kifungu",
      "Kudhani ushairi wote lazima uwe na vina",
      "Kusahau kuwa ushairi hutumia lugha ya kishairi",
    ],
    realLifeLink:
      "Mashairi husomwa shuleni, hutumiwa katika matangazo na pia kwa burudani — nyimbo za jadi ni sehemu ya utamaduni wetu.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ushairi",
      statement:
        "Fasihi inayotumia lugha ya kishairi yenye mapigo, vina na hisia.",
    },
    {
      kind: "definition",
      title: "Mshororo na kifungu",
      statement: "Mshororo ni mstari; kifungu ni kikundi cha mishororo.",
    },
  ],
  questions: [
    q1(
      "kckis-b-ush-01",
      "foundation",
      "Mstari mmoja wa shairi huitwa:",
      mcq(["kifungu", "mshororo", "ubeti", "mstari mkuu"], 1),
      "mshororo",
      ["Mshororo ni mstari mmoja wa shairi."],
    ),
    q1(
      "kckis-b-ush-02",
      "foundation",
      "Kikundi cha mishororo kinachofanana huitwa:",
      mcq(["mshororo", "kifungu", "ubeti", "mstari"], 1),
      "kifungu",
      ["Kifungu ni kikundi cha mishororo."],
    ),
    q1(
      "kckis-b-ush-03",
      "foundation",
      "Vina ni:",
      mcq(
        [
          "silabi zinazorudiwa mwishoni mwa mishororo",
          "maneno marefu",
          "mistari ndefu",
          "vitu vya ushairi",
        ],
        0,
      ),
      "silabi zinazorudiwa mwishoni mwa mishororo",
      ["Vina ni silabi zinazorudiwa."],
    ),
    q1(
      "kckis-b-ush-04",
      "foundation",
      "Ushairi hutumia lugha:",
      mcq(["ya kawaida", "ya kishairi", "ya kisasa", "ya kale"], 1),
      "ya kishairi",
      ["Ushairi hutumia lugha ya kishairi."],
    ),
    q1(
      "kckis-b-ush-05",
      "standard",
      "Ni ipi ni tofauti kati ya ushairi wa jadi na wa kisasa?",
      mcq(
        [
          "jadi: mpangilio mkali; kisasa: mpangilio huru zaidi",
          "jadi: fupi; kisasa: ndefu",
          "jadi: bila vina; kisasa: na vina",
          "jadi: ya kale; kisasa: ya kisasa",
        ],
        0,
      ),
      "jadi: mpangilio mkali; kisasa: mpangilio huru zaidi",
      ["Jadi ina mpangilio mkali; kisasa ni huru zaidi."],
    ),
    q1(
      "kckis-b-ush-06",
      "standard",
      "Shairi 'Mimi ni mdogo' lina mishororo mitatu. Ni nini kinachoitwa shairi hilo?",
      mcq(["riwaya", "tamthilia", "shairi", "hadithi"], 2),
      "shairi",
      ["Mistari na vina = ushairi."],
    ),
    q1(
      "kckis-b-ush-07",
      "standard",
      "Ni ipi ni sifa ya ushairi wa jadi?",
      mcq(
        [
          "mpangilio huru",
          "mpangilio mkali wa silabi na vina",
          "bila hisia",
          "bila mishororo",
        ],
        1,
      ),
      "mpangilio mkali wa silabi na vina",
      ["Jadi ina mpangilio mkali wa silabi."],
    ),
    q1(
      "kckis-b-ush-08",
      "standard",
      "Shairi lina 'kifungu' cha mishororo minne. Ni nini kinachoitwa 'kifungu'?",
      mcq(
        [
          "mistari minne",
          "kikundi cha mishororo kinachofanana",
          "silabi nne",
          "vina vinne",
        ],
        1,
      ),
      "kikundi cha mishororo kinachofanana",
      ["Kifungu ni kikundi cha mishororo."],
    ),
    bq({
      key: "kckis-b-ush-09",
      difficulty: "standard",
      prompt:
        "Taja vipengele viwili vya ushairi na ufafanuze kila kimoja kwa ufupi.",
      answer: text([
        "mshororo: mstari mmoja wa shairi; vina: silabi zinazorudiwa",
        "kifungu: kikundi cha mishororo; vina: silabi zinazorudiwa",
      ]),
      finalAnswer: "Mshororo = mstari; vina = silabi zinazorudiwa.",
      steps: [
        ["Taja kipengele cha kwanza", "Mshororo au kifungu.", "B1"],
        ["Taja kipengele cha pili", "Vina au silabi.", "A1"],
      ],
    }),
    q1(
      "kckis-b-ush-10",
      "advanced",
      "Shairi la 'Mimi ni mdogo' lina silabi 8 na vina vinavyofanana. Ni aina gani ya ushairi?",
      mcq(["riwaya", "tamthilia", "insha", "ushairi"], 3),
      "ushairi",
      ["Silabi na vina = ushairi."],
    ),
    q1(
      "kckis-b-ush-11",
      "foundation",
      "Ni ipi ni sifa ya ushairi?",
      mcq(
        [
          "hutumia maneno marefu",
          "hutumia lugha ya kishairi na vina",
          "ni hadithi ndefu",
          "ni barua",
        ],
        1,
      ),
      "hutumia lugha ya kishairi na vina",
      ["Ushairi hutumia lugha ya kishairi."],
    ),
    bq({
      key: "kckis-b-ush-12",
      difficulty: "advanced",
      prompt: "Tofautisha ushairi wa jadi na wa kisasa kwa sifa mbili.",
      answer: text([
        "jadi: mpangilio mkali wa silabi, vina, utamaduni; kisasa: mpangilio huru zaidi, hisia, lugha ya kisasa",
        "jadi ni ya kale na mpangilio mkali; kisasa ni huru zaidi",
      ]),
      finalAnswer:
        "Jadi: mpangilio mkali, utamaduni; kisasa: mpangilio huru zaidi, hisia.",
      steps: [
        ["Eleza sifa ya jadi", "Mpangilio mkali, utamaduni.", "B1"],
        ["Eleza sifa ya kisasa", "Mpangilio huru zaidi, hisia.", "A1"],
      ],
    }),
    q1(
      "kckis-b-ush-13",
      "standard",
      "Ni ipi ni aina ya ushairi inayohusu mapenzi?",
      mcq(
        [
          "ushairi wa mapenzi",
          "ushairi wa shujaa",
          "ushairi wa dini",
          "ushairi wa kisasa",
        ],
        0,
      ),
      "ushairi wa mapenzi",
      ["Ushairi wa mapenzi ni aina moja ya ushairi."],
    ),
    bq({
      key: "kckis-b-ush-14",
      difficulty: "standard",
      prompt: "Andika sentensi moja ukielezea sifa ya ushairi.",
      answer: text([
        "Ushairi hutumia lugha ya kishairi yenye vina na hisia",
        "Ushairi ni fasihi ya mistari na vina",
      ]),
      finalAnswer: "Ushairi hutumia lugha ya kishairi yenye vina na hisia.",
      steps: [
        ["Eleza sifa", "Lugha ya kishairi, vina, hisia.", "B1"],
        ["Andika sentensi", "Sentensi kamili na maana.", "A1"],
      ],
    }),
    q1(
      "kckis-b-ush-15",
      "foundation",
      "Ni neno lipi la ushairi linamaanisha 'mstari mmoja'?",
      mcq(["kifungu", "mshororo", "ubeti", "mstari"], 1),
      "mshororo",
      ["Mshororo ni mstari mmoja."],
    ),
    q1(
      "kckis-b-ush-16",
      "advanced",
      "Shairi lina 'kifungu' cha mishororo mitatu. Ni nini kinachoitwa 'kifungu'?",
      mcq(
        [
          "mistari mitatu",
          "kikundi cha mishororo kinachofanana",
          "silabi tatu",
          "vina vitatu",
        ],
        1,
      ),
      "kikundi cha mishororo kinachofanana",
      ["Kifungu ni kikundi cha mishororo."],
    ),
    q1(
      "kckis-b-ush-17",
      "standard",
      "Ushairi hutumiwa kwa:",
      mcq(
        [
          "kuzungumza tu",
          "kuhimiza, kufundisha na kufurahisha",
          "kula tu",
          "kulala tu",
        ],
        1,
      ),
      "kuhimiza, kufundisha na kufurahisha",
      ["Ushairi hutumiwa kwa madhumuni mengi."],
    ),
    bq({
      key: "kckis-b-ush-18",
      difficulty: "advanced",
      prompt:
        "Andika shairi fupi wa mishororo minne ukitumia 'mshororo', 'kifungu' na 'vina' katika sentensi.",
      answer: text([
        "Shairi lina mishororo minne; kila mshororo una vina; vikundi vya mishororo huitwa vifungu",
        "Mishororo ni mistari; vifungu ni vikundi; vina ni silabi zinazorudiwa",
      ]),
      finalAnswer:
        "Mishororo ni mistari, vifungu ni vikundi, vina ni silabi zinazorudiwa.",
      steps: [
        [
          "Tumia 'mshororo' na 'kifungu'",
          "Mishororo ni mistari; vifungu ni vikundi.",
          "B1",
        ],
        ["Tumia 'vina'", "Vina ni silabi zinazorudiwa.", "A1"],
      ],
    }),
    q1(
      "kckis-b-ush-19",
      "foundation",
      "Ni ipi ni sifa ya ushairi wa kisasa?",
      mcq(
        [
          "mpangilio mkali",
          "mpangilio huru zaidi",
          "bila hisia",
          "bila mishororo",
        ],
        1,
      ),
      "mpangilio huru zaidi",
      ["Kisasa ni mpangilio huru zaidi."],
    ),
    q1(
      "kckis-b-ush-20",
      "standard",
      "Ni ipi ni tofauti kati ya 'mshororo' na 'kifungu'?",
      mcq(
        [
          "mshororo ni kikundi, kifungu ni mstari",
          "mshororo ni mstari, kifungu ni kikundi cha mishororo",
          "mshororo ni silabi, kifungu ni neno",
          "mshororo ni neno, kifungu ni sentensi",
        ],
        1,
      ),
      "mshororo ni mstari, kifungu ni kikundi cha mishororo",
      ["Mshororo = mstari; kifungu = kikundi."],
    ),
  ],
});

const tamthilia = makeConcept({
  slug: "tamthilia",
  title: "Tamthilia",
  summary:
    "Tambua sifa za tamthilia: wahusika, mazungumzo, vionjo na hitimisho.",
  lesson: {
    objectives: [
      "Kufafanua tamthilia na vipengele vyake",
      "Kutofautisha tamthilia na hadithi fupi",
      "Kuelewa-Sehemu za tamthilia: utangulizi, matukio, hitimisho",
    ],
    explanation: [
      "Tamthilia ni hadithi inayochezwa kwa jukwaani na ina wahusika, mazungumzo na 'vionjo' (stage directions). Tamthilia hutumia matukio na mazungumzo kuonyesha matukio; huitambuliwa kwa sababu ina mistari ya 'kionjo' yanayosema nani anafanya nini.",
      "Sehemu za tamthilia ni: utangulizi (kuanzisha hadithi na wahusika), matukio (mambo yanayofanyika), na hitimisho (kuhitimisha hadithi). Tamthilia ina wahusika wakuu na wadogo; wahusika wakuu ni wanaozungumza zaidi.",
      "Tamthilia hutofautiana na hadithi fupi kwa sababu tamthilia huchezwa na hadithi fupi husomwa. Tamthilia ina 'vionjo' za stage — kama 'Anaingia' — zinaonyesha wahusika wanafanya nini.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement: "Hadithi inayochezwa kwa jukwaani.",
      },
      {
        title: "Wahusika",
        statement:
          "Watu au viumbe vinavyofanya kitendo — kuna wakuu na wadogo.",
      },
      {
        title: "Vionjo",
        statement: "Maelezo ya stage — 'Anaingia', 'Anataka'.",
      },
      {
        title: "Sehemu",
        statement: "Utangulizi, matukio, hitimisho.",
      },
    ],
    workedExample: {
      problem: "Tamthilia ina mstari 'Anaingia jukwaani'. Hii ni nini?",
      steps: [
        "Hiyo ni 'kionjo' — maelezo ya stage.",
        "Tamthilia hutumia vionjo kuonyesha wahusika wanafanya nini.",
      ],
      answer: "Kionjo (stage direction).",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na hadithi fupi",
      "Kusahau kuwa tamthilia huchezwa, si kusomwa tu",
      "Kusahau kuwa tamthilia ina 'vionjo'",
    ],
    realLifeLink:
      "Tamthilia huchezwa shuleni, kwa burudani na pia kwa masomo — wanafunzi hujifunza kuigiza.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Hadithi inayochezwa kwa jukwaani na ina wahusika, mazungumzo na vionjo.",
    },
    {
      kind: "property",
      title: "Sifa za tamthilia",
      statement: "Huchezwa; ina wahusika, mazungumzo, vionjo na matukio.",
    },
  ],
  questions: [
    q1(
      "kckis-b-tam-01",
      "foundation",
      "Tamthilia ni:",
      mcq(
        [
          "hadithi inayosomwa",
          "hadithi inayochezwa kwa jukwaani",
          "shairi",
          "barua",
        ],
        1,
      ),
      "hadithi inayochezwa kwa jukwaani",
      ["Tamthilia huchezwa kwa jukwaani."],
    ),
    q1(
      "kckis-b-tam-02",
      "foundation",
      "Ni ipi ni sifa ya tamthilia?",
      mcq(
        [
          "ina hadithi ndefu",
          "ina wahusika na mazungumzo",
          "ina mistari tu",
          "ina barua",
        ],
        1,
      ),
      "ina wahusika na mazungumzo",
      ["Tamthilia ina wahusika na mazungumzo."],
    ),
    q1(
      "kckis-b-tam-03",
      "foundation",
      "'Vionjo' ni:",
      mcq(
        ["maelezo ya stage", "maneno ya tamthilia", "wahusika", "mistari"],
        0,
      ),
      "maelezo ya stage",
      ["Vionjo ni maelezo ya stage."],
    ),
    q1(
      "kckis-b-tam-04",
      "standard",
      "Ni ipi ni tofauti kati ya tamthilia na hadithi fupi?",
      mcq(
        [
          "tamthilia husomwa, hadithi fupi huchezwa",
          "tamthilia huchezwa, hadithi fupi husomwa",
          "tamthilia ni ndefu, hadithi fupi ni fupi",
          "tamthilia ni ya kale, hadithi fupi ni ya kisasa",
        ],
        1,
      ),
      "tamthilia huchezwa, hadithi fupi husomwa",
      ["Tamthilia huchezwa; hadithi fupi husomwa."],
    ),
    q1(
      "kckis-b-tam-05",
      "standard",
      "Sehemu gani ya tamthilia huanzisha hadithi?",
      mcq(["matukio", "utangulizi", "hitimisho", "vionjo"], 1),
      "utangulizi",
      ["Utangulizi huanzisha hadithi."],
    ),
    q1(
      "kckis-b-tam-06",
      "standard",
      "Tamthilia ina wahusika:",
      mcq(["moja", "wawili", "wakuu na wadogo", "walio na vyombo"], 2),
      "wakuu na wadogo",
      ["Wahusika ni wakuu na wadogo."],
    ),
    q1(
      "kckis-b-tam-07",
      "standard",
      "Ni ipi ni sifa ya tamthilia?",
      mcq(
        [
          "hutumia sauti tu",
          "hutumia maandishi tu",
          "hutumia mazungumzo na vionjo",
          "hutumia picha tu",
        ],
        2,
      ),
      "hutumia mazungumzo na vionjo",
      ["Tamthilia hutumia mazungumzo na vionjo."],
    ),
    bq({
      key: "kckis-b-tam-08",
      difficulty: "standard",
      prompt:
        "Toa sehemu tatu za tamthilia na ufafanuze kila kimoja kwa ufupi.",
      answer: text([
        "utangulizi: huanzisha hadithi; matukio: mambo yanayofanyika; hitimisho: kuhitimisha hadithi",
        "utangulizi, matukio, hitimisho",
      ]),
      finalAnswer: "Utangulizi, matukio, hitimisho.",
      steps: [
        ["Taja sehemu za kwanza", "Utangulizi na matukio.", "B1"],
        ["Taja sehemu ya mwisho", "Hitimisho.", "A1"],
      ],
    }),
    q1(
      "kckis-b-tam-09",
      "advanced",
      "Tamthilia 'Anaingia' ni:",
      mcq(["mazungumzo", "kionjo", "utani", "maneno"], 1),
      "kionjo",
      ["'Anaingia' ni kionjo — maelezo ya stage."],
    ),
    q1(
      "kckis-b-tam-10",
      "foundation",
      "Tamthilia hutumiwa kwa:",
      mcq(["kusoma tu", "kuchezwa", "kuandika tu", "kuimba tu"], 1),
      "kuchezwa",
      ["Tamthilia huchezwa kwa jukwaani."],
    ),
    q1(
      "kckis-b-tam-11",
      "standard",
      "Ni ipi ni sifa ya wahusika katika tamthilia?",
      mcq(
        ["ni watu halisi", "ni wanyama", "ni wakuu na wadogo", "ni miungu"],
        2,
      ),
      "ni wakuu na wadogo",
      ["Wahusika ni wakuu na wadogo."],
    ),
    bq({
      key: "kckis-b-tam-12",
      difficulty: "advanced",
      prompt: "Tofautisha tamthilia na hadithi fupi kwa sifa mbili.",
      answer: text([
        "tamthilia huchezwa na ina vionjo; hadithi fupi husomwa na haina vionjo",
        "tamthilia ni ya jukwaani; hadithi fupi ni ya kusoma",
      ]),
      finalAnswer: "Tamthilia huchezwa na ina vionjo; hadithi fupi husomwa.",
      steps: [
        ["Eleza tamthilia", "Huchezwa, ina vionjo.", "B1"],
        ["Eleza hadithi fupi", "Husomwa, haina vionjo.", "A1"],
      ],
    }),
    q1(
      "kckis-b-tam-13",
      "foundation",
      "Ni ipi ni sifa ya tamthilia?",
      mcq(
        [
          "ina mistari ya shairi",
          "ina mazungumzo na vionjo",
          "ina barua",
          "ina hotuba",
        ],
        1,
      ),
      "ina mazungumzo na vionjo",
      ["Tamthilia ina mazungumzo na vionjo."],
    ),
    q1(
      "kckis-b-tam-14",
      "standard",
      "Sehemu gani ya tamthilia huanzisha wahusika?",
      mcq(["hitimisho", "utangulizi", "matukio", "vionjo"], 1),
      "utangulizi",
      ["Utangulizi huanzisha wahusika."],
    ),
    bq({
      key: "kckis-b-tam-15",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi moja ukitumia 'kionjo' (stage direction) kwenye tamthilia.",
      answer: text([
        "Anaingia jukwaani",
        "Anataka kutoka nje",
        "Anaangalia jukwaani",
      ]),
      finalAnswer: "Mfano: 'Anaingia jukwaani.'",
      steps: [
        ["Tumia 'kionjo'", "Maelezo ya stage.", "B1"],
        ["Andika sentensi", "Sentensi kamili.", "A1"],
      ],
    }),
    q1(
      "kckis-b-tam-16",
      "standard",
      "Tamthilia ina:",
      mcq(
        [
          "mshororo na vina",
          "wahusika, mazungumzo na vionjo",
          "barua na hotuba",
          "ngano na methali",
        ],
        1,
      ),
      "wahusika, mazungumzo na vionjo",
      ["Tamthilia ina wahusika, mazungumzo na vionjo."],
    ),
  ],
});

const hotuba = makeConcept({
  slug: "hotuba",
  title: "Hotuba",
  summary: "Kuelewa hotuba: vipengele vyake, mpangilio na madhumuni yake.",
  lesson: {
    objectives: [
      "Kufafanua hotuba na vipengele vyake",
      "Kuelewa mpangilio wa hotuba: utangulizi, mwili, hitimisho",
      "Kujua hotuba ya rasmi na ya kirafiki",
    ],
    explanation: [
      "Hotuba ni mazungumzo yanayotolewa hadharani kwa lengo maalum — kuhimiza, kufundisha, kusherehekea au kuonya. Hotuba ina sehemu tatu: utangulizi (kusalimu na kuanzisha mada), mwili (maudhui na hoja), na hitimisho (muhtasari na shukrani).",
      "Hotuba ya rasmi hutumia lugha rasmi na ina mpangilio maalum — huanza na salamu ('Ndugu...' au 'Hadhira honoured'), mwili wa hoja, na hitimisho ('Asante'). Hotuba ya kirafiki ni ya kawaida zaidi na hutumia lugha ya kirafiki.",
      "Sifa za hotuba njema ni sauti iliyoeleweka, mwili unaotumika vizuri, hoja zinazoeleweka na kusikiliza kwa makini. Hotuba hutumika kwenye harusi, mazishi, mitihani, mikutano na matamasha.",
    ],
    keyFacts: [
      {
        title: "Hotuba",
        statement: "Mazungumzo yanayotolewa hadharani kwa lengo maalum.",
      },
      {
        title: "Sehemu",
        statement: "Utangulizi, mwili, hitimisho.",
      },
      {
        title: "Aina",
        statement: "Rasmi (lugha rasmi) na kirafiki (lugha ya kirafiki).",
      },
      {
        title: "Sifa",
        statement: "Sauti iliyoeleweka, mwili, hoja zilizoeleweka.",
      },
    ],
    workedExample: {
      problem: "Hotuba huanza na 'Ndugu...' — ni hotuba gani?",
      steps: [
        "'Ndugu...' ni salamu ya rasmi.",
        "Hotuba ya rasmi hutumia salamu za rasmi.",
      ],
      answer: "Hotuba ya rasmi.",
    },
    commonMistakes: [
      "Kusahau sehemu za hotuba: utangulizi, mwili, hitimisho",
      "Kuchanganya hotuba ya rasmi na ya kirafiki",
      "Kutoa hotuba bila kusikiliza hadhira",
    ],
    realLifeLink:
      "Hotuba hutumika kwenye harusi, mazishi, mitihani, mikutano — kila mahali unapohutubia, hotuba ni muhimu.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hotuba",
      statement: "Mazungumzo yanayotolewa hadharani kwa lengo maalum.",
    },
    {
      kind: "convention",
      title: "Mpangilio wa hotuba",
      statement: "Utangulizi, mwili, hitimisho.",
    },
  ],
  questions: [
    q1(
      "kckis-b-hot-01",
      "foundation",
      "Hotuba ni:",
      mcq(
        [
          "hadithi fupi",
          "mazungumzo yanayotolewa hadharani",
          "shairi",
          "barua",
        ],
        1,
      ),
      "mazungumzo yanayotolewa hadharani",
      ["Hotuba hutolewa hadharani."],
    ),
    q1(
      "kckis-b-hot-02",
      "foundation",
      "Sehemu gani ya hotuba huanza na kusalimu?",
      mcq(["mwili", "utangulizi", "hitimisho", "vionjo"], 1),
      "utangulizi",
      ["Utangulizi huanza na kusalimu."],
    ),
    q1(
      "kckis-b-hot-03",
      "foundation",
      "Ni ipi ni sifa ya hotuba ya rasmi?",
      mcq(
        [
          "lugha ya kirafiki",
          "lugha rasmi",
          "lugha ya mitaani",
          "lugha ya mizaha",
        ],
        1,
      ),
      "lugha rasmi",
      ["Hotuba ya rasmi hutumia lugha rasmi."],
    ),
    q1(
      "kckis-b-hot-04",
      "standard",
      "Sehemu gani ya hotuba huleta maudhui na hoja?",
      mcq(["utangulizi", "mwili", "hitimisho", "salamu"], 1),
      "mwili",
      ["Mwili huleta maudhui na hoja."],
    ),
    q1(
      "kckis-b-hot-05",
      "standard",
      "Hotuba ya rasmi hutumia:",
      mcq(
        [
          "lugha ya kirafiki",
          "lugha rasmi",
          "lugha ya mitaani",
          "lugha ya mizaha",
        ],
        1,
      ),
      "lugha rasmi",
      ["Hotuba ya rasmi hutumia lugha rasmi."],
    ),
    q1(
      "kckis-b-hot-06",
      "standard",
      "Ni ipi ni sifa ya hotuba njema?",
      mcq(
        [
          "sauti isiyoeleweka",
          "sauti iliyoeleweka na mwili",
          "bila kusikiliza",
          "bila maudhui",
        ],
        1,
      ),
      "sauti iliyoeleweka na mwili",
      ["Sauti iliyoeleweka na mwili ni sifa."],
    ),
    q1(
      "kckis-b-hot-07",
      "foundation",
      "Hotuba hutumika kwenye:",
      mcq(
        [
          "mitihani, mikutano, harusi, mazishi",
          "kusoma tu",
          "kuandika tu",
          "kulala tu",
        ],
        0,
      ),
      "mitihani, mikutano, harusi, mazishi",
      ["Hotuba hutumika kwenye matukio mengi."],
    ),
    bq({
      key: "kckis-b-hot-08",
      difficulty: "standard",
      prompt: "Toa sehemu tatu za hotuba na ufafanuze kila kimoja kwa ufupi.",
      answer: text([
        "utangulizi: kusalimu na kuanzisha mada; mwili: maudhui na hoja; hitimisho: muhtasari na shukrani",
        "utangulizi, mwili, hitimisho",
      ]),
      finalAnswer: "Utangulizi, mwili, hitimisho.",
      steps: [
        ["Taja sehemu za kwanza", "Utangulizi na mwili.", "B1"],
        ["Taja sehemu ya mwisho", "Hitimisho.", "A1"],
      ],
    }),
    q1(
      "kckis-b-hot-09",
      "advanced",
      "Hotuba 'Ndugu...' ni:",
      mcq(["kirafiki", "rasmi", "mitaani", "mizaha"], 1),
      "rasmi",
      ["'Ndugu...' ni salamu ya rasmi."],
    ),
    q1(
      "kckis-b-hot-10",
      "foundation",
      "Hotuba huanza na:",
      mcq(["hitimisho", "utangulizi", "mwili", "salamu"], 1),
      "utangulizi",
      ["Hotuba huanza na utangulizi."],
    ),
    q1(
      "kckis-b-hot-11",
      "standard",
      "Ni ipi ni sifa ya hotuba?",
      mcq(
        [
          "hutumia sauti tu",
          "hutumia mwili na sauti",
          "hutumia maandishi tu",
          "hutumia picha tu",
        ],
        1,
      ),
      "hutumia mwili na sauti",
      ["Hotuba hutumia mwili na sauti."],
    ),
    bq({
      key: "kckis-b-hot-12",
      difficulty: "advanced",
      prompt: "Tofautisha hotuba ya rasmi na ya kirafiki kwa lugha.",
      answer: text([
        "rasmi: lugha rasmi; kirafiki: lugha ya kirafiki",
        "rasmi ni rasmi; kirafiki ni ya kirafiki",
      ]),
      finalAnswer: "Rasmi: lugha rasmi; kirafiki: lugha ya kirafiki.",
      steps: [
        ["Eleza rasmi", "Lugha rasmi.", "B1"],
        ["Eleza kirafiki", "Lugha ya kirafiki.", "A1"],
      ],
    }),
  ],
});

const ufahamuWaMaswali = makeConcept({
  slug: "ufahamu-wa-maswali",
  title: "Ufahamu wa kusoma na maswali",
  summary:
    "Jifunze kujibu maswali ya ufahamu kwa usahihi: kusoma kwa makini, kutambua hoja na majibu sahihi.",
  lesson: {
    objectives: [
      "Kusoma maandishi kwa makini",
      "Kuelewa hoja kuu na mawazo muhimu",
      "Kujibu maswali ya ufahamu kwa usahihi",
    ],
    explanation: [
      "Ufahamu wa kusoma ni uwezo wa kuelewa unachosoma. Unaposoma maandishi, uliza: ni nini mada? Nani wahusika? Nini hoja kuu? Nini matokeo?",
      "Maswali ya ufahamu yana aina: maswali ya 'nini' (huhitaji jibu la moja kwa moja), 'kwa nini' (huhitaji sababu), 'je' (huhitaji maoni), 'vipi' (huhitaji njia). Maswali ya ufahamu yanahitaji kusoma maandishi kwa makini na kutafuta majibu.",
      "Kujibu maswali ya ufahamu: soma swali kwanza, kisha tafuta jibu kwenye maandishi. Usijibu kwa makadirio — jibu lazima litoke kwenye maandishi. Maswali ya 'kwa nini' yanahitaji kuelewa sababu, siyo tu matukio.",
    ],
    keyFacts: [
      {
        title: "Ufahamu",
        statement: "Uwezo wa kuelewa unachosoma.",
      },
      {
        title: "Maswali ya ufahamu",
        statement: "Maswali ya 'nini', 'kwa nini', 'je', 'vipi'.",
      },
      {
        title: "Jibu sahihi",
        statement: "Lazima litoke kwenye maandishi — si makadirio.",
      },
    ],
    workedExample: {
      problem:
        "Maandishi: 'Kamau alifanya bidii masomoni na akafaulu mtihani.' Swali: 'Kamau alifanya nini?'",
      steps: [
        "Soma maandishi kwa makini.",
        "Kamau alifanya bidii masomoni na akafaulu — hizo ndizo alizofanya.",
      ],
      answer: "Alifanya bidii masomoni na akafaulu.",
    },
    commonMistakes: [
      "Kujibu kwa makadirio badala ya kusoma maandishi",
      "Kusahau kusoma swali kwanza",
      "Kuchanganya 'nini' na 'kwa nini'",
    ],
    realLifeLink:
      "Ufahamu unakusaidia kila mahali — masomo, mitihani, barua, taarifa na habari.",
  },
  principles: [
    {
      kind: "principle",
      title: "Ufahamu",
      statement: "Jibu la swali lazima litoke kwenye maandishi — si makadirio.",
    },
    {
      kind: "definition",
      title: "Maswali ya ufahamu",
      statement: "Maswali yanayohitaji kusoma maandishi na kujibu kwa usahihi.",
    },
  ],
  questions: [
    q1(
      "kckis-b-uaf-01",
      "foundation",
      "Ufahamu wa kusoma ni:",
      mcq(
        ["kusoma maneno tu", "kuelewa unachosoma", "kuandika tu", "kuimba tu"],
        1,
      ),
      "kuelewa unachosoma",
      ["Ufahamu ni kuelewa."],
    ),
    q1(
      "kckis-b-uaf-02",
      "foundation",
      "Unapaswa kufanya nini kwanza unapojibu swali la ufahamu?",
      mcq(["kuandika", "kusoma swali", "kufikiria", "kuchora"], 1),
      "kusoma swali",
      ["Soma swali kwanza."],
    ),
    q1(
      "kckis-b-uaf-03",
      "foundation",
      "Jibu la swali la ufahamu lazima:",
      mcq(
        [
          "litoke kwenye maandishi",
          "liwe makadirio",
          "liwe fupi",
          "liwe ndefu",
        ],
        0,
      ),
      "litoke kwenye maandishi",
      ["Jibu lazima litoke kwenye maandishi."],
    ),
    q1(
      "kckis-b-uaf-04",
      "standard",
      "Maandishi: 'Amina alikwenda shambani na kupanda mbegu.' Swali: 'Amina alifanya nini?'",
      mcq(
        [
          "Alikwenda sokoni",
          "Alienda shambani na kupanda mbegu",
          "Alipanda miti",
          "Alisoma kitabu",
        ],
        1,
      ),
      "Alienda shambani na kupanda mbegu",
      ["Jibu litoke kwenye maandishi."],
    ),
    q1(
      "kckis-b-uaf-05",
      "standard",
      "Swali la 'kwa nini' linahitaji:",
      mcq(["jibu la moja kwa moja", "sababu", "maoni", "mwandiko"], 1),
      "sababu",
      ["'Kwa nini' linahitaji sababu."],
    ),
    q1(
      "kckis-b-uaf-06",
      "standard",
      "Swali la 'nini' linahitaji:",
      mcq(["sababu", "jibu la moja kwa moja", "maoni", "mwandiko"], 1),
      "jibu la moja kwa moja",
      ["'Nini' linahitaji jibu la moja kwa moja."],
    ),
    q1(
      "kckis-b-uaf-07",
      "standard",
      "Unapaswa kufanya nini unapojibu swali la ufahamu?",
      mcq(
        [
          "kuandika haraka",
          "kusoma maandishi na kutafuta jibu",
          "kufikiria tu",
          "kuchora tu",
        ],
        1,
      ),
      "kusoma maandishi na kutafuta jibu",
      ["Soma maandishi na kutafuta jibu."],
    ),
    q1(
      "kckis-b-uaf-08",
      "advanced",
      "Maandishi: 'Juma alifanya kazi kwa bidii na akapata mshahara.' Swali: 'Kwa nini Juma alifanya kazi kwa bidii?'",
      mcq(
        [
          "Kwa sababu alitaka kupumzika",
          "Kwa sababu alitaka kupata mshahara",
          "Kwa sababu alitaka kulala",
          "Kwa sababu alitaka kucheza",
        ],
        1,
      ),
      "Kwa sababu alitaka kupata mshahara",
      ["Sababu ni kupata mshahara."],
    ),
    bq({
      key: "kckis-b-uaf-09",
      difficulty: "standard",
      prompt:
        "Maandishi: 'Mti ulitoa matunda na kivuli. Matunda yalilisha na kivuli kilifaa.' Swali: 'Mti ulitoa nini?'",
      answer: text(["matunda na kivuli", "matunda", "kivuli"]),
      finalAnswer: "Matunda na kivuli.",
      steps: [
        ["Soma maandishi", "Mti ulitoa matunda na kivuli.", "B1"],
        ["Jibu swali", "Matunda na kivuli.", "A1"],
      ],
    }),
    q1(
      "kckis-b-uaf-10",
      "foundation",
      "Ufahamu ni:",
      mcq(["kusoma tu", "kuelewa", "kuandika", "kuimba"], 1),
      "kuelewa",
      ["Ufahamu ni kuelewa."],
    ),
    q1(
      "kckis-b-uaf-11",
      "standard",
      "Swali la 'je' linahitaji:",
      mcq(["jibu la moja kwa moja", "maoni", "sababu", "mwandiko"], 1),
      "maoni",
      ["'Je' linahitaji maoni."],
    ),
    bq({
      key: "kckis-b-uaf-12",
      difficulty: "advanced",
      prompt:
        "Maandishi: 'Shule yetu ina bustani kubwa. Wanafunzi hupanda maua na mimea.' Swali: 'Wanafunzi hufanya nini bustanini?'",
      answer: text(["hupanda maua na mimea", "hupanda maua", "huandika tu"]),
      finalAnswer: "Hupanda maua na mimea.",
      steps: [
        ["Soma maandishi", "Wanafunzi hupanda maua na mimea.", "B1"],
        ["Jibu swali", "Hupanda maua na mimea.", "A1"],
      ],
    }),
    q1(
      "kckis-b-uaf-13",
      "standard",
      "Unapaswa kufanya nini kabla ya kujibu swali la ufahamu?",
      mcq(["kuandika", "kusoma swali na maandishi", "kufikiria", "kuchora"], 1),
      "kusoma swali na maandishi",
      ["Soma swali na maandishi kwanza."],
    ),
    q1(
      "kckis-b-uaf-14",
      "advanced",
      "Maandishi: 'Kijana alifanya bidii na akapata sifa.' Swali: 'Kijana alifanya nini?'",
      mcq(
        [
          "Alifanya bidii na akapata sifa",
          "Alikula tu",
          "Alilala tu",
          "Aliimba tu",
        ],
        0,
      ),
      "Alifanya bidii na akapata sifa",
      ["Jibu litoke kwenye maandishi."],
    ),
  ],
});

const inshaYaKusisimua = makeConcept({
  slug: "insha-ya-kusisimua",
  title: "Insha ya Kusisimua",
  summary:
    "Jifunze kuandika insha ya kusisimua: mpangilio, ledha, wahusika na mandhari.",
  lesson: {
    objectives: [
      "Kufafanua insha ya kusisimua",
      "Kuelewa mpangilio wa insha: utangulizi, mwili, hitimisho",
      "Kujua sifa za insha ya kusisimua: wahusika, mandhari, msisimko",
    ],
    explanation: [
      "Insha ya Kusisimua ni hadithi fupi unayoiandika yenye kusisimua msomaji. Ina wahusika, mandhari (mahali na wakati), matukio na hitimisho. Insha ya Kusisimua hutumia lugha ya kufikirika na ya kusisimua — siyo tu kuandika matukio bali kuonyesha hisia na mawazo.",
      "Mpangilio wa insha ya Kusisimua ni: utangulizi (kuanzisha hadithi na kuwavutia msomaji), mwili (matukio yanayofuata kwa mpangilio), na hitimisho (kuhitimisha hadithi). Insha ya Kusisimua lazima iwe na ledha (muhtasari wa sehemu) na mistari ya kuonyesha sehemu.",
      "Sifa za insha ya Kusisimua ni: wahusika wasio na jina halisi (kama 'mtoto', 'kijana'), mandhari ya kufikirika, matukio ya kufurahisha, na hitimisho la kufurahisha. Insha ya Kusisimua hutumiwa katika mitihani ya Kiswahili.",
    ],
    keyFacts: [
      {
        title: "Insha ya Kusisimua",
        statement: "Hadithi fupi yenye kusisimua msomaji.",
      },
      {
        title: "Mpangilio",
        statement: "Utangulizi, mwili, hitimisho.",
      },
      {
        title: "Sifa",
        statement: "Wahusika, mandhari, matukio, hitimisho.",
      },
      {
        title: "Ledha",
        statement: "Insha ya Kusisimua ina ledha (table of contents).",
      },
    ],
    workedExample: {
      problem:
        "Andika utangulizi wa insha ya Kusisimua kuhusu 'Siku ya Ajabu'.",
      steps: [
        "Utangulizi lazima uvute na ueleze mada.",
        "Sentensi: 'Nilipokaribia nyumbani, niligundua kuwa siku hiyo ilikuwa ya ajabu.'",
      ],
      answer:
        "Nilipokaribia nyumbani, niligundua kuwa siku hiyo ilikuwa ya ajabu.",
    },
    commonMistakes: [
      "Kushauri tu bila kuandika hadithi",
      "Kusahau ledha",
      "Kuchanganya insha ya Kusisimua na barua",
    ],
    realLifeLink:
      "Insha ya Kusisimua hutumiwa katika mitihani ya Kiswahili na pia kwa burudani — hadithi za watoto ni mifano.",
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya Kusisimua",
      statement:
        "Hadithi fupi yenye kusisimua msomaji kwa wahusika, mandhari na matukio.",
    },
    {
      kind: "convention",
      title: "Mpangilio",
      statement: "Utangulizi, mwili, hitimisho — na ledha.",
    },
  ],
  questions: [
    q1(
      "kckis-b-insh-01",
      "foundation",
      "Insha ya Kusisimua ni:",
      mcq(
        [
          "barua rasmi",
          "hadithi fupi yenye kusisimua msomaji",
          "shairi",
          "hotuba",
        ],
        1,
      ),
      "hadithi fupi yenye kusisimua msomaji",
      ["Insha ya Kusisimua ni hadithi fupi."],
    ),
    q1(
      "kckis-b-insh-02",
      "foundation",
      "Sehemu gani ya insha huanzisha hadithi?",
      mcq(["mwili", "utangulizi", "hitimisho", "ledha"], 1),
      "utangulizi",
      ["Utangulizi huanzisha hadithi."],
    ),
    q1(
      "kckis-b-insh-03",
      "foundation",
      "Insha ya Kusisimua ina:",
      mcq(
        [
          "wahusika, mandhari, matukio",
          "barua na salamu",
          "mashairi na vina",
          "ngano na methali",
        ],
        0,
      ),
      "wahusika, mandhari, matukio",
      ["Insha ya Kusisimua ina wahusika, mandhari, matukio."],
    ),
    q1(
      "kckis-b-insh-04",
      "standard",
      "Ni ipi ni sifa ya insha ya Kusisimua?",
      mcq(
        [
          "hutumia lugha rasmi",
          "hutumia lugha ya kufikirika na ya kusisimua",
          "hutumia lugha ya mitaani",
          "hutumia lugha ya mizaha",
        ],
        1,
      ),
      "hutumia lugha ya kufikirika na ya kusisimua",
      ["Insha ya Kusisimua hutumia lugha ya kufikirika."],
    ),
    q1(
      "kckis-b-insh-05",
      "standard",
      "Insha ya Kusisimua lazima iwe na:",
      mcq(["barua", "ledha", "hotuba", "shairi"], 1),
      "ledha",
      ["Insha ya Kusisimua ina ledha."],
    ),
    q1(
      "kckis-b-insh-06",
      "standard",
      "Sehemu gani ya insha huleta matukio?",
      mcq(["utangulizi", "mwili", "hitimisho", "ledha"], 1),
      "mwili",
      ["Mwili huleta matukio."],
    ),
    q1(
      "kckis-b-insh-07",
      "standard",
      "Insha ya Kusisimua hutumiwa katika:",
      mcq(["mitihani ya Kiswahili", "barua tu", "hotuba tu", "shairi tu"], 0),
      "mitihani ya Kiswahili",
      ["Insha ya Kusisimua hutumiwa katika mitihani."],
    ),
    bq({
      key: "kckis-b-insh-08",
      difficulty: "standard",
      prompt:
        "Toa sehemu tatu za insha ya Kusisimua na ufafanuze kila kimoja kwa ufupi.",
      answer: text([
        "utangulizi: kuanzisha hadithi; mwili: matukio; hitimisho: kuhitimisha hadithi",
        "utangulizi, mwili, hitimisho",
      ]),
      finalAnswer: "Utangulizi, mwili, hitimisho.",
      steps: [
        ["Taja sehemu za kwanza", "Utangulizi na mwili.", "B1"],
        ["Taja sehemu ya mwisho", "Hitimisho.", "A1"],
      ],
    }),
    q1(
      "kckis-b-insh-09",
      "advanced",
      "Sentensi 'Nilipokaribia nyumbani, niligundua kuwa siku hiyo ilikuwa ya ajabu' ni:",
      mcq(["utangulizi", "mwili", "hitimisho", "ledha"], 0),
      "utangulizi",
      ["Hiyo ni utangulizi — huanzisha hadithi."],
    ),
    q1(
      "kckis-b-insh-10",
      "foundation",
      "Insha ya Kusisimua hutumia:",
      mcq(
        [
          "lugha ya kufikirika",
          "lugha rasmi",
          "lugha ya mitaani",
          "lugha ya mizaha",
        ],
        0,
      ),
      "lugha ya kufikirika",
      ["Insha ya Kusisimua hutumia lugha ya kufikirika."],
    ),
    q1(
      "kckis-b-insh-11",
      "standard",
      "Ni ipi ni sifa ya wahusika katika insha ya Kusisimua?",
      mcq(
        [
          "ni watu halisi",
          "ni wanyama",
          "ni wasio na jina halisi (kama 'mtoto', 'kijana')",
          "ni miungu",
        ],
        2,
      ),
      "ni wasio na jina halisi (kama 'mtoto', 'kijana')",
      ["Wahusika ni wasio na jina halisi."],
    ),
    bq({
      key: "kckis-b-insh-12",
      difficulty: "advanced",
      prompt: "Tofautisha insha ya Kusisimua na barua kwa sifa mbili.",
      answer: text([
        "insha ni hadithi; barua ni ujumbe — insha ina wahusika, barua ina mwandishi na mpokeaji",
        "insha ni ya kusisimua; barua ni ya mawasiliano",
      ]),
      finalAnswer:
        "Insha ni hadithi ya kusisimua; barua ni ujumbe wa mawasiliano.",
      steps: [
        ["Eleza insha", "Hadithi ya kusisimua.", "B1"],
        ["Eleza barua", "Ujumbe wa mawasiliano.", "A1"],
      ],
    }),
    q1(
      "kckis-b-insh-13",
      "foundation",
      "Insha ya Kusisimua ina:",
      mcq(
        [
          "mshororo na vina",
          "wahusika, mandhari, matukio, hitimisho",
          "barua na salamu",
          "ngano na methali",
        ],
        1,
      ),
      "wahusika, mandhari, matukio, hitimisho",
      ["Insha ya Kusisimua ina wahusika, mandhari, matukio, hitimisho."],
    ),
    q1(
      "kckis-b-insh-14",
      "standard",
      "Sehemu gani ya insha huanzisha wahusika?",
      mcq(["hitimisho", "utangulizi", "mwili", "ledha"], 1),
      "utangulizi",
      ["Utangulizi huanzisha wahusika."],
    ),
    bq({
      key: "kckis-b-insh-15",
      difficulty: "advanced",
      prompt:
        "Andika sentensi ya utangulizi ya insha ya Kusisimua kuhusu 'Siku ya Ajabu'.",
      answer: text([
        "Nilipokaribia nyumbani, niligundua kuwa siku hiyo ilikuwa ya ajabu",
        "Nilipoingia shuleni, niligundua kuwa siku hiyo ilikuwa ya ajabu",
        "Nilipofika sokoni, niligundua kuwa siku hiyo ilikuwa ya ajabu",
      ]),
      finalAnswer:
        "Sentensi ya utangulizi inayovutia na kuonyesha mada ya 'Siku ya Ajabu'.",
      steps: [
        ["Tunga utangulizi", "Sentensi inayovutia.", "B1"],
        ["Onyesha mada", "Mada ni 'Siku ya Ajabu'.", "A1"],
      ],
      notes: ["Sentensi nyingine za kuvutia zinakubalika."],
    }),
    q1(
      "kckis-b-insh-16",
      "standard",
      "Insha ya Kusisimua hutumia:",
      mcq(
        [
          "lugha ya mitaani",
          "lugha ya kufikirika na ya kusisimua",
          "lugha ya mizaha",
          "lugha ya kale",
        ],
        1,
      ),
      "lugha ya kufikirika na ya kusisimua",
      ["Insha ya Kusisimua hutumia lugha ya kufikirika."],
    ),
    q1(
      "kckis-b-insh-17",
      "advanced",
      "Insha ya Kusisimua lazima iwe na:",
      mcq(
        [
          "wahusika, mandhari, matukio, hitimisho",
          "barua na salamu",
          "mashairi na vina",
          "ngano na methali",
        ],
        0,
      ),
      "wahusika, mandhari, matukio, hitimisho",
      ["Insha ya Kusisimua ina wahusika, mandhari, matukio, hitimisho."],
    ),
    bq({
      key: "kckis-b-insh-18",
      difficulty: "standard",
      prompt:
        "Andika sentensi ya mwili ya insha ya Kusisimua kuhusu 'Siku ya Ajabu'.",
      answer: text([
        "Nilipofika shuleni, niligundua kuwa mwalimu alikuwa ameachana; nilianza kusoma kwa bidii",
        "Nilipofika nyumbani, niligundua kuwa baba alikuwa ameachana; nilianza kufanya kazi",
        "Nilipofika sokoni, niligundua kuwa mama alikuwa ameachana; nilianza kununua mboga",
      ]),
      finalAnswer:
        "Sentensi ya mwili inayofuatana na utangulizi na kuonyesha matukio.",
      steps: [
        ["Tunga sentensi ya mwili", "Matukio yanayofuata.", "B1"],
        ["Onyesha mpangilio", "Matukio yanafuatana.", "A1"],
      ],
      notes: ["Matukio mengine ya kufikirika yanakubalika."],
    }),
    q1(
      "kckis-b-insh-19",
      "foundation",
      "Insha ya Kusisimua ni:",
      mcq(
        [
          "hadithi fupi yenye kusisimua msomaji",
          "barua rasmi",
          "shairi",
          "hotuba",
        ],
        0,
      ),
      "hadithi fupi yenye kusisimua msomaji",
      ["Insha ya Kusisimua ni hadithi fupi."],
    ),
    q1(
      "kckis-b-insh-20",
      "standard",
      "Sehemu gani ya insha huanzisha matukio?",
      mcq(["utangulizi", "mwili", "hitimisho", "ledha"], 1),
      "mwili",
      ["Mwili huanzisha matukio."],
    ),
    bq({
      key: "kckis-b-insh-21",
      difficulty: "advanced",
      prompt: "Andika hitimisho la insha ya Kusisimua kuhusu 'Siku ya Ajabu'.",
      answer: text([
        "Siku hiyo ilikuwa ya ajabu kwa sababu niligundua kuwa ni siku ya kuzaliwa mwalimu; nilifurahi sana",
        "Siku hiyo ilikuwa ya ajabu kwa sababu niligundua kuwa ni siku ya harusi; nilifurahi sana",
        "Siku hiyo ilikuwa ya ajabu kwa sababu niligundua kuwa ni siku ya mafanikio; nilifurahi sana",
      ]),
      finalAnswer: "Hitimisho linaloonyesha matokeo ya hadithi na kufurahisha.",
      steps: [
        ["Tunga hitimisho", "Hitimisho la kufurahisha.", "B1"],
        ["Onyesha matokeo", "Matokeo ya hadithi.", "A1"],
      ],
      notes: ["Hitimisho lingine la kufurahisha linalokubalika."],
    }),
    q1(
      "kckis-b-insh-22",
      "standard",
      "Insha ya Kusisimua ina:",
      mcq(
        [
          "barua na salamu",
          "wahusika, mandhari, matukio, hitimisho",
          "mashairi na vina",
          "ngano na methali",
        ],
        1,
      ),
      "wahusika, mandhari, matukio, hitimisho",
      ["Insha ya Kusisimua ina wahusika, mandhari, matukio, hitimisho."],
    ),
  ],
});

const baruaFupi = makeConcept({
  slug: "barua-fupi-ya-kirafiki",
  title: "Barua Fupi ya Kirafiki",
  summary: "Andika barua fupi ya kirafiki kwa mpangilio na lugha sahihi.",
  lesson: {
    objectives: [
      "Kuelewa sehemu za barua fupi ya kirafiki",
      "Kujua mpangilio wa barua fupi",
      "Kuchagua lugha inayofaa kwa barua fupi",
    ],
    explanation: [
      "Barua fupi ya kirafiki ni barua ya kirafiki unayomwandikia rafiki, ndugu au mtu unayemjua vizuri. Sehemu zake ni: anwani ya mtumaji (jina na anwani), tarehe, anwani ya mpokeaji, salamu ('Ndugu...', 'Habari...'), mwili wa barua (ujumbe), na hitimisho ('Kwa upendo', 'Kwa undani').",
      "Barua fupi ya kirafiki hutumia lugha ya kirafiki na heshima — si rasmi kama barua rasmi. Mwili wa barua huonyesha sababu ya kuandika — habari, shukrani, mwaliko, au kusikitikia. Barua fupi ya kirafiki huwa fupi na ya kirafiki.",
      "Tofauti na barua rasmi: barua fupi ya kirafiki haina somo ('Re:'), haina muundo rasmi na hutumia salamu za kirafiki.",
    ],
    keyFacts: [
      {
        title: "Barua fupi",
        statement: "Barua ya kirafiki kwa rafiki, ndugu au mtu unayemjua.",
      },
      {
        title: "Sehemu",
        statement:
          "Anwani, tarehe, anwani ya mpokeaji, salamu, mwili, hitimisho.",
      },
      {
        title: "Lugha",
        statement: "Lugha ya kirafiki na heshima — si rasmi.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu nne za barua fupi ya kirafiki.",
      steps: [
        "Anwani ya mtumaji na tarehe.",
        "Anwani ya mpokeaji na salamu.",
        "Mwili na hitimisho.",
      ],
      answer: "Anwani, tarehe, anwani ya mpokeaji, salamu, mwili, hitimisho.",
    },
    commonMistakes: [
      "Kusahau anwani ya mtumaji au mpokeaji",
      "Kutumia lugha rasmi kwenye barua fupi",
      "Kusahau hitimisho",
    ],
    realLifeLink:
      "Barua fupi hutumika kwa rafiki, ndugu, mwalimu — barua za shukrani, mialiko na habari.",
  },
  principles: [
    {
      kind: "convention",
      title: "Mpangilio wa barua fupi",
      statement:
        "Anwani ya mtumaji, tarehe, anwani ya mpokeaji, salamu, mwili, hitimisho.",
    },
  ],
  questions: [
    q1(
      "kckis-b-bar-01",
      "foundation",
      "Barua fupi ya kirafiki ni:",
      mcq(
        [
          "barua rasmi",
          "barua ya kirafiki kwa rafiki au ndugu",
          "shairi",
          "hotuba",
        ],
        1,
      ),
      "barua ya kirafiki kwa rafiki au ndugu",
      ["Barua fupi ni ya kirafiki."],
    ),
    q1(
      "kckis-b-bar-02",
      "foundation",
      "Sehemu gani ya barua huanza na anwani?",
      mcq(["mwili", "hitimisho", "anwani", "salamu"], 2),
      "anwani",
      ["Anwani huanza barua."],
    ),
    q1(
      "kckis-b-bar-03",
      "foundation",
      "Barua fupi ya kirafiki hutumia:",
      mcq(
        [
          "lugha rasmi",
          "lugha ya kirafiki",
          "lugha ya mitaani",
          "lugha ya mizaha",
        ],
        1,
      ),
      "lugha ya kirafiki",
      ["Barua fupi hutumia lugha ya kirafiki."],
    ),
    q1(
      "kckis-b-bar-04",
      "standard",
      "Ni ipi ni sehemu ya barua fupi?",
      mcq(["mashairi", "salamu", "vina", "ngano"], 1),
      "salamu",
      ["Salamu ni sehemu ya barua."],
    ),
    q1(
      "kckis-b-bar-05",
      "standard",
      "Barua fupi ya kirafiki huanza na:",
      mcq(["hitimisho", "anwani", "mwili", "salamu"], 1),
      "anwani",
      ["Barua huanza na anwani."],
    ),
    q1(
      "kckis-b-bar-06",
      "standard",
      "Barua fupi ya kirafiki hutumia:",
      mcq(
        [
          "lugha ya kirafiki",
          "lugha rasmi",
          "lugha ya mitaani",
          "lugha ya mizaha",
        ],
        0,
      ),
      "lugha ya kirafiki",
      ["Barua fupi hutumia lugha ya kirafiki."],
    ),
    q1(
      "kckis-b-bar-07",
      "standard",
      "Ni ipi ni tofauti kati ya barua fupi na barua rasmi?",
      mcq(
        [
          "barua fupi ni rasmi, barua rasmi ni kirafiki",
          "barua fupi ni kirafiki, barua rasmi ni rasmi",
          "barua fupi ni ndefu, barua rasmi ni fupi",
          "barua fupi ni ya kale, barua rasmi ni ya kisasa",
        ],
        1,
      ),
      "barua fupi ni kirafiki, barua rasmi ni rasmi",
      ["Barua fupi ni kirafiki; barua rasmi ni rasmi."],
    ),
    bq({
      key: "kckis-b-bar-08",
      difficulty: "standard",
      prompt:
        "Toa sehemu nne za barua fupi ya kirafiki na ufafanuze kila kimoja kwa ufupi.",
      answer: text([
        "anwani: jina na anwani ya mtumaji; tarehe: tarehe ya kuandika; anwani ya mpokeaji: jina ya mpokeaji; salamu: 'Ndugu...'",
        "anwani, tarehe, anwani ya mpokeaji, salamu",
      ]),
      finalAnswer:
        "Anwani, tarehe, anwani ya mpokeaji, salamu, mwili, hitimisho.",
      steps: [
        ["Taja sehemu za kwanza", "Anwani na tarehe.", "B1"],
        [
          "Taja sehemu za mwisho",
          "Anwani ya mpokeaji, salamu, mwili, hitimisho.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis-b-bar-09",
      "advanced",
      "Barua fupi ya kirafiki ina:",
      mcq(
        [
          "mshororo na vina",
          "anwani, tarehe, salamu, mwili, hitimisho",
          "wahusika na mandhari",
          "ngano na methali",
        ],
        1,
      ),
      "anwani, tarehe, salamu, mwili, hitimisho",
      ["Barua fupi ina anwani, tarehe, salamu, mwili, hitimisho."],
    ),
    q1(
      "kckis-b-bar-10",
      "foundation",
      "Barua fupi ya kirafiki hutumia:",
      mcq(
        [
          "lugha ya kirafiki",
          "lugha rasmi",
          "lugha ya mitaani",
          "lugha ya mizaha",
        ],
        0,
      ),
      "lugha ya kirafiki",
      ["Barua fupi hutumia lugha ya kirafiki."],
    ),
    q1(
      "kckis-b-bar-11",
      "standard",
      "Sehemu gani ya barua huanzisha ujumbe?",
      mcq(["anwani", "mwili", "hitimisho", "salamu"], 3),
      "salamu",
      ["Salamu huanzisha ujumbe."],
    ),
    bq({
      key: "kckis-b-bar-12",
      difficulty: "advanced",
      prompt: "Andika sentensi ya hitimisho ya barua fupi ya kirafiki.",
      answer: text([
        "Kwa upendo",
        "Kwa undani",
        "Kwa heshima",
        "Yako kwa undani",
      ]),
      finalAnswer: "Kwa upendo / Kwa undani.",
      steps: [
        ["Chagua hitimisho", "'Kwa upendo' au 'Kwa undani'.", "B1"],
        ["Andika sentensi", "Hitimisho sahihi.", "A1"],
      ],
      notes: ["Hitimisho lingine la kirafiki linakubalika."],
    }),
    q1(
      "kckis-b-bar-13",
      "standard",
      "Barua fupi ya kirafiki huanza na:",
      mcq(["hitimisho", "anwani", "mwili", "salamu"], 1),
      "anwani",
      ["Barua fupi huanza na anwani."],
    ),
    q1(
      "kckis-b-bar-14",
      "advanced",
      "Barua fupi ya kirafiki hutumiwa kwa:",
      mcq(["barua rasmi", "rafiki na ndugu", "hotuba", "shairi"], 1),
      "rafiki na ndugu",
      ["Barua fupi hutumiwa kwa rafiki na ndugu."],
    ),
  ],
});

const usahihiWaMatamshiMsamiati = makeConcept({
  slug: "usahihi-wa-matamshi-na-msamiati",
  title: "Usahihi wa matamshi na msamiati",
  summary: "Jifunze matamshi sahihi ya Kiswahili na msamiati unaofaa.",
  lesson: {
    objectives: [
      "Kuelewa matamshi sahihi ya Kiswahili",
      "Kujua msamiati unaofaa kwa kila hali",
      "Kuepuka makosa ya matamshi na msamiati",
    ],
    explanation: [
      "Matamshi ni sauti zinazotolewa unapozungumza. Matamshi sahihi ya Kiswahili ni muhimu ili kuelezwa vizuri. Baadhi ya sauti ni 'ng' (ng'ombe), 'ny' (nyumba), 'sh' (shule), 'ch' (chupa). Kiswahili halina sauti ya 'th' — hutumika tu katika maneno ya kigeni.",
      "Msamiati ni maneno yanayotumika katika lugha. Msamiati unaofaa ni muhimu — 'kubwa' ni ukubwa wa kitu, 'kuu' ni ukubwa mkuu wa heshima, 'kufika' ni kuwasili mahali, 'kuwasili' ni kufika. Maneno yanayofanana lakini yanamaanisha tofauti lazima yatofautishwe.",
      "Makosa ya matamshi ni 'ngombe' badala ya 'ng'ombe', 'njia' badala ya 'njia'. Makosa ya msamiati ni 'kubwa' badala ya 'kuu', 'kufika' badala ya 'kuwasili'.",
    ],
    keyFacts: [
      {
        title: "Matamshi",
        statement: "Sauti zinazotolewa unapozungumza — 'ng', 'ny', 'sh', 'ch'.",
      },
      {
        title: "Msamiati",
        statement:
          "Maneno yanayotumika — 'kubwa', 'kuu', 'kufika', 'kuwasili'.",
      },
      {
        title: "Makosa",
        statement: "Matamshi mabaya na msamiati usiofaa.",
      },
    ],
    workedExample: {
      problem: "Tunga sentensi ukitumia 'kubwa' na 'kuu' kwa usahihi.",
      steps: [
        "'Kubwa' ni ukubwa wa kitu — 'Mlima huu ni mkubwa'.",
        "'Kuu' ni ukubwa mkuu wa heshima — 'Mwalimu huyu ni mkuu'.",
      ],
      answer: "Mlima huu ni mkubwa; Mwalimu huyu ni mkuu.",
    },
    commonMistakes: [
      "Kuchanganya 'kubwa' na 'kuu'",
      "Kuchanganya 'kufika' na 'kuwasili'",
      "Kusahau 'ng' na 'ny' katika matamshi",
    ],
    realLifeLink:
      "Matamshi na msamiati ni msingi wa mawasiliano — matamshi mabaya na msamiati usiofaa husababisha kutoelewana.",
  },
  principles: [
    {
      kind: "definition",
      title: "Matamshi",
      statement: "Sauti zinazotolewa unapozungumza.",
    },
    {
      kind: "definition",
      title: "Msamiati",
      statement: "Maneno yanayotumika katika lugha.",
    },
  ],
  questions: [
    q1(
      "kckis-b-msa-01",
      "foundation",
      "Matamshi ni:",
      mcq(["maneno", "sauti zinazotolewa", "maandishi", "mistari"], 1),
      "sauti zinazotolewa",
      ["Matamshi ni sauti."],
    ),
    q1(
      "kckis-b-msa-02",
      "foundation",
      "Msamiati ni:",
      mcq(["sauti", "maneno yanayotumika", "mistari", "maandishi"], 1),
      "maneno yanayotumika",
      ["Msamiati ni maneno."],
    ),
    q1(
      "kckis-b-msa-03",
      "foundation",
      "Ni ipi ni sauti ya Kiswahili?",
      mcq(["th", "ng", "zh", "dh"], 1),
      "ng",
      ["'Ng' ni sauti ya Kiswahili."],
    ),
    q1(
      "kckis-b-msa-04",
      "standard",
      "Ni ipi ni tofauti kati ya 'kubwa' na 'kuu'?",
      mcq(
        [
          "kubwa ni ukubwa wa kitu, kuu ni ukubwa mkuu wa heshima",
          "kubwa ni ukubwa mkuu, kuu ni ukubwa wa kitu",
          "kubwa ni ukubwa, kuu ni ukubwa",
          "kubwa ni ukubwa mkuu, kuu ni ukubwa mkuu",
        ],
        0,
      ),
      "kubwa ni ukubwa wa kitu, kuu ni ukubwa mkuu wa heshima",
      ["'Kubwa' ni ukubwa wa kitu; 'kuu' ni ukubwa mkuu wa heshima."],
    ),
    q1(
      "kckis-b-msa-05",
      "standard",
      "Ni ipi ni maana sahihi ya 'kufika'?",
      mcq(
        ["kuondoka mahali", "kuwasili mahali", "kukaa nyumbani", "kulala"],
        1,
      ),
      "kuwasili mahali",
      ["'Kufika' ni kuwasili mahali."],
    ),
    q1(
      "kckis-b-msa-06",
      "standard",
      "Kiswahili halina sauti gani kati ya hizi?",
      mcq(["ng", "ny", "th", "sh"], 2),
      "th",
      ["Kiswahili halina 'th' — hutumika tu katika maneno ya kigeni."],
    ),
    q1(
      "kckis-b-msa-07",
      "standard",
      "Ni ipi ni matamshi sahihi ya 'ng'ombe'?",
      mcq(["ng'ombe", "ngombe", "nng'ombe", "gg'ombe"], 0),
      "ng'ombe",
      ["Matamshi sahihi ni 'ng'ombe' na alama ya ' (kati)."],
    ),
    bq({
      key: "kckis-b-msa-08",
      difficulty: "standard",
      prompt: "Tofautisha 'kubwa' na 'kuu' kwa kutumia sentensi.",
      answer: text([
        "kubwa: 'Mlima huu ni mkubwa'; kuu: 'Mwalimu huyu ni mkuu'",
        "kubwa ni ukubwa; kuu ni ukubwa mkuu",
      ]),
      finalAnswer: "Kubwa ni ukubwa; kuu ni ukubwa mkuu.",
      steps: [
        ["Tunga 'kubwa'", "Mlima huu ni mkubwa.", "B1"],
        ["Tunga 'kuu'", "Mwalimu huyu ni mkuu.", "A1"],
      ],
    }),
    q1(
      "kckis-b-msa-09",
      "advanced",
      "Ni ipi ni sentensi sahihi kwa msamiati?",
      mcq(
        [
          "Mwalimu huyu ni mkubwa",
          "Mwalimu huyu ni mkuu",
          "Mwalimu huyu ni mkubwa sana",
          "Mwalimu huyu ni mkubwa kidogo",
        ],
        1,
      ),
      "Mwalimu huyu ni mkuu",
      ["'Kuu' ni kwa watu wa heshima — mwalimu ni mkuu."],
    ),
    q1(
      "kckis-b-msa-10",
      "foundation",
      "Matamshi ni:",
      mcq(["maneno", "sauti", "mistari", "maandishi"], 1),
      "sauti",
      ["Matamshi ni sauti."],
    ),
    q1(
      "kckis-b-msa-11",
      "standard",
      "Ni ipi ni maana sahihi ya 'kuwasili'?",
      mcq(["kuondoka mahali", "kufika mahali", "kukaa nyumbani", "kulala"], 1),
      "kufika mahali",
      ["'Kuwasili' ni kufika mahali."],
    ),
    bq({
      key: "kckis-b-msa-12",
      difficulty: "advanced",
      prompt: "Tofautisha 'kufika' na 'kuwasili' kwa kutumia sentensi.",
      answer: text([
        "kufika: 'Nilifika shuleni'; kuwasili: 'Nilikuja shuleni'",
        "kufika ni kuwasili; kuwasili ni kufika",
      ]),
      finalAnswer: "Kufika ni kuwasili; kuwasili ni kufika.",
      steps: [
        ["Tunga 'kufika'", "Nilifika shuleni.", "B1"],
        ["Tunga 'kuwasili'", "Nilikuja shuleni.", "A1"],
      ],
    }),
    q1(
      "kckis-b-msa-13",
      "standard",
      "Ni sentensi ipi sahihi kwa alama ya mwisho?",
      mcq(
        [
          "Ninakwenda nyumbani",
          "Ninakwenda nyumbani?",
          "Ninakwenda nyumbani,",
          "Ninakwenda nyumbani!",
        ],
        0,
      ),
      "Ninakwenda nyumbani",
      ["Sentensi ya taarifa huishia nukta (.)."],
    ),
    q1(
      "kckis-b-msa-14",
      "advanced",
      "Ni ipi ni sentensi sahihi kwa msamiati 'kufika'?",
      mcq(
        [
          "Nilifika shuleni",
          "Nilikuja shuleni",
          "Nililalia shuleni",
          "Nilikuja nyumbani",
        ],
        0,
      ),
      "Nilifika shuleni",
      ["'Kufika' ni msamiati sahihi — ni kuwasili mahali."],
    ),
    bq({
      key: "kckis-b-msa-15",
      difficulty: "advanced",
      prompt: "Andika sentensi mbili — moja kwa 'kubwa' na nyingine kwa 'kuu'.",
      answer: text([
        "Mlima huu ni mkubwa; Mwalimu huyu ni mkuu",
        "Kitabu hiki ni kikubwa; Mtoto huyu ni mkuu",
      ]),
      finalAnswer: "Mlima huu ni mkubwa; Mwalimu huyu ni mkuu.",
      steps: [
        ["Tunga 'kubwa'", "Mlima huu ni mkubwa.", "B1"],
        ["Tunga 'kuu'", "Mwalimu huyu ni mkuu.", "A1"],
      ],
      notes: ["Sentensi nyingine za 'kubwa' na 'kuu' zinakubalika."],
    }),
    q1(
      "kckis-b-msa-16",
      "foundation",
      "Msamiati ni:",
      mcq(["sauti", "maneno", "mistari", "maandishi"], 1),
      "maneno",
      ["Msamiati ni maneno."],
    ),
  ],
});

const usemiNaMawasiliano = makeConcept({
  slug: "usemi-na-mawasiliano",
  title: "Usemi na mawasiliano",
  summary:
    "Jifunze usemi na mawasiliano: salamu, maombi, shukrani na njia za mawasiliano.",
  lesson: {
    objectives: [
      "Kufafanua usemi na mawasiliano",
      "Kujua salamu, maombi na shukrani",
      "Kuelewa njia za mawasiliano: mdomo, maandishi, ishara",
    ],
    explanation: [
      "Usemi ni usemi unaotumika katika mawasiliano — kusalimu, kuomba, kushukuru, kukemea, kuomba msamaha. Mawasiliano ni mchakato wa kupeleka na kupokea ujumbe — hutumia mdomo, maandishi, ishara za mwili, simu na barua.",
      "Salamu ni sehemu ya kwanza ya mawasiliano — 'Habari', 'Jambo', 'Sasa'. Maombi ni 'Tafadhali', 'Tafadhali nisaidie', 'Samahani'. Shukrani ni 'Asante', 'Asante sana', 'Nitakukumbuka'.",
      "Mawasiliano yana njia nyingi: mdomo (mazungumzo), maandishi (barua, barua pepe), ishara za mwili (uso, mikono), simu na barua pepe. Mawasiliano mazuri yanahitaji kusikiliza kwa makini na kujibu kwa heshima.",
    ],
    keyFacts: [
      {
        title: "Usemi",
        statement: "Usemi unaotumika — kusalimu, kuomba, kushukuru.",
      },
      {
        title: "Mawasiliano",
        statement: "Mchakato wa kupeleka na kupokea ujumbe.",
      },
      {
        title: "Njia",
        statement: "Mdomo, maandishi, ishara za mwili, simu, barua pepe.",
      },
    ],
    workedExample: {
      problem: "Ni njia gani ya mawasiliano inayotumia sauti?",
      steps: ["Mdomo hutumia sauti.", "Barua hutumia maandishi."],
      answer: "Mdomo.",
    },
    commonMistakes: [
      "Kusahau kusikiliza kwa makini",
      "Kuchanganya salamu na maombi",
      "Kushindwa kutumia ishara za mwili",
    ],
    realLifeLink:
      "Mawasiliano ni muhimu kila mahali — shuleni, nyumbani, kazini — salamu, maombi na shukrani ni muhimu.",
  },
  principles: [
    {
      kind: "definition",
      title: "Usemi",
      statement:
        "Usemi unaotumika katika mawasiliano — kusalimu, kuomba, kushukuru.",
    },
    {
      kind: "definition",
      title: "Mawasiliano",
      statement: "Mchakato wa kupeleka na kupokea ujumbe.",
    },
  ],
  questions: [
    q1(
      "kckis-b-use-01",
      "foundation",
      "Usemi ni:",
      mcq(
        [
          "kuzungumza",
          "usemi unaotumika katika mawasiliano",
          "kuandika",
          "kuimba",
        ],
        1,
      ),
      "usemi unaotumika katika mawasiliano",
      ["Usemi ni usemi unaotumika katika mawasiliano."],
    ),
    q1(
      "kckis-b-use-02",
      "foundation",
      "Mawasiliano ni:",
      mcq(["maneno", "mchakato wa kupeleka ujumbe", "mistari", "maandishi"], 1),
      "mchakato wa kupeleka ujumbe",
      ["Mawasiliano ni mchakato."],
    ),
    q1(
      "kckis-b-use-03",
      "foundation",
      "Ni njia gani ya mawasiliano inayotumia sauti?",
      mcq(["barua", "mdomo", "ishara za mwili", "simu"], 1),
      "mdomo",
      ["Mdomo hutumia sauti."],
    ),
    q1(
      "kckis-b-use-04",
      "standard",
      "Salamu ni:",
      mcq(
        ["maombi", "sehemu ya kwanza ya mawasiliano", "shukrani", "kukemea"],
        1,
      ),
      "sehemu ya kwanza ya mawasiliano",
      ["Salamu ni sehemu ya kwanza."],
    ),
    q1(
      "kckis-b-use-05",
      "standard",
      "Ni ipi ni usemi wa maombi?",
      mcq(["salamu", "maombi", "shukrani", "kukemea"], 1),
      "maombi",
      ["Maombi ni 'Tafadhali', 'Samahani'."],
    ),
    q1(
      "kckis-b-use-06",
      "standard",
      "Shukrani ni:",
      mcq(["salamu", "maombi", "shukrani", "kukemea"], 2),
      "shukrani",
      ["Shukrani ni 'Asante'."],
    ),
    q1(
      "kckis-b-use-07",
      "standard",
      "Ni njia gani ya mawasiliano inayotumia maandishi?",
      mcq(["mdomo", "ishara za mwili", "barua", "simu"], 2),
      "barua",
      ["Barua hutumia maandishi."],
    ),
    bq({
      key: "kckis-b-use-08",
      difficulty: "standard",
      prompt:
        "Toa njia tatu za mawasiliano na ufafanuze kila kimoja kwa ufupi.",
      answer: text([
        "mdomo: mazungumzo; maandishi: barua, barua pepe; ishara za mwili: uso, mikono",
        "mdomo, maandishi, ishara za mwili",
      ]),
      finalAnswer: "Mdomo, maandishi, ishara za mwili.",
      steps: [
        ["Taja njia za kwanza", "Mdomo na maandishi.", "B1"],
        ["Taja njia ya mwisho", "Ishara za mwili.", "A1"],
      ],
    }),
    q1(
      "kckis-b-use-09",
      "advanced",
      "Ni ipi ni sifa ya ishara za mwili katika mawasiliano?",
      mcq(
        [
          "hutumia sauti",
          "huonyesha hisia na nia",
          "hutumia maandishi",
          "hutumia simu",
        ],
        1,
      ),
      "huonyesha hisia na nia",
      ["Ishara za mwili huonyesha hisia na nia."],
    ),
    q1(
      "kckis-b-use-10",
      "foundation",
      "Ni ipi ni sifa ya mawasiliano mazuri?",
      mcq(
        [
          "kukatiza mtu",
          "kusikiliza kwa makini na kujibu kwa heshima",
          "kusema kwa sauti kubwa",
          "kutumia simu wakati wa mazungumzo",
        ],
        1,
      ),
      "kusikiliza kwa makini na kujibu kwa heshima",
      ["Mawasiliano mazuri yanahitaji kusikiliza na heshima."],
    ),
    q1(
      "kckis-b-use-11",
      "standard",
      "Salamu ni:",
      mcq(["maombi", "sehemu ya kwanza", "shukrani", "kukemea"], 1),
      "sehemu ya kwanza",
      ["Salamu ni sehemu ya kwanza."],
    ),
    bq({
      key: "kckis-b-use-12",
      difficulty: "advanced",
      prompt: "Toa salamu, maombi na shukrani kwa ufupi.",
      answer: text([
        "salamu: 'Habari'; maombi: 'Tafadhali'; shukrani: 'Asante'",
        "salamu ni 'Habari'; maombi ni 'Tafadhali'; shukrani ni 'Asante'",
      ]),
      finalAnswer: "Salamu: 'Habari'; maombi: 'Tafadhali'; shukrani: 'Asante'.",
      steps: [
        ["Taja salamu", "'Habari'.", "B1"],
        ["Taja maombi na shukrani", "'Tafadhali' na 'Asante'.", "A1"],
      ],
    }),
  ],
});

export const kcseKisF1ExpandB: StrandSeed[] = [
  {
    slug: "fasihi-na-maandishi",
    title: "Fasihi na Maandishi",
    subStrands: [
      {
        slug: "fasihi-diwana",
        title: "Fasihi ya Diwani",
        description: "Ushairi na tamthilia.",
        concepts: [ushairi, tamthilia],
      },
      {
        slug: "hotuba-na-ufahamu",
        title: "Hotuba na ufahamu",
        description: "Hotuba na ufahamu wa kusoma.",
        concepts: [hotuba, ufahamuWaMaswali],
      },
      {
        slug: "maandishi-madirika",
        title: "Maandishi ya Madaraka",
        description: "Insha ya Kusisimua, barua fupi, usahihi na usemi.",
        concepts: [
          inshaYaKusisimua,
          baruaFupi,
          usahihiWaMatamshiMsamiati,
          usemiNaMawasiliano,
        ],
      },
    ],
  },
];
