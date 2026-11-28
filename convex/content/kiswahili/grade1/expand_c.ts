import {
  bq,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 1, kipengele: Ujifunzaji wa Ulimwengu.
 * Vipengele vidogo: nambari na kuhesabu; siku, miezi na maelekezo;
 * vyakula na vinywaji; wanyama wa nyumbani.
 * Question keys are prefixed "k1c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const nambariTable = table(
  ["Namba", "Jina", "Kama makumi"],
  [
    ["10", "kumi", "kumi"],
    ["20", "ishirini", "makumi mawili"],
    ["30", "thelathini", "makumi matatu"],
    ["40", "arobaini", "makumi manne"],
  ],
  "Nambari za makumi na majina yake",
);

const sikuTable = table(
  ["Mpangilio", "Siku"],
  [
    ["1", "Jumatatu"],
    ["2", "Jumanne"],
    ["3", "Jumatano"],
    ["4", "Alhamisi"],
    ["5", "Ijumaa"],
    ["6", "Jumamosi"],
    ["7", "Jumapili"],
  ],
  "Siku za wiki na mpangilio wake",
);

const mieziTable = table(
  ["Mpangilio", "Mwezi"],
  [
    ["1", "Januari"],
    ["2", "Februari"],
    ["3", "Machi"],
    ["4", "Aprili"],
    ["5", "Mei"],
  ],
  "Miezi ya kwanza ya mwaka",
);

const maelekezoTable = table(
  ["Neno", "Maana"],
  [
    ["Mbele", "Mbele ya kitu"],
    ["Nyuma", "Nyuma ya kitu"],
    ["Juu", "Juu ya kitu"],
    ["Chini", "Chini ya kitu"],
    ["Kushoto", "Upande wa kushoto"],
    ["Kulia", "Upande wa kulia"],
  ],
  "Maelekezo rahisi ya mahali",
);

const vyakulaTable = table(
  ["Aina", "Mifano"],
  [
    ["Vyakula vikuu", "Ugali, wali, chapati, mkate"],
    ["Vyakula vya Protini", "Nyama, samaki, mayai, maharagwe"],
    ["Mboga na Matunda", "Mboga za majani, ndizi, chungwa, embe"],
    ["Vinywaji", "Maziwa, maji, uji, chai"],
  ],
  "Aina za vyakula na vinywaji",
);

const wanyamaTable = table(
  ["Mnyama", "Aina"],
  [
    ["Mbwa", "Mnyama wa nyumbani"],
    ["Paka", "Mnyama wa nyumbani"],
    ["Ng'ombe", "Mnyama wa shambani"],
    ["Bata", "Mnyama wa nyumbani"],
  ],
  "Wanyama wa nyumbani na shambani",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Nambari na Nyakati                                  */
/* ------------------------------------------------------------------ */

/* --- Concept 1: Nambari 1-100 --- */

const nambari = makeConcept({
  slug: "nambari",
  title: "Nambari 1-100",
  summary:
    "Nambari ni maneno yanayotumika kuhesabu. Jifunze kuhesabu hadi mia moja na kutambua makumi kama kumi, ishirini na thalathini.",
  lesson: {
    objectives: [
      "Kuhesabu kuanzia 1 hadi 100",
      "Kujua majina ya makumi: kumi, ishirini, thalathini",
      "Kulinganisha na kuchagua namba kubwa au ndogo",
    ],
    explanation: [
      "Nambari ni maneno tunayotumia kuhesabu. Ni 1, 2, 3, 4 hadi 100. Tunatumia nambari kuhesabu vitu, watu na siku.",
      "Kumi ni 10. Baada ya kumi tunapata: ishirini ni 20, thalathini ni 30, arobaini ni 40, hamsini ni 50, sitini ni 60, sabini ni 70, themanini ni 80, tisini ni 90, na mia moja ni 100.",
      "Kila kumi ni jumla ya vitu kumi. Makumi ni makumi mawili (20), thalathini (30) na kadhalika. Nambari ya kati kama 25 ni ishirini na tano.",
      "Tunapolinganisha nambari, tunachagua kubwa zaidi au ndogo zaidi. Kumi na moja ni ndogo kuliko ishirini. Hamsini ni kubwa kuliko arobaini.",
    ],
    keyFacts: [
      { title: "Kumi", statement: "Kumi ni namba 10." },
      { title: "Ishirini", statement: "Ishirini ni namba 20." },
      { title: "Thalathini", statement: "Thalathini ni namba 30." },
      { title: "Mia moja", statement: "Mia moja ni namba 100." },
    ],
    workedExample: {
      problem: "Ni namba gani kubwa zaidi: ishirini au kumi na tano?",
      diagram: nambariTable,
      steps: [
        "Ishirini ni 20.",
        "Kumi na tano ni 15.",
        "20 ni kubwa zaidi ya 15.",
      ],
      answer: "Ishirini ni kubwa zaidi.",
    },
    commonMistakes: [
      "Kuchanganya ishirini (20) na thalathini (30)",
      "Kufikiri mia moja ni 10 badala ya 100",
      "Kuhesabu vibaya kati ya kumi na ishirini",
    ],
    realLifeLink:
      "Unapotaka kupima umri, kuhesabu pesa au kuhesabu, unatumia nambari.",
    diagrams: [nambariTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Nambari",
      statement: "Nambari ni maneno yanayotumika kuhesabu na kuonyesha idadi.",
    },
    {
      kind: "convention",
      title: "Makumi",
      statement: "Kumi ni 10, ishirini 20, thalathini 30, arobaini 40, hamsini 50, sitini 60, sabini 70, themanini 80, tisini 90, mia moja 100.",
    },
    {
      kind: "convention",
      title: "Ulinganishaji",
      statement: "Tunalinganisha namba kwa kuchagua kubwa zaidi au ndogo zaidi.",
    },
  ],
  questions: [
    q1(
      "k1c-nambari-01",
      "foundation",
      "Ni namba gani inayofuata baada ya 9?",
      mcq(["11", "10", "19", "20"], 1),
      "10",
      ["Baada ya 9 tunapata kumi (10).", "Kumi ni namba inayofuata 9."],
    ),
    q1(
      "k1c-nambari-02",
      "foundation",
      "'Kumi' ni namba gani?",
      mcq(["9", "10", "11", "100"], 1),
      "10",
      ["Kumi ni namba 10.", "Kumi ni jumla ya vitu 10."],
    ),
    q1(
      "k1c-nambari-03",
      "foundation",
      "'Ishirini' ni namba gani?",
      mcq(["10", "12", "20", "30"], 2),
      "20",
      ["Ishirini ni namba 20.", "Ni makumi mawili."],
    ),
    q1(
      "k1c-nambari-04",
      "foundation",
      "'Thalathini' ni namba gani?",
      mcq(["20", "30", "40", "13"], 1),
      "30",
      ["Thalathini ni namba 30.", "Ni makumi matatu."],
    ),
    q1(
      "k1c-nambari-05",
      "foundation",
      "Ni namba gani inayofuata baada ya 19?",
      mcq(["18", "20", "21", "10"], 1),
      "20",
      ["Baada ya 19 tunapata ishirini (20).", "Ishirini ni 20."],
    ),
    q1(
      "k1c-nambari-06",
      "foundation",
      "Andika namba 'ishirini' kwa tarakimu.",
      text(["20"]),
      "20",
      ["Ishirini ni 20.", "Inaandikwa kwa tarakimu 20."],
    ),
    q1(
      "k1c-nambari-07",
      "foundation",
      "Ni namba gani ndogo zaidi: 10 au 12?",
      mcq(["12", "10", "Zote ni sawa", "Haitajulikani"], 1),
      "10",
      ["10 ni ndogo kuliko 12.", "Chagua namba ndogo zaidi."],
    ),
    q1(
      "k1c-nambari-11",
      "standard",
      "Tazama jedwali. Jina la namba 30 ni?",
      mcq(["ishirini", "thelathini", "arobaini", "hamsini"], 1),
      "thelathini",
      ["30 ni thalathini.", "Thalathini ni makumi matatu."],
      nambariTable,
    ),
    q1(
      "k1c-nambari-12",
      "standard",
      "Ni namba gani inatokana na makumi manne?",
      mcq(["14", "40", "4", "50"], 1),
      "40",
      ["Makumi manne ni arobaini (40).", "Arobaini ni namba 40."],
    ),
    q1(
      "k1c-nambari-13",
      "standard",
      "Ni namba gani kubwa zaidi: thalathini au arobaini?",
      mcq(["thalathini", "arobaini", "Zote ni sawa", "Haitajulikani"], 1),
      "arobaini",
      ["Arobaini (40) ni kubwa kuliko thalathini (30).", "Chagua namba kubwa zaidi."],
    ),
    q1(
      "k1c-nambari-14",
      "standard",
      "Ni namba gani ndogo zaidi: hamsini au sitini?",
      mcq(["sitini", "hamsini", "Zote ni sawa", "Haitajulikani"], 1),
      "hamsini",
      ["Hamsini (50) ni ndogo kuliko sitini (60).", "Chagua namba ndogo zaidi."],
    ),
    q1(
      "k1c-nambari-15",
      "standard",
      "Kamau ana penseli ishirini. Mama yake humpa kumi zaidi. Ana penseli ngapi sasa?",
      mcq(["20", "25", "30", "15"], 2),
      "30",
      ["Ishirini (20) + kumi (10) = 30.", "Ongeza kumi zaidi."],
    ),
    q1(
      "k1c-nambari-16",
      "standard",
      "Ni namba gani inayofuata baada ya 29?",
      mcq(["28", "30", "31", "20"], 1),
      "30",
      ["Baada ya 29 tunapata thalathini (30).", "Thalathini ni 30."],
    ),
    q1(
      "k1c-nambari-17",
      "standard",
      "Ni namba gani inayokuja kabla ya 50?",
      mcq(["49", "51", "40", "60"], 0),
      "49",
      ["Namba inayokuja kabla ya 50 ni 49.", "Hesabu nyuma kutoka 50."],
    ),
    bq({
      key: "k1c-nambari-21",
      difficulty: "advanced",
      prompt: "Andika namba 'thelathini na tano' kwa tarakimu.",
      answer: text(["35"]),
      finalAnswer: "35",
      steps: [
        ["Thalathini ni 30.", "Makumi ni thalathini.", "B1"],
        ["Na tano ni 5, kwa hiyo ni 30 + 5 = 35.", "Ongeza namba ndogo.", "A1"],
      ],
      notes: ["35", "Inakubaliwa 35 tu."],
    }),
    q1(
      "k1c-nambari-22",
      "advanced",
      "Ni namba gani kubwa zaidi: themanini au tisini?",
      mcq(["themanini", "tisini", "Zote ni sawa", "Haitajulikani"], 1),
      "tisini",
      ["Tisini (90) ni kubwa kuliko themanini (80).", "Chagua namba kubwa zaidi."],
    ),
    q1(
      "k1c-nambari-23",
      "advanced",
      "Mwanafunzi ana vitabu vitano na kalamu nne. Ni vitabu na kalamu ngapi pamoja?",
      mcq(["8", "9", "10", "11"], 1),
      "9",
      ["Vitabu 5 + kalamu 4 = 9.", "Ongeza vitu vyote."],
    ),
    q1(
      "k1c-nambari-24",
      "advanced",
      "Ni sentensi sahihi kuhusu 'arobaini' na 'hamsini'?",
      mcq(
        [
          "Arobaini ni kubwa kuliko hamsini.",
          "Hamsini ni kubwa kuliko arobaini.",
          "Zote ni sawa.",
          "Arobaini ni 15 na hamsini ni 5.",
        ],
        1,
      ),
      "Hamsini ni kubwa kuliko arobaini.",
      ["Hamsini (50) ni kubwa kuliko arobaini (40).", "Hiyo ndiyo sentensi sahihi."],
    ),
  ],
});

/* --- Concept 2: Siku, Miezi na Maelekezo --- */

const sikuMiezi = makeConcept({
  slug: "siku-miezi",
  title: "Siku, Miezi na Maelekezo",
  summary:
    "Jifunze siku za wiki, miezi ya mwaka na maelekezo rahisi kama mbele, nyuma, juu na chini.",
  lesson: {
    objectives: [
      "Kutanguliza siku za wiki na mpangilio wake",
      "Kutaja miezi ya mwaka",
      "Kutumia maelekezo rahisi ya mahali",
    ],
    explanation: [
      "Wiki ina siku saba. Zinapangwa kutoka Jumatatu hadi Jumapili. Jumatatu ni siku ya kwanza ya wiki na Jumapili ni ya mwisho. Ijumaa ni siku ya mapumziko ya.",
      "Mwaka una miezi kumi na mbili. Ni Januari, Februari, Machi, Aprili, Mei, Juni, Julai, Agosti, Septemba, Oktoba, Novemba na Desemba. Baadhi ya miezi ina siku 30 na nyingine 31.",
      "Maelekezo husaidia kujua mahali. Mbele ni mbele ya kitu, nyuma ni nyuma yake, juu ni juu na chini ni chini. Kushoto ni upande wa kushoto na kulia ni upande wa kulia.",
      "Tunatumia maelekezo kuelezea mahali. Paka iko juu ya meza, kibuyu kiko chini ya mti, na mlango uko mbele ya nyumba.",
    ],
    keyFacts: [
      { title: "Wiki", statement: "Wiki ina siku saba kuanzia Jumatatu hadi Jumapili." },
      { title: "Mwaka", statement: "Mwaka una miezi kumi na mbili." },
      { title: "Mbele", statement: "Mbele ni mbele ya kitu." },
      { title: "Juu", statement: "Juu ni juu ya kitu." },
    ],
    workedExample: {
      problem: "Paka ako juu ya meza. Onyesha wapi paka iko kwa kutumia maelekezo.",
      diagram: maelekezoTable,
      steps: [
        "Angalia mahali paka iko: juu ya meza.",
        "Tumia neno 'juu' kueleza mahali.",
        "Jibu ni: Paka iko juu ya meza.",
      ],
      answer: "Paka iko juu ya meza.",
    },
    commonMistakes: [
      "Kuchanganya Jumatatu na Jumapili kama siku ya kwanza",
      "Kukosa miezi kama Agosti na Septemba",
      "Kuchanganya 'juu' na 'mbeli'",
    ],
    realLifeLink:
      "Unapotaka kujua leo ni siku gani au mwezi gani, unatumia siku na miezi.",
    diagrams: [sikuTable, mieziTable, maelekezoTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Siku za wiki",
      statement: "Siku za wiki ni saba: Jumatatu, Jumanne, Jumatano, Alhamisi, Ijumaa, Jumamosi na Jumapili.",
    },
    {
      kind: "definition",
      title: "Miezi",
      statement: "Miezi ni kumi na mbili yanayopanga mwaka.",
    },
    {
      kind: "convention",
      title: "Maelekezo",
      statement: "Mbele, nyuma, juu, chini, kushoto na kulia ni maelekezo ya mahali.",
    },
  ],
  questions: [
    q1(
      "k1c-siku-01",
      "foundation",
      "Ni siku gani ya kwanza ya wiki?",
      mcq(["Jumapili", "Jumatatu", "Jumanne", "Ijumaa"], 1),
      "Jumatatu",
      ["Jumatatu ni siku ya kwanza ya wiki.", "Jumapili ni ya mwisho."],
      sikuTable,
    ),
    q1(
      "k1c-siku-02",
      "foundation",
      "Ni siku gani ya mwisho ya wiki?",
      mcq(["Jumatatu", "Jumamosi", "Jumapili", "Ijumaa"], 2),
      "Jumapili",
      ["Jumapili ni siku ya mwisho ya wiki.", "Jumamosi ni ya sita."],
    ),
    q1(
      "k1c-siku-03",
      "foundation",
      "Ni siku gani inayokuja baada ya Jumatatu?",
      mcq(["Jumapili", "Jumanne", "Jumatano", "Ijumaa"], 1),
      "Jumanne",
      ["Baada ya Jumatatu tunapata Jumanne.", "Mpangilio ni Jumatatu, Jumanne, Jumatano."],
    ),
    q1(
      "k1c-siku-04",
      "foundation",
      "Ni siku gani inayokuja kabla ya Jumapili?",
      mcq(["Jumamosi", "Ijumaa", "Jumatatu", "Jumanne"], 0),
      "Jumamosi",
      ["Jumamosi ni siku ya sita, kabla ya Jumapili.", "Jumapili ni ya saba."],
    ),
    q1(
      "k1c-siku-05",
      "foundation",
      "Wiki ina siku ngapi?",
      mcq(["misa", "nne", "saba", "kumi na mbili"], 2),
      "Saba",
      ["Wiki ina siku saba.", "Jumatatu hadi Jumapili ni saba."],
    ),
    q1(
      "k1c-siku-06",
      "foundation",
      "Mwaka una miezi ngapi?",
      mcq(["saba", "kumi", "kumi na mbili", "thelathini"], 2),
      "Kumi na mbili",
      ["Mwaka una miezi kumi na mbili.", "K.m. Januari hadi Desemba."],
    ),
    q1(
      "k1c-siku-07",
      "foundation",
      "Ni mwezi gani wa kwanza wa mwaka?",
      mcq(["Februari", "Machi", "Januari", "Desemba"], 2),
      "Januari",
      ["Januari ni mwezi wa kwanza.", "Desemba ni wa mwisho."],
      mieziTable,
    ),
    q1(
      "k1c-siku-11",
      "standard",
      "Tazama jedwali. Ni siku gani ya tano ya wiki?",
      mcq(["Jumamosi", "Ijumaa", "Jumatano", "Alhamisi"], 1),
      "Ijumaa",
      ["Ijumaa ni siku ya tano.", "Mpangilio: Jumatatu, Jumanne, Jumatano, Alhamisi, Ijumaa."],
      sikuTable,
    ),
    q1(
      "k1c-siku-12",
      "standard",
      "Ni mwezi gani unafuata baada ya Machi?",
      mcq(["Januari", "Aprili", "Mei", "Februari"], 1),
      "Aprili",
      ["Baada ya Machi tunapata Aprili.", "Mpangilio ni Machi, Aprili, Mei."],
      mieziTable,
    ),
    q1(
      "k1c-siku-13",
      "standard",
      "Kibuyu kiko chini ya mti. Kibuyu kiko wapi?",
      mcq(["Juu ya mti", "Mbele ya mti", "Chini ya mti", "Kulia ya mti"], 2),
      "Chini ya mti",
      ["Kibuyu kiko chini ya mti.", "Chini ni chini ya kitu."],
    ),
    q1(
      "k1c-siku-14",
      "standard",
      "Ni neno gani tunalotumia kusema kitu kiko nyuma ya kitu kingine?",
      mcq(["mbeli", "juu", "nyuma", "kushoto"], 2),
      "nyuma",
      ["Nyuma ni nyuma ya kitu.", "Mbele ni mbele, nyuma ni nyuma."],
    ),
    q1(
      "k1c-siku-15",
      "standard",
      "Chagua mpangilio sahihi wa siku za wiki.",
      mcq(
        [
          "Jumapili, Jumatatu, Jumanne",
          "Jumatatu, Jumanne, Jumatano",
          "Jumanne, Jumatatu, Jumatano",
          "Jumatano, Jumanne, Jumatatu",
        ],
        1,
      ),
      "Jumatatu, Jumanne, Jumatano",
      ["Mpangilio sahihi ni Jumatatu, Jumanne, Jumatano.", "Jumapili ni ya mwisho."],
    ),
    q1(
      "k1c-siku-16",
      "standard",
      "Ni mwezi gani unaMalizia mwaka?",
      mcq(["Januari", "Novemba", "Desemba", "Oktoba"], 2),
      "Desemba",
      ["Desemba ni mwezi wa mwisho wa mwaka.", "Januari ni wa kwanza."],
      passage(
        "prose",
        [
          "Mwaka una miezi kumi na mbili. Mwezi wa kwanza ni Januari na wa mwisho ni Desemba. Kati yake kuna Februari, Machi, Aprili, Mei, Juni, Julai, Agosti, Septemba, Oktoba na Novemba.",
        ],
        { title: "Miezi ya mwaka" },
      ),
    ),
    q1(
      "k1c-siku-17",
      "standard",
      "Ni neno gani tunalotumia kusema kitu kiko kushoto?",
      mcq(["kulia", "kushoto", "juu", "chini"], 1),
      "kushoto",
      ["Kushoto ni upande wa kushoto.", "Kulia ni upande wa kulia."],
    ),
    bq({
      key: "k1c-siku-21",
      difficulty: "advanced",
      prompt: "Taja siku mbili zinazokuja baada ya Alhamisi.",
      answer: text([
        "ijumai jumamosi",
        "ijumai na jumamosi",
        "ijumai jumapili",
      ]),
      finalAnswer: "Ijumaa na Jumamosi",
      steps: [
        ["Alhamisi ni siku ya nne.", "Mpangilio: Jumatatu, Jumanne, Jumatano, Alhamisi.", "B1"],
        ["Baada ya Alhamisi tunapata Ijumaa na Jumamosi.", "Siku mbili zinazofuata.", "A1"],
      ],
      notes: ["Ijumaa na Jumamosi", "Inakubaliwa Ijumaa na Jumamosi tu."],
    }),
    q1(
      "k1c-siku-22",
      "advanced",
      "Ni mwezi gani unafuata baada ya Novemba?",
      mcq(["Januari", "Desemba", "Oktoba", "Septemba"], 1),
      "Desemba",
      ["Baada ya Novemba tunapata Desemba.", "Desemba ni mwezi wa mwisho."],
    ),
    q1(
      "k1c-siku-23",
      "advanced",
      "Chagua sentensi sahihi kuhusu siku na miezi.",
      mcq(
        [
          "Wiki ina siku kumi na mbili.",
          "Mwaka una miezi saba.",
          "Jumapili ni siku ya kwanza ya wiki.",
          "Mwaka una miezi kumi na mbili.",
        ],
        3,
      ),
      "Mwaka una miezi kumi na mbili.",
      ["Mwaka una miezi kumi na mbili.", "Sentensi nyingine si sahihi."],
    ),
    q1(
      "k1c-siku-24",
      "advanced",
      "Kiti kiko kushoto ya meza. Kiti kiko wapi?",
      mcq(["Kulia ya meza", "Kushoto ya meza", "Juu ya meza", "Chini ya meza"], 1),
      "Kushoto ya meza",
      ["Kiti kiko kushoto ya meza.", "Kushoto ni upande wa kushoto."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Maisha ya Nyumbani                                   */
/* ------------------------------------------------------------------ */

/* --- Concept 3: Vyakula na Vinywaji --- */

const vyakula = makeConcept({
  slug: "vyakula",
  title: "Vyakula na Vinywaji",
  summary:
    "Vyakula ni vitu tunavyokula na vinywaji ni vitu tunavyokunywa. Jifunze aina za vyakula na vinywaji vya afya njema.",
  lesson: {
    objectives: [
      "Kutambua vyakula na vinywaji vya kawaida",
      "Kutofautisha vyakula vikuu, protini, mboga na matunda",
      "Kujua vyakula vya afya njema",
    ],
    explanation: [
      "Vyakula ni vitu tunavyokula. Vyakula vikuu ni ugali, wali, chapati na mkate. Vyakula vya protini ni nyama, samaki, mayai na maharagwe. Mboga na matunda ni mboga za majani, ndizi, chungwa na embe.",
      "Vinywaji ni vitu tunavyokunywa. Ni maji, maziwa, uji na chai. Maji ni muhimu kwa afya ya mwili.",
      "Tunapaswa kula vyakula mbalimbali ili kupata afya njema. Ugali pekee si vya kutosha; tunahitaji mboga, matunda, protini na vinywaji.",
      "Vyakula vya afya njema ni vile tunavyokula kila siku. Vyakula vya haraka kama chipsi na soda si vya afya njema kwa wanaotumia mara kwa mara.",
    ],
    keyFacts: [
      { title: "Vyakula", statement: "Vyakula ni vitu tunavyokula." },
      { title: "Vinywaji", statement: "Vinywaji ni vitu tunavyokunywa." },
      { title: "Vyakula vikuu", statement: "Vyakula vikuu ni ugali, wali, chapati na mkate." },
      { title: "Maji", statement: "Maji ni kinywaji muhimu kwa afya." },
    ],
    workedExample: {
      problem: "Mtu anakula ugali na mboga. Ni aina gani ya vyakula:nilivyokula?",
      diagram: vyakulaTable,
      steps: [
        "Ugali ni chakula kikuu.",
        "Mboga ni mboga au matunda.",
        "Vimeungana kuwa vyakula vikuu na mboga.",
      ],
      answer: "Ugali ni chakula kikuu na mboga ni mboga.",
    },
    commonMistakes: [
      "Kuchanganya vyakula na vinywaji",
      "Kufikiri soda ni kinywaji cha afya njema",
      "Kula vyakula vikuu pekee bila mboga na protini",
    ],
    realLifeLink:
      "Unapokula chakula bora, mwili wako unakuwa na nguvu na afya njema.",
    diagrams: [vyakulaTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Vyakula",
      statement: "Vyakula ni vitu tunavyokula.",
    },
    {
      kind: "definition",
      title: "Vinywaji",
      statement: "Vinywaji ni vitu tunavyokunywa.",
    },
    {
      kind: "convention",
      title: "Aina za vyakula",
      statement: "Vyakula vikuu, protini, mboga na matunda ni aina za vyakula.",
    },
  ],
  questions: [
    q1(
      "k1c-vyakula-01",
      "foundation",
      "Vyakula ni?",
      mcq(["Vitu tunavyokula", "Vitu tunavyokunywa", "Vitu tunavyovaa", "Vitu tunavyocheza"], 0),
      "Vitu tunavyokula",
      ["Vyakula ni vitu tunavyokula.", "Vinywaji ni vitu tunavyokunywa."],
    ),
    q1(
      "k1c-vyakula-02",
      "foundation",
      "Vinywaji ni?",
      mcq(["Vitu tunavyokula", "Vitu tunavyokunywa", "Vitu tunavyovaa", "Vitu tunavyocheza"], 1),
      "Vitu tunavyokunywa",
      ["Vinywaji ni vitu tunavyokunywa.", "Vyakula ni vitu tunavyokula."],
    ),
    q1(
      "k1c-vyakula-03",
      "foundation",
      "Ni kipi ni chakula kikuu?",
      mcq(["mboga", "ugali", "maji", "chai"], 1),
      "ugali",
      ["Ugali ni chakula kikuu.", "Mboga ni mboga, maji na chai ni vinywaji."],
      vyakulaTable,
    ),
    q1(
      "k1c-vyakula-04",
      "foundation",
      "Ni kipi ni kinywaji?",
      mcq(["ugali", "wali", "maji", "sukari"], 2),
      "maji",
      ["Maji ni kinywaji.", "Ugali, wali na sukari ni vyakula."],
    ),
    q1(
      "k1c-vyakula-05",
      "foundation",
      "Ni kipi ni mboga?",
      mcq(["ugali", "mboga", "maji", "mkate"], 1),
      "mboga",
      ["Mboga ni mboga.", "Ugali, maji na mkate ni vyakula au kinywaji."],
    ),
    q1(
      "k1c-vyakula-06",
      "foundation",
      "Ni kipi ni tunda?",
      mcq(["ugali", "ndizi", "maji", "chai"], 1),
      "ndizi",
      ["Ndizi ni tunda.", "Ugali ni chakula kikuu, maji na chai ni vinywaji."],
    ),
    q1(
      "k1c-vyakula-07",
      "foundation",
      "Ni kipi ni protini?",
      mcq(["mboga", "maharagwe", "maji", "chai"], 1),
      "maharagwe",
      ["Maharagwe ni protini.", "Mboga ni mboga, maji na chai ni vinywaji."],
    ),
    q1(
      "k1c-vyakula-11",
      "standard",
      "Tazama jedwali. Ni aina gani ya vyakula: mayai?",
      mcq(["Vyakula vikuu", "Vyakula vya Protini", "Mboga", "Vinywaji"], 1),
      "Vyakula vya Protini",
      ["Mayai ni protini.", "Protini ni nyama, samaki, mayai na maharagwe."],
      vyakulaTable,
    ),
    q1(
      "k1c-vyakula-12",
      "standard",
      "Ni aina gani ya vyakula: chungwa?",
      mcq(["Vyakula vikuu", "Protini", "Mboga na Matunda", "Vinywaji"], 2),
      "Mboga na Matunda",
      ["Chungwa ni tunda.", "Matunda ni mboga na matunda."],
    ),
    q1(
      "k1c-vyakula-13",
      "standard",
      "Ni aina gani ya vyakula: chapati?",
      mcq(["Protini", "Vyakula vikuu", "Mboga", "Vinywaji"], 1),
      "Vyakula vikuu",
      ["Chapati ni chakula kikuu.", "Ugali, wali, chapati na mkate ni vyakula vikuu."],
    ),
    q1(
      "k1c-vyakula-14",
      "standard",
      "Ni aina gani ya vyakula: uji?",
      mcq(["Vyakula vikuu", "Protini", "Mboga", "Vinywaji"], 3),
      "Vinywaji",
      ["Uji ni kinywaji.", "Uji ni kinywaji cha uji."],
    ),
    q1(
      "k1c-vyakula-15",
      "standard",
      "Ni kipi si kinywaji?",
      mcq(["maji", "maziwa", "ugali", "uji"], 2),
      "ugali",
      ["Ugali ni chakula, si kinywaji.", "Maji, maziwa na uji ni vinywaji."],
    ),
    q1(
      "k1c-vyakula-16",
      "standard",
      "Ni kipi ni tunda?",
      mcq(["embe", "ugali", "chai", "maji"], 0),
      "embe",
      ["Embe ni tunda.", "Ugali ni chakula kikuu, chai na maji ni vinywaji."],
    ),
    q1(
      "k1c-vyakula-17",
      "standard",
      "Ni kipi si chakula?",
      mcq(["sukari", "mboga", "chai", "maji"], 2),
      "chai",
      ["Chai ni kinywaji, si chakula.", "Sukari, mboga na maji ni vyakula."],
    ),
    bq({
      key: "k1c-vyakula-21",
      difficulty: "advanced",
      prompt: "Taja vyakula viwili vya protini.",
      answer: text([
        "nyama samaki",
        "nyama na samaki",
        "samaki na mayai",
        "mayai na maharagwe",
      ]),
      finalAnswer: "e.g. Nyama na samaki",
      steps: [
        ["Protini ni nyama, samaki, mayai na maharagwe.", "Taja vyakula vya protini.", "B1"],
        ["Mifano: nyama na samaki au mayai na maharagwe.", "Vyakula viwili tofauti.", "A1"],
      ],
      notes: ["Nyama, samaki, mayai, maharagwe", "Inakubaliwa jozi yoyote ya protini."],
    }),
    q1(
      "k1c-vyakula-22",
      "advanced",
      "Ni sentensi sahihi kuhusu vyakula?",
      mcq(
        [
          "Ugali pekee inatosha kwa afya njema.",
          "Maji ni chakula.",
          "Tunapaswa kula vyakula mbalimbali.",
          "Soda ni kinywaji cha afya njema.",
        ],
        2,
      ),
      "Tunapaswa kula vyakula mbalimbali.",
      ["Tunapaswa kula vyakula mbalimbali kwa afya njema.", "Sentensi nyingine si sahihi."],
    ),
    q1(
      "k1c-vyakula-23",
      "advanced",
      "Ni kipi si tunda?",
      mcq(["ndizi", "embe", "chai", "chungwa"], 2),
      "chai",
      ["Chai si tunda, ni kinywaji.", "Ndizi, embe na chungwa ni matunda."],
    ),
    q1(
      "k1c-vyakula-24",
      "advanced",
      "Ni kipi ni kinywaji cha afya njema?",
      mcq(["soda", "maji", "chipsi", "juice"], 1),
      "maji",
      ["Maji ni kinywaji cha afya njema.", "Soda, chipsi na juice si vya afya njema."],
    ),
  ],
});

/* --- Concept 4: Wanyama wa Nyumbani --- */

const wanyama = makeConcept({
  slug: "wanyama",
  title: "Wanyama wa Nyumbani",
  summary:
    "Wanyama wa nyumbani ni wanyama wanaofugwa nyumbani au shambani. Jifunze kutambua wanyama na aina zao.",
  lesson: {
    objectives: [
      "Kutambua wanyama wa nyumbani na shambani",
      "Kutofautisha wanyama wa nyumbani na wa mwitu",
      "Kujua wanyama wakubwa na wadogo",
    ],
    explanation: [
      "Wanyama wa nyumbani ni wanyama wanaofugwa nyumbani au shambani. Ni mbwa, paka, ng'ombe, mbuzi, nguruwe, bata na jogoo.",
      "Wanyama wa mwitu ni wanyama wanaoishi mwituni bila kufugwa. Ni simba, chui, pundamilia, nyati na swala.",
      "Wanyama wakubwa ni ng'ombe, mbuzi na nguruwe. Wanyama wadogo ni paka, mbwa mdogo na bata.",
      "Wanyama hula chakula tofauti. Ng'ombe na mbuzi hula nyasi, paka hula samaki na chipsi, mbwa hula nyama na mbegu.",
    ],
    keyFacts: [
      { title: "Wanyama wa nyumbani", statement: "Wanyama wa nyumbani ni mbwa, paka, ng'ombe, mbuzi na bata." },
      { title: "Wanyama wa mwitu", statement: "Wanyama wa mwitu ni simba, chui na pundamilia." },
      { title: "Ng'ombe", statement: "Ng'ombe ni mnyama mkubwa wa shambani." },
      { title: "Paka", statement: "Paka ni mnyama mdogo wa nyumbani." },
    ],
    workedExample: {
      problem: "Tazama wanyama: mbwa, simba, paka, chui. Ni wanyama gani wa nyumbani?",
      diagram: wanyamaTable,
      steps: [
        "Mbwa ni mnyama wa nyumbani.",
        "Paka ni mnyama wa nyumbani.",
        "Simba na chui ni wanyama wa mwitu.",
      ],
      answer: "Mbwa na paka ni wanyama wa nyumbani.",
    },
    commonMistakes: [
      "Kuchanganya wanyama wa nyumbani na wa mwitu",
      "Kufikiri simba ni mnyama wa nyumbani",
      "Kuchanganya wanyama wakubwa na wadogo",
    ],
    realLifeLink:
      "Unapotembelea shamba au nyumbani kwa rafiki, utaona wanyama wa nyumbani na shambani.",
    diagrams: [wanyamaTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Wanyama wa nyumbani",
      statement: "Wanyama wa nyumbani ni wanyama wanaofugwa nyumbani au shambani.",
    },
    {
      kind: "definition",
      title: "Wanyama wa mwitu",
      statement: "Wanyama wa mwitu ni wanyama wanaoishi mwituni bila kufugwa.",
    },
    {
      kind: "convention",
      title: "Wanyama wakubwa",
      statement: "Ng'ombe, mbuzi na nguruwe ni wanyama wakubwa.",
    },
  ],
  questions: [
    q1(
      "k1c-wanyama-01",
      "foundation",
      "Ni mnyama gani wa nyumbani?",
      mcq(["simba", "mbwa", "chui", "pundamilia"], 1),
      "mbwa",
      ["Mbwa ni mnyama wa nyumbani.", "Simba, chui na pundamilia ni wa mwitu."],
    ),
    q1(
      "k1c-wanyama-02",
      "foundation",
      "Ni mnyama gani wa nyumbani?",
      mcq(["paka", "simba", "chui", "nyati"], 0),
      "paka",
      ["Paka ni mnyama wa nyumbani.", "Simba, chui na nyati ni wa mwitu."],
    ),
    q1(
      "k1c-wanyama-03",
      "foundation",
      "Ni mnyama gani wa mwitu?",
      mcq(["mbwa", "paka", "simba", "ng'ombe"], 2),
      "simba",
      ["Simba ni mnyama wa mwitu.", "Mbwa, paka na ng'ombe ni wa nyumbani."],
    ),
    q1(
      "k1c-wanyama-04",
      "foundation",
      "Ni mnyama gani wa mwitu?",
      mcq(["mbuzi", "bata", "chui", "nguruwe"], 2),
      "chui",
      ["Chui ni mnyama wa mwitu.", "Mbuzi, bata na nguruwe ni wa nyumbani."],
    ),
    q1(
      "k1c-wanyama-05",
      "foundation",
      "Ni mnyama gani mkubwa?",
      mcq(["paka", "ng'ombe", "mbwa", "bata"], 1),
      "ng'ombe",
      ["Ng'ombe ni mnyama mkubwa.", "Paka, mbwa na bata ni wadogo."],
    ),
    q1(
      "k1c-wanyama-06",
      "foundation",
      "Ni mnyama gani mdogo?",
      mcq(["ng'ombe", "paka", "mbuzi", "nguruwe"], 1),
      "paka",
      ["Paka ni mnyama mdogo.", "Ng'ombe, mbuzi na nguruwe ni wakubwa."],
    ),
    q1(
      "k1c-wanyama-07",
      "foundation",
      "Ni mnyama gani wa shambani?",
      mcq(["mbwa", "paka", "ng'ombe", "simba"], 2),
      "ng'ombe",
      ["Ng'ombe ni mnyama wa shambani.", "Mbwa na paka ni wa nyumbani, simba wa mwitu."],
    ),
    q1(
      "k1c-wanyama-11",
      "standard",
      "Tazama jedwali. Ni wanyama gani wa nyumbani?",
      mcq(["simba na chui", "mbwa na paka", "pundamilia na nyati", "swala na simba"], 1),
      "mbwa na paka",
      ["Mbwa na paka ni wanyama wa nyumbani.", "Wanyama wengine ni wa mwitu."],
      wanyamaTable,
    ),
    q1(
      "k1c-wanyama-12",
      "standard",
      "Ni wanyama gani wa mwitu?",
      mcq(["mbwa na paka", "ng'ombe na mbuzi", "simba na chui", "bata na jogoo"], 2),
      "simba na chui",
      ["Simba na chui ni wanyama wa mwitu.", "Wanyama wengine ni wa nyumbani."],
    ),
    q1(
      "k1c-wanyama-13",
      "standard",
      "Ni wanyama gani wakubwa?",
      mcq(["paka na mbwa", "ng'ombe na mbuzi", "bata na jogoo", "paka na bata"], 1),
      "ng'ombe na mbuzi",
      ["Ng'ombe na mbuzi ni wanyama wakubwa.", "Wanyama wengine ni wadogo."],
    ),
    q1(
      "k1c-wanyama-14",
      "standard",
      "Ni wanyama gani wadogo?",
      mcq(["ng'ombe na mbuzi", "nguruwe na ng'ombe", "paka na mbwa", "mbuzi na nguruwe"], 2),
      "paka na mbwa",
      ["Paka na mbwa ni wanyama wadogo.", "Ng'ombe, mbuzi na nguruwe ni wakubwa."],
    ),
    q1(
      "k1c-wanyama-15",
      "standard",
      "Ni mnyama gani hula samaki na chipsi?",
      mcq(["ng'ombe", "paka", "mbuzi", "bata"], 1),
      "paka",
      ["Paka hula samaki na chipsi.", "Ng'ombe hula nyasi, mbuzi hula majani, bata hula nafaka."],
    ),
    q1(
      "k1c-wanyama-16",
      "standard",
      "Ni mnyama gani hula majani?",
      mcq(["paka", "mbuzi", "mbwa", "bata"], 1),
      "mbuzi",
      ["Mbuzi hula majani.", "Paka hula samaki, mbwa hula nyama, bata hula nafaka."],
    ),
    q1(
      "k1c-wanyama-17",
      "standard",
      "Ni mnyama gani hula nafaka?",
      mcq(["ng'ombe", "paka", "bata", "mbuzi"], 2),
      "bata",
      ["Bata hula nafaka.", "Ng'ombe hula nyasi, paka hula samaki, mbuzi hula majani."],
    ),
    bq({
      key: "k1c-wanyama-21",
      difficulty: "advanced",
      prompt: "Taja wanyama wawili wa nyumbani na wawili wa mwitu.",
      answer: text([
        "mbwa paka simba chui",
        "mbwa na paka simba na chui",
        "ng'ombe mbuzi simba chui",
      ]),
      finalAnswer: "e.g. Mbwa, paka, simba na chui",
      steps: [
        ["Wanyama wa nyumbani ni mbwa, paka, ng'ombe, mbuzi.", "Taja wanyama wa nyumbani.", "B1"],
        ["Wanyama wa mwitu ni simba, chui, pundamilia, nyati.", "Taja wanyama wa mwitu.", "A1"],
      ],
      notes: ["Mbwa/paka/ng'ombe/mbuzi na simba/chui/pundamilia/nyati", "Inakubaliwa jozi yoyote."],
    }),
    q1(
      "k1c-wanyama-22",
      "advanced",
      "Ni sentensi sahihi kuhusu wanyama?",
      mcq(
        [
          "Simba ni mnyama wa nyumbani.",
          "Paka ni mnyama wa mwitu.",
          "Ng'ombe ni mnyama mdogo.",
          "Bata ni mnyama wa nyumbani.",
        ],
        3,
      ),
      "Bata ni mnyama wa nyumbani.",
      ["Bata ni mnyama wa nyumbani.", "Sentensi nyingine si sahihi."],
    ),
    q1(
      "k1c-wanyama-23",
      "advanced",
      "Ni mnyama gani hula samaki?",
      mcq(["ng'ombe", "paka", "mbuzi", "bata"], 1),
      "paka",
      ["Paka hula samaki.", "Ng'ombe hula nyasi, mbuzi hula majani, bata hula nafaka."],
    ),
    q1(
      "k1c-wanyama-24",
      "advanced",
      "Ni mnyama gani wa mwitu?",
      mcq(["mbwa", "paka", "jogoo", "swala"], 3),
      "swala",
      ["Swala ni mnyama wa mwitu.", "Mbwa, paka na jogoo ni wa nyumbani."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili1ExpandC: StrandSeed = {
  slug: "maisha-ya-kila-siku",
  title: "Maisha ya Kila Siku",
  subStrands: [
    {
      slug: "nambari-na-nyakati",
      title: "Nambari na Nyakati",
      description: "Nambari 1-100, siku za wiki, miezi na maelekezo.",
      concepts: [nambari, sikuMiezi],
    },
    {
      slug: "maisha-nyumbani",
      title: "Maisha ya Nyumbani",
      description: "Vyakula, vinywaji na wanyama wa nyumbani.",
      concepts: [vyakula, wanyama],
    },
  ],
};
