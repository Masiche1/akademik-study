import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  bq,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Kiswahili Gredi ya 8, uwanja mpya: Fasihi.
 * Vijisehemu: Vipengele vya fasihi; Riwaya na tamthilia.
 * Wakati fasihi simulizi (ngano, methali, nahau), hadithi fupi na
 * ushairi vimeshawashughulikiwa katika kusikiliza na kusoma, riwaya,
 * tamthilia na vipengele vya fasihi vinavyohusu maudhui, dhamira,
 * mtazamo, wasifu na wahusika bado hayajashughulikiwa. */

/* ------------------------------------------------------------------ */
/* Vifungu vya fasihi vinavyotumika kwenye maswali                        */
/* ------------------------------------------------------------------ */

const riwayaPassage = passage(
  "prose",
  [
    "Kijiji cha Makali kilipata ukame mkubwa sana. Visima vyake vyote vilikauka, na watu walilazimika kutafuta maji mbali na kijiji.",
    "Baraka, kijana wa miaka kumi na mitano, hakukata tamaa. Alimwambia babake, 'Mimi nitafuta njia ya vijiji, nikachimba kisima kipya.'",
    "Kila asubuhi alitembea na kuangalia ardhi, akijifunza alama za mahali pabaya. Baada ya wiki mbili, aligundua mahali penye maji chini ya ardhi.",
    "Baraka aliwaambia watu, 'Hebu tufanye kazi pamoja kuchimba kisima hiki.'",
    "Baada ya siku kumi za kazi, maji yakatoka. Kijiji chote kilifurahi. Baraka alijua kuwa bidii na ushirikiano huleta mafanikio.",
  ],
  { title: "Kijiji cha Makali", source: "Riwaya ya kubuni" },
);

const tamthiliaPassage = passage(
  "dialogue",
  [
    "AMINA: Wewe, Baraka, umesoma kitabu changu cha hadithi?",
    "BARAKA: Nimesoma, lakini nilikuwa na kazi za nyumbani, mama.",
    "AMINA: Kitabu ni muhimu sana kwa ujifunzaji na kujiimarisha",
    "BARAKA: Nitarejesha kitabu kesho asubuhi kabla ya shule.",
    "AMINA: Vizuri. Kabla ya hapo, chakula cha mchana kimeandaliwa.",
    "BARAKA: Asante sana, mama. Nitakuja baada ya chakula.",
  ],
  { title: "Tamthilia fupi", source: "Tamthilia ya kubuni" },
);

/* ------------------------------------------------------------------ */
/* 1. Maudhui, dhamira na mtazamo                                      */
/* ------------------------------------------------------------------ */

const vipengeleTable = (missing: boolean) =>
  table(
    ["Dhana", "Maana", "Mfano"],
    [
      [
        "Maudhui",
        "Mada au maneno yanayozungumzwa",
        "Ukame na taabu za kijijini",
      ],
      ["Dhamira", "Lengo au kusudi la mwandishi", "Kujitolea kwa familia"],
      [
        missing ? "?" : "Mtazamo",
        "Namna hadithi inasimuliwa",
        "Msimuliaji anasema 'mimi'",
      ],
    ],
    "Vipengele vya fasihi",
  );

const mtazamoTable = (missing: boolean) =>
  table(
    ["Mtazamo", "Kiambishi", "Mfano"],
    [
      ["Mtu wa kwanza", "mimi", "Mimi nilikwenda sokoni"],
      ["Mtu wa pili", missing ? "?" : "wewe", "Wewe unafikiri nini leo?"],
      ["Mtu wa tatu", "yeye", "Yeye alikwenda sokoni"],
    ],
    "Aina za mtazamo",
  );

const maudhuiDhamira = makeConcept({
  slug: "k8a-maudhui-dhamira-na-mtazamo",
  title: "Maudhui, dhamira na mtazamo",
  summary:
    "Fasihi ni kazi za sanaa za lugha kama riwaya, tamthilia na shairi. Maudhui ni mada inayozungumzwa, dhamira ni lengo la mwandishi, na mtazamo ni namna hadithi inasimuliwa.",
  lesson: {
    objectives: [
      "Kueleza maana ya fasihi, maudhui, dhamira na mtazamo",
      "Kutambua vipengele hivi katika riwaya na tamthilia",
      "Kugundua mtazamo wa mtu wa kwanza, wa pili na wa tatu",
    ],
    explanation: [
      "Fasihi ni kazi za sanaa za lugha zinazowasilisha mawazo na hisia kwa uzuri. Kazi za fasihi ni riwaya, tamthilia, shairi, hadithi fupi, hadithi, ngano, nyimbo na methali. Kila kazi ya fasihi ina vipengele kadhaa vinavyosaidia kuelewa lengo lake.",
      "Maudhui ni mada au maneno yanayozungumzwa au kuzungukwa na kazi ya fasihi. Kwa mfano, riwaya 'Kijiji cha Makali' inazungumzia ukame, ukosefu wa maji na bidii ya kijana. Dhamira ni lengo au kusudi la mwandishi, yani ujumbe au fundisho analokusudia kufikisha kwa msomaji. Kwa riwaya hiyo, dhamira yake ni kuonyesha kuwa bidii na ushirikiano huleta mafanikio.",
      "Mtazamo ni namna msimuliaji anasimulia hadithi. Kuna mtazamo wa mtu wa kwanza, ambapo msimuliaji ni mhusika na anajieleza kwa 'mimi'. Kuna mtazamo wa mtu wa pili, ambapo msimuliaji anazungumza na mhusika kwa 'wewe'. Na kuna mtazamo wa mtu wa tatu, ambapo msimuliaji anasimulia matukio kwa nje na kuangalia kila kitu.",
      "Mtazamo wa mtu wa tatu ni unaotumika zaidi katika riwaya. Kwa mfano, 'Baraka alitembea na kuangalia ardhi' ni sentensi ya mtazamo wa mtu wa tatu, kwa sababu msimuliaji hakujihusisha moja kwa moja na kitendo. Unapohitaji kujua mtazamo, angalia viambishi vinavyotumika: mimi, wewe au yeye.",
    ],
    keyFacts: [
      {
        title: "Fasihi",
        statement:
          "Kazi za sanaa za lugha kama riwaya, tamthilia, shairi na hadithi.",
      },
      {
        title: "Maudhui",
        statement: "Mada au maneno yanayozungumzwa na kazi ya fasihi.",
      },
      {
        title: "Dhamira",
        statement: "Lengo au kusudi la mwandishi katika kazi yake.",
      },
      {
        title: "Mtazamo",
        statement:
          "Namna hadithi inasimuliwa: mtu wa kwanza, wa pili au wa tatu.",
      },
    ],
    workedExample: {
      problem:
        "Riwaya 'Kijiji cha Makali' ina maudhui gani na mtazamo gani hutawala?",
      diagram: riwayaPassage,
      steps: [
        "Maudhui ni mada inayozungumzwa: ukame na ukosefu wa maji.",
        "Dhamira ni lengo la mwandishi: bidii na ushirikiano huleta mafanikio.",
        "Sentensi za riwaya zinatumia 'Baraka alitembea', 'yeye' na 'kijiji kilifurahi' — mtazamo wa mtu wa tatu.",
      ],
      answer:
        "Maudhui ni ukame na utafutaji wa maji; mtazamo ni wa mtu wa tatu.",
    },
    commonMistakes: [
      "Kuchanganya maudhui na dhamira, kwa mfano kudhani maudhui ni lengo la mwandishi",
      "Kudhani mtazamo ni mahali au wakati wa hadithi",
      "Kusahihisha mtazamo kwa kiambishi kilichotumika vibaya",
    ],
    realLifeLink:
      "Unapokisoma riwaya au kutazama tamthilia, utahitaji kujua maudhui na dhamira ili uelewe ujumbe wake. Mtazamo hukusaidia kuiga hadithi.",
    diagrams: [
      vipengeleTable(false),
      mtazamoTable(false),
      img(
        LANG_IMG.storyteller,
        "Msimuliaji wa hadithi",
        "Mtazamo ni Namna msimuliaji anasimulia hadithi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Maudhui",
      statement: "Maudhui ni mada au maneno yanayozungumzwa na kazi ya fasihi.",
    },
    {
      kind: "definition",
      title: "Dhamira",
      statement: "Dhamira ni lengo au kusudi la mwandishi.",
    },
    {
      kind: "definition",
      title: "Mtazamo",
      statement:
        "Mtazamo ni Namna hadithi inasimuliwa: mtu wa kwanza, wa pili au wa tatu.",
    },
  ],
  questions: [
    q1(
      "k8a-maudhui-01",
      "foundation",
      "Fasihi ni nini?",
      mcq(
        [
          "Kazi za sanaa za lugha",
          "Nyaraka za ofisi",
          "Ratiba ya michezo",
          "Kalamu ya mwandishi",
        ],
        0,
      ),
      "Kazi za sanaa za lugha",
      [
        "Fasihi ni kazi za sanaa za lugha kama riwaya na tamthilia.",
        "Kumbuka ufafanuzi wa fasihi.",
      ],
    ),
    q1(
      "k8a-maudhui-02",
      "foundation",
      "Ni kazi ipi ni ya fasihi?",
      mcq(
        ["Barua ya benki", "Riwaya", "Orodha ya bei", "Ajenda ya mkutano"],
        1,
      ),
      "Riwaya",
      [
        "Riwaya ni kazi ndefu ya fasihi ya hadithi.",
        "Nyingine ni nyaraka za kawaida.",
      ],
    ),
    q1(
      "k8a-maudhui-03",
      "foundation",
      "Ni ipi SI YA kazi ya fasihi?",
      mcq(["Shairi", "Tamthilia", "Ripoti ya mvua", "Ngano"], 2),
      "Ripoti ya mvua",
      [
        "Ripoti ni kazi ya habari, si fasihi.",
        "Shairi, tamthilia na ngano ni fasihi.",
      ],
    ),
    q1(
      "k8a-maudhui-04",
      "foundation",
      "Taja kazi moja ya fasihi.",
      text([
        "riwaya",
        "tamthilia",
        "shairi",
        "hadithi fupi",
        "ngano",
        "nyimbo",
        "methali",
        "hadithi",
      ]),
      "Riwaya",
      [
        "Riwaya ni kazi ndefu ya fasihi ya hadithi.",
        "Kazi nyingine ni tamthilia, shairi, hadithi fupi.",
      ],
    ),
    q1(
      "k8a-maudhui-05",
      "foundation",
      "Maudhui ya kazi ya fasihi ni nini?",
      mcq(
        [
          "Mada au maneno yanayozungumzwa",
          "Idadi ya kurasa",
          "Jina la mwandishi",
          "Bei ya kitabu",
        ],
        0,
      ),
      "Mada au maneno yanayozungumzwa",
      [
        "Maudhui ni mada inayozungumzwa na kazi ya fasihi.",
        "Maudhui si jumla ya kurasa wala bei.",
      ],
    ),
    q1(
      "k8a-maudhui-06",
      "foundation",
      "Dhamira ni nini?",
      mcq(
        [
          "Lengo au kusudi la mwandishi",
          "Mahali kitendo kinatokea",
          "Wakati wa matukio",
          "Jina la mhusika",
        ],
        0,
      ),
      "Lengo au kusudi la mwandishi",
      [
        "Dhamira ni lengo au kusudi la mwandishi.",
        "Mahali na wakati ni vipengele tofauti.",
      ],
    ),
    q1(
      "k8a-maudhui-07",
      "foundation",
      "Mtazamo ni nini?",
      mcq(
        [
          "Namna hadithi inasimuliwa",
          "Idadi ya wahusika",
          "Wimbo wa shairi",
          "Mizani ya ubeti",
        ],
        0,
      ),
      "Namna hadithi inasimuliwa",
      [
        "Mtazamo ni Namna msimuliaji anasimulia hadithi.",
        "Idadi ya wahusika ni kitu kingine.",
      ],
    ),
    q1(
      "k8a-maudhui-08",
      "foundation",
      "Riwaya 'Kijiji cha Makali' inahusu nini?",
      mcq(
        [
          "Ukame na utafutaji wa maji",
          "Sherehe ya harusi",
          "Shule ya askari",
          "Soko la Jimbo",
        ],
        0,
      ),
      "Ukame na utafutaji wa maji",
      [
        "Kijiji kilipata ukame na watu walikosa maji.",
        "Soma aya za kwanza za kifungu.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-maudhui-09",
      "foundation",
      "Ni nani aliamua kuchimba kisima kipya?",
      mcq(["Mzee Juma", "Baraka", "Neema", "Mwalimu"], 1),
      "Baraka",
      [
        "Baraka hakukata tamaa na akamwambia babake ameachimba kisima.",
        "Soma aya ya pili.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-maudhui-10",
      "foundation",
      "Taja mtazamo mmoja unaotumika katika fasihi.",
      text(["mtu wa kwanza", "mtu wa pili", "mtu wa tatu"]),
      "Mtu wa tatu",
      [
        "Mtazamo wa mtu wa tatu hutawala riwaya nyingi.",
        "Mengine ni wa kwanza na wa pili.",
      ],
    ),
    q1(
      "k8a-maudhui-11",
      "foundation",
      "Sentensi 'Mimi nilikwenda sokoni asubuhi' ina mtazamo wa nani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 0),
      "Mtu wa kwanza",
      [
        "Kiambishi 'mimi' huonyesha mtazamo wa mtu wa kwanza.",
        "Tazama kiambishi kilichotumika.",
      ],
    ),
    bq({
      key: "k8a-maudhui-12",
      difficulty: "standard",
      prompt: "Tofautisha 'maudhui' na 'dhamira' kwa sentensi moja.",
      answer: text([
        "maudhui ni mada inayozungumzwa na dhamira ni lengo la mwandishi",
        "maudhui ni maneno yanayozungumzwa na dhamira ni kusudi la mwandishi",
      ]),
      finalAnswer:
        "Maudhui ni mada inayozungumzwa; dhamira ni lengo la mwandishi.",
      steps: [
        [
          "Maudhui ni mada au maneno yanayozungumzwa na kazi ya fasihi.",
          "Tofautisha neno la kwanza.",
          "B1",
        ],
        [
          "Dhamira ni lengo au kusudi la mwandishi.",
          "Tofautisha neno la pili.",
          "A1",
        ],
      ],
      notes: ["Sentensi moja inayojumuisha voti mbili inakubalika."],
    }),
    q1(
      "k8a-maudhui-13",
      "standard",
      "Ni mtazamo gani unaotumia kiambishi 'wewe'?",
      mcq(
        [
          "Mtazamo wa mtu wa kwanza",
          "Mtazamo wa mtu wa pili",
          "Mtazamo wa mtu wa tatu",
          "Hakuna",
        ],
        1,
      ),
      "Mtazamo wa mtu wa pili",
      [
        "'Wewe' ni kiambishi cha mtazamo wa mtu wa pili.",
        "Mtazamo wa kwanza hutumia 'mimi'.",
      ],
      mtazamoTable(true),
    ),
    q1(
      "k8a-maudhui-14",
      "standard",
      "Sentensi 'Yeye alikwenda sokoni' ina mtazamo wa nani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 2),
      "Mtu wa tatu",
      [
        "Kiambishi 'yeye' huonyesha mtazamo wa mtu wa tatu.",
        "Msimuliaji anaangalia matukio kwa nje.",
      ],
    ),
    q1(
      "k8a-maudhui-15",
      "standard",
      "Ni dhana gani ya fasihi inayohusu 'lengo la mwandishi'?",
      mcq(["Maudhui", "Dhamira", "Mtazamo", "Wasifu"], 1),
      "Dhamira",
      [
        "Dhamira ni lengo au kusudi la mwandishi.",
        "Maudhui ni mada inayozungumzwa.",
      ],
    ),
    q1(
      "k8a-maudhui-16",
      "standard",
      "Baraka alifanya nini kila asubuhi?",
      mcq(
        [
          "Alipika chakula",
          "Alitembea na kuangalia ardhi",
          "Alifanya kazi sokoni",
          "Alisoma kitabu",
        ],
        1,
      ),
      "Alitembea na kuangalia ardhi",
      ["Alitafuta alama za mahali pabaya pa maji.", "Soma aya ya tatu."],
      riwayaPassage,
    ),
    bq({
      key: "k8a-maudhui-17",
      difficulty: "standard",
      prompt:
        "Andika sentensi moja kwa mtazamo wa mtu wa kwanza na moja kwa mtazamo wa mtu wa tatu.",
      answer: text([
        "mimi nilikwenda na yeye alikwenda",
        "mimi nilifanya na yeye alifanya",
      ]),
      finalAnswer:
        "Mfano: 'Mimi nilikwenda sokoni' na 'Yeye alikwenda sokoni.'",
      steps: [
        [
          "Tumia kiambishi 'mimi' kwa sentensi ya kwanza.",
          "Mtazamo wa mtu wa kwanza.",
          "B1",
        ],
        [
          "Tumia 'yeye' au jina la mhusika kwa sentensi ya tatu.",
          "Mtazamo wa mtu wa tatu.",
          "A1",
        ],
      ],
      notes: [
        "Sentensi zozote sahihi zinazotumia viambishi sahihi zinakubalika.",
      ],
    }),
    q1(
      "k8a-maudhui-18",
      "standard",
      "Lipini ni dhana ya 'maudhui'?",
      mcq(
        [
          "Mada au maneno yanayozungumzwa",
          "Lengo la mwandishi",
          "Namna hadithi inasimuliwa",
          "Mizani ya mishororo",
        ],
        0,
      ),
      "Mada au maneno yanayozungumzwa",
      [
        "Maudhui ni mada inayozungumzwa na kazi ya fasihi.",
        "Lengo ni dhamira, si maudhui.",
      ],
    ),
    q1(
      "k8a-maudhui-19",
      "standard",
      "Kazi ya fasihi inayochezwa jukwaani inaitwa?",
      mcq(["Riwaya", "Tamthilia", "Barua", "Ripoti"], 1),
      "Tamthilia",
      [
        "Tamthilia ni kazi ya fasihi inayochezwa jukwaani.",
        "Riwaya ni hadithi ndefu ya kusoma.",
      ],
    ),
    bq({
      key: "k8a-maudhui-20",
      difficulty: "standard",
      prompt: "Taja vipengele viwili vya fasihi.",
      answer: text([
        "wahusika na maudhui",
        "maudhui na dhamira",
        "dhamira na mtazamo",
        "wahusika na mahali",
        "mahalo na wakati",
      ]),
      finalAnswer: "Mfano: wahusika na maudhui",
      steps: [
        [
          "Kila kazi ya fasihi ina vipengele kama wahusika, maudhui, dhamira, mtazamo, mahali na wakati.",
          "Tambua vipengele vya fasihi.",
          "B1",
        ],
        ["Taja vipengele viwili vyovyote sahihi.", "Lazima vitawane.", "A1"],
      ],
      notes: ["Vipengele vyovyote viwili sahihi vinakubalika."],
    }),
    q1(
      "k8a-maudhui-21",
      "standard",
      "Ni ipi sentensi yenye mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    q1(
      "k8a-maudhui-22",
      "standard",
      "Maudhui ya riwaya 'Kijiji cha Makali' ni nini?",
      mcq(
        [
          "Ukame na utafutaji wa maji",
          "Mapenzi ya kijana na msichana",
          "Ustadi wa kufuga ng'ombe",
          "Ujanja wa mchuuzi sokoni",
        ],
        0,
      ),
      "Ukame na utafutaji wa maji",
      [
        "Kijiji kilipata ukame na Baraka akatafuta maji.",
        "Soma aya za kwanza.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-maudhui-23",
      "standard",
      "Dhamira ya riwaya 'Kijiji cha Makali' ni nini?",
      mcq(
        [
          "Kuonyesha kuwa bidii na ushirikiano huleta mafanikio",
          "Kuuonyesha uchafu wa mitaa",
          "Kufundisha uvuvi",
          "Kusifu uzuri wa soko",
        ],
        0,
      ),
      "Kuonyesha kuwa bidii na ushirikiano huleta mafanikio",
      [
        "Aya ya mwisho inasema bidii na ushirikiano huleta mafanikio.",
        "Dhamira ni lengo la mwandishi.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-maudhui-24",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa tatu?",
      mcq(
        [
          "Mimi nilitembea sokoni",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi walicheza uwanjani",
          "Sisi tulifika asubuhi",
        ],
        2,
      ),
      "Wanafunzi walicheza uwanjani",
      [
        "Sentensi hiyo inasimulia matukio kwa nje bila kiambishi cha mtazamo.",
        "Nyingine hutumia 'mimi', 'wewe' au 'sisi'.",
      ],
    ),
    bq({
      key: "k8a-maudhui-25",
      difficulty: "advanced",
      prompt:
        "Changanua tofauti kati ya maudhui na dhamira kwa kutumia riwaya 'Kijiji cha Makali'.",
      answer: text([
        "maudhui ni ukame na utafutaji wa maji; dhamira ni bidii na ushirikiano huleta mafanikio",
      ]),
      finalAnswer:
        "Maudhui ni ukame na utafutaji wa maji; dhamira ni bidii na ushirikiano huleta mafanikio.",
      steps: [
        [
          "Maudhui ni mada inayozungumzwa: ukame na ukosefu wa maji.",
          "Soma ay za kwanza.",
          "B1",
        ],
        [
          "Dhamira ni lengo la mwandishi: bidii na ushirikiano huleta mafanikio.",
          "Soma aya ya mwisho.",
          "A1",
        ],
      ],
      notes: [
        "Jibu la kupotosha: 'maudhui ni bidii' ni makosa — bidii ni dhamira.",
      ],
    }),
    q1(
      "k8a-maudhui-26",
      "advanced",
      "Kwa nini mwandishi anatumia mtazamo wa mtu wa tatu katika riwaya nyingi?",
      mcq(
        [
          "Ili kuonyesha matukio yote kwa ufasaha",
          "Ili kuficha jina la mhusika",
          "Ili kuufanya hadithi kuwa fupi",
          "Ili kuonyesha tu hisia za mwandishi",
        ],
        0,
      ),
      "Ili kuonyesha matukio yote kwa ufasaha",
      [
        "Mtazamo wa mtu wa tatu huruhusu msimuliaji kuona kila kitu.",
        "Hii hufanya riwaya iwe wazi.",
      ],
    ),
    q1(
      "k8a-maudhui-27",
      "advanced",
      "Sentensi 'Sisi tulifika kijijini alfajiri' ina mtazamo wa nani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 0),
      "Mtu wa kwanza",
      [
        "'Sisi' ni kiambishi cha mtazamo wa mtu wa kwanza (wingu).",
        "Wewe ni wa pili; yeye ni wa tatu.",
      ],
    ),
    bq({
      key: "k8a-maudhui-28",
      difficulty: "advanced",
      prompt:
        "Eleza thamani ya kutambua maudhui na dhamira ya kazi ya fasihi kwa msomaji.",
      answer: text([
        "husaidia kuelewa ujumbe na lengo la kazi",
        "hufanya msomaji aelewe maudhui na lengo la mwandishi",
      ]),
      finalAnswer:
        "Husaidia msomaji kuelewa ujumbe na lengo la kazi ya fasihi.",
      steps: [
        [
          "Kujua maudhui husaidia kuelewa mada inayozungumzwa.",
          "Maudhui ni mada ya kazi.",
          "B1",
        ],
        [
          "Kujua dhamira husaidia kuelewa lengo la mwandishi.",
          "Dhamira ni lengo la mwandishi.",
          "A1",
        ],
      ],
      notes: ["Jibu lolote linaloeleza faida za uelewa unakubalika."],
    }),
    q1(
      "k8a-maudhui-29",
      "advanced",
      "Ni ipi dhana inayohusiana na 'lengo la mwandishi'?",
      mcq(["Maudhui", "Dhamira", "Mtazamo", "Wasifu"], 1),
      "Dhamira",
      [
        "Dhamira ni lengo au kusudi la mwandishi.",
        "Maudhui ni mada, mtazamo ni Namna hadithi inasimuliwa.",
      ],
    ),
    bq({
      key: "k8a-maudhui-30",
      difficulty: "advanced",
      prompt:
        "Tofautisha mtazamo wa mtu wa kwanza na wa mtu wa tatu kwa kutoa mfano wa kila mmoja.",
      answer: text(["mtu wa kwanza anasema mimi; mtu wa tatu anasimulia nje"]),
      finalAnswer:
        "Mtu wa kwanza hutumia 'mimi'; mtu wa tatu hutumia 'yeye' na kuangalia nje.",
      steps: [
        [
          "Mtu wa kwanza ni mhusika anayesimulia hadithi yake kwa 'mimi'.",
          "Mfano: 'Mimi nilikwenda sokoni.'",
          "B1",
        ],
        [
          "Mtu wa tatu ni msimuliaji anayeangalia matukio yote kwa nje kwa 'yeye'.",
          "Mfano: 'Yeye alikwenda sokoni.'",
          "A1",
        ],
      ],
      notes: ["Mfano wowote sahihi wa kila mtazamo unakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Wasifu, wahusika, mahali, wakati na mpangilio                     */
/* ------------------------------------------------------------------ */

const wahusikaTable = (missing: boolean) =>
  table(
    ["Aina ya mhusika", "Jukumu", "Mfano"],
    [
      ["Mhusika mkuu", "Hubeba hadithi", "Baraka"],
      ["Mhusika msaidizi", "Husaidia mhusika mkuu", "Baba yake"],
      [missing ? "?" : "Wahusika wengine", "Maelezo", "Wanakijiji"],
    ],
    "Aina za wahusika",
  );

const mpangilioFlow = flow(
  "Mpangilio wa hadithi",
  [
    [
      "Uanzaji/utangulizi",
      "Huanzisha hadithi na kumtambulisha msomaji na dunia yake.",
      "eye",
    ],
    ["Matukio", "Matukio muhimu yanayofuatana na kuunda hadithi.", "zap"],
    ["Hitimisho/mwisho", "Matokeo ya matukio na fundisho la hadithi.", "check"],
  ],
  { caption: "Hadithi hupangwa katika mpangilio huu." },
);

const wasifuWahusika = makeConcept({
  slug: "k8a-wasifu-wahusika-na-mtiririko",
  title: "Wasifu, wahusika, mahali, wakati na mpangilio",
  summary:
    "Wasifu ni maelezo ya mhusika; wahusika ni watu wanaohusika; mahali na wakati ni muktadha; na mpangilio ni utaratibu wa matukio katika hadithi.",
  lesson: {
    objectives: [
      "Kueleza maana ya wasifu, wahusika, mahali, wakati na mpangilio",
      "Kutambua aina za wahusika katika riwaya na tamthilia",
      "Kuelewa mpangilio wa hadithi: utangulizi, matukio na hitimisho",
    ],
    explanation: [
      "Wasifu ni maelezo ya mhusika yanayoeleza muonekano wake, tabia yake, hisia zake na mienendo yake. Mhusika anaweza kuwa mzima au kijana, mwenye tabia njema au mbaya. Wasifu husaidia msomaji kumjua mhusika na kuelewa matendo yake.",
      "Wahusika ni watu au viumbe vinavyohusika katika hadithi. Kuna mhusika mkuu anayebeba hadithi, mhusika msaidizi anayemsaidia, na wahusika wengine wenye jukumu ndogo. Katika riwaya 'Kijiji cha Makali', Baraka ni mhusika mkuu na babake ni msaidizi.",
      "Mahali ni mahali ambapo matukio yanatokea, kama kijiji, shuleni au sokoni. Wakati ni muda au zamani, kama zamani, leo, asubuhi, jioni au msimu wa ukame. Mahali na wakati hufanya hadithi iwe na muktadha.",
      "Mpangilio ni utaratibu wa matukio katika hadithi. Hadithi huanza na utangulizi unaomuingiza msomaji, ikifuatiwa na matukio muhimu, na hatimaye hitimisho linaloonyesha matokeo na fundisho. Mchoro wa mpangilio unaonyesha hatua hizi.",
    ],
    keyFacts: [
      {
        title: "Wasifu",
        statement:
          "Maelezo ya mhusika yanayoeleza muonekano, tabia na hisia zake.",
      },
      {
        title: "Wahusika",
        statement:
          "Watu au viumbe vinavyohusika: mhusika mkuu, msaidizi na wengine.",
      },
      {
        title: "Mahali na wakati",
        statement: "Mahali ni mahali pa matukio; wakati ni muda au zamani.",
      },
      {
        title: "Mpangilio",
        statement: "Utaratibu wa hadithi: utangulizi, matukio na hitimisho.",
      },
    ],
    workedExample: {
      problem: "Tambua wasifu wa Baraka na mhusika wake mkubwa katika riwaya.",
      diagram: riwayaPassage,
      steps: [
        "Baraka ni kijana wa miaka kumi na mitano, mwenye bidii na hakukatata tamaa.",
        "Baba yake ni msaidizi aliyemsaidia kuamua kuchimba kisima.",
      ],
      answer:
        "Wasifu wa Baraka ni ya kijana mwenye bidii; baba yake ni msaidizi.",
    },
    commonMistakes: [
      "Kuchanganya wasifu na hisia — wasifu ni maelezo ya mhusika, si hisia tu",
      "Kudhani wahusika ni mali au vitu, lakini ni watu au viumbe",
      "Kusahihisha mpangilio na kuingiza matukio kabla ya utangulizi",
    ],
    realLifeLink:
      "Unaposoma riwaya au tamthilia, unahitaji kujua wasifu wa wahusika ili uelewe tabia zao. Mahali na wakati hukusaidia kufikiria mandhari.",
    diagrams: [
      wahusikaTable(false),
      mpangilioFlow,
      img(
        LANG_IMG.familyStory,
        "Hadithi ya familia",
        "Wasifu ni maelezo ya mhusika; wahusika ni watu wanaohusika.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Wasifu",
      statement:
        "Wasifu ni maelezo ya mhusika yanayoeleza muonekano, tabia na hisia zake.",
    },
    {
      kind: "definition",
      title: "Wahusika",
      statement: "Watu au viumbe vinavyohusika katika hadithi.",
    },
    {
      kind: "definition",
      title: "Mpangilio",
      statement: "Utaratibu wa hadithi: utangulizi, matukio na hitimisho.",
    },
  ],
  questions: [
    q1(
      "k8a-wasifu-01",
      "foundation",
      "Wasifu ni nini?",
      mcq(
        [
          "Maelezo ya mhusika yanayoeleza muonekano na tabia yake",
          "Jina la mhusika",
          "Mahali kitendo kinatokea",
          "Idadi ya wahusika",
        ],
        0,
      ),
      "Maelezo ya mhusika yanayoeleza muonekano na tabia yake",
      ["Wasifu ni maelezo ya mhusika.", "Tabia na hisia ni sehemu ya wasifu."],
    ),
    q1(
      "k8a-wasifu-02",
      "foundation",
      "Wahusika ni nani?",
      mcq(
        [
          "Watu au viumbe vinavyohusika katika hadithi",
          "Vitu vyote vya nyumbani",
          "Majina ya miji",
          "Miziki ya tamthilia",
        ],
        0,
      ),
      "Watu au viumbe vinavyohusika katika hadithi",
      [
        "Wahusika ni watu au viumbe vinavyohusika.",
        "Sio vitu wala majina ya miji.",
      ],
    ),
    q1(
      "k8a-wasifu-03",
      "foundation",
      "Mahali katika hadithi ni nini?",
      mcq(
        [
          "Mahali ambapo matukio yanatokea",
          "Wakati wa matukio",
          "Tabia ya mhusika",
          "Jina la mwandishi",
        ],
        0,
      ),
      "Mahali ambapo matukio yanatokea",
      [
        "Mahali ni mahali pa matukio kama kijijini au shuleni.",
        "Wakati ni muda, si mahali.",
      ],
    ),
    q1(
      "k8a-wasifu-04",
      "foundation",
      "Wakati katika hadithi ni nini?",
      mcq(
        [
          "Muda au zamani ya matukio",
          "Mahali pa matukio",
          "Jina la mhusika",
          "Wimbo wa tamthilia",
        ],
        0,
      ),
      "Muda au zamani ya matukio",
      [
        "Wakati ni muda kama asubuhi, jioni au zamani.",
        "Mahali ni mahali pa matukio.",
      ],
    ),
    q1(
      "k8a-wasifu-05",
      "foundation",
      "Mpangilio wa hadithi ni nini?",
      mcq(
        [
          "Utaratibu wa matukio: utangulizi, matukio na hitimisho",
          "Idadi ya wahusika",
          "Maelezo ya mahali",
          "Wimbo wa tamthilia",
        ],
        0,
      ),
      "Utaratibu wa matukio: utangulizi, matukio na hitimisho",
      [
        "Mpangilio ni utaratibu wa matukio.",
        "Hatua tatu ni utangulizi, matukio na hitimisho.",
      ],
    ),
    q1(
      "k8a-wasifu-06",
      "foundation",
      "Mhusika mkuu ni nani?",
      mcq(
        [
          "Mhusika anayebeba hadithi",
          "Mhusika anayemsaidia",
          "Mhusika wa mwisho",
          "Mhusika wa pili",
        ],
        0,
      ),
      "Mhusika anayebeba hadithi",
      ["Mhusika mkuu ni mhusika anayebeba hadithi.", "Msindikizaji husaidia."],
    ),
    q1(
      "k8a-wasifu-07",
      "foundation",
      "Mhusika msaidizi ni nani?",
      mcq(
        [
          "Mhusika anayemsaidia mhusika mkuu",
          "Mhusika anayebeba hadithi",
          "Mhusika wa mwisho",
          "Mhusika wa pili",
        ],
        0,
      ),
      "Mhusika anayemsaidia mhusika mkuu",
      ["Msindikizaji husaidia mhusika mkuu.", "Mhusika mkuu ni tofauti."],
    ),
    q1(
      "k8a-wasifu-08",
      "foundation",
      "Mhusika mkuu wa riwaya 'Kijiji cha Makali' ni nani?",
      mcq(["Baraka", "Mzee Juma", "Neema", "Mwalimu"], 0),
      "Baraka",
      ["Baraka ndie mhusika mkuu wa riwaya.", "Babake ni msaidizi."],
      riwayaPassage,
    ),
    q1(
      "k8a-wasifu-09",
      "foundation",
      "Baba yake ni aina gani ya mhusika?",
      mcq(
        [
          "Mhusika msaidizi",
          "Mhusika mkuu",
          "Mhusika wa mwisho",
          "Mhusika wa pili",
        ],
        0,
      ),
      "Mhusika msaidizi",
      ["Baba yake alimwambia Baraka na kumshauri.", "Yeye si mhusika mkuu."],
      riwayaPassage,
    ),
    q1(
      "k8a-wasifu-10",
      "foundation",
      "Taja sehemu moja ya wasifu ya mhusika.",
      text(["muonekano", "tabia", "hisia", "mienendo"]),
      "Tabia",
      [
        "Wasifu hujumuisha muonekano, tabia, hisia na mienendo.",
        "Sehemu yoyote sahihi inakubalika.",
      ],
    ),
    q1(
      "k8a-wasifu-11",
      "foundation",
      "Hatua ya kwanza ya mpangilio wa hadithi ni ipi?",
      mcq(["Hitimisho", "Utangulizi", "Matukio", "Mwisho"], 1),
      "Utangulizi",
      [
        "Utangulizi huanzisha hadithi.",
        "Matukio huja baada, hitimisho mwishoni.",
      ],
      mpangilioFlow,
    ),
    q1(
      "k8a-wasifu-12",
      "foundation",
      "Hatua ya mwisho ya mpangilio wa hadithi ni ipi?",
      mcq(["Utangulizi", "Matukio", "Hitimisho", "Uanzaji"], 2),
      "Hitimisho",
      ["Hitimisho huonyesha matokeo na fundisho.", "Inakuja baada ya matukio."],
      mpangilioFlow,
    ),
    q1(
      "k8a-wasifu-13",
      "standard",
      "Ni ipi sentensi ya wasifu sahihi?",
      mcq(
        [
          "Baraka ni kijana wa miaka kumi na mitano mwenye bidii",
          "Baraka anapenda kula",
          "Baraka alitembea",
          "Baraka alifanya kazi",
        ],
        0,
      ),
      "Baraka ni kijana wa miaka kumi na mitano mwenye bidii",
      [
        "Wasifu hujumuisha umri, muonekano na tabia.",
        "Sentensi nyingine ni matukio tu.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-wasifu-14",
      "standard",
      "Wasifu wa Baraka unajumuisha nini?",
      mcq(
        [
          "Umri, muonekano na tabia",
          "Jina na bei",
          "Mahali na wakati",
          "Wimbo na ubeti",
        ],
        0,
      ),
      "Umri, muonekano na tabia",
      [
        "Wasifu hujumuisha umri, muonekano, tabia na hisia.",
        "Mahali na wakati ni vipengele tofauti.",
      ],
    ),
    q1(
      "k8a-wasifu-15",
      "standard",
      "Mahali pa matukio katika riwaya 'Kijiji cha Makali' ni?",
      mcq(["Kijijini", "Shuleni", "Sokoni", "Mbugani"], 0),
      "Kijijini",
      [
        "Kijiji cha Makali ndicho mahali pa matukio.",
        "Soma kichwa cha kifungu.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-wasifu-16",
      "standard",
      "Wakati wa matukio ni ipi?",
      mcq(
        ["Zamani za ukame", "Leo asubuhi", "Kesho jioni", "Mwisho wa wiki"],
        0,
      ),
      "Zamani za ukame",
      [
        "Riwaya inazungumzia ukame, kwa hivyo ni zamani za ukame.",
        "Wakati ni muda wa matukio.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-wasifu-17",
      "standard",
      "Ni ipi ni sentensi ya mahali?",
      mcq(
        [
          "Walicheza uwanjani",
          "Alikuwa mwenye bidii",
          "Alifika alfajiri",
          "Alisoma kitabu",
        ],
        0,
      ),
      "Walicheza uwanjani",
      ["Uwanjani ni mahali; sentensi nyingine ni tabia, wakati au kitendo."],
    ),
    q1(
      "k8a-wasifu-18",
      "standard",
      "Ni ipi ni sentensi ya wakati?",
      mcq(
        [
          "Walicheza uwanjani",
          "Alifika alfajiri",
          "Alikuwa mwenye bidii",
          "Alisoma kitabu",
        ],
        1,
      ),
      "Alifika alfajiri",
      ["Alfajiri ni wakati; sentensi nyingine ni mahali, tabia au kitendo."],
    ),
    bq({
      key: "k8a-wasifu-19",
      difficulty: "standard",
      prompt: "Tofautisha 'wasifu' na 'wahusika'.",
      answer: text([
        "wasifu ni maelezo ya mhusika na wahusika ni watu vinavyohusika",
      ]),
      finalAnswer:
        "Wasifu ni maelezo ya mhusika; wahusika ni watu vinavyohusika.",
      steps: [
        [
          "Wasifu ni maelezo yanayoeleza muonekano, tabia na hisia za mhusika.",
          "Fafanua wasifu.",
          "B1",
        ],
        [
          "Wahusika ni watu au viumbe vinavyohusika katika hadithi.",
          "Fafanua wahusika.",
          "A1",
        ],
      ],
      notes: [
        "Jibu lolote linaloonyesha tofauti na ufafanuzi sahihi linakubalika.",
      ],
    }),
    q1(
      "k8a-wasifu-20",
      "standard",
      "Ni ipi ni sentensi ya mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    q1(
      "k8a-wasifu-21",
      "standard",
      "Ni ipi ni sentensi ya mtazamo wa mtu wa pili?",
      mcq(
        [
          "Mimi nilikwenda sokoni",
          "Wewe unasoma kitabu gani?",
          "Yeye alikwenda sokoni",
          "Wanafunzi walicheza uwanjani",
        ],
        1,
      ),
      "Wewe unasoma kitabu gani?",
      [
        "'Wewe' ni kiambishi cha mtazamo wa mtu wa pili.",
        "Mimi ni wa kwanza, yeye ni wa tatu.",
      ],
    ),
    q1(
      "k8a-wasifu-22",
      "standard",
      "Ni ipi ni sentensi ya mtazamo wa mtu wa tatu?",
      mcq(
        [
          "Mimi nilitembea sokoni",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi walicheza uwanjani",
          "Sisi tulifika asubuhi",
        ],
        2,
      ),
      "Wanafunzi walicheza uwanjani",
      [
        "Sentensi hiyo inasimulia matukio kwa nje bila kiambishi cha mtazamo.",
        "Nyingine hutumia 'mimi', 'wewe' au 'sisi'.",
      ],
    ),
    bq({
      key: "k8a-wasifu-23",
      difficulty: "standard",
      prompt:
        "Taja vipengele viwili vya hadithi na ueleze kila kimoja kwa kifupi.",
      answer: text([
        "wahusika na wasifu",
        "mahalo na wakati",
        "mpangilio na wasifu",
        "wahusika na mahali",
      ]),
      finalAnswer:
        "Mfano: wahusika ni watu vinavyohusika; wasifu ni maelezo yao.",
      steps: [
        [
          "Taja vipengele viwili vyovyote: wahusika, wasifu, mahali, wakati, mpangilio.",
          "Tambua vipengele vya hadithi.",
          "B1",
        ],
        [
          "Eleza kila kimoja kwa kifupi.",
          "Mfano: wahusika ni watu vinavyohusika.",
          "A1",
        ],
      ],
      notes: [
        "Vipengele vyovyote viwili sahihi na maelezo mafupi yanakubalika.",
      ],
    }),
    q1(
      "k8a-wasifu-24",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    bq({
      key: "k8a-wasifu-25",
      difficulty: "advanced",
      prompt:
        "Changanua tofauti kati ya 'wasifu' na 'watu na viumbe vinavyohusika katika hadithi' kwa exemplos kutoka riwaya.",
      answer: text([
        "wasifu ni maelezo ya Baraka; wahusika ni Baraka na baba yake",
      ]),
      finalAnswer:
        "Wasifu ni maelezo ya Baraka; wahusika ni Baraka na baba yake.",
      steps: [
        [
          "Wasifu ni maelezo ya mhusika: Baraka ni kijana wa miaka kumi na mitano mwenye bidii.",
          "Tofautisha wasifu.",
          "B1",
        ],
        [
          "Wahusika ni watu vinavyohusika: Baraka ni mhusika mkuu na baba yake ni msaidizi.",
          "Tofautisha wahusika.",
          "A1",
        ],
      ],
      notes: [
        "Jibu lolote linaloonyesha tofauti na ufafanuzi sahihi linakubalika.",
      ],
    }),
    q1(
      "k8a-wasifu-26",
      "advanced",
      "Kwa nini mwandishi anatumia wasifu wa kina katika riwaya?",
      mcq(
        [
          "Ili kumfanya msomaji aelewe tabia na mienendo ya mhusika",
          "Ili kufanya riwaya iwe fupi",
          "Ili kuficha hadithi",
          "Ili kuonyesha tu mahali",
        ],
        0,
      ),
      "Ili kumfanya msomaji aelewe tabia na mienendo ya mhusika",
      [
        "Wasifu wa kina husaidia kuelewa tabia za mhusika.",
        "Hii hufanya riwaya iwe ya kuvutia.",
      ],
    ),
    q1(
      "k8a-wasifu-27",
      "advanced",
      "Sentensi 'Sisi tulifika kijijini alfajiri' ina mtazamo wa nani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 0),
      "Mtu wa kwanza",
      [
        "'Sisi' ni kiambishi cha mtazamo wa mtu wa kwanza (wingu).",
        "Wewe ni wa pili; yeye ni wa tatu.",
      ],
    ),
    bq({
      key: "k8a-wasifu-28",
      difficulty: "advanced",
      prompt:
        "Eleza thamani ya kutambua wasifu na wahusika katika riwaya kwa msomaji.",
      answer: text([
        "husaidia kuelewa tabia na mienendo ya wahusika",
        "hufanya msomaji aelewe tabia za wahusika",
      ]),
      finalAnswer: "Husaidia msomaji kuelewa tabia na mienendo ya wahusika.",
      steps: [
        [
          "Kujua wasifu husaidia kuelewa tabia za mhusika.",
          "Wasifu ni maelezo ya mhusika.",
          "B1",
        ],
        [
          "Kujua wahusika husaidia kuelewa mienendo yao.",
          "Wahusika ni watu vinavyohusika.",
          "A1",
        ],
      ],
      notes: ["Jibu lolote linaloeleza faida za uelewa unakubalika."],
    }),
    q1(
      "k8a-wasifu-29",
      "advanced",
      "Ni ipi dhana inayohusiana na 'maelezo ya mhusika'?",
      mcq(["Wahusika", "Wasifu", "Mahali", "Wakati"], 1),
      "Wasifu",
      ["Wasifu ni maelezo ya mhusika.", "Wahusika ni watu vinavyohusika."],
    ),
    bq({
      key: "k8a-wasifu-30",
      difficulty: "advanced",
      prompt:
        "Tofautisha 'wasifu' na 'watu na viumbe vinavyohusika katika hadithi' kwa kutoa mfano wa kila mmoja.",
      answer: text([
        "wasifu ni maelezo ya mhusika; wahusika ni watu vinavyohusika",
      ]),
      finalAnswer:
        "Wasifu ni maelezo ya mhusika; wahusika ni watu vinavyohusika.",
      steps: [
        [
          "Wasifu ni maelezo ya mhusika yanayoeleza muonekano, tabia na hisia.",
          "Mfano: 'Baraka ni kijana wa miaka kumi na mitano mwenye bidii.'",
          "B1",
        ],
        [
          "Wahusika ni watu au viumbe vinavyohusika katika hadithi.",
          "Mfano: 'Baraka na baba yake ni wahusika wa riwaya.'",
          "A1",
        ],
      ],
      notes: ["Mfano wowote sahihi wa kila dhana unakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Riwaya                                                         */
/* ------------------------------------------------------------------ */

const riwayaVipengele = table(
  ["Vipengele", "Maana", "Mfano katika riwaya"],
  [
    [
      "Kiini cha hadithi",
      "Hoja kuu au kusudi la hadithi",
      "Bidii na ushirikiano huleta mafanikio",
    ],
    ["Wahusika", "Watu vinavyohusika", "Baraka na baba yake"],
    [
      "Mahali na wakati",
      "Muktadha wa matukio",
      "Kijiji cha Makali wakati wa ukame",
    ],
    ["Mtazamo", "Namna hadithi inasimuliwa", "Mtu wa tatu"],
  ],
  "Vipengele vya riwaya",
);

const riwaya = makeConcept({
  slug: "k8a-riwaya",
  title: "Riwaya",
  summary:
    "Riwaya ni kazi ndefu ya fasihi ya hadithi inayoandikwa. Ina vipengele kama wahusika, mahali, wakati, maudhui, dhamira na mtazamo.",
  lesson: {
    objectives: [
      "Kueleza maana na vipengele vya riwaya",
      "Kutambua vipengele vya riwaya katika kifungu",
      "Kufahamu kuwa riwaya ni hadithi ndefu ya kusoma",
    ],
    explanation: [
      "Riwaya ni kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa, tofauti na tamthilia inayochezwa. Riwaya ina sura au matukio mengi yanayofuatana, na wahusika wengi wanaohusika katika matukio.",
      "Vipengele vya riwaya ni kiini cha hadithi, wahusika, mahali na wakati, mtazamo, maudhui na dhamira. Kiini cha hadithi ni hoja kuu au kusudi la hadithi. Wahusika ni watu vinavyohusika. Mahali na wakati ni muktadha wa matukio.",
      "Riwaya hutumia mtazamo wa mtu wa tatu zaidi, ingawa kuna riwaya zinazotumia mtazamo wa mtu wa kwanza. Riwaya 'Kijiji cha Makali' inatumia mtazamo wa mtu wa tatu na inahusu ukame, utafutaji wa maji na bidii ya kijana.",
      "Unaposoma riwaya, ni muhimu kutambua vipengele vyake ili uelewe hadithi na lengo lake. Jedwali la vipengele linaonyesha sehemu zake na mifano yake.",
    ],
    keyFacts: [
      {
        title: "Riwaya",
        statement: "Kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa.",
      },
      {
        title: "Kiini cha hadithi",
        statement: "Hoja kuu au kusudi la hadithi.",
      },
      {
        title: "Wahusika",
        statement: "Watu vinavyohusika katika riwaya.",
      },
      {
        title: "Mtazamo",
        statement: "Namna riwaya inasimuliwa, mara nyingi wa mtu wa tatu.",
      },
    ],
    workedExample: {
      problem: "Tambua vipengele vya riwaya 'Kijiji cha Makali'.",
      diagram: riwayaVipengele,
      steps: [
        "Kiini cha hadithi ni bidii na ushirikiano huleta mafanikio.",
        "Wahusika ni Baraka na baba yake; mahali ni kijiji cha Makali wakati wa ukame.",
        "Mtazamo ni wa mtu wa tatu.",
      ],
      answer: "Vipengele ni kiini, wahusika, mahali na wakati, na mtazamo.",
    },
    commonMistakes: [
      "Kuchanganya riwaya na tamthilia — riwaya ni ya kusoma, tamthilia ni ya kuchezwa",
      "Kudhani riwaya ni hadithi fupi",
      "Kusahihisha mtazamo na kudhani yote ni ya mtu wa kwanza",
    ],
    realLifeLink:
      "Unaposoma riwaya shuleni au nyumbani, unahitaji kutambua vipengele vyake ili uelewe hadithi na lengo lake. Riwaya hufundisha maadili na maisha.",
    diagrams: [riwayaVipengele, riwayaPassage],
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Riwaya ni kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa.",
    },
    {
      kind: "definition",
      title: "Kiini cha hadithi",
      statement: "Kiini cha hadithi ni hoja kuu au kusudi la hadithi.",
    },
    {
      kind: "definition",
      title: "Mtazamo",
      statement: "Mtazamo ni Namna hadithi inasimuliwa.",
    },
  ],
  questions: [
    q1(
      "k8a-riwaya-01",
      "foundation",
      "Riwaya ni nini?",
      mcq(
        [
          "Kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa",
          "Kazi fupi ya kuchezwa jukwaani",
          "Wimbo wa shairi",
          "Barua ya ofisi",
        ],
        0,
      ),
      "Kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa",
      ["Riwaya ni hadithi ndefu ya kusoma.", "Tamthilia ni ya kuchezwa."],
    ),
    q1(
      "k8a-riwaya-02",
      "foundation",
      "Ni kazi ipi ni riwaya?",
      mcq(
        [
          "Kijiji cha Makali",
          "Barua ya benki",
          "Orodha ya bei",
          "Ajenda ya mkutano",
        ],
        0,
      ),
      "Kijiji cha Makali",
      [
        "Kijiji cha Makali ni riwaya ya kubuni.",
        "Nyingine ni nyaraka za kawaida.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-riwaya-03",
      "foundation",
      "Ni ipi SI YA vipengele vya riwaya?",
      mcq(["Wahusika", "Mahali na wakati", "Mizani ya ubeti", "Maudhui"], 2),
      "Mizani ya ubeti",
      [
        "Mizani ni ya ushairi, si riwaya.",
        "Wahusika, mahali na wakati, na maudhui ni vipengele vya riwaya.",
      ],
    ),
    q1(
      "k8a-riwaya-04",
      "foundation",
      "Taja kipengele kimoja cha riwaya.",
      text(["wahusika", "maudhui", "dhamira", "mtazamo", "mahalo", "wakati"]),
      "Wahusika",
      [
        "Riwaya ina vipengele kama wahusika, maudhui, dhamira, mtazamo, mahali na wakati.",
        "Kipengele chochote sahihi kinakubalika.",
      ],
    ),
    q1(
      "k8a-riwaya-05",
      "foundation",
      "Kiini cha hadithi ni nini?",
      mcq(
        [
          "Hoja kuu au kusudi la hadithi",
          "Jina la mhusika",
          "Mahali pa matukio",
          "Idadi ya wukurasa",
        ],
        0,
      ),
      "Hoja kuu au kusudi la hadithi",
      ["Kiini cha hadithi ni hoja kuu au kusudi lake.", "Si jina wala mahali."],
    ),
    q1(
      "k8a-riwaya-06",
      "foundation",
      "Wahusika katika riwaya ni nani?",
      mcq(
        [
          "Watu vinavyohusika",
          "Vitu vya nyumbani",
          "Majina ya miji",
          "Miziki ya tamthilia",
        ],
        0,
      ),
      "Watu vinavyohusika",
      [
        "Wahusika ni watu vinavyohusika katika riwaya.",
        "Si vitu wala majina ya miji.",
      ],
    ),
    q1(
      "k8a-riwaya-07",
      "foundation",
      "Mahali na wakati katika riwaya ni nini?",
      mcq(
        [
          "Muktadha wa matukio",
          "Tabia ya mhusika",
          "Jina la mwandishi",
          "Wimbo wa tamthilia",
        ],
        0,
      ),
      "Muktadha wa matukio",
      [
        "Mahali na wakati ni muktadha wa matukio.",
        "Tabia ni wasifu, si muktadha.",
      ],
    ),
    q1(
      "k8a-riwaya-08",
      "foundation",
      "Riwaya 'Kijiji cha Makali' inahusu nini?",
      mcq(
        [
          "Ukame na utafutaji wa maji",
          "Sherehe ya harusi",
          "Shule ya askari",
          "Soko la Jimbo",
        ],
        0,
      ),
      "Ukame na utafutaji wa maji",
      ["Kijiji kilipata ukame na watu walikosa maji.", "Soma aya za kwanza."],
      riwayaPassage,
    ),
    q1(
      "k8a-riwaya-09",
      "foundation",
      "Ni nani aliamua kuchimba kisima kipya?",
      mcq(["Mzee Juma", "Baraka", "Neema", "Mwalimu"], 1),
      "Baraka",
      [
        "Baraka hakukata tamaa na akamwambia babake ameachimba kisima.",
        "Soma aya ya pili.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-riwaya-10",
      "foundation",
      "Taja kipengele kimoja cha riwaya.",
      text(["wahusika", "maudhui", "dhamira", "mtazamo", "mahalo", "wakati"]),
      "Mahali na wakati",
      [
        "Riwaya ina vipengele kama wahusika, maudhui, dhamira, mtazamo, mahali na wakati.",
        "Kipengele chochote sahihi kinakubalika.",
      ],
    ),
    q1(
      "k8a-riwaya-11",
      "foundation",
      "Mtazamo wa riwaya nyingi ni gani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 2),
      "Mtu wa tatu",
      [
        "Riwaya nyingi hutumia mtazamo wa mtu wa tatu.",
        "Riwaya zingine hutumia wa kwanza.",
      ],
    ),
    q1(
      "k8a-riwaya-12",
      "foundation",
      "Ni ipi si ya riwaya?",
      mcq(
        [
          "Kijiji cha Makali",
          "Barua ya benki",
          "Tamthilia fupi",
          "Hadithi ndefu",
        ],
        1,
      ),
      "Barua ya benki",
      [
        "Barua ya benki ni nyaraka ya kawaida, si riwaya.",
        "Riwaya ni hadithi ndefu ya fasihi.",
      ],
    ),
    q1(
      "k8a-riwaya-13",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    q1(
      "k8a-riwaya-14",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa pili?",
      mcq(
        [
          "Mimi nilikwenda sokoni",
          "Wewe unasoma kitabu gani?",
          "Yeye alikwenda sokoni",
          "Wanafunzi walicheza uwanjani",
        ],
        1,
      ),
      "Wewe unasoma kitabu gani?",
      [
        "'Wewe' ni kiambishi cha mtazamo wa mtu wa pili.",
        "Mimi ni wa kwanza, yeye ni wa tatu.",
      ],
    ),
    q1(
      "k8a-riwaya-15",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa tatu?",
      mcq(
        [
          "Mimi nilitembea sokoni",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi walicheza uwanjani",
          "Sisi tulifika asubuhi",
        ],
        2,
      ),
      "Wanafunzi walicheza uwanjani",
      [
        "Sentensi hiyo inasimulia matukio kwa nje bila kiambishi cha mtazamo.",
        "Nyingine hutumia 'mimi', 'wewe' au 'sisi'.",
      ],
    ),
    q1(
      "k8a-riwaya-16",
      "standard",
      "Maudhui ya riwaya 'Kijiji cha Makali' ni nini?",
      mcq(
        [
          "Ukame na utafutaji wa maji",
          "Mapenzi ya kijana na msichana",
          "Ustadi wa kufuga ng'ombe",
          "Ujanja wa mchuuzi sokoni",
        ],
        0,
      ),
      "Ukame na utafutaji wa maji",
      [
        "Kijiji kilipata ukame na Baraka akatafuta maji.",
        "Soma aya za kwanza.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-riwaya-17",
      "standard",
      "Dhamira ya riwaya 'Kijiji cha Makali' ni nini?",
      mcq(
        [
          "Kuonyesha kuwa bidii na ushirikiano huleta mafanikio",
          "Kuonyesha uchafu wa mitaa",
          "Kufundisha uvuvi",
          "Kusifu uzuri wa soko",
        ],
        0,
      ),
      "Kuonyesha kuwa bidii na ushirikiano huleta mafanikio",
      [
        "Aya ya mwisho inasema bidii na ushirikiano huleta mafanikio.",
        "Dhamira ni lengo la mwandishi.",
      ],
      riwayaPassage,
    ),
    q1(
      "k8a-riwaya-18",
      "standard",
      "Ni ipi ni sentensi ya mahali?",
      mcq(
        [
          "Walicheza uwanjani",
          "Alikuwa mwenye bidii",
          "Alifika alfajiri",
          "Alisoma kitabu",
        ],
        0,
      ),
      "Walicheza uwanjani",
      ["Uwanjani ni mahali; sentensi nyingine ni tabia, wakati au kitendo."],
    ),
    q1(
      "k8a-riwaya-19",
      "standard",
      "Ni ipi ni sentensi ya wakati?",
      mcq(
        [
          "Walicheza uwanjani",
          "Alifika alfajiri",
          "Alikuwa mwenye bidii",
          "Alisoma kitabu",
        ],
        1,
      ),
      "Alifika alfajiri",
      ["Alfajiri ni wakati; sentensi nyingine ni mahali, tabia au kitendo."],
    ),
    bq({
      key: "k8a-riwaya-20",
      difficulty: "standard",
      prompt:
        "Taja vipengele viwili vya riwaya na ueleze kila kimoja kwa kifupi.",
      answer: text([
        "wahusika na maudhui",
        "maudhui na dhamira",
        "dhamira na mtazamo",
        "wahusika na mahali",
        "mahalo na wakati",
      ]),
      finalAnswer:
        "Mfano: wahusika ni watu vinavyohusika; maudhui ni mada inayozungumzwa.",
      steps: [
        [
          "Taja vipengele viwili vyovyote: wahusika, maudhui, dhamira, mtazamo, mahali, wakati.",
          "Tambua vipengele vya riwaya.",
          "B1",
        ],
        [
          "Eleza kila kimoja kwa kifupi.",
          "Mfano: wahusika ni watu vinavyohusika.",
          "A1",
        ],
      ],
      notes: [
        "Vipengele vyovyote viwili sahihi na maelezo mafupi yanakubalika.",
      ],
    }),
    q1(
      "k8a-riwaya-21",
      "standard",
      "Ni ipi ni sentensi sahihi ya mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    q1(
      "k8a-riwaya-22",
      "standard",
      "Ni ipi ni sentensi sahihi ya mtazamo wa mtu wa pili?",
      mcq(
        [
          "Mimi nilikwenda sokoni",
          "Wewe unasoma kitabu gani?",
          "Yeye alikwenda sokoni",
          "Wanafunzi walicheza uwanjani",
        ],
        1,
      ),
      "Wewe unasoma kitabu gani?",
      [
        "'Wewe' ni kiambishi cha mtazamo wa mtu wa pili.",
        "Mimi ni wa kwanza, yeye ni wa tatu.",
      ],
    ),
    q1(
      "k8a-riwaya-23",
      "standard",
      "Ni ipi ni sentensi sahihi ya mtazamo wa mtu wa tatu?",
      mcq(
        [
          "Mimi nilitembea sokoni",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi walicheza uwanjani",
          "Sisi tulifika asubuhi",
        ],
        2,
      ),
      "Wanafunzi walicheza uwanjani",
      [
        "Sentensi hiyo inasimulia matukio kwa nje bila kiambishi cha mtazamo.",
        "Nyingine hutumia 'mimi', 'wewe' au 'sisi'.",
      ],
    ),
    bq({
      key: "k8a-riwaya-24",
      difficulty: "standard",
      prompt:
        "Eleza tofauti kati ya 'riwaya' na 'tamthilia' kwa sentensi moja.",
      answer: text([
        "riwaya ni hadithi ndefu ya kusoma na tamthilia ni ya kuchezwa",
        "riwaya ni ya kusoma na tamthilia ni ya kuchezwa jukwaani",
      ]),
      finalAnswer:
        "Riwaya ni hadithi ndefu ya kusoma; tamthilia ni ya kuchezwa jukwaani.",
      steps: [
        [
          "Riwaya ni kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa.",
          "Fafanua riwaya.",
          "B1",
        ],
        [
          "Tamthilia ni kazi ya fasihi inayochezwa jukwaani.",
          "Fafanua tamthilia.",
          "A1",
        ],
      ],
      notes: [
        "Jibu lolote linaloonyesha tofauti na ufafanuzi sahihi linakubalika.",
      ],
    }),
    bq({
      key: "k8a-riwaya-25",
      difficulty: "advanced",
      prompt:
        "Changanua tofauti kati ya 'kiini cha hadithi' na 'dhamira' kwa kutumia riwaya 'Kijiji cha Makali'.",
      answer: text([
        "kiini cha hadithi ni bidii na ushirikiano huleta mafanikio; dhamira ni lengo la mwandishi",
      ]),
      finalAnswer:
        "Kiini cha hadithi ni bidii na ushirikiano huleta mafanikio; dhamira ni lengo la mwandishi.",
      steps: [
        [
          "Kiini cha hadithi ni hoja kuu au kusudi la hadithi: bidii na ushirikiano huleta mafanikio.",
          "Soma aya ya mwisho.",
          "B1",
        ],
        [
          "Dhamira ni lengo la mwandishi katika riwaya.",
          "Dhamira ni lengo la mwandishi.",
          "A1",
        ],
      ],
      notes: [
        "Jibu la kupotosha: 'kiini cha hadithi ni lengo la mwandishi' ni makosa.",
      ],
    }),
    q1(
      "k8a-riwaya-26",
      "advanced",
      "Kwa nini mwandishi anatumia mtazamo wa mtu wa tatu katika riwaya nyingi?",
      mcq(
        [
          "Ili kuonyesha matukio yote kwa ufasaha",
          "Ili kuficha jina la mhusika",
          "Ili kuufanya hadithi kuwa fupi",
          "Ili kuonyesha tu hisia za mwandishi",
        ],
        0,
      ),
      "Ili kuonyesha matukio yote kwa ufasaha",
      [
        "Mtazamo wa mtu wa tatu huruhusu msimuliaji kuona kila kitu.",
        "Hii hufanya riwaya iwe wazi.",
      ],
    ),
    q1(
      "k8a-riwaya-27",
      "advanced",
      "Sentensi 'Sisi tulifika kijijini alfajiri' ina mtazamo wa nani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 0),
      "Mtu wa kwanza",
      [
        "'Sisi' ni kiambishi cha mtazamo wa mtu wa kwanza (wingu).",
        "Wewe ni wa pili; yeye ni wa tatu.",
      ],
    ),
    bq({
      key: "k8a-riwaya-28",
      difficulty: "advanced",
      prompt: "Eleza thamani ya kutambua vipengele vya riwaya kwa msomaji.",
      answer: text([
        "husaidia kuelewa hadithi na lengo lake",
        "hufanya msomaji aelewe hadithi na lengo lake",
      ]),
      finalAnswer: "Husaidia msomaji kuelewa hadithi na lengo lake.",
      steps: [
        [
          "Kujua vipengele husaidia kuelewa hadithi.",
          "Vipengele ni wahusika, maudhui, dhamira, mtazamo.",
          "B1",
        ],
        [
          "Kujua vipengele husaidia kuelewa lengo la riwaya.",
          "Vipengele ni wahusika, maudhui, dhamira, mtazamo.",
          "A1",
        ],
      ],
      notes: ["Jibu lolote linaloeleza faida za uelewa unakubalika."],
    }),
    q1(
      "k8a-riwaya-29",
      "advanced",
      "Ni ipi dhana inayohusiana na 'hoja kuu au kusudi la hadithi'?",
      mcq(["Wahusika", "Kiini cha hadithi", "Mahali", "Wakati"], 1),
      "Kiini cha hadithi",
      [
        "Kiini cha hadithi ni hoja kuu au kusudi la hadithi.",
        "Wahusika ni watu vinavyohusika.",
      ],
    ),
    bq({
      key: "k8a-riwaya-30",
      difficulty: "advanced",
      prompt:
        "Tofautisha 'riwaya' na 'tamthilia' kwa kutoa mfano wa kila mmoja.",
      answer: text([
        "riwaya ni hadithi ndefu ya kusoma; tamthilia ni ya kuchezwa",
      ]),
      finalAnswer:
        "Riwaya ni hadithi ndefu ya kusoma; tamthilia ni ya kuchezwa jukwaani.",
      steps: [
        [
          "Riwaya ni hadithi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa.",
          "Mfano: 'Kijiji cha Makali.'",
          "B1",
        ],
        [
          "Tamthilia ni kazi ya fasihi inayochezwa jukwaani.",
          "Mfano: 'Tamthilia fupi.'",
          "A1",
        ],
      ],
      notes: ["Mfano wowote sahihi wa kila dhana unakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Tamthilia                                                      */
/* ------------------------------------------------------------------ */

const tamthiliaVipengele = table(
  ["Vipengele", "Maana", "Mfano katika tamthilia"],
  [
    [
      "Matukio",
      "Matukio muhimu yanayofuatana",
      "Mazungumzo ya Amina na Baraka",
    ],
    ["Wahusika", "Watu vinavyohusika", "Amina na Baraka"],
    ["Mahali na wakati", "Muktadha wa matukio", "Nyumbani wakati wa mchana"],
    ["Mazungumzo", "Mazungumzo ya wahusika", "Mazungumzo ya kitabu"],
  ],
  "Vipengele vya tamthilia",
);

const tamthilia = makeConcept({
  slug: "k8a-tamthilia",
  title: "Tamthilia",
  summary:
    "Tamthilia ni kazi ya fasihi inayochezwa jukwaani. Ina vipengele kama matukio, wahusika, mahali, wakati na mazungumzo.",
  lesson: {
    objectives: [
      "Kueleza maana na vipengele vya tamthilia",
      "Kutambua vipengele vya tamthilia katika kifungu",
      "Kufahamu kuwa tamthilia ni ya kuchezwa jukwaani",
    ],
    explanation: [
      "Tamthilia ni kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira. Tamthilia hutumia mazungumzo ya wahusika na matukio muhimu yanayofuatana, tofauti na riwaya inayosomwa tu.",
      "Vipengele vya tamthilia ni matukio, wahusika, mahali na wakati, na mazungumzo. Matukio ni matukio muhimu yanayofuatana. Wahusika ni watu vinavyohusika. Mahali na wakati ni muktadha. Mazungumzo ni mazungumzo ya wahusika yanayoonyesha tabia na hisia zao.",
      "Tamthilia 'Tamthilia fupi' inatumia mazungumzo ya Amina na Baraka kuhusu kitabu cha hadithi. Mazungumzo yanaonyesha tabia zao: Amina ni mwenye bidii na anathamini elimu, Baraka ni mkarimu na anajua wajibu wake.",
      "Unaposoma au kutazama tamthilia, ni muhimu kutambua vipengele vyake ili uelewe hadithi na tabia za wahusika. Jedwali la vipengele linaonyesha sehemu zake na mifano yake.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement:
          "Kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira.",
      },
      {
        title: "Matukio",
        statement: "Matukio muhimu yanayofuatana katika tamthilia.",
      },
      {
        title: "Wahusika",
        statement: "Watu vinavyohusika katika tamthilia.",
      },
      {
        title: "Mazungumzo",
        statement: "Mazungumzo ya wahusika yanayoonyesha tabia na hisia zao.",
      },
    ],
    workedExample: {
      problem: "Tambua vipengele vya tamthilia 'Tamthilia fupi'.",
      diagram: tamthiliaVipengele,
      steps: [
        "Matukio ni mazungumzo ya Amina na Baraka kuhusu kitabu.",
        "Wahusika ni Amina na Baraka; mahali ni nyumbani wakati wa mchana.",
        "Mazungumzo yanaonyesha tabia na hisia zao.",
      ],
      answer:
        "Vipengele ni matukio, wahusika, mahali na wakati, na mazungumzo.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na riwaya — tamthilia ni ya kuchezwa, riwaya ni ya kusoma",
      "Kudhani tamthilia ni hadithi fupi",
      "Kusahihisha mazungumzo na kudhani si muhimu",
    ],
    realLifeLink:
      "Unapotazama tamthilia shuleni au nyumbani, unahitaji kutambua vipengele vyake ili uelewe hadithi na tabia za wahusika. Tamthilia hufundisha maadili na maisha.",
    diagrams: [tamthiliaVipengele, tamthiliaPassage],
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Tamthilia ni kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira.",
    },
    {
      kind: "definition",
      title: "Matukio",
      statement: "Matukio ni matukio muhimu yanayofuatana katika tamthilia.",
    },
    {
      kind: "definition",
      title: "Mazungumzo",
      statement:
        "Mazungumzo ni mazungumzo ya wahusika yanayoonyesha tabia na hisia zao.",
    },
  ],
  questions: [
    q1(
      "k8a-tamthilia-01",
      "foundation",
      "Tamthilia ni nini?",
      mcq(
        [
          "Kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira",
          "Kazi ndefu ya kusoma",
          "Wimbo wa shairi",
          "Barua ya ofisi",
        ],
        0,
      ),
      "Kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira",
      ["Tamthilia ni ya kuchezwa jukwaani.", "Riwaya ni ya kusoma."],
    ),
    q1(
      "k8a-tamthilia-02",
      "foundation",
      "Ni kazi ipi ni tamthilia?",
      mcq(
        [
          "Tamthilia fupi",
          "Barua ya benki",
          "Orodha ya bei",
          "Ajenda ya mkutano",
        ],
        0,
      ),
      "Tamthilia fupi",
      [
        "Tamthilia fupi ni tamthilia ya kubuni.",
        "Nyingine ni nyaraka za kawaida.",
      ],
      tamthiliaPassage,
    ),
    q1(
      "k8a-tamthilia-03",
      "foundation",
      "Ni ipi SI YA vipengele vya tamthilia?",
      mcq(["Matukio", "Wahusika", "Mizani ya ubeti", "Mazungumzo"], 2),
      "Mizani ya ubeti",
      [
        "Mizani ni ya ushairi, si tamthilia.",
        "Matukio, wahusika na mazungumzo ni vipengele vya tamthilia.",
      ],
    ),
    q1(
      "k8a-tamthilia-04",
      "foundation",
      "Taja kipengele kimoja cha tamthilia.",
      text(["matukio", "wahusika", "mahalo", "wakati", "mazungumzo"]),
      "Matukio",
      [
        "Tamthilia ina vipengele kama matukio, wahusika, mahali, wakati na mazungumzo.",
        "Kipengele chochote sahihi kinakubalika.",
      ],
    ),
    q1(
      "k8a-tamthilia-05",
      "foundation",
      "Matukio katika tamthilia ni nini?",
      mcq(
        [
          "Matukio muhimu yanayofuatana",
          "Jina la mhusika",
          "Mahali pa matukio",
          "Idadi ya wukurasa",
        ],
        0,
      ),
      "Matukio muhimu yanayofuatana",
      ["Matukio ni matukio muhimu yanayofuatana.", "Si jina wala mahali."],
    ),
    q1(
      "k8a-tamthilia-06",
      "foundation",
      "Wahusika katika tamthilia ni nani?",
      mcq(
        [
          "Watu vinavyohusika",
          "Vitu vya nyumbani",
          "Majina ya miji",
          "Miziki ya riwaya",
        ],
        0,
      ),
      "Watu vinavyohusika",
      [
        "Wahusika ni watu vinavyohusika katika tamthilia.",
        "Si vitu wala majina ya miji.",
      ],
    ),
    q1(
      "k8a-tamthilia-07",
      "foundation",
      "Mahali na wakati katika tamthilia ni nini?",
      mcq(
        [
          "Muktadha wa matukio",
          "Tabia ya mhusika",
          "Jina la mwandishi",
          "Wimbo wa shairi",
        ],
        0,
      ),
      "Muktadha wa matukio",
      [
        "Mahali na wakati ni muktadha wa matukio.",
        "Tabia ni wasifu, si muktadha.",
      ],
    ),
    q1(
      "k8a-tamthilia-08",
      "foundation",
      "Tamthilia 'Tamthilia fupi' inahusu nini?",
      mcq(
        [
          "Mazungumzo ya kitabu",
          "Ukame na maji",
          "Sherehe ya harusi",
          "Soko la Jimbo",
        ],
        0,
      ),
      "Mazungumzo ya kitabu",
      [
        "Amina na Baraka wanazungumza kuhusu kitabu cha hadithi.",
        "Soma mazungumzo.",
      ],
      tamthiliaPassage,
    ),
    q1(
      "k8a-tamthilia-09",
      "foundation",
      "Ni nani aliyemwomba Baraka aache kitabu?",
      mcq(["Mzee Juma", "Amina", "Neema", "Mwalimu"], 1),
      "Amina",
      [
        "Amina aliuliza Baraka kama amesoma kitabu chake.",
        "Soma mazungumzo ya kwanza.",
      ],
      tamthiliaPassage,
    ),
    q1(
      "k8a-tamthilia-10",
      "foundation",
      "Taja kipengele kimoja cha tamthilia.",
      text(["matukio", "wahusika", "mahalo", "wakati", "mazungumzo"]),
      "Mazungumzo",
      [
        "Tamthilia ina vipengele kama matukio, wahusika, mahali, wakati na mazungumzo.",
        "Kipengele chochote sahihi kinakubalika.",
      ],
    ),
    q1(
      "k8a-tamthilia-11",
      "foundation",
      "Tamthilia hutumia nini kuonyesha tabia za wahusika?",
      mcq(["Mazungumzo", "Mashairi", "Mitambo", "Ramani"], 0),
      "Mazungumzo",
      [
        "Mazungumzo yanaonyesha tabia na hisia za wahusika.",
        "Tamthilia hutumia mazungumzo.",
      ],
    ),
    q1(
      "k8a-tamthilia-12",
      "foundation",
      "Ni ipi si ya tamthilia?",
      mcq(
        [
          "Tamthilia fupi",
          "Barua ya benki",
          "Hadithi ya kuchezwa",
          "Mazungumzo ya wahusika",
        ],
        1,
      ),
      "Barua ya benki",
      [
        "Barua ya benki ni nyaraka ya kawaida, si tamthilia.",
        "Tamthilia ni ya kuchezwa.",
      ],
    ),
    q1(
      "k8a-tamthilia-13",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    q1(
      "k8a-tamthilia-14",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa pili?",
      mcq(
        [
          "Mimi nilikwenda sokoni",
          "Wewe unasoma kitabu gani?",
          "Yeye alikwenda sokoni",
          "Wanafunzi walicheza uwanjani",
        ],
        1,
      ),
      "Wewe unasoma kitabu gani?",
      [
        "'Wewe' ni kiambishi cha mtazamo wa mtu wa pili.",
        "Mimi ni wa kwanza, yeye ni wa tatu.",
      ],
    ),
    q1(
      "k8a-tamthilia-15",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa tatu?",
      mcq(
        [
          "Mimi nilitembea sokoni",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi walicheza uwanjani",
          "Sisi tulifika asubuhi",
        ],
        2,
      ),
      "Wanafunzi walicheza uwanjani",
      [
        "Sentensi hiyo inasimulia matukio kwa nje bila kiambishi cha mtazamo.",
        "Nyingine hutumia 'mimi', 'wewe' au 'sisi'.",
      ],
    ),
    q1(
      "k8a-tamthilia-16",
      "standard",
      "Maudhui ya tamthilia 'Tamthilia fupi' ni nini?",
      mcq(
        [
          "Mazungumzo ya kitabu",
          "Ukame na maji",
          "Sherehe ya harusi",
          "Soko la Jimbo",
        ],
        0,
      ),
      "Mazungumzo ya kitabu",
      [
        "Amina na Baraka wanazungumza kuhusu kitabu cha hadithi.",
        "Soma mazungumzo.",
      ],
      tamthiliaPassage,
    ),
    q1(
      "k8a-tamthilia-17",
      "standard",
      "Dhamira ya tamthilia 'Tamthilia fupi' ni nini?",
      mcq(
        [
          "Kuhimiza kusoma na kujifunza",
          "Kuonyesha uchafu wa mitaa",
          "Kufundisha uvuvi",
          "Kusifu uzuri wa soko",
        ],
        0,
      ),
      "Kuhimiza kusoma na kujifunza",
      [
        "Amina anathamini elimu na anahimiza Baraka asome.",
        "Dhamira ni lengo la mwandishi.",
      ],
      tamthiliaPassage,
    ),
    q1(
      "k8a-tamthilia-18",
      "standard",
      "Ni ipi ni sentensi ya mahali?",
      mcq(
        [
          "Walicheza uwanjani",
          "Alikuwa mwenye bidii",
          "Alifika alfajiri",
          "Alisoma kitabu",
        ],
        0,
      ),
      "Walicheza uwanjani",
      ["Uwanjani ni mahali; sentensi nyingine ni tabia, wakati au kitendo."],
    ),
    q1(
      "k8a-tamthilia-19",
      "standard",
      "Ni ipi ni sentensi ya wakati?",
      mcq(
        [
          "Walicheza uwanjani",
          "Alifika alfajiri",
          "Alikuwa mwenye bidii",
          "Alisoma kitabu",
        ],
        1,
      ),
      "Alifika alfajiri",
      ["Alfajiri ni wakati; sentensi nyingine ni mahali, tabia au kitendo."],
    ),
    bq({
      key: "k8a-tamthilia-20",
      difficulty: "standard",
      prompt:
        "Taja vipengele viwili vya tamthilia na ueleze kila kimoja kwa kifupi.",
      answer: text([
        "matukio na wahusika",
        "wahusika na mazungumzo",
        "mazungumzo na matukio",
        "mahalo na wakati",
      ]),
      finalAnswer:
        "Mfano: matukio ni matukio muhimu yanayofuatana; wahusika ni watu vinavyohusika.",
      steps: [
        [
          "Taja vipengele viwili vyovyote: matukio, wahusika, mahali, wakati, mazungumzo.",
          "Tambua vipengele vya tamthilia.",
          "B1",
        ],
        [
          "Eleza kila kimoja kwa kifupi.",
          "Mfano: matukio ni matukio muhimu yanayofuatana.",
          "A1",
        ],
      ],
      notes: [
        "Vipengele vyovyote viwili sahihi na maelezo mafupi yanakubalika.",
      ],
    }),
    q1(
      "k8a-tamthilia-21",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa kwanza?",
      mcq(
        [
          "Alimwona rafiki yake sokoni",
          "Mimi nilifurahi sana leo",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi wamesafisha darasa",
        ],
        1,
      ),
      "Mimi nilifurahi sana leo",
      [
        "'Mimi' ni kiambishi cha mtazamo wa mtu wa kwanza.",
        "Sentensi nyingine hutumia mtu wa tatu au wa pili.",
      ],
    ),
    q1(
      "k8a-tamthilia-22",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa pili?",
      mcq(
        [
          "Mimi nilikwenda sokoni",
          "Wewe unasoma kitabu gani?",
          "Yeye alikwenda sokoni",
          "Wanafunzi walicheza uwanjani",
        ],
        1,
      ),
      "Wewe unasoma kitabu gani?",
      [
        "'Wewe' ni kiambishi cha mtazamo wa mtu wa pili.",
        "Mimi ni wa kwanza, yeye ni wa tatu.",
      ],
    ),
    q1(
      "k8a-tamthilia-23",
      "standard",
      "Ni ipi sentensi sahihi ya mtazamo wa mtu wa tatu?",
      mcq(
        [
          "Mimi nilitembea sokoni",
          "Wewe unasoma kitabu gani?",
          "Wanafunzi walicheza uwanjani",
          "Sisi tulifika asubuhi",
        ],
        2,
      ),
      "Wanafunzi walicheza uwanjani",
      [
        "Sentensi hiyo inasimulia matukio kwa nje bila kiambishi cha mtazamo.",
        "Nyingine hutumia 'mimi', 'wewe' au 'sisi'.",
      ],
    ),
    bq({
      key: "k8a-tamthilia-24",
      difficulty: "standard",
      prompt:
        "Eleza tofauti kati ya 'tamthilia' na 'riwaya' kwa sentensi moja.",
      answer: text([
        "tamthilia ni ya kuchezwa jukwaani na riwaya ni ya kusoma",
        "tamthilia ni ya kuchezwa na riwaya ni ya kusoma",
      ]),
      finalAnswer: "Tamthilia ni ya kuchezwa jukwaani; riwaya ni ya kusoma.",
      steps: [
        [
          "Tamthilia ni kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira.",
          "Fafanua tamthilia.",
          "B1",
        ],
        [
          "Riwaya ni kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa.",
          "Fafanua riwaya.",
          "A1",
        ],
      ],
      notes: [
        "Jibu lolote linaloonyesha tofauti na ufafanuzi sahihi linakubalika.",
      ],
    }),
    bq({
      key: "k8a-tamthilia-25",
      difficulty: "advanced",
      prompt:
        "Changanua tofauti kati ya 'matukio' na 'mazungumzo' kwa kutumia tamthilia 'Tamthilia fupi'.",
      answer: text([
        "matukio ni mazungumzo ya kitabu; mazungumzo ni mazungumzo ya wahusika",
      ]),
      finalAnswer:
        "Matukio ni matukio muhimu yanayofuatana; mazungumzo ni mazungumzo ya wahusika.",
      steps: [
        [
          "Matukio ni matukio muhimu yanayofuatana katika tamthilia.",
          "Mfano: mazungumzo ya Amina na Baraka kuhusu kitabu.",
          "B1",
        ],
        [
          "Mazungumzo ni mazungumzo ya wahusika yanayoonyesha tabia na hisia zao.",
          "Mazungumzo yanaonyesha tabia za Amina na Baraka.",
          "A1",
        ],
      ],
      notes: [
        "Jibu la kupotosha: 'matukio ni mazungumzo' ni makosa — matukio ni matukio, si mazungumzo.",
      ],
    }),
    q1(
      "k8a-tamthilia-26",
      "advanced",
      "Kwa nini mwandishi anatumia mazungumzo ya kina katika tamthilia?",
      mcq(
        [
          "Ili kuonyesha tabia na hisia za wahusika",
          "Ili kufanya tamthilia iwe fupi",
          "Ili kuficha hadithi",
          "Ili kuonyesha tu mahali",
        ],
        0,
      ),
      "Ili kuonyesha tabia na hisia za wahusika",
      [
        "Mazungumzo yanaonyesha tabia na hisia za wahusika.",
        "Hii hufanya tamthilia iwe ya kuvutia.",
      ],
    ),
    q1(
      "k8a-tamthilia-27",
      "advanced",
      "Sentensi 'Sisi tulifika kijijini alfajiri' ina mtazamo wa nani?",
      mcq(["Mtu wa kwanza", "Mtu wa pili", "Mtu wa tatu", "Hakuna mtazamo"], 0),
      "Mtu wa kwanza",
      [
        "'Sisi' ni kiambishi cha mtazamo wa mtu wa kwanza (wingu).",
        "Wewe ni wa pili; yeye ni wa tatu.",
      ],
    ),
    bq({
      key: "k8a-tamthilia-28",
      difficulty: "advanced",
      prompt: "Eleza thamani ya kutambua vipengele vya tamthilia kwa msomaji.",
      answer: text([
        "husaidia kuelewa hadithi na tabia za wahusika",
        "hufanya msomaji aelewe hadithi na tabia za wahusika",
      ]),
      finalAnswer: "Husaidia msomaji kuelewa hadithi na tabia za wahusika.",
      steps: [
        [
          "Kujua vipengele husaidia kuelewa hadithi.",
          "Vipengele ni matukio, wahusika, mahali, wakati, mazungumzo.",
          "B1",
        ],
        [
          "Kujua vipengele husaidia kuelewa tabia za wahusika.",
          "Vipengele ni matukio, wahusika, mahali, wakati, mazungumzo.",
          "A1",
        ],
      ],
      notes: ["Jibu lolote linaloeleza faida za uelewa unakubalika."],
    }),
    q1(
      "k8a-tamthilia-29",
      "advanced",
      "Ni ipi dhana inayohusiana na 'mazungumzo ya wahusika'?",
      mcq(["Matukio", "Mazungumzo", "Mahali", "Wakati"], 1),
      "Mazungumzo",
      [
        "Mazungumzo ni mazungumzo ya wahusika yanayoonyesha tabia na hisia zao.",
        "Matukio ni matukio muhimu yanayofuatana.",
      ],
    ),
    bq({
      key: "k8a-tamthilia-30",
      difficulty: "advanced",
      prompt:
        "Tofautisha 'tamthilia' na 'riwaya' kwa kutoa mfano wa kila mmoja.",
      answer: text(["tamthilia ni ya kuchezwa jukwaani; riwaya ni ya kusoma"]),
      finalAnswer: "Tamthilia ni ya kuchezwa jukwaani; riwaya ni ya kusoma.",
      steps: [
        [
          "Tamthilia ni kazi ya fasihi inayochezwa jukwaani na kuonekana na hadhira.",
          "Mfano: 'Tamthilia fupi.'",
          "B1",
        ],
        [
          "Riwaya ni kazi ndefu ya fasihi ya hadithi inayoandikwa na kusomwa.",
          "Mfano: 'Kijiji cha Makali.'",
          "A1",
        ],
      ],
      notes: ["Mfano wowote sahihi wa kila dhana unakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili8ExpandA: StrandSeed = {
  slug: "fasihi",
  title: "Fasihi",
  subStrands: [
    {
      slug: "vipengele-vya-fasihi",
      title: "Vipengele vya fasihi",
      description:
        "Maudhui, dhamira na mtazamo, pamoja na wasifu, wahusika, mahali, wakati na mpangilio wa hadithi.",
      concepts: [maudhuiDhamira, wasifuWahusika],
    },
    {
      slug: "riwaya-na-tamthilia",
      title: "Riwaya na tamthilia",
      description:
        "Riwaya ni hadithi ndefu ya kusoma; tamthilia ni ya kuchezwa jukwaani. Zote mbili zina vipengele vya fasihi.",
      concepts: [riwaya, tamthilia],
    },
  ],
};
