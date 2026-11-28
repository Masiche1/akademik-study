import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  ngeliSim,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 5 — expansion strand A.
 * Covers NEW topics not in the existing strands:
 * ngeli ya KI-VI, ngeli ya A-WA, nyakati chanya za vitenzi
 * na vivumishi (vya sifa).
 * Question keys are prefixed "k5a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const kiViJedwali = table(
  ["Kipengele", "Umoja", "Wingi"],
  [
    ["Kiambishi cha nomino", "ki- / ch-", "vi- / vy-"],
    ["Kitenzi", "ki-", "vi-"],
    ["Kimilikishi", "changu", "vyangu"],
    ["Kivumishi", "kizuri", "vizuri"],
    ["Mfano", "kitabu kizuri", "vitabu vizuri"],
  ],
  "Ngeli ya KI-VI",
);

const aWaJedwali = table(
  ["Kipengele", "Umoja", "Wingi"],
  [
    ["Kiambishi cha nomino", "m- / mw-", "wa-"],
    ["Kitenzi", "a-", "wa-"],
    ["Kimilikishi", "wangu", "wangu"],
    ["Kivumishi", "mzuri", "wazuri"],
    ["Mfano", "mtoto mzuri", "watoto wazuri"],
  ],
  "Ngeli ya A-WA",
);

const nyakatiJedwali = table(
  ["Wakati", "Kiambishi cha wakati", "Maneno ya wakati", "Mfano"],
  [
    ["Uliyopita", "-li-", "jana, jana usiku", "Nilikuja jana."],
    ["Uliopo", "-na-", "sasa, leo", "Ninakuja sasa."],
    ["Ujao", "-ta-", "kesho, wiki ijayo", "Nitakuja kesho."],
    ["Timilifu", "-me-", "tayari, tayari", "Nimefika tayari."],
  ],
  "Nyakati za vitenzi",
);

const muundoKitenzi = flow(
  "Muundo wa kitenzi",
  [
    [
      "Kiambishi cha mtendaji",
      "Huonyesha nani anatenda: ni-, u-, a-, tu-, wa-.",
      "people",
    ],
    [
      "Kiambishi cha wakati",
      "Huonyesha wakati: -li-, -na-, -ta- au -me-.",
      "timer",
    ],
    ["Shina la kitenzi", "Kitendo kinachofanywa, kwa mfano -enda.", "hand"],
    [
      "Kiambishi cha mwisho",
      "-a, -i au -e hutofautisha umoja na wingi.",
      "check",
    ],
  ],
  { caption: "Sehemu nne za kitenzi." },
);

const kivumishiJedwali = table(
  ["Ngeli", "Umoja", "Wingi"],
  [
    ["A-WA", "mzuri", "wazuri"],
    ["KI-VI", "kizuri", "vizuri"],
    ["LI-YA", "zuri", "mazuri"],
    ["U-I", "mzuri", "mizuri"],
  ],
  "Upatanisho wa kivumishi -zuri",
);

const kivumishiRefu = table(
  ["Ngeli", "-zuri", "-refu", "-chafu", "-kubwa"],
  [
    ["A-WA", "mzuri", "mrefu", "mchafu", "mkubwa"],
    ["KI-VI", "kizuri", "kirefu", "kichafu", "kikubwa"],
    ["LI-YA", "zuri", "refu", "chafu", "kubwa"],
    ["U-I", "mzuri", "mrefu", "mchafu", "mkubwa"],
  ],
  "Vivumishi vya sifa",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Ngeli za Ziada                                        */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* 1. Ngeli ya KI-VI                                                   */
/* ------------------------------------------------------------------ */

const kiVi = makeConcept({
  slug: "k5a-ngeli-ki-vi",
  title: "Ngeli ya KI-VI",
  summary:
    "Ngeli ya KI-VI ina nomino za vitu vingi. Jifunze umoja na wingi wake na jinsi maneno mengine yanavyopatana nayo.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya KI-VI",
      "Kuandika umoja na wingi wa nomino za KI-VI",
      "Kupatanisha KI-VI na vivumishi, kimilikishi na vitenzi",
    ],
    explanation: [
      "Ngeli ya KI-VI ina nomino za vitu kama kitabu, kiti, kisu, chumba na kiatu. Njia ya kutambua KI-VI ni kwamba nomino za umoja huanza na ki- au ch- (kitabu, chumba) na za wingi huanza na vi- au vy- (vitabu, vyumba).",
      "Wingi wa KI-VI hubadilisha kiambishi cha mwanzoni na kuweka vya- badala yake. Kitabu huwa vitabu, kiti huwa viti, kisu huwa visu, chumba huwa vyumba na kiatu huwa vyatu. Kumbuka kuwa KI-VI ni ngeli ya vitu vidogo na vyombo; watu hawako hapa.",
      "Upatanisho ni muhimu. Kitenzi cha KI-VI umoja huanza na ki- na cha wingi huanza na vi-: Kitabu kizuri kimeanguka; Vitabu vizuri vimeanguka. Kimilikishi ni changu katika umoja na vyangu katika wingi: Kitabu changu, vitabu vyangu.",
      "Unaposema “Vitabu vyangu vizuri vimeanguka sakafuni” unatumia KI-VI ipasavyo. Tumia kichezeo cha ngeli hapa chini kuona sentensi ikibadilika kutoka umoja hadi wingi.",
    ],
    keyFacts: [
      { title: "Umoja", statement: "Hupatana na ki- au ch-: kitabu, chumba." },
      { title: "Wingi", statement: "Hupatana na vi- au vy-: vitabu, vyumba." },
      { title: "Kitenzi", statement: "Umoja huanza na ki-, wingi na vi-." },
      {
        title: "Kimilikishi",
        statement: "Changu katika umoja, vyangu katika wingi.",
      },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Kitabu changu kizuri kimeanguka.”",
      diagram: ngeliSim("KI-VI", "umoja"),
      steps: [
        "Kitabu iko katika KI-VI. Wingi wake ni vitabu.",
        "Kimilikishi cha wingi ni vyangu, kivumishi ni vizuri na kitenzi huanza na vi-.",
      ],
      answer: "Vitabu vyangu vizuri vimeanguka.",
    },
    commonMistakes: [
      "Kuandika “vitabu vyangu” badala ya “vitabu vyangu” lakini kutumia “limeanguka”",
      "Kuchanganya KI-VI na LI-YA, kwa mfano “kitabu limeanguka”",
      "Kuwa na shida na chumba na vyumba",
    ],
    realLifeLink:
      "Darasani unaposema “Vitabu vyetu vizuri vimepotea” au “Viti vyote vimevunjika”, unatumia ngeli ya KI-VI.",
    diagrams: [
      kiViJedwali,
      ngeliSim("KI-VI", "umoja"),
      ngeliSim("KI-VI", "wingi"),
      img(
        LANG_IMG.library,
        "Maktaba yenye vitabu na viti",
        "Vitabu na viti ni nomino za KI-VI.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "KI-VI",
      statement:
        "Ngeli ya KI-VI ina nomino zinazopatana na ki- au ch- katika umoja na vi- au vy- katika wingi.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kitenzi cha umoja huanza na ki-: kimeanguka. Kitenzi cha wingi huanza na vi-: vimeanguka.",
    },
  ],
  questions: [
    q1(
      "k5a-kivi-01",
      "foundation",
      "Nomino “kitabu” iko katika ngeli gani?",
      mcq(["LI-YA", "KI-VI", "U-I", "A-WA"], 1),
      "KI-VI",
      ["Kitabu ni KI-VI; wingi wake ni vitabu."],
    ),
    q1(
      "k5a-kivi-02",
      "foundation",
      "Wingi wa “kiti” ni upi?",
      mcq(["vyiti", "viti", "miti", "yiti"], 1),
      "viti",
      ["Kiti ni KI-VI; wingi wake ni viti."],
    ),
    q1(
      "k5a-kivi-03",
      "foundation",
      "Wingi wa “kisu” ni upi?",
      mcq(["visu", "misu", "yisu", "kisu"], 0),
      "visu",
      ["Kisu ni KI-VI; wingi wake ni visu."],
    ),
    q1(
      "k5a-kivi-04",
      "foundation",
      "Wingi wa “chumba” ni upi?",
      mcq(["vichumba", "vyumba", "machumba", "yumba"], 1),
      "vyumba",
      ["Chumba ni KI-VI; wingi wake ni vyumba."],
    ),
    q1(
      "k5a-kivi-05",
      "foundation",
      "Ni nomino ipi iko katika ngeli ya KI-VI?",
      mcq(["mtoto", "kitabu", "mti", "embe"], 1),
      "kitabu",
      ["Kitabu ni KI-VI; mtoto ni A-WA, mti ni U-I na embe ni LI-YA."],
    ),
    q1(
      "k5a-kivi-06",
      "foundation",
      "Wingi wa “kiatu” ni upi?",
      mcq(["viatu", "vyatu", "miatu", "yatu"], 1),
      "vyatu",
      ["Kiatu ni KI-VI; wingi wake ni vyatu."],
    ),
    q1(
      "k5a-kivi-07",
      "foundation",
      "Kamilisha: “Kitabu ___ kimeanguka sakafuni.” (changu)",
      mcq(["changu", "vyangu", "langu", "yangu"], 0),
      "changu",
      ["Kitabu ni KI-VI umoja; kimilikishi chake ni changu."],
    ),
    q1(
      "k5a-kivi-08",
      "foundation",
      "Kamilisha: “Vitabu ___ vimeanguka sakafuni.” (changu)",
      mcq(["changu", "vyangu", "langu", "yangu"], 1),
      "vyangu",
      ["Vitabu ni KI-VI wingi; kimilikishi chake ni vyangu."],
    ),
    q1(
      "k5a-kivi-09",
      "foundation",
      "Kamilisha: “Kitabu ___ kimejaa michoro.” (-zuri)",
      mcq(["zuri", "kizuri", "mzuri", "uzuri"], 1),
      "kizuri",
      ["KI-VI umoja hutumia kivumishi ki-: kizuri."],
    ),
    q1(
      "k5a-kivi-10",
      "foundation",
      "Kamilisha: “Vitabu ___ vimejaa michoro.” (-zuri)",
      mcq(["zuri", "vizuri", "mazuri", "mizuri"], 1),
      "vizuri",
      ["KI-VI wingi hutumia kivumishi vi-: vizuri."],
    ),
    q1(
      "k5a-kivi-11",
      "foundation",
      "Kamilisha: “Kitabu ___ sakafuni.” (imeanguka)",
      mcq(["imeanguka", "kimeanguka", "limeanguka", "vimeanguka"], 1),
      "kimeanguka",
      ["KI-VI umoja hutumia kitenzi kilicho na ki-: kimeanguka."],
    ),
    q1(
      "k5a-kivi-12",
      "foundation",
      "Kamilisha: “Vitabu ___ sakafuni.” (imeanguka)",
      mcq(["imeanguka", "kimeanguka", "limeanguka", "vimeanguka"], 3),
      "vimeanguka",
      ["KI-VI wingi hutumia kitenzi kilicho na vi-: vimeanguka."],
    ),
    q1(
      "k5a-kivi-13",
      "standard",
      "Ni sentensi ipi iko sahihi?",
      mcq(
        [
          "Vitabu vyangu vizuri vimeanguka.",
          "Vitabu vyangu kizuri limeanguka.",
          "Vitabu changu vizuri vimeanguka.",
          "Vitabu vyangu vizuri limeanguka.",
        ],
        0,
      ),
      "Vitabu vyangu vizuri vimeanguka.",
      ["Wingi wa KI-VI hupatana na vyangu, vizuri na vimeanguka."],
    ),
    q1(
      "k5a-kivi-14",
      "standard",
      "Wingi wa “kijiko” ni upi?",
      mcq(["vyijiko", "vijiko", "mijiko", "yijiko"], 1),
      "vijiko",
      ["Kijiko ni KI-VI; wingi wake ni vijiko."],
    ),
    q1(
      "k5a-kivi-15",
      "standard",
      "Kamilisha: “Chumba ___ kimejaa vitanda.” (-kubwa)",
      mcq(["kubwa", "kikubwa", "mkubwa", "ukubwa"], 1),
      "kikubwa",
      ["KI-VI umoja hutumia kivumishi ki-: kikubwa."],
    ),
    q1(
      "k5a-kivi-16",
      "standard",
      "Kamilisha: “Vyumba ___ vimejaa vitanda.” (-kubwa)",
      mcq(["kubwa", "kikubwa", "vikubwa", "makubwa"], 2),
      "vikubwa",
      ["KI-VI wingi hutumia kivumishi vi-: vikubwa."],
    ),
    q1(
      "k5a-kivi-17",
      "standard",
      "Ni nomino ipi iko katika ngeli ya KI-VI?",
      mcq(["kisu", "embe", "mti", "mtoto"], 0),
      "kisu",
      ["Kisu ni KI-VI; embe ni LI-YA, mti ni U-I na mtoto ni A-WA."],
    ),
    q1(
      "k5a-kivi-18",
      "standard",
      "Kamilisha: “Kisu ___ kirefu.” (-refu)",
      mcq(["refu", "kirefu", "mrefu", "irefu"], 1),
      "kirefu",
      ["KI-VI umoja hutumia kivumishi ki-: kirefu."],
    ),
    q1(
      "k5a-kivi-19",
      "standard",
      "Kamilisha: “Visu ___ virefu.” (-refu)",
      mcq(["refu", "kirefu", "virefu", "mirefu"], 2),
      "virefu",
      ["KI-VI wingi hutumia kivumishi vi-: virefu."],
    ),
    bq({
      key: "k5a-kivi-20",
      difficulty: "standard",
      prompt:
        "Badilisha sentensi hii kuwa ya wingi: “Kitabu changu kizuri kimeanguka.”",
      answer: text([
        "Vitabu vyangu vizuri vimeanguka",
        "Vitabu vyangu vizuri vimeanguka sakafuni",
      ]),
      finalAnswer: "Vitabu vyangu vizuri vimeanguka.",
      steps: [
        [
          "Kitabu liko katika KI-VI; wingi wake ni vitabu.",
          "Badilisha nomino, kimilikishi, kivumishi na kitenzi.",
          "M1",
        ],
        [
          "Vitabu vyangu vizuri vimeanguka.",
          "Upatanisho ni sahihi kwa KI-VI wingi.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za KI-VI wingi."],
    }),
    q1(
      "k5a-kivi-21",
      "standard",
      "Maneno yakipangwa vizuri, sentensi sahihi ni ipi?",
      mcq(
        [
          "Vitabu vyangu vizuri vimeanguka.",
          "Vitabu vyangu vizuri limeanguka.",
          "Vitabu changu vizuri vimeanguka.",
          "Vitabu vyangu kizuri vimeanguka.",
        ],
        0,
      ),
      "Vitabu vyangu vizuri vimeanguka.",
      ["Wingi wa KI-VI hutumia vyangu, vizuri na vimeanguka."],
      sentenceSim(["Vitabu", "vyangu", "vizuri", "vimeanguka."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k5a-kivi-22",
      "standard",
      "Soma kifungu. Nomino “kisu” na “kitabu” ziko katika ngeli gani?",
      mcq(["KI-VI", "LI-YA", "U-I", "A-WA"], 0),
      "KI-VI",
      ["Kisu na kitabu ni nomino za KI-VI."],
      passage(
        "prose",
        [
          "Kitabu changu kizuri kimeanguka sakafuni. Kisu changu kikali kimevunjika mguuni.",
          "Vyombo vyangu vidogo vimechafuka na wahudumu wataja safisha vyote.",
        ],
        { title: "Vyombo vyangu" },
      ),
    ),
    q1(
      "k5a-kivi-23",
      "standard",
      "Kamilisha: “Kiti ___ kimevunjika mguuni.” (imevunjika)",
      mcq(["limevunjika", "kimevunjika", "imevunjika", "vimevunjika"], 1),
      "kimevunjika",
      ["KI-VI umoja hutumia kitenzi kilicho na ki-."],
    ),
    q1(
      "k5a-kivi-24",
      "standard",
      "Kamilisha: “Viti ___ vimevunjika mguuni.” (imevunjika)",
      mcq(["limevunjika", "kimevunjika", "imevunjika", "vimevunjika"], 3),
      "vimevunjika",
      ["KI-VI wingi hutumia kitenzi kilicho na vi-."],
    ),
    q1(
      "k5a-kivi-25",
      "advanced",
      "Ni nomino ipi iko katika ngeli ya KI-VI?",
      mcq(["vyumba", "mawe", "miti", "wadogo"], 0),
      "vyumba",
      [
        "Vyumba ni wingi wa KI-VI; mawe ni LI-YA, miti ni U-I na wadogo ni A-WA.",
      ],
    ),
    q1(
      "k5a-kivi-26",
      "advanced",
      "Ni sentensi ipi inatumia KI-VI ipasavyo?",
      mcq(
        [
          "Kitabu changu kizuri kimeanguka.",
          "Kitabu langu kizuri kimeanguka.",
          "Kitabu changu kizuri limeanguka.",
          "Kitabu changu kizuri vimeanguka.",
        ],
        0,
      ),
      "Kitabu changu kizuri kimeanguka.",
      ["KI-VI umoja hupatana na changu, kizuri na kimeanguka."],
    ),
    q1(
      "k5a-kivi-27",
      "advanced",
      "Tazama kichezeo cha ngeli. Nomino za KI-VI hupatana na nini kwenye kitenzi?",
      mcq(["ki-", "vi-", "li-", "ya-"], 1),
      "vi-",
      ["KI-VI wingi hutumia kitenzi kilicho na vi-."],
      ngeliSim("KI-VI", "wingi"),
    ),
    bq({
      key: "k5a-kivi-28",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja kwa KI-VI wingi na kivumishi -zuri.",
      answer: text([
        "Vitabu vyangu vizuri vimepotea",
        "Viti vyetu vizuri vimevunjika",
        "Vyombo vyangu vizuri vimechafuka",
      ]),
      finalAnswer: "Vitabu vyangu vizuri vimepotea.",
      steps: [
        [
          "Tumia nomino ya KI-VI wingi kama vitabu, viti au vyumba.",
          "Badilisha nomino kuwa wingi wa KI-VI.",
          "M1",
        ],
        [
          "Sentensi inatumia vyangu, vizuri na kiambishi cha wingi.",
          "Upatanisho ni sahihi kwa KI-VI.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za KI-VI."],
    }),
    q1(
      "k5a-kivi-29",
      "advanced",
      "Kamilisha: “Vijiko ___ vidogo.” (-dogo)",
      mcq(["kidogo", "vidogo", "mdogo", "ndogo"], 1),
      "vidogo",
      ["KI-VI wingi hutumia kivumishi vi-: vidogo."],
    ),
    q1(
      "k5a-kivi-30",
      "advanced",
      "Ni sentensi ipi inatumia KI-VI ipasavyo?",
      mcq(
        [
          "Chumba changu kikubwa kimejaa watu.",
          "Chumba changu kikubwa limejaa watu.",
          "Chumba changu kikubwa vimejaa watu.",
          "Chumba langu kikubwa kimejaa watu.",
        ],
        0,
      ),
      "Chumba changu kikubwa kimejaa watu.",
      ["KI-VI umoja hupatana na changu, kikubwa na kimejaa."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ngeli ya A-WA                                                    */
/* ------------------------------------------------------------------ */

const aWa = makeConcept({
  slug: "k5a-ngeli-a-wa",
  title: "Ngeli ya A-WA",
  summary:
    "Ngeli ya A-WA ina nomino za watu. Jifunze umoja na wingi wake na jinsi maneno mengine yanavyopatana nayo.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya A-WA",
      "Kuandika umoja na wingi wa nomino za A-WA",
      "Kupatanisha A-WA na vivumishi, kimilikishi na vitenzi",
    ],
    explanation: [
      "Ngeli ya A-WA ina nomino za watu: mtoto, mtu, mwalimu, mgeni, ndugu, kiongozi na mpwa. Njia ya kutambua A-WA ni kwamba nomino za umoja huanza na m- au mw- na za wingi huanza na wa-.",
      "Wingi wa A-WA hubadilisha kiambishi cha mwanzoni. Mtoto huwa watoto, mtu huwa watu, mwalimu huwa walimu, mgeni huwa wageni, ndugu huwa wadugu na kiongozi huwa wakiongozi. Kumbuka kuwa “mtu” huwa “watu” na si “watoto”.",
      "Upatanisho ni muhimu. Kitenzi cha A-WA umoja huanza na a- na cha wingi huanza na wa-: Mtoto ametoka; Watoto wametoka. Kimilikishi ni wangu katika umoja na pia wangu katika wingi: Mtoto wangu, watoto wangu. Vivumishi ni mzuri katika umoja na wazuri katika wingi.",
      "Unaposema “Watoto wangu wazuri wanacheza” unatumia A-WA ipasavyo. Tumia kichezeo cha ngeli hapa chini kuona sentensi ikibadilika kutoka umoja hadi wingi.",
    ],
    keyFacts: [
      { title: "Umoja", statement: "Hupatana na m- au mw-: mtoto, mwalimu." },
      { title: "Wingi", statement: "Hupatana na wa-: watoto, walimu." },
      { title: "Kitenzi", statement: "Umoja huanza na a-, wingi na wa-." },
      { title: "Kimilikishi", statement: "Wangu katika umoja na wingi." },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Mwalimu wangu mrefu ametoka.”",
      diagram: ngeliSim("A-WA", "umoja"),
      steps: [
        "Mwalimu iko katika A-WA. Wingi wake ni walimu.",
        "Kimilikishi hubaki wangu, kivumishi ni warefu na kitenzi huanza na wa-.",
      ],
      answer: "Walimu wangu warefu wametoka.",
    },
    commonMistakes: [
      "Kuandika “watoto vyangu” badala ya “watoto wangu”",
      "Kuchanganya A-WA na KI-VI, kwa mfano “mtoto kimeanguka”",
      "Kusahau kuwa “mtu” huwa “watu”",
    ],
    realLifeLink:
      "Nyumbani unaposema “Watoto wangu wazuri wanasaidia” au “Wageni wetu wamefika”, unatumia ngeli ya A-WA.",
    diagrams: [
      aWaJedwali,
      ngeliSim("A-WA", "umoja"),
      ngeliSim("A-WA", "wingi"),
      img(
        LANG_IMG.familyStory,
        "Familia inasimulia hadithi",
        "Watoto na wazazi ni nomino za A-WA.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "A-WA",
      statement:
        "Ngeli ya A-WA ina nomino za watu zinazopatana na m- au mw- katika umoja na wa- katika wingi.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kitenzi cha umoja huanza na a-: ametoka. Kitenzi cha wingi huanza na wa-: wametoka.",
    },
  ],
  questions: [
    q1(
      "k5a-awa-01",
      "foundation",
      "Wingi wa “mtoto” ni upi?",
      mcq(["watoto", "voto", "moto", "yoto"], 0),
      "watoto",
      ["Mtoto ni A-WA; wingi wake ni watoto."],
    ),
    q1(
      "k5a-awa-02",
      "foundation",
      "Wingi wa “mwalimu” ni upi?",
      mcq(["walimu", "wavimu", "malimu", "ywalimu"], 0),
      "walimu",
      ["Mwalimu ni A-WA; wingi wake ni walimu."],
    ),
    q1(
      "k5a-awa-03",
      "foundation",
      "Wingi wa “mgeni” ni upi?",
      mcq(["wageni", "vagani", "magini", "yeni"], 0),
      "wageni",
      ["Mgeni ni A-WA; wingi wake ni wageni."],
    ),
    q1(
      "k5a-awa-04",
      "foundation",
      "Ni nomino ipi iko katika ngeli ya A-WA?",
      mcq(["mti", "mtoto", "kitabu", "embe"], 1),
      "mtoto",
      ["Mtoto ni A-WA; mti ni U-I, kitabu ni KI-VI na embe ni LI-YA."],
    ),
    q1(
      "k5a-awa-05",
      "foundation",
      "Wingi wa “ndugu” ni upi?",
      mcq(["wadugu", "vadugu", "madugu", "yadugu"], 0),
      "wadugu",
      ["Ndugu ni A-WA; wingi wake ni wadugu."],
    ),
    q1(
      "k5a-awa-06",
      "foundation",
      "Kamilisha: “Mtoto ___ anacheza mpira.” (wangu)",
      mcq(["wangu", "changu", "langu", "yangu"], 0),
      "wangu",
      ["Mtoto ni A-WA; kimilikishi chake ni wangu."],
    ),
    q1(
      "k5a-awa-07",
      "foundation",
      "Kamilisha: “Watoto ___ wanacheza mpira.” (wangu)",
      mcq(["wangu", "changu", "vyangu", "langu"], 0),
      "wangu",
      ["Watoto ni A-WA wingi; kimilikishi hubaki wangu."],
    ),
    q1(
      "k5a-awa-08",
      "foundation",
      "Kamilisha: “Mtoto ___ ni mzuri.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "uzuri"], 1),
      "mzuri",
      ["A-WA umoja hutumia kivumishi m-: mzuri."],
    ),
    q1(
      "k5a-awa-09",
      "foundation",
      "Kamilisha: “Watoto ___ ni wazuri.” (-refu)",
      mcq(["mrefu", "warefu", "kirefu", "refu"], 1),
      "warefu",
      ["A-WA wingi hutumia kivumishi wa-: warefu."],
    ),
    q1(
      "k5a-awa-10",
      "foundation",
      "Kamilisha: “Mtoto ___ shuleni.” (anaenda)",
      mcq(["anaenda", "wanaenda", "inaenda", "tunaenda"], 0),
      "anaenda",
      ["A-WA umoja hutumia kitenzi kilicho na a-: anaenda."],
    ),
    q1(
      "k5a-awa-11",
      "foundation",
      "Kamilisha: “Watoto ___ shuleni.” (anaenda)",
      mcq(["anaenda", "wanaenda", "inaenda", "tunaenda"], 1),
      "wanaenda",
      ["A-WA wingi hutumia kitenzi kilicho na wa-: wanaenda."],
    ),
    q1(
      "k5a-awa-12",
      "foundation",
      "Kamilisha: “Mtoto ___ jana.” (-enda, uliopita)",
      mcq(["alikwenda", "walikwenda", "nilikwenda", "atakwenda"], 0),
      "alikwenda",
      ["A-WA umoja wakati uliopita: alikwenda."],
    ),
    q1(
      "k5a-awa-13",
      "standard",
      "Ni sentensi ipi iko sahihi?",
      mcq(
        [
          "Watoto wangu wazuri wanacheza.",
          "Watoto changu wazuri wanacheza.",
          "Watoto vyangu wazuri wanacheza.",
          "Watoto langu wazuri wanacheza.",
        ],
        0,
      ),
      "Watoto wangu wazuri wanacheza.",
      ["A-WA wingi hupatana na wangu, wazuri na wanacheza."],
    ),
    q1(
      "k5a-awa-14",
      "standard",
      "Wingi wa “mpwa” ni upi?",
      mcq(["wapwa", "vipwa", "mapwa", "yapwa"], 0),
      "wapwa",
      ["Mpwa ni A-WA; wingi wake ni wapwa."],
    ),
    q1(
      "k5a-awa-15",
      "standard",
      "Kamilisha: “Mgeni ___ amefika.” (-fika)",
      mcq(["amefika", "wamefika", "limefika", "imefika"], 0),
      "amefika",
      ["A-WA umoja hutumia kitenzi kilicho na a-: amefika."],
    ),
    q1(
      "k5a-awa-16",
      "standard",
      "Kamilisha: “Wageni ___ wamefika.” (-fika)",
      mcq(["amefika", "wamefika", "limefika", "imefika"], 1),
      "wamefika",
      ["A-WA wingi hutumia kitenzi kilicho na wa-: wamefika."],
    ),
    q1(
      "k5a-awa-17",
      "standard",
      "Kamilisha: “Kiongozi ___ ni hodari.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "azuri"], 1),
      "mzuri",
      ["A-WA umoja hutumia kivumishi m-: mzuri."],
    ),
    q1(
      "k5a-awa-18",
      "standard",
      "Kamilisha: “Ndugu ___ ana kitabu.” (wake)",
      mcq(["wake", "changu", "langu", "vyangu"], 0),
      "wake",
      ["Ndugu ni A-WA; kimilikishi cha mtu wa tatu ni wake."],
    ),
    q1(
      "k5a-awa-19",
      "standard",
      "Kamilisha: “Watoto ___ wana vitabu.” (wetu)",
      mcq(["wetu", "chetu", "letu", "vitu"], 0),
      "wetu",
      ["A-WA hutumia kimilikishi wetu."],
    ),
    bq({
      key: "k5a-awa-20",
      difficulty: "standard",
      prompt:
        "Badilisha sentensi hii kuwa ya wingi: “Mtoto wangu mrefu ametoka.”",
      answer: text([
        "Watoto wangu warefu wametoka",
        "Watoto wangu warefu wametoka nyumbani",
      ]),
      finalAnswer: "Watoto wangu warefu wametoka.",
      steps: [
        [
          "Mtoto iko katika A-WA; wingi wake ni watoto.",
          "Badilisha nomino, kivumishi na kitenzi.",
          "M1",
        ],
        [
          "Watoto wangu warefu wametoka.",
          "Upatanisho ni sahihi kwa A-WA wingi.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za A-WA wingi."],
    }),
    q1(
      "k5a-awa-21",
      "standard",
      "Maneno yakipangwa vizuri, sentensi sahihi ni ipi?",
      mcq(
        [
          "Watoto wangu wazuri wanacheza.",
          "Watoto vangu wazuri wanacheza.",
          "Watoto changu wazuri wanacheza.",
          "Watoto vyangu wazuri wanacheza.",
        ],
        0,
      ),
      "Watoto wangu wazuri wanacheza.",
      ["A-WA wingi hutumia wangu, wazuri na wanacheza."],
      sentenceSim(["Watoto", "wangu", "wazuri", "wanacheza."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k5a-awa-22",
      "standard",
      "Soma kifungu. Nomino “watoto” iko katika ngeli gani?",
      mcq(["A-WA", "KI-VI", "LI-YA", "U-I"], 0),
      "A-WA",
      ["Watoto ni wingi wa A-WA."],
      passage(
        "prose",
        [
          "Mtoto wangu mrefu anasoma kitabu. Watoto wangu wazuri wanasoma vitabu.",
          "Mgeni wetu mzuri amefika nyumbani kwetu.",
        ],
        { title: "Watoto wangu" },
      ),
    ),
    q1(
      "k5a-awa-23",
      "standard",
      "Kamilisha: “Mwalimu ___ anafundisha.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "azuri"], 1),
      "mzuri",
      ["A-WA umoja hutumia kivumishi m-: mzuri."],
    ),
    q1(
      "k5a-awa-24",
      "standard",
      "Kamilisha: “Walimu ___ wanafundisha.” (-zuri)",
      mcq(["mzuri", "wazuri", "mizuri", "zuri"], 1),
      "wazuri",
      ["A-WA wingi hutumia kivumishi wa-: wazuri."],
    ),
    q1(
      "k5a-awa-25",
      "advanced",
      "Wingi wa “mtu” ni upi?",
      mcq(["watoto", "watu", "wao", "wote"], 1),
      "watu",
      ["Mtu ni A-WA; wingi wake ni watu."],
    ),
    q1(
      "k5a-awa-26",
      "advanced",
      "Wingi wa “kiongozi” ni upi?",
      mcq(["wakuu", "wakiongozi", "viongozi", "wangu"], 1),
      "wakiongozi",
      ["Kiongozi ni A-WA; wingi wake ni wakiongozi."],
    ),
    q1(
      "k5a-awa-27",
      "advanced",
      "Tazama kichezeo cha ngeli. Kitenzi cha A-WA katika umoja huanza na kiambishi gani?",
      mcq(["a-", "wa-", "ki-", "li-"], 0),
      "a-",
      ["A-WA umoja hutumia kitenzi kilicho na a-."],
      ngeliSim("A-WA", "umoja"),
    ),
    bq({
      key: "k5a-awa-28",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja kwa A-WA wingi na kivumishi -refu.",
      answer: text([
        "Watoto wangu warefu wanacheza",
        "Wageni wetu warefu wamefika",
        "Walimu wote warefu wanasaidia",
      ]),
      finalAnswer: "Watoto wangu warefu wanacheza.",
      steps: [
        [
          "Tumia nomino ya A-WA wingi kama watoto, wageni au walimu.",
          "Badilisha nomino kuwa wingi wa A-WA.",
          "M1",
        ],
        [
          "Sentensi inatumia wangu, warefu na kiambishi cha wingi.",
          "Upatanisho ni sahihi kwa A-WA.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za A-WA."],
    }),
    q1(
      "k5a-awa-29",
      "advanced",
      "Ni sentensi ipi inatumia A-WA ipasavyo?",
      mcq(
        [
          "Wageni wetu wazuri wamefika.",
          "Wageni vyetu wazuri wamefika.",
          "Wageni chetu wazuri wamefika.",
          "Wageni langu wazuri wamefika.",
        ],
        0,
      ),
      "Wageni wetu wazuri wamefika.",
      ["A-WA hutumia wetu, wazuri na wamefika."],
    ),
    q1(
      "k5a-awa-30",
      "advanced",
      "Kamilisha: “Mgeni ___ amekula.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "azuri"], 1),
      "mzuri",
      ["A-WA umoja hutumia kivumishi m-: mzuri."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Vitenzi na Maneno                                     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* 3. Nyakati za vitenzi                                                */
/* ------------------------------------------------------------------ */

const nyakati = makeConcept({
  slug: "k5a-nyakati",
  title: "Nyakati za vitenzi",
  summary:
    "Nyakati ni nyakati za kufanya kitendo: iliyopita, iliyopo na itakayotokea. Jifunze kiambishi cha wakati na vitambulisho vya wakati.",
  lesson: {
    objectives: [
      "Kueleza nyakati za vitenzi ni nini",
      "Kutumia kiambishi cha wakati -li-, -na- na -ta-",
      "Kutambua nyakati kutoka kwenye maneno ya wakati",
      "Kuandika sentensi kwa nyakati tofauti",
    ],
    explanation: [
      "Kitenzi kina sehemu nne: kiambishi cha mtendaji (ni-, a-, wa-), kiambishi cha wakati (-li-, -na-, -ta-, -me-), shina la kitenzi (-enda, -soma) na kiambishi cha mwisho. Kiambishi cha wakati ndicho kinachotufanya tujue kitendo kimetokea lini.",
      "Wakati uliopita hutumia kiambishi -li-: nilikuja, alikwenda, walisoma. Wakati uliopo hutumia -na-: ninakuja, anakwenda, wanasoma. Wakati ujao hutumia -ta-: nitakuja, atakwenda, watasoma. Wakati timilifu hutumia -me-: nimekuja, amekwenda.",
      "Maneno ya wakati husaidia kutambua nyakati. Maneno ya wakati uliopita ni jana, jana usiku na wiki iliyopita. Maneno ya wakati uliopo ni sasa, leo na sasa hivi. Maneno ya wakati ujao ni kesho, wiki ijayo na mwaka ujao.",
      "Unaposema “Jana nilikwenda sokoni” unatumia -li- kwa sababu kitendo kilitokea jana. “Leo ninakwenda sokoni” hutumia -na- kwa sababu kitendo kinaendelea sasa. “Kesho nitakwenda sokoni” hutumia -ta- kwa sababu kitendo kitaendelea kesho.",
    ],
    keyFacts: [
      { title: "Uliyopita", statement: "Hutumia -li-: nilikuja, alikwenda." },
      { title: "Uliopo", statement: "Hutumia -na-: ninakuja, anakwenda." },
      { title: "Ujao", statement: "Hutumia -ta-: nitakuja, atakwenda." },
      {
        title: "Maneno ya wakati",
        statement: "Jana, leo, kesho husaidia kutambua nyakati.",
      },
    ],
    workedExample: {
      problem: "Badilisha “Nilikuja shuleni jana.” kuwa wakati uliopo.",
      diagram: nyakatiJedwali,
      steps: [
        "Jana ni wakati uliopita; leo ni wakati uliopo.",
        "Badilisha -li- kuwa -na- na nilikuja kuwa ninakuja.",
      ],
      answer: "Ninakuja shuleni leo.",
    },
    commonMistakes: [
      "Kuchanganya -li- na -na-",
      "Kusahau kubadilisha kiambishi cha wakati",
      "Kuchanganya “kesho” na “jana”",
    ],
    realLifeLink:
      "Unaposema “Nilinunua mkate jana” au “Nitakwenda sokoni kesho”, unatumia nyakati za vitenzi.",
    diagrams: [
      nyakatiJedwali,
      muundoKitenzi,
      img(
        LANG_IMG.market,
        "Soko la asubuhi",
        "Maneno ya wakati husaidia kuelezea matukio.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nyakati",
      statement:
        "Nyakati ni nyakati za kufanya kitendo: iliyopita, iliyopo na itakayotokea.",
    },
    {
      kind: "convention",
      title: "Kiambishi cha wakati",
      statement: "-li- kwa iliyopita, -na- kwa iliyopo, -ta- kwa itakayotokea.",
    },
  ],
  questions: [
    q1(
      "k5a-nyakati-01",
      "foundation",
      "Nyakati za vitenzi ni nini?",
      mcq(
        [
          "Wakati wa kufanya kitendo",
          "Jina la kitenzi",
          "Mahali pa kitendo",
          "Mtu anayefanya kitendo",
        ],
        0,
      ),
      "Wakati wa kufanya kitendo",
      ["Nyakati ni wakati wa kufanya kitendo."],
    ),
    q1(
      "k5a-nyakati-02",
      "foundation",
      "Maneno “jana” ni wakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 0),
      "Uliyopita",
      ["Jana ni wakati uliopita."],
    ),
    q1(
      "k5a-nyakati-03",
      "foundation",
      "Maneno “kesho” ni wakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 2),
      "Ujao",
      ["Kesho ni wakati ujao."],
    ),
    q1(
      "k5a-nyakati-04",
      "foundation",
      "Maneno “leo” ni wakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 1),
      "Uliopo",
      ["Leo ni wakati uliopo."],
    ),
    q1(
      "k5a-nyakati-05",
      "foundation",
      "Kiambishi cha wakati cha uliopita ni gani?",
      mcq(["-na-", "-li-", "-ta-", "-me-"], 1),
      "-li-",
      ["Uliyopita hutumia -li-."],
    ),
    q1(
      "k5a-nyakati-06",
      "foundation",
      "Kiambishi cha wakati cha uliopo ni gani?",
      mcq(["-li-", "-na-", "-ta-", "-me-"], 1),
      "-na-",
      ["Uliopo hutumia -na-."],
    ),
    q1(
      "k5a-nyakati-07",
      "foundation",
      "Kiambishi cha wakati cha ujao ni gani?",
      mcq(["-li-", "-na-", "-ta-", "-me-"], 2),
      "-ta-",
      ["Ujao hutumia -ta-."],
    ),
    q1(
      "k5a-nyakati-08",
      "foundation",
      "Kitenzi “nilikuja” iko katika nyakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 0),
      "Uliyopita",
      ["Nilikuja hutumia -li-, ni wakati uliopita."],
    ),
    q1(
      "k5a-nyakati-09",
      "foundation",
      "Kitenzi “ninakuja” iko katika nyakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 1),
      "Uliopo",
      ["Ninakuja hutumia -na-, ni wakati uliopo."],
    ),
    q1(
      "k5a-nyakati-10",
      "foundation",
      "Kitenzi “nitakuja” iko katika nyakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 2),
      "Ujao",
      ["Nitakuja hutumia -ta-, ni wakati ujao."],
    ),
    q1(
      "k5a-nyakati-11",
      "foundation",
      "Kiambishi “ali-” ni cha mtendaji wa ngeli gani?",
      mcq(["a-", "u-", "ni-", "wa-"], 0),
      "a-",
      ["Ali- ni kiambishi cha mtendaji a- wa mtu mmoja wa tatu."],
    ),
    q1(
      "k5a-nyakati-12",
      "foundation",
      "Kitenzi “wanakuja” hutumia kiambishi gani cha wakati?",
      mcq(["-na-", "-li-", "-ta-", "-me-"], 0),
      "-na-",
      ["Wanakuja ni wakati uliopo; hutumia -na-."],
    ),
    q1(
      "k5a-nyakati-13",
      "standard",
      "Kamilisha: “Leo ___ sokoni.” (ninakwenda)",
      mcq(["nilikwenda", "ninakwenda", "nitakwenda", "nikwenda"], 1),
      "ninakwenda",
      ["Leo ni wakati uliopo; hutumia -na-."],
    ),
    q1(
      "k5a-nyakati-14",
      "standard",
      "Kamilisha: “Jana ___ sokoni.” (-enda)",
      mcq(["nilikwenda", "ninakwenda", "nitakwenda", "nikwenda"], 0),
      "nilikwenda",
      ["Jana ni wakati uliopita; hutumia -li-."],
    ),
    q1(
      "k5a-nyakati-15",
      "standard",
      "Kamilisha: “Kesho ___ sokoni.” (-enda)",
      mcq(["nilikwenda", "ninakwenda", "nitakwenda", "nikwenda"], 2),
      "nitakwenda",
      ["Kesho ni wakati ujao; hutumia -ta-."],
    ),
    q1(
      "k5a-nyakati-16",
      "standard",
      "Kamilisha: “Amina ___ kitabu jana.” (-soma)",
      mcq(["alisoma", "anasoma", "atasoma", "nsoma"], 0),
      "alisoma",
      ["Jana ni wakati uliopita; alisoma hutumia -li-."],
    ),
    q1(
      "k5a-nyakati-17",
      "standard",
      "Kamilisha: “Wanafunzi ___ somo sasa.” (-soma)",
      mcq(["walisoma", "wanasoma", "watasoma", "anasoma"], 1),
      "wanasoma",
      ["Sasa ni wakati uliopo; wanasoma hutumia -na-."],
    ),
    q1(
      "k5a-nyakati-18",
      "standard",
      "Kamilisha: “Mwanafunzi ___ mtihani kesho.” (-fanya)",
      mcq(["alifanya", "anafanya", "atafanya", "nafanya"], 2),
      "atafanya",
      ["Kesho ni wakati ujao; atafanya hutumia -ta-."],
    ),
    q1(
      "k5a-nyakati-19",
      "standard",
      "Soma kifungu. Kitendo kilichofanyika jana ni lipi?",
      mcq(
        [
          "Tulikwenda sokoni",
          "Tunasoma vitabu",
          "Tutaenda nyumbani",
          "Tumecheza mpira",
        ],
        0,
      ),
      "Tulikwenda sokoni",
      ["Jana ni wakati uliopita; tulikwenda hutumia -li-."],
      passage(
        "prose",
        [
          "Jana tulikwenda sokoni na kununua mboga. Leo tunasoma vitabu maktabani.",
          "Kesho tutaenda nyumbani na kupumzika.",
        ],
        { title: "Siku zetu" },
      ),
    ),
    q1(
      "k5a-nyakati-20",
      "standard",
      "Wakati wa kitenzi “nilikula” ni upi?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 0),
      "Uliyopita",
      ["Nilikula hutumia -li-, ni wakati uliopita."],
    ),
    bq({
      key: "k5a-nyakati-21",
      difficulty: "standard",
      prompt: "Badilisha “Nilikuja shuleni jana.” kuwa wakati uliopo.",
      answer: text(["Ninakuja shuleni leo", "Ninakuja shuleni sasa"]),
      finalAnswer: "Ninakuja shuleni leo.",
      steps: [
        [
          "Jana ni wakati uliopita; leo ni wakati uliopo.",
          "Badilisha -li- kuwa -na-.",
          "M1",
        ],
        [
          "Ninakuja shuleni leo.",
          "Upatanisho ni sahihi kwa wakati uliopo.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za wakati uliopo."],
    }),
    q1(
      "k5a-nyakati-22",
      "standard",
      "Maneno yakipangwa vizuri, sentensi sahihi ni ipi?",
      mcq(
        [
          "Kesho nitakwenda nyumbani.",
          "Kesho nilikwenda nyumbani.",
          "Kesho ninakwenda nyumbani.",
          "Jana nitakwenda nyumbani.",
        ],
        0,
      ),
      "Kesho nitakwenda nyumbani.",
      ["Kesho ni wakati ujao; hutumia -ta-."],
      sentenceSim(["Kesho", "nitakwenda", "nyumbani."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k5a-nyakati-23",
      "standard",
      "Maneno “sasa” ni wakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 1),
      "Uliopo",
      ["Sasa ni wakati uliopo."],
    ),
    q1(
      "k5a-nyakati-24",
      "standard",
      "Maneno “wiki ijayo” ni wakati gani?",
      mcq(["Uliyopita", "Uliopo", "Ujao", "Timilifu"], 2),
      "Ujao",
      ["Wiki ijayo ni wakati ujao."],
    ),
    q1(
      "k5a-nyakati-25",
      "advanced",
      "Ni sentensi ipi inatumia wakati uliopita?",
      mcq(
        [
          "Alisoma kitabu jana.",
          "Anasoma kitabu leo.",
          "Atasoma kitabu kesho.",
          "Anakisoma kitabu.",
        ],
        0,
      ),
      "Alisoma kitabu jana.",
      ["Alisoma hutumia -li-, ni wakati uliopita."],
    ),
    q1(
      "k5a-nyakati-26",
      "advanced",
      "Ni sentensi ipi inatumia wakati ujao?",
      mcq(
        [
          "Nilikuja shuleni jana.",
          "Ninakuja shuleni sasa.",
          "Nitakuja shuleni kesho.",
          "Nimekuja shuleni tayari.",
        ],
        2,
      ),
      "Nitakuja shuleni kesho.",
      ["Nitakuja hutumia -ta-, ni wakati ujao."],
    ),
    bq({
      key: "k5a-nyakati-27",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi moja kwa wakati ujao na mtendaji “mimi” kwa kitenzi -enda.",
      answer: text(["Nitakwenda sokoni kesho", "Nitakwenda nyumbani kesho"]),
      finalAnswer: "Nitakwenda sokoni kesho.",
      steps: [
        ["Tumia mtendaji ni- kwa “mimi”.", "Tumia -ta- kwa wakati ujao.", "M1"],
        [
          "Nitakwenda sokoni kesho.",
          "Upatanisho ni sahihi kwa wakati ujao.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za wakati ujao."],
    }),
    q1(
      "k5a-nyakati-28",
      "advanced",
      "Ni kiambishi gani cha wakati kilichotumika katika “Watoto watakula chakula kesho.”?",
      mcq(["-li-", "-na-", "-ta-", "-me-"], 2),
      "-ta-",
      ["Watakula hutumia -ta-, ni wakati ujao."],
    ),
    q1(
      "k5a-nyakati-29",
      "advanced",
      "Ni sentensi ipi ina mpangilio sahihi wa nyakati?",
      mcq(
        [
          "Jana nilisoma kitabu na kesho nitakisoma tena.",
          "Jana ninakisoma kitabu na kesho nilikisoma tena.",
          "Jana nitakisoma kitabu na kesho nilikisoma tena.",
          "Jana nilisoma kitabu na kesho ninakisoma tena.",
        ],
        0,
      ),
      "Jana nilisoma kitabu na kesho nitakisoma tena.",
      ["Jana hutumia -li- na kesho hutumia -ta-."],
    ),
    q1(
      "k5a-nyakati-30",
      "advanced",
      "Ni sentensi ipi inayoonyesha wakati uliopo?",
      mcq(
        [
          "Nilikuja jana.",
          "Ninakuja sasa.",
          "Nitakuja kesho.",
          "Nimekuja tayari.",
        ],
        1,
      ),
      "Ninakuja sasa.",
      ["Ninakuja hutumia -na-, ni wakati uliopo."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Vivumishi (vya sifa)                                             */
/* ------------------------------------------------------------------ */

const vivumishi = makeConcept({
  slug: "k5a-vivumishi",
  title: "Vivumishi vya sifa",
  summary:
    "Vivumishi huelezea sifa ya nomino. Jifunze -zuri, -refu, -chafu na -kubwa pamoja na upatanisho wake katika ngeli tofauti.",
  lesson: {
    objectives: [
      "Kueleza kivumishi ni nini",
      "Kutumia vivumishi vya sifa katika sentensi",
      "Kupatanisha vivumishi na nomino za ngeli tofauti",
      "Kuandika sentensi zenye vivumishi",
    ],
    explanation: [
      "Kivumishi ni neno linaloelezea sifa ya nomino, kwa mfano -zuri, -refu, -chafu na -kubwa. Kivumishi hubadilika ili kipatane na nomino yake: “mtoto mzuri” lakini “watoto wazuri”, “kitabu kizuri” lakini “vitabu vizuri”, “tunda zuri” lakini “matunda mazuri” na “mti mzuri” lakini “miti mizuri”.",
      "Vivumishi vya sifa vina mashina yanayobadilika kulingana na ngeli. -zuri hugeuka kuwa mzuri kwa A-WA na U-I umoja, kizuri kwa KI-VI umoja, vizuri kwa KI-VI wingi, wazuri kwa A-WA wingi, mazuri kwa LI-YA wingi na mizuri kwa U-I wingi.",
      "Vivumishi -refu, -chafu na -kubwa hufuata mpangilio uleule. -refu hugeuka kuwa mrefu, kirefu, warefu, virefu, mirefu na marefu. -chafu hugeuka kuwa mchafu, kichafu, wachafu, vichafu, machafu na michafu. -kubwa hugeuka kuwa mkubwa, kikubwa, wakubwa, vikubwa, makubwa na mikubwa.",
      "Unaposema “Watoto wazuri wanacheza” au “Vitabu vizuri vimepotea”, unatumia vivumishi kwa usahihi. Tumia jedwali la upatanisho hapa chini kukumbuka jinsi vivumishi vinavyobadilika.",
    ],
    keyFacts: [
      { title: "Kivumishi", statement: "Neno linaloelezea sifa ya nomino." },
      {
        title: "-zuri",
        statement:
          "Mzuri, kizuri, zuri, mzuri katika umoja; wazuri, vizuri, mazuri, mizuri katika wingi.",
      },
      {
        title: "-refu",
        statement:
          "Mrefu, kirefu, refu, mrefu; warefu, virefu, marefu, mirefu.",
      },
      {
        title: "-chafu na -kubwa",
        statement:
          "Mchafu, kichafu, chafu, mchafu; mkubwa, kikubwa, kubwa, mkubwa.",
      },
    ],
    workedExample: {
      problem: "Badilisha “Mtoto mzuri anacheza.” kuwa ya wingi.",
      diagram: kivumishiJedwali,
      steps: [
        "Mtoto ni A-WA; wingi wake ni watoto.",
        "Mzuri huwa wazuri na anacheza huwa wanacheza.",
      ],
      answer: "Watoto wazuri wanacheza.",
    },
    commonMistakes: [
      "Kuchanganya mzuri na kizuri",
      "Kusahau kubadilisha kivumishi nomino inapokuwa wingi",
      "Kuchanganya -zuri na -refu",
    ],
    realLifeLink:
      "Unaposema “Mtoto wangu mzuri anasoma” au “Vitabu vyetu vizuri vimepotea”, unatumia vivumishi vya sifa.",
    diagrams: [
      kivumishiJedwali,
      kivumishiRefu,
      img(
        LANG_IMG.readingTree,
        "Mti mrefu",
        "Vivumishi huelezea sifa za vitu.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kivumishi",
      statement: "Kivumishi ni neno linaloelezea sifa ya nomino.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement: "Kivumishi hubadilika kulingana na ngeli na idadi ya nomino.",
    },
  ],
  questions: [
    q1(
      "k5a-vivumishi-01",
      "foundation",
      "Kivumishi ni nini?",
      mcq(
        [
          "Neno linaloelezea sifa ya nomino",
          "Neno la kitendo",
          "Neno la wakati",
          "Neno la mahali",
        ],
        0,
      ),
      "Neno linaloelezea sifa ya nomino",
      ["Kivumishi huelezea sifa ya nomino."],
    ),
    q1(
      "k5a-vivumishi-02",
      "foundation",
      "Kivumishi “-zuri” huelezea nini?",
      mcq(["Sifa njema", "Sifa mbaya", "Mahali", "Wakati"], 0),
      "Sifa njema",
      ["-zuri huelezea sifa njema."],
    ),
    q1(
      "k5a-vivumishi-03",
      "foundation",
      "Upatanisho wa “-zuri” kwa A-WA umoja ni upi?",
      mcq(["zuri", "mzuri", "kizuri", "wazuri"], 1),
      "mzuri",
      ["A-WA umoja hutumia m-: mzuri."],
    ),
    q1(
      "k5a-vivumishi-04",
      "foundation",
      "Upatanisho wa “-zuri” kwa A-WA wingi ni upi?",
      mcq(["mzuri", "wazuri", "vizuri", "mazuri"], 1),
      "wazuri",
      ["A-WA wingi hutumia wa-: wazuri."],
    ),
    q1(
      "k5a-vivumishi-05",
      "foundation",
      "Upatanisho wa “-zuri” kwa KI-VI umoja ni upi?",
      mcq(["zuri", "kizuri", "mzuri", "vizuri"], 1),
      "kizuri",
      ["KI-VI umoja hutumia ki-: kizuri."],
    ),
    q1(
      "k5a-vivumishi-06",
      "foundation",
      "Upatanisho wa “-zuri” kwa KI-VI wingi ni upi?",
      mcq(["kizuri", "vizuri", "wazuri", "mazuri"], 1),
      "vizuri",
      ["KI-VI wingi hutumia vi-: vizuri."],
    ),
    q1(
      "k5a-vivumishi-07",
      "foundation",
      "Upatanisho wa “-zuri” kwa LI-YA umoja ni upi?",
      mcq(["zuri", "mzuri", "kizuri", "wazuri"], 0),
      "zuri",
      ["LI-YA umoja hutumia kivumishi kisicho na kiambishi: zuri."],
    ),
    q1(
      "k5a-vivumishi-08",
      "foundation",
      "Upatanisho wa “-zuri” kwa LI-YA wingi ni upi?",
      mcq(["zuri", "mazuri", "mizuri", "wazuri"], 1),
      "mazuri",
      ["LI-YA wingi hutumia ma-: mazuri."],
    ),
    q1(
      "k5a-vivumishi-09",
      "foundation",
      "Upatanisho wa “-zuri” kwa U-I umoja ni upi?",
      mcq(["zuri", "mzuri", "kizuri", "izuri"], 1),
      "mzuri",
      ["U-I umoja hutumia m-: mzuri."],
    ),
    q1(
      "k5a-vivumishi-10",
      "foundation",
      "Upatanisho wa “-zuri” kwa U-I wingi ni upi?",
      mcq(["mzuri", "mizuri", "vizuri", "wazuri"], 1),
      "mizuri",
      ["U-I wingi hutumia mi-: mizuri."],
    ),
    q1(
      "k5a-vivumishi-11",
      "foundation",
      "Kamilisha: “Mtoto ___ ni mrefu.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "azuri"], 1),
      "mzuri",
      ["A-WA umoja hutumia m-: mzuri."],
    ),
    q1(
      "k5a-vivumishi-12",
      "foundation",
      "Kamilisha: “Watoto ___ ni warefu.” (-zuri)",
      mcq(["mzuri", "wazuri", "vizuri", "zuri"], 1),
      "wazuri",
      ["A-WA wingi hutumia wa-: wazuri."],
    ),
    q1(
      "k5a-vivumishi-13",
      "standard",
      "Kamilisha: “Kitabu ___ kimejaa picha.” (-zuri)",
      mcq(["zuri", "kizuri", "mzuri", "vizuri"], 1),
      "kizuri",
      ["KI-VI umoja hutumia ki-: kizuri."],
    ),
    q1(
      "k5a-vivumishi-14",
      "standard",
      "Kamilisha: “Vitabu ___ vimejaa picha.” (-zuri)",
      mcq(["kizuri", "vizuri", "wazuri", "zuri"], 1),
      "vizuri",
      ["KI-VI wingi hutumia vi-: vizuri."],
    ),
    q1(
      "k5a-vivumishi-15",
      "standard",
      "Kamilisha: “Tunda ___ ni tamu.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "wazuri"], 0),
      "zuri",
      ["LI-YA umoja hutumia kivumishi kisicho na kiambishi: zuri."],
    ),
    q1(
      "k5a-vivumishi-16",
      "standard",
      "Kamilisha: “Matunda ___ ni matamu.” (-zuri)",
      mcq(["zuri", "mazuri", "mizuri", "wazuri"], 1),
      "mazuri",
      ["LI-YA wingi hutumia ma-: mazuri."],
    ),
    q1(
      "k5a-vivumishi-17",
      "standard",
      "Kamilisha: “Mti ___ ni mrefu.” (-zuri)",
      mcq(["zuri", "mzuri", "kizuri", "izuri"], 1),
      "mzuri",
      ["U-I umoja hutumia m-: mzuri."],
    ),
    q1(
      "k5a-vivumishi-18",
      "standard",
      "Kamilisha: “Miti ___ ni mirefu.” (-zuri)",
      mcq(["mzuri", "mizuri", "vizuri", "wazuri"], 1),
      "mizuri",
      ["U-I wingi hutumia mi-: mizuri."],
    ),
    q1(
      "k5a-vivumishi-19",
      "standard",
      "Upatanisho wa “-refu” kwa KI-VI umoja ni upi?",
      mcq(["refu", "kirefu", "mrefu", "virefu"], 1),
      "kirefu",
      ["KI-VI umoja hutumia ki-: kirefu."],
    ),
    q1(
      "k5a-vivumishi-20",
      "standard",
      "Upatanisho wa “-refu” kwa A-WA wingi ni upi?",
      mcq(["mrefu", "warefu", "kirefu", "virefu"], 1),
      "warefu",
      ["A-WA wingi hutumia wa-: warefu."],
    ),
    q1(
      "k5a-vivumishi-21",
      "standard",
      "Soma kifungu. Kivumishi kilichotumika katika “Watoto wazuri” ni lipi?",
      mcq(["mzuri", "wazuri", "kizuri", "zuri"], 1),
      "wazuri",
      ["Watoto ni A-WA wingi; kivumishi ni wazuri."],
      passage(
        "prose",
        [
          "Watoto wazuri wanacheza uwanjani. Mtoto mzuri anasoma kitabu.",
          "Vitabu vizuri vimepotea maktabani.",
        ],
        { title: "Watoto wazuri" },
      ),
    ),
    bq({
      key: "k5a-vivumishi-22",
      difficulty: "standard",
      prompt: "Tunga sentensi moja kwa KI-VI na kivumishi -zuri.",
      answer: text([
        "Kitabu kizuri kimeanguka",
        "Kisu kizuri kimepotea",
        "Kiti kizuri kimevunjika",
      ]),
      finalAnswer: "Kitabu kizuri kimeanguka.",
      steps: [
        [
          "Tumia nomino ya KI-VI kama kitabu, kisu au kiti.",
          "Badilisha nomino kuwa KI-VI.",
          "M1",
        ],
        [
          "Sentensi inatumia kizuri na kiambishi cha KI-VI.",
          "Upatanisho ni sahihi kwa KI-VI.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za KI-VI."],
    }),
    q1(
      "k5a-vivumishi-23",
      "standard",
      "Kamilisha: “Kisu ___ ni kibaya.” (-chafu)",
      mcq(["chafu", "kichafu", "mchafu", "vichafu"], 1),
      "kichafu",
      ["KI-VI umoja hutumia ki-: kichafu."],
    ),
    q1(
      "k5a-vivumishi-24",
      "standard",
      "Kamilisha: “Visu ___ ni vibaya.” (-chafu)",
      mcq(["chafu", "kichafu", "vichafu", "machafu"], 2),
      "vichafu",
      ["KI-VI wingi hutumia vi-: vichafu."],
    ),
    q1(
      "k5a-vivumishi-25",
      "advanced",
      "Ni kivumishi gani kinachofaa kwa “mti” na “-zuri”?",
      mcq(["zuri", "mzuri", "kizuri", "wazuri"], 1),
      "mzuri",
      ["Mti ni U-I umoja; kivumishi ni mzuri."],
    ),
    q1(
      "k5a-vivumishi-26",
      "advanced",
      "Ni kivumishi gani kinachofaa kwa “vitabu” na “-refu”?",
      mcq(["kirefu", "virefu", "mirefu", "warefu"], 1),
      "virefu",
      ["Vitabu ni KI-VI wingi; kivumishi ni virefu."],
    ),
    bq({
      key: "k5a-vivumishi-27",
      difficulty: "advanced",
      prompt: "Andika sentensi moja kwa LI-YA wingi na kivumishi -chafu.",
      answer: text([
        "Matunda machafu yameanguka",
        "Mayai machafu yamevunjika",
        "Maua machafu yameanguka",
      ]),
      finalAnswer: "Matunda machafu yameanguka.",
      steps: [
        [
          "Tumia nomino ya LI-YA wingi kama matunda, mayai au maua.",
          "Badilisha nomino kuwa LI-YA wingi.",
          "M1",
        ],
        [
          "Sentensi inatumia machafu na kiambishi cha LI-YA wingi.",
          "Upatanisho ni sahihi kwa LI-YA wingi.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi za LI-YA wingi."],
    }),
    q1(
      "k5a-vivumishi-28",
      "advanced",
      "Ni sentensi ipi inatumia kivumishi kwa usahihi?",
      mcq(
        [
          "Kitabu kizuri kimeanguka sakafuni.",
          "Kitabu mzuri kimeanguka sakafuni.",
          "Kitabu kizuri limeanguka sakafuni.",
          "Kitabu kizuri vimeanguka sakafuni.",
        ],
        0,
      ),
      "Kitabu kizuri kimeanguka sakafuni.",
      ["KI-VI umoja hupatana na kizuri na kimeanguka."],
    ),
    q1(
      "k5a-vivumishi-29",
      "advanced",
      "Kamilisha: “Watoto ___ ni wakubwa.” (-kubwa)",
      mcq(["mkubwa", "wakubwa", "kikubwa", "kubwa"], 1),
      "wakubwa",
      ["A-WA wingi hutumia wa-: wakubwa."],
    ),
    q1(
      "k5a-vivumishi-30",
      "advanced",
      "Kamilisha: “Miti ___ ni mirefu.” (-zuri)",
      mcq(["mzuri", "mizuri", "wazuri", "zuri"], 1),
      "mizuri",
      ["U-I wingi hutumia mi-: mizuri."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili5ExpandA: StrandSeed = {
  slug: "sarufi-ya-ziada",
  title: "Sarufi ya Ziada",
  subStrands: [
    {
      slug: "ngeli-za-ziada",
      title: "Ngeli za Ziada",
      description: "Ngeli ya KI-VI na ngeli ya A-WA.",
      concepts: [kiVi, aWa],
    },
    {
      slug: "vitenzi-na-maneno",
      title: "Vitenzi na Maneno",
      description: "Nyakati za vitenzi na vivumishi vya sifa.",
      concepts: [nyakati, vivumishi],
    },
  ],
};
