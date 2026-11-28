import {
  bq,
  flow,
  img,
  kauliSim,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 5 — expansion strand B.
 * Covers NEW topics not in the existing strands and expand_a:
 * viwakilishi (nafsi), kauli ya kutendwa, mifano na vitume
 * vya maneno, na mazungumzo ya muktadha.
 * Question keys are prefixed "k5b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const viwakilishiJedwali = table(
  ["Nafsi", "Kiakishi cha mtu", "Kiakishi cha wingi", "Mfano"],
  [
    ["Mtu wa kwanza", "mimi", "sisi", "Mimi husoma kitabu."],
    ["Mtu wa pili", "wewe", "nyinyi", "Wewe unasoma kitabu."],
    ["Mtu wa tatu", "yeye", "wao", "Yeye anasoma kitabu."],
  ],
  "Viwakilishi vya nafsi",
);

const kauliMtiririko = flow(
  "Kutoka kauli ya kutenda hadi ya kutendwa",
  [
    [
      "Kauli ya kutenda",
      "Mtu anayefanya kitendo anaonekana: Anaandika barua.",
      "box",
    ],
    [
      "Kishazishe -w-",
      "Kitenzi huongezwa kiambishi -w-: andika → andik-w-a.",
      "layers",
    ],
    [
      "Kipimo na mnyambuliko",
      "Kitendo kinahusu kitu kinyume: Barua imeandikwa.",
      "check",
    ],
  ],
  { caption: "Mfano: Anaandika barua → Barua imeandikwa." },
);

const mifanoJedwali = table(
  ["Neno", "Kifano", "Kinyume"],
  [
    ["bahati", "nasibu", "shaka"],
    ["papo hapo", "mara moja", "baadaye"],
    ["-zuri", "-nzuri", "-mbaya"],
    ["-refu", "-refu", "-fupi"],
  ],
  "Mifano na vitume vya maneno",
);

const mazungumzoMtiririko = flow(
  "Hatua za mazungumzo ya muktadha",
  [
    ["Sali na utambulisho", "Salimu na utangulie jina lako.", "hand"],
    ["Elezania/lenga", "Omba usaidizi au toa habari.", "search"],
    ["Majibu na shukrani", "Jibu kwa adabu na shukuru.", "check"],
  ],
  { caption: "Mazungumzo mabaya yanafuata muktadha." },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Sarufi ya Maendelezo                                 */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* 1. Viwakilishi                                                      */
/* ------------------------------------------------------------------ */

const viwakilishi = makeConcept({
  slug: "k5b-viwakilishi",
  title: "Viwakilishi",
  summary:
    "Viwakilishi ni maneno yanayofanya kazi ya nomino. Jifunze viwakilishi vya nafsi na vitambulisho vyao katika sentensi.",
  lesson: {
    objectives: [
      "Kueleza viwakilishi ni nini",
      "Kutumia viwakilishi vya nafsi katika sentensi",
      "Kubadilisha nomino kuwa viwakilishi",
      "Kuandika sentensi zenye viwakilishi",
    ],
    explanation: [
      "Viwakilishi ni maneno yanayotumika badala ya nomino. Nbadala ya kusema “Amina anasoma”, tuseme “Yeye anasoma”. Viwakilishi vya nafsi ni mimi, wewe, yeye, sisi, nyinyi na wao. Kumbuka: mimi na sisi ni za mtu wa kwanza (mwenye kuzungumza), wewe na nyinyi za mtu wa pili (anayezungumziwa) na yeye na wao za mtu wa tatu (mtu mwingine).",
      "Kila nafsi ina kiakishi cha mtu mmoja na cha watu wengi. Mtu wa kwanza: mimi (mmoja), sisi (wingi). Mtu wa pili: wewe (mmoja), nyinyi (wingi). Mtu wa tatu: yeye (mmoja), wao (wingi). " +
        "Kitenzi hufuatana na viwakilishi: mimi ni- (ninakula), wewe u- (unakula), yeye a- (anakula), sisi tu- (tun-kula) na wao wa- (wanakula).",
      "Unaposema “Sisi tunakwenda sokoni” unatumia viwakilishi sahihi. “Mimi ninasoma” inatumia mimi na ni-. Lakini “mimi nakula” ni kosa; sahihi ni “mimi ninakula”. Viwakilishi vinachukua nafasi ya nomino: “Amina ana kitabu” → “Yeye ana kitabu”.",
      "Tumia jedwali la viwakilishi hapa chini kukumbuka nafsi na upatanisho wake. Kumbuka pia kwamba “mimi” hutumia kiambishi “ni-” kwenye kitenzi na si “na-”.",
    ],
    keyFacts: [
      { title: "Mtu wa kwanza", statement: "Mimi (mmoja), sisi (wingi)." },
      { title: "Mtu wa pili", statement: "Wewe (mmoja), nyinyi (wingi)." },
      { title: "Mtu wa tatu", statement: "Yeye (mmoja), wao (wingi)." },
      {
        title: "Upatanisho",
        statement: "Mimi ni-, wewe u-, yeye a-, sisi tu-, wao wa-.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha “Amina na Baraka wanasoma vitabu.” kwa kutumia viwakilishi.",
      diagram: viwakilishiJedwali,
      steps: [
        "Amina na Baraka ni watu wawili; tumia “wao” kwa wingi wa mtu wa tatu.",
        "Viwakilishi “wao” hufuatana na kitenzi kilicho na wa-.",
      ],
      answer: "Wao wanasoma vitabu.",
    },
    commonMistakes: [
      "Kuchanganya “nyinyi” na “wao”",
      "Kuandika “mimi nakula” badala ya “mimi ninakula”",
      "Kuchanganya “wewe” na “mimi”",
    ],
    realLifeLink:
      "Unapojitambulisha (“Mimi ni Amina”) au unapozungumza na rafiki (“Wewe unasoma wapi?”), unatumia viwakilishi.",
    diagrams: [
      viwakilishiJedwali,
      table(
        ["Kiakishi", "Kiambishi cha kitenzi", "Mfano"],
        [
          ["mimi", "ni-", "Mimi ninapika."],
          ["wewe", "u-", "Wewe unapika."],
          ["yeye", "a-", "Yeye anapika."],
          ["sisi", "tu-", "Sisi tunapika."],
          ["wao", "wa-", "Wao wanapika."],
        ],
        "Upatanisho wa viwakilishi",
      ),
      img(
        LANG_IMG.familyStory,
        "Watoto na familia",
        "Viwakilishi husaidia kuzungumza kwa urahisi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Viwakilishi",
      statement:
        "Viwakilishi ni maneno yanayotumika badala ya nomino, hasa vyote vya mtu.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Viwakilishi huambatana na kitenzi: mimi ni-, wewe u-, yeye a-, sisi tu-, wao wa-.",
    },
  ],
  questions: [
    q1(
      "k5b-viwakilishi-01",
      "foundation",
      "Viwakilishi ni nini?",
      mcq(
        [
          "Maneno yanayotumika badala ya nomino",
          "Maneno ya kitendo",
          "Maneno ya mahali",
          "Maneno ya wakati",
        ],
        0,
      ),
      "Maneno yanayotumika badala ya nomino",
      ["Viwakilishi hufanya kazi ya nomino."],
    ),
    q1(
      "k5b-viwakilishi-02",
      "foundation",
      "Ni kiakishi gani kinachojipachika na mtendaji “mimi”?",
      mcq(["wewe", "mimi", "yeye", "sisi"], 1),
      "mimi",
      ["Mimi ni kiakishi cha mtu wa kwanza, umoja."],
    ),
    q1(
      "k5b-viwakilishi-03",
      "foundation",
      "Ni kiakishi gani cha mtu wa tatu cha umoja?",
      mcq(["yeye", "wewe", "mimi", "wao"], 0),
      "yeye",
      ["Yeye ni kiakishi cha mtu wa tatu, umoja."],
    ),
    q1(
      "k5b-viwakilishi-04",
      "foundation",
      "Ni kiakishi gani cha mtu wa pili cha wingi?",
      mcq(["wewe", "sisi", "nyinyi", "wao"], 2),
      "nyinyi",
      ["Nyinyi ni kiakishi cha mtu wa pili, wingi."],
    ),
    q1(
      "k5b-viwakilishi-05",
      "foundation",
      "Kamilisha: “___ nasoma kitabu.”",
      mcq(["Wewe", "Yeye", "Mimi", "Sisi"], 2),
      "Mimi",
      ["Mimi hutumia kiambishi ni-: ninasoma."],
    ),
    q1(
      "k5b-viwakilishi-06",
      "foundation",
      "Kamilisha: “___ unafundisha darasani.”",
      mcq(["Yeye", "Wewe", "Mimi", "Wao"], 1),
      "Wewe",
      ["Wewe hutumia kiambishi u-: unafundisha."],
    ),
    q1(
      "k5b-viwakilishi-07",
      "foundation",
      "Kamilisha: “___ wanapika chakula.”",
      mcq(["Yeye", "Wewe", "Sisi", "Wao"], 3),
      "Wao",
      ["Wao hutumia kiambishi wa-: wanapika."],
    ),
    q1(
      "k5b-viwakilishi-08",
      "foundation",
      "Kamilisha: “___ tunakwenda sokoni.”",
      mcq(["Sisi", "Nyinyi", "Wao", "Mimi"], 0),
      "Sisi",
      ["Sisi hutumia kiambishi tu-: tunakwenda."],
    ),
    q1(
      "k5b-viwakilishi-09",
      "standard",
      "Kamilisha: “___ anasoma kitabu.”",
      mcq(["Mimi", "Wewe", "Yeye", "Sisi"], 2),
      "Yeye",
      ["Yeye hutumia kiambishi a-: anasoma."],
    ),
    q1(
      "k5b-viwakilishi-10",
      "standard",
      "Kamilisha: “___ mnapika chakula.”",
      mcq(["Sisi", "Nyinyi", "Wao", "Wewe"], 1),
      "Nyinyi",
      ["Nyinyi hutumia kiambishi m-: mnapika."],
    ),
    q1(
      "k5b-viwakilishi-11",
      "standard",
      "Ni sentensi ipi inatumia viwakilishi ipasavyo?",
      mcq(
        [
          "Mimi ninakula mkate.",
          "Mimi nakula mkate.",
          "Mimi unakula mkate.",
          "Mimi anakula mkate.",
        ],
        0,
      ),
      "Mimi ninakula mkate.",
      ["Mimi hutumia ni-: ninakula."],
    ),
    q1(
      "k5b-viwakilishi-12",
      "standard",
      "Ni sentensi ipi inatumia viwakilishi ipasavyo?",
      mcq(
        [
          "Wao wanasoma vitabu.",
          "Wao anasoma vitabu.",
          "Wao unasoma vitabu.",
          "Wao tunasoma vitabu.",
        ],
        0,
      ),
      "Wao wanasoma vitabu.",
      ["Wao hutumia wa-: wanasoma."],
    ),
    q1(
      "k5b-viwakilishi-13",
      "standard",
      "Nomino “Amina” inaweza kubadilishwa na kiakishi gani?",
      mcq(["yeye", "wewe", "mimi", "sisi"], 0),
      "yeye",
      ["Amina ni mtu wa tatu; tumia “yeye”."],
    ),
    q1(
      "k5b-viwakilishi-14",
      "standard",
      "Soma kifungu. Kiakishi kinachorejelea “mwalimu” ni gani?",
      mcq(["yeye", "wewe", "sisi", "wao"], 0),
      "yeye",
      ["Mwalimu ni mtu wa tatu; tumia “yeye”."],
      passage(
        "prose",
        [
          "Mwalimu wetu anafundisha kwa bidii. Yeye anafundisha kila siku.",
          "Sisi tunamsikiliza kwa makini darasani.",
        ],
        { title: "Mwalimu wetu" },
      ),
    ),
    q1(
      "k5b-viwakilishi-15",
      "standard",
      "Kamilisha: “___ tunapenda michezo.”",
      mcq(["Sisi", "Wao", "Nyinyi", "Mimi"], 0),
      "Sisi",
      ["Sisi hutumia tu-: tunapenda."],
    ),
    bq({
      key: "k5b-viwakilishi-16",
      difficulty: "standard",
      prompt:
        "Badilisha “Otieno na Wanjiru wanasoma vitabu.” kwa kutumia viwakilishi.",
      answer: text(["Wao wanasoma vitabu", "Wao wanasoma vitabu vyao"]),
      finalAnswer: "Wao wanasoma vitabu.",
      steps: [
        [
          "Otieno na Wanjiru ni watu wawili; tumia “wao”.",
          "Badilisha nomino kwa kiakishi cha mtu wa tatu, wingi.",
          "M1",
        ],
        ["Wao wanasoma vitabu.", "Wao hufuatana na wa-: wanashoma.", "A1"],
      ],
      notes: ["Kubali sentensi nyingine sahihi zenye “wao”."],
    }),
    q1(
      "k5b-viwakilishi-17",
      "standard",
      "Ni kiakishi gani kinachobadilisha “mtoto” katika “Mtoto anacheza”?",
      mcq(["wewe", "mimi", "yeye", "sisi"], 2),
      "yeye",
      ["Mtoto ni mtu wa tatu; tumia “yeye”."],
    ),
    q1(
      "k5b-viwakilishi-18",
      "standard",
      "Maneno yakipangwa vizuri, sentensi sahihi ni ipi?",
      mcq(
        [
          "Sisi tunapenda michezo.",
          "Sisi wanapenda michezo.",
          "Sisi unapenda michezo.",
          "Sisi anapenda michezo.",
        ],
        0,
      ),
      "Sisi tunapenda michezo.",
      ["Sisi hutumia tu-: tunapenda."],
      sentenceSim(["Sisi", "tunapenda", "michezo."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k5b-viwakilishi-19",
      "advanced",
      "Ni sentensi ipi inatumia viwakilishi ipasavyo?",
      mcq(
        [
          "Nyinyi mnapika chakula kitamu.",
          "Nyinyi tunapika chakula kitamu.",
          "Nyinyi wanapika chakula kitamu.",
          "Nyinyi anapika chakula kitamu.",
        ],
        0,
      ),
      "Nyinyi mnapika chakula kitamu.",
      ["Nyinyi hutumia m-: mnapika."],
    ),
    q1(
      "k5b-viwakilishi-20",
      "advanced",
      "Soma kifungu. Viwakilishi vya “wazazi” ni upi?",
      mcq(["sisi", "wao", "nyinyi", "wewe"], 1),
      "wao",
      ["Wazazi ni watu wa tatu; tumia “wao”."],
      passage(
        "prose",
        [
          "Wazazi wangu wanafanya kazi kwa bidii. Wao wanafanya kazi kila siku.",
          "Sisi wanatupa mafundisho mazuri nyumbani.",
        ],
        { title: "Wazazi wangu" },
      ),
    ),
    q1(
      "k5b-viwakilishi-21",
      "advanced",
      "Ni sentensi ipi inatumia viwakilishi ipasavyo?",
      mcq(
        [
          "Wewe unasoma kitabu kizuri.",
          "Wewe ninakula kitabu kizuri.",
          "Wewe anakula kitabu kizuri.",
          "Wewe mnasoma kitabu kizuri.",
        ],
        0,
      ),
      "Wewe unasoma kitabu kizuri.",
      ["Wewe hutumia u-: unasoma."],
    ),
    q1(
      "k5b-viwakilishi-22",
      "advanced",
      "Kamilisha: “___ wanasaidia mwalimu.”",
      mcq(["Mimi", "Wewe", "Yeye", "Wao"], 3),
      "Wao",
      ["Wao hutumia wa-: wanasaidia."],
    ),
    bq({
      key: "k5b-viwakilishi-23",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi moja ukitumia kiakishi “nyinyi” na kitenzi -pika.",
      answer: text([
        "Nyinyi mnapika chakula",
        "Nyinyi mnapika kitamu",
        "Nyinyi mnapika chai",
      ]),
      finalAnswer: "Nyinyi mnapika chakula.",
      steps: [
        [
          "Nyinyi ni kiakishi cha mtu wa pili, wingi.",
          "Tumia kiambishi m- kwenye kitenzi.",
          "M1",
        ],
        ["Nyinyi mnapika chakula.", "Upatanisho ni sahihi kwa nyinyi.", "A1"],
      ],
      notes: ["Kubali sentensi nyingine sahihi zenye “nyinyi”."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Kauli ya kutendwa                                                 */
/* ------------------------------------------------------------------ */

const kutendwa = makeConcept({
  slug: "k5b-kauli-kutendwa",
  title: "Kauli ya kutendwa",
  summary:
    "Kauli ya kutendwa huonyesha kitendo bila kudhihirisha mtu anayefanya. Jifunze kutumia kiambishi -w- ili kubadilisha vitenzi.",
  lesson: {
    objectives: [
      "Kueleza kauli ya kutendwa ni nini",
      "Kutambua kiambishi -w- kwenye kitenzi",
      "Kubadilisha kauli ya kutenda kuwa ya kutendwa",
      "Kuandika sentensi za kauli ya kutendwa",
    ],
    explanation: [
      "Kauli ya kutenda ni pale mtu anayefanya kitendo anaonekana: “Mwalimu amefundisha somo.” Kauli ya kutendwa ni pale kitendo kinachoelezwa bila kutaja mtendaji: “Somo limefundishwa na mwalimu.” Kitendo kinahusu kitu kilichofanywa, si mtu.",
      "Kuhesabu -w- ni njia rahisi ya kutendwa. Kitenzi huongezwa kiambishi -w- mbele ya kiambishi cha mwisho. Andika → andik-a → andik-w-a → andikwa (imeandikwa). Soma → som-a → som-w-a → somwa (imesomwa). Fanya → fan-y-a → fan-y-w-a → fanywa (imefanywa).",
      "Mifano: “Mwalimu anapiga picha” → “Picha inapigwa na mwalimu.” “Mama analima shamba” → “Shamba linalimwa na mama.”",
      "Unaposema “Barua imeandikwa na mwalimu” unatumia kauli ya kutendwa. Kumbuka bahwa nyakati hubaki sawasawa: iliyopita -li- (iliandikwa), iliyopo -na- (inaandikwa), ujao -ta- (itaandikwa) na timilifu -me- (imeandikwa).",
    ],
    keyFacts: [
      { title: "Kutenda", statement: "Mtendaji anaonekana: Anaandika barua." },
      {
        title: "Kutendwa",
        statement: "Kitendo kinahusu kitu: Barua imeandikwa.",
      },
      {
        title: "Kiambishi -w-",
        statement: "Huongezwa kwenye kitenzi: andika → andikwa.",
      },
      {
        title: "Na mtendaji",
        statement: "Mtu anayefanya huonekana baada ya ‘na’: na mwalimu.",
      },
    ],
    workedExample: {
      problem: "Badilisha “Mwalimu amefundisha somo.” kuwa kauli ya kutendwa.",
      diagram: kauliMtiririko,
      steps: [
        "Somo ndicho kitu kilichofanywa, si mwalimu.",
        "Fundisha → fundi-w-a → limefundishwa; somo ni LI-YA.",
      ],
      answer: "Somo limefundishwa na mwalimu.",
    },
    commonMistakes: [
      "Kusahau kuweka “na” kabla ya mtendaji",
      "Kuchanganya kauli ya kutendwa na kutenda",
      "Kusahau kubadilisha kiambishi cha ngeli ya nomino",
    ],
    realLifeLink:
      "Unaposoma “Habari za michezo zilikuwa…” au “Mshipi ulivunjwa na mtu”, unatumia kauli ya kutendwa.",
    diagrams: [
      kauliMtiririko,
      kauliSim("andika", "tendwa", { hideResult: true }),
      kauliSim("soma", "tendwa", { hideResult: true }),
      kauliSim("fanya", "tendwa", { hideResult: true }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kauli ya kutendwa",
      statement:
        "Kauli ya kutendwa huonyesha kitendo kimefanyika bila kutaja mtendaji.",
    },
    {
      kind: "convention",
      title: "Kiambishi -w-",
      statement:
        "Kitenzi hubadilishwa kwa kuongezwa -w-: andika → andikwa, soma → somwa, fanya → fanywa.",
    },
  ],
  questions: [
    q1(
      "k5b-kutendwa-01",
      "foundation",
      "Kauli ya kutendwa ni nini?",
      mcq(
        [
          "Kitendo kinachoelezwa bila kudhihirisha mtendaji",
          "Kitendo kinachoonyesha mtendaji",
          "Kitendo cha wakati ujao",
          "Kitendo cha wakati uliopita",
        ],
        0,
      ),
      "Kitendo kinachoelezwa bila kudhihirisha mtendaji",
      ["Kutendwa huficha mtendaji."],
    ),
    q1(
      "k5b-kutendwa-02",
      "foundation",
      "Ni kiambishi gani kinachotumika kutengeneza kauli ya kutendwa?",
      mcq(["-w-", "-li-", "-na-", "-ta-"], 0),
      "-w-",
      ["-w- huongezwa kwenye kitenzi."],
    ),
    q1(
      "k5b-kutendwa-03",
      "foundation",
      "Kitenzi “andika” katika kauli ya kutendwa ni lipi?",
      mcq(["imeandikwa", "imeandika", "andikwa", "andika"], 0),
      "imeandikwa",
      ["Andika + -w- = andikwa; timilifu ni imeandikwa."],
    ),
    q1(
      "k5b-kutendwa-04",
      "foundation",
      "Kitenzi “soma” katika kauli ya kutendwa ni lipi?",
      mcq(["imesomwa", "imesoma", "somwa", "soma"], 0),
      "imesomwa",
      ["Soma + -w- = somwa; timilifu ni imesomwa."],
    ),
    q1(
      "k5b-kutendwa-05",
      "foundation",
      "Kitenzi “fanya” katika kauli ya kutendwa ni lipi?",
      mcq(["imefanywa", "imefanya", "fanywa", "fanya"], 0),
      "imefanywa",
      ["Fanya + -w- = fanywa; timilifu ni imefanywa."],
    ),
    q1(
      "k5b-kutendwa-06",
      "foundation",
      "Ni sentensi ipi inatumia kauli ya kutendwa?",
      mcq(
        [
          "Barua imeandikwa na mwalimu.",
          "Mwalimu amefundisha somo.",
          "Watoto wanacheza uwanjani.",
          "Mama analima shamba.",
        ],
        0,
      ),
      "Barua imeandikwa na mwalimu.",
      ["Imeandikwa ni kauli ya kutendwa."],
    ),
    q1(
      "k5b-kutendwa-07",
      "foundation",
      "Kamilisha: “Somo ___ na mwalimu.” (limesomwa)",
      mcq(["limeandikwa", "limesomwa", "limefanywa", "limefungwa"], 1),
      "limesomwa",
      ["Somo ni LI-YA; limesomwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-08",
      "foundation",
      "Kamilisha: “Mlango ___ na mwenye nyumba.” (ulifungwa)",
      mcq(["ulifungwa", "ulifungua", "limefungwa", "imefungwa"], 0),
      "ulifungwa",
      ["Mlango ni U-I; ulifungwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-09",
      "standard",
      "Ni sentensi ipi inatumia kauli ya kutendwa ipasavyo?",
      mcq(
        [
          "Mwalimu amefundisha somo.",
          "Somo limefundishwa na mwalimu.",
          "Somo lilifundishwa.",
          "Mwalimu alisomea somo.",
        ],
        1,
      ),
      "Somo limefundishwa na mwalimu.",
      ["Limefundishwa ni kauli ya kutendwa."],
    ),
    q1(
      "k5b-kutendwa-10",
      "standard",
      "Kamilisha: “Mlango ___ na mwalimu.” (unafungwa)",
      mcq(["limefungwa", "imefungwa", "unafungwa", "anafungwa"], 2),
      "unafungwa",
      ["Mlango ni U-I; unafungwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-11",
      "standard",
      "Kamilisha: “Vitabu ___ na wanafunzi.” (vimeandikwa)",
      mcq(["limeandikwa", "imeandikwa", "vimeandikwa", "zimeandikwa"], 2),
      "vimeandikwa",
      ["Vitabu ni KI-VI wingi; vimeandikwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-12",
      "standard",
      "Ni sentensi ipi inatumia kauli ya kutendwa?",
      mcq(
        [
          "Mama analima shamba.",
          "Shamba linalimwa na mama.",
          "Mama analima shamba vizuri.",
          "Shamba linalima.",
        ],
        1,
      ),
      "Shamba linalimwa na mama.",
      ["Linalimwa ni kauli ya kutendwa."],
    ),
    q1(
      "k5b-kutendwa-13",
      "standard",
      "Kamilisha: “Barua ___ kesho.” (itaandikwa)",
      mcq(["liandikwa", "inaandikwa", "itaandikwa", "imeandikwa"], 2),
      "itaandikwa",
      ["Kesho ni wakati ujao; -ta- hutumika."],
    ),
    q1(
      "k5b-kutendwa-14",
      "standard",
      "Kamilisha: “Mti ___ na mafundi.” (uliangushwa)",
      mcq(["uliangushwa", "limeangushwa", "imeangushwa", "ulianguka"], 0),
      "uliangushwa",
      ["Mti ni U-I; uliangushwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-15",
      "standard",
      "Ni sentensi ipi inatumia kauli ya kutendwa ipasavyo?",
      mcq(
        [
          "Wanafunzi wamelifanya kazi.",
          "Kazi imefanywa na wanafunzi.",
          "Wanafunzi wanapenda kazi.",
          "Kazi ni ngumu.",
        ],
        1,
      ),
      "Kazi imefanywa na wanafunzi.",
      ["Imefanywa ni kauli ya kutendwa."],
    ),
    q1(
      "k5b-kutendwa-16",
      "standard",
      "Ni sentensi ipi inatumia kauli ya kutendwa ipasavyo?",
      mcq(
        [
          "Mwalimu atapiga picha.",
          "Picha inapigwa na mwalimu.",
          "Mwalimu anapiga picha.",
          "Picha ni nzuri.",
        ],
        1,
      ),
      "Picha inapigwa na mwalimu.",
      ["Inapigwa ni kauli ya kutendwa."],
    ),
    bq({
      key: "k5b-kutendwa-17",
      difficulty: "standard",
      prompt: "Badilisha “Wanafunzi wamelifanya kazi.” kuwa kauli ya kutendwa.",
      answer: text([
        "Kazi imefanywa na wanafunzi",
        "Kazi ilifanywa na wanafunzi",
      ]),
      finalAnswer: "Kazi imefanywa na wanafunzi.",
      steps: [
        [
          "Kazi ndicho kitu kilichofanywa; tumia “kazi” kama mtendaji wa kitenzi.",
          "Fanya → fany-w-a → imefanywa.",
          "M1",
        ],
        [
          "Kazi imefanywa na wanafunzi.",
          "Ongeza “na wanafunzi” kuonyesha mtendaji.",
          "A1",
        ],
      ],
      notes: ["Kubali “ilifanywa” kwa wakati uliopita."],
    }),
    q1(
      "k5b-kutendwa-18",
      "standard",
      "Kamilisha: “Picha ___ na mwalimu.” (itapigwa)",
      mcq(["ilikipiga", "itapigwa", "inapiga", "imepigwa"], 1),
      "itapigwa",
      ["Picha ni KI-VI; itapigwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-19",
      "advanced",
      "Ni sentensi ipi inatumia kauli ya kutendwa ipasavyo?",
      mcq(
        [
          "Mtoto amekula chai.",
          "Chai imekuliwa na mtoto.",
          "Mtoto anakula chai.",
          "Chai ni tamu.",
        ],
        1,
      ),
      "Chai imekuliwa na mtoto.",
      ["Imekuliwa ni kauli ya kutendwa."],
    ),
    q1(
      "k5b-kutendwa-20",
      "advanced",
      "Kamilisha: “Mshipi ___ na mtu.” (ulivunjwa)",
      mcq(["ulivunjwa", "limevunjwa", "imevunjwa", "ulivunja"], 0),
      "ulivunjwa",
      ["Mshipi ni U-I; ulivunjwa ni sahihi."],
    ),
    q1(
      "k5b-kutendwa-21",
      "advanced",
      "Ni sentensi ipi inatumia kauli ya kutendwa ipasavyo?",
      mcq(
        [
          "Mwalimu amefundisha somo.",
          "Somo limefundishwa na mwalimu.",
          "Mwalimu anasoma somo.",
          "Somo ni refu.",
        ],
        1,
      ),
      "Somo limefundishwa na mwalimu.",
      ["Limefundishwa ni kauli ya kutendwa."],
    ),
    q1(
      "k5b-kutendwa-22",
      "advanced",
      "Soma kifungu. Ni sentensi ipi inatumia kauli ya kutendwa?",
      mcq(
        [
          "Mwalimu alifundisha somo.",
          "Somo lilifundishwa na mwalimu.",
          "Mwalimu anafundisha somo.",
          "Mwanafunzi alisoma.",
        ],
        1,
      ),
      "Somo lilifundishwa na mwalimu.",
      ["Lilifundishwa ni kauli ya kutendwa."],
      passage(
        "prose",
        [
          "Mwalimu alifundisha somo la hisabati. Somo lilifundishwa na mwalimu kwa bidii.",
          "Wanafunzi walifurahi waliposoma.",
        ],
        { title: "Somo la hisabati" },
      ),
    ),
    bq({
      key: "k5b-kutendwa-23",
      difficulty: "advanced",
      prompt: "Badilisha “Mwalimu atapiga picha.” kuwa kauli ya kutendwa.",
      answer: text([
        "Picha itapigwa na mwalimu",
        "Picha itapigwa na mwalimu kesho",
      ]),
      finalAnswer: "Picha itapigwa na mwalimu.",
      steps: [
        [
          "Picha ndicho kitu kilichofanywa; tumia “picha” kama mtendaji.",
          "Piga → pig-w-a → itapigwa.",
          "M1",
        ],
        [
          "Picha itapigwa na mwalimu.",
          "Ongeza “na mwalimu” kuonyesha mtendaji.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za kauli ya kutendwa."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Maneno na Mazungumzo                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* 3. Mifano na vitume vya maneno                                      */
/* ------------------------------------------------------------------ */

const mifano = makeConcept({
  slug: "k5b-mifano",
  title: "Mifano na vitume vya maneno",
  summary:
    "Mifano ni maneno yenye maana sawasawa; vitume ni maneno yenye maana kinyume. Jifunze kutofautisha vyote viwili.",
  lesson: {
    objectives: [
      "Kueleza kifano na kinyume ni nini",
      "Kutambua mifano vya maneno",
      "Kutambua vitume vya maneno",
      "Kutumia mifano na vitume katika sentensi",
    ],
    explanation: [
      "Kifano ni neno lenye maana sawa au karibu na neno lingine. “Bahati” na “nasibu” vyote vinamaanisha bahati; “mara moja” na “papo hapo” vyote vinamaanisha mara moja tu. Mifano husaidia kuongezeka msamiati na kuelewa maneno kwa urahisi.",
      "Kinyume ni neno lenye maana kinyume kabisa. “-kubwa” na “-dogo” ni vitume; “-refu” na “-fupi” ni vitume; “juu” na “chini” ni vitume. “Asubuhi” na “jioni” ni vitume; “haraka” na “polepole” ni vitume.",
      "Unaposema “Bahati na nasibu ni mifano” unafahamu vyema. Lakini “bahati” na “shaka” si mifano; “shaka” ni kinyume cha “bahati”. Tumia jedwali hapa chini kukumbuka mifano na vitume.",
      "Kwa ujifunzaji, chunguza maneno yanayotokea pamoja kwenye sentensi: “Amina alinunua kitabu kipya mara moja; akasoma papo hapo.” Hapa “mara moja” na “papo hapo” ni mifano na yanaelezea tendo moja.",
    ],
    keyFacts: [
      { title: "Kifano", statement: "Maneno yenye maana sawa: bahati/nasibu." },
      {
        title: "Kinyume",
        statement: "Maneno yenye maana kinyume: -kubwa/-dogo.",
      },
      { title: "Mifano", statement: "Mara moja/papo hapo, sana/mno." },
      {
        title: "Vitume",
        statement: "-refu/-fupi, juu/chini, haraka/polepole.",
      },
    ],
    workedExample: {
      problem: "Tafuta kifano cha “mara moja”.",
      diagram: mifanoJedwali,
      steps: [
        "Mara moja inamaanisha tendo linalotokea mara moja tu.",
        "Papo hapo ina maana sawa; “baadaye” ni kinyume.",
      ],
      answer: "Papo hapo",
    },
    commonMistakes: [
      "Kuchanganya kifano na kinyume",
      "Kuchagua “shaka” kama kifano cha “bahati”",
      "Kusahau kwamba “sana” na “mno” ni mifano",
    ],
    realLifeLink:
      "Unaposoma vitabu au magazeti, mifano na vitume hukusaidia kuelewa maneno mapya na kuelezea kwa mitindo tofauti.",
    diagrams: [
      mifanoJedwali,
      table(
        ["Neno", "Kifano", "Kinyume"],
        [
          ["nasibu", "bahati", "shaka"],
          ["papo hapo", "mara moja", "baadaye"],
          ["mno", "sana", "kidogo"],
          ["mtoto", "mwana", "mtu"],
        ],
        "Mifano na vitume zaidi",
      ),
      img(
        LANG_IMG.library,
        "Maktaba ya vitabu",
        "Mifano na vitume ni muhimu katika kusoma.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kifano",
      statement: "Kifano ni neno lenye maana sawa au karibu na neno lingine.",
    },
    {
      kind: "definition",
      title: "Kinyume",
      statement: "Kinyume ni neno lenye maana kinyume kabisa na neno lingine.",
    },
  ],
  questions: [
    q1(
      "k5b-mifano-01",
      "foundation",
      "Kifano ni nini?",
      mcq(
        [
          "Neno lenye maana sawa",
          "Neno lenye maana kinyume",
          "Neno la mahali",
          "Neno la wakati",
        ],
        0,
      ),
      "Neno lenye maana sawa",
      ["Kifano lina maana sawa."],
    ),
    q1(
      "k5b-mifano-02",
      "foundation",
      "Kinyume ni nini?",
      mcq(
        [
          "Neno lenye maana sawasawa",
          "Neno lenye maana kinyume",
          "Neno la mahali",
          "Neno la wakati",
        ],
        1,
      ),
      "Neno lenye maana kinyume",
      ["Kinyume lina maana kinyume."],
    ),
    q1(
      "k5b-mifano-03",
      "foundation",
      "Ni kifano gani cha “bahati”?",
      mcq(["nasibu", "shaka", "huzuni", "msongo"], 0),
      "nasibu",
      ["Bahati na nasibu ni mifano."],
    ),
    q1(
      "k5b-mifano-04",
      "foundation",
      "Ni kifano gani cha “mara moja”?",
      mcq(["baadaye", "papo hapo", "jioni", "asubuhi"], 1),
      "papo hapo",
      ["Mara moja na papo hapo ni mifano."],
    ),
    q1(
      "k5b-mifano-05",
      "foundation",
      "Ni kinyume gani cha “-kubwa”?",
      mcq(["-refu", "-dogo", "-nzuri", "-fupi"], 1),
      "-dogo",
      ["-kubwa na -dogo ni vitume."],
    ),
    q1(
      "k5b-mifano-06",
      "foundation",
      "Ni kinyume gani cha “-refu”?",
      mcq(["-fupi", "-kubwa", "-mbaya", "-chafu"], 0),
      "-fupi",
      ["-refu na -fupi ni vitume."],
    ),
    q1(
      "k5b-mifano-07",
      "foundation",
      "Ni kinyume gani cha “juu”?",
      mcq(["juu", "chini", "mbele", "katika"], 1),
      "chini",
      ["Juu na chini ni vitume."],
    ),
    q1(
      "k5b-mifano-08",
      "foundation",
      "Ni kifano gani cha “sana”?",
      mcq(["kidogo", "mno", "tafadhali", "polepole"], 1),
      "mno",
      ["Sana na mno ni mifano."],
    ),
    q1(
      "k5b-mifano-09",
      "standard",
      "Ni kifano gani cha “nasibu”?",
      mcq(["bahati", "shaka", "huzuni", "mshangao"], 0),
      "bahati",
      ["Nasibu na bahati ni mifano."],
    ),
    q1(
      "k5b-mifano-10",
      "standard",
      "Ni kifano gani cha “papo hapo”?",
      mcq(["baadaye", "jioni", "mara moja", "asubuhi"], 2),
      "mara moja",
      ["Papo hapo na mara moja ni mifano."],
    ),
    q1(
      "k5b-mifano-11",
      "standard",
      "Ni kinyume gani cha “haraka”?",
      mcq(["wepesi", "polepole", "msumari", "mshindo"], 1),
      "polepole",
      ["Haraka na polepole ni vitume."],
    ),
    q1(
      "k5b-mifano-12",
      "standard",
      "Ni kinyume gani cha “asubuhi”?",
      mcq(["mchana", "jioni", "usiku", "alfajiri"], 1),
      "jioni",
      ["Asubuhi na jioni ni vitume."],
    ),
    q1(
      "k5b-mifano-13",
      "standard",
      "Ni kinyume gani cha “-zuri”?",
      mcq(["-nzuri", "-mbaya", "-kubwa", "-dogo"], 1),
      "-mbaya",
      ["-zuri na -mbaya ni vitume."],
    ),
    q1(
      "k5b-mifano-14",
      "standard",
      "Ni kifano gani cha “mno”?",
      mcq(["kidogo", "sana", "tafadhali", "polepole"], 1),
      "sana",
      ["Mno na sana ni mifano."],
    ),
    q1(
      "k5b-mifano-15",
      "standard",
      "Ni sentensi ipi inatumia “bahati” na “nasibu” kama mifano?",
      mcq(
        [
          "Bahati na nasibu ni maneno yanayofanana.",
          "Bahati ni kinyume cha nasibu.",
          "Nasibu ni neno la mahali.",
          "Bahati ni kinyume cha shaka.",
        ],
        0,
      ),
      "Bahati na nasibu ni maneno yanayofanana.",
      ["Bahati na nasibu ni mifano."],
    ),
    q1(
      "k5b-mifano-16",
      "standard",
      "Ni sentensi ipi inatumia vitume ipasavyo?",
      mcq(
        [
          "-kubwa na -dogo ni vitume.",
          "-kubwa na -nzuri ni vitume.",
          "-kubwa na -refu ni vitume.",
          "-kubwa na -chafu ni vitume.",
        ],
        0,
      ),
      "-kubwa na -dogo ni vitume.",
      ["-kubwa na -dogo ni vitume."],
    ),
    bq({
      key: "k5b-mifano-17",
      difficulty: "standard",
      prompt: "Andika kifano cha “mara moja”.",
      answer: text(["papo hapo", "haraka"]),
      finalAnswer: "Papo hapo",
      steps: [
        [
          "Mara moja inamaanisha tendo linalotokea mara moja tu.",
          "Tafuta neno lenye maana sawa.",
          "M1",
        ],
        [
          "Papo hapo ni kifano cha “mara moja”.",
          "Kunamaanisha mara moja tu.",
          "A1",
        ],
      ],
      notes: ["Kubali “haraka” kama kifano karibu."],
    }),
    q1(
      "k5b-mifano-18",
      "standard",
      "Soma kifungu. Ni kifano gani cha “sana” kilichotumika?",
      mcq(["kidogo", "mno", "polepole", "haraka"], 1),
      "mno",
      ["Sana na mno ni mifano."],
      passage(
        "prose",
        [
          "Amina anapenda sana michezo. Anacheza mno uwanjani kila jioni.",
          "Yeye ni mchezaji hodari.",
        ],
        { title: "Amina mchezaji" },
      ),
    ),
    q1(
      "k5b-mifano-19",
      "advanced",
      "Ni jozi gani ya maneno ni mifano?",
      mcq(
        [
          "bahati na nasibu",
          "bahati na shaka",
          "bahati na huzuni",
          "bahati na msongo",
        ],
        0,
      ),
      "bahati na nasibu",
      ["Bahati na nasibu ni mifano."],
    ),
    q1(
      "k5b-mifano-20",
      "advanced",
      "Ni sentensi ipi inatumia “papo hapo” na “mara moja” kama mifano?",
      mcq(
        [
          "Alikuja mara moja; alikula papo hapo.",
          "Alikuja baadaye; alikula jioni.",
          "Alikuja polepole; alikula polepole.",
          "Alikuja mchana; alikula asubuhi.",
        ],
        0,
      ),
      "Alikuja mara moja; alikula papo hapo.",
      ["Mara moja na papo hapo ni mifano."],
    ),
    q1(
      "k5b-mifano-21",
      "advanced",
      "Ni kinyume gani cha “-mbaya”?",
      mcq(["-zuri", "-kubwa", "-dogo", "-chafu"], 0),
      "-zuri",
      ["-mbaya na -zuri ni vitume."],
    ),
    q1(
      "k5b-mifano-22",
      "advanced",
      "Ni jozi gani ya maneno ni vitume?",
      mcq(
        [
          "asubuhi na jioni",
          "asubuhi na mchana",
          "asubuhi na alfajiri",
          "asubuhi na mchana wa leo",
        ],
        0,
      ),
      "asubuhi na jioni",
      ["Asubuhi na jioni ni vitume."],
    ),
    bq({
      key: "k5b-mifano-23",
      difficulty: "advanced",
      prompt: "Andika kifano cha “bahati”.",
      answer: text(["nasibu", "bahati njema"]),
      finalAnswer: "Nasibu",
      steps: [
        [
          "Bahati inamaanisha bahati njema.",
          "Tafuta neno lenye maana sawa.",
          "M1",
        ],
        ["Nasibu ni kifano cha “bahati”.", "Vinamaanisha kitu kimoja.", "A1"],
      ],
      notes: ["Kubali “bahati njema” kama kifano."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Mazungumzo ya muktadha                                            */
/* ------------------------------------------------------------------ */

const mazungumzo = makeConcept({
  slug: "k5b-mazungumzo",
  title: "Mazungumzo ya muktadha",
  summary:
    "Mazungumzo ni mazungumzo kati ya watu wawili au zaidi. Jifunze kufanya mazungumzo katika muktadha tofauti kama shuleni, sokoni na nyumbani.",
  lesson: {
    objectives: [
      "Kueleza mazungumzo ni nini",
      "Kutambua muktadha wa mazungumzo",
      "Kuandika mazungumzo mafupi kwa muktadha tofauti",
      "Kuwa na adabu katika mazungumzo",
    ],
    explanation: [
      "Mazungumzo ni mazungumzo kati ya watu wawili au zaidi. Kila mazungumzo yana mwanzisho na mwisho. Mwanzisho huwa na salamu na utambulisho: “Habari? Mimi ni Amina.” Mwisho huwa na shukrani au baraka: “Asante sana.”",
      "Muktadha ni mahali au wakati unaoonyesha jinsi mazungumzo yanavyofanywa. Muktadha wa shuleni ni tofauti na sokoni; sokoni ununuzi unahitaji maelekezo na malipo, ilhali shuleni unaanzisha kwa maswali ya masomo. Kila muktadha una lugha yake ya heshima.",
      "Mazungumzo mazuri yanafuata mpangilio: kwanza salamu na utambulisho, kisha maelekezo au mahojiano, hatimaye majibu na shukrani. “Habari? Ninaweza kununua mkate wapi?” “Ndiyo, sokoni.” “Asante.”",
      "Adabu ni muhimu katika mazungumzo. Tumia “tafadhali” unapoomba, “asante” unapopokea na “samahani” unapokosea. Usidondoe maneno makali au kukatiza mzungumzaji mwingine.",
    ],
    keyFacts: [
      {
        title: "Mazungumzo",
        statement: "Mazungumzo kati ya watu wawili au zaidi.",
      },
      {
        title: "Muktadha",
        statement: "Mahali au wakati unaoonyesha mtindo wa mazungumzo.",
      },
      { title: "Mwanzisho", statement: "Salamu na utambulisho." },
      { title: "Mwisho", statement: "Shukrani au baraka." },
    ],
    workedExample: {
      problem: "Tunga mazungumzo mafupi ya sokoni.",
      diagram: mazungumzoMtiririko,
      steps: [
        "Anza na salamu: “Habari?”",
        "Omba maelekezo: “Tafadhali, soko liko wapi?”",
        "Maliza kwa shukrani: “Asante sana.”",
      ],
      answer: "Habari? Tafadhali, soko liko wapi? Asante sana.",
    },
    commonMistakes: [
      "Kukosa salamu au shukrani",
      "Kutumia lugha isiyofaa kwa muktadha",
      "Kukatiza mzungumzaji mwingine",
    ],
    realLifeLink:
      "Unaposonga sokoni, unapouza mboga, unapouliza mwalimu au unapozungumza na rafiki, unatumia mazungumzo ya muktadha.",
    diagrams: [
      mazungumzoMtiririko,
      passage(
        "dialogue",
        [
          "Amina: Habari? Mimi ni Amina.",
          "Mwuzaji: Habari! Karibu.",
          "Amina: Tafadhali, mkate ni bei gani?",
          "Mwuzaji: Mkate ni shilingi kumi.",
          "Amina: Asante sana.",
        ],
        { title: "Mazungumzo sokoni" },
      ),
      img(
        LANG_IMG.market,
        "Soko la asubuhi",
        "Mazungumzo ya sokoni yanahitaji adabu.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mazungumzo",
      statement: "Mazungumzo ni mazungumzo kati ya watu wawili au zaidi.",
    },
    {
      kind: "convention",
      title: "Muktadha",
      statement: "Muktadha huamua mtindo na lugha ya mazungumzo.",
    },
  ],
  questions: [
    q1(
      "k5b-mazungumzo-01",
      "foundation",
      "Mazungumzo ni nini?",
      mcq(
        [
          "Mazungumzo kati ya watu wawili au zaidi",
          "Kitabu cha kusoma",
          "Swali la mtihani",
          "Kifungu cha habari",
        ],
        0,
      ),
      "Mazungumzo kati ya watu wawili au zaidi",
      ["Mazungumzo ni mazungumzo."],
    ),
    q1(
      "k5b-mazungumzo-02",
      "foundation",
      "Muktadha ni nini?",
      mcq(
        [
          "Mahali au wakati unaoonyesha mtindo wa mazungumzo",
          "Jina la mzungumzaji",
          "Maneno ya shukrani",
          "Muda wa mazungumzo",
        ],
        0,
      ),
      "Mahali au wakati unaoonyesha mtindo wa mazungumzo",
      ["Muktadha ni mahali au wakati."],
    ),
    q1(
      "k5b-mazungumzo-03",
      "foundation",
      "Ni kipengele gani kinachoanza mazungumzo?",
      mcq(["Salamu na utambulisho", "Malipo", "Shukrani", "Baraka"], 0),
      "Salamu na utambulisho",
      ["Salamu huanza mazungumzo."],
    ),
    q1(
      "k5b-mazungumzo-04",
      "foundation",
      "Ni kipengele gani kinachomaliza mazungumzo?",
      mcq(["Salamu", "Utambulisho", "Shukrani au baraka", "Mada"], 2),
      "Shukrani au baraka",
      ["Shukrani huanza mwisho."],
    ),
    q1(
      "k5b-mazungumzo-05",
      "foundation",
      "Muktadha wa “soko” ni lipi?",
      mcq(["Shuleni", "Sokoni", "Hospitalini", "Nyumbani"], 1),
      "Sokoni",
      ["Soko ni muktadha wa sokoni."],
    ),
    q1(
      "k5b-mazungumzo-06",
      "foundation",
      "Ni sentensi ipi ni salamu?",
      mcq(["Habari?", "Asante sana.", "Tafadhali.", "Samahani."], 0),
      "Habari?",
      ["Habari ni salamu."],
    ),
    q1(
      "k5b-mazungumzo-07",
      "foundation",
      "Ni sentensi ipi ni shukrani?",
      mcq(["Habari?", "Asante sana.", "Samahani.", "Tafadhali."], 1),
      "Asante sana.",
      ["Asante ni shukrani."],
    ),
    q1(
      "k5b-mazungumzo-08",
      "foundation",
      "Ni sentensi ipi ni kuomba?",
      mcq(["Habari?", "Asante.", "Tafadhali.", "Pole."], 2),
      "Tafadhali.",
      ["Tafadhali ni kuomba."],
    ),
    q1(
      "k5b-mazungumzo-09",
      "standard",
      "Ni sentensi ipi ni mazungumzo sahihi ya sokoni?",
      mcq(
        [
          "Habari? Tafadhali, mkate ni bei gani? Asante.",
          "Habari? Mimi ni Amina. Asante.",
          "Samahani. Habari? Asante.",
          "Asante. Habari? Tafadhali.",
        ],
        0,
      ),
      "Habari? Tafadhali, mkate ni bei gani? Asante.",
      ["Hii inatumia salamu, kuomba na shukrani."],
    ),
    q1(
      "k5b-mazungumzo-10",
      "standard",
      "Ni sentensi ipi ni mazungumzo sahihi ya shuleni?",
      mcq(
        [
          "Habari? Somo la Kiswahili ni ipi leo? Asante.",
          "Habari? Mkate ni bei gani? Asante.",
          "Asante. Samahani.",
          "Tafadhali. Habari?",
        ],
        0,
      ),
      "Habari? Somo la Kiswahili ni ipi leo? Asante.",
      ["Hii inatumia salamu, swali la somo na shukrani."],
    ),
    q1(
      "k5b-mazungumzo-11",
      "standard",
      "Ni sentensi ipi ni mazungumzo sahihi ya nyumbani?",
      mcq(
        [
          "Habari? Nikusaidie vipi? Asante.",
          "Habari? Mkate ni bei gani? Asante.",
          "Samahani. Habari? Asante.",
          "Asante. Tafadhali.",
        ],
        0,
      ),
      "Habari? Nikusaidie vipi? Asante.",
      ["Hii inatumia salamu, ombi la msaada na shukrani."],
    ),
    q1(
      "k5b-mazungumzo-12",
      "standard",
      "Soma mazungumzo. Nini kilichofanywa kwanza?",
      mcq(["Salamu", "Shukrani", "Maelekezo", "Malipo"], 0),
      "Salamu",
      ["Mazungumzo huanza na salamu."],
      passage(
        "dialogue",
        [
          "Amina: Habari?",
          "Mwuzaji: Habari! Karibu.",
          "Amina: Tafadhali, mkate ni bei gani?",
          "Mwuzaji: Mkate ni shilingi kumi.",
          "Amina: Asante sana.",
        ],
        { title: "Mazungumzo sokoni" },
      ),
    ),
    q1(
      "k5b-mazungumzo-13",
      "standard",
      "Soma mazungumzo. Nini kilichofanywa mwisho?",
      mcq(["Salamu", "Utambulisho", "Shukrani", "Maelekezo"], 2),
      "Shukrani",
      ["Shukrani huanza mwisho."],
      passage(
        "dialogue",
        [
          "Amina: Habari?",
          "Mwuzaji: Habari! Karibu.",
          "Amina: Tafadhali, mkate ni bei gani?",
          "Mwuzaji: Mkate ni shilingi kumi.",
          "Amina: Asante sana.",
        ],
        { title: "Mazungumzo sokoni" },
      ),
    ),
    q1(
      "k5b-mazungumzo-14",
      "standard",
      "Ni sentensi ipi ni “tafadhali” katika mazungumzo?",
      mcq(["Habari?", "Asante.", "Tafadhali.", "Samahani."], 2),
      "Tafadhali.",
      ["Tafadhali ni kuomba."],
    ),
    q1(
      "k5b-mazungumzo-15",
      "standard",
      "Ni sentensi ipi ni “samahani” katika mazungumzo?",
      mcq(["Habari?", "Asante.", "Tafadhali.", "Samahani."], 3),
      "Samahani.",
      ["Samahani ni kuomba msamaha."],
    ),
    bq({
      key: "k5b-mazungumzo-16",
      difficulty: "standard",
      prompt: "Tunga mazungumzo mafupi ya sokoni.",
      answer: text([
        "Habari? Tafadhali, mkate ni bei gani? Asante.",
        "Habari? Tafadhali, soko liko wapi? Asante.",
        "Habari? Tafadhali, bei ya mboga ni gani? Asante.",
      ]),
      finalAnswer: "Habari? Tafadhali, mkate ni bei gani? Asante.",
      steps: [
        [
          "Anza na salamu na utambulisho.",
          "Mazungumzo huanza na “Habari?”",
          "M1",
        ],
        [
          "Omba maelekezo au maelezo na maliza kwa shukrani.",
          "Tumia “tafadhali” na “asante”.",
          "A1",
        ],
      ],
      notes: ["Kubali mazungumzo mengine sahihi ya sokoni."],
    }),
    q1(
      "k5b-mazungumzo-17",
      "standard",
      "Ni sentensi ipi ni mazungumzo sahihi ya hospitali?",
      mcq(
        [
          "Habari? Daktari, aomba msaada. Asante.",
          "Habari? Mkate ni bei gani? Asante.",
          "Asante. Samahani.",
          "Tafadhali. Habari?",
        ],
        0,
      ),
      "Habari? Daktari, aomba msaada. Asante.",
      ["Hii inatumia salamu, ombi la msaada na shukrani."],
    ),
    q1(
      "k5b-mazungumzo-18",
      "advanced",
      "Soma mazungumzo. Muktadha ni upi?",
      mcq(["Sokoni", "Shuleni", "Hospitalini", "Nyumbani"], 0),
      "Sokoni",
      ["Mazungumzo ni ya sokoni."],
      passage(
        "dialogue",
        [
          "Amina: Habari?",
          "Mwuzaji: Habari! Karibu.",
          "Amina: Tafadhali, mkate ni bei gani?",
          "Mwuzaji: Mkate ni shilingi kumi.",
          "Amina: Asante sana.",
        ],
        { title: "Mazungumzo sokoni" },
      ),
    ),
    q1(
      "k5b-mazungumzo-19",
      "advanced",
      "Ni sentensi ipi inatumia adabu ipasavyo katika mazungumzo?",
      mcq(
        [
          "Habari? Tafadhali, nitakuja kesho. Asante.",
          "Habari? Mimi ni Amina. Asante.",
          "Samahani. Habari? Asante.",
          "Asante. Habari? Tafadhali.",
        ],
        0,
      ),
      "Habari? Tafadhali, nitakuja kesho. Asante.",
      ["Hii inatumia salamu, kuomba na shukrani."],
    ),
    q1(
      "k5b-mazungumzo-20",
      "advanced",
      "Ni sentensi ipi ni mazungumzo sahihi ya sherehe?",
      mcq(
        [
          "Habari? Karibu kwenye sherehe. Asante.",
          "Habari? Mkate ni bei gani? Asante.",
          "Samahani. Habari? Asante.",
          "Asante. Tafadhali.",
        ],
        0,
      ),
      "Habari? Karibu kwenye sherehe. Asante.",
      ["Hii inatumia salamu, karibisho na shukrani."],
    ),
    bq({
      key: "k5b-mazungumzo-21",
      difficulty: "advanced",
      prompt:
        "Tunga mazungumzo mafupi ya shuleni kati ya mwanafunzi na mwalimu.",
      answer: text([
        "Habari mwalimu? Somo ni ipi leo? Asante.",
        "Habari mwalimu? Ninaweza kuuliza swali? Asante.",
        "Habari mwalimu? Ninaomba msaada. Asante.",
      ]),
      finalAnswer: "Habari mwalimu? Somo ni ipi leo? Asante.",
      steps: [
        [
          "Anza na salamu na utambulisho.",
          "Mazungumzo huanza na “Habari mwalimu?”",
          "M1",
        ],
        [
          "Omba maelekezo au msaada na maliza kwa shukrani.",
          "Tumia “tafadhali” na “asante”.",
          "A1",
        ],
      ],
      notes: ["Kubali mazungumzo mengine sahihi ya shuleni."],
    }),
    q1(
      "k5b-mazungumzo-22",
      "advanced",
      "Ni sentensi ipi inatumia “samahani” ipasavyo?",
      mcq(
        [
          "Samahani, nilichelewa. Asante.",
          "Habari? Samahani ni nani? Asante.",
          "Tafadhali. Habari? Asante.",
          "Asante. Habari? Tafadhali.",
        ],
        0,
      ),
      "Samahani, nilichelewa. Asante.",
      ["Samahani hutumika kuomba msamaha."],
    ),
    q1(
      "k5b-mazungumzo-23",
      "advanced",
      "Soma mazungumzo. Muktadha ni upi?",
      mcq(["Sokoni", "Shuleni", "Hospitalini", "Nyumbani"], 1),
      "Shuleni",
      ["Mazungumzo ni ya shuleni."],
      passage(
        "dialogue",
        [
          "Mwanafunzi: Habari mwalimu?",
          "Mwalimu: Habari! Karibu.",
          "Mwanafunzi: Somo la leo ni lipi?",
          "Mwalimu: Somo la leo ni Kiswahili.",
          "Mwanafunzi: Asante sana.",
        ],
        { title: "Mazungumzo shuleni" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili5ExpandB: StrandSeed = {
  slug: "maneno-na-mazungumzo",
  title: "Maneno na Mazungumzo",
  subStrands: [
    {
      slug: "sarufi-ya-maendelezo",
      title: "Sarufi ya Maendelezo",
      description: "Viwakilishi na kauli ya kutendwa.",
      concepts: [viwakilishi, kutendwa],
    },
    {
      slug: "maneno-na-mifano",
      title: "Maneno na Mifano",
      description: "Mifano na vitume vya maneno na mazungumzo ya muktadha.",
      concepts: [mifano, mazungumzo],
    },
  ],
};
