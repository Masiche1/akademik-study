import type { SubStrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 Kiswahili — gap-fill content.
 * Covers the remaining old 8-4-4 Form 1 topics: the other sarufi word
 * classes (vivumishi, vihusishi, viunganishi, wielezi), sentence types,
 * fasihi simulizi vs andishi, folk genres (vitendawili, methali, ngano,
 * mashairi), oral comprehension/speaking, formal letter writing,
 * narrative composition and summarising (ufupisho). */

/* ------------------------------------------------------------------ */
/* Sarufi additions                                                    */
/* ------------------------------------------------------------------ */

const vivumishiVihusishi = makeConcept({
  slug: "vivumishi-vihusishi",
  title: "Vivumishi na vihusishi",
  summary:
    "Tambua na tumia vivumishi (viunganishi vya nomino) na vihusishi katika sentensi.",
  lesson: {
    objectives: [
      "Kutambua aina za vivumishi: idadi, mahali, kiashiria, umilikaji na -a",
      "Kuchagua kivumishi sahihi kinacholingana na nomino",
      "Kutumia vihusishi kwa usahihi",
    ],
    explanation: [
      "Vivumishi ni maneno yanayolingana na nomino na kutoa maelezo zaidi. Vivumishi vya idadi ni 'moja', 'mbili', 'tatu'. Vivumishi vya mahali ni 'hapa', 'pale', 'huko'. Vivumishi vya kiashiria ni 'yule', 'hiyo', 'hicho'. Vivumishi vya umilikaji ni '-angu', '-ako', '-ake', '-etu', '-enu', '-ao'. Vivumishi vya '-a' huonyesha umiliki au chanzo: 'kitabu cha mwalimu'.",
      "Kila kivumishi lazima lingane na ngeli ya nomino. Kwa hivyo 'mtoto huyu' (mtoto = m) lakini 'kiti hiki' (kiti = ki), na 'nyumba hii' (nyumba = i).",
      "Vihusishi ni maneno yanayoonyesha mahusiano kama mahali, wakati au sababu: 'katika', 'kwenye', 'kutoka', 'kwa', 'kati ya', 'kabla ya', 'baada ya', 'shuleni'.",
    ],
    keyFacts: [
      {
        title: "Vivumishi",
        statement:
          "Maneno yanayolingana na nomino: idadi, mahali, kiashiria, umilikaji, -a.",
      },
      {
        title: "Vihusishi",
        statement:
          "Maneno yanayoonyesha mahusiano: katika, kwa, kutoka, kati ya.",
      },
      {
        title: "Kulingana na ngeli",
        statement:
          "Kivumishi lazima lingane na ngeli ya nomino: huyu/hiki/hii.",
      },
    ],
    workedExample: {
      problem: "Kamilisha: 'Nilikuona ___ sokoni jana.' (hii / huyu / hiki)",
      steps: [
        "'Sokoni' ni mahali, kwa hivyo tunahitaji kivumishi kinachofaa.",
        "Vivumishi vya mahali ni 'hapa', 'huko', 'pale' — kwa hivyo jibu sahihi ni 'huko'.",
      ],
      answer: "Nilikuona huko sokoni jana.",
    },
    commonMistakes: [
      "Kuchanganya kivumishi cha idadi na cha kiashiria",
      "Kutotumia kivumishi kinacholingana na ngeli ya nomino",
      "Kuchanganya 'katika' na 'kwenye' — zote ni vihusishi vya mahali",
    ],
    realLifeLink:
      "Barua rasmi hutumia vihusishi vizuri ili.maelezo ya mahali na wakati yawe wazi.",
  },
  principles: [
    {
      kind: "definition",
      title: "Vivumishi",
      statement:
        "Maneno yanayolingana na nomino na kutoa maelezo kama idadi, mahali, umilikaji au sifa.",
    },
    {
      kind: "definition",
      title: "Vihusishi",
      statement:
        "Maneno yanayoonyesha mahusiano kati ya nomino na nomino, kama mahali, wakati au sababu.",
    },
  ],
  questions: [
    q1(
      "k1f-sar-01",
      "foundation",
      "Ni ipi ni kivumishi cha umilikaji cha kwanza (mtu anayeongea)?",
      mcq(["-angu", "-ako", "-ake", "-etu"], 0),
      "-angu",
      [
        "-angu ni umilikaji wa kwanza: kitabu changu.",
        "Kumbuka viambishi vya umilikaji.",
      ],
    ),
    q1(
      "k1f-sar-02",
      "foundation",
      "Kamilisha: 'Nilisoma kitabu ___ mwalimu.'",
      mcq(["cha", "ya", "la", "na"], 0),
      "cha",
      [
        "'Kitabu' ni cha ngeli ya ki-, kwa hivyo kivumishi '-a' kinakuwa 'cha'.",
        "Kivumishi -a lingane na ngeli.",
      ],
    ),
    q1(
      "k1f-sar-03",
      "standard",
      "Ni ipi sentensi inayotumia kivumishi cha mahali kwa usahihi?",
      mcq(
        [
          "Nilikwenda shuleni jana.",
          "Nilikwenda huko shuleni jana.",
          "Nilikwenda pale shuleni jana.",
          "Zote ni sahihi",
        ],
        1,
      ),
      "Nilikwenda huko shuleni jana.",
      [
        "'Huko' ni kivumishi cha mahali kinachofaa na 'shuleni'.",
        "Sentensi nyingine hazitumii kivumishi sahihi.",
      ],
    ),
    bq({
      key: "k1f-sar-04",
      difficulty: "standard",
      prompt:
        "Toa sentensi mbili ukitumia kivumishi cha idadi na kivumishi cha kiashiria.",
      answer: text([
        "Wanafunzi wawili wamerekodiwa; kitabu hicho ni kizuri",
        "Maua matatu yamemea; gari lile ni jipya",
        "Watoto wanne wacheza; nyumba ile ni kubwa",
      ]),
      finalAnswer:
        "Mfano: 'Wanafunzi wawili wamerekodiwa.' na 'Kitabu hicho ni kizuri.'",
      steps: [
        [
          "Tumia kivumishi cha idadi",
          "Mfano 'wawili', 'matatu', 'wanne'.",
          "B1",
        ],
        [
          "Tumia kivumishi cha kiashiria",
          "Mfano 'hicho', 'lile', 'ile'.",
          "A1",
        ],
      ],
    }),
  ],
});

const viunganishiVielezi = makeConcept({
  slug: "viunganishi-na-vielezi",
  title: "Viunganishi na vielezi",
  summary:
    "Tambua na tumia viunganishi na vielezi ipasavyo katika kuunganisha mawazo.",
  lesson: {
    objectives: [
      "Kutofautisha viunganishi vya ucharu na vya sentensi",
      "Kutumia vielezi vya mahali, wakati na kiasi",
      "Kuunganisha sentensi kwa viunganishi sahihi",
    ],
    explanation: [
      "Viunganishi ni maneno yanayounganisha maneno, vifungu au sentensi. Vifungu vya 'na', 'au', 'lakini', 'kwa sababu', 'ili', 'hata', 'au' huunganisha mawazo. 'Na' huongeza; 'au' hutoa chaguo; 'lakini' huonyesha tofauti; 'kwa sababu' huonyesha sababu; 'ili' huonyesha madhumuni.",
      "Vielezi ni maneno yanayoelezea vitenzi, vivumishi au vitendawili vingine: wapi ('hapa', 'pale'), lini ('sasa', 'kesho'), vipi ('vizuri', 'polepole'), kiasi ('kiasi', 'mno').",
      "Viunganishi hufanya sentensi kuwa ndefu na zenye mtiririko mzuri. Kwa mfano 'Nilipenda kusoma, lakini nilichelewa kwa sababu basi halikuja.'",
    ],
    keyFacts: [
      {
        title: "Viunganishi",
        statement: "Maneno yanayounganisha: na, au, lakini, kwa sababu, ili.",
      },
      {
        title: "Vielezi",
        statement:
          "Maneno yanayoelezea: wapi, lini, vipi, kiasi — 'vizuri', 'polepole'.",
      },
      {
        title: "Mtiririko",
        statement:
          "Viunganishi hufanya sentensi zisomeke kwa urahisi na zielezee sababu.",
      },
    ],
    workedExample: {
      problem:
        "Unganisha: 'Nilitaka kwenda sokoni. Mvua ilinyesha. Nilibaki nyumbani.'",
      steps: [
        "Sentensi za tatu zina mahusiano: nia, kikwazo na matokeo.",
        "Tumia 'lakini' na 'kwa sababu': 'Nilitaka kwenda sokoni, lakini nilibaki nyumbani kwa sababu mvua ilinyesha.'",
      ],
      answer:
        "'Nilitaka kwenda sokoni, lakini nilibaki nyumbani kwa sababu mvua ilinyesha.'",
    },
    commonMistakes: [
      "Kuchanganya 'na' (kuunganisha) na 'lakini' (kutofautisha)",
      "Kutumia viunganishi visivyo na mantiki",
      "Kusahau kuwa 'ili' huonyesha madhumuni",
    ],
    realLifeLink:
      "Habari za runinga na barua za rastafariani hutumia viunganishi ili hadithi zisomeke kwa ufasaha.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kiunganishi",
      statement:
        "Neno linalounganisha maneno, vifungu au sentensi na kuonyesha uhusiano.",
    },
    {
      kind: "definition",
      title: "Kielezi",
      statement:
        "Neno linaloelezea kitenzi, kivumishi au kielezi kingine — wapi, lini, vipi.",
    },
  ],
  questions: [
    q1(
      "k1f-sar-05",
      "foundation",
      "Ni ipi ni kiunganishi kinachonyesha Sababu?",
      mcq(["lakini", "kwa sababu", "ili", "au"], 1),
      "kwa sababu",
      [
        "'Kwa sababu' huonyesha sababu ya tukio.",
        "Sentensi nyingine haziangaliki sababu.",
      ],
    ),
    q1(
      "k1f-sar-06",
      "foundation",
      "Kwenye sentensi 'Alisoma kwa bidii', neno 'kwa bidii' ni:",
      mcq(["kiunganishi", "kielezi", "kiashiria", "kihusishi"], 1),
      "kielezi",
      [
        "'Kwa bidii' huonyesha jinsi alisoma — ni kielezi.",
        "Kielezi huelezea vitenzi.",
      ],
    ),
    q1(
      "k1f-sar-07",
      "standard",
      "Chagua kiunganishi sahihi: 'Nilifanya kazi ___ nilifaulu mtihani.'",
      mcq(["lakini", "kwa sababu", "ili", "au"], 2),
      "ili",
      [
        "'Ili' huonyesha madhumuni — alifanya kazi ili afaulu.",
        "Madhumuni hutumia 'ili'.",
      ],
    ),
    bq({
      key: "k1f-sar-08",
      difficulty: "standard",
      prompt:
        "Andika sentensi moja ukitumia 'lakini' kuunganisha mawazo mawili tofauti.",
      answer: text([
        "Nilitaka kucheza mpira, lakini mvua ilinyesha",
        "Alitaka kuja, lakini hana pesa ya nauli",
        "Tulitaka kuogelea, lakini bwawa halikuwa wazi",
      ]),
      finalAnswer: "Mfano: 'Nilitaka kucheza mpira, lakini mvua ilinyesha.'",
      steps: [
        ["Tumia 'lakini' kati ya mawazo", "'Lakini' huonyesha tofauti.", "B1"],
        [
          "Hakikisha sentensi ina mantiki",
          "Mawazo mawili yanapaswa kuwa tofauti.",
          "A1",
        ],
      ],
    }),
  ],
});

const ainaZaSentensi = makeConcept({
  slug: "aina-za-sentensi",
  title: "Aina za sentensi",
  summary:
    "Tambua na tengeneza sentensi za aina mbalimbali: rahisi, shirikishi, changanyiko, swali, amri na taarifa.",
  lesson: {
    objectives: [
      "Kutofautisha sentensi rahisi, shirikishi na changanyiko",
      "Kutambua sentensi za swali, amri na taarifa",
      "Kutunga sentensi sahihi za kila aina",
    ],
    explanation: [
      "Sentensi rahisi ina kitenzi kimoja na huleta wazo moja: 'Mtoto anacheza.' Sentensi shirikishi ina vitenzi viwili au zaidi vilivyounganishwa na 'na', 'lakini', 'au': 'Mtoto anacheza na anaimba.' Sentensi changanyiko ina kitenzi kikuu na kishazi tanzu: 'Nilipofika, mwalimu alikuwa amekwishaenda.'",
      "Sentensi za swali huuliza na huishia alama ya swali: 'Una kitabu?' Sentensi za amri hutoa amri na huishia nukta au alama ya mshangao: 'Fungua mlango!' Sentensi za taarifa huleta ukweli na huishia nukta: 'Mimi ni mwanafunzi.'",
      "Kila aina ya sentensi ina sehemu zake: kitenzi, kielezi, kivumishi na kiunganishi. Kuelewa aina husaidia kuandika kwa usahihi.",
    ],
    keyFacts: [
      {
        title: "Rahisi",
        statement: "Kitenzi kimoja, wazo moja: 'Paka analala.'",
      },
      {
        title: "Shirikishi",
        statement: "Vitenzi viwili na viunganishi: 'Paka analala na kununa.'",
      },
      {
        title: "Changanyiko",
        statement:
          "Kitenzi kikuu na kishazi tanzu: 'Nilipofika, Walimu walikuwa wametoka.'",
      },
      {
        title: "Swali, Amri, Taarifa",
        statement: "Aina nyingine: swali (?), amri (!), taarifa (.).",
      },
    ],
    workedExample: {
      problem: "Tambua aina ya sentensi: 'Unapenda nini cha kula?'",
      steps: [
        "Sentensi ina alama ya swali na inauliza swali.",
        "Hivyo ni sentensi ya swali.",
      ],
      answer: "Sentensi ya swali.",
    },
    commonMistakes: [
      "Kuchanganya sentensi shirikishi na changanyiko",
      "Kutotumia alama sahihi ya mwisho",
      "Kusahau kuwa sentensi ya amri hutoa agizo",
    ],
    realLifeLink:
      "Barua za kikazi hutumia sentensi za taarifa; mazungumzo ya darasani hutumia swali; maagizo ya usalama hutumia amri.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi",
      statement:
        "Kifungu cha maneno chenye mtindo kamili unaoonyesha wazo, unaokamilika kwa alama ya mwisho.",
    },
  ],
  questions: [
    q1(
      "k1f-sar-09",
      "foundation",
      "Ni sentensi gani ni shirikishi?",
      mcq(
        [
          "Mtoto analala.",
          "Mtoto analala na mama yake hula.",
          "Nilipofika, walikuwa wameondoka.",
          "Una kitabu?",
        ],
        1,
      ),
      "Mtoto analala na mama yake hula.",
      [
        "Ina vitenzi viwili vilivyounganishwa na 'na' — ni shirikishi.",
        "Kumbuka muundo wa shirikishi.",
      ],
    ),
    q1(
      "k1f-sar-10",
      "foundation",
      "Sentensi 'Fungua mlango!' ni ya aina gani?",
      mcq(["taarifa", "amri", "swali", "shirikishi"], 1),
      "amri",
      [
        "Hutoa amri na ina alama ya mshangao — ni sentensi ya amri.",
        "Amri hutumia '!' au nukta.",
      ],
    ),
    q1(
      "k1f-sar-11",
      "standard",
      "Andika sentensi changanyiko ukitumia 'nilipofika'.",
      mcq(
        [
          "Nilipofika nyumbani nilipika chakula.",
          "Nilipofika, nilipika chakula.",
          "Nilipika chakula nilipofika.",
          "Nilipofika nyumbani.",
        ],
        0,
      ),
      "Nilipofika nyumbani nilipika chakula.",
      [
        "Sentensi changanyiko ina kishazi tanzu 'nilipofika' na kitenzi kikuu.",
        "Muundo sahihi ni tanzu + kuu.",
      ],
    ),
    bq({
      key: "k1f-sar-12",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja ya kila aina: rahisi, shirikishi na swali.",
      answer: text([
        "Paka analala. Paka analala na inuna. Unapenda chai?",
        "Mti umechanua. Mti umechanua na una matunda. Je, una visomo?",
      ]),
      finalAnswer:
        "Mfano: 'Paka analala.' (rahisi), 'Paka analala na inuna.' (shirikishi), 'Unapenda chai?' (swali).",
      steps: [
        ["Tunga sentensi rahisi", "Kitenzi kimoja, wazo moja.", "B1"],
        [
          "Tunga sentensi shirikishi na swali",
          "Vitenzi viwili na 'na'; swali kwa '?'.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Fasihi additions                                                    */
/* ------------------------------------------------------------------ */

const fasihiSimuliziNaAndishi = makeConcept({
  slug: "fasihi-simulizi-na-andishi",
  title: "Fasihi simulizi na andishi",
  summary:
    "Tofautisha fasihi simulizi (ya mdomo) na fasihi andishi (ya maandishi) na vitengo vyake.",
  lesson: {
    objectives: [
      "Kufafanua fasihi simulizi na fasihi andishi",
      "Kutaja mifano ya kila moja",
      "Kuelewa sifa za kila aina",
    ],
    explanation: [
      "Fasihi simulizi ni fasihi inayotolewa kwa mdomo na kurithishwa kwa vizazi — haijandikwa. Mifano yake ni ngano, hadithi za jadi, vitendawili, methali, nyimbo za jadi, sebule na vitendawili vya watoto. Fasihi simulizi hutegemea sauti, mwili na hadhira, na huweza kubadilika kidogo kila ikisimuliwa.",
      "Fasihi andishi ni fasihi iliyowekwa kwa maandishi na kusomwa au kutazamwa. Mifano yake ni riwaya, tamthilia, hadithi fupi, mashairi, insha, barua na hotuba. Fasihi andishi ina ubora uliodumishwa na mwandishi aliyeweka alama na mpangilio maalum.",
      "Tofauti kuu: simulizi hutegemea mdomo na hafungwi na maandishi; andishi hutegemea maandishi na ina nakala. Zote mbili zina lengo la kufundisha, kuburudisha na kuhifadhi utamaduni.",
    ],
    keyFacts: [
      {
        title: "Fasihi simulizi",
        statement:
          "Fasihi ya mdomo: ngano, hadithi za jadi, vitendawili, methali, nyimbo za jadi.",
      },
      {
        title: "Fasihi andishi",
        statement:
          "Fasihi ya maandishi: riwaya, tamthilia, hadithi fupi, mashairi, insha.",
      },
      {
        title: "Sifa za simulizi",
        statement:
          "Hutegemea sauti na mwili; inaweza kubadilika kila ikisimuliwa.",
      },
      {
        title: "Sifa za andishi",
        statement: "Ina nakala; mwandishiweka mpangilio na alama maalum.",
      },
    ],
    workedExample: {
      problem: "Ngano ni fasihi gani — simulizi au andishi?",
      steps: [
        "Ngano ni hadithi inayotolewa kwa mdomo na kurithishwa.",
        "Hivyo ni fasihi simulizi.",
      ],
      answer: "Fasihi simulizi.",
    },
    commonMistakes: [
      "Kuchanganya riwaya (andishi) na hadithi za jadi (simulizi)",
      "Kufikiri kuwa simulizi haina thamani — ina fani nyingi",
      "Kusahau kuwa mashairi yanaweza kuwa ya simulizi (nyimbo) na ya andishi",
    ],
    realLifeLink:
      "Babu na bibi huwasimulia wajukuu ngano; waandishi huandika riwaya na hadithi fupi zinazochapishwa na kusomwa.",
  },
  principles: [
    {
      kind: "definition",
      title: "Fasihi simulizi",
      statement:
        "Fasihi inayotolewa kwa mdomo na kurithishwa, kama ngano na vitendawili.",
    },
    {
      kind: "definition",
      title: "Fasihi andishi",
      statement:
        "Fasihi iliyowekwa kwa maandishi na kusomwa, kama riwaya na hadithi fupi.",
    },
  ],
  questions: [
    q1(
      "k1f-fas-01",
      "foundation",
      "Ni ipi ni mifano ya fasihi simulizi?",
      mcq(
        [
          "riwaya na tamthilia",
          "ngano na vitendawili",
          "insha na barua",
          "mashairi ya kisasa",
        ],
        1,
      ),
      "ngano na vitendawili",
      [
        "Ngano na vitendawili ni ya mdomo — simulizi.",
        "Riwaya na tamthilia ni andishi.",
      ],
    ),
    q1(
      "k1f-fas-02",
      "foundation",
      "Fasihi simulizi hutegemea nini zaidi kuliko fasihi andishi?",
      mcq(["maandishi", "sauti na mwili", "michoro", "video"], 1),
      "sauti na mwili",
      [
        "Simulizi hutegemea sauti, mwili na hadhira.",
        "Andishi hutegemea maandishi.",
      ],
    ),
    q1(
      "k1f-fas-03",
      "standard",
      "Ni ipi ni tofauti kuu kati ya simulizi na andishi?",
      mcq(
        [
          "Simulizi ni fupi, andishi ni ndefu",
          "Simulizi hutolewa kwa mdomo, andishi kwa maandishi",
          "Simulizi haina fani, andishi ina fani",
          "Simulizi ni ya kale, andishi ni ya kisasa",
        ],
        1,
      ),
      "Simulizi hutolewa kwa mdomo, andishi kwa maandishi",
      [
        "Njia ya kufikisha ni tofauti kuu.",
        "Simulizi = mdomo; andishi = maandishi.",
      ],
    ),
    bq({
      key: "k1f-fas-04",
      difficulty: "standard",
      prompt:
        "Toa mfano mmoja wa fasihi simulizi na mmoja wa fasihi andishi, ukielezea sifa ya kila moja.",
      answer: text([
        "Ngano ni simulizi kwa sababu hutolewa kwa mdomo; riwaya ni andishi kwa sababu huandikwa na kusomwa",
        "Vitendawili ni simulizi; hadithi fupi ni andishi",
      ]),
      finalAnswer:
        "Mfano: 'Ngano' ni fasihi simulizi (hutolewa kwa mdomo); 'riwaya' ni fasihi andishi (huandikwa na kusomwa).",
      steps: [
        ["Chagua mfano wa simulizi", "Ngano, vitendawili, methali.", "B1"],
        ["Chagua mfano wa andishi", "Riwaya, tamthilia, hadithi fupi.", "A1"],
      ],
    }),
  ],
});

const vitendawiliMethaliMashairi = makeConcept({
  slug: "vitendawili-methali-mishairi",
  title: "Vitendawili, methali, misemo na mashairi",
  summary:
    "Tambua na eleza mifano ya vitendawili, methali, misemo na mashairi ya jadi.",
  lesson: {
    objectives: [
      "Kufafanua vitendawili, methali, misemo na mashairi",
      "Kutoa mifano ya kila aina",
      "Kuelewa kazi za kila aina",
    ],
    explanation: [
      "Vitendawili ni maswali mafupi yanayochanganya fikra na yanayohitaji kufikirika ili kujibiwa. Mfano: 'Nina pua lakini siwezi kunusa, nina mdomo lakini siwezi kula — ni nini?' (jibu: chupa). Vitendawili hufunza fikra na utani.",
      "Methali ni maneno mafupi yenye hekima za maisha, yanayotumika kufundisha au kuonya. Mfano: 'Haraka haraka haina baraka' (kufanya haraka kunaweza kusababisha makosa). Misemo ni visehivyo vya maneno: 'kufa moyo' (kukata tamaa), 'jicho la uso' (mtazamo wa nje).",
      "Mashairi ya jadi ni nyimbo za ustari ulio na mpangilio wa silabi na vina, yanayohusu maisha, mapenzi, shujaa au maadili. Mashairi ya kisasa yana mpangilio huru zaidi lakini yanatumia lugha nzuri na hisia.",
    ],
    keyFacts: [
      {
        title: "Vitendawili",
        statement: "Maswali mafupi yanayohitaji kufikirika ili kujibiwa.",
      },
      {
        title: "Methali",
        statement: "Maneno mafupi yenye hekima: 'Haraka haraka haina baraka.'",
      },
      {
        title: "Misemo",
        statement: "Visehivyo vya maneno: 'kufa moyo', 'jicho la uso.'",
      },
      {
        title: "Mashairi",
        statement: "Nyimbo zenye mpangilio wa silabi na vina.",
      },
    ],
    workedExample: {
      problem: "Toa mfano wa methali na ueleze maana yake.",
      steps: ["Chagua methali unayojua.", "Eleza hekima ndani yake."],
      answer:
        "Mfano: 'Msafiri kafila' — usisafiri peke yako, ushirikiano ni muhimu.",
    },
    commonMistakes: [
      "Kuchanganya vitendawili (maswali) na methali (hekima)",
      "Kudhani misemo ni methali — misemo ni visehivyo vya maneno",
      "Kusahau kuwa mashairi yana vina na silabi",
    ],
    realLifeLink:
      "Wazee hutumia methali kufundisha vijana; watani hutumia vitendawili kucheza na kufikirisha.",
  },
  principles: [
    {
      kind: "definition",
      title: "Vitendawili",
      statement:
        "Maswali mafupi yanayochanganya fikra na yanayohitaji kufikirika ili kujibiwa.",
    },
    {
      kind: "definition",
      title: "Methali",
      statement:
        "Maneno mafupi yenye hekima za maisha yanayotumika kufundisha au kuonya.",
    },
  ],
  questions: [
    q1(
      "k1f-fas-05",
      "foundation",
      "Ni ipi ni sifa ya vitendawili?",
      mcq(
        [
          "ni hadithi ndefu",
          "ni maswali mafupi yanayohitaji kufikirika",
          "ni nyimbo za jadi",
          "ni riwaya",
        ],
        1,
      ),
      "ni maswali mafupi yanayohitaji kufikirika",
      [
        "Vitendawili ni maswali yanayochanganya fikra.",
        "Yanahitaji jibu la kufikirika.",
      ],
    ),
    q1(
      "k1f-fas-06",
      "foundation",
      "Methali 'Haraka haraka haina baraka' inamaanisha:",
      mcq(
        [
          "kufanya haraka ni vizuri",
          "kufanya haraka kunaweza kusababisha makosa",
          "baraka ni kitu cha haraka",
          "usisafiri haraka",
        ],
        1,
      ),
      "kufanya haraka kunaweza kusababisha makosa",
      ["Methali inakemea haraka isiyo na makini.", "Hekima ni ya uangalifu."],
    ),
    q1(
      "k1f-fas-07",
      "standard",
      "Taja tofauti kati ya misemo na methali.",
      mcq(
        [
          "misemo ni hekima, methali ni visehivyo",
          "misemo ni visehivyo vya maneno, methali ni hekima",
          "zote ni sawa",
          "misemo ni mashairi, methali ni vitendawili",
        ],
        1,
      ),
      "misemo ni visehivyo vya maneno, methali ni hekima",
      [
        "Misemo hufananisha hisia; methali hufundisha hekima.",
        "Tofauti ni za kazi.",
      ],
    ),
    bq({
      key: "k1f-fas-08",
      difficulty: "standard",
      prompt:
        "Toa mfano mmoja wa vitendawili na alama yake ya utani (jibu liko nje ya swali).",
      answer: text([
        "Nina macho lakini siwezi kuona — kioo; mimi huja bila mguu — mvua",
        "Nina jino lakini siwezi kula — kitana; mimi huja bila kutumwa — ujira",
      ]),
      finalAnswer: "Mfano: 'Nina macho lakini siwezi kuona' — jibu ni 'kioo'.",
      steps: [
        ["Chagua vitendawili unachojua", "Lazima kiwe na utani.", "B1"],
        ["Toa jibu lake", "Jibu liwe sahihi na la kufikirika.", "A1"],
      ],
    }),
  ],
});

const nganoHadithiZaJadi = makeConcept({
  slug: "ngano-na-hadithi-za-jadi",
  title: "Ngano na hadithi za jadi",
  summary: "Eleza sifa na muundo wa ngano na hadithi za jadi za Kiafrika.",
  lesson: {
    objectives: [
      "Kufafanua ngano na hadithi za jadi",
      "Kuelewa muundo wa hadithi za jadi",
      "Kutambua maadili na wahusika wa kufikirika",
    ],
    explanation: [
      "Ngano ni hadithi fupi za kubuni zinazotumiwa kufundisha maadili, hekima na utamaduni. Hadithi za jadi ni ngano za kale za jamii zetu, zinazohifadhi historia, mila na hekima za mababu. Mfano: 'Ngoma imetulia', 'Kipanya na mamba', 'Fisi na sungura'.",
      "Muundo wa hadithi za jadi ni rahisi: mwanzo ('Hapo zamani'), wahusika wa kufikirika (mnyama kama sungura, mamba, kasa; au mtu kama kijana, mzee, mchawi), tukio kuu (mgogoro), na hitimisho ('Hapo', 'Hapo zamani', 'Nami nimekufikia mwisho wa hadithi yangu').",
      "Sifa kuu: wahusika ni wanyama au viumbe vya kufikirika vinavyofanana na watu; matukio ni ya kufikirika lakini yana fundisha ukweli; maadili ni muhimu — wema hushinda, ubaya huadhibiwa; na lugha ni ya kishairi na yenye misemo.",
    ],
    keyFacts: [
      {
        title: "Ngano",
        statement: "Hadithi fupi za kubuni za kufundisha maadili na hekima.",
      },
      {
        title: "Hadithi za jadi",
        statement:
          "Ngano za kale za jamii zinazohifadhi utamaduni na hekima za mababu.",
      },
      {
        title: "Muundo",
        statement: "Mwanzo (Hapo zamani), wahusika, mgogoro, hitimisho.",
      },
      {
        title: "Wahusika",
        statement: "Wanyama au viumbe vya kufikirika vinavyofanana na watu.",
      },
    ],
    workedExample: {
      problem: "Eleza muundo wa hadithi ya jadi.",
      steps: [
        "Mwanzo: 'Hapo zamani za kale...'.",
        "Wahusika: wanyama kama sungura, mamba, kasa.",
        "Mgogoro: tukio kuu la hadithi.",
        "Hitimisho: 'Hapo.ndipo' au 'Nami nimekufikia mwisho'.",
      ],
      answer:
        "Hadithi za jadi zina mwanzo, wahusika wa kufikirika, mgogoro na hitimisho.",
    },
    commonMistakes: [
      "Kufikiri kuwa wahusika wa hadithi za jadi ni watu halisi",
      "Kusahau kuwa hadithi za jadi zinafundisha maadili",
      "Kuchanganya hadithi za jadi na riwaya za kisasa",
    ],
    realLifeLink:
      "Babu huwasimulia wajukuu hadithi za kale kabla ya kulala, kuhifadhi utamaduni na hekima.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ngano",
      statement:
        "Hadithi fupi za kubuni zinazotumiwa kufundisha maadili na hekima.",
    },
    {
      kind: "property",
      title: "Sifa za hadithi za jadi",
      statement:
        "Wahusika wa kufikirika, matukio ya kufikirika, na lengo la kufundisha maadili.",
    },
  ],
  questions: [
    q1(
      "k1f-fas-09",
      "foundation",
      "Ngano ni:",
      mcq(
        [
          "riwaya ndefu",
          "hadithi fupi za kubuni za kufundisha maadili",
          "mashairi",
          "barua rasmi",
        ],
        1,
      ),
      "hadithi fupi za kubuni za kufundisha maadili",
      ["Ngano ni hadithi fupi za hekima.", "Lengo lake ni kufundisha."],
    ),
    q1(
      "k1f-fas-10",
      "foundation",
      "Ni ipi ni sifa ya wahusika katika hadithi za jadi?",
      mcq(
        [
          "ni watu halisi wa kihistoria",
          "ni wanyama au viumbe vya kufikirika",
          "ni miungu",
          "ni mashuhuri",
        ],
        1,
      ),
      "ni wanyama au viumbe vya kufikirika",
      [
        "Wahusika ni wanyama kama sungura, mamba — wanyama wa kufikirika.",
        "Hawana viumbe halisi.",
      ],
    ),
    q1(
      "k1f-fas-11",
      "standard",
      "Mwanzo wa kawaida wa hadithi za jadi ni:",
      mcq(["Mara moja", "Hapo zamani", "Siku moja", "Mwaka 1900"], 1),
      "Hapo zamani",
      [
        "Hadithi za jadi huanza 'Hapo zamani za kale'.",
        "Ni alama ya utamaduni.",
      ],
    ),
    bq({
      key: "k1f-fas-12",
      difficulty: "standard",
      prompt:
        "Toa maadili mawili yanayofunzwa na hadithi za jadi na mfano wa hadithi unayojua.",
      answer: text([
        "Wema hushinda: hadithi ya sungura na mamba; usiku wa unyonge: ujanja",
        "usitumie nguvu vibaya — hadithi ya kasa na mamba",
      ]),
      finalAnswer:
        "Maadili: wema hushinda na ujanja; mifano ya hadithi za jadi zetu.",
      steps: [
        ["Toa maadili mawili", "Wema, uaminifu, bidii, heshima.", "B1"],
        [
          "Toa jina la hadithi",
          "Mfano 'Ngoma imetulia', 'Kipanya na mamba'.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Ufahamu additions                                                   */
/* ------------------------------------------------------------------ */

const kusikilizaNaKuzungumza = makeConcept({
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na kuzungumza",
  summary:
    "Boresha uelewa wa kusikiliza na ujuzi wa kuzungumza kwa heshima na usahihi.",
  lesson: {
    objectives: [
      "Kusikiliza kwa makini na kuelewa ujumbe",
      "Kutoa maoni na maswali mazuri",
      "Kuzungumza kwa heshima na usahihi wa lugha",
    ],
    explanation: [
      "Kusikiliza ni zaidi ya kusikia — ni kuelewa ujumbe unaotolewa. Mwasilishaji bora husikiliza kwa makini, haoni kwenye simu, na huweka macho kwa msemaji. Baada ya kusikiliza, unaweza kuuliza maswali, kutoa maoni au kuendelea na mazungumzo.",
      "Kuzungumza kwa heshima kunahitaji mpangilio: anza kwa salamu, toa wazo lako wazi, tumia lugha inayofaa, na malizia kwa shukrani au muhtasari. Epuka kukata mtu anazungumza na epuka maneno machafu.",
      "Mahojiano na mijadala ni sehemu ya kuzungumza. Kuelewa ishara za mwili — uso, ishara za mikono — husaidia kuelewa ujumbe kamili. Kuzungumza kwa ujasiri kunahitaji mazoezi na kujiamini.",
    ],
    keyFacts: [
      {
        title: "Kusikiliza",
        statement: "Kuelewa ujumbe — si kusikia tu, bali kufuatilia maelezo.",
      },
      {
        title: "Kuzungumza kwa heshima",
        statement: "Salamu, wazo wazi, lugha inayofaa, shukrani mwishoni.",
      },
      {
        title: "Ishara za mwili",
        statement: "Uso na ishara za mikono husaidia kuelewa ujumbe.",
      },
    ],
    workedExample: {
      problem: "Mtu anakuelezea tukio la. Unafanya nini ili kuelewa vizuri?",
      steps: [
        "Sikiliza kwa makini bila kukatiza.",
        "Angalia ishara za mwili na usaili maswali.",
      ],
      answer:
        "Sikiliza kwa makini, angalia ishara, kisha toa maoni au maswali.",
    },
    commonMistakes: [
      "Kukatiza mtu anazungumza",
      "Kutumia simu wakati wa mazungumzo",
      "Kutoa maoni bila kusikiliza kwanza",
    ],
    realLifeLink:
      "Mahojiano ya kazi, mijadala ya darasani na mazungumzo ya familia vyote vinahitaji kusikiliza na kuzungumza vizuri.",
  },
  principles: [
    {
      kind: "principle",
      title: "Kusikiliza kwa makini",
      statement: "Kuelewa ujumbe kwa kufuatilia maelezo na ishara za mwili.",
    },
  ],
  questions: [
    q1(
      "k1f-uaf-01",
      "foundation",
      "Kusikiliza ni:",
      mcq(["kusikia tu", "kuelewa ujumbe unaotolewa", "kulala", "kuandika"], 1),
      "kuelewa ujumbe unaotolewa",
      ["Kusikiliza ni kuelewa, si kusikia tu.", "Ni mchakato wa fahamu."],
    ),
    q1(
      "k1f-uaf-02",
      "foundation",
      "Ni ipi ni ishara ya mwili unayopaswa kuangalia unapozungumza na mtu?",
      mcq(["nguo", "uso na ishara za mikono", "viatu", "nywele"], 1),
      "uso na ishara za mikono",
      ["Uso na mikono huonyesha hisia na nia.", "Sio nguo au nywele."],
    ),
    q1(
      "k1f-uaf-03",
      "standard",
      "Unapaswa kufanya nini unapozungumza na mtu kwa heshima?",
      mcq(
        [
          "kukata mtu anazungumza",
          "kutumia simu",
          "kusikiliza kwanza na kisha kutoa maoni",
          "kusema kwa sauti kubwa",
        ],
        2,
      ),
      "kusikiliza kwanza na kisha kutoa maoni",
      ["Heshima inahitaji kusikiliza kwanza.", "Maoni huja baada ya kusikia."],
    ),
    bq({
      key: "k1f-uaf-04",
      difficulty: "standard",
      prompt:
        "Toa hatua mbili za kuzingatia unapozungumza kwa heshima na mwalimu.",
      answer: text([
        "salimu mwalimu kwanza; sikiliza maelekezo yake",
        "takia ruhusa kuzungumza; jibu kwa heshima",
        "angalia mwalimu unaposikiliza; shukuru mwishoni",
      ]),
      finalAnswer:
        "Mfano: 'Salimu kwanza, sikiliza maelekezo, jibu kwa heshima, shukuru mwishoni.'",
      steps: [
        ["Toa hatua ya kwanza", "Salamu au ruhusa.", "B1"],
        ["Toa hatua ya pili", "Sikiliza, jibu kwa heshima, shukuru.", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Maandishi additions                                                 */
/* ------------------------------------------------------------------ */

const baruaRasmiNaInshaYaMatukio = makeConcept({
  slug: "barua-rasmi-na-insha-ya-matukio",
  title: "Barua rasmi na insha ya matukio",
  summary:
    "Andika barua rasmi na insha ya matukio kwa mpangilio na lugha sahihi.",
  lesson: {
    objectives: [
      "Kuelewa sehemu za barua rasmi",
      "Kuelewa muundo wa insha ya matukio",
      "Kuchagua lugha inayofaa kwa kila aina",
    ],
    explanation: [
      "Barua rasmi ni barua ya kikazi au rasmi inayotumwa kwa mamlaka au mtu binafsi kwa madhumuni rasmi. Sehemu zake ni: anwani ya mtumaji (jina, anwani), tarehe, anwani ya mpokeaji, somo, salamu, mwili wa barua (maombi au taarifa), hitimisho na saini. Lugha ni rasmi na heshima.",
      "Insha ya matukio ni hadithi fupi unayoiandika yenye wahusika, ploti na hitimisho. Sehemu zake ni: utangulizi (kuanzisha hadithi), mwili (matukio yanayofuata), na hitimisho (kuhitimisha hadithi). Lugha inaweza kuwa ya kisasili, ya kishairi au ya kawaida.",
      "Tofauti: barua rasmi ni ya kikazi na inatumia lugha rasmi; insha ya matukio ni ya kubuni na inatumia lugha ya kufikirika na ya kusisimua.",
    ],
    keyFacts: [
      {
        title: "Barua rasmi",
        statement:
          "Anwani ya mtumaji/mpokeaji, tarehe, somo, salamu, mwili, hitimisho.",
      },
      {
        title: "Insha ya matukio",
        statement: "Utangulizi, wahusika, matukio, hitimisho.",
      },
      {
        title: "Lugha",
        statement: "Rasmi kwa barua; ya kubuni kwa insha ya matukio.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu nne za barua rasmi.",
      steps: [
        "Anwani ya mtumaji na tarehe.",
        "Anwani ya mpokeaji na somo.",
        "Salamu na mwili.",
        "Hitimisho na saini.",
      ],
      answer: "Anwani, tarehe, somo, salamu, mwili, hitimisho, saini.",
    },
    commonMistakes: [
      "Kusahau anwani ya mtumaji au mpokeaji",
      "Kutumia lugha isiyo rasmi kwenye barua rasmi",
      "Kusahau hitimisho au saini",
    ],
    realLifeLink:
      "Barua za ajira, barua za shule na barua za serikali ni barua rasmi; hadithi za watoto na riwaya fupi ni insha ya matukio.",
  },
  principles: [
    {
      kind: "convention",
      title: "Barua rasmi",
      statement:
        "Sehemu: anwani ya mtumaji, tarehe, anwani ya mpokeaji, somo, salamu, mwili, hitimisho, saini.",
    },
  ],
  questions: [
    q1(
      "k1f-mao-01",
      "foundation",
      "Ni ipi si sehemu ya barua rasmi?",
      mcq(["anwani ya mtumaji", "tarehe", "hadithi ya vituko", "somo"], 2),
      "hadithi ya vituko",
      [
        "Barua rasmi haina hadithi za vituko — ina maombi au taarifa.",
        "Vituko ni za insha ya matukio.",
      ],
    ),
    q1(
      "k1f-mao-02",
      "foundation",
      "Kipengele gani cha insha ya matukio huanza hadithi?",
      mcq(["hitimisho", "utangulizi", "sahihi", "saini"], 1),
      "utangulizi",
      ["Utangulizi huanzisha hadithi.", "Hitimisho huitimisha."],
    ),
    q1(
      "k1f-mao-03",
      "standard",
      "Lugha gani inafaa zaidi kwenye barua rasmi?",
      mcq(
        [
          "lugha ya mitaani",
          "lugha rasmi na heshima",
          "lugha ya mizaha",
          "lugha ya shaulini",
        ],
        1,
      ),
      "lugha rasmi na heshima",
      ["Barua rasmi inatumia lugha rasmi.", "Heshima ni muhimu."],
    ),
    bq({
      key: "k1f-mao-04",
      difficulty: "standard",
      prompt:
        "Andika somo (subject) sahihi la barua unayomwandikia mkuu wa shule kuomba likizo.",
      answer: text([
        "Ombi la likizo",
        "Kuomba likizo",
        "Ombi la likizo ya masomo",
      ]),
      finalAnswer: "Ombi la likizo ya masomo.",
      steps: [
        ["Tambua madhumuni", "Kuomba likizo ni ombi.", "B1"],
        ["Tunga somo fupi", "Somo liwe 'Ombi la likizo'.", "A1"],
      ],
    }),
  ],
});

const ufupisho = makeConcept({
  slug: "ufupisho",
  title: "Ufupisho",
  summary:
    "Fupisha maandishi kwa kuchagua mawazo muhimu na kuyarekebisha kwa sentensi chache.",
  lesson: {
    objectives: [
      "Kuelewa maana ya ufupisho",
      "Kuchagua mawazo muhimu kutoka kwenye maandishi",
      "Kuandika ufupisho wa sentensi chache na sahihi",
    ],
    explanation: [
      "Ufupisho ni kupunguza maandishi marefu kuwa mafupi bila kupoteza maana muhimu. Ufupisho mzuri huchagua sentensi kuu, huondoa maelezo yanayojirudia, na hufupisha kwa sentensi chache.",
      "Hatua za ufupisho: soma maandishi kwa makini, tambua mawazo muhimu, ondoa maelezo yanayojirudia, rekebisha kwa sentensi chache zenye mtiririko mzuri, na hakikisha ufupisho unaeleweka bila maandishi ya asili.",
      "Mfano: maandishi marefu kuhusu umwagiliaji wa mimea yanaweza kufupishwa kuwa 'Umwagiliaji ni muhimu kwa mimea. Mvua husaidia mimea kukua vizuri. Bila maji, mimea hukauka.'",
    ],
    keyFacts: [
      {
        title: "Ufupisho",
        statement:
          "Kupunguza maandishi marefu kuwa mafupi bila kupoteza maana.",
      },
      {
        title: "Hatua",
        statement: "Soma, chagua mawazo, ondoa kurudi, rekebisha, hakikisha.",
      },
      {
        title: "Mawazo muhimu",
        statement: "Sentensi kuu na taarifa muhimu — si maelezo yanayojirudia.",
      },
    ],
    workedExample: {
      problem:
        "Fupisha: 'Miti ni muhimu kwa maisha. Miti hutoa hewa safi. Miti pia huzuia mmomonyoko wa udongo. Kwa hivyo, tunapaswa kupanda miti.'",
      steps: [
        "Mawazo muhimu: miti ni muhimu; hutoa hewa; huzuia mmomonyoko; tunapaswa kupanda.",
        "Fupisha: 'Miti ni muhimu kwa maisha; hutoa hewa safi na huzuia mmomonyoko wa udongo.'",
      ],
      answer:
        "Miti ni muhimu kwa maisha; hutoa hewa safi na huzuia mmomonyoko wa udongo.",
    },
    commonMistakes: [
      "Kukopa sentensi bila kubadilisha",
      "Kupoteza maana muhimu",
      "Kutumia sentensi ndefu sana",
    ],
    realLifeLink:
      "Barua za kazi, ripoti za shule na habari fupi hutumia ufupisho kuwasilisha habari muhimu haraka.",
  },
  principles: [
    {
      kind: "principle",
      title: "Ufupisho mzuri",
      statement:
        "Chagua mawazo muhimu na uyarekebishe kwa sentensi chache zenye mtiririko.",
    },
  ],
  questions: [
    q1(
      "k1f-mao-05",
      "foundation",
      "Ufupisho ni:",
      mcq(
        [
          "kuandika upya",
          "kupunguza maandishi marefu kuwa mafupi",
          "kuchora picha",
          "kuimba",
        ],
        1,
      ),
      "kupunguza maandishi marefu kuwa mafupi",
      [
        "Ufupisho ni kupunguza bila kupoteza maana.",
        "Lengo ni ufupi na uwazi.",
      ],
    ),
    q1(
      "k1f-mao-06",
      "foundation",
      "Ni ipi si hatua ya ufupisho?",
      mcq(
        [
          "kusoma kwa makini",
          "kuchagua mawazo muhimu",
          "kuandika sentensi ndefu",
          "kurekebisha",
        ],
        2,
      ),
      "kuandika sentensi ndefu",
      [
        "Ufupisho hutumia sentensi fupi — si ndefu.",
        "Ndefu ni kinyume cha ufupisho.",
      ],
    ),
    q1(
      "k1f-mao-07",
      "standard",
      "Ufupisho mzuri unapaswa:",
      mcq(
        [
          "kukariri maandishi yote",
          "kutoa mawazo muhimu bila kupoteza maana",
          "kufupisha maneno tu",
          "kuchukua sehemu ya kwanza",
        ],
        1,
      ),
      "kutoa mawazo muhimu bila kupoteza maana",
      ["Mawazo muhimu yanahifadhi maana.", "Ufupisho si kukata vipande tu."],
    ),
    bq({
      key: "k1f-mao-08",
      difficulty: "advanced",
      prompt:
        "Fupisha sentensi mbili kuwa moja bila kupoteza maana: 'Mti hutoa matunda. Mti pia hutoa kivuli. Matunda hula na kivuli hupa faraja.'",
      answer: text([
        "Mti hutoa matunda na kivuli — matunda hula na kivuli hupa faraja",
        "Mti hutoa matunda na kivuli; matunda hula na kivuli hupa faraja",
      ]),
      finalAnswer:
        "Mti hutoa matunda na kivuli; matunda hula na kivuli hupa faraja.",
      steps: [
        ["Chagua mawazo muhimu", "Matunda, kivuli, manufaa yao.", "B1"],
        [
          "Unganisha kwa sentensi moja",
          "Tumia viunganishi na uhifadhi maana.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Exports                                                             */
/* ------------------------------------------------------------------ */

export const kcseKiswahiliF1SarufiExtras: SubStrandSeed[] = [
  {
    slug: "vivumishi-vihusishi",
    title: "Vivumishi na vihusishi",
    description: "Aina za vivumishi na matumizi ya vihusishi.",
    concepts: [vivumishiVihusishi],
  },
  {
    slug: "viunganishi-vielezi",
    title: "Viunganishi na vielezi",
    description: "Kuunganisha mawazo na kuielezea vitenzi.",
    concepts: [viunganishiVielezi],
  },
  {
    slug: "aina-za-sentensi",
    title: "Aina za sentensi",
    description: "Rahisi, shirikishi, changanyiko, swali, amri na taarifa.",
    concepts: [ainaZaSentensi],
  },
];

export const kcseKiswahiliF1FasihiExtras: SubStrandSeed[] = [
  {
    slug: "fasihi-simulizi-na-andishi",
    title: "Fasihi simulizi na andishi",
    description: "Tofauti kati ya fasihi ya mdomo na ya maandishi.",
    concepts: [fasihiSimuliziNaAndishi],
  },
  {
    slug: "vitendawili-methali-mashairi",
    title: "Vitendawili, methali, misemo na mashairi",
    description: "Aina za fasihi ya jadi na mifano yake.",
    concepts: [vitendawiliMethaliMashairi],
  },
  {
    slug: "ngano-hadithi-za-jadi",
    title: "Ngano na hadithi za jadi",
    description: "Muundo, wahusika na maadili ya hadithi za jadi.",
    concepts: [nganoHadithiZaJadi],
  },
];

export const kcseKiswahiliF1UfahamuExtras: SubStrandSeed[] = [
  {
    slug: "kusikiliza-na-kuzungumza",
    title: "Kusikiliza na kuzungumza",
    description: "Uelewa wa kusikiliza na ujuzi wa kuzungumza kwa heshima.",
    concepts: [kusikilizaNaKuzungumza],
  },
];

export const kcseKiswahiliF1MaandishiExtras: SubStrandSeed[] = [
  {
    slug: "barua-rasmi-na-insha-ya-matukio",
    title: "Barua rasmi na insha ya matukio",
    description: "Sehemu na lugha za barua rasmi na insha ya matukio.",
    concepts: [baruaRasmiNaInshaYaMatukio],
  },
  {
    slug: "ufupisho",
    title: "Ufupisho",
    description: "Kufupisha maandishi kwa kuchagua mawazo muhimu.",
    concepts: [ufupisho],
  },
];
