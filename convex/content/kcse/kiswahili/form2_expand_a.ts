import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Kiswahili — expansion A.
 * Sarufi ya kina (vivumishi, viunganishi, vihisishi, mihusiano ya
 * kisarufi) na fasihi (riwaya, tamthilia, ushairi, usemi: methali,
 * vitendawili, misemo). */

const vivumishi = makeConcept({
  slug: "vivumishi",
  title: "Vivumishi na viambishi vya nomino",
  summary:
    "Tambua vivumishi (adjectives), viashiria, viulizi na kivumishi cha umiliki na maelewano yao na ngeli.",
  lesson: {
    objectives: [
      "Kutambua vivumishi na aina zake",
      "Kuchagua kivumishi kinacholingana na ngeli ya nomino",
      "Kutumia viashiria, viulizi na kivumishi cha umiliki",
    ],
    explanation: [
      "Vivumishi ni maneno yanayofafanua au kuambatisha nomino. Aina zake ni: vivumishi halisi (vielezi vya nomino kama -zuri, -refu, -fupi, -kubwa, -dogo, -safi, -mbaya, -pana, -zito, -epesi), kiunganishi (-a kama katika 'kitabu cha somo'), vivumishi vya umiliki (-angu, -ako, -ake, -etu, -enu, -ao), vivumishi vya ishara (-enye, -we), viashiria (huyu, hichi, ule), viulizi (-pi, -ngapi, -gani) na kihisishi.",
      "Vivumishi halisi hubadilika kulingana na ngeli ya nomino. Kwa KI-VI hutumia ki-/vi-: 'kitabu kizuri', 'vitabu vizuri'. Kwa A-WA hutumia m-/wa-: 'mtoto mzuri', 'watoto wazuri'. Kwa U-I hutumia m-/mi-: 'mti mrefu', 'miti mirefu'. Kwa LI-YA hutumia ki-/ma-: 'jicho zuri', 'macho mazuri'. Kwa I-ZI na YA-YA hutumia ki-/zi- na ya-/ya-: 'nyumba nzuri', 'maji mazuri'. Vivumishi vingine kama '-zuri' hubadilika mwanzoni tu.",
      "Kiunganishi -a huunganisha nomino mbili: 'kitabu cha somo', 'nyumba ya mtu', 'mti wa shamba'. Vivumishi '-enye' huonyesha umiliki au sifa: 'mtoto mwenye bidii', 'kitabu chenye picha'. Vivumishi '-we' huonyesha 'mwenyewe': 'mtu mwenyewe', 'jiko lenyewe'. Viashiria (huyu, hichi, ule) na viulizi (-pi, -ngapi, -gani) pia hubadilika kulingana na ngeli.",
    ],
    keyFacts: [
      {
        title: "Vivumishi halisi",
        statement:
          "-zuri, -refu, -fupi, -kubwa, -dogo, -safi, -mbaya, -pana, -zito, -epesi — hubadilika na ngeli.",
      },
      {
        title: "Maelewano",
        statement:
          "kitabu kizuri/vitabu vizuri; mtoto mzuri/watoto wazuri; mti mrefu/miti mirefu; jicho zuri/macho mazuri.",
      },
      {
        title: "Kiunganishi -a",
        statement:
          "Huunganisha nomino: 'kitabu cha somo', 'nyumba ya mtu', 'mti wa shamba'.",
      },
      {
        title: "Umiliki na ishara",
        statement:
          "Umiliki: -angu, -ako, -ake, -etu, -enu, -ao. Ishara: -enye, -we ('mwenyewe').",
      },
      {
        title: "Viashiria na viulizi",
        statement: "Kiashiria: huyu, hichi, ule. Kiulizi: -pi, -ngapi, -gani.",
      },
    ],
    workedExample: {
      problem:
        "Andika vivumishi sahihi: '___ kiti kizuri' na '___ viti vizuri'.",
      steps: [
        "'Kiti' ni KI-VI — kivumishi 'kizuri' linakubaliana.",
        "'Viti' ni wingi — kivumishi 'vizuri' linakubaliana.",
      ],
      answer: "'Hiki kiti kizuri'; 'hivi viti vizuri'.",
    },
    commonMistakes: [
      "Kutokubadilisha vivumishi kulingana na ngeli: 'kitabu kizuri' si 'kitabu mzuri'",
      "Kuchanganya '-enye' na '-we' — '-we' ni 'mwenyewe'",
      "Kusahau kiunganishi -a hubadilika: cha, ya, wa, la, za, za",
    ],
    realLifeLink:
      "Unapotaja vitu unavyotaka kununua au sifa za mtu, unahitaji vivumishi vinavyolingana na nomino — 'kitabu kizuri', 'mtoto mwenye bidii'.",
  },
  principles: [
    {
      kind: "convention",
      title: "Maelewano ya vivumishi",
      statement:
        "Kila kivumishi lazima klingane na ngeli na idadi ya nomino — KI-VI ki-/vi-, A-WA m-/wa-, U-I m-/mi-, LI-YA ki-/ma-, I-ZI i-/zi-, YA-YA ya-/ya-, U-ZI u-/zi-.",
    },
    {
      kind: "definition",
      title: "Vivumishi",
      statement:
        "Maneno yanayofafanua, kuambatisha au kuonyesha sifa za nomino.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-vivum-01",
      difficulty: "foundation",
      prompt: "Vivumishi ni maneno yanayofanya nini?",
      answer: mcq(
        [
          "Kufafanua au kuambatisha nomino",
          "Kuonyesha kitendo",
          "Kuonyesha wakati",
          "Kuonyesha mahali",
        ],
        0,
      ),
      finalAnswer: "Kufafanua au kuambatisha nomino",
      steps: [["Vivumishi hufafanua sifa au kuunganisha nomino."]],
    }),
    bq({
      key: "kckis2-a-vivum-02",
      difficulty: "foundation",
      prompt: "Ni aina gani ya vivumishi: '-zuri, -refu, -fupi'?",
      answer: mcq(
        ["Kiashiria", "Kiulizi", "Vivumishi halisi", "Kiunganishi"],
        2,
      ),
      finalAnswer: "Vivumishi halisi",
      steps: [["-zuri, -refu ni vivumishi halisi yanayofafanua nomino."]],
    }),
    bq({
      key: "kckis2-a-vivum-03",
      difficulty: "foundation",
      prompt: "Kivumishi kinabadilika kulingana na nini?",
      answer: mcq(
        [
          "Umri wa mtumiaji",
          "Ngeli na idadi ya nomino",
          "Sauti ya nomino",
          "Maana ya sentensi",
        ],
        1,
      ),
      finalAnswer: "Ngeli na idadi ya nomino",
      steps: [["Kivumishi lazima kilingane na ngeli na idadi ya nomino."]],
    }),
    bq({
      key: "kckis2-a-vivum-04",
      difficulty: "foundation",
      prompt: "Andika kivumishi sahihi: '___ vitabu vizuri'.",
      answer: mcq(["hiyi", "hizi", "hivi", "huyu"], 2),
      finalAnswer: "hivi",
      steps: [["'Vitabu' ni KI-VI wingi — kiashiria 'hivi'."]],
    }),
    bq({
      key: "kckis2-a-vivum-05",
      difficulty: "foundation",
      prompt: "Chagua kivumishi sahihi: 'watoto ___'.",
      answer: mcq(["wazuri", "mzuri", "zuri", "kizuri"], 0),
      finalAnswer: "wazuri",
      steps: [["'Watoto' ni A-WA wingi — kivumishi 'wazuri'."]],
    }),
    bq({
      key: "kckis2-a-vivum-06",
      difficulty: "foundation",
      prompt: "'Kitabu ___ somo' — chagua kiunganishi sahihi.",
      answer: mcq(["ya", "cha", "wa", "la"], 1),
      finalAnswer: "cha",
      steps: [["'Kitabu' ni KI-VI — kiunganishi 'cha'."]],
    }),
    bq({
      key: "kckis2-a-vivum-07",
      difficulty: "foundation",
      prompt: "Ni kivumishi gani cha umiliki kinacholingana na 'mtoto'?",
      answer: mcq(["changu", "angu", "angu yangu", "anguLake"], 1),
      finalAnswer: "angu",
      steps: [["'Mtoto' ni A-WA — umiliki '-angu' (mtoto wangu)."]],
    }),
    bq({
      key: "kckis2-a-vivum-08",
      difficulty: "foundation",
      prompt: "'Mtoto huyu' ni mfano wa nini?",
      answer: mcq(
        ["Kiulizi", "Kiashiria", "Kiunganishi", "Kivumishi cha umiliki"],
        1,
      ),
      finalAnswer: "Kiashiria",
      steps: [["'Huyu' ni kiashiria kinachoonyesha mtu."]],
    }),
    bq({
      key: "kckis2-a-vivum-09",
      difficulty: "foundation",
      prompt: "Ni kiulizi gani kinacholingana na KI-VI?",
      answer: mcq(["ngapi", "pi", "gani", "pi gani"], 1),
      finalAnswer: "pi",
      steps: [["KI-VI hutumia '-pi' kama kiulizi: 'kitabu kipi?'."]],
    }),
    bq({
      key: "kckis2-a-vivum-10",
      difficulty: "foundation",
      prompt: "Andika vivumishi sahihi: '___ nyumba nzuri'.",
      answer: mcq(["hili", "hiki", "hii", "hizi"], 2),
      finalAnswer: "hii",
      steps: [["'Nyumba' ni I-ZI — kiashiria 'hii'."]],
    }),
    bq({
      key: "kckis2-a-vivum-11",
      difficulty: "standard",
      prompt: "Tofautisha vivumishi '-enye' na '-we'.",
      answer: text([
        "'-enye' huonyesha sifa au umiliki; '-we' ni 'mwenyewe'",
        "'-enye' ni 'mwenyewe'; '-we' ni sifa",
        "'-enye' na '-we' ni vivumishi sawa",
      ]),
      finalAnswer:
        "'-enye' huonyesha sifa/umiliki ('mtoto mwenye bidii'); '-we' ni 'mwenyewe' ('mtu mwenyewe').",
      steps: [
        ["'-enye' huonyesha sifa au umiliki."],
        ["'-we' huonyesha 'mwenyewe'."],
      ],
    }),
    bq({
      key: "kckis2-a-vivum-12",
      difficulty: "standard",
      prompt: "Chagua kivumishi sahihi: '___ mti mrefu'.",
      answer: mcq(["hili", "hiki", "hii", "huu"], 3),
      finalAnswer: "huu",
      steps: [["'Mti' ni U-I — kiashiria 'huu' (mti huu)."]],
    }),
    bq({
      key: "kckis2-a-vivum-13",
      difficulty: "standard",
      prompt: "Andika umiliki wa 'kitabu' kwa '-angu'.",
      answer: text(["kitabu changu", "changu kitabu"]),
      finalAnswer: "Kitabu changu.",
      steps: [["'Kitabu' ni KI-VI — umiliki '-angu' → 'changu'."]],
    }),
    bq({
      key: "kckis2-a-vivum-14",
      difficulty: "standard",
      prompt: "Ni kivumishi gani sahihi: '___ jicho zuri'?",
      answer: mcq(["hiki", "hili", "hii", "huyu"], 0),
      finalAnswer: "hiki",
      steps: [["'Jicho' ni LI-YA — kiashiria 'hiki' (jicho hiki)."]],
    }),
    bq({
      key: "kckis2-a-vivum-15",
      difficulty: "standard",
      prompt: "Andika vivumishi sahihi: '___ mitio mirefu'.",
      answer: mcq(["hili", "hizi", "hii", "huu"], 1),
      finalAnswer: "hizi",
      steps: [["'Miti' ni U-I wingi — kiashiria 'hizi' (miti hii)."]],
    }),
    bq({
      key: "kckis2-a-vivum-16",
      difficulty: "standard",
      prompt: "'Mti ___ shamba' — chagua kiunganishi sahihi.",
      answer: mcq(["cha", "wa", "la", "ya"], 1),
      finalAnswer: "wa",
      steps: [["'Mti' ni U-I — kiunganishi '-a' → 'wa'."]],
    }),
    bq({
      key: "kckis2-a-vivum-17",
      difficulty: "standard",
      prompt: "Ni kivumishi gani kinacholingana na 'maji'?",
      answer: mcq(["zuri", "mazuri", "nzuri", "kizuri"], 1),
      finalAnswer: "mazuri",
      steps: [["'Maji' ni YA-YA — kivumishi 'mazuri' (maji mazuri)."]],
    }),
    bq({
      key: "kckis2-a-vivum-18",
      difficulty: "standard",
      prompt: "Chagua kiulizi sahihi: 'Watoto ___ walisoma?'",
      answer: mcq(["ngapi", "pi", "gani", "ngapi gani"], 0),
      finalAnswer: "ngapi",
      steps: [["A-WA hutumia '-ngapi': 'watoto wangapi?'."]],
    }),
    bq({
      key: "kckis2-a-vivum-19",
      difficulty: "standard",
      prompt: "Andika kivumishi sahihi: '___ kiti kidogo'.",
      answer: mcq(["hili", "hiki", "hii", "huu"], 1),
      finalAnswer: "hiki",
      steps: [["'Kiti' ni KI-VI — kiashiria 'hiki'."]],
    }),
    bq({
      key: "kckis2-a-vivum-20",
      difficulty: "advanced",
      prompt:
        "Eleza kwa nini 'watoto wazuri' ni sahihi lakini 'watoto mzuri' si sahihi.",
      answer: text([
        "'watoto' ni wingi wa A-WA — kivumishi kinahitaji 'wa-'",
        "A-WA wingi hutumia 'wa-'; 'mzuri' ni umoja",
      ]),
      finalAnswer:
        "'Watoto' ni A-WA wingi — kivumishi kinahitaji kiambishi cha wingi 'wa-': 'wazuri', si 'mzuri'.",
      steps: [
        ["'Watoto' ni A-WA wingi."],
        ["Kivumishi kinahitaji 'wa-': 'wazuri'."],
      ],
    }),
    bq({
      key: "kckis2-a-vivum-21",
      difficulty: "advanced",
      prompt: "Taja vivumishi vitatu vya umiliki na mifano.",
      answer: text([
        "-angu, -ako, -ake; 'mtoto wangu', 'kitabu chako', 'nyumba yake'",
        "-angu, -etu, -ao; 'mtoto wangu', 'watoto wetu', 'kitabu chao'",
      ]),
      finalAnswer:
        "-angu (mtoto wangu), -ako (kitabu chako), -ake (nyumba yake).",
      steps: [
        ["-angu, -ako, -ake ni vivumishi vya umiliki."],
        ["Hubadilika kulingana na ngeli: 'changu', 'yangu', 'angu'."],
      ],
    }),
    bq({
      key: "kckis2-a-vivum-22",
      difficulty: "advanced",
      prompt: "Andika sentensi sahihi kwa kiashiria: '___ ukuta mrefu'.",
      answer: mcq(["hii", "huu", "ule", "hizi"], 1),
      finalAnswer: "huu",
      steps: [["'Ukuta' ni U-ZI — kiashiria 'huu' (ukuta huu)."]],
    }),
    bq({
      key: "kckis2-a-vivum-23",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'kitabu chenye picha' na 'kitabu changu'.",
      answer: text([
        "'chenye' ni vivumishi vya sifa; 'changu' ni umiliki",
        "'chenye' huonyesha sifa; 'changu' huonyesha umiliki",
      ]),
      finalAnswer:
        "'Chenye' ni vivumishi vya sifa/umiliki ('-enye'); 'changu' ni kivumishi cha umiliki ('-angu').",
      steps: [
        ["'Chenye' ni '-enye' — sifa au umiliki."],
        ["'Changu' ni umiliki '-angu'."],
      ],
    }),
    bq({
      key: "kckis2-a-vivum-24",
      difficulty: "advanced",
      prompt: "Badilisha 'mtoto huyu' kuwa wingi na kiashiria sahihi.",
      answer: text(["watoto hawa", "hawa watoto", "watoto huyu"]),
      finalAnswer: "Watoto hawa.",
      steps: [["'Mtoto huyu' (A-WA umoja) → 'watoto hawa' (A-WA wingi)."]],
    }),
  ],
});

const viunganishiNaVihisishi = makeConcept({
  slug: "viunganishi-na-vihisishi",
  title: "Viunganishi, vihisishi na vielezi",
  summary:
    "Tambua viunganishi (na, au, ama, lakini), vihisishi (kwa, hadi, ndani ya) na vielezi (polepole, haraka).",
  lesson: {
    objectives: [
      "Kutambua viunganishi na aina zao",
      "Kuchagua vihisishi sahihi vya mahali, wakati na karamu",
      "Kutumia vielezi vya njia, wakati na idadi",
    ],
    explanation: [
      "Viunganishi ni maneno yanayounganisha sentensi au maneno: 'na' (unganishi wa pamoja), 'au' (teua), 'ama' (au), 'lakini' (pinzani), 'ingawa' (kushurutisha), 'kwa sababu' (sababu), 'bali' (pinzani). Viunganishi hubadilisha muundo wa sentensi — 'alikuja na alikaa' ni sentensi mbili zilizounganishwa.",
      "Vihisishi ni maneno yanayoonyesha mahali, wakati, sababu au hali: 'kwa' (kwa ajili ya), 'hadi' (mpaka), 'kabla ya' (kabla), 'baada ya' (baada), 'ndani ya' (ndani), 'nje ya' (nje), 'kati ya' (kati), 'kando ya' (kando), 'juu ya' (juu), 'chini ya' (chini), 'mbele ya' (mbele), 'nyuma ya' (nyuma). Vihisishi vya mahali huwa na '-ya' mwishoni: 'ndani ya nyumba', 'juu ya meza'.",
      "Vielezi ni maneno yanayofafanua vitenzi, vivumishi au sentensi nzima: 'polepole', 'haraka', 'vizuri', 'vibaya', 'bado', 'kamwe', 'tena', 'hivi', 'hivyo', 'siku zote'. Vielezi hufafanua vitenzi: 'anaendesha polepole', 'alifika haraka'.",
    ],
    keyFacts: [
      {
        title: "Viunganishi",
        statement:
          "na, au, ama, lakini, ingawa, kwa sababu, bali — huunganisha sentensi.",
      },
      {
        title: "Vihisishi vya mahali",
        statement:
          "ndani ya, nje ya, kati ya, kando ya, juu ya, chini ya, mbele ya, nyuma ya.",
      },
      {
        title: "Vihisishi vya wakati",
        statement: "kabla ya, baada ya, hadi, tangu, wakati wa.",
      },
      {
        title: "Vielezi",
        statement:
          "polepole, haraka, vizuri, vibaya, bado, kamwe, tena, hivi, hivyo.",
      },
    ],
    workedExample: {
      problem: "Tumia vihisishi sahihi: '___ mlima' (ndani).",
      steps: [
        "'Ndani' inahitaji '-ya': 'ndani ya'.",
        "'Mlima' ni U-I — 'ndani ya mlima'.",
      ],
      answer: "Ndani ya mlima.",
    },
    commonMistakes: [
      "Kusahau '-ya' baada ya vihisishi vya mahali: 'ndani ya', si 'ndani mlima'",
      "Kuchanganya 'kabla ya' na 'baada ya'",
      "Kutotumia 'au' au 'ama' kwa usahihi",
    ],
    realLifeLink:
      "Unapotaja mahali unapokwenda, wakati unaofanya kazi na sababu unafanya kitu, unahitaji vihisishi na viunganishi.",
  },
  principles: [
    {
      kind: "definition",
      title: "Viunganishi",
      statement: "Maneno yanayounganisha sentensi au maneno.",
    },
    {
      kind: "convention",
      title: "Vihisishi vya mahali",
      statement:
        "Vihisishi vya mahali huwa na '-ya': 'ndani ya', 'juu ya', 'mbele ya'.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-viun-01",
      difficulty: "foundation",
      prompt: "Ni kiunganishi gani kinachounganisha chaguo?",
      answer: mcq(["na", "au", "lakini", "ingawa"], 1),
      finalAnswer: "au",
      steps: [["'Au' ni kiunganishi cha chaguo: 'chai au kahawa?'."]],
    }),
    bq({
      key: "kckis2-a-viun-02",
      difficulty: "foundation",
      prompt: "Ni kiunganishi gani kinachoonyesha pinzani?",
      answer: mcq(["na", "au", "lakini", "kwa sababu"], 2),
      finalAnswer: "lakini",
      steps: [["'Lakini' ni kiunganishi cha pinzani."]],
    }),
    bq({
      key: "kckis2-a-viun-03",
      difficulty: "foundation",
      prompt: "'Ndani ___ nyumba' — chagua vihisishi sahihi.",
      answer: mcq(["ya", "wa", "cha", "la"], 0),
      finalAnswer: "ya",
      steps: [["Vihisishi vya mahali hutumia '-ya': 'ndani ya'."]],
    }),
    bq({
      key: "kckis2-a-viun-04",
      difficulty: "foundation",
      prompt: "Ni kielezi gani kinachoonyesha kasi?",
      answer: mcq(["polepole", "haraka", "vizuri", "bado"], 1),
      finalAnswer: "haraka",
      steps: [["'Haraka' ni kielezi cha kasi."]],
    }),
    bq({
      key: "kckis2-a-viun-05",
      difficulty: "foundation",
      prompt: "'Alisoma ___ usiku kucha' — chagua kielezi sahihi.",
      answer: mcq(["haraka", "polepole", "vizuri", "kamwe"], 1),
      finalAnswer: "polepole",
      steps: [["'Polepole' ni kielezi cha taratibu."]],
    }),
    bq({
      key: "kckis2-a-viun-06",
      difficulty: "foundation",
      prompt: "Ni kiunganishi gani kinachoonyesha sababu?",
      answer: mcq(["lakini", "kwa sababu", "ingawa", "bali"], 1),
      finalAnswer: "kwa sababu",
      steps: [["'Kwa sababu' huonyesha sababu."]],
    }),
    bq({
      key: "kckis2-a-viun-07",
      difficulty: "foundation",
      prompt: "'Juu ___ meza' — chagua vihisishi sahihi.",
      answer: mcq(["ya", "wa", "cha", "la"], 0),
      finalAnswer: "ya",
      steps: [["Vihisishi vya mahali hutumia '-ya': 'juu ya'."]],
    }),
    bq({
      key: "kckis2-a-viun-08",
      difficulty: "foundation",
      prompt: "Ni kielezi gani kinachoonyesha kutokufanyika?",
      answer: mcq(["tena", "kamwe", "bado", "hivi"], 1),
      finalAnswer: "kamwe",
      steps: [["'Kamwe' ni kielezi kinachokana: 'hajasoma kamwe'."]],
    }),
    bq({
      key: "kckis2-a-viun-09",
      difficulty: "foundation",
      prompt: "'Chai ___ kahawa' — chagua kiunganishi sahihi.",
      answer: mcq(["na", "au", "lakini", "ingawa"], 1),
      finalAnswer: "au",
      steps: [["'Au' huonyesha chaguo: 'chai au kahawa'."]],
    }),
    bq({
      key: "kckis2-a-viun-10",
      difficulty: "foundation",
      prompt: "Ni kiunganishi gani kinachounganisha matokeo pinzani?",
      answer: mcq(["na", "au", "bali", "kwa sababu"], 2),
      finalAnswer: "bali",
      steps: [["'Bali' ni kiunganishi cha pinzani kali."]],
    }),
    bq({
      key: "kckis2-a-viun-11",
      difficulty: "standard",
      prompt: "Tofautisha 'kabla ya' na 'baada ya'.",
      answer: text([
        "'kabla ya' ni mapema; 'baada ya' ni baadaye",
        "kabla = mapema; baada = baadaye",
      ]),
      finalAnswer:
        "'Kabla ya' = mapema (kabla ya chakula); 'baada ya' = baadaye (baada ya chakula).",
      steps: [["'Kabla ya' ni mapema."], ["'Baada ya' ni baadaye."]],
    }),
    bq({
      key: "kckis2-a-viun-12",
      difficulty: "standard",
      prompt: "Chagua vihisishi sahihi: '___ mlima' (kati).",
      answer: mcq(["ndani ya", "katikati ya", "kando ya", "nyuma ya"], 1),
      finalAnswer: "katikati ya",
      steps: [["'Katikati ya' = kati; 'kati ya' pia sahihi."]],
    }),
    bq({
      key: "kckis2-a-viun-13",
      difficulty: "standard",
      prompt: "Andika sentensi sahihi kwa 'ingawa'.",
      answer: text([
        "Alikuja ingawa alikuwa mgonjwa",
        "alikuja ingawa alikuwa mgonjwa",
        "alikuja ingawa mgonjwa",
      ]),
      finalAnswer: "Alikuja ingawa alikuwa mgonjwa.",
      steps: [["'Ingawa' huonyesha kushurutisha."]],
    }),
    bq({
      key: "kckis2-a-viun-14",
      difficulty: "standard",
      prompt: "Ni kielezi gani kinachoonyesha hali bado?",
      answer: mcq(["bado", "tena", "kamwe", "vizuri"], 0),
      finalAnswer: "bado",
      steps: [["'Bado' ni kielezi cha hali inayoendelea."]],
    }),
    bq({
      key: "kckis2-a-viun-15",
      difficulty: "standard",
      prompt: "'___ moto' (mbele) — chagua vihisishi sahihi.",
      answer: mcq(["ndani ya", "mbele ya", "nyuma ya", "juu ya"], 1),
      finalAnswer: "mbele ya",
      steps: [["'Mbele ya' = mbele; 'mbele ya moto'."]],
    }),
    bq({
      key: "kckis2-a-viun-16",
      difficulty: "standard",
      prompt: "Taja viunganishi vitatu vya pinzani.",
      answer: text([
        "lakini, bali, ingawa",
        "lakini, ama, ingawa",
        "lakini, bali, kwa sababu",
      ]),
      finalAnswer: "Lakini, bali, ingawa.",
      steps: [["'Lakini', 'bali', 'ingawa' ni viunganishi vya pinzani."]],
    }),
    bq({
      key: "kckis2-a-viun-17",
      difficulty: "standard",
      prompt: "Chagua kielezi sahihi: 'Alifanya kazi ___'.",
      answer: mcq(["polepole", "ndani", "katikati", "kabla"], 0),
      finalAnswer: "polepole",
      steps: [["'Polepole' ni kielezi kinachofafanua kitenzi."]],
    }),
    bq({
      key: "kckis2-a-viun-18",
      difficulty: "standard",
      prompt: "'___ shule' (nje) — chagua vihisishi sahihi.",
      answer: mcq(["ndani ya", "nje ya", "katikati ya", "mbele ya"], 1),
      finalAnswer: "nje ya",
      steps: [["'Nje ya' = nje; 'nje ya shule'."]],
    }),
    bq({
      key: "kckis2-a-viun-19",
      difficulty: "standard",
      prompt: "Ni kielezi gani kinachoonyesha marudio?",
      answer: mcq(["tena", "bado", "kamwe", "hivi"], 0),
      finalAnswer: "tena",
      steps: [["'Tena' ni kielezi cha kurudia: 'alirudia tena'."]],
    }),
    bq({
      key: "kckis2-a-viun-20",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'na' na 'au' kama viunganishi.",
      answer: text([
        "'na' huunganisha pamoja; 'au' huonyesha chaguo",
        "na = pamoja; au = chaguo",
      ]),
      finalAnswer:
        "'Na' huunganisha pamoja ('chai na kahawa'); 'au' huonyesha chaguo ('chai au kahawa').",
      steps: [["'Na' = pamoja."], ["'Au' = chaguo."]],
    }),
    bq({
      key: "kckis2-a-viun-21",
      difficulty: "advanced",
      prompt:
        "Badilisha 'alikuja. Alikaa.' kuwa sentensi moja kwa kiunganishi.",
      answer: text([
        "alikuja na alikaa",
        "alikuja na akakaa",
        "alikuja akakaa",
      ]),
      finalAnswer: "Alikuja na alikaa.",
      steps: [["'Na' huunganisha sentensi mbili: 'alikuja na alikaa'."]],
    }),
    bq({
      key: "kckis2-a-viun-22",
      difficulty: "advanced",
      prompt: "Taja vihisishi vitatu vya wakati.",
      answer: text([
        "kabla ya, baada ya, hadi",
        "ndani ya, nje ya, kati ya",
        "juu ya, chini ya, mbele ya",
      ]),
      finalAnswer: "Kabla ya, baada ya, hadi.",
      steps: [["'Kabla ya', 'baada ya', 'hadi' ni vihisishi vya wakati."]],
    }),
    bq({
      key: "kckis2-a-viun-23",
      difficulty: "advanced",
      prompt: "Andika sentensi sahihi kwa 'kwa sababu'.",
      answer: text([
        "Alisoma kwa sababu alitaka kufaulu",
        "alisoma kwa sababu alitaka kufaulu",
        "alitema kwa sababu alitaka",
      ]),
      finalAnswer: "Alisoma kwa sababu alitaka kufaulu.",
      steps: [["'Kwa sababu' huonyesha sababu ya kitendo."]],
    }),
    bq({
      key: "kckis2-a-viun-24",
      difficulty: "advanced",
      prompt:
        "Eleza kwa nini 'ndani ya mlima' ni sahihi lakini 'ndani mlima' si sahihi.",
      answer: text([
        "vihisishi vya mahali huhitaji '-ya'; 'ndani ya mlima'",
        "'ndani' ni kihisishi na linahitaji '-ya'",
      ]),
      finalAnswer:
        "Vihisishi vya mahali huhitaji '-ya' — 'ndani ya mlima', si 'ndani mlima'.",
      steps: [["'Ndani' ni kihisishi."], ["Kihisishi kinahitaji '-ya'."]],
    }),
  ],
});

const mihusianoYaKisarufi = makeConcept({
  slug: "mihusiano-ya-kisarufi",
  title: "Miundo ya maneno na mihusiano ya kisarufi",
  summary:
    "Changanua sentensi: nendo, kishazi, kishazi kitendo, viumbisho na nukta — uhusiano wao.",
  lesson: {
    objectives: [
      "Kutambua muundo wa sentensi ya Kiswahili",
      "Kujua nendo, kishazi na kishazi kitendo",
      "Kutambua viumbisho na nukta katika maneno",
    ],
    explanation: [
      "Sentensi ya Kiswahili hugawanywa katika nendo (sehemu za kimsingi za sentensi kama nomino, kivumishi, kihisishi) na kishazi kitendo (sehemu ya kitendo — kiambishi cha mtendaji, kitenzi, kivumishi cha nyakati). Kishazi ni nendo pamoja na kishazi kitendo: 'mtoto' (nendo) + 'anasoma' (kishazi kitendo) = 'mtoto anasoma' (kishazi).",
      "Nendo ni kipande cha sentensi chenye maana kamili — 'mtoto', 'kitabu', 'kwenye meza', 'kwa uangalifu'. Kishazi kitendo ni kipande kinachobeba kitendo — 'analima', 'alifungua', 'atasoma'. Uhusiano kati ya nendo na kishazi kitendo huunda sentensi kamili.",
      "Viumbisho ni vipande vidogo vinavyounda maneno: kiambishi (mwanzoni, '-na-', '-li-', '-ta-', '-me-'), nusuambishi (katikati, '-soma', '-miza') na mwishoni. Nukta ni alama inayobainisha :-a (kati ya maneno kama 'mtoto:mwanamke'), :-i (mwishoni kama 'kitabu:'), :t (nukta ya kufunga sentensi kama 'alisoma:t').",
    ],
    keyFacts: [
      {
        title: "Sentensi",
        statement: "Sentensi = kishazi; kishazi = nendo + kishazi kitendo.",
      },
      {
        title: "Nendo",
        statement:
          "Kipande cha sentensi chenye maana: nomino, kivumishi, kihisishi.",
      },
      {
        title: "Kishazi kitendo",
        statement:
          "Kipande cha kitendo: kiambishi cha mtendaji + kitenzi + kiambishi cha wakati.",
      },
      {
        title: "Viumbisho",
        statement: "Kiambishi, nusuambishi — vipande vinavyounda maneno.",
      },
      {
        title: "Nukta",
        statement: ":-a kati, :-i mwishoni, :t nukta ya kufunga sentensi.",
      },
    ],
    workedExample: {
      problem:
        "Changanua 'mtoto alisoma kitabu' kuwa nendo na kishazi kitendo.",
      steps: [
        "'Mtoto' ni nendo (mtendaji).",
        "'alisoma kitabu' ni kishazi kitendo (kitendo na kitenzi).",
      ],
      answer: "Nendo: 'mtoto'; Kishazi kitendo: 'alisoma kitabu'.",
    },
    commonMistakes: [
      "Kuchanganya nendo na kishazi kitendo",
      "Kusahau kuwa sentensi ni kishazi kamili",
      "Kusababisha nukta kwa makosa",
    ],
    realLifeLink:
      "Unapotengeneza sentensi sahihi, lazima uelewe nendo na kishazi kitendo — 'mtoto' (nendo) + 'analima' (kishazi kitendo) = 'mtoto analima' (kishazi).",
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi na kishazi",
      statement: "Sentensi ni kishazi; kishazi = nendo + kishazi kitendo.",
    },
    {
      kind: "convention",
      title: "Nukta",
      statement:
        ":-a kati ya maneno, :-i mwishoni, :t nukta ya kufunga sentensi.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-miuh-01",
      difficulty: "foundation",
      prompt: "Sentensi ya Kiswahili hugawanywa kuwa nini?",
      answer: mcq(
        [
          "nendo na kishazi kitendo",
          "nomino na kivumishi",
          "sauti na silabi",
          "vitenzi na viashiria",
        ],
        0,
      ),
      finalAnswer: "Nendo na kishazi kitendo",
      steps: [["Sentensi = nendo + kishazi kitendo."]],
    }),
    bq({
      key: "kckis2-a-miuh-02",
      difficulty: "foundation",
      prompt: "'Mtoto' katika 'mtoto anasoma' ni nini?",
      answer: mcq(["kishazi kitendo", "nendo", "kishazi", "kivumishi"], 1),
      finalAnswer: "nendo",
      steps: [["'Mtoto' ni nendo — kipande chenye maana kamili."]],
    }),
    bq({
      key: "kckis2-a-miuh-03",
      difficulty: "foundation",
      prompt: "'Anasoma' katika 'mtoto anasoma' ni nini?",
      answer: mcq(["nendo", "kishazi kitendo", "kiashiria", "kihisishi"], 1),
      finalAnswer: "kishazi kitendo",
      steps: [["'Anasoma' ni kishazi kitendo — kipande cha kitendo."]],
    }),
    bq({
      key: "kckis2-a-miuh-04",
      difficulty: "foundation",
      prompt: "Ni nendo gani katika 'kitabu kiko mezani'?",
      answer: mcq(["kiko", "mezani", "kitabu", "kiko mezani"], 2),
      finalAnswer: "kitabu",
      steps: [
        ["'Kitabu' ni nendo (nomino); 'kiko mezani' ni kishazi kitendo."],
      ],
    }),
    bq({
      key: "kckis2-a-miuh-05",
      difficulty: "foundation",
      prompt: "Nukta ya kufunga sentensi ni ipi?",
      answer: mcq([":-a", ":-i", ":t", ":u"], 2),
      finalAnswer: ":t",
      steps: [[":t ni nukta ya kufunga sentensi."]],
    }),
    bq({
      key: "kckis2-a-miuh-06",
      difficulty: "foundation",
      prompt: "Nukta inayotenganisha maneno katikati ni ipi?",
      answer: mcq([":-a", ":-i", ":t", ":o"], 0),
      finalAnswer: ":-a",
      steps: [[":-a hutenganisha maneno: 'mtoto:mwanamke'."]],
    }),
    bq({
      key: "kckis2-a-miuh-07",
      difficulty: "foundation",
      prompt: "Nukta inayofunga sentensi mwishoni ni ipi?",
      answer: mcq([":-i", ":t", ":-a", ":u"], 1),
      finalAnswer: ":t",
      steps: [[":t hufunga sentensi: 'alisoma:t'."]],
    }),
    bq({
      key: "kckis2-a-miuh-08",
      difficulty: "foundation",
      prompt: "'Alifungua mlango' — ni sentensi gani?",
      answer: mcq(
        ["nendo tu", "kishazi kitendo tu", "kishazi kamili", "nukta tu"],
        2,
      ),
      finalAnswer: "kishazi kamili",
      steps: [["'Alifungua mlango' ni kishazi kamili = sentensi."]],
    }),
    bq({
      key: "kckis2-a-miuh-09",
      difficulty: "foundation",
      prompt: "Ni nendo gani: 'kwenye meza'?",
      answer: mcq(["nomino", "kihisishi", "kivumishi", "kiulizi"], 1),
      finalAnswer: "kihisishi",
      steps: [["'Kwenye' ni kihisishi — nendo ya mahali."]],
    }),
    bq({
      key: "kckis2-a-miuh-10",
      difficulty: "foundation",
      prompt: "Viumbisho ni nini?",
      answer: mcq(
        [
          "vipande vinavyounda maneno",
          "sentensi kamili",
          "viashiria",
          "vihisishi",
        ],
        0,
      ),
      finalAnswer: "vipande vinavyounda maneno",
      steps: [["Viumbisho ni vipande vidogo vinavyounda maneno."]],
    }),
    bq({
      key: "kckis2-a-miuh-11",
      difficulty: "standard",
      prompt:
        "Changanua 'mwanafunzi alifungua kitabu' kuwa nendo na kishazi kitendo.",
      answer: text([
        "nendo: mwanafunzi; kishazi kitendo: alifungua kitabu",
        "mwanafunzi ni nendo; alifungua kitabu ni kishazi kitendo",
      ]),
      finalAnswer: "Nendo: 'mwanafunzi'; Kishazi kitendo: 'alifungua kitabu'.",
      steps: [
        ["'Mwanafunzi' ni nendo (mtendaji)."],
        ["'Alifungua kitabu' ni kishazi kitendo."],
      ],
    }),
    bq({
      key: "kckis2-a-miuh-12",
      difficulty: "standard",
      prompt: "Taja viumbisho viwili vya neno 'anakwenda'.",
      answer: text([
        "a- (mtendaji) na -na- (sasa) na -kwenda",
        "kiambishi cha mtendaji, kiambishi cha wakati, mzizi",
      ]),
      finalAnswer:
        "Kiambishi cha mtendaji (a-), kiambishi cha wakati (-na-), mzizi (-kwenda).",
      steps: [
        ["'A-' ni kiambishi cha mtendaji."],
        ["'-na-' ni kiambishi cha wakati sasa."],
      ],
    }),
    bq({
      key: "kckis2-a-miuh-13",
      difficulty: "standard",
      prompt: "Ni nendo gani katika 'nyumba ni kubwa'?",
      answer: mcq(["ni", "kubwa", "nyumba", "ni kubwa"], 2),
      finalAnswer: "nyumba",
      steps: [["'Nyumba' ni nendo; 'ni kubwa' ni kishazi kitendo."]],
    }),
    bq({
      key: "kckis2-a-miuh-14",
      difficulty: "standard",
      prompt: "Andika sentensi sahihi kwa nukta.",
      answer: text(["mtoto alisoma:t", "mtoto alisoma:", "mtoto: alisoma:t"]),
      finalAnswer: "Mtoto alisoma:t.",
      steps: [["Nukta ya kufunga sentensi ni :t."]],
    }),
    bq({
      key: "kckis2-a-miuh-15",
      difficulty: "standard",
      prompt: "Taja nundo tatu za sentensi.",
      answer: text([
        "nendo, kishazi kitendo, nukta",
        "nomino, kivumishi, kihisishi",
        "sauti, silabi, nukta",
      ]),
      finalAnswer: "Nendo, kishazi kitendo na nukta.",
      steps: [["Sentensi ina nendo, kishazi kitendo na nukta."]],
    }),
    bq({
      key: "kckis2-a-miuh-16",
      difficulty: "standard",
      prompt: "'Alikwenda sokoni' — ni nendo gani?",
      answer: mcq(
        ["alikwenda", "sokoni", "alikwenda sokoni", "hakuna nendo"],
        1,
      ),
      finalAnswer: "sokoni",
      steps: [["'Sokoni' ni nendo (mahali); 'alikwenda' ni kishazi kitendo."]],
    }),
    bq({
      key: "kckis2-a-miuh-17",
      difficulty: "standard",
      prompt: "Eleza uhusiano kati ya nendo na kishazi kitendo.",
      answer: text([
        "nendo hutoa maana; kishazi kitendo huonyesha kitendo",
        "nendo ni nomino; kishazi kitendo ni kitenzi",
      ]),
      finalAnswer:
        "Nendo hutoa maana (nomino, kivumishi); kishazi kitendo huonyesha kitendo (kitenzi na kiambishi).",
      steps: [["Nendo = maana."], ["Kishazi kitendo = kitendo."]],
    }),
    bq({
      key: "kckis2-a-miuh-18",
      difficulty: "standard",
      prompt: "Chagua nendo sahihi: '___ alifungua mlango'.",
      answer: mcq(["alifungua", "mlango", "msichana", "alifungua mlango"], 2),
      finalAnswer: "msichana",
      steps: [
        [
          "'Msichana' ni nendo (mtendaji); 'alifungua mlango' ni kishazi kitendo.",
        ],
      ],
    }),
    bq({
      key: "kckis2-a-miuh-19",
      difficulty: "standard",
      prompt: "Ni nukta gani inayotenganisha nomino na kivumishi?",
      answer: mcq([":-a", ":-i", ":t", ":u"], 0),
      finalAnswer: ":-a",
      steps: [[":-a hutenganisha maneno: 'mtoto:mwanamke'."]],
    }),
    bq({
      key: "kckis2-a-miuh-20",
      difficulty: "advanced",
      prompt:
        "Changanua sentensi 'kitabu kizuri kimepotea' kuwa nendo na kishazi kitendo.",
      answer: text([
        "nendo: kitabu kizuri; kishazi kitendo: kimepotea",
        "kitabu ni nendo; kizuri kimepotea ni kishazi kitendo",
      ]),
      finalAnswer: "Nendo: 'kitabu kizuri'; Kishazi kitendo: 'kimepotea'.",
      steps: [
        ["'Kitabu kizuri' ni nendo (nomino na kivumishi)."],
        ["'Kimepotea' ni kishazi kitendo."],
      ],
    }),
    bq({
      key: "kckis2-a-miuh-21",
      difficulty: "advanced",
      prompt: "Taja viumbisho vitatu vya kitenzi 'atasoma'.",
      answer: text([
        "a- (mtendaji), -ta- (baadaye), -soma (mzizi)",
        "kiambishi cha mtendaji, kiambishi cha wakati, mzizi",
        "a-, -ta-, -a mwishoni",
      ]),
      finalAnswer:
        "Kiambishi cha mtendaji (a-), kiambishi cha wakati (-ta-), mzizi (-soma).",
      steps: [["'A-' ni mtendaji."], ["'-ta-' ni wakati baadaye."]],
    }),
    bq({
      key: "kckis2-a-miuh-22",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'nendo' na 'kishazi'.",
      answer: text([
        "nendo ni kipande cha sentensi; kishazi ni nendo + kishazi kitendo",
        "nendo ni maneno; kishazi ni sentensi",
      ]),
      finalAnswer:
        "Nendo ni kipande cha sentensi chenye maana; kishazi ni nendo pamoja na kishazi kitendo (sentensi kamili).",
      steps: [["Nendo = kipande."], ["Kishazi = nendo + kishazi kitendo."]],
    }),
    bq({
      key: "kckis2-a-miuh-23",
      difficulty: "advanced",
      prompt: "Andika sentensi sahihi kwa 'nukta ya katikati'.",
      answer: text([
        "mtoto:mwanamke alitema",
        "mtoto: mwanamke alitema",
        "mtoto mwanamke: alitema",
      ]),
      finalAnswer: "Mtoto:mwanamke alitema.",
      steps: [[":-a hutenganisha maneno: 'mtoto:mwanamke'."]],
    }),
    bq({
      key: "kckis2-a-miuh-24",
      difficulty: "advanced",
      prompt:
        "Badilisha 'kitabu changu kiko mezani' kuwa sentensi rahisi zaidi.",
      answer: text([
        "kitabu changu kiko mezani",
        "kitabu changu kiko mezani:t",
        "kitabu changu mezani",
      ]),
      finalAnswer: "Kitabu changu kiko mezani:t.",
      steps: [["Sentensi inahitaji nukta ya kufunga (:t)."]],
    }),
  ],
});

const riwaya = makeConcept({
  slug: "riwaya",
  title: "Riwaya: miundo, wahusika na mtiririko",
  summary:
    "Changanua riwaya: mihusika, mandhari, matukio, mtiririko wa hadithi na mbinu za usimulizi.",
  lesson: {
    objectives: [
      "Kuptambua mihusika na matukio ya riwaya",
      "Kujua mtiririko wa hadithi: utangulizi, msukumo, utatazi, hitimisho",
      "Kuelewa mbinu za usimulizi na mandhari",
    ],
    explanation: [
      "Riwaya ni hadithi ndefu inayotumia wahusika, matukio na mandhari. Mihusika hugawanywa katika: mhusika mkuu (anayetawala hadithi), wasaidizi (wanaomsaidia mhusika mkuu), mpinzani (anayempinga mhusika mkuu) na wahusika wasaidizi. Kila mhusika ana sifa na tabia zake.",
      "Mtiririko wa riwaya ni: utangulizi (mwanzo unaoweka mandhari), msukumo (matukio yanayoanzisha hadithi), utatazi (matatizo yanayotokea katikati), na hitimisho (matokeo ya mwisho). Mandhari ni mahali, wakati na hali ya hewa ambako hadithi inatokea.",
      "Msimulizi anaweza kutumia mbinu mbalimbali: hadithi (mtazamo wa tatu), mazungumzo (kati ya wahusika), maelezo (maelezo ya mwandishi), ufafanuzi (maelezo ya ndani ya mhusika) na tashbihi. Riwaya fupi (kisa) ni hadithi fupi inayofuata miundo hiyo lakini kwa ufupi.",
    ],
    keyFacts: [
      {
        title: "Mihusika",
        statement:
          "Mhusika mkuu, wasaidizi, mpinzani, wasaidizi — kila mmoja ana sifa.",
      },
      {
        title: "Mtiririko",
        statement: "Utangulizi → msukumo → utatazi → hitimisho.",
      },
      {
        title: "Mandhari",
        statement: "Mahali, wakati na hali ya hewa ya hadithi.",
      },
      {
        title: "Mbinu za usimulizi",
        statement: "Hadithi, mazungumzo, maelezo, ufafanuzi, tashbihi.",
      },
      {
        title: "Riwaya fupi",
        statement: "Riwaya fupi (kisa) — hadithi fupi ya miundo hiyo.",
      },
    ],
    workedExample: {
      problem: "Taja mihusika watatu wa riwaya.",
      steps: [
        "Mhusika mkuu anayetawala hadithi.",
        "Wasaidizi wanaomsaidia mhusika mkuu.",
        "Mpinzani anayempinga mhusika mkuu.",
      ],
      answer: "Mhusika mkuu, wasaidizi, mpinzani.",
    },
    commonMistakes: [
      "Kuchanganya wasaidizi na mpinzani",
      "Kusahau mandhari katika riwaya",
      "Kutotambua mtiririko wa hadithi",
    ],
    realLifeLink:
      "Unaposoma riwaya unakutana na wahusika na matukio yanayofanana na maisha halisi — unajifunza kuhusu jamii.",
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Hadithi ndefu inayotumia mihusika, matukio, mandhari na mtiririko.",
    },
    {
      kind: "convention",
      title: "Mtiririko wa hadithi",
      statement: "Utangulizi → msukumo → utatazi → hitimisho.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-riwa-01",
      difficulty: "foundation",
      prompt: "Mhusika anayepinga mhusika mkuu huitwa nini?",
      answer: mcq(["mhusika mkuu", "wasaidizi", "mpinzani", "msimulizi"], 2),
      finalAnswer: "mpinzani",
      steps: [["Mpinzani anapinga mhusika mkuu."]],
    }),
    bq({
      key: "kckis2-a-riwa-02",
      difficulty: "foundation",
      prompt: "Ni sehemu gani ya riwaya inayoweka mandhari?",
      answer: mcq(["utangulizi", "hitimisho", "utatazi", "msukumo"], 0),
      finalAnswer: "utangulizi",
      steps: [["Utangulizi huweka mandhari na wahusika."]],
    }),
    bq({
      key: "kckis2-a-riwa-03",
      difficulty: "foundation",
      prompt: "Mandhari ni nini?",
      answer: mcq(
        [
          "watu katika hadithi",
          "mahali, wakati na hali ya hewa",
          "mtiririko wa hadithi",
          "maudhui ya hadithi",
        ],
        1,
      ),
      finalAnswer: "Mahali, wakati na hali ya hewa",
      steps: [["Mandhari = mahali, wakati, hali ya hewa."]],
    }),
    bq({
      key: "kckis2-a-riwa-04",
      difficulty: "foundation",
      prompt: "Ni sehemu gani ya riwaya yanayotokea matatizo?",
      answer: mcq(["utangulizi", "utatazi", "hitimisho", "msukumo"], 1),
      finalAnswer: "utatazi",
      steps: [["Utatazi ni sehemu ya matatizo katikati ya riwaya."]],
    }),
    bq({
      key: "kckis2-a-riwa-05",
      difficulty: "foundation",
      prompt: "Mhusika anayemsaidia mhusika mkuu huitwa nini?",
      answer: mcq(["mpinzani", "wasaidizi", "msimulizi", "msikilizaji"], 1),
      finalAnswer: "wasaidizi",
      steps: [["Wasaidizi wanaomsaidia mhusika mkuu."]],
    }),
    bq({
      key: "kckis2-a-riwa-06",
      difficulty: "foundation",
      prompt: "Ni mbinu gani ya usimulizi inayotumia maneno ya wahusika?",
      answer: mcq(["maelezo", "mazungumzo", "ufafanuzi", "tashbihi"], 1),
      finalAnswer: "mazungumzo",
      steps: [["Mazungumzo hutumia maneno ya wahusika."]],
    }),
    bq({
      key: "kckis2-a-riwa-07",
      difficulty: "foundation",
      prompt: "Riwaya fupi pia huitwa nini?",
      answer: mcq(["tamthilia", "kisa", "shairi", "hadithi"], 1),
      finalAnswer: "kisa",
      steps: [["Riwaya fupi = kisa."]],
    }),
    bq({
      key: "kckis2-a-riwa-08",
      difficulty: "foundation",
      prompt: "Ni sehemu gani ya riwaya inayotoa matokeo?",
      answer: mcq(["utangulizi", "msukumo", "hitimisho", "utatazi"], 2),
      finalAnswer: "hitimisho",
      steps: [["Hitimisho hutoa matokeo ya mwisho."]],
    }),
    bq({
      key: "kckis2-a-riwa-09",
      difficulty: "foundation",
      prompt: "Mhusika anayesimulia hadithi huitwa nini?",
      answer: mcq(["mhusika mkuu", "wasaidizi", "msimulizi", "msikilizaji"], 2),
      finalAnswer: "msimulizi",
      steps: [["Msimulizi adalah mtazamo wa riwaya."]],
    }),
    bq({
      key: "kckis2-a-riwa-10",
      difficulty: "foundation",
      prompt: "Ufafanuzi ni mbinu gani ya riwaya?",
      answer: mcq(
        [
          "maelezo ya nje",
          "maelezo ya ndani ya mhusika",
          "mazungumzo",
          "tashbihi",
        ],
        1,
      ),
      finalAnswer: "maelezo ya ndani ya mhusika",
      steps: [["Ufafanuzi = maelezo ya ndani ya mhusika."]],
    }),
    bq({
      key: "kckis2-a-riwa-11",
      difficulty: "standard",
      prompt: "Taja sehemu nne za mtiririko wa riwaya.",
      answer: text([
        "utangulizi, msukumo, utatazi, hitimisho",
        "mwanzo, katikati, mwisho, hitimisho",
        "mahali, wakati, wahusika, matukio",
      ]),
      finalAnswer: "Utangulizi, msukumo, utatazi, hitimisho.",
      steps: [
        ["Utangulizi = mwanzo."],
        ["Msukumo = matukio yanayoanzisha hadithi."],
        ["Utatazi = matatizo."],
        ["Hitimisho = matokeo."],
      ],
    }),
    bq({
      key: "kckis2-a-riwa-12",
      difficulty: "standard",
      prompt:
        "Chagua mhusika sahihi: 'Mwalimu alimsaidia mwanafunzi' — nani ni wasaidizi?",
      answer: mcq(["mwanafunzi", "mwalimu", "msimulizi", "hakuna"], 1),
      finalAnswer: "mwalimu",
      steps: [["Mwalimu alimsaidia — anaweza kuwa wasaidizi au mhusika mkuu."]],
    }),
    bq({
      key: "kckis2-a-riwa-13",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'maelezo' na 'ufafanuzi'.",
      answer: text([
        "maelezo ni ya nje; ufafanuzi ni ya ndani ya mhusika",
        "maelezo ni matukio; ufafanuzi ni mawazo",
        "maelezo ni hadithi; ufafanuzi ni mazungumzo",
      ]),
      finalAnswer:
        "Maelezo ni ya nje (mtazamo wa tatu); ufafanuzi ni ya ndani ya mhusika.",
      steps: [["Maelezo = nje."], ["Ufafanuzi = ndani."]],
    }),
    bq({
      key: "kckis2-a-riwa-14",
      difficulty: "standard",
      prompt: "Ni mbinu gani ya usimulizi inayolinganisha vitu?",
      answer: mcq(["tashbihi", "mazungumzo", "maelezo", "ufafanuzi"], 0),
      finalAnswer: "tashbihi",
      steps: [["Tashbihi hu linganisha vitu viwili."]],
    }),
    bq({
      key: "kckis2-a-riwa-15",
      difficulty: "standard",
      prompt: "'Msimulizi anawaambia wasomaji...' — ni mbinu gani?",
      answer: mcq(["mazungumzo", "hadithi", "maelezo", "ufafanuzi"], 1),
      finalAnswer: "hadithi",
      steps: [["Hadithi ni mtazamo wa tatu unaosimulia matukio."]],
    }),
    bq({
      key: "kckis2-a-riwa-16",
      difficulty: "standard",
      prompt: "Taja mbinu tatu za usimulizi wa riwaya.",
      answer: text([
        "hadithi, mazungumzo, maelezo",
        "mazungumzo, maelezo, ufafanuzi",
        "hadithi, mazungumzo, tashbihi",
      ]),
      finalAnswer: "Hadithi, mazungumzo, maelezo.",
      steps: [["Riwaya hutumia mbinu nyingi za usimulizi."]],
    }),
    bq({
      key: "kckis2-a-riwa-17",
      difficulty: "standard",
      prompt: "Chagua msukumo sahihi: 'Alipokaribia shule...'",
      answer: mcq(["utangulizi", "msukumo", "utatazi", "hitimisho"], 1),
      finalAnswer: "msukumo",
      steps: [["'Alipokaribia' ni msukumo — matukio yanayoanzisha hadithi."]],
    }),
    bq({
      key: "kckis2-a-riwa-18",
      difficulty: "standard",
      prompt: "Eleza kwa nini mandhari ni muhimu katika riwaya.",
      answer: text([
        "mandhari huweka mandhari na hali ya hewa ya hadithi",
        "mandhari huonyesha mahali, wakati na hali ya hewa",
        "mandhari huweka mandhari ya hadithi",
      ]),
      finalAnswer:
        "Mandhari huweka mahali, wakati na hali ya hewa ambako hadithi inatokea.",
      steps: [["Mandhari = mahali, wakati, hali ya hewa."]],
    }),
    bq({
      key: "kckis2-a-riwa-19",
      difficulty: "standard",
      prompt: "Ni sempre gani ya riwaya inayohusu tabia za wahusika?",
      answer: mcq(["maudhui", "tabia", "mtiririko", "mandhari"], 1),
      finalAnswer: "tabia",
      steps: [["Tabia ni sifa za wahusika."]],
    }),
    bq({
      key: "kckis2-a-riwa-20",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'mpinzani' na 'wasaidizi' katika riwaya.",
      answer: text([
        "mpinzani anapinga; wasaidizi wanaosaidia mhusika mkuu",
        "mpinzani ni mbaya; wasaidizi ni wazuri",
        "mpinzani ni mhusika; wasaidizi ni msimulizi",
      ]),
      finalAnswer: "Mpinzani anapinga mhusika mkuu; wasaidizi wanaomsaidia.",
      steps: [["Mpinzani = mpinzani."], ["Wasaidizi = msaada."]],
    }),
    bq({
      key: "kckis2-a-riwa-21",
      difficulty: "advanced",
      prompt: "Taja matukio matatu yanayoweza kuwa msukumo wa riwaya.",
      answer: text([
        "matukio yanayoanzisha hadithi, hata kama mgogoro",
        "matukio ya awali, katikati na mwisho",
        "matukio ya nje na ya ndani",
      ]),
      finalAnswer:
        "Matukio yanayoanzisha hadithi — mgogoro, tatizo, au tukio muhimu.",
      steps: [["Msukumo = matukio yanayoanzisha."]],
    }),
    bq({
      key: "kckis2-a-riwa-22",
      difficulty: "advanced",
      prompt: "Badilisha 'riwaya ndefu' kuwa 'riwaya fupi' kwa ufupi.",
      answer: text(["kisa", "riwaya fupi", "hadithi fupi"]),
      finalAnswer: "Kisa (riwaya fupi).",
      steps: [["Riwaya fupi = kisa."]],
    }),
    bq({
      key: "kckis2-a-riwa-23",
      difficulty: "advanced",
      prompt: "Eleza mbinu za 'hadithi' na 'mazungumzo' katika riwaya.",
      answer: text([
        "hadithi ni mtazamo wa tatu; mazungumzo ni maneno ya wahusika",
        "hadithi ni hadithi; mazungumzo ni mazungumzo",
        "hadithi ni nje; mazungumzo ni ndani",
      ]),
      finalAnswer:
        "Hadithi ni mtazamo wa tatu unaosimulia matukio; mazungumzo ni maneno ya wahusika.",
      steps: [
        ["Hadithi = mtazamo wa tatu."],
        ["Mazungumzo = maneno ya wahusika."],
      ],
    }),
    bq({
      key: "kckis2-a-riwa-24",
      difficulty: "advanced",
      prompt:
        "Changanua riwaya: 'Mwanafunzi alisoma kwa bidii na akafaulu mtihani' — ni sehemu gani ya mtiririko?",
      answer: text(["utangulizi", "msukumo", "hitimisho", "utatazi"]),
      finalAnswer: "Hitimisho (matokeo: akafaulu mtihani).",
      steps: [["'Akafaulu' ni matokeo ya mwisho = hitimisho."]],
    }),
  ],
});

const tamthilia = makeConcept({
  slug: "tamthilia",
  title: "Tamthilia: muundo, wahusika na matukio",
  summary:
    "Tambua sifa za tamthilia: mandhari, wahusika, matukio, mihusiano na mbinu za uigizaji.",
  lesson: {
    objectives: [
      "Kuptambua sifa za tamthilia",
      "Kujua muundo wa tamthilia: utangulizi, hadithi, hitimisho",
      "Kuelewa mihusiano ya wahusika na matukio",
    ],
    explanation: [
      "Tamthilia ni kazi ya sanaa inayochangwa kwa uigizaji — ina wahusika wanaoigiza mbele ya hadhira. Sifa zake ni: mandhari (mahali, wakati, hali ya hewa), wahusika (watu wanaoigiza), matukio (matukio yanayofanyika), mihusiano ya wahusika (mahusiano kati yao) na mbinu za uigizaji (mazungumzo, maelezo, ishara).",
      "Muundo wa tamthilia ni: utangulizi (mwanzo unaoweka mandhari na wahusika), hadithi (matukio yanayofanyika katikati), na hitimisho (matokeo ya mwisho). Matukio huenda kwa mpangilio — 'mapigo' ni matukio muhimu yanayoendeleza hadithi.",
      "Wahusika wa tamthilia wana tabia na sifa zao — mhusika mkuu, wasaidizi, mpinzani. Mihusiano ya wahusika ni muhimu — wanaweza kuwa marafiki, ndugu, au wapenzi. Tamthilia hutumia mazungumzo mengi, ishara na maelezo ya uigizaji.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement:
          "Kazi ya sanaa ya uigizaji — ina wahusika, mandhari, matukio.",
      },
      {
        title: "Muundo",
        statement: "Utangulizi → hadithi → hitimisho.",
      },
      {
        title: "Wahusika",
        statement: "Mhusika mkuu, wasaidizi, mpinzani — tabia na sifa.",
      },
      {
        title: "Mbinu",
        statement: "Mazungumzo, maelezo, ishara — mbinu za uigizaji.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu tatu za tamthilia.",
      steps: [
        "Mandhari huweka mahali na wakati.",
        "Wahusika wanaoigiza.",
        "Matukio yanayofanyika.",
      ],
      answer: "Mandhari, wahusika, matukio.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na riwaya",
      "Kusahau kuwa tamthilia huigizwa",
      "Kutotambua mihusiano ya wahusika",
    ],
    realLifeLink:
      "Tamthilia huchezwa shuleni na.community — unajifunza kuhusu mahusiano ya watu na tabia zao.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Kazi ya sanaa ya uigizaji yenye wahusika, mandhari na matukio.",
    },
    {
      kind: "convention",
      title: "Muundo wa tamthilia",
      statement: "Utangulizi → hadithi → hitimisho.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-tamt-01",
      difficulty: "foundation",
      prompt: "Tamthilia ni kazi ya sanaa ya nini?",
      answer: mcq(["kusoma", "uigizaji", "kuandika", "kuimba"], 1),
      finalAnswer: "uigizaji",
      steps: [["Tamthilia huchezwa/uigizwa mbele ya hadhira."]],
    }),
    bq({
      key: "kckis2-a-tamt-02",
      difficulty: "foundation",
      prompt: "Ni sehemu gani ya tamthilia inayoweka mahali na wakati?",
      answer: mcq(["utangulizi", "hadithi", "hitimisho", "mapigo"], 0),
      finalAnswer: "utangulizi",
      steps: [["Utangulizi huweka mandhari na wahusika."]],
    }),
    bq({
      key: "kckis2-a-tamt-03",
      difficulty: "foundation",
      prompt: "Watu wanaoigiza katika tamthilia huitwa nini?",
      answer: mcq(["wasomaji", "wahusika", "waandishi", "wachezaji"], 1),
      finalAnswer: "wahusika",
      steps: [["Wahusika ni watu wanaoigiza."]],
    }),
    bq({
      key: "kckis2-a-tamt-04",
      difficulty: "foundation",
      prompt: "Ni mbinu gani ya tamthilia inayotumia maneno ya wahusika?",
      answer: mcq(["maelezo", "mazungumzo", "ishara", "tashbihi"], 1),
      finalAnswer: "mazungumzo",
      steps: [["Mazungumzo hutumia maneno ya wahusika."]],
    }),
    bq({
      key: "kckis2-a-tamt-05",
      difficulty: "foundation",
      prompt: "Mtiririko wa tamthilia ni upi?",
      answer: mcq(
        [
          "utangulizi, hadithi, hitimisho",
          "mwanzo, katikati, mwisho",
          "mahali, wakati, wahusika",
          "matukio, mihusiano, maudhui",
        ],
        0,
      ),
      finalAnswer: "utangulizi, hadithi, hitimisho",
      steps: [["Tamthilia = utangulizi → hadithi → hitimisho."]],
    }),
    bq({
      key: "kckis2-a-tamt-06",
      difficulty: "foundation",
      prompt: "Mhusika anayepinga mhusika mkuu huitwa nini?",
      answer: mcq(["wasaidizi", "mpinzani", "msimulizi", "mchezaji"], 1),
      finalAnswer: "mpinzani",
      steps: [["Mpinzani anapinga mhusika mkuu."]],
    }),
    bq({
      key: "kckis2-a-tamt-07",
      difficulty: "foundation",
      prompt: "Ni sehemu gani ya tamthilia yanayofanyika matukio?",
      answer: mcq(["utangulizi", "hadithi", "hitimisho", "mapigo"], 1),
      finalAnswer: "hadithi",
      steps: [["Hadithi ni sehemu ya matukio katikati."]],
    }),
    bq({
      key: "kckis2-a-tamt-08",
      difficulty: "foundation",
      prompt: "Ishara ni mbinu gani ya tamthilia?",
      answer: mcq(
        [
          "maneno ya wahusika",
          "ishara za mwili zinazoonyesha hisia",
          "maelezo ya nje",
          "mazungumzo ya ndani",
        ],
        1,
      ),
      finalAnswer: "ishara za mwili zinazoonyesha hisia",
      steps: [["Ishara = ishara za mwili (mwenendo, sura)."]],
    }),
    bq({
      key: "kckis2-a-tamt-09",
      difficulty: "foundation",
      prompt: "Tamthilia na riwaya ni tofauti vipi?",
      answer: mcq(
        [
          "tamthilia huchezwa; riwaya husomwa",
          "tamthilia ni hadithi; riwaya ni shairi",
          "tamthilia ni fupi; riwaya ni ndefu",
          "tamthilia ni ya kike; riwaya ni ya kiume",
        ],
        0,
      ),
      finalAnswer: "tamthilia huchezwa; riwaya husomwa",
      steps: [["Tamthilia huigizwa; riwaya husomwa."]],
    }),
    bq({
      key: "kckis2-a-tamt-10",
      difficulty: "foundation",
      prompt: "Ni sehemu gani ya tamthilia inayotoa matokeo?",
      answer: mcq(["utangulizi", "hadithi", "hitimisho", "mapigo"], 2),
      finalAnswer: "hitimisho",
      steps: [["Hitimisho hutoa matokeo ya mwisho."]],
    }),
    bq({
      key: "kckis2-a-tamt-11",
      difficulty: "standard",
      prompt: "Taja mbinu tatu za tamthilia.",
      answer: text([
        "mazungumzo, maelezo, ishara",
        "hadithi, mazungumzo, maelezo",
        "mazungumzo, ishara, tashbihi",
      ]),
      finalAnswer: "Mazungumzo, maelezo, ishara.",
      steps: [["Tamthilia hutumia mazungumzo, maelezo na ishara."]],
    }),
    bq({
      key: "kckis2-a-tamt-12",
      difficulty: "standard",
      prompt:
        "Chagua mhusika sahihi: 'Mwalimu alimlaumu mwanafunzi' — nani ni mpinzani?",
      answer: mcq(["mwanafunzi", "mwalimu", "msimulizi", "hakuna"], 1),
      finalAnswer: "mwalimu",
      steps: [["Mwalimu alimlaumu — anaweza kuwa mpinzani au mhusika mkuu."]],
    }),
    bq({
      key: "kckis2-a-tamt-13",
      difficulty: "standard",
      prompt:
        "Eleza tofauti kati ya 'mazungumzo' na 'maelezo' katika tamthilia.",
      answer: text([
        "mazungumzo ni maneno ya wahusika; maelezo ni ya mwandishi",
        "mazungumzo ni nje; maelezo ni ndani",
        "mazungumzo ni matukio; maelezo ni wahusika",
      ]),
      finalAnswer: "Mazungumzo ni maneno ya wahusika; maelezo ni ya mwandishi.",
      steps: [
        ["Mazungumzo = maneno ya wahusika."],
        ["Maelezo = ya mwandishi."],
      ],
    }),
    bq({
      key: "kckis2-a-tamt-14",
      difficulty: "standard",
      prompt: "Ni sehemu gani ya tamthilia yanayohusu mahusiano ya wahusika?",
      answer: mcq(["matukio", "mihusiano", "mandhari", "maudhui"], 1),
      finalAnswer: "mihusiano",
      steps: [["Mihusiano ni mahusiano kati ya wahusika."]],
    }),
    bq({
      key: "kckis2-a-tamt-15",
      difficulty: "standard",
      prompt: "'Alinyanyasa ukutani' — ni ishara gani?",
      answer: mcq(["mazungumzo", "ishara ya mwili", "maelezo", "tashbihi"], 1),
      finalAnswer: "ishara ya mwili",
      steps: [["Kunyanyasa ukutani ni ishara ya mwili."]],
    }),
    bq({
      key: "kckis2-a-tamt-16",
      difficulty: "standard",
      prompt: "Chagua matukio sahihi: 'Alipofika nyumbani...'",
      answer: mcq(["utangulizi", "hadithi", "hitimisho", "mapigo"], 1),
      finalAnswer: "hadithi",
      steps: [["'Alipofika' ni tukio la hadithi."]],
    }),
    bq({
      key: "kckis2-a-tamt-17",
      difficulty: "standard",
      prompt: "Eleza kwa nini tamthilia huitwa 'kazi ya sanaa'.",
      answer: text([
        "tamthilia ni sanaa ya uigizaji inayohitaji ujuzi",
        "tamthilia ni sanaa inayohitaji ujuzi wa kuigiza",
        "tamthilia ni sanaa ya uigizaji",
      ]),
      finalAnswer:
        "Tamthilia ni sanaa ya uigizaji inayohitaji ujuzi wa kuigiza.",
      steps: [["Tamthilia = sanaa ya uigizaji."]],
    }),
    bq({
      key: "kckis2-a-tamt-18",
      difficulty: "standard",
      prompt: "Ni mhusika gani katika tamthilia anayetawala hadithi?",
      answer: mcq(["wasaidizi", "mpinzani", "mhusika mkuu", "msimulizi"], 2),
      finalAnswer: "mhusika mkuu",
      steps: [["Mhusika mkuu anayetawala hadithi."]],
    }),
    bq({
      key: "kckis2-a-tamt-19",
      difficulty: "standard",
      prompt: "Taja sehemu mbili za tamthilia zinazohusu matukio.",
      answer: text([
        "hadithi na mapigo",
        "utangulizi na hitimisho",
        "mahali na wakati",
      ]),
      finalAnswer: "Hadithi na mapigo.",
      steps: [["Hadithi ni matukio; mapigo ni matukio muhimu."]],
    }),
    bq({
      key: "kckis2-a-tamt-20",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'riwaya' na 'tamthilia'.",
      answer: text([
        "riwaya husomwa; tamthilia huchezwa — riwaya ndefu, tamthilia fupi",
        "riwaya ni hadithi; tamthilia ni uigizaji",
        "riwaya ni ya kike; tamthilia ni ya kiume",
      ]),
      finalAnswer:
        "Riwaya husomwa (hadithi ndefu); tamthilia huchezwa (uigizaji).",
      steps: [["Riwaya = kusoma."], ["Tamthilia = kuigiza."]],
    }),
    bq({
      key: "kckis2-a-tamt-21",
      difficulty: "advanced",
      prompt:
        "Changanua tamthilia: 'Wanafunzi walifanya tamthilia ya uhuru' — ni mbinu gani?",
      answer: text(["uigizaji", "kusoma", "kuandika", "kuimba"]),
      finalAnswer: "Uigizaji (tamthilia).",
      steps: [["Tamthilia = uigizaji."]],
    }),
    bq({
      key: "kckis2-a-tamt-22",
      difficulty: "advanced",
      prompt: "Taja mbinu ya 'ishara' na 'maelezo' katika tamthilia.",
      answer: text([
        "ishara ni mwili; maelezo ni ya mwandishi",
        "ishara ni nje; maelezo ni ndani",
        "ishara ni matukio; maelezo ni wahusika",
      ]),
      finalAnswer: "Ishara ni ishara za mwili; maelezo ni ya mwandishi.",
      steps: [["Ishara = mwili."], ["Maelezo = mwandishi."]],
    }),
  ],
});

const ushairi = makeConcept({
  slug: "ushairi-wa-kisasa",
  title: "Ushairi: vina, mizani, misamiati na mapigo",
  summary:
    "Changanua ushairi wa Kiswahili: vina, mizani, misamiati, mapigo na aina za ushairi.",
  lesson: {
    objectives: [
      "Kuptambua vina, mizani na misamiati",
      "Kujua mapigo ya ushairi: kofia, vivumo",
      "Kuelewa aina za ushairi: wa kufuatana vina na huru",
    ],
    explanation: [
      "Ushairi wa Kiswahili una sifa maalum: vina (mizani zinazolingana mwishoni mwa mistari), mizani (mpangilio wa silabi), misamiati (vifaa vya sauti kama kofia, vivumo, mbinu za kurudia) na maana. Ushairi unaweza kuwa wa kufuatana vina (vina lazima viingiliane) au huru (hakuna ufuatiliaji mkali wa vina).",
      "Vina ni silabi zinazolingana mwishoni mwa mistari — 'kofia' ni vina vinavyofanana moja kwa moja, 'vivumo' ni vina vinavyofanana kwa silabi. Mizani ni mpangilio wa silabi katika mstari — 'MU-TA-TO' (silabi tatu) au 'KE-KE' (silabi mbili).",
      "Misamiati ni vifaa vya sauti vinavyotumiwa katika ushairi: kofia (vina vinavyofanana), vivumo (vina vinavyofanana kwa silabi), mbinu za kurudia (kurudia maneno au silabi), na mbinu za kulinganisha. Ushairi wa jadi ni wa kufuatana vina na misamiati; ushairi wa kisasa unaweza kuwa huru.",
    ],
    keyFacts: [
      {
        title: "Vina",
        statement: "Silabi zinazolingana mwishoni mwa mistari.",
      },
      {
        title: "Mizani",
        statement: "Mpangilio wa silabi katika mstari.",
      },
      {
        title: "Misamiati",
        statement: "Vifaa vya sauti: kofia, vivumo, kurudia, kulinganisha.",
      },
      {
        title: "Aina",
        statement: "Ushairi wa kufuatana vina na ushairi huru.",
      },
    ],
    workedExample: {
      problem: "Taja sifa mbili za ushairi wa Kiswahili.",
      steps: [
        "Ushairi una vina (mizani zinazolingana).",
        "Ushairi una misamiati (vifaa vya sauti).",
      ],
      answer: "Vina na misamiati.",
    },
    commonMistakes: [
      "Kuchanganya vina na mizani",
      "Kusahau kuwa ushairi wa jadi ni wa kufuatana vina",
      "Kutotambua misamiati",
    ],
    realLifeLink:
      "Ushairi hutumiwa katika nyimbo, sherehe na maandiko — unajifunza kuhusu utamaduni na hisia za watu.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ushairi",
      statement: "Sanaa ya lugha inayotumia vina, mizani, misamiati na maana.",
    },
    {
      kind: "convention",
      title: "Vina na mizani",
      statement:
        "Vina = silabi zinazolingana mwishoni; mizani = mpangilio wa silabi.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-ushi-01",
      difficulty: "foundation",
      prompt: "Vina ni nini katika ushairi?",
      answer: mcq(
        [
          "silabi zinazolingana mwishoni mwa mistari",
          "mpangilio wa silabi",
          "vifaa vya sauti",
          "maana ya ushairi",
        ],
        0,
      ),
      finalAnswer: "silabi zinazolingana mwishoni mwa mistari",
      steps: [["Vina = silabi zinazolingana mwishoni."]],
    }),
    bq({
      key: "kckis2-a-ushi-02",
      difficulty: "foundation",
      prompt: "Mizani ni nini katika ushairi?",
      answer: mcq(
        [
          "silabi zinazolingana",
          "mpangilio wa silabi",
          "vifaa vya sauti",
          "maana ya ushairi",
        ],
        1,
      ),
      finalAnswer: "mpangilio wa silabi",
      steps: [["Mizani = mpangilio wa silabi."]],
    }),
    bq({
      key: "kckis2-a-ushi-03",
      difficulty: "foundation",
      prompt: "Misamiati ni nini katika ushairi?",
      answer: mcq(["silabi", "mpangilio", "vifaa vya sauti", "maana"], 2),
      finalAnswer: "vifaa vya sauti",
      steps: [["Misamiati = vifaa vya sauti (kofia, vivumo)."]],
    }),
    bq({
      key: "kckis2-a-ushi-04",
      difficulty: "foundation",
      prompt: "Kofia ni aina gani ya vina?",
      answer: mcq(
        [
          "vina vinavyofanana moja kwa moja",
          "vina vinavyofanana kwa silabi",
          "vina huru",
          "vina ya kimapokeo",
        ],
        0,
      ),
      finalAnswer: "vina vinavyofanana moja kwa moja",
      steps: [["Kofia = vina vinavyofanana moja kwa moja."]],
    }),
    bq({
      key: "kckis2-a-ushi-05",
      difficulty: "foundation",
      prompt: "Vivumo ni aina gani ya vina?",
      answer: mcq(
        [
          "vina vinavyofanana moja kwa moja",
          "vina vinavyofanana kwa silabi",
          "vina huru",
          "vina ya kimapokeo",
        ],
        1,
      ),
      finalAnswer: "vina vinavyofanana kwa silabi",
      steps: [["Vivumo = vina vinavyofanana kwa silabi."]],
    }),
    bq({
      key: "kckis2-a-ushi-06",
      difficulty: "foundation",
      prompt: "Ushairi wa kufuatana vina ni nini?",
      answer: mcq(
        [
          "ushairi usio na vina",
          "ushairi ambao vina lazima viingiliane",
          "ushairi wa jadi",
          "ushairi wa kisasa",
        ],
        1,
      ),
      finalAnswer: "ushairi ambao vina lazima viingiliane",
      steps: [["Ushairi wa kufuatana vina = vina lazima viingiliane."]],
    }),
    bq({
      key: "kckis2-a-ushi-07",
      difficulty: "foundation",
      prompt: "Ushairi huru ni nini?",
      answer: mcq(
        [
          "ushairi wa kufuatana vina",
          "ushairi usio na ufuatiliaji mkali wa vina",
          "ushairi wa jadi",
          "ushairi wa kisasa",
        ],
        1,
      ),
      finalAnswer: "ushairi usio na ufuatiliaji mkali wa vina",
      steps: [["Ushairi huru = hakuna ufuatiliaji mkali wa vina."]],
    }),
    bq({
      key: "kckis2-a-ushi-08",
      difficulty: "foundation",
      prompt: "Ni sifa gani ya ushairi: 'kofia'?",
      answer: mcq(
        [
          "mpangilio wa silabi",
          "vina vinavyofanana moja kwa moja",
          "vifaa vya sauti",
          "maana",
        ],
        1,
      ),
      finalAnswer: "vina vinavyofanana moja kwa moja",
      steps: [["Kofia ni vina vinavyofanana moja kwa moja."]],
    }),
    bq({
      key: "kckis2-a-ushi-09",
      difficulty: "foundation",
      prompt: "Ni sifa gani ya ushairi: 'vivumo'?",
      answer: mcq(
        [
          "mpangilio wa silabi",
          "vina vinavyofanana kwa silabi",
          "vifaa vya sauti",
          "maana",
        ],
        1,
      ),
      finalAnswer: "vina vinavyofanana kwa silabi",
      steps: [["Vivumo ni vina vinavyofanana kwa silabi."]],
    }),
    bq({
      key: "kckis2-a-ushi-10",
      difficulty: "foundation",
      prompt: "Ushairi wa jadi kwa kawaida ni wa aina gani?",
      answer: mcq(["huru", "wa kufuatana vina", "wa kisasa", "wa kike"], 1),
      finalAnswer: "wa kufuatana vina",
      steps: [["Ushairi wa jadi ni wa kufuatana vina."]],
    }),
    bq({
      key: "kckis2-a-ushi-11",
      difficulty: "standard",
      prompt: "Taja misamiati mitatu ya ushairi.",
      answer: text([
        "kofia, vivumo, kurudia",
        "kofia, vivumo, tashbihi",
        "mizani, vina, kofia",
      ]),
      finalAnswer: "Kofia, vivumo, kurudia.",
      steps: [["Misamiati ni vifaa vya sauti."]],
    }),
    bq({
      key: "kckis2-a-ushi-12",
      difficulty: "standard",
      prompt: "Chagua msamiati sahihi: 'kurudia maneno au silabi'.",
      answer: mcq(["kofia", "vivumo", "kurudia", "tashbihi"], 2),
      finalAnswer: "kurudia",
      steps: [["Kurudia = kurudia maneno au silabi."]],
    }),
    bq({
      key: "kckis2-a-ushi-13",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'kofia' na 'vivumo'.",
      answer: text([
        "kofia ni vina vinavyofanana moja kwa moja; vivumo ni kwa silabi",
        "kofia ni silabi; vivumo ni sauti",
        "kofia ni huru; vivumo ni vina",
      ]),
      finalAnswer:
        "Kofia ni vina vinavyofanana moja kwa moja; vivumo ni vinavyofanana kwa silabi.",
      steps: [["Kofia = moja kwa moja."], ["Vivumo = kwa silabi."]],
    }),
    bq({
      key: "kckis2-a-ushi-14",
      difficulty: "standard",
      prompt: "Ni aina gani ya ushairi unaofuata vina kwa ukali?",
      answer: mcq(
        [
          "ushairi huru",
          "ushairi wa kufuatana vina",
          "ushairi wa kisasa",
          "ushairi wa jadi",
        ],
        1,
      ),
      finalAnswer: "ushairi wa kufuatana vina",
      steps: [["Ushairi wa kufuatana vina = vina lazima viingiliane."]],
    }),
    bq({
      key: "kckis2-a-ushi-15",
      difficulty: "standard",
      prompt: "Chagua mizani sahihi: 'MU-TA-TO'.",
      answer: mcq(
        ["silabi mbili", "silabi tatu", "silabi nne", "silabi tano"],
        1,
      ),
      finalAnswer: "silabi tatu",
      steps: [["MU-TA-TO = silabi tatu."]],
    }),
    bq({
      key: "kckis2-a-ushi-16",
      difficulty: "standard",
      prompt: "Taja sifa nne za ushairi wa Kiswahili.",
      answer: text([
        "vina, mizani, misamiati, maana",
        "vina, mizani, kofia, vivumo",
        "mizani, misamiati, kofia, vivumo",
      ]),
      finalAnswer: "Vina, mizani, misamiati, maana.",
      steps: [["Ushairi una sifa hizi nne."]],
    }),
    bq({
      key: "kckis2-a-ushi-17",
      difficulty: "standard",
      prompt: "'Ushairi una silabi zinazolingana mwishoni' — ni sifa gani?",
      answer: mcq(["mizani", "vina", "misamiati", "maana"], 1),
      finalAnswer: "vina",
      steps: [["Vina = silabi zinazolingana mwishoni."]],
    }),
    bq({
      key: "kckis2-a-ushi-18",
      difficulty: "standard",
      prompt: "Ni mbinu gani ya ushairi inayolinganisha vitu?",
      answer: mcq(["kurudia", "tashbihi", "kofia", "vivumo"], 1),
      finalAnswer: "tashbihi",
      steps: [["Tashbihi hu linganisha vitu."]],
    }),
    bq({
      key: "kckis2-a-ushi-19",
      difficulty: "standard",
      prompt: "Chagua msamiati sahihi: 'vina vinavyofanana moja kwa moja'.",
      answer: mcq(["kofia", "vivumo", "kurudia", "tashbihi"], 0),
      finalAnswer: "kofia",
      steps: [["Kofia = vina vinavyofanana moja kwa moja."]],
    }),
    bq({
      key: "kckis2-a-ushi-20",
      difficulty: "advanced",
      prompt:
        "Eleza tofauti kati ya 'ushairi wa kufuatana vina' na 'ushairi huru'.",
      answer: text([
        "ushairi wa kufuatana vina = vina lazima viingiliane; huru = hakuna ufuatiliaji",
        "ushairi wa kufuatana vina ni wa jadi; huru ni wa kisasa",
        "ushairi wa kufuatana vina ni fupi; huru ni ndefu",
      ]),
      finalAnswer:
        "Ushairi wa kufuatana vina = vina lazima viingiliane; ushairi huru = hakuna ufuatiliaji mkali wa vina.",
      steps: [
        ["Kufuatana vina = vina lazima viingiliane."],
        ["Huru = hakuna ufuatiliaji mkali."],
      ],
    }),
    bq({
      key: "kckis2-a-ushi-21",
      difficulty: "advanced",
      prompt: "Taja mbinu ya 'kurudia' na 'tashbihi' katika ushairi.",
      answer: text([
        "kurudia = kurudia maneno/silabi; tashbihi = kulinganisha",
        "kurudia = sauti; tashbihi = vina",
        "kurudia = mizani; tashbihi = misamiati",
      ]),
      finalAnswer:
        "Kurudia = kurudia maneno/silabi; tashbihi = kulinganisha vitu.",
      steps: [["Kurudia = kurudia."], ["Tashbihi = kulinganisha."]],
    }),
    bq({
      key: "kckis2-a-ushi-22",
      difficulty: "advanced",
      prompt:
        "Badilisha 'ushairi wa kufuatana vina' kuwa 'ushairi huru' kwa ufupi.",
      answer: text(["ushairi huru", "ushairi usio na vina", "ushairi wa jadi"]),
      finalAnswer: "Ushairi huru (hakuna ufuatiliaji mkali wa vina).",
      steps: [["Ushairi huru = hakuna ufuatiliaji mkali."]],
    }),
    bq({
      key: "kckis2-a-ushi-23",
      difficulty: "advanced",
      prompt: "Eleza kwa nini 'kofia' na 'vivumo' ni tofauti.",
      answer: text([
        "kofia ni vina vinavyofanana moja kwa moja; vivumo ni kwa silabi",
        "kofia ni silabi; vivumo ni sauti",
        "kofia ni huru; vivumo ni vina",
      ]),
      finalAnswer:
        "Kofia ni vina vinavyofanana moja kwa moja; vivumo ni vinavyofanana kwa silabi.",
      steps: [["Kofia = moja kwa moja."], ["Vivumo = kwa silabi."]],
    }),
    bq({
      key: "kckis2-a-ushi-24",
      difficulty: "advanced",
      prompt: "Changanua ushairi: 'Mizani ni MU-TA-TO' — ni sifa gani?",
      answer: text(["mizani", "vina", "misamiati", "maana"]),
      finalAnswer: "Mizani (mpangilio wa silabi).",
      steps: [["MU-TA-TO = mizani (silabi tatu)."]],
    }),
  ],
});

const usemiNaHadithi = makeConcept({
  slug: "usemi-na-hadithi",
  title: "Usemi: methali, vitendawili, misemo na hadithi",
  summary:
    "Tambua methali, vitendawili, misemo na hadithi — sifa na mifano yao.",
  lesson: {
    objectives: [
      "Kuptambua methali na maana zake",
      "Kujua sifa za vitendawili na misemo",
      "Kuelewa hadithi na miundo yake",
    ],
    explanation: [
      "Usemi ni lugha ya mafumbo na mafundisho — methali, vitendawili, misemo na hadithi. Methali ni semi fupi zinazobeba fundisho — 'Haraka haraka haina baraka' (haraka si mbaya), 'Pole pole ndiyo mwendo' (uvumilivu unafanya kazi), 'Mchagua jembe si jembe' (mwenye kuchagua anajua vizuri).",
      "Vitendawili ni fumbo zima linalohitaji jibu — 'Ninapiga domo, siwezi kulia; ninapofungua domo, huona macho' (jibu: mlango). Misemo ni maneno yanayofanana lakini hayana maana ya moja kwa moja — 'kunywa mate' (kutamani), 'kupiga domo' (kulia).",
      "Hadithi ni simulizi za matukio — zina mwanzoni, katikati na mwisho. Hadithi za jadi ni za zamani na zinabeba maadili; hadithi za kisasa ni za sasa. Hadithi hutumia wahusika, matukio na mandhari kama riwaya lakini kwa ufupi.",
    ],
    keyFacts: [
      {
        title: "Methali",
        statement:
          "Semi fupi zenye fundisho: 'Haraka haraka haina baraka', 'Pole pole ndiyo mwendo'.",
      },
      {
        title: "Vitendawili",
        statement:
          "Fumbo zima linalohitaji jibu: 'Ninapiga domo siwezi kulia' (mlango).",
      },
      {
        title: "Misemo",
        statement:
          "Maneno yenye maana isiyo ya moja kwa moja: 'kunywa mate', 'kupiga domo'.",
      },
      {
        title: "Hadithi",
        statement: "Simulizi za matukio — mwanzo, katikati, mwisho.",
      },
    ],
    workedExample: {
      problem: "Taja methali moja na maana yake.",
      steps: [
        "'Haraka haraka haina baraka' ni methali.",
        "Maana: haraka si mbaya, uvumilivu ni muhimu.",
      ],
      answer: "'Haraka haraka haina baraka' = uvumilivu ni muhimu.",
    },
    commonMistakes: [
      "Kuchanganya methali na vitendawili",
      "Kusahau kuwa methali hubeba fundisho",
      "Kujibu vitendawili bila kufikiria",
    ],
    realLifeLink:
      "Methali na vitendawili hutumiwa katika hotuba, hadithi na mazungumzo — unajifunza maadili ya jamii.",
  },
  principles: [
    {
      kind: "definition",
      title: "Usemi",
      statement:
        "Lugha ya mafumbo na mafundisho: methali, vitendawili, misemo, hadithi.",
    },
    {
      kind: "definition",
      title: "Methali",
      statement: "Semi fupi zenye fundisho au hekima.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-a-usem-01",
      difficulty: "foundation",
      prompt: "Methali ni nini?",
      answer: mcq(
        [
          "semi fupi zenye fundisho",
          "fumbo zima",
          "maneno ya kawaida",
          "hadithi ndefu",
        ],
        0,
      ),
      finalAnswer: "semi fupi zenye fundisho",
      steps: [["Methali = semi fupi zenye fundisho."]],
    }),
    bq({
      key: "kckis2-a-usem-02",
      difficulty: "foundation",
      prompt: "Vitendawili ni nini?",
      answer: mcq(
        [
          "semi fupi",
          "fumbo zima linalohitaji jibu",
          "maneno ya kawaida",
          "hadithi ndefu",
        ],
        1,
      ),
      finalAnswer: "fumbo zima linalohitaji jibu",
      steps: [["Vitendawili = fumbo linalohitaji jibu."]],
    }),
    bq({
      key: "kckis2-a-usem-03",
      difficulty: "foundation",
      prompt: "Misemo ni nini?",
      answer: mcq(
        [
          "semi fupi",
          "maneno yenye maana isiyo ya moja kwa moja",
          "hadithi",
          "fumbo",
        ],
        1,
      ),
      finalAnswer: "maneno yenye maana isiyo ya moja kwa moja",
      steps: [["Misemo = maneno yenye maana isiyo ya moja kwa moja."]],
    }),
    bq({
      key: "kckis2-a-usem-04",
      difficulty: "foundation",
      prompt: "'Haraka haraka haina baraka' ni nini?",
      answer: mcq(["vitendawili", "methali", "msemo", "hadithi"], 1),
      finalAnswer: "methali",
      steps: [["Hii ni methali — ina fundisho."]],
    }),
    bq({
      key: "kckis2-a-usem-05",
      difficulty: "foundation",
      prompt: "'Pole pole ndiyo mwendo' ni nini?",
      answer: mcq(["vitendawili", "methali", "msemo", "hadithi"], 1),
      finalAnswer: "methali",
      steps: [["Hii ni methali — fundisho la uvumilivu."]],
    }),
    bq({
      key: "kckis2-a-usem-06",
      difficulty: "foundation",
      prompt: "'Ninapiga domo siwezi kulia' ni nini?",
      answer: mcq(["methali", "vitendawili", "msemo", "hadithi"], 1),
      finalAnswer: "vitendawili",
      steps: [["Hii ni vitendawili — fumbo linalohitaji jibu."]],
    }),
    bq({
      key: "kckis2-a-usem-07",
      difficulty: "foundation",
      prompt: "'Kunywa mate' ni nini?",
      answer: mcq(["methali", "vitendawili", "msemo", "hadithi"], 2),
      finalAnswer: "msemo",
      steps: [["'Kunywa mate' ni msemo — maana yake kutamani."]],
    }),
    bq({
      key: "kckis2-a-usem-08",
      difficulty: "foundation",
      prompt: "Hadithi ni nini?",
      answer: mcq(
        ["semi fupi", "simulizi za matukio", "fumbo", "maneno ya kawaida"],
        1,
      ),
      finalAnswer: "simulizi za matukio",
      steps: [["Hadithi = simulizi za matukio."]],
    }),
    bq({
      key: "kckis2-a-usem-09",
      difficulty: "foundation",
      prompt: "Mtiririko wa hadithi ni upi?",
      answer: mcq(
        [
          "mwanzo, katikati, mwisho",
          "utangulizi, hadithi, hitimisho",
          "mahali, wakati, wahusika",
          "matukio, mihusiano, maudhui",
        ],
        0,
      ),
      finalAnswer: "mwanzo, katikati, mwisho",
      steps: [["Hadithi = mwanzo, katikati, mwisho."]],
    }),
    bq({
      key: "kckis2-a-usem-10",
      difficulty: "foundation",
      prompt: "Maana ya 'Haraka haraka haina baraka' ni nini?",
      answer: mcq(
        [
          "haraka ni mbaya",
          "uvumilivu ni muhimu",
          "baraka ni muhimu",
          "haraka ni nzuri",
        ],
        1,
      ),
      finalAnswer: "uvumilivu ni muhimu",
      steps: [["Methali hii inasema uvumilivu ni muhimu."]],
    }),
    bq({
      key: "kckis2-a-usem-11",
      difficulty: "standard",
      prompt: "Taja methali mbili na maana zake.",
      answer: text([
        "'Haraka haraka haina baraka' = uvumilivu; 'Pole pole ndiyo mwendo' = uvumilivu",
        "'Mchagua jembe si jembe' = kuchagua; 'Haraka haraka' = uvumilivu",
        "'Pole pole' = uvumilivu; 'Mchagua jembe' = kuchagua",
      ]),
      finalAnswer:
        "'Haraka haraka haina baraka' = uvumilivu; 'Pole pole ndiyo mwendo' = uvumilivu.",
      steps: [["Methali hubeba fundisho."], ["Maana inategemea methali."]],
    }),
    bq({
      key: "kckis2-a-usem-12",
      difficulty: "standard",
      prompt: "Chagua vitendawili sahihi: 'Ninapiga domo...'",
      answer: mcq(
        ["jibu: mlango", "jibu: dirisha", "jibu: ukuta", "jibu: sakafu"],
        0,
      ),
      finalAnswer: "jibu: mlango",
      steps: [["'Ninapiga domo siwezi kulia' = mlango."]],
    }),
    bq({
      key: "kckis2-a-usem-13",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'methali' na 'vitendawili'.",
      answer: text([
        "methali ni fundisho; vitendawili ni fumbo linalohitaji jibu",
        "methali ni fumbo; vitendawili ni fundisho",
        "methali ni hadithi; vitendawili ni maneno",
      ]),
      finalAnswer:
        "Methali ni fundisho; vitendawili ni fumbo linalohitaji jibu.",
      steps: [["Methali = fundisho."], ["Vitendawili = fumbo."]],
    }),
    bq({
      key: "kckis2-a-usem-14",
      difficulty: "standard",
      prompt: "Ni msemo gani: 'kunywa mate'?",
      answer: mcq(["kula", "kutamani", "kunywa", "kupiga domo"], 1),
      finalAnswer: "kutamani",
      steps: [["'Kunywa mate' = kutamani."]],
    }),
    bq({
      key: "kckis2-a-usem-15",
      difficulty: "standard",
      prompt: "Taja misemo miwili.",
      answer: text([
        "kunywa mate, kupiga domo",
        "kunywa mate, kula",
        "kupiga domo, kulia",
      ]),
      finalAnswer: "Kunywa mate, kupiga domo.",
      steps: [["Misemo ni maneno yenye maana isiyo ya moja kwa moja."]],
    }),
    bq({
      key: "kckis2-a-usem-16",
      difficulty: "standard",
      prompt: "Chagua methali sahihi: 'Mchagua jembe si jembe'.",
      answer: mcq(
        [
          "kuchagua ni muhimu",
          "jembe ni muhimu",
          "kuchagua si muhimu",
          "jembe si muhimu",
        ],
        0,
      ),
      finalAnswer: "kuchagua ni muhimu",
      steps: [["Methali hii inasema kuchagua ni muhimu."]],
    }),
    bq({
      key: "kckis2-a-usem-17",
      difficulty: "standard",
      prompt: "Ni sehemu gani ya hadithi yanayoweka mandhari?",
      answer: mcq(["mwanzo", "katikati", "mwisho", "matukio"], 0),
      finalAnswer: "mwanzo",
      steps: [["Mwanzo huweka mandhari."]],
    }),
    bq({
      key: "kckis2-a-usem-18",
      difficulty: "standard",
      prompt: "'Kupiga domo' ni msemo wa nini?",
      answer: mcq(["kula", "kulia", "kunywa", "kupiga"], 1),
      finalAnswer: "kulia",
      steps: [["'Kupiga domo' = kulia."]],
    }),
    bq({
      key: "kckis2-a-usem-19",
      difficulty: "standard",
      prompt: "Taja vitendawili viwili.",
      answer: text([
        "'Ninapiga domo siwezi kulia', 'Nina macho hayana kuona'",
        "'Haraka haraka', 'Pole pole'",
        "'Kunywa mate', 'Kupiga domo'",
      ]),
      finalAnswer: "'Ninapiga domo siwezi kulia', 'Nina macho hayana kuona'.",
      steps: [["Vitendawili ni mafumbo yanayohitaji majibu."]],
    }),
    bq({
      key: "kckis2-a-usem-20",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'usemi' na 'hadithi'.",
      answer: text([
        "usemi ni mafumbo/fundisho; hadithi ni simulizi za matukio",
        "usemi ni hadithi; hadithi ni fundisho",
        "usemi ni riwaya; hadithi ni ushairi",
      ]),
      finalAnswer:
        "Usemi ni mafumbo na mafundisho (methali, vitendawili); hadithi ni simulizi za matukio.",
      steps: [["Usemi = mafumbo."], ["Hadithi = matukio."]],
    }),
    bq({
      key: "kckis2-a-usem-21",
      difficulty: "advanced",
      prompt: "Changanua methali: 'Pole pole ndiyo mwendo' — ni fundisho gani?",
      answer: text([
        "uvumilivu ni muhimu",
        "haraka ni mbaya",
        "mwendo ni muhimu",
        "pole si muhimu",
      ]),
      finalAnswer: "Uvumilivu ni muhimu (pole pole ndiyo mwendo).",
      steps: [["Methali hii inasema uvumilivu ni muhimu."]],
    }),
    bq({
      key: "kckis2-a-usem-22",
      difficulty: "advanced",
      prompt: "Taja misemo mitatu.",
      answer: text([
        "kunywa mate, kupiga domo, kunyamaza",
        "kunywa mate, kula, kunywa",
        "kupiga domo, kulia, kunyamaza",
      ]),
      finalAnswer: "Kunywa mate, kupiga domo, kunyamaza.",
      steps: [["Misemo ni maneno yenye maana isiyo ya moja kwa moja."]],
    }),
    bq({
      key: "kckis2-a-usem-23",
      difficulty: "advanced",
      prompt: "Badilisha 'methali' kuwa 'vitendawili' kwa ufupi.",
      answer: text(["vitendawili", "fumbo", "semi fupi", "hadithi"]),
      finalAnswer: "Vitendawili (fumbo linalohitaji jibu).",
      steps: [["Vitendawili = fumbo linalohitaji jibu."]],
    }),
    bq({
      key: "kckis2-a-usem-24",
      difficulty: "advanced",
      prompt: "Eleza kwa nini hadithi na riwaya ni tofauti.",
      answer: text([
        "hadithi ni fupi; riwaya ni ndefu — hadithi ni simulizi, riwaya ni hadithi ndefu",
        "hadithi ni za jadi; riwaya ni za kisasa",
        "hadithi ni za kike; riwaya ni za kiume",
      ]),
      finalAnswer:
        "Hadithi ni fupi (simulizi); riwaya ni ndefu (hadithi ndefu yenye miundo).",
      steps: [["Hadithi = fupi."], ["Riwaya = ndefu."]],
    }),
  ],
});

export const kcseKisF2ExpandA: StrandSeed[] = [
  {
    slug: "sarufi-ya-kina",
    title: "Sarufi ya kina",
    subStrands: [
      {
        slug: "vivumishi",
        title: "Vivumishi",
        description: "Vivumishi, viashiria, viulizi na kivumishi cha umiliki.",
        concepts: [vivumishi],
      },
      {
        slug: "viunganishi-na-vihisishi",
        title: "Viunganishi na vihisishi",
        description: "Viunganishi, vihisishi na vielezi.",
        concepts: [viunganishiNaVihisishi],
      },
      {
        slug: "mihusiano-na-miundo",
        title: "Miundo na mihusiano",
        description:
          "Muundo wa sentensi, nendo, kishazi kitendo, viumbisho na nukta.",
        concepts: [mihusianoYaKisarufi],
      },
    ],
  },
  {
    slug: "fasihi-ya-kina",
    title: "Fasihi ya kina",
    subStrands: [
      {
        slug: "riwaya-na-tamthilia",
        title: "Riwaya na tamthilia",
        description: "Riwaya na tamthilia: miundo, wahusika, matukio.",
        concepts: [riwaya, tamthilia],
      },
      {
        slug: "ushairi-na-usemi",
        title: "Ushairi na usemi",
        description:
          "Ushairi (vina, mizani, misamiati) na usemi (methali, vitendawili, misemo).",
        concepts: [ushairi, usemiNaHadithi],
      },
    ],
  },
];
