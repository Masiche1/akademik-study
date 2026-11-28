import {
  bq,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  ngeliSim,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 3 (Lower Primary) — expansion strand C.
 * Covers NEW topics not in "Sarufi na Insha" or "Fasihi na Usomaji":
 * ngeli za nomino, nyakati za vitenzi, insha ya aya 3-4, na kusoma
 * na kujibu maswali.
 * Question keys are prefixed "k3c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const ngeliJedwali = table(
  ["Ngeli", "Umoja", "Wingi", "Mifano"],
  [
    ["KI-VI", "ki-", "vi-", "kitabu/vitabu, kiti/viti"],
    ["LI-YA", "li-", "ya-", "tunda/matunda, jicho/macho"],
    ["I-ZI", "i-", "zi-", "jina/majina, mkate/mikate"],
    ["YA-YA", "ya-", "ya-", "nyumba/nyumba, au/au"],
    ["A-WA", "a-/wa-", "wa-", "mtoto/watoto, mwalimu/walimu"],
    ["U-I", "u-", "mi-", "mti/miti, mlima/milima"],
  ],
  "Ngeli kuu za nomino",
);

const nyakatiJedwali = table(
  ["Kiambishi", "Wakati", "Mfano"],
  [
    ["-na-", "Sasa", "Anasoma kitabu."],
    ["-li-", "Zamani", "Alisoma kitabu."],
    ["-ta-", "Baadaye", "Atasoma kitabu."],
    ["-me-", "Amemaliza", "Amesoma kitabu."],
  ],
  "Nyakati za vitenzi",
);

const kifunguMsituni = passage(
  "prose",
  [
    "Amina alitembea msituni asubuhi. Alipokuwa na rafiki yake, Baraka.",
    "Walipanda miti na kuangalia ndege. Walirudi nyumbani saa sita jioni.",
  ],
  { title: "Kifungu cha kusoma" },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Ngeli na Nyakati                                      */
/* ------------------------------------------------------------------ */

const ngeliConcept = makeConcept({
  slug: "ngeli-za-nomino",
  title: "Ngeli za nomino",
  summary:
    "Nomino hugawanywa katika ngeli. Jifunze kutambua KI-VI, LI-YA, I-ZI, YA-YA, A-WA na U-I, na kuandika umoja na wingi wake.",
  lesson: {
    objectives: [
      "Kueleza ngeli ni nini",
      "Kutambua nomino za ngeli tofauti",
      "Kuandika wingi wa nomino za KI-VI, LI-YA, I-ZI, YA-YA na A-WA",
      "Kuchagua sentensi yenye mpangilio sahihi wa nomino na kivumishi",
    ],
    explanation: [
      "Ngeli ni kundi la nomino zinazofanana katika sentensi. Nomino za KI-VI ni vitu vidogo kama kitabu, kiti na kikapu; wingi wake ni vitabu, viti na vikapu. Nomino za LI-YA ni vitu kama tunda, jicho na jiwe; wingi wake ni matunda, macho na mawe.",
      "Nomino za I-ZI ni vitu kama jina, mkate na ukuta; wingi wake ni majina, mikate na kuta. Nomino za YA-YA ni vitu kama nyumba, au na jicho; wingi wake hubaki nyumba, au na jicho. Nomino za A-WA ni watu na wanyama kama mtoto, mwalimu na mbwa; wingi wake ni watoto, walimu na mbwa.",
      "Nomino za U-I ni vitu vikubwa kama mti, mlima na mto; wingi wake ni miti, milima na mito. Zingatia kuwa nomino ya LI-YA hubadilika kabisa: jicho huwa macho, si majicho.",
      "Unaposema 'kitabu changu' au 'vitabu vyangu', nomino hubadilika na neno linalofuata pia hubadilika. Tazama jedwali la ngeli na mifano yake, kisha tumia kichezeo cha ngeli kuona upatanisho wa nomino na kivumishi.",
    ],
    keyFacts: [
      { title: "Ngeli", statement: "Ngeli ni kundi la nomino zinazofanana katika sentensi." },
      { title: "KI-VI", statement: "Nomino za vitu vidogo: kitabu/vitabu, kiti/viti." },
      { title: "LI-YA", statement: "Nomino za vitu: tunda/matunda, jicho/macho." },
      { title: "I-ZI", statement: "Nomino za vitu: jina/majina, mkate/mikate." },
      { title: "YA-YA", statement: "Nomino za vitu: nyumba/nyumba, au/au." },
      { title: "A-WA", statement: "Nomino za watu na wanyama: mtoto/watoto." },
      { title: "U-I", statement: "Nomino za vitu vikubwa: mti/miti, mlima/milima." },
    ],
    workedExample: {
      problem: "Andika wingi wa sentensi: 'Kitabu changu ni kizuri.'",
      diagram: ngeliJedwali,
      steps: [
        "Kitabu ni nomino ya KI-VI; wingi wake ni vitabu.",
        "Changu hubadilika kuwa vyangu na kizuri kuwa vizuri.",
      ],
      answer: "Vitabu vyangu ni vizuri.",
    },
    commonMistakes: [
      "Kuandika 'majicho' badala ya 'macho'",
      "Kusahau kubadilisha neno linalofuatana na nomino",
      "Kuchanganya nomino ya KI-VI na LI-YA",
      "Kusema 'watoto wanacheza' kwa nomino ya KI-VI",
    ],
    realLifeLink:
      "Unaposoma vitabu, kuandika sentensi na kuzungumza kuhusu vitu unavyoviona, unatumia ngeli kila siku.",
    diagrams: [
      ngeliJedwali,
      ngeliSim("KI-VI", "umoja", {
        nouns: { umoja: "kitabu", wingi: "vitabu" },
        interactive: false,
        hideResult: true,
      }),
      ngeliSim("LI-YA", "wingi", {
        nouns: { umoja: "jicho", wingi: "macho" },
        interactive: false,
        hideResult: true,
      }),
      img(
        LANG_IMG.readingTree,
        "Mtoto akisoma kitabu chini ya mti",
        "Ngeli husaidia kuandika sentensi sahihi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngeli",
      statement: "Ngeli ni kundi la nomino zinazofanana katika sentensi.",
    },
    {
      kind: "convention",
      title: "KI-VI",
      statement: "Nomino za KI-VI hubadilika kutoka ki- hadi vi- katika wingi.",
    },
    {
      kind: "convention",
      title: "LI-YA",
      statement: "Nomino za LI-YA hubadilika kutoka li- hadi ya- katika wingi.",
    },
    {
      kind: "convention",
      title: "A-WA",
      statement: "Nomino za A-WA ni watu na wanyama; kitenzi hutumia a- na wa-.",
    },
  ],
  questions: [
    q1(
      "k3c-ngeli-01",
      "foundation",
      "Ngeli ni nini?",
      mcq(["Kundi la nomino zinazofanana", "Neno la kitendo", "Sentensi ndefu", "Kitenzi cha wakati"], 0),
      "Kundi la nomino zinazofanana",
      ["Ngeli ni kundi la nomino zinazofanana katika sentensi."],
    ),
    q1(
      "k3c-ngeli-02",
      "foundation",
      "Nomino 'kitabu' iko katika ngeli gani?",
      mcq(["KI-VI", "LI-YA", "I-ZI", "YA-YA"], 0),
      "KI-VI",
      ["Kitabu ni nomino ya KI-VI."],
      ngeliSim("KI-VI", "umoja", {
        nouns: { umoja: "kitabu", wingi: "vitabu" },
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k3c-ngeli-03",
      "foundation",
      "Wingi wa 'kiti' ni upi?",
      mcq(["mikiti", "viti", "maviti", "yiti"], 1),
      "viti",
      ["Kiti ni KI-VI, kwa hiyo wingi wake ni viti."],
    ),
    q1(
      "k3c-ngeli-04",
      "foundation",
      "Nomino 'jicho' iko katika ngeli gani?",
      mcq(["KI-VI", "LI-YA", "I-ZI", "U-I"], 1),
      "LI-YA",
      ["Jicho ni nomino ya LI-YA."],
    ),
    q1(
      "k3c-ngeli-05",
      "foundation",
      "Wingi wa 'jina' ni upi?",
      mcq(["majina", "jinana", "mavina", "majna"], 0),
      "majina",
      ["Jina ni I-ZI, kwa hiyo wingi wake ni majina."],
    ),
    q1(
      "k3c-ngeli-06",
      "foundation",
      "Wingi wa 'nyumba' ni upi?",
      mcq(["nyumba", "manyumba", "mnyumba", "miyumba"], 0),
      "nyumba",
      ["Nyumba ni YA-YA; umoja na wingi hubaki nyumba."],
      ngeliSim("YA-YA", "wingi", {
        nouns: { umoja: "nyumba", wingi: "nyumba" },
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k3c-ngeli-07",
      "foundation",
      "Wingi wa 'mtoto' ni upi?",
      mcq(["watoto", "vitoto", "matooto", "yatoto"], 0),
      "watoto",
      ["Mtoto ni A-WA, kwa hiyo wingi wake ni watoto."],
    ),
    q1(
      "k3c-ngeli-08",
      "standard",
      "Ni sentensi ipi ni sahihi?",
      mcq(
        [
          "Vitabu vyangu ni vizuri.",
          "Kitabu changu ni vizuri.",
          "Vitabu changu ni vizuri.",
          "Vitabu vyangu ni mwema.",
        ],
        0,
      ),
      "Vitabu vyangu ni vizuri.",
      ["Vitabu ni KI-VI; vyangu na vizuri ni sahihi."],
    ),
    q1(
      "k3c-ngeli-09",
      "standard",
      "Nomino 'mkate' iko katika ngeli gani?",
      mcq(["LI-YA", "I-ZI", "KI-VI", "YA-YA"], 1),
      "I-ZI",
      ["Mkate ni I-ZI; wingi wake ni mikate."],
    ),
    q1(
      "k3c-ngeli-10",
      "standard",
      "Wingi wa 'tunda' ni upi?",
      mcq(["matunda", "vitunda", "mitunda", "yatunda"], 0),
      "matunda",
      ["Tunda ni LI-YA, kwa hiyo wingi wake ni matunda."],
    ),
    q1(
      "k3c-ngeli-11",
      "standard",
      "Ni sentensi ipi inatumia nomino ya KI-VI kwa usahihi?",
      mcq(
        [
          "Kitabu changu kimepotea.",
          "Kitabu changu kimetupwa.",
          "Kitabu changu amepotea.",
          "Kitabu changu imepotea.",
        ],
        0,
      ),
      "Kitabu changu kimepotea.",
      ["Kitabu ni KI-VI; kitenzi huanza na ki-: kimepotea."],
    ),
    q1(
      "k3c-ngeli-12",
      "standard",
      "Andika wingi wa sentensi: 'Kiti changu ni kizuri.'",
      text(["Viti vyangu ni vizuri", "viti vyangu ni vizuri"]),
      "Viti vyangu ni vizuri.",
      ["Kiti ni KI-VI; changu kuwa vyangu na kizuri kuwa vizuri."],
    ),
    q1(
      "k3c-ngeli-13",
      "standard",
      "Ni sentensi ipi ni sahihi kwa wingi wa 'mtoto'?",
      mcq(
        [
          "Watoto wanacheza uwanjani.",
          "Watoto wanacheza uwanjani kimeanguka.",
          "Watoto wanacheza na kiti kizuri imeanguka.",
          "Watoto vimecheza uwanjani.",
        ],
        0,
      ),
      "Watoto wanacheza uwanjani.",
      ["Watoto ni A-WA; kitenzi hutumia wa-: wanacheza."],
    ),
    q1(
      "k3c-ngeli-14",
      "standard",
      "Nomino 'mti' iko katika ngeli gani?",
      mcq(["KI-VI", "A-WA", "U-I", "LI-YA"], 2),
      "U-I",
      ["Mti ni nomino ya U-I; wingi wake ni miti."],
      ngeliSim("U-I", "umoja", {
        nouns: { umoja: "mti", wingi: "miti" },
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k3c-ngeli-15",
      "standard",
      "Wingi wa 'mti' ni upi?",
      mcq(["mityi", "miti", "viti", "mati"], 1),
      "miti",
      ["Mti ni U-I, kwa hiyo wingi wake ni miti."],
    ),
    q1(
      "k3c-ngeli-16",
      "standard",
      "Nomino 'jicho' ni ya LI-YA. Wingi wake ni ipi?",
      mcq(["majicho", "michizo", "macho", "yichyo"], 2),
      "macho",
      ["Jicho ni LI-YA; wingi wake ni macho, si majicho."],
      ngeliSim("LI-YA", "wingi", {
        nouns: { umoja: "jicho", wingi: "macho" },
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k3c-ngeli-17",
      "advanced",
      "Ni sentensi ipi ni sahihi kabisa?",
      mcq(
        [
          "Milima yetu mirefu imejaa theluji.",
          "Milima yetu mirefu imejaa theluji ya mata.",
          "Milima yetu mirefu imejaa.",
          "Milima yetu mirefu imejaa majina.",
        ],
        0,
      ),
      "Milima yetu mirefu imejaa theluji.",
      ["Milima ni U-I; kitenzi huanza na i-: imejaa."],
    ),
    q1(
      "k3c-ngeli-18",
      "advanced",
      "Tazama sentensi: 'Vitabu vyangu vitatu vimepotea.' Kwa nini tunasema 'vimepotea' na si 'imepotea'?",
      mcq(
        [
          "Kwa sababu vitabu ni wingi wa KI-VI na vitabu hubadilika kuwa vi-",
          "Kwa sababu vitabu ni wingi wa LI-YA",
          "Kwa sababu vitabu ni wingi wa I-ZI",
          "Kwa sababu vitabu ni wingi wa YA-YA",
        ],
        0,
      ),
      "Kwa sababu vitabu ni wingi wa KI-VI na vitabu hubadilika kuwa vi-",
      ["Vitabu ni KI-VI; kitenzi cha wingi huanza na vi-: vimepotea."],
    ),
    q1(
      "k3c-ngeli-19",
      "advanced",
      "Andika wingi wa sentensi: 'Mlango wetu mkubwa umefungwa.'",
      text(["Milango yetu mikubwa imefungwa", "milango yetu mikubwa imefungwa"]),
      "Milango yetu mikubwa imefungwa.",
      ["Mlango ni U-I; wingi ni milango, kitenzi huanza na i-: imefungwa."],
    ),
  ],
});

const nyakatiConcept = makeConcept({
  slug: "nyakati-za-vitenzi",
  title: "Nyakati za vitenzi",
  summary:
    "Vitenzi hubadilika kulingana na wakati: -na- sasa, -li- zamani, -ta- baadaye na -me- amemaliza. Jifunze kutumia nyakati hizi.",
  lesson: {
    objectives: [
      "Kueleza nyakati za vitenzi",
      "Kuchagua kitenzi sahihi kulingana na wakati",
      "Kuandika sentensi za wakati wa sasa, zamani na baadaye",
    ],
    explanation: [
      "Kitenzi ni neno linaloonyesha kitendo. Wakati ni wakati ambamo kitendo kinatokea. Vitenzi hubadilika kulingana na wakati kwa kutumia viambishi tofauti.",
      "Kiambishi -na- huonyesha wakati wa sasa: 'Anasoma' (anasoma sasa). Kiambishi -li- huonyesha wakati wa zamani: 'Alisoma' (alisoma jana). Kiambishi -ta- huonyesha wakati wa baadaye: 'Atasoma' (atasoma kesho).",
      "Kiambishi -me- huonyesha kitendo ambacho kimekamilika: 'Amesoma' (amesoma tayari). Kwa nomino za KI-VI hutumia 'kime-': 'Kitabu kimepotea'. Kwa A-WA hutumia 'ame-' kwa umoja na 'ame-' kwa wingi: 'Watoto wamecheza'.",
      "Tazama jedwali la nyakati. Kumbuka kuwa kiambishi cha mtindo huja baada ya kitenzi: a-na-soma, a-li-soma, a-ta-soma, a-me-soma. Usi-andika 'anli-soma' bali 'alisoma'.",
    ],
    keyFacts: [
      { title: "-na-", statement: "Wakati wa sasa: Anasoma." },
      { title: "-li-", statement: "Wakati wa zamani: Alisoma." },
      { title: "-ta-", statement: "Wakati wa baadaye: Atasoma." },
      { title: "-me-", statement: "Kimekamilika: Amesoma." },
    ],
    workedExample: {
      problem: "Badilisha 'Anasoma' kuwa wakati wa baadaye.",
      diagram: nyakatiJedwali,
      steps: [
        "Anasoma ni wakati wa sasa (na-).",
        "Kwa baadaye tunatumia -ta-: atasoma.",
      ],
      answer: "Atasoma.",
    },
    commonMistakes: [
      "Kuandika 'anli-soma' badala ya 'alisoma'",
      "Kuchanganya -na- na -me-",
      "Kusahau kubadilisha kiambishi cha nomino ya KI-VI",
      "Kuweka -ta- kwa wakati wa zamani",
    ],
    realLifeLink:
      "Unapotueleza unachofanya sasa, ulivyofanya jana na utakachofanya kesho, unatumia nyakati za vitenzi.",
    diagrams: [
      nyakatiJedwali,
      passage(
        "prose",
        [
          "Jana nilisoma kitabu. Leo nasoma utafiti. Kesho nitasoma hadithi.",
          "Nilimaliza kazi yangu jana. Sasa ninafanya kazi mpya. Nitamaliza kazi hiyo kesho.",
        ],
        { title: "Sentensi za nyakati" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nyakati",
      statement: "Nyakati ni wakati wa kitendo: sasa, zamani au baadaye.",
    },
    {
      kind: "convention",
      title: "-na-",
      statement: "Kiambishi -na- huonyesha wakati wa sasa.",
    },
    {
      kind: "convention",
      title: "-li-",
      statement: "Kiambishi -li- huonyesha wakati wa zamani.",
    },
    {
      kind: "convention",
      title: "-ta-",
      statement: "Kiambishi -ta- huonyesha wakati wa baadaye.",
    },
  ],
  questions: [
    q1(
      "k3c-nyakati-01",
      "foundation",
      "Kitenzi 'anasoma' linaonyesha wakati gani?",
      mcq(["Zamani", "Sasa", "Baadaye", "Kilele"], 1),
      "Sasa",
      ["Kiambishi -na- huonyesha wakati wa sasa."],
    ),
    q1(
      "k3c-nyakati-02",
      "foundation",
      "Kitenzi 'alisoma' linaonyesha wakati gani?",
      mcq(["Sasa", "Zamani", "Baadaye", "Siku"], 1),
      "Zamani",
      ["Kiambishi -li- huonyesha wakati wa zamani."],
    ),
    q1(
      "k3c-nyakati-03",
      "foundation",
      "Kitenzi 'atasoma' linaonyesha wakati gani?",
      mcq(["Sasa", "Zamani", "Baadaye", "Kwanza"], 2),
      "Baadaye",
      ["Kiambishi -ta- huonyesha wakati wa baadaye."],
    ),
    q1(
      "k3c-nyakati-04",
      "foundation",
      "Kitenzi 'amesoma' linaonyesha nini?",
      mcq(["Sasa anasoma", "Alisoma jana", "Atasoma kesho", "Amemaliza kusoma"], 3),
      "Amemaliza kusoma",
      ["Kiambishi -me- huonyesha kitendo kilichokamilika."],
    ),
    q1(
      "k3c-nyakati-05",
      "foundation",
      "Kiambishi cha wakati wa sasa ni ipi?",
      mcq(["-li-", "-ta-", "-na-", "-me-"], 2),
      "-na-",
      ["Kiambishi -na- ni cha wakati wa sasa."],
    ),
    q1(
      "k3c-nyakati-06",
      "foundation",
      "Kiambishi cha wakati wa baadaye ni ipi?",
      mcq(["-na-", "-ta-", "-li-", "-me-"], 1),
      "-ta-",
      ["Kiambishi -ta- ni cha wakati wa baadaye."],
      nyakatiJedwali,
    ),
    q1(
      "k3c-nyakati-07",
      "foundation",
      "Badilisha 'Anakula' kuwa wakati wa zamani.",
      text(["Alikula", "alikula"]),
      "Alikula.",
      ["Kiambishi -na- hubadilika kuwa -li-: anilikula → alikula."],
    ),
    q1(
      "k3c-nyakati-08",
      "standard",
      "Ni sentensi ipi ni ya wakati wa sasa?",
      mcq(
        [
          "Anacheza mpira uwanjani.",
          "Alifungua mlango jana.",
          "Atapika chakula kesho.",
          "Amekamilisha kazi yake.",
        ],
        0,
      ),
      "Anacheza mpira uwanjani.",
      ["Anacheza ni wakati wa sasa."],
    ),
    q1(
      "k3c-nyakati-09",
      "standard",
      "Ni sentensi ipi ni ya wakati wa zamani?",
      mcq(
        [
          "Watoto wanacheza sasa.",
          "Watoto walicheza jana.",
          "Watoto watacheza kesho.",
          "Watoto wamekula chakula.",
        ],
        1,
      ),
      "Watoto walicheza jana.",
      ["Walicheza ni wakati wa zamani."],
    ),
    q1(
      "k3c-nyakati-10",
      "standard",
      "Ni sentensi ipi ni ya wakati wa baadaye?",
      mcq(
        [
          "Mama anapika chakula sasa.",
          "Mama alipika chakula jana.",
          "Mama atapika chakula kesho.",
          "Mama amepika chakula tayari.",
        ],
        2,
      ),
      "Mama atapika chakula kesho.",
      ["Atapika ni wakati wa baadaye."],
    ),
    q1(
      "k3c-nyakati-11",
      "standard",
      "Tazama sentensi: 'Kitabu kimepotea.' Kiambishi -me- kwa KI-VI ni ipi?",
      mcq(["ame-", "kime-", "vime-", "lime-"], 1),
      "kime-",
      ["Kitabu ni KI-VI; -me- hubadilika kuwa kime-."],
    ),
    q1(
      "k3c-nyakati-12",
      "standard",
      "Badilisha 'Atasoma' kuwa wakati wa sasa.",
      text(["Anasoma", "anasoma"]),
      "Anasoma.",
      ["Kiambishi -ta- hubadilika kuwa -na-: anasoma."],
    ),
    q1(
      "k3c-nyakati-13",
      "standard",
      "Ni sentensi ipi inatumia nyakati kwa usahihi?",
      mcq(
        [
          "Jana nilisoma kitabu, leo nasoma utafiti.",
          "Jana nasoma kitabu, leo nilisoma utafiti.",
          "Jana nilisoma kitabu, leo nilisoma utafiti.",
          "Jana atasoma kitabu, leo alisoma utafiti.",
        ],
        0,
      ),
      "Jana nilisoma kitabu, leo nasoma utafiti.",
      ["Jana ni zamani (-li-), leo ni sasa (-na-)."],
      passage(
        "prose",
        ["Jana nilisoma kitabu. Leo nasoma utafiti. Kesho nitasoma hadithi."],
        { title: "Nyakati za kusoma" },
      ),
    ),
    q1(
      "k3c-nyakati-14",
      "standard",
      "Kitenzi 'watoto wanacheza' linaonyesha wakati gani?",
      mcq(["Zamani", "Sasa", "Baadaye", "Kamilifu"], 1),
      "Sasa",
      ["Wanacheza ni wakati wa sasa."],
    ),
    q1(
      "k3c-nyakati-15",
      "standard",
      "Badilisha 'Amefika' kuwa wakati wa baadaye.",
      text(["Atafika", "atafika"]),
      "Atafika.",
      ["Kiambishi -me- hubadilika kuwa -ta-: atafika."],
    ),
    q1(
      "k3c-nyakati-16",
      "advanced",
      "Ni sentensi ipi ni sahihi kabisa?",
      mcq(
        [
          "Watoto wametapika chakula, walicheza na watacheza tena.",
          "Watoto wamefika, wanacheza na walitapika.",
          "Watoto wamefika, walicheza na watacheza tena baa.",
          "Watoto wamefika, wanacheza na watapika chakula.",
        ],
        3,
      ),
      "Watoto wamefika, wanacheza na watapika chakula.",
      ["-me- kimekamilika, -na- sasa, -ta- baadaye."],
    ),
    q1(
      "k3c-nyakati-17",
      "advanced",
      "Tunga sentensi moja ya wakati wa zamani na kitendo 'pika'.",
      text(["Nilipika", "nilipika", "alipika", "walipika"]),
      "e.g. Nilipika.",
      ["Wakati wa zamani hutumia -li-: nilipika."],
    ),
    q1(
      "k3c-nyakati-18",
      "advanced",
      "Andika sentensi mbili: moja ya sasa na moja ya baadaye.",
      text(["Anasoma, atasoma", "anasoma atasoma", "Anasoma na atasoma", "Anasoma. Atasoma."]),
      "e.g. Anasoma. Atasoma.",
      ["Sentensi ya kwanza inatumia -na- na ya pili -ta-."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Insha na Usomaji                                     */
/* ------------------------------------------------------------------ */

const inshaConcept = makeConcept({
  slug: "insha-ya-aya",
  title: "Insha ya aya 3-4",
  summary:
    "Insha ya aya 3-4 huwa na kichwa, utangulizi, matukio na hitimisho. Jifunze kuandika insha rahisi na muundo sahihi.",
  lesson: {
    objectives: [
      "Kueleza muundo wa insha ya aya 3-4",
      "Kuandika kichwa cha insha",
      "Kuandika insha ya aya 3-4 kwa mpangilio sahihi",
    ],
    explanation: [
      "Insha ni maandishi ya hadithi fupi au maoni. Insha ya aya 3-4 huwa na sehemu nne: kichwa (jina la mada), utangulizi (aya ya kwanza inatanguliza mada), matukio (aya mbili au tatu za vitendo), na hitimisho (aya ya mwisho inafupisha au kutoa hisia).",
      "Tunapoandika insha, tunatumia sentensi fupi na rahisi. Tunaanza kwa kichwa, kisha utangulizi. Matukio huja kwa mpangilio: kwanza, halafu, hatimaye. Mwisho tunaandika hitimisho au maadili.",
      "Mfano wa insha ya aya 4: kichwa 'Sherehe ya Shule Yangu'. Utangulizi: 'Nilifurahi sana siku hiyo.' Matukio: 'Tulicheza michezo.' na 'Tulila chakula kitamu.' Hitimisho: 'Nilipenda sana siku hiyo.'",
      "Kumbuka kuandika sentensi kwa herufi kubwa mwanzoni na alama ya nukta mwishoni. Kichwa cha insha huandikwa kwa herufi kubwa. Tazama jedwali la sehemu za insha.",
    ],
    keyFacts: [
      { title: "Insha", statement: "Maandishi ya hadithi fupi au maoni." },
      { title: "Kichwa", statement: "Jina la mada ya insha." },
      { title: "Utangulizi", statement: "Aya ya kwanza inatanguliza mada." },
      { title: "Matukio", statement: "Aya mbili au tatu za vitendo kwa mpangilio." },
      { title: "Hitimisho", statement: "Aya ya mwisho inafupisha au kutoa hisia." },
    ],
    workedExample: {
      problem: "Andika insha ya aya 4: kichwa 'Safari ya Nyumbani'.",
      diagram: table(
        ["Sehemu", "Mfano"],
        [
          ["Kichwa", "Safari ya Nyumbani"],
          ["Utangulizi", "Nilifurahi sana siku hiyo."],
          ["Matukio", "Tulitembea msituni. Tulila chakula kitamu."],
          ["Hitimisho", "Nilipenda sana safari hiyo."],
        ],
        "Muundo wa insha ya aya 4",
      ),
      steps: [
        "Kichwa: Safari ya Nyumbani",
        "Utangulizi: Nilifurahi sana siku hiyo.",
        "Matukio: Tulitembea msituni. Tulila chakula kitamu.",
        "Hitimisho: Nilipenda sana safari hiyo.",
      ],
      answer: "Insha yenye kichwa, utangulizi, matukio na hitimisho.",
    },
    commonMistakes: [
      "Kuandika insha bila kichwa",
      "Kusahau hitimisho",
      "Kuandika matukio bila mpangilio",
      "Kutumia sentensi ndefu sana",
    ],
    realLifeLink:
      "Unapoandika diary au insha shuleni, unatumia muundo huu wa aya 3-4.",
    diagrams: [
      table(
        ["Sehemu", "Kazi", "Mfano"],
        [
          ["Kichwa", "Jina la mada", "Sherehe ya Shule Yangu"],
          ["Utangulizi", "Tangulizi la mada", "Nilifurahi sana."],
          ["Matukio", "Vitendo kwa mpangilio", "Tulicheza. Tulila."],
          ["Hitimisho", "Hitimisho au hisia", "Nilipenda sana."],
        ],
        "Muundo wa insha ya aya 3-4",
      ),
      passage(
        "prose",
        [
          "Safari ya Nyumbani",
          "Nilifurahi sana siku hiyo. Tulikwenda nyumbani kwa safari.",
          "Tulitembea msituni na tuliona wanyama. Tulila chakula kitamu.",
          "Nilipenda sana safari hiyo.",
        ],
        { title: "Mfano wa insha ya aya 4" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha",
      statement: "Insha ni maandishi ya hadithi fupi au maoni.",
    },
    {
      kind: "convention",
      title: "Muundo",
      statement: "Insha ya aya 3-4 ina kichwa, utangulizi, matukio na hitimisho.",
    },
    {
      kind: "convention",
      title: "Mpangilio",
      statement: "Matukio huja kwa mpangilio: kwanza, halafu, hatimaye.",
    },
  ],
  questions: [
    q1(
      "k3c-insha-01",
      "foundation",
      "Insha ni nini?",
      mcq(["Maandishi ya hadithi fupi", "Shairi", "Notisi", "Barua"], 0),
      "Maandishi ya hadithi fupi",
      ["Insha ni maandishi ya hadithi fupi au maoni."],
    ),
    q1(
      "k3c-insha-02",
      "foundation",
      "Insha ya aya 3-4 huwa na sehemu ngapi?",
      mcq(["Mbili", "Tatu", "Nne", "Sita"], 2),
      "Nne",
      ["Insha ina kichwa, utangulizi, matukio na hitimisho."],
    ),
    q1(
      "k3c-insha-03",
      "foundation",
      "Kichwa cha insha ni nini?",
      mcq(["Jina la mada", "Hitimisho", "Sentensi ya kwanza", "Mwisho"], 0),
      "Jina la mada",
      ["Kichwa ni jina la mada ya insha."],
    ),
    q1(
      "k3c-insha-04",
      "foundation",
      "Utangulizi wa insha ni nini?",
      mcq(["Hitimisho", "Aya ya kwanza inatanguliza mada", "Sentensi ya mwisho", "Kichwa"], 1),
      "Aya ya kwanza inatanguliza mada",
      ["Utangulizi ni aya ya kwanza ya insha."],
    ),
    q1(
      "k3c-insha-05",
      "foundation",
      "Hitimisho la insha ni nini?",
      mcq(["Kichwa", "Matukio", "Mfano", "Hitimisho au hisia"], 3),
      "Hitimisho au hisia",
      ["Hitimisho ni aya ya mwisho ya insha."],
    ),
    q1(
      "k3c-insha-06",
      "foundation",
      "Ni sentensi ipi inaweza kuwa kichwa cha insha?",
      mcq(
        [
          "Nilifurahi sana siku hiyo.",
          "Safari ya Nyumbani",
          "Tulila chakula kitamu.",
          "Nilipenda sana.",
        ],
        1,
      ),
      "Safari ya Nyumbani",
      ["Kichwa ni jina la mada, si sentensi kamili."],
    ),
    q1(
      "k3c-insha-07",
      "foundation",
      "Sehemu gani ya insha huja baada ya kichwa?",
      mcq(["Hitimisho", "Utangulizi", "Matukio", "Mwisho"], 1),
      "Utangulizi",
      ["Baada ya kichwa huja utangulizi."],
    ),
    q1(
      "k3c-insha-08",
      "standard",
      "Ni sentensi ipi ni hitimisho sahihi la insha?",
      mcq(
        [
          "Nilifurahi sana siku hiyo.",
          "Nilipenda sana safari hiyo.",
          "Tulitembea msituni.",
          "Safari ya Nyumbani",
        ],
        1,
      ),
      "Nilipenda sana safari hiyo.",
      ["Hitimisho huwa na hisia au muhtasari."],
    ),
    q1(
      "k3c-insha-09",
      "standard",
      "Ni sentensi ipi ni utangulizi sahihi la insha?",
      mcq(
        [
          "Nilipenda sana safari hiyo.",
          "Nilifurahi sana siku hiyo.",
          "Tulila chakula kitamu.",
          "Tulikwenda msituni.",
        ],
        1,
      ),
      "Nilifurahi sana siku hiyo.",
      ["Utangulizi ni aya ya kwanza inatanguliza mada."],
    ),
    q1(
      "k3c-insha-10",
      "standard",
      "Tazama insha. Sehemu gani imetajwa kwanza baada ya kichwa?",
      mcq(["Hitimisho", "Utangulizi", "Matukio", "Mwisho"], 1),
      "Utangulizi",
      ["Utangulizi huja baada ya kichwa."],
      passage(
        "prose",
        [
          "Safari ya Nyumbani",
          "Nilifurahi sana siku hiyo.",
          "Tulitembea msituni. Tulila chakula kitamu.",
          "Nilipenda sana safari hiyo.",
        ],
        { title: "Insha fupi" },
      ),
    ),
    q1(
      "k3c-insha-11",
      "standard",
      "Ni sentensi ipi si sehemu ya insha?",
      mcq(["Kichwa", "Utangulizi", "Salamu za barua", "Hitimisho"], 2),
      "Salamu za barua",
      ["Salamu ni sehemu ya barua, si insha."],
    ),
    q1(
      "k3c-insha-12",
      "standard",
      "Insha ya aya 3-4 huwa na aya ngapi za matukio?",
      mcq(["Moja", "Mbili", "Tatu", "Nne"], 1),
      "Mbili",
      ["Matukio huwa na aya mbili au tatu."],
    ),
    q1(
      "k3c-insha-13",
      "standard",
      "Andika kichwa cha insha kuhusu 'Siku ya Kazi ya Shule'.",
      text(["Siku ya Kazi ya Shule", "siku ya kazi ya shule"]),
      "Siku ya Kazi ya Shule",
      ["Kichwa ni jina la mada ya insha."],
    ),
    q1(
      "k3c-insha-14",
      "standard",
      "Ni sentensi ipi inafaa kuwa hitimisho la insha?",
      mcq(
        [
          "Nilifurahi sana siku hiyo.",
          "Nilipenda sana siku hiyo.",
          "Tulicheza michezo.",
          "Tulikwenda shuleni.",
        ],
        1,
      ),
      "Nilipenda sana siku hiyo.",
      ["Hitimisho huwa na hisia au muhtasari."],
    ),
    q1(
      "k3c-insha-15",
      "standard",
      "Mpangilio sahihi wa matukio ni ipi?",
      mcq(
        [
          "Kwanza, hatimaye, halafu",
          "Kwanza, halafu, hatimaye",
          "Hatimaye, kwanza, halafu",
          "Halafu, kwanza, hatimaye",
        ],
        1,
      ),
      "Kwanza, halafu, hatimaye",
      ["Matukio huja kwa mpangilio wa wakati."],
    ),
    q1(
      "k3c-insha-16",
      "advanced",
      "Kwa nini insha inahitaji kichwa?",
      mcq(
        [
          "Ili kujua mada ya insha",
          "Ili kuwa ndefu",
          "Ili kuwa na salamu",
          "Ili kuwa na tarehe",
        ],
        0,
      ),
      "Ili kujua mada ya insha",
      ["Kichwa huonyesha mada au mada ya insha."],
    ),
    q1(
      "k3c-insha-17",
      "advanced",
      "Tunga sentensi moja ya hitimisho la insha kuhusu 'Siku ya Kuzaliwa'.",
      text(["Nilifurahi sana siku ya kuzaliwa", "nilifurahi sana siku ya kuzaliwa", "Nilipenda sana siku ya kuzaliwa", "nilipenda sana siku ya kuzaliwa"]),
      "e.g. Nilifurahi sana siku ya kuzaliwa.",
      ["Hitimisho huwa na hisia au muhtasari."],
    ),
    bq({
        key: "k3c-insha-18",
        difficulty: "advanced",
        prompt: "Andika insha ya aya 4 yenye kichwa 'Siku ya Bandari'.",
        answer: text([
          "Nilifurahi sana siku ya bandari. Tulikwenda bandari na tuliona meli. Tulila samaki wa kupika. Nilipenda sana siku ya bandari.",
          "Nilifurahi sana. Tulikwenda bandari. Tulila samaki. Nilipenda sana.",
        ]),
        finalAnswer: "Insha yenye kichwa, utangulizi, matukio na hitimisho.",
        steps: [
          ["Kichwa: Siku ya Bandari", "Andika kichwa la mada.", "M1"],
          ["Utangulizi: aya ya kwanza inatanguliza mada.", "Andika utangulizi.", "M1"],
          ["Matukio: aya mbili za vitendo kwa mpangilio.", "Andika matukio kwa mpangilio.", "A1"],
          ["Hitimisho: aya ya mwisho inatoa hisia.", "Andika hitimisho.", "A1"],
        ],
        notes: ["Kubali sentensi tofauti zenye maana sawa."],
      }),
  ],
});

const maswaliConcept = makeConcept({
  slug: "kusoma-kujibu-maswali",
  title: "Kusoma na kujibu maswali",
  summary:
    "Kusoma kifungu kwa makini na kujibu maswali. Jifunze kutafuta habari muhimu: nani, nini, wapi, lini.",
  lesson: {
    objectives: [
      "Kusoma kifungu kwa makini",
      "Kujibu maswali ya usomaji kwa usahihi",
      "Kutafuta habari muhimu: nani, nini, wapi, lini",
    ],
    explanation: [
      "Usomaji ni kusoma na kuelewa maandishi. Tunaposoma kifungu, tunatafuta habari muhimu. Habari muhimu ni nani (mtu), nini (kitendo), wapi (mahali), lini (wakati) na kwa nini (sababu).",
      "Unapojibu maswali ya usomaji, soma kifungu mara mbili. Mara ya kwanza soma kwa haraka ili kuelewa. Mara ya pili soma tena ili kutafuta majibu ya maswali.",
      "Maswali ya usomaji yanaweza kuuliza: 'Nani alifanya...?'; 'Alifanya nini...?'; 'Walikuwa wapi...?'; 'Walifanya lini...?'; 'Kwa nini walifanya...?'. Jibu kwa sentensi fupi na sahihi kutoka kwenye kifungu.",
      "Kumbuka kuwa jibu la swali liko ndani ya kifungu. Usiseme kitu ambacho hakiko kwenye kifungu. Tazama mifano ya maswali na majibu.",
    ],
    keyFacts: [
      { title: "Usomaji", statement: "Kusoma na kuelewa maandishi." },
      { title: "Habari muhimu", statement: "Nani, nini, wapi, lini, kwa nini." },
      { title: "Jibu", statement: "Jibu liko ndani ya kifungu." },
      { title: "Maswali", statement: "Maswali yanaweza kuuliza nani, nini, wapi, lini." },
    ],
    workedExample: {
      problem: "Jibu swali: 'Nani alitembea msituni?'",
      steps: [
        "Soma kifungu: 'Amina alitembea msituni asubuhi.'",
        "Tafuta jina: Amina.",
      ],
      answer: "Amina.",
    },
    commonMistakes: [
      "Kujibu swali bila kusoma kifungu",
      "Kutoa jibu lisilo kwenye kifungu",
      "Kusoma kifungu mara moja tu",
      "Kuchanganya nani na nini",
    ],
    realLifeLink:
      "Unaposoma hadithi, hadithi za vitabu na maswali ya mitihani, unatumia ujuzi huu.",
    diagrams: [kifunguMsituni],
  },
  principles: [
    {
      kind: "definition",
      title: "Usomaji",
      statement: "Usomaji ni kusoma na kuelewa maandishi.",
    },
    {
      kind: "convention",
      title: "Habari muhimu",
      statement: "Habari muhimu ni nani, nini, wapi, lini na kwa nini.",
    },
    {
      kind: "convention",
      title: "Jibu",
      statement: "Jibu la swali liko ndani ya kifungu.",
    },
  ],
  questions: [
    q1(
      "k3c-maswali-01",
      "foundation",
      "Usomaji ni nini?",
      mcq(["Kusoma na kuelewa", "Kuandika tu", "Kuzungumza", "Kucheza"], 0),
      "Kusoma na kuelewa",
      ["Usomaji ni kusoma na kuelewa maandishi."],
    ),
    q1(
      "k3c-maswali-02",
      "foundation",
      "Habari muhimu ni gani?",
      mcq(["Nani, nini, wapi, lini", "Tu jina", "Tu tarehe", "Tu mahali"], 0),
      "Nani, nini, wapi, lini",
      ["Habari muhimu ni nani, nini, wapi, lini."],
    ),
    q1(
      "k3c-maswali-03",
      "foundation",
      "Swali 'Nani?' hulenga nini?",
      mcq(["Kitendo", "Jina la mtu", "Mahali", "Wakati"], 1),
      "Jina la mtu",
      ["Swali 'Nani?' hulenga jina la mtu."],
    ),
    q1(
      "k3c-maswali-04",
      "foundation",
      "Swali 'Nini?' hulenga nini?",
      mcq(["Jina", "Kitendo", "Mahali", "Wakati"], 1),
      "Kitendo",
      ["Swali 'Nini?' hulenga kitendo."],
    ),
    q1(
      "k3c-maswali-05",
      "foundation",
      "Swali 'Wapi?' hulenga nini?",
      mcq(["Mahali", "Jina", "Kitendo", "Wakati"], 0),
      "Mahali",
      ["Swali 'Wapi?' hulenga mahali."],
    ),
    q1(
      "k3c-maswali-06",
      "foundation",
      "Jibu la swali liko wapi?",
      mcq(["Mbali na kifungu", "Ndani ya kifungu", "Kwenye kitabu", "Kwenye mzazi"], 1),
      "Ndani ya kifungu",
      ["Jibu liko ndani ya kifungu."],
    ),
    q1(
      "k3c-maswali-07",
      "foundation",
      "Tazama kifungu. Nani alitembea msituni?",
      mcq(["Baraka", "Amina", "Mwalimu", "Mzee"], 1),
      "Amina",
      ["Amina ndiye aliyetembea msituni."],
      kifunguMsituni,
    ),
    q1(
      "k3c-maswali-08",
      "standard",
      "Tazama kifungu. Wapi walitembea?",
      mcq(["Shuleni", "Msituni", "Nyumbani", "Sokoni"], 1),
      "Msituni",
      ["Walitembea msituni."],
      kifunguMsituni,
    ),
    q1(
      "k3c-maswali-09",
      "standard",
      "Tazama kifungu. Lini walirudi nyumbani?",
      mcq(["Asubuhi", "Saa sita jioni", "Mchana", "Usiku"], 1),
      "Saa sita jioni",
      ["Walirudi nyumbani saa sita jioni."],
      kifunguMsituni,
    ),
    q1(
      "k3c-maswali-10",
      "standard",
      "Tazama kifungu. Walifanya nini msituni?",
      mcq(["Walicheza mpira", "Walipanda miti", "Walisoma vitabu", "Walilima shamba"], 1),
      "Walipanda miti",
      ["Walipanda miti na kuangalia ndege."],
      kifunguMsituni,
    ),
    q1(
      "k3c-maswali-11",
      "standard",
      "Ni swali ipi hulenga mahali?",
      mcq(["Nani?", "Nini?", "Wapi?", "Lini?"], 2),
      "Wapi?",
      ["'Wapi?' hulenga mahali."],
    ),
    q1(
      "k3c-maswali-12",
      "standard",
      "Ni swali ipi hulenga wakati?",
      mcq(["Nani?", "Nini?", "Wapi?", "Lini?"], 3),
      "Lini?",
      ["'Lini?' hulenga wakati."],
    ),
    q1(
      "k3c-maswali-13",
      "standard",
      "Kwanza unapaswa kufanya nini unapojibu swali la usomaji?",
      mcq(["Kujibu mara moja", "Soma kifungu", "Andika insha", "Cheza"], 1),
      "Soma kifungu",
      ["Soma kifungu ili kupata jibu."],
    ),
    q1(
      "k3c-maswali-14",
      "standard",
      "Ni swali lipi linaweza kujibiwa na kifungu?",
      mcq(
        [
          "Nini kilichokula jana?",
          "Nani alitembea msituni?",
          "Lini walitembea msituni?",
          "Wapi walikula chakula?",
        ],
        1,
      ),
      "Nani alitembea msituni?",
      ["Swali hili lina jibu ndani ya kifungu."],
    ),
    q1(
      "k3c-maswali-15",
      "standard",
      "Unaposoma kifungu, mara ngapi unapaswa kusoma ili kujibu maswali?",
      mcq(["Mara moja", "Mara mbili", "Mara tatu", "Mara nne"], 1),
      "Mara mbili",
      ["Soma mara mbili: kwanza kwa haraka, pili kutafuta majibu."],
    ),
    q1(
      "k3c-maswali-16",
      "advanced",
      "Tazama kifungu. Kwa nini walienda msituni?",
      mcq(["Kucheza mpira", "Kuangalia ndege", "Kufanya kazi", "Kula chakula"], 1),
      "Kuangalia ndege",
      ["Walipanda miti na kuangalia ndege."],
      kifunguMsituni,
    ),
    q1(
      "k3c-maswali-17",
      "advanced",
      "Tazama kifungu. Ni nani aliyekuwa na Amina msituni?",
      mcq(["Mwalimu", "Baraka", "Daktari", "Baba"], 1),
      "Baraka",
      ["Baraka alikuwa na Amina msituni."],
      kifunguMsituni,
    ),
    q1(
      "k3c-maswali-18",
      "advanced",
      "Andika sentensi moja kutoka kwenye kifungu inayosema walifanya nini.",
      text(["Walipanda miti", "walipanda miti", "Walipanda miti na kuangalia ndege", "walipanda miti na kuangalia ndege"]),
      "e.g. Walipanda miti.",
      ["Sentensi kutoka kwenye kifungu: Walipanda miti na kuangalia ndege."],
      kifunguMsituni,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili3ExpandC: StrandSeed = {
  slug: "sarufi-za-ongezeko",
  title: "Sarufi na Umezo",
  subStrands: [
    {
      slug: "ngeli-nyakati",
      title: "Ngeli na Nyakati",
      description: "Ngeli za nomino na nyakati za vitenzi.",
      concepts: [ngeliConcept, nyakatiConcept],
    },
    {
      slug: "insha-usomaji",
      title: "Insha na Usomaji",
      description: "Insha ya aya 3-4, kusoma na kujibu maswali.",
      concepts: [inshaConcept, maswaliConcept],
    },
  ],
};
