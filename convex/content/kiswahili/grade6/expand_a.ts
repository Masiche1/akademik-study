import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  ngeliSim,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Kiswahili Gredi 6 — nyongeza.
 * Msalaba mpya: ngeli za KI-VI na KI-CHI, ngeli ya LI-YA,
 * nyakati za vitenzi (-na-, -li-, -ta-) na kauli za amri na masharti.
 * Hakuna vidokezo hivi tayari kwenye faili za grade 6. */

/* ------------------------------------------------------------------ */
/* 1. Ngeli za KI-VI na KI-CHI                                          */
/* ------------------------------------------------------------------ */

const kiViJedwali = table(
  ["KI-VI", "KI-CHI", "Umbo la wingi", "Mfano wa sentensi"],
  [
    ["ki-", "chi-", "vi-/vy-", "Kiti na viti ni vizuri."],
    ["kisu", "chombo", "visu, vyombo", "Chombo na vyombo vyake ni vipya."],
    ["kikombe", "chuma", "vikombe, vyuma", "Kikombe kangu ni kikubwa."],
    ["kibao", "chenge", "vibao, vyenge", "Kibao hiki ni kizito."],
  ],
  "Ngeli za KI-VI na KI-CHI",
  "Nomino za KI-VI huanza na ki-, za KI-CHI huanza na chi-.",
);

const kiViHatua = flow(
  "Jinsi ya kutambua ngeli ya KI-VI au KI-CHI",
  [
    [
      "Tazama mwanzo wa nomino",
      "ki- inaonyesha KI-VI, chi- inaonyesha KI-CHI.",
      "search",
    ],
    [
      "Tafuta wingi wake",
      "KI-VI na KI-CHI huwa na wingi wa vi- au vy-.",
      "check",
    ],
    [
      "Patanisha na KI-",
      "Vivumishi vya KI-VI na KI-CHI hutumia ki- na vi-.",
      "bulb",
    ],
    [
      "Thibitisha kwa sentensi",
      "Jaribu sentensi ya umoja na wingi kubaini.",
      "eye",
    ],
  ],
  { caption: "Hatua nne za kutambua nomino za KI-VI na KI-CHI." },
);

const kiViChi = makeConcept({
  slug: "k6a-ngeli-ki-vi-ki-chi",
  title: "Ngeli za KI-VI na KI-CHI",
  summary:
    "Nomino za KI-VI huanza na ki- na za KI-CHI huanza na chi-; zote mbili zina wingi wa vi- na vivumishi vya ki- na vi-.",
  lesson: {
    objectives: [
      "Kutofautisha ngeli ya KI-VI na KI-CHI",
      "Kutoa wingi wa nomino za KI-VI na KI-CHI",
      "Kupatanisha nomino hizi na vivumishi na vitenzi",
    ],
    explanation: [
      "Ngeli ya KI-VI ina nomino za vitu ambacho umbo la umoja huanza na ki-. Mifano ni kiti, kisu, kikombe, kibao, kiti cha mlango na kifaa. Wingi wake hutumia vi- au vy-, kwa mfano viti, visu, vikombe, vibao na vifaa.",
      "Ngeli ya KI-CHI ina nomino kama chombo, chuma, chenge, choka na chungu. Mwanzoni huanza na chi-, lakini wingi wake pia hutumia vi- au vy-. Kwa hivyo vyombo ni wingi wa chombo; vyuma ni wingi wa chuma; vyenge ni wingi wa chenge. Vifaa ni wingi wa kifaa tu.",
      "Vivumishi vya nomino hizi hupata ki- katika umoja na vi- katika wingi. Tunasema kiti kizuri na viti vizuri; chombo kipya na vyombo vipya. Kimilikishi cha KI-VI ni changu, chako, chake na cha wingi ni vyangu, vyako, vyake.",
      "Kumbuka tofauti: KI-VI huanza na ki- (kiti), KI-CHI huanza na chi- (chombo). Lakini zote mbili zinatumia vivumishi sawa: ki- kwa umoja na vi- kwa wingi. Jedwali na kichezeo cha ngeli husaidia kuthibitisha.",
    ],
    keyFacts: [
      {
        title: "KI-VI",
        statement:
          "Umoja huanza na ki-: kiti, kisu, kikombe; wingi vi-/vy-: viti, visu, vikombe.",
      },
      {
        title: "KI-CHI",
        statement:
          "Umoja huanza na chi-: chombo, chuma, chenge; wingi vi-/vy-: vyombo, vyuma.",
      },
      {
        title: "Vivumishi",
        statement: "Umoja hutumia ki-: kitabu; wingi hutumia vi-: vitabu.",
      },
      {
        title: "Kimilikishi",
        statement: "KI-VI: changu, chako, chake; wingi: vyangu, vyako, vyake.",
      },
    ],
    workedExample: {
      problem:
        "Toa wingi wa nomino 'chombo' na 'kisu', kisha patanisha na kimilikishi.",
      diagram: kiViJedwali,
      steps: [
        "chombo ni KI-CHI, hivyo wingi wake ni vyombo.",
        "kisu ni KI-VI, hivyo wingi wake ni visu.",
        "Kimilikishi: chombo changu, vyombo vyangu; kisu changu, visu vyangu.",
      ],
      answer:
        "Vyombo ni wingi wa chombo na visu ni wingi wa kisu; kimilikishi ni vyangu kwa wingi.",
    },
    commonMistakes: [
      "Kuchanganya KI-VI na KI-CHI; angalia mwanzo wa nomino, ki- au chi-",
      "Kutumia k- badala ya ki- katika umoja: 'kiti kizuri', si 'kiti zuri'",
      "Kuwahi kwamba KI-CHI haina wingi; vyombo ni wingi wa chombo",
      "Kutumia vyangu kwa umoja; umoja ni changu",
    ],
    realLifeLink:
      "Nyumbani, kwa duka na shuleni hutumia nomino hizi: viti, visu, vikombe, vifaa na chombo. Kuelewa ngeli kunakusaidia kutamka na kuandika vivumishi vizuri.",
    diagrams: [kiViJedwali, kiViHatua, ngeliSim("KI-VI", "wingi")],
  },
  principles: [
    {
      kind: "definition",
      title: "KI-VI",
      statement:
        "KI-VI ni ngeli ya nomino za vitu zinazotumia ki- kwa umoja na vi- kwa wingi.",
    },
    {
      kind: "definition",
      title: "KI-CHI",
      statement:
        "KI-CHI ni ngeli ya nomino zinazotumia chi- kwa umoja na vi-/vy- kwa wingi.",
    },
  ],
  questions: [
    q1(
      "k6a-ki-vi-01",
      "foundation",
      "Nomino 'kiti' iko katika ngeli gani?",
      mcq(["KI-VI", "LI-YA", "A-WA", "U-ZI"], 0),
      "KI-VI",
      [
        "kiti huanza na ki-, hivyo ni KI-VI.",
        "Ngeli ya KI-VI hutumia ki- kwa umoja.",
      ],
    ),
    q1(
      "k6a-ki-vi-02",
      "foundation",
      "Ni ipi ni wingi sahihi ya nomino 'kisu'?",
      mcq(["visu", "kisu", "kivisu", "mvisu"], 0),
      "visu",
      [
        "KI-VI hubadilisha ki- kuwa vi- katika wingi.",
        "Wingi wa kisu ni visu.",
      ],
    ),
    q1(
      "k6a-ki-vi-03",
      "foundation",
      "Chombo ni nomino ya ngeli gani?",
      mcq(["KI-VI", "KI-CHI", "LI-YA", "I-ZI"], 1),
      "KI-CHI",
      [
        "chombo huanza na chi-, hivyo ni KI-CHI.",
        "KI-CHI hutumia chi- kwa umoja.",
      ],
    ),
    q1(
      "k6a-ki-vi-04",
      "foundation",
      "Wingi wa 'chombo' ni nini?",
      mcq(["vyombo", "chombo", "michombo", "mafunguo"], 0),
      "vyombo",
      [
        "KI-CHI hubadilisha chi- kuwa vy- katika wingi.",
        "vyombo ni wingi wa chombo.",
      ],
    ),
    q1(
      "k6a-ki-vi-05",
      "foundation",
      "Chagua sentensi sahihi.",
      mcq(
        [
          "Kiti kizuri kimeanguka.",
          "Kiti nzuri kimeanguka.",
          "Kiti nzuri imeanguka.",
          "Kitabu kizuri kimeanguka.",
        ],
        0,
      ),
      "Kiti kizuri kimeanguka.",
      ["KI-VI hutumia ki- kwa umoja.", "kiti kizuri ni patanisho sahihi."],
    ),
    q1(
      "k6a-ki-vi-06",
      "foundation",
      "Ni nomino gani iliyoko katika ngeli ya KI-CHI?",
      mcq(["kiti", "chombo", "nyumba", "jino"], 1),
      "chombo",
      ["chombo huanza na chi-.", "KI-CHI hutumia chi- kwa umoja."],
    ),
    q1(
      "k6a-ki-vi-07",
      "foundation",
      "Patanisha: kikombe ___ ni kizuri.",
      mcq(["changu", "kangu", "kiangu", "vyangu"], 0),
      "changu",
      ["KI-VI kimilikishi cha umoja ni changu.", "vyangu ni cha wingi."],
    ),
    q1(
      "k6a-ki-vi-08",
      "foundation",
      "Ni ipi ni sentensi sahihi ya wingi?",
      mcq(
        [
          "Vikombe vyangu ni vipya.",
          "Kikombe vyangu ni vipya.",
          "Vikombe changu ni vipya.",
          "Kikombe changu ni vipya.",
        ],
        0,
      ),
      "Vikombe vyangu ni vipya.",
      ["Wingi hutumia vi- na vyangu.", "Vikombe ni wingi wa kikombe."],
    ),
    q1(
      "k6a-ki-vi-09",
      "foundation",
      "Ni ipi ni tofauti kati ya KI-VI na KI-CHI?",
      mcq(
        [
          "KI-VI huanza na ki-, KI-CHI huanza na chi-",
          "KI-VI haina wingi",
          "KI-CHI hutumia ny-",
          "Zote zinatumia ma-",
        ],
        0,
      ),
      "KI-VI huanza na ki-, KI-CHI huanza na chi-",
      ["Mwanzo wa nomino ndilo tofauti.", "KI-VI: ki-, KI-CHI: chi-."],
    ),
    q1(
      "k6a-ki-vi-10",
      "standard",
      "Kulingana na jedwali, 'chenge' ni nomino ya ngeli gani?",
      mcq(["KI-VI", "KI-CHI", "A-WA", "U-ZI"], 1),
      "KI-CHI",
      ["chenge huanza na chi-.", "KI-CHI hutumia chi- kwa umoja."],
      kiViJedwali,
    ),
    q1(
      "k6a-ki-vi-11",
      "standard",
      "Sentensi 'Vifaa vyetu ni vipya' inatumia vivumishi vyenye umbo gani?",
      mcq(["ki-", "vi-", "chi-", "ma-"], 1),
      "vi-",
      [
        "vifaa ni wingi, hivyo hutumia vi-.",
        "vi- ni vivumishi vya KI-VI/KI-CHI kwa wingi.",
      ],
    ),
    q1(
      "k6a-ki-vi-12",
      "standard",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Chombo changu ni kipya.",
          "Chombo changu ni vizuri.",
          "Vifaa changu ni vipya.",
          "Chombo vyangu ni vipya.",
        ],
        0,
      ),
      "Chombo changu ni kipya.",
      ["chombo ni umoja, hivyo changu.", "vyangu ni cha wingi."],
    ),
    q1(
      "k6a-ki-vi-13",
      "standard",
      "'Kibao' ni KI-VI. Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Kibao kizuri kimevunjika.",
          "Kibao nzuri kimevunjika.",
          "Kibao kizuri nimevunjika.",
          "Kibao nzuri nimevunjika.",
        ],
        0,
      ),
      "Kibao kizuri kimevunjika.",
      ["KI-VI hutumia ki- kwa kivumishi.", "kizuri ni umoja."],
    ),
    q1(
      "k6a-ki-vi-14",
      "standard",
      "Tumia nomino sahihi: Baraka amevunja ___ (wingi wa kisu).",
      mcq(["visu", "kisu", "vifaa", "ma-kisu"], 0),
      "visu",
      ["visu ni wingi wa kisu.", "KI-VI hubadilisha ki- kuwa vi-."],
    ),
    q1(
      "k6a-ki-vi-15",
      "standard",
      "Ni ipi ni mchanganyiko sahihi?",
      mcq(
        [
          "Chombo changu, vyombo vyangu",
          "Chombo vyangu, vyombo vyangu",
          "Chombo changu, vyombo changu",
          "Chombo vyangu, vyombo changu",
        ],
        0,
      ),
      "Chombo changu, vyombo vyangu",
      [
        "Umoja hutumia changu, wingi hutumia vyangu.",
        "chombo umoja, vyombo wingi.",
      ],
    ),
    q1(
      "k6a-ki-vi-16",
      "standard",
      "Kulingana na mchoro, hatua ya kwanza ya kutambua ngeli ni ipi?",
      mcq(
        [
          "Kutoa wingi",
          "Kutambua mwanzo wa nomino",
          "Kutumia kimilikishi",
          "Kuhesabu silabi",
        ],
        1,
      ),
      "Kutambua mwanzo wa nomino",
      [
        "Hatua ya kwanza ni kutazama ki- au chi-.",
        "Mwanzo wa nomino unaonyesha ngeli.",
      ],
      kiViHatua,
    ),
    q1(
      "k6a-ki-vi-17",
      "standard",
      "Ni ipi ni wingi sahihi ya 'chuma'?",
      mcq(["vyuma", "chuma", "machuma", "vyombo"], 0),
      "vyuma",
      ["chuma ni KI-CHI; wingi wake ni vyuma.", "KI-CHI hutumia vy- kwa wingi."],
    ),
    q1(
      "k6a-ki-vi-18",
      "advanced",
      "Ni sentensi ipi inatumia upatanisho sahihi wa KI-VI?",
      mcq(
        [
          "Viti vyetu viwili ni vizuri sana.",
          "Viti vyetu viwili ni nzuri sana.",
          "Kiti changu ni vizuri sana.",
          "Vikombe vyake ni kizuri sana.",
        ],
        0,
      ),
      "Viti vyetu viwili ni vizuri sana.",
      [
        "Viti ni wingi: vi-, vyetu, vizuri.",
        "Wingi lazima iwe vi- katika vivumishi na kivumishi.",
      ],
    ),
    q1(
      "k6a-ki-vi-19",
      "advanced",
      "Sentensi 'Chombo chetu ni kipya' inamaanisha nini kuhusu 'chombo'?",
      mcq(
        [
          "Ni wingi na changu",
          "Ni umoja na chetu",
          "Ni wingi na vyetu",
          "Ni umoja na vyetu",
        ],
        1,
      ),
      "Ni umoja na chetu",
      ["chombo ni umoja; chetu ni umoja.", "vyetu ni wingi."],
    ),
    q1(
      "k6a-ki-vi-20",
      "advanced",
      "Ni ipi ni sentensi yenye kosa la patanisho?",
      mcq(
        [
          "Kikombe changu ni kizuri.",
          "Vikombe vyangu ni vizuri.",
          "Chombo changu ni kipya.",
          "Vyombo vyangu ni vipya.",
        ],
        3,
      ),
      "Vyombo vyangu ni vipya.",
      ["vyombo ni wingi, hivyo lazima vyangu, si changu.", "changu ni umoja."],
    ),
    bq({
      key: "k6a-ki-vi-21",
      difficulty: "standard",
      prompt:
        "Taja wingi wa nomino 'kikombe' na 'chuma', kisha ulifanye sentensi moja kwa kila moja.",
      answer: text(["vikombe", "vyuma"]),
      finalAnswer: "Vikombe na vyuma",
      steps: [
        [
          "kikombe ni KI-VI, hivyo wingi wake ni vikombe.",
          "KI-VI hubadilisha ki- kuwa vi-.",
          "B1",
        ],
        [
          "chuma ni KI-CHI, hivyo wingi wake ni vyuma.",
          "KI-CHI hutumia chi- kwa umoja na vy- kwa wingi.",
          "B1",
        ],
        [
          "Mfano: Vikombe vyetu ni safi. Vyuma vyetu ni vyema.",
          "Wingi hutumia vi- na vy-.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "k6a-ki-vi-22",
      difficulty: "standard",
      prompt:
        "Andika sentensi mbili: moja kwa 'kisu' na nyingine kwa 'chombo' ukitumia kimilikishi '-angu'.",
      answer: text(["kisu changu", "chombo changu"]),
      finalAnswer: "Kisu changu safi. Chombo changu kipya.",
      steps: [
        ["kisu na chombo vyote ni umoja.", "Umoja hutumia changu.", "B1"],
        [
          "Mfano: Kisu changu ni kikali. Chombo changu ni kipya.",
          "Sentensi lazima iwe na patanisho sahihi.",
          "A1",
        ],
      ],
    }),
    q1(
      "k6a-ki-vi-23",
      "standard",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Vifaa vyetu vyote ni vipya.",
          "Vifaa vyetu vyote ni kizuri.",
          "Chombo changu ni vizuri.",
          "Vikombe vyake ni kizuri.",
        ],
        0,
      ),
      "Vifaa vyetu vyote ni vipya.",
      [
        "Vifaa ni wingi na kipya ni kivumishi cha wingi.",
        "vyetu na vipya ni sahihi.",
      ],
    ),
    q1(
      "k6a-ki-vi-24",
      "advanced",
      "Mwanafunzi aliandika 'Kiti vyake ni kizuri'. Ni kosa gani alilofanya?",
      mcq(
        [
          "Alitumia vyake badala ya chake",
          "Alitumia kizuri badala ya vizuri",
          "Alitumia kiti badala ya viti",
          "Hakuna kosa",
        ],
        0,
      ),
      "Alitumia vyake badala ya chake",
      ["kiti ni umoja, hivyo kimilikishi ni chake.", "vyake ni cha wingi."],
    ),
    q1(
      "k6a-ki-vi-25",
      "advanced",
      "Ni ipi ni seti ya vivumishi sahihi za KI-VI?",
      mcq(
        [
          "Umoja: ki-, changu; wingi: vi-, vyangu",
          "Umoja: ki-, changu; wingi: vi-, changu",
          "Umoja: vi-, vyangu; wingi: ki-, changu",
          "Umoja: chi-, vyangu; wingi: vi-, changu",
        ],
        0,
      ),
      "Umoja: ki-, changu; wingi: vi-, vyangu",
      [
        "KI-VI/KI-CHI hutumia ki- umoja, vi- wingi.",
        "Kimilikishi: changu umoja, vyangu wingi.",
      ],
    ),
    q1(
      "k6a-ki-vi-26",
      "advanced",
      "Soma kifungu. Wingi wa nomino iliyopigiwa mstari ni nini?",
      mcq(["vyombo", "chombo", "viti", "chenge"], 0),
      "vyombo",
      [
        "chombo ni KI-CHI; wingi wake ni vyombo.",
        "vyombo ni wingi sahihi cha KI-CHI.",
      ],
      passage(
        "prose",
        [
          "Mzee Omondi alikimbiza safari ya sokoni. Alinunua [chombo] kipya na kusafisha kila chombo chake cha zamani. Vyombo vyote vilikuwa tayari kwa matengenezo ya bwawa.",
        ],
        { title: "Kikao cha Mzee Omondi" },
      ),
    ),
    q1(
      "k6a-ki-vi-27",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa?",
      mcq(
        [
          "Chumba changu kina viti vinne vizuri.",
          "Chumba changu vina viti vinne vizuri.",
          "Chumba changu kina viti vinne mazuri.",
          "Chumba changu vina viti vinne mazuri.",
        ],
        0,
      ),
      "Chumba changu kina viti vinne vizuri.",
      [
        "chumba ni KI-VI; kina, viti, vizuri zote sahihi.",
        "Umoja: changu, kina; wingi: viti, vizuri.",
      ],
    ),
    bq({
      key: "k6a-ki-vi-28",
      difficulty: "advanced",
      prompt:
        "Mwanafunzi aliandika sentensi 'Vifaa vyangu ni kizuri'. Taja makosa mawili na uandike sentensi sahihi.",
      answer: text(["vyangu ni vipya", "vipya si kizuri"]),
      finalAnswer: "Vifaa vyangu ni vipya.",
      steps: [
        [
          "Vifaa ni wingi, hivyo kimilikishi vyangu ni sahihi lakini kivumishi lazima kiwe '-pya' au '-zuri' kwa umbo sahihi.",
          "Kizuri ni umoja; kwa wingi ni vizuri au vipya.",
          "M1",
        ],
        [
          "Sentensi sahihi: Vifaa vyangu ni vipya.",
          "Wingi hutumia vy- na vivumishi vya wingi.",
          "A1",
        ],
      ],
      notes: ["Kizuri ni umoja; kwa wingi ni vizuri."],
    }),
    q1(
      "k6a-ki-vi-29",
      "advanced",
      "Ni ipi ni tofauti kati ya 'kitu' na 'chombo' kulingana na ngeli?",
      mcq(
        [
          "kitu ni KI-VI, chombo ni KI-CHI",
          "kitu ni KI-CHI, chombo ni KI-VI",
          "Zote ni KI-VI",
          "Zote ni KI-CHI",
        ],
        0,
      ),
      "kitu ni KI-VI, chombo ni KI-CHI",
      [
        "kitu huanza na ki-, chombo huanza na chi-.",
        "Mwanzo wa nomino unaonyesha ngeli.",
      ],
    ),
    q1(
      "k6a-ki-vi-30",
      "advanced",
      "Tumia nomino sahihi: 'Mama amenunua ___ (wingi wa kikombe) sokoni.'",
      mcq(["vikombe", "kikombe", "vifaa", "chombo"], 0),
      "vikombe",
      ["vikombe ni wingi wa kikombe.", "KI-VI hubadilisha ki- kuwa vi-."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ngeli ya LI-YA                                                   */
/* ------------------------------------------------------------------ */

const liYaJedwali = table(
  ["Umoja (li-)", "Wingi (ya-)", "Kimilikishi", "Mfano wa sentensi"],
  [
    ["jino", "meno", "langu / yangu", "Jino langu linauma."],
    ["jicho", "macho", "langu / yangu", "Jicho langu linang'aa."],
    ["jina", "majina", "langu / yangu", "Jina langu ni Kamau."],
    ["juzi", "majuzi", "langu / yangu", "Juzi langu ni tamu."],
  ],
  "Ngeli ya LI-YA",
  "Umoja hutumia li-, wingi hutumia ya- katika vivumishi.",
);

const liYaHatua = flow(
  "Jinsi ya kutambua ngeli ya LI-YA",
  [
    [
      "Tazama mwanzo wa nomino",
      "li-/ji- kwa umoja ni alama ya LI-YA.",
      "search",
    ],
    [
      "Tafuta wingi wake",
      "Wingi hutumia ma- au -a: jino-meno, jicho-macho.",
      "check",
    ],
    ["Patanisha na li-/ya-", "Umoja hutumia li-, wingi hutumia ya-.", "bulb"],
    ["Thibitisha kwa sentensi", "Jaribu sentensi ya umoja na wingi.", "eye"],
  ],
  { caption: "Hatua nne za kutambua ngeli ya LI-YA." },
);

const liYa = makeConcept({
  slug: "k6a-ngeli-li-ya",
  title: "Ngeli ya LI-YA",
  summary:
    "Ngeli ya LI-YA ina nomino kama jino, jicho, jina na juzi; umoja hutumia li- na wingi hutumia ya-.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya LI-YA",
      "Kutoa wingi sahihi wa nomino za LI-YA",
      "Kupatanisha LI-YA na vivumishi na vitenzi",
    ],
    explanation: [
      "Ngeli ya LI-YA ina nomino za viungo vya mwili na vitu vingine. Mifano ni jino, jicho, jina, juzi na koka. Umbo la umoja mara nyingi huanza na li- au ji-.",
      "Wingi wa LI-YA hutumia ma- au -a. Kwa hivyo jino huwa meno, jicho huwa macho, jina huwa majina, juzi huwa majuzi. Hata hivyo, vivumishi vya LI-YA hutumia li- kwa umoja na ya- kwa wingi.",
      "Umoja hutumia li-: jino langu, jicho langu, jina langu. Wingi hutumia ya-: meno yangu, macho yangu, majina yangu. Kivumishi cha umoja ni zuri, la, na wingi ni mazuri, ya. Tunasema jino zuri na meno mazuri; jicho zuri na macho mazuri.",
      "Tena kumbuka: LI-YA ni tofauti na KI-VI. KI-VI hutumia ki-/vi-, LI-YA hutumia li-/ya-. Ukitofautisha miiba ya vivumishi, utajua ni ngeli ipi.",
    ],
    keyFacts: [
      {
        title: "LI-YA",
        statement: "Umoja: jino, jicho, jina; wingi: meno, macho, majina.",
      },
      {
        title: "Vivumishi",
        statement:
          "Umoja hutumia li-: zuri, langu; wingi hutumia ya-: mazuri, yangu.",
      },
      {
        title: "Kimilikishi",
        statement: "Umoja: langu, lako; wingi: yangu, yako.",
      },
      {
        title: "Tofauti",
        statement: "KI-VI hutumia ki-/vi-; LI-YA hutumia li-/ya-.",
      },
    ],
    workedExample: {
      problem:
        "Toa wingi wa 'jicho' na 'jina', kisha patanisha na kimilikishi.",
      diagram: liYaJedwali,
      steps: [
        "jicho ni LI-YA, hivyo wingi wake ni macho.",
        "jina ni LI-YA, hivyo wingi wake ni majina.",
        "Kimilikishi: jicho langu, macho yangu; jina langu, majina yangu.",
      ],
      answer:
        "Macho ni wingi wa jicho na majina ni wingi wa jina; kimilikishi ni langu umoja na yangu wingi.",
    },
    commonMistakes: [
      "Kuchanganya LI-YA na KI-VI; LI-YA hutumia li-/ya-, KI-VI hutumia ki-/vi-",
      "Kuwaamini kwamba LI-YA haina wingi; jino-meno, jicho-macho",
      "Kutumia vyangu kwa LI-YA; LI-YA hutumia yangu",
      "Kusahau kwamba KI-VI na LI-YA zote zina vivumishi tofauti",
    ],
    realLifeLink:
      "Viungo vya mwili ni mifano ya LI-YA: meno, macho, majina. Unapotamka 'macho yangu' au 'meno yangu', unatumia ngeli ya LI-YA.",
    diagrams: [liYaJedwali, liYaHatua, ngeliSim("LI-YA", "wingi")],
  },
  principles: [
    {
      kind: "definition",
      title: "LI-YA",
      statement:
        "LI-YA ni ngeli ya nomino zinazotumia li- kwa umoja na ya- kwa wingi.",
    },
    {
      kind: "convention",
      title: "Wingi",
      statement:
        "LI-YA huwa na wingi wa ma- au -a: jino-meno, jicho-macho, jina-majina.",
    },
  ],
  questions: [
    q1(
      "k6a-li-ya-01",
      "foundation",
      "Nomino 'jino' iko katika ngeli gani?",
      mcq(["LI-YA", "KI-VI", "A-WA", "I-ZI"], 0),
      "LI-YA",
      ["jino ni LI-YA; umoja hutumia li-.", "LI-YA hutumia li- kwa umoja."],
    ),
    q1(
      "k6a-li-ya-02",
      "foundation",
      "Ni ipi ni wingi sahihi ya 'jicho'?",
      mcq(["macho", "jicho", "vyacho", "machoche"], 0),
      "macho",
      ["LI-YA huwa na wingi wa ma- au -a.", "macho ni wingi wa jicho."],
    ),
    q1(
      "k6a-li-ya-03",
      "foundation",
      "Umbo la umoja wa 'majina' ni nini?",
      mcq(["jina", "jinana", "vijina", "majina"], 0),
      "jina",
      ["majina ni wingi wa jina.", "LI-YA: jina ni umoja, majina ni wingi."],
    ),
    q1(
      "k6a-li-ya-04",
      "foundation",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Jino langu linauma.",
          "Jino changu linauma.",
          "Jino langu linaua.",
          "Jino vyangu linauma.",
        ],
        0,
      ),
      "Jino langu linauma.",
      [
        "LI-YA umoja hutumia li-: langu, lina.",
        "jino langu ni patanisho sahihi.",
      ],
    ),
    q1(
      "k6a-li-ya-05",
      "foundation",
      "Ni nomino ipi iliyoko katika ngeli ya LI-YA?",
      mcq(["jicho", "kiti", "nyumba", "mtoto"], 0),
      "jicho",
      ["jicho ni LI-YA; huanza na ji-/li-.", "KI-VI ni kiti, A-WA ni mtoto."],
    ),
    q1(
      "k6a-li-ya-06",
      "foundation",
      "Ni ipi ni wingi sahihi ya 'juzi'?",
      mcq(["majuzi", "vijuzi", "juzi", "majuza"], 0),
      "majuzi",
      ["juzi ni LI-YA; wingi wake ni majuzi.", "majuzi ni wingi sahihi."],
    ),
    q1(
      "k6a-li-ya-07",
      "foundation",
      "Patanisha: jicho ___ ni zuri.",
      mcq(["langu", "changu", "yangu", "vyangu"], 0),
      "langu",
      ["LI-YA umoja hutumia li-: langu.", "changu ni KI-VI."],
    ),
    q1(
      "k6a-li-ya-08",
      "foundation",
      "Ni ipi ni sentensi sahihi ya wingi?",
      mcq(
        [
          "Meno yangu ni mazuri.",
          "Meno changu ni mazuri.",
          "Meno vyangu ni mazuri.",
          "Meno langu ni mazuri.",
        ],
        0,
      ),
      "Meno yangu ni mazuri.",
      ["LI-YA wingi hutumia ya-: yangu, mazuri.", "Meno ni wingi."],
    ),
    q1(
      "k6a-li-ya-09",
      "foundation",
      "Ni ipi ni tofauti kati ya LI-YA na KI-VI?",
      mcq(
        [
          "LI-YA hutumia li-/ya-, KI-VI hutumia ki-/vi-",
          "LI-YA haina wingi",
          "KI-VI hutumia li-",
          "Zote zinatumia ma-",
        ],
        0,
      ),
      "LI-YA hutumia li-/ya-, KI-VI hutumia ki-/vi-",
      ["Vivumishi ni tofauti.", "LI-YA: li-/ya-, KI-VI: ki-/vi-."],
    ),
    q1(
      "k6a-li-ya-10",
      "standard",
      "Kulingana na jedwali, 'jina' ni nomino ya ngeli gani?",
      mcq(["LI-YA", "KI-VI", "U-I", "A-NA"], 0),
      "LI-YA",
      ["jina ni LI-YA; huanza na ji-.", "LI-YA hutumia li- kwa umoja."],
      liYaJedwali,
    ),
    q1(
      "k6a-li-ya-11",
      "standard",
      "Sentensi 'Majina yangu ni matamu' inatumia vivumishi vyenye umbo gani?",
      mcq(["ki-", "vi-", "ya-", "ma-"], 2),
      "ya-",
      [
        "majina ni wingi, hivyo hutumia ya-.",
        "ya- ni vivumishi vya LI-YA kwa wingi.",
      ],
    ),
    q1(
      "k6a-li-ya-12",
      "standard",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Macho yangu ni mazuri.",
          "Macho changu ni mazuri.",
          "Macho vyangu ni mazuri.",
          "Macho langu ni mazuri.",
        ],
        0,
      ),
      "Macho yangu ni mazuri.",
      ["Macho ni wingi, hivyo yangu na mazuri.", "changu ni umoja."],
    ),
    q1(
      "k6a-li-ya-13",
      "standard",
      "'Jino' ni LI-YA. Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Jino langu ni zuri.",
          "Jino langu ni nzuri.",
          "Jino vyangu ni zuri.",
          "Jino changu ni zuri.",
        ],
        0,
      ),
      "Jino langu ni zuri.",
      ["LI-YA umoja hutumia li- na zuri.", "langu ni sahihi."],
    ),
    q1(
      "k6a-li-ya-14",
      "standard",
      "Tumia nomino sahihi: 'Mwanafunzi anauma ___ (wingi wa jino).'",
      mcq(["meno", "jino", "macho", "majina"], 0),
      "meno",
      ["meno ni wingi wa jino.", "LI-YA huwa na wingi wa ma-."],
    ),
    q1(
      "k6a-li-ya-15",
      "standard",
      "Ni ipi ni mchanganyiko sahihi?",
      mcq(
        [
          "Jino langu, meno yangu",
          "Jino yangu, meno yangu",
          "Jino langu, meno langu",
          "Jino vyangu, meno vyangu",
        ],
        0,
      ),
      "Jino langu, meno yangu",
      ["Umoja hutumia langu, wingi hutumia yangu.", "jino umoja, meno wingi."],
    ),
    q1(
      "k6a-li-ya-16",
      "standard",
      "Kulingana na mchoro, hatua ya tatu ya kutambua LI-YA ni ipi?",
      mcq(
        [
          "Kutoa wingi",
          "Kutambua mwanzo wa nomino",
          "Patanisha na li-/ya-",
          "Kuhesabu silabi",
        ],
        2,
      ),
      "Patanisha na li-/ya-",
      ["Hatua ya tatu ni kuunganisha vivumishi.", "LI-YA hutumia li-/ya-."],
      liYaHatua,
    ),
    q1(
      "k6a-li-ya-17",
      "standard",
      "Ni nomino ipi pekee yenye wingi 'macho'?",
      mcq(["jicho", "jino", "jina", "juzi"], 0),
      "jicho",
      ["macho ni wingi wa jicho pekee.", "jino-meno, jina-majina, juzi-majuzi."],
    ),
    q1(
      "k6a-li-ya-18",
      "advanced",
      "Ni sentensi ipi inatumia upatanisho sahihi wa LI-YA?",
      mcq(
        [
          "Macho yangu mawili ni mazuri sana.",
          "Macho changu mawili ni mazuri sana.",
          "Jicho langu ni mazuri.",
          "Meno langu ni mazuri.",
        ],
        0,
      ),
      "Macho yangu mawili ni mazuri sana.",
      [
        "Macho ni wingi: yangu, mazuri.",
        "Jicho ni umoja: langu, zuri; meno ni wingi.",
      ],
    ),
    q1(
      "k6a-li-ya-19",
      "advanced",
      "Sentensi 'Majina changu ni matamu' inamaanisha nini kuhusu 'majina'?",
      mcq(
        [
          "Ni umoja na changu",
          "Ni wingi na changu",
          "Ni wingi na yangu",
          "Ni umoja na yangu",
        ],
        2,
      ),
      "Ni wingi na yangu",
      ["majina ni wingi, hivyo kimilikishi ni yangu.", "changu ni umoja."],
    ),
    q1(
      "k6a-li-ya-20",
      "advanced",
      "Ni ipi ni sentensi yenye kosa la patanisho?",
      mcq(
        [
          "Jino langu ni zuri.",
          "Meno yangu ni mazuri.",
          "Macho yangu ni mazuri.",
          "Jina langu ni mazuri.",
        ],
        3,
      ),
      "Jina langu ni mazuri.",
      [
        "jina ni umoja, hivyo lazima 'zuri', si 'mazuri'.",
        "mazuri ni kwa wingi.",
      ],
    ),
    bq({
      key: "k6a-li-ya-21",
      difficulty: "standard",
      prompt:
        "Taja wingi wa 'jino' na 'jicho', kisha ulifanye sentensi moja kwa kila moja.",
      answer: text(["meno", "macho"]),
      finalAnswer: "Meno na macho",
      steps: [
        [
          "jino ni LI-YA, hivyo wingi wake ni meno.",
          "LI-YA huwa na wingi wa ma- au -a.",
          "B1",
        ],
        [
          "jicho ni LI-YA, hivyo wingi wake ni macho.",
          "LI-YA huwa na wingi wa ma- au -a.",
          "B1",
        ],
        [
          "Mfano: Meno yangu ni mazuri. Macho yangu ni mazuri.",
          "Wingi hutumia ya- na ma-.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "k6a-li-ya-22",
      difficulty: "standard",
      prompt:
        "Andika sentensi mbili: moja kwa 'jina' na nyingine kwa 'majina' ukitumia kimilikishi '-angu'.",
      answer: text(["jina langu", "majina yangu"]),
      finalAnswer: "Jina langu ni Kamau. Majina yangu ni Kamau na Atieno.",
      steps: [
        [
          "jina ni umoja, hivyo kimilikishi ni langu.",
          "Umoja hutumia li-: langu.",
          "B1",
        ],
        [
          "majina ni wingi, hivyo kimilikishi ni yangu.",
          "Wingi hutumia ya-: yangu.",
          "B1",
        ],
        [
          "Mfano: Jina langu ni Kamau. Majina yangu ni Kamau na Atieno.",
          "Sentensi lazima iwe na patanisho sahihi.",
          "A1",
        ],
      ],
    }),
    q1(
      "k6a-li-ya-23",
      "standard",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Meno yangu ni mazuri.",
          "Meno changu ni mazuri.",
          "Jino langu ni mazuri.",
          "Macho changu ni mazuri.",
        ],
        0,
      ),
      "Meno yangu ni mazuri.",
      ["Meno ni wingi na mazuri ni sahihi.", "Jino ni umoja: zuri."],
    ),
    q1(
      "k6a-li-ya-24",
      "advanced",
      "Mwanafunzi aliandika 'Jicho vyangu ni mazuri'. Ni kosa gani alilofanya?",
      mcq(
        [
          "Alitumia vyangu badala ya langu",
          "Alitumia mazuri badala ya zuri",
          "Alitumia jicho badala ya macho",
          "Hakuna kosa",
        ],
        0,
      ),
      "Alitumia vyangu badala ya langu",
      ["jicho ni umoja, hivyo kimilikishi ni langu.", "vyangu ni cha KI-VI."],
    ),
    q1(
      "k6a-li-ya-25",
      "advanced",
      "Ni ipi ni seti ya vivumishi sahihi za LI-YA?",
      mcq(
        [
          "Umoja: li-, langu; wingi: ya-, yangu",
          "Umoja: ki-, changu; wingi: vi-, vyangu",
          "Umoja: li-, changu; wingi: ya-, vyangu",
          "Umoja: ki-, langu; wingi: vi-, yangu",
        ],
        0,
      ),
      "Umoja: li-, langu; wingi: ya-, yangu",
      ["LI-YA hutumia li- umoja, ya- wingi.", "Kimilikishi: langu, yangu."],
    ),
    q1(
      "k6a-li-ya-26",
      "advanced",
      "Soma kifungu. Wingi wa nomino iliyopigiwa mstari ni nini?",
      mcq(["macho", "jicho", "meno", "majina"], 0),
      "macho",
      [
        "Jicho ni LI-YA; wingi wake ni macho.",
        "Macho ni nomino iliyopigiwa mstari.",
      ],
      passage(
        "prose",
        [
          "Amina alitazama kwenye kioo. [Jicho] lake lilikuwa limechoka kwa sababu ya kusoma kitabu kwa muda mrefu. Alifumba macho yake kwa dakika chache.",
        ],
        { title: "Amina na kioo" },
      ),
    ),
    q1(
      "k6a-li-ya-27",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa?",
      mcq(
        [
          "Jina langu ni mazuri.",
          "Majina yangu ni mazuri.",
          "Meno langu ni mazuri.",
          "Macho yangu ni zuri.",
        ],
        1,
      ),
      "Majina yangu ni mazuri.",
      ["majina ni wingi: yangu, mazuri.", "jina ni umoja: langu, zuri."],
    ),
    bq({
      key: "k6a-li-ya-28",
      difficulty: "advanced",
      prompt:
        "Mwanafunzi aliandika 'Meno langu ni mazuri'. Taja makosa mawili na uandike sentensi sahihi.",
      answer: text(["yangu ni mazuri", "meno yangu ni mazuri"]),
      finalAnswer: "Meno yangu ni mazuri.",
      steps: [
        [
          "Meno ni wingi, hivyo kimilikishi lazima iwe yangu, si langu.",
          "Wingi hutumia ya-: yangu.",
          "M1",
        ],
        [
          "Sentensi sahihi: Meno yangu ni mazuri.",
          "Wingi hutumia ya- na ma-.",
          "A1",
        ],
      ],
      notes: ["Langu ni umoja; yangu ni wingi."],
    }),
    q1(
      "k6a-li-ya-29",
      "advanced",
      "Ni ipi ni tofauti kati ya 'jino' na 'kiti' kulingana na ngeli?",
      mcq(
        [
          "jino ni LI-YA, kiti ni KI-VI",
          "jino ni KI-VI, kiti ni LI-YA",
          "Zote ni LI-YA",
          "Zote ni KI-VI",
        ],
        0,
      ),
      "jino ni LI-YA, kiti ni KI-VI",
      [
        "jino hutumia li-/ya-, kiti hutumia ki-/vi-.",
        "Mwanzo na vivumishi huonyesha ngeli.",
      ],
    ),
    q1(
      "k6a-li-ya-30",
      "advanced",
      "Tumia nomino sahihi: 'Daktari alichunguza ___ (wingi wa jicho) kwa makini.'",
      mcq(["macho", "jicho", "vyacho", "machoche"], 0),
      "macho",
      ["macho ni wingi wa jicho.", "LI-YA huwa na wingi wa ma-."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Nyakati za vitenzi                                                */
/* ------------------------------------------------------------------ */

const nyakatiJedwali = table(
  ["Wakati", "Kiambishi", "Mfano", "Maana"],
  [
    ["Sasa", "-na-", "anasoma", "anasoma sasa"],
    ["Zamani", "-li-", "alisoma", "alisoma zamani"],
    ["Baadaye", "-ta-", "atasoma", "atasoma baadaye"],
    ["Tayari", "-me-", "amesoma", "ameshasoma tayari"],
  ],
  "Nyakati za vitenzi",
  "Vitenzi hubadilisha kiambishi kulingana na wakati.",
);

const nyakatiHatua = flow(
  "Jinsi ya kutumia nyakati za vitenzi",
  [
    [
      "Tambua wakati",
      "Soma sentensi na uone wakati: sasa, zamani au baadaye.",
      "eye",
    ],
    ["Chagua kiambishi", "Sasa: -na-, zamani: -li-, baadaye: -ta-.", "search"],
    ["Patanisha na nafsi", "Tumia nafsi sahihi: a-, u-, tu-, m-.", "bulb"],
    [
      "Thibitisha kwa sentensi",
      "Jaribu sentensi na uangalie kama inasikika vizuri.",
      "check",
    ],
  ],
  { caption: "Hatua nne za kutumia nyakati za vitenzi." },
);

const nyakati = makeConcept({
  slug: "k6a-nyakati-vitenzi",
  title: "Nyakati za vitenzi",
  summary:
    "Vitenzi hubadilika kulingana na wakati: -na- kwa sasa, -li- kwa zamani na -ta- kwa baadaye.",
  lesson: {
    objectives: [
      "Kueleza nyakati za vitenzi: -na-, -li-, -ta-",
      "Kuchagua kiambishi sahihi kulingana na wakati",
      "Kutoa sentensi sahihi za nyakati tofauti",
    ],
    explanation: [
      "Nyakati za vitenzi huonyesha wakati tendo linapotokea. Kiambishi -na- hutumika kwa sasa: anasoma, wanakula. Kiambishi -li- hutumika kwa zamani: alisoma, walikula. Kiambishi -ta- hutumika kwa baadaye: atasoma, watakula.",
      "Kila kitenzi kina mshakato unaobadilika kulingana na wakati. Mzizi wa som- hubaki sawa; kinachobadilika ni kiambishi kati ya nafsi na mzizi. Tunasema a-na-som-a, a-li-som-a, a-ta-som-a.",
      "Nafsi pia hubadilisha kiambishi: mimi (ni-), wewe (u-), yeye (a-), sisi (tu-), nyinyi (m-), wao (wa-). Kwa hivyo ni-na-soma, u-na-soma, a-na-soma, tu-na-soma, m-na-soma, wa-na-soma.",
      "Kumbuka pia -me- kwa kutimiza au tayari: amesoma, -ja- au -kwenda- kwa baadaye: amekwenda kusoma, amejasoma. Lakini -na-, -li- na -ta- ni za msingi za Grade 6.",
    ],
    keyFacts: [
      {
        title: "-na-",
        statement: "Sasa: anasoma, wanakula, ninakimbia.",
      },
      {
        title: "-li-",
        statement: "Zamani: alisoma, walikula, nilikimbia.",
      },
      {
        title: "-ta-",
        statement: "Baadaye: atasoma, watakula, nitakimbia.",
      },
      {
        title: "-me-",
        statement: "Tayari: amesoma, nimesoma, tumesoma.",
      },
    ],
    workedExample: {
      problem:
        "Andika sentensi za 'soma' kwa nyakati tatu: sasa, zamani na baadaye.",
      diagram: nyakatiHatua,
      steps: [
        "Sasa: anasoma (a- + na + som + a).",
        "Zamani: alisoma (a- + li + som + a).",
        "Baadaye: atasoma (a- + ta + som + a).",
      ],
      answer: "Anasoma sasa, alisoma zamani, atasoma baadaye.",
    },
    commonMistakes: [
      "Kuchanganya -na- na -li-; -na- ni sasa, -li- ni zamani",
      "Kusahau kiambishi -ta- kwa baadaye; atasoma, si alisoma",
      "Kuchanganya nafsi na wakati; ni-na-soma, si na-ni-soma",
      "Kusahau kiambishi cha mwisho -a",
    ],
    realLifeLink:
      "Unapotamka 'ninakula', 'nilila' na 'nitakula', unatumia nyakati za vitenzi. Unaposema hadithi, unapitia nyakati tatu hivi.",
    diagrams: [nyakatiJedwali, nyakatiHatua],
  },
  principles: [
    {
      kind: "convention",
      title: "Sasa",
      statement: "-na- hutumika kwa vitendo vinavyofanyika sasa hivi.",
    },
    {
      kind: "convention",
      title: "Zamani",
      statement: "-li- hutumika kwa vitendo vilivyofanyika zamani.",
    },
    {
      kind: "convention",
      title: "Baadaye",
      statement: "-ta- hutumika kwa vitendo vitakavyofanyika baadaye.",
    },
  ],
  questions: [
    q1(
      "k6a-nyakati-01",
      "foundation",
      "Kiambishi gani hutumika kwa wakati wa sasa?",
      mcq(["-na-", "-li-", "-ta-", "-me-"], 0),
      "-na-",
      ["-na- hutumika kwa sasa: anasoma.", "-li- ni zamani, -ta- ni baadaye."],
    ),
    q1(
      "k6a-nyakati-02",
      "foundation",
      "Mgeni ___ chakula sasa hivi. (kula, wakati wa sasa)",
      mcq(["anakula", "alikula", "atacula", "amekula"], 0),
      "anakula",
      ["Sasa hutumia -na-: a-na-kul-a.", "anakula ni sahihi."],
    ),
    q1(
      "k6a-nyakati-03",
      "foundation",
      "Alisoma kitabu jana. Wakati wa kitendo ni nini?",
      mcq(["Zamani", "Sasa", "Baadaye", "Tayari"], 0),
      "Zamani",
      ["alisoma hutumia -li-.", "-li- ni zamani."],
    ),
    q1(
      "k6a-nyakati-04",
      "foundation",
      "Wakati wa baadaye hutumia kiambishi gani?",
      mcq(["-ta-", "-na-", "-li-", "-me-"], 0),
      "-ta-",
      ["-ta- hutumika kwa baadaye: atasoma.", "-na- ni sasa."],
    ),
    q1(
      "k6a-nyakati-05",
      "foundation",
      "Mwanafunzi ___ mtihani kesho. (fanya mtihani, wakati wa baadaye)",
      mcq(["atifanya", "anafanya", "alifanya", "amefanya"], 0),
      "atifanya",
      ["Baadaye hutumia -ta-: a-ta-fany-a.", "atifanya ni sahihi."],
    ),
    q1(
      "k6a-nyakati-06",
      "foundation",
      "Ni ipi ni sentensi ya wakati wa sasa?",
      mcq(
        [
          "Wanacheza mpira sasa.",
          "Walicheza mpira jana.",
          "Watacheza mpira kesho.",
          "Wamecheza mpira tayari.",
        ],
        0,
      ),
      "Wanacheza mpira sasa.",
      ["wanacheza hutumia -na-.", "-na- ni sasa."],
    ),
    q1(
      "k6a-nyakati-07",
      "foundation",
      "Ni ipi ni sentensi ya wakati wa zamani?",
      mcq(
        [
          "Nilikwenda sokoni jana.",
          "Ninaenda sokoni sasa.",
          "Nitaenda sokoni kesho.",
          "Nimeenda sokoni tayari.",
        ],
        0,
      ),
      "Nilikwenda sokoni jana.",
      ["nilikwenda hutumia -li-.", "-li- ni zamani."],
    ),
    q1(
      "k6a-nyakati-08",
      "foundation",
      "Tunasema 'alitembea' — '-li-' ina maana gani?",
      mcq(
        [
          "Aliitembea zamani",
          "Anatembea sasa",
          "Atatembea baadaye",
          "Amekwenda kutembea",
        ],
        0,
      ),
      "Aliitembea zamani",
      ["-li- hutumika kwa zamani.", "alitembea ni zamani."],
    ),
    q1(
      "k6a-nyakati-09",
      "foundation",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Mimi ninasoma kitabu.",
          "Mimi nasoma kitabu.",
          "Mimi nalisoma kitabu.",
          "Mimi natoma kitabu.",
        ],
        0,
      ),
      "Mimi ninasoma kitabu.",
      ["ninasoma ni sahihi: ni- + na + som + a.", "nasoma ni makosa."],
    ),
    q1(
      "k6a-nyakati-10",
      "standard",
      "Kulingana na jedwali, '-ta-' ina maana gani?",
      mcq(["Sasa", "Zamani", "Baadaye", "Tayari"], 2),
      "Baadaye",
      ["-ta- hutumika kwa baadaye: atasoma.", "Baadaye ni wakati wa baadaye."],
      nyakatiJedwali,
    ),
    q1(
      "k6a-nyakati-11",
      "standard",
      "Mzee ___ mti jana. (panda, wakati wa zamani)",
      mcq(["alipanda", "anapanda", "atapanda", "amepanda"], 0),
      "alipanda",
      ["Zamani hutumia -li-: a-li-pand-a.", "alipanda ni sahihi."],
    ),
    q1(
      "k6a-nyakati-12",
      "standard",
      "Tunaenda ziara mwishoni mwa wiki. Mshindo ni upi?",
      mcq(["Sasa", "Zamani", "Baadaye", "Tayari"], 2),
      "Baadaye",
      ["Mwishoni mwa wiki ni baadaye, hivyo -ta-.", "Baadaye hutumia -ta-."],
    ),
    q1(
      "k6a-nyakati-13",
      "standard",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Watakula chakula kesho.",
          "Walila chakula kesho.",
          "Walikula chakula kesho.",
          "Wamekula chakula kesho.",
        ],
        0,
      ),
      "Watakula chakula kesho.",
      ["watakula hutumia -ta- kwa baadaye.", "-ta- ni baadaye."],
    ),
    q1(
      "k6a-nyakati-14",
      "standard",
      "Mwanafunzi anasoma. Msingi wa '-na-' ni nini?",
      mcq(["Sasa", "Zamani", "Baadaye", "Tayari"], 0),
      "Sasa",
      ["-na- ni sasa: anasoma.", "-li- ni zamani."],
    ),
    q1(
      "k6a-nyakati-15",
      "standard",
      "Tumia '-li-' vizuri: 'Mimi ___ kalamu jana.' (kupoteza)",
      mcq(["nilipoteza", "ninapoteza", "nitapoteza", "namepoteza"], 0),
      "nilipoteza",
      ["Zamani hutumia -li-: ni-li-potez-a.", "nilipoteza ni sahihi."],
    ),
    q1(
      "k6a-nyakati-16",
      "standard",
      "Kulingana na mchoro, hatua ya tatu ya kutumia nyakati ni ipi?",
      mcq(
        [
          "Tambua wakati",
          "Chagua kiambishi",
          "Patanisha na nafsi",
          "Thibitisha kwa sentensi",
        ],
        2,
      ),
      "Patanisha na nafsi",
      ["Hatua ya tatu ni kuunganisha nafsi.", "Nafsi ni a-, u-, tu-, m-."],
      nyakatiHatua,
    ),
    q1(
      "k6a-nyakati-17",
      "standard",
      "Tunga kitenzi 'soma' katika wakati wa sasa kwa 'wewe':",
      mcq(
        ["Wewe unasoma", "Wewe unalisoma", "Wewe unagasoma", "Wewe unatoma"],
        0,
      ),
      "Wewe unasoma",
      ["unasoma ni sahihi: u- + na + som + a.", "unalisoma ni makosa."],
    ),
    q1(
      "k6a-nyakati-18",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa?",
      mcq(
        [
          "Watacheza mpira kesho asubuhi.",
          "Wanacheza mpira kesho asubuhi.",
          "Walicheza mpira jana asubuhi.",
          "Wamecheza mpira tayari.",
        ],
        0,
      ),
      "Watacheza mpira kesho asubuhi.",
      ["kesho ni baadaye, hivyo -ta-.", "watacheza ni sahihi."],
    ),
    q1(
      "k6a-nyakati-19",
      "advanced",
      "Sentensi 'Nimekula chakula' inamaanisha nini?",
      mcq(
        ["Ninataka kula", "Nimekula tayari", "Nitakula baadaye", "Nilila jana"],
        1,
      ),
      "Nimekula tayari",
      ["-me- hutumika kwa kutimiza au tayari.", "nimekula ni tayari."],
    ),
    q1(
      "k6a-nyakati-20",
      "advanced",
      "Ni ipi ni sentensi yenye kosa la wakati?",
      mcq(
        [
          "Mimi ninasoma kitabu.",
          "Mimi nilisoma kitabu jana.",
          "Mimi nitasoma kitabu kesho.",
          "Mimi nilisoma kitabu kesho.",
        ],
        3,
      ),
      "Mimi nilisoma kitabu kesho.",
      ["kesho ni baadaye, hivyo lazima -ta-, si -li-.", "-li- ni zamani."],
    ),
    bq({
      key: "k6a-nyakati-21",
      difficulty: "standard",
      prompt:
        "Andika sentensi za 'kula' kwa nyakati tatu: sasa, zamani na baadaye.",
      answer: text(["anakula", "alikula", "atacula"]),
      finalAnswer: "Anakula sasa, alikula zamani, atacula baadaye.",
      steps: [
        ["Sasa: a-na-kul-a = anakula.", "-na- hutumika kwa sasa.", "B1"],
        ["Zamani: a-li-kul-a = alikula.", "-li- hutumika kwa zamani.", "B1"],
        ["Baadaye: a-ta-kul-a = atacula.", "-ta- hutumika kwa baadaye.", "B1"],
      ],
    }),
    bq({
      key: "k6a-nyakati-22",
      difficulty: "standard",
      prompt:
        "Andika sentensi mbili: moja kwa 'panda' wakati wa zamani na nyingine wakati wa baadaye.",
      answer: text(["alipanda", "atapanda"]),
      finalAnswer: "Alipanda jana. Atapanda kesho.",
      steps: [
        ["Zamani: a-li-pand-a = alipanda.", "-li- hutumika kwa zamani.", "B1"],
        [
          "Baadaye: a-ta-pand-a = atapanda.",
          "-ta- hutumika kwa baadaye.",
          "B1",
        ],
      ],
    }),
    q1(
      "k6a-nyakati-23",
      "standard",
      "Ni ipi ni sentensi sahihi?",
      mcq(
        [
          "Tunasoma kitabu leo.",
          "Tulisoma kitabu kesho.",
          "Tunasoma kitabu jana.",
          "Tumesoma kitabu kesho.",
        ],
        0,
      ),
      "Tunasoma kitabu leo.",
      ["tunasoma ni sahihi: tu- + na + som + a.", "-na- ni sasa."],
    ),
    q1(
      "k6a-nyakati-24",
      "advanced",
      "Mwanafunzi aliandika 'Watakula chakula jana'. Ni kosa gani?",
      mcq(
        [
          "Alitumia -ta- badala ya -li-",
          "Alitumia -li- badala ya -ta-",
          "Alitumia -na- badala ya -ta-",
          "Hakuna kosa",
        ],
        0,
      ),
      "Alitumia -ta- badala ya -li-",
      ["jana ni zamani, hivyo lazima -li-.", "-ta- ni baadaye."],
    ),
    q1(
      "k6a-nyakati-25",
      "advanced",
      "Ni ipi ni seti ya vitendo sahihi za nyakati?",
      mcq(
        [
          "Sasa: anasoma, Zamani: alisoma, Baadaye: atasoma",
          "Sasa: alisoma, Zamani: anasoma, Baadaye: atasoma",
          "Sasa: atasoma, Zamani: alisoma, Baadaye: anasoma",
          "Sasa: anasoma, Zamani: atasoma, Baadaye: alisoma",
        ],
        0,
      ),
      "Sasa: anasoma, Zamani: alisoma, Baadaye: atasoma",
      ["-na- sasa, -li- zamani, -ta- baadaye.", "Seti sahihi ni A."],
    ),
    q1(
      "k6a-nyakati-26",
      "advanced",
      "Soma kifungu. Wakati wa kitendo kilichopigiwa mstari ni gani?",
      mcq(["Zamani", "Sasa", "Baadaye", "Tayari"], 0),
      "Zamani",
      ["alimtuma hutumia -li-.", "-li- ni zamani."],
      passage(
        "prose",
        [
          "Jana asubuhi, mama [alimtuma] Amina sokoni kununua mboga. Amina alikwenda haraka na kurudi kabla ya adhuhuri. Sasa anapika chakula cha mchana.",
        ],
        { title: "Asubuhi ya Amina" },
      ),
    ),
    q1(
      "k6a-nyakati-27",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa?",
      mcq(
        [
          "Walicheza mpira jana.",
          "Wanacheza mpira jana.",
          "Watacheza mpira jana.",
          "Wamecheza mpira jana.",
        ],
        0,
      ),
      "Walicheza mpira jana.",
      ["jana ni zamani, hivyo -li-.", "walicheza ni sahihi."],
    ),
    bq({
      key: "k6a-nyakati-28",
      difficulty: "advanced",
      prompt:
        "Mwanafunzi aliandika 'Nitasoma kitabu jana'. Taja makosa mawili na uandike sentensi sahihi.",
      answer: text(["nilisoma kitabu jana", "nilisoma kitabu"]),
      finalAnswer: "Nilisoma kitabu jana.",
      steps: [
        [
          "jana ni zamani, hivyo lazima -li-, si -ta-.",
          "-ta- ni baadaye.",
          "M1",
        ],
        [
          "Sentensi sahihi: Nilisoma kitabu jana.",
          "ni- + li + som + a = nilisoma.",
          "A1",
        ],
      ],
      notes: ["Jana ni zamani; kesho ni baadaye."],
    }),
    q1(
      "k6a-nyakati-29",
      "advanced",
      "Ni ipi ni tofauti kati ya '-na-' na '-me-'?",
      mcq(
        [
          "-na- ni sasa, -me- ni tayari",
          "-na- ni zamani, -me- ni baadaye",
          "-na- ni baadaye, -me- ni sasa",
          "Zote ni sawa",
        ],
        0,
      ),
      "-na- ni sasa, -me- ni tayari",
      [
        "-na- hutumika kwa sasa: anasoma.",
        "-me- hutumika kwa tayari: amesoma.",
      ],
    ),
    q1(
      "k6a-nyakati-30",
      "advanced",
      "Tumia '-ta-' sahihi: 'Sisi ___ kiunga mkono wiki ijayo.' (kutoa)",
      mcq(["tutatoa", "tunaotoa", "tulitoa", "tumeaotoa"], 0),
      "tutatoa",
      ["Baadaye hutumia -ta-: tu-ta-to-a.", "tutatoa ni sahihi."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Kauli za amri na masharti                                        */
/* ------------------------------------------------------------------ */

const amriJedwali = table(
  ["Aina", "Muundo", "Mfano", "Maana"],
  [
    ["Amri chanya", "Mzizi + -a", "Njoo!", "Kuja hapa"],
    ["Amri hasi", "Usi- + mzizi + -e", "Usikuje!", "Usikuje"],
    [
      "Masharti",
      "ukifanya... utapata",
      "Ukisoma, utafaulu",
      "Kama ukisoma, utafaulu",
    ],
  ],
  "Kauli za amri na masharti",
  "Amri hutumia mzizi bila nafsi; masharti hutumia -ki-.",
);

const amriHatua = flow(
  "Jinsi ya kutunga amri na masharti",
  [
    [
      "Tambua amri au masharti",
      "Amri ni amri ya kufanya; masharti ni sharti la kufanya.",
      "eye",
    ],
    [
      "Chagua muundo",
      "Amri: mzizi + -a; masharti: ukifanya... utapata.",
      "search",
    ],
    ["Ongeza kiambishi", "Amri hasi: usi-; masharti: -ki- na -ta-.", "bulb"],
    [
      "Thibitisha kwa sentensi",
      "Jaribu sentensi na uangalie kama inasikika vizuri.",
      "check",
    ],
  ],
  { caption: "Hatua nne za kutunga amri na masharti." },
);

const amriMasharti = makeConcept({
  slug: "k6a-kauli-amri-masharti",
  title: "Kauli za amri na masharti",
  summary:
    "Kauli ya amri hutumia mzizi bila nafsi (Njoo!, Funga!). Kauli ya masharti hutumia -ki- (Ukifanya, utapata).",
  lesson: {
    objectives: [
      "Kueleza kauli ya amri na kauli ya masharti",
      "Kutunga amri chanya na amri hasi",
      "Kutunga sentensi za masharti na matokeo",
    ],
    explanation: [
      "Kauli ya amri hutumiwa kuamuru au kuomba. Muundo wake ni mzizi wa kitenzi bila nafsi. Tunasema Njoo! (kuja), Funga! (kufunga), Soma! (kusoma), Pigia simu! (kupiga simu).",
      "Amri hasi hutumia kiambishi usi- na kiambishi -e mwishoni. Tunasema Usikuje! (usi- + kuja + -e), Usisome! (usi- + soma + -e), Usifunge! (usi- + funge + -e).",
      "Kauli ya masharti hutumia kiambishi -ki- kuonyesha sharti na -ta- kuonyesha matokeo. Tunasema Ukifanya kazi kwa bidii, utapata sifa. Ukisoma kwa bidii, utafaulu mtihani. Kama utapoteza kitabu, utalipa adhabu.",
      "Tofauti kati ya amri na masharti: amri ni amri moja kwa moja (Njoo!), masharti ni masharti na matokeo (Ukija, nitakupa zawadi). Amri hauna nafsi, masharti hutumia -ki- na -ta-.",
    ],
    keyFacts: [
      {
        title: "Amri chanya",
        statement: "Mzizi + -a: Njoo!, Funga!, Soma!",
      },
      {
        title: "Amri hasi",
        statement: "Usi- + mzizi + -e: Usikuje!, Usisome!, Usifunge!",
      },
      {
        title: "Masharti",
        statement: "Ukifanya... utapata; -ki- kwa sharti, -ta- kwa matokeo.",
      },
      {
        title: "Tofauti",
        statement: "Amri ni amri moja; masharti ni sharti na matokeo.",
      },
    ],
    workedExample: {
      problem: "Tunga amri chanya na amri hasi ya kitenzi 'funga'.",
      diagram: amriHatua,
      steps: [
        "Amri chanya: Funga! (mzizi + -a).",
        "Amri hasi: Usifunge! (usi- + funge + -e).",
      ],
      answer: "Amri chanya: Funga! Amri hasi: Usifunge!",
    },
    commonMistakes: [
      "Kutumia nafsi katika amri; amri haihitaji nafsi",
      "Kusahau kiambishi -e katika amri hasi; Usikuje!, si Usikuja!",
      "Kuchanganya amri na masharti; amri ni amri, masharti ni sharti",
      "Kusahau -ki- katika masharti; Ukifanya, si Utafanya",
    ],
    realLifeLink:
      "Unapotaka kumwambia mtu 'Njoo!' au 'Usikuje!', unatumia amri. Unapotaka kusema 'Ukifanya bidii, utafaulu', unatumia masharti.",
    diagrams: [amriJedwali, amriHatua],
  },
  principles: [
    {
      kind: "convention",
      title: "Amri",
      statement: "Amri hutumia mzizi bila nafsi: Njoo!, Funga!, Soma!",
    },
    {
      kind: "convention",
      title: "Amri hasi",
      statement: "Amri hasi hutumia usi- na -e: Usikuje!, Usisome!",
    },
    {
      kind: "convention",
      title: "Masharti",
      statement: "Masharti hutumia -ki- na -ta-: Ukifanya... utapata.",
    },
  ],
  questions: [
    q1(
      "k6a-amri-01",
      "foundation",
      "Ni ipi ni sentensi ya amri?",
      mcq(["Njoo hapa!", "Unakuja hapa.", "Ulitoka hapa.", "Utakuja hapa."], 0),
      "Njoo hapa!",
      ["Njoo! ni amri; haihitaji nafsi.", "Amri hutumia mzizi bila nafsi."],
    ),
    q1(
      "k6a-amri-02",
      "foundation",
      "Ni ipi ni amri hasi sahihi?",
      mcq(["Usikuje!", "Usikuja!", "Usi kuje!", "Uje!"], 0),
      "Usikuje!",
      ["Amri hasi hutumia usi- na -e: Usikuje!.", "Usikuja! ni makosa."],
    ),
    q1(
      "k6a-amri-03",
      "foundation",
      "Ni ipi ni sentensi ya masharti?",
      mcq(
        [
          "Ukifanya kazi kwa bidii, utapata sifa.",
          "Fanya kazi kwa bidii!",
          "Unafanya kazi kwa bidii.",
          "Ulifanya kazi kwa bidii.",
        ],
        0,
      ),
      "Ukifanya kazi kwa bidii, utapata sifa.",
      ["Ukifanya... utapata ni masharti.", "-ki- ni sharti."],
    ),
    q1(
      "k6a-amri-04",
      "foundation",
      "Ni ipi ni amri chanya ya 'fungua'?",
      mcq(["Fungua!", "Ufungue!", "Umefungua!", "Utafungua!"], 0),
      "Fungua!",
      ["Amri hutumia mzizi + -a: Fungua!.", "Ufungue! ni amri ya kinyume."],
    ),
    q1(
      "k6a-amri-05",
      "foundation",
      "Ni ipi ni amri hasi ya 'soma'?",
      mcq(["Usisome!", "Usisoma!", "Usome!", "Usome kitabu!"], 0),
      "Usisome!",
      ["Amri hasi hutumia usi- na -e: Usisome!.", "Usisoma! ni makosa."],
    ),
    q1(
      "k6a-amri-06",
      "foundation",
      "Ni ipi ni sentensi ya amri?",
      mcq(
        [
          "Funga mlango!",
          "Unafunga mlango.",
          "Umefunga mlango.",
          "Utafunga mlango.",
        ],
        0,
      ),
      "Funga mlango!",
      ["Funga! ni amri.", "Unafunga ni sentensi ya kawaida."],
    ),
    q1(
      "k6a-amri-07",
      "foundation",
      "Ni ipi ni sentensi ya masharti?",
      mcq(
        [
          "Ukisoma kwa bidii, utafaulu mtihani.",
          "Soma kwa bidii!",
          "Unasoma kwa bidii.",
          "Umesoma kwa bidii.",
        ],
        0,
      ),
      "Ukisoma kwa bidii, utafaulu mtihani.",
      ["Ukisoma... utafaulu ni masharti.", "-ki- ni sharti."],
    ),
    q1(
      "k6a-amri-08",
      "foundation",
      "Ni ipi ni tofauti kati ya amri na masharti?",
      mcq(
        [
          "Amri ni amri moja; masharti ni sharti na matokeo",
          "Amri ni sharti; masharti ni amri",
          "Zote ni sawa",
          "Amri hutumia -ki-",
        ],
        0,
      ),
      "Amri ni amri moja; masharti ni sharti na matokeo",
      ["Amri ni amri moja kwa moja.", "Masharti ni sharti na matokeo."],
    ),
    q1(
      "k6a-amri-09",
      "foundation",
      "Ni ipi ni amri hasi sahihi?",
      mcq(
        ["Usiache kitabu!", "Usiacha kitabu!", "Usiacha!", "Uache kitabu!"],
        0,
      ),
      "Usiache kitabu!",
      ["Usiache! ni amri hasi sahihi: usi- na -e.", "Usiacha! ni makosa."],
    ),
    q1(
      "k6a-amri-10",
      "standard",
      "Kulingana na jedwali, '-ki-' hutumika kwa nini?",
      mcq(["Amri", "Masharti", "Sasa", "Zamani"], 1),
      "Masharti",
      ["-ki- ni kiambishi cha masharti.", "Ukifanya... utapata ni masharti."],
      amriJedwali,
    ),
    q1(
      "k6a-amri-11",
      "standard",
      "Ni ipi ni amri chanya sahihi?",
      mcq(
        [
          "Ingia ndani!",
          "Uningia ndani!",
          "Uliingia ndani!",
          "Utaingia ndani!",
        ],
        0,
      ),
      "Ingia ndani!",
      ["Ingia! ni amri: mzizi + -a.", "Uningia! ni sentensi ya kawaida."],
    ),
    q1(
      "k6a-amri-12",
      "standard",
      "Tunga amri hasi ya 'cheka':",
      mcq(["Usicheke!", "Usicheka!", "Usi cheke!", "Ucheke!"], 0),
      "Usicheke!",
      ["usi- + cheka + -e = Usicheke!.", "Usicheka! ni makosa."],
    ),
    q1(
      "k6a-amri-13",
      "standard",
      "Ni ipi ni sentensi ya masharti?",
      mcq(
        [
          "Ukicheza mpira, utakuwa na afya.",
          "Cheza mpira!",
          "Unacheza mpira.",
          "Ulicheza mpira.",
        ],
        0,
      ),
      "Ukicheza mpira, utakuwa na afya.",
      ["Ukicheza... utakuwa ni masharti.", "-ki- ni sharti."],
    ),
    q1(
      "k6a-amri-14",
      "standard",
      "Ni ipi ni amri chanya ya 'andika'?",
      mcq(["Andika!", "Uandike!", "Uliandika!", "Utaandika!"], 0),
      "Andika!",
      ["Andika! ni amri: mzizi + -a.", "Uandike! ni sentensi ya kawaida."],
    ),
    q1(
      "k6a-amri-15",
      "standard",
      "Ni ipi ni amri hasi ya 'piga simu'?",
      mcq(["Usipige simu!", "Usipiga simu!", "Usipigi simu!", "Piga simu!"], 0),
      "Usipige simu!",
      ["usi- + piga + -e = Usipige!.", "Usipiga! ni makosa."],
    ),
    q1(
      "k6a-amri-16",
      "standard",
      "Kulingana na mchoro, hatua ya tatu ya kutunga amri na masharti ni ipi?",
      mcq(
        [
          "Tambua amri au masharti",
          "Chagua muundo",
          "Ongeza kiambishi",
          "Thibitisha kwa sentensi",
        ],
        2,
      ),
      "Ongeza kiambishi",
      [
        "Hatua ya tatu ni kuongeza usi- au -ki-.",
        "Amri hasi: usi-, masharti: -ki-.",
      ],
      amriHatua,
    ),
    q1(
      "k6a-amri-17",
      "standard",
      "Ni ipi ni amri hasi sahihi?",
      mcq(
        [
          "Usisahau kitabu lako!",
          "Usahau!",
          "Usahau kitabu lako!",
          "Usisahau kitabu lako?",
        ],
        0,
      ),
      "Usisahau kitabu lako!",
      ["usi- + sahau + -e = Usisahau!.", "Usisahau! ni makosa."],
    ),
    q1(
      "k6a-amri-18",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa?",
      mcq(
        [
          "Usikate tamaa!",
          "Usikateji tamaa!",
          "Usikata tamaa!",
          "Ukate tamaa!",
        ],
        0,
      ),
      "Usikate tamaa!",
      ["usi- + kata + -e = Usikate!.", "Usikateji! ni makosa."],
    ),
    q1(
      "k6a-amri-19",
      "advanced",
      "Sentensi 'Ukicheza vizuri, utashinda' inamaanisha nini?",
      mcq(
        [
          "Kama utacheza vizuri, utashinda",
          "Cheza vizuri!",
          "Unacheza vizuri.",
          "Ulicheza vizuri.",
        ],
        0,
      ),
      "Kama utacheza vizuri, utashinda",
      ["Ukicheza... utashinda ni masharti.", "-ki- ni sharti."],
    ),
    q1(
      "k6a-amri-20",
      "advanced",
      "Ni ipi si sentensi ya amri?",
      mcq(["Njoo!", "Funga!", "Unakuja!", "Soma!"], 2),
      "Unakuja!",
      ["Unakuja! ni sentensi ya kawaida, si amri.", "Njoo! ni amri."],
    ),
    bq({
      key: "k6a-amri-21",
      difficulty: "standard",
      prompt: "Tunga amri chanya na amri hasi ya kitenzi 'fungua'.",
      answer: text(["fungua", "usifunge"]),
      finalAnswer: "Fungua! Usifunge!",
      steps: [
        [
          "Amri chanya: Fungua! (mzizi + -a).",
          "Amri hutumia mzizi bila nafsi.",
          "B1",
        ],
        [
          "Amri hasi: Usifunge! (usi- + funge + -e).",
          "Amri hasi hutumia usi- na -e.",
          "B1",
        ],
      ],
    }),
    bq({
      key: "k6a-amri-22",
      difficulty: "standard",
      prompt:
        "Andika sentensi ya masharti kwa kitenzi 'soma' ukichanganya na 'faulu'.",
      answer: text(["ukisoma", "utafaulu"]),
      finalAnswer: "Ukisoma kwa bidii, utafaulu mtihani.",
      steps: [
        [
          "Sharti: Ukisoma (u- + ki + som + a).",
          "-ki- ni kiambishi cha masharti.",
          "B1",
        ],
        [
          "Matokeo: utafaulu (u- + ta + faul + a).",
          "-ta- ni kiambishi cha matokeo.",
          "B1",
        ],
      ],
    }),
    q1(
      "k6a-amri-23",
      "standard",
      "Ni ipi ni amri hasi ya 'acha'?",
      mcq(["Usiacha kitabu!", "Usiachi kitabu!", "Usache kitabu!", "Achia kitabu!"], 0),
      "Usiacha kitabu!",
      ["usi- + acha + -e = Usiacha!.", "Usiachi! ni makosa."],
    ),
    q1(
      "k6a-amri-24",
      "advanced",
      "Mwanafunzi aliandika 'Usikuja!' badala ya 'Usikuje!'. Ni kosa gani?",
      mcq(
        [
          "Alitumia -a badala ya -e",
          "Alitumia -e badala ya -a",
          "Alitumia usi- badala ya u-",
          "Hakuna kosa",
        ],
        0,
      ),
      "Alitumia -a badala ya -e",
      ["Amri hasi hutumia -e mwishoni: Usikuje!.", "Usikuja! ni makosa."],
    ),
    q1(
      "k6a-amri-25",
      "advanced",
      "Ni ipi ni seti ya vivumishi sahihi za amri na masharti?",
      mcq(
        [
          "Amri: mzizi + -a; amri hasi: usi- + -e; masharti: -ki- + -ta-",
          "Amri: usi- + -e; amri hasi: mzizi + -a; masharti: -ki- + -ta-",
          "Amri: mzizi + -a; amri hasi: -ki- + -e; masharti: usi- + -ta-",
          "Zote ni sawa",
        ],
        0,
      ),
      "Amri: mzizi + -a; amri hasi: usi- + -e; masharti: -ki- + -ta-",
      [
        "Amri chanya: mzizi + -a.",
        "Amri hasi: usi- + -e; masharti: -ki- + -ta-.",
      ],
    ),
    q1(
      "k6a-amri-26",
      "advanced",
      "Soma kifungu. Ni ipi ni sentensi ya amri iliyopigiwa mstari?",
      mcq(["Funga!", "Umefungua", "Utafunga", "Ulicheza"], 0),
      "Funga!",
      ["Funga! ni amri; haihitaji nafsi.", "Umefungua ni sentensi ya kawaida."],
      passage(
        "prose",
        [
          "Mama alimwambia Amina, [Funga] mlango kabla huja nje! Amina alikubali na kufunga mlango. Basi, ulisikia mlango ukifungwa.",
        ],
        { title: "Mlango" },
      ),
    ),
    q1(
      "k6a-amri-27",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa?",
      mcq(
        [
          "Ukifanya kazi kwa bidii, utapata mafanikio.",
          "Ukitafanya kazi kwa bidii, utapata mafanikio.",
          "Ukifanya kazi kwa bidii, utakuwa mafanikio.",
          "Ukitengeneza kazi kwa bidii, utakuwa mafanikio.",
        ],
        0,
      ),
      "Ukifanya kazi kwa bidii, utapata mafanikio.",
      ["Ukifanya... utapata ni sahihi: -ki- na -ta-.", "Ukitafanya ni makosa."],
    ),
    bq({
      key: "k6a-amri-28",
      difficulty: "advanced",
      prompt:
        "Mwanafunzi aliandika 'Usikuja!' badala ya 'Usikuje!'. Taja makosa mawili na uandike sentensi sahihi.",
      answer: text(["usikuje", "usi- + kuja + -e"]),
      finalAnswer: "Usikuje!",
      steps: [
        [
          "Amri hasi hutumia usi- na -e, si -a.",
          "-a ni amri chanya; -e ni amri hasi.",
          "M1",
        ],
        ["Sentensi sahihi: Usikuje!", "usi- + kuja + -e = Usikuje!.", "A1"],
      ],
      notes: ["Amri hasi hutumia -e mwishoni."],
    }),
    q1(
      "k6a-amri-29",
      "advanced",
      "Ni ipi ni tofauti kati ya amri na sentensi ya kawaida?",
      mcq(
        [
          "Amri haihitaji nafsi, sentensi ya kawaida inahitaji nafsi",
          "Amri inahitaji nafsi, sentensi ya kawaida haihitaji",
          "Zote zinahitaji nafsi",
          "Zote hazihitaji nafsi",
        ],
        0,
      ),
      "Amri haihitaji nafsi, sentensi ya kawaida inahitaji nafsi",
      [
        "Amri hutumia mzizi bila nafsi: Njoo!.",
        "Sentensi ya kawaida hutumia nafsi: Unakuja.",
      ],
    ),
    q1(
      "k6a-amri-30",
      "advanced",
      "Tunga amri chanya ya 'soma':",
      mcq(["Soma!", "Usome!", "Unasoma!", "Umesoma!"], 0),
      "Soma!",
      ["Soma! ni amri: mzizi + -a.", "Usome! ni amri hasi."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

export const kiswahili6ExpandA: StrandSeed = {
  slug: "sarufi-ngeli-vitenzi",
  title: "Sarufi: Ngeli na Nyakati za Vitenzi",
  subStrands: [
    {
      slug: "ngeli-zaidi",
      title: "Ngeli za nomino",
      description:
        "Ngeli za KI-VI, KI-CHI na LI-YA, pamoja na patanisho wa vivumishi.",
      concepts: [kiViChi, liYa],
    },
    {
      slug: "vitenzi-nyakati",
      title: "Nyakati na kauli za vitenzi",
      description:
        "Nyakati za vitenzi (-na-, -li-, -ta-) na kauli za amri na masharti.",
      concepts: [nyakati, amriMasharti],
    },
  ],
};
