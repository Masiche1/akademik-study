import type { StrandSeed } from "../../types.ts";
import {
  bq,
  kauliSim,
  makeConcept,
  mcq,
  ngeliSim,
  q1,
  sentenceSim,
  text,
} from "../../_bulk.ts";

/* KCSE Form 1 Kiswahili — expansion A.
 * Sarufi: ngeli za nomino (A-WA, KI-VI, LI-YA, U-I, I-ZI, U-ZI, YA-YA),
 * viambishi vya vitenzi na vivumishi, nyakati za vitenzi, kauli za
 * vitenzi, silabi na alama za uandishi. */

const ngeliZaNomino = makeConcept({
  slug: "ngeli-za-nomino",
  title: "Ngeli za nomino",
  summary:
    "Tambua ngeli saba za nomino: A-WA, KI-VI, LI-YA, U-I, I-ZI, U-ZI na YA-YA na viambishi vyake.",
  lesson: {
    objectives: [
      "Kutambua ngeli saba kuu za nomino",
      "Kujua umoja na wingi wa nomino za kila ngeli",
      "Kuchagua kiambishi sahihi kinacholingana na nomino",
    ],
    explanation: [
      "Ngeli ni kundi la nomino zinazopata viambishi vinavyofanana katika sentensi. Kila ngeli ina viambishi vya umoja na wingi vinavyofanana. Ngeli za nomino za Kiswahili ni saba kuu: A-WA, KI-VI, LI-YA, U-I, I-ZI, U-ZI na YA-YA.",
      "Ngeli ya A-WA ina watu na wanyama kama mtu-watu, mtoto-watoto, mgeni-wageni. Viambishi vyake ni a- (umoja) na wa- (wingi): 'mtu yule anasoma', 'watoto wale wanasoma'.",
      "Ngeli ya KI-VI ina vitu kama kiti-viti, kitabu-vitabu, kiatu-viatu; viambishi vyake ni ki- na vi-. Ngeli ya LI-YA ina vitu kama tunda-matunda, embe-maembe, jicho-macho, jiwe-mawe, yai-mayai; viambishi vyake ni li- na ya-. Ngeli ya U-I ina vitu kama mti-miti, mlima-milima, mto-mito, mkono-mikono, mguu-miguu, mlango-milango; viambishi vyake ni u- na i-.",
      "Ngeli ya I-ZI ina nomino kama nyumba-nyumba, jina-majina, mkate-mikate; viambishi vyake ni i- na zi-. Ngeli ya U-ZI ina nomino kama ukuta-kuta, ulimi-ndimi, wimbo-nyimbo, uso-nyuso, ua-nyua; viambishi vyake ni u- na zi-. Ngeli ya YA-YA ina nomino zisizohesabika kama maji, mafuta, maziwa; hutumia ya- tu. Wingi wa nomino za U-ZI hupoteza u- mwanzoni: ukuta-kuta.",
    ],
    keyFacts: [
      {
        title: "Ngeli saba",
        statement:
          "A-WA, KI-VI, LI-YA, U-I, I-ZI, U-ZI na YA-YA — kila moja ina viambishi vyake.",
      },
      {
        title: "Wingi",
        statement:
          "mtoto-watoto, kiti-viti, tunda-matunda, mti-miti, jina-majina, ukuta-kuta.",
      },
      {
        title: "YA-YA",
        statement:
          "Nomino zisizohesabika kama maji, mafuta, maziwa hutumia ya- tu.",
      },
    ],
    workedExample: {
      problem: "Taja ngeli na viambishi vya nomino 'tunda' na 'nyumba'.",
      diagram: ngeliSim("LI-YA", "umoja"),
      steps: [
        "Tunda ni nomino ya LI-YA — umoja hupatana na li-, wingi (matunda) na ya-.",
        "Nyumba ni nomino ya I-ZI — umoja hupatana na i-, wingi (nyumba) na zi-.",
      ],
      answer: "Tunda ni LI-YA; nyumba ni I-ZI.",
    },
    commonMistakes: [
      "Kuchanganya I-ZI na YA-YA — nyumba ni I-ZI, maji ni YA-YA",
      "Kusahau kuwa wingi wa U-ZI hupoteza u-: ukuta-kuta",
      "Kuitaja KI-VI na LI-YA vibaya — kitabu ni KI-VI, tunda ni LI-YA",
    ],
    realLifeLink:
      "Unapotumia vivumishi, viashiria na vitenzi, lazima vilingane na ngeli ya nomino — 'kitabu hiki kimepotea' (KI-VI), 'maji haya ni safi' (YA-YA).",
  },
  principles: [
    {
      kind: "definition",
      title: "Ngeli",
      statement:
        "Kundi la nomino zinazopata viambishi vinavyofanana katika sentensi.",
    },
    {
      kind: "convention",
      title: "Viambishi vya ngeli",
      statement:
        "Kila ngeli ina viambishi vya umoja na wingi: A-WA a-/wa-, KI-VI ki-/vi-, LI-YA li-/ya-, U-I u-/i-, I-ZI i-/zi-, U-ZI u-/zi-, YA-YA ya-/ya-.",
    },
  ],
  questions: [
    q1(
      "kckis-a-ngeli-01",
      "foundation",
      "Nomino 'mtoto' iko katika ngeli gani?",
      mcq(["KI-VI", "A-WA", "LI-YA", "U-I"], 1),
      "A-WA",
      ["Mtoto ni mtu — ngeli ya A-WA."],
    ),
    q1(
      "kckis-a-ngeli-02",
      "foundation",
      "Ni nomino ipi iko katika ngeli ya KI-VI?",
      mcq(["mti", "kiti", "tunda", "mkate"], 1),
      "kiti",
      ["Kiti ni KI-VI — wingi wake ni viti."],
    ),
    q1(
      "kckis-a-ngeli-03",
      "foundation",
      "Wingi wa 'mti' ni upi?",
      mcq(["miti", "iti", "nyti", "vyati"], 0),
      "miti",
      ["Mti ni U-I — m- hubadilika kuwa mi-."],
    ),
    q1(
      "kckis-a-ngeli-04",
      "foundation",
      "Nomino 'tunda' iko katika ngeli gani?",
      mcq(["U-I", "I-ZI", "LI-YA", "KI-VI"], 2),
      "LI-YA",
      ["Tunda ni LI-YA — wingi wake ni matunda."],
    ),
    q1(
      "kckis-a-ngeli-05",
      "foundation",
      "Ni nomino ipi ya ngeli ya U-ZI?",
      mcq(["ukuta", "nyumba", "mti", "kitu"], 0),
      "ukuta",
      ["Ukuta ni U-ZI — wingi wake ni kuta."],
    ),
    q1(
      "kckis-a-ngeli-06",
      "foundation",
      "Ni nomino ipi ya ngeli ya YA-YA?",
      mcq(["kitabu", "jina", "maji", "mguu"], 2),
      "maji",
      ["Maji ni YA-YA — nomino isiyohesabika."],
    ),
    q1(
      "kckis-a-ngeli-07",
      "standard",
      "Wingi wa 'jicho' ni upi?",
      mcq(["macho", "maijicho", "vicho", "myacho"], 0),
      "macho",
      ["Jicho ni LI-YA — wingi wake ni macho."],
      ngeliSim("LI-YA", "wingi", { nouns: { umoja: "jicho", wingi: "macho" } }),
    ),
    q1(
      "kckis-a-ngeli-08",
      "standard",
      "Ni nomino ipi ya ngeli ya I-ZI?",
      mcq(["ukuta", "mkate", "nyumba", "kitabu"], 2),
      "nyumba",
      ["Nyumba ni I-ZI — hutumia i- na zi-."],
    ),
    q1(
      "kckis-a-ngeli-09",
      "standard",
      "Viambishi vya kitenzi kwa nomino ya LI-YA katika umoja ni:",
      mcq(["ki-", "li-", "u-", "i-"], 1),
      "li-",
      ["LI-YA hutumia li- katika umoja na ya- katika wingi."],
    ),
    q1(
      "kckis-a-ngeli-10",
      "standard",
      "Nomino 'mafuta' iko katika ngeli gani?",
      mcq(["KI-VI", "LI-YA", "YA-YA", "U-ZI"], 2),
      "YA-YA",
      ["Mafuta ni YA-YA — hutumia ya- tu."],
    ),
    q1(
      "kckis-a-ngeli-11",
      "standard",
      "Wingi wa 'mkate' ni:",
      mcq(["makate", "mikate", "vikate", "yakate"], 1),
      "mikate",
      ["Mkate ni I-ZI — hutumia i- na zi-."],
    ),
    q1(
      "kckis-a-ngeli-12",
      "standard",
      "Ni viambishi gani vya ngeli ya U-ZI katika wingi?",
      mcq(["i-", "zi-", "vi-", "ya-"], 1),
      "zi-",
      ["U-ZI hutumia u- katika umoja na zi- katika wingi."],
    ),
    bq({
      key: "kckis-a-ngeli-13",
      difficulty: "standard",
      prompt:
        "Taja viambishi vya umoja na wingi vya ngeli za KI-VI, LI-YA na U-I.",
      answer: text([
        "KI-VI: ki-/vi-, LI-YA: li-/ya-, U-I: u-/i-",
        "KI-VI ki/vi; LI-YA li/ya; U-I u/i",
      ]),
      finalAnswer: "KI-VI: ki-/vi-; LI-YA: li-/ya-; U-I: u-/i-.",
      steps: [
        [
          "Andika viambishi vya KI-VI",
          "ki- katika umoja, vi- katika wingi.",
          "B1",
        ],
        [
          "Andika viambishi vya LI-YA na U-I",
          "LI-YA: li-/ya-; U-I: u-/i-.",
          "A1",
        ],
      ],
      notes: ["Mpangilio wowote wa kutaja ngeli tatu unakubalika."],
    }),
    bq({
      key: "kckis-a-ngeli-14",
      difficulty: "standard",
      prompt: "Tajika nomino mbili za ngeli ya I-ZI na mbili za ngeli ya U-ZI.",
      answer: text([
        "I-ZI: nyumba, jina, mkate; U-ZI: ukuta, ulimi, wimbo, uso, ua",
        "nyumba na jina ni I-ZI; ukuta na ulimi ni U-ZI",
      ]),
      finalAnswer: "I-ZI: nyumba, jina, mkate; U-ZI: ukuta, ulimi, wimbo, uso.",
      steps: [
        ["Toa mifano miwili ya I-ZI", "Nyumba, jina au mkate.", "B1"],
        ["Toa mifano miwili ya U-ZI", "Ukuta, ulimi, wimbo, uso au ua.", "A1"],
      ],
    }),
    q1(
      "kckis-a-ngeli-15",
      "advanced",
      "Sentensi 'Watoto ___ wanasoma vitabu vizuri.' ni sahihi kwa kiambishi gani?",
      mcq(["wa-", "a-", "ki-", "li-"], 0),
      "wa-",
      ["Watoto ni wingi wa A-WA — hutumia wa-."],
      ngeliSim("A-WA", "wingi"),
    ),
    q1(
      "kckis-a-ngeli-16",
      "advanced",
      "Ngeli gani hutofautisha 'nyumba' na 'mkate' na 'maji'?",
      mcq(
        [
          "vyote ni KI-VI",
          "nyumba na mkate ni I-ZI, maji ni YA-YA",
          "vyote ni YA-YA",
          "nyumba ni U-ZI",
        ],
        1,
      ),
      "nyumba na mkate ni I-ZI, maji ni YA-YA",
      ["I-ZI hutumia i-/zi-; YA-YA hutumia ya- tu."],
    ),
    bq({
      key: "kckis-a-ngeli-17",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi mbili sahihi — moja kwa nomino ya KI-VI na nyingine kwa nomino ya YA-YA.",
      answer: text([
        "Kitabu hiki kimepotea; maji haya ni safi",
        "Kiatu changu ni kipya; mafuta haya ni mazuri",
      ]),
      finalAnswer:
        "Mfano: 'Kitabu hiki kimepotea.' (KI-VI) na 'Maji haya ni safi.' (YA-YA).",
      steps: [
        [
          "Tunga sentensi ya KI-VI",
          "Kitabu, kiti au kiatu na viambishi ki-/vi-.",
          "B1",
        ],
        [
          "Tunga sentensi ya YA-YA",
          "Maji, mafuta au maziwa na viambishi ya-.",
          "A1",
        ],
      ],
      notes: ["Sentensi nyingine sahihi zinakubalika."],
    }),
    q1(
      "kckis-a-ngeli-18",
      "foundation",
      "Ni nomino ipi ya ngeli ya LI-YA?",
      mcq(["kitu", "embe", "mkono", "mto"], 1),
      "embe",
      ["Embe ni LI-YA — wingi wake ni maembe."],
    ),
    q1(
      "kckis-a-ngeli-19",
      "standard",
      "Wingi wa 'ukuta' ni:",
      mcq(["mikuta", "makuta", "kuta", "vikuta"], 2),
      "kuta",
      ["Ukuta ni U-ZI — wingi wake ni kuta."],
    ),
    bq({
      key: "kckis-a-ngeli-20",
      difficulty: "advanced",
      prompt:
        "Andika umoja na wingi wa nomino 'jiwe' na 'mkono' pamoja na kiashiria kinachofaa.",
      answer: text([
        "jiwe hilo limeanguka; mawe hayo yameanguka; mkono huu unauma; mikono hii inauma",
        "jiwe hilo / mawe hayo; mkono huu / mikono hii",
      ]),
      finalAnswer: "Jiwe hilo / mawe hayo; mkono huu / mikono hii.",
      steps: [
        [
          "Andika jiwe na wingi wake",
          "Jiwe ni LI-YA — kiashiria hilo/hayo.",
          "B1",
        ],
        [
          "Andika mkono na wingi wake",
          "Mkono ni U-I — kiashiria huu/hii.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis-a-ngeli-21",
      "foundation",
      "Ni ngeli ngapi za nomino hutumiwa katika Kiswahili?",
      mcq(["nne", "saba", "kumi", "tisa"], 1),
      "saba",
      ["Ngeli kuu ni saba: A-WA hadi YA-YA."],
    ),
    q1(
      "kckis-a-ngeli-22",
      "standard",
      "Chagua sentensi sahihi kwa ngeli: '___ vitabu viwili vimepotea.'",
      mcq(["Hii vitabu", "Vitabu hivi", "Kitabu hiki", "Vitabu ule"], 1),
      "Vitabu hivi",
      ["Vitabu ni KI-VI — kiashiria ni hivi."],
    ),
  ],
});

const viambishi = makeConcept({
  slug: "viambishi-vya-kitenzi",
  title: "Viambishi vya kitenzi na nomino",
  summary:
    "Tambua viambishi vya mtendaji, mtendwa, mtendezi, mahali na wingi vilivyounganishwa na nomino na vitenzi.",
  lesson: {
    objectives: [
      "Kutambua viambishi vya mtendaji (mtu anayefanya)",
      "Kutambua viambishi vya mtendwa (mtu anayofanyiwa)",
      "Kutambua viambishi vya mtendezi (mtu anayesimamishwa)",
      "Kuchagua viambishi vya wingi na umilikaji vinavyofaa",
    ],
    explanation: [
      "Viambishi ni vipande vidogo vilivyomo ndani ya kitenzi vinavyoonyesha unafanyiwa na nani, kwa wingi au umoja, na kwa wakati gani. Kitenzi cha Kiswahili kina kiambishi cha mtendaji kitakacholingana na ngeli ya mtendaji wake.",
      "Viambishi vya mtendaji (subject marker) ni viambishi vinavyolingana na mtendaji: 'ni-' (mimi), 'u-' (wewe), 'a-' (yeye), 'tu-' (sisi), 'm-' (nyinyi), 'wa-' (wao). Kwa mfano 'ninakula', 'anakula', 'tunasoma'.",
      "Viambishi vya mtendwa huonyesha mtu anayefanyiwa kitendo: '-m-' kwa mtu mmoja, '-wa-' kwa, '-tu-' kwa sisi. Kwa mfano 'alininunulia' (alininunulia mimi), 'alitusomelea' (alitusomelea sisi). Viambishi vya mtendezi hutumia '-ish-': 'alimlisha' (alimlisha mtoto). Kwa ufupi, '-i' ni mtendezi: 'alifundisha'. Pia viambishi vya mahali ni '-po-', '-ko-', '-mo-': 'anaposoma' (mahali anaposoma), 'alipofika' (mahali alipofika).",
      "Viambishi vya wingi hufanana na ngeli: 'wa-' kwa A-WA, 'vi-' kwa KI-VI, 'ya-' kwa LI-YA, 'i-' kwa U-I, 'zi-' kwa I-ZI na U-ZI, 'ya-' kwa YA-YA. Vitumika kwenye viashiria na vivumishi pia.",
    ],
    keyFacts: [
      {
        title: "Mtendaji",
        statement: "ni-, u-, a-, tu-, m-, wa- — vinalingana na mtendaji.",
      },
      {
        title: "Mtendwa",
        statement: "-m-, -wa-, -tu- — mtu anayefanyiwa kitendo.",
      },
      {
        title: "Mtendezi",
        statement: "-ish- au '-i' — 'alimlisha', 'alimpatia'.",
      },
      {
        title: "Mahali",
        statement: "-po-, -ko-, -mo- — 'anaposoma', 'anakula'.",
      },
    ],
    workedExample: {
      problem: "Tenganisha viambishi katika kitenzi 'alinisomelea'.",
      steps: [
        "'a-' ni mtendaji (yeye).",
        "'-li-' ni wakati (zamani).",
        "'-ni-' ni mtendwa (mimi).",
        "'-sle-' ni mtendezi na '-a' mwisho ni kiishio.",
      ],
      answer: "a-li-ni-sle-a",
    },
    commonMistakes: [
      "Kuchanganya viambishi vya mtendaji na vya mtendwa",
      "Kusahau kuwa viambishi vya mahali ni -po-, -ko-, -mo-",
      "Kuchanganya viambishi vya ngeli na vya wakati",
    ],
    realLifeLink:
      "Viambishi hufanya sentensi ziwe fupi lakini zenye maana kamili — 'alitusomelea' inamaanisha alisomea sisi sote.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kiambishi",
      statement:
        "Kipande kidogo ndani ya kitenzi kinachoonyesha mtendaji, mtendwa, wakati au mahali.",
    },
    {
      kind: "convention",
      title: "Viambishi vya mtatuzi",
      statement:
        "Kitenzi kina viambishi vya mtendaji, viambishi vya wakati, viambishi vya mtendwa na kiambishi cha mwisho.",
    },
  ],
  questions: [
    q1(
      "kckis-a-via-01",
      "foundation",
      "Ni kiambishi gani cha mtendaji kwa 'mimi'?",
      mcq(["ni-", "u-", "a-", "tu-"], 0),
      "ni-",
      ["'Ni-' ni kiambishi cha mtendaji 'mimi'."],
    ),
    q1(
      "kckis-a-via-02",
      "foundation",
      "Kitenzi 'anasoma' kina kiambishi cha mtendaji gani?",
      mcq(["ni-", "u-", "a-", "wa-"], 2),
      "a-",
      ["'A-' ni mtendaji 'yeye' (mtu mmoja)."],
    ),
    q1(
      "kckis-a-via-03",
      "foundation",
      "Kiambishi '-m-' ndani ya kitenzi huonyesha:",
      mcq(["mtendaji", "mtendwa", "wengi", "mahali"], 1),
      "mtendwa",
      ["'-M-' ni mtendwa — mtu anayefanyiwa."],
    ),
    q1(
      "kckis-a-via-04",
      "foundation",
      "Ni kiambishi gani cha mahali ndani ya kitenzi?",
      mcq(["-po-", "-m-", "-li-", "-ta-"], 0),
      "-po-",
      ["'-Po-' ni kiambishi cha mahali — 'anaposoma', 'alipofika'."],
    ),
    q1(
      "kckis-a-via-05",
      "standard",
      "Katika kitenzi 'tunansoma', kiambishi 'tu-' ni:",
      mcq(
        [
          "mtendaji 'sisi'",
          "wakati wa zamani",
          "mtendwa 'sisi'",
          "kiambishi cha mahali",
        ],
        0,
      ),
      "mtendaji 'sisi'",
      ["'Tu-' ni mtendaji 'sisi' — tunansoma = sisi tunasoma."],
    ),
    q1(
      "kckis-a-via-06",
      "standard",
      "Ni kiambishi gani cha mtendwa katika 'alinnunulia'?",
      mcq(["-m-", "-ni-", "-wa-", "-tu-"], 1),
      "-ni-",
      ["'-Ni-' ni mtendwa 'mimi' — alinnunulia mimi."],
    ),
    q1(
      "kckis-a-via-07",
      "standard",
      "Kitenzi 'watakapokuja' kina kiambishi cha wakati gani?",
      mcq(["-ka-", "-po-", "-ta-", "-na-"], 2),
      "-ta-",
      ["'-Ta-' ni wakati wa baadaye — watakapokuja."],
    ),
    q1(
      "kckis-a-via-08",
      "standard",
      "Ni kitenzi gani kinatumia kiambishi cha mtendwa '-wa-' (wao)?",
      mcq(
        [
          "aliwapa zawadi",
          "alinipa kitabu",
          "alitupatia chakula",
          "alikuja nyumbani",
        ],
        0,
      ),
      "aliwapa zawadi",
      ["'-Wa-' ni mtendwa 'wao' — aliwapa watoto zawadi."],
    ),
    q1(
      "kckis-a-via-09",
      "standard",
      "Kiambishi '-ish-' katika kitenzi huonyesha:",
      mcq(["wengi", "mtendeezi", "mahali", "hali"], 1),
      "mtendeezi",
      ["'-Ish-' ni mtendeezi — 'alimlisha', 'alimpa'."],
    ),
    bq({
      key: "kckis-a-via-10",
      difficulty: "standard",
      prompt: "Tenganisha kitenzi 'alikutengenezea' kuwa viambishi vyake.",
      answer: text([
        "a-li-ku-tengeneze-a",
        "a (yeye), li (zamani), ku (mtendwa-wewe), tengeneze (mtendeezi), a",
      ]),
      finalAnswer: "a-li-ku-tengeneze-a",
      steps: [
        ["Taja mtendaji", "'A-' ni mtendaji 'yeye'.", "B1"],
        [
          "Taja wakati na mtendwa",
          "'-Li-' ni zamani; '-Ku-' ni mtendwa-wewe.",
          "A1",
        ],
      ],
      notes: ["Viambishi vya mtendeezi '-eze-' yanakubalika pia."],
    }),
    q1(
      "kckis-a-via-11",
      "advanced",
      "Kitenzi 'niwapa' kina kiambishi '-wa-' linaloonyesha:",
      mcq(
        [
          "mtendwa 'wao' (watoto)",
          "mtendwa 'mimi'",
          "mtendwa 'sisi'",
          "mtendwa 'wewe'",
        ],
        0,
      ),
      "mtendwa 'wao' (watoto)",
      ["'-Wa-' ni mtendwa 'wao' — niwapa watoto."],
    ),
    q1(
      "kckis-a-via-12",
      "advanced",
      "Ni kitenzi gani kinatumia kiambishi cha mahali '-po-'?",
      mcq(["alipofika", "alifika", "alitoka", "alikuja"], 0),
      "alipofika",
      ["'-Po-' huonyesha mahali — alipofika mahali fulani."],
    ),
    bq({
      key: "kckis-a-via-13",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi mbili ukitumia viambishi vya mtendwa na vya mtendeezi.",
      answer: text([
        "Aliniletea kitabu; aliniletea kalamu; alitupatia chakula; anawafundisha wanafunzi",
        "Aliniletea kitabu na alitupatia chakula",
      ]),
      finalAnswer:
        "Mfano: 'Aliniletea kitabu.' (mtendwa mimi) na 'Alitupatia chakula.' (mtendwa sisi).",
      steps: [
        ["Tunga sentensi ya mtendwa '-ni-'", "Mfano 'aliniletea'.", "B1"],
        ["Tunga sentensi ya mtendwa '-tu-'", "Mfano 'alitupatia'.", "A1"],
      ],
      notes: ["Viambishi vinavyotumika: -ni-, -ku-, -m-, -tu-, -wa-."],
    }),
    q1(
      "kckis-a-via-14",
      "foundation",
      "Ni kiambishi gani cha wingi wa KI-VI?",
      mcq(["wa-", "vi-", "ya-", "zi-"], 1),
      "vi-",
      ["KI-VI hutumia vi- katika wingi."],
    ),
    q1(
      "kckis-a-via-15",
      "foundation",
      "Kitenzi 'atasoma' kina kiambishi cha wakati gani?",
      mcq(["-li-", "-na-", "-ta-", "-ka-"], 2),
      "-ta-",
      ["'-Ta-' ni wakati wa baadaye."],
    ),
    bq({
      key: "kckis-a-via-16",
      difficulty: "standard",
      prompt:
        "Eleza tofauti kati ya kiambishi cha mtendwa '-m-' na cha mtendeezi '-ish-'.",
      answer: text([
        "-m- ni mtendwa anayefanyiwa (mtendwa); -ish- ni mtendeezi anayesimamishwa (alimlisha, alimpatia)",
        "mtendwa ni aliyefanyiwa; mtendeezi ni aliyesimamishwa",
      ]),
      finalAnswer: "'-M-' ni mtendwa; '-ish-' ni mtendeezi.",
      steps: [
        ["Eleza '-m-'", "Mtendwa — anayefanyiwa kitendo.", "B1"],
        ["Eleza '-ish-'", "Mtendeezi — anayesimamishwa na kitendo.", "A1"],
      ],
    }),
    q1(
      "kckis-a-via-17",
      "standard",
      "Kitenzi 'alikuwa akisoma' kina viambishi vya:",
      mcq(["nyakati mbili", "ngeli mbili", "viatu viwili", "watu wawili"], 0),
      "nyakati mbili",
      ["'Alikuwa akisoma' ina wakati wa zamani na wa kisasa."],
    ),
    bq({
      key: "kckis-a-via-18",
      difficulty: "advanced",
      prompt: "Tenganisha kitenzi 'walituletea' na ueleze kila kiambishi.",
      answer: text([
        "wa-li-tu-le-a: wa (wao), li (zamani), tu (sisi), le (mtendeezi)",
        "wa = wao, li = zamani, tu = sisi, le = mtendeezi",
      ]),
      finalAnswer:
        "wa-li-tu-le-a — wa = wao, li = zamani, tu = sisi, le = mtendeezi.",
      steps: [
        ["Taja mtendaji na wakati", "'Wa-' ni wao; '-li-' ni zamani.", "B1"],
        [
          "Taja mtendwa na mtendeezi",
          "'-Tu-' ni sisi; '-le-' ni mtendeezi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis-a-via-19",
      "foundation",
      "Kiambishi '-m-' na '-wa-' hutofautiana vipi?",
      mcq(
        [
          "-m- ni umoja, -wa- ni wingi wa mtendwa",
          "-m- ni wakati, -wa- ni mahali",
          "-m- ni mtendwa, -wa- ni mtendeezi",
          "-m- ni wingi, -wa- ni umoja",
        ],
        0,
      ),
      "-m- ni umoja, -wa- ni wingi wa mtendwa",
      ["'-M-' ni mtendwa-mmoja; '-wa-' ni mtendwa-wengi."],
    ),
    q1(
      "kckis-a-via-20",
      "standard",
      "Ni sentensi ipi inayotumia kiambishi cha mtendwa '-ni-' kwa usahihi?",
      mcq(
        [
          "Alinipa kitabu",
          "Alinipa kitabu leo",
          "Alinipa kitabu jana",
          "Alinipa kitabu kesho",
        ],
        0,
      ),
      "Alinipa kitabu",
      ["'-Ni-' ni mtendwa 'mimi' — alinipa mimi."],
    ),
  ],
});

const nyakatiZaVitenzi = makeConcept({
  slug: "nyakati-za-vitenzi",
  title: "Nyakati za vitenzi",
  summary:
    "Tambua na tumia nyakati za kisasa, ya zamani, ya baadaye na hali kwa vitenzi vya Kiswahili.",
  lesson: {
    objectives: [
      "Kuweka vitenzi katika nyakati sahihi",
      "Kutofautisha wakati wa '-na-', '-li-' na '-ta-'",
      "Kuelewa nyakati za hali '-a-' na '-e-'",
    ],
    explanation: [
      "Nyakati ni muda unaoonyeshwa na kitenzi. Nyakati kuu ni: '-na-' kwa kisasa (anasoma — anasoma sasa), '-li-' kwa zamani (alisoma — alisoma jana), '-ta-' kwa baadaye (atasoma — atakazosoma).",
      "Kitenzi cha hali '-a-' huonyesha hali isiyobadilika au unayoendelea: 'anafaa' (anafaa kila wakati), 'mtu huyu ni mrembo'. Nyakati za '-e-' huonyesha masharti na hali: 'kama atafika' — 'tafika' ni '-e-' (sharti).",
      "Nyakati nyingine: '-ka-' huonyesha kitendo kinachofuatana na kingine: 'alifika akamuliza' (akamuliza = -ka-). '-Po-' ni mahali maalum: 'anaposoma' (mahali anaposoma), 'nilipofika' (wakati nilipofika).",
      "Nyakati hubadilika kulingana na mtendaji: 'ninasoma' (mimi), 'unasoma' (wewe), 'anasoma' (yeye), 'tunasoma' (sisi), 'mnasoma' (nyinyi), 'wanasoma' (wao).",
    ],
    keyFacts: [
      {
        title: "-na-",
        statement: "Wakati wa kisasa: anasoma, tunasoma, wanasoma.",
      },
      {
        title: "-li-",
        statement: "Wakati wa zamani: alisoma, tulikuenda, walikwenda.",
      },
      {
        title: "-ta-",
        statement: "Wakati wa baadaye: atasoma, tutakwenda, watakuja.",
      },
      {
        title: "-a-",
        statement: "Hali: anafaa, ni, ni mrembo — hali isiyobadilika.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha kitenzi 'soma' kwa wakati wa '-ta-' na mtendaji 'wao'.",
      steps: [
        "Mtendaji 'wao' ni 'wa-'.",
        "Wakati '-ta-' huweka '-ta-' baada ya mtendaji.",
        "Kiambishi cha mwisho ni '-a': 'wa-ta-som-a' = watasoma.",
      ],
      answer: "watasoma",
    },
    commonMistakes: [
      "Kuchanganya '-na-' na '-li-' — '-na-' ni sasa, '-li-' ni zamani",
      "Kusahau '-ta-' kwa baadaye",
      "Kuchanganya '-a-' (hali) na '-na-' (kisasa)",
    ],
    realLifeLink:
      "Nyakati hutumika kila mahali — 'ninakwenda' (sasa), 'nilikwenda' (jana), 'nitakwenda' (kesho).",
  },
  principles: [
    {
      kind: "convention",
      title: "Nyakati kuu",
      statement:
        "-na- (kisasa), -li- (zamani), -ta- (baadaye), -a- (hali), -ka- (mtando).",
    },
    {
      kind: "principle",
      title: "Upatanisho wa nyakati",
      statement:
        "Kitenzi lazima kiwe na kiambishi cha mtendaji, cha wakati na cha mwisho linalolingana.",
    },
  ],
  questions: [
    q1(
      "kckis-a-nya-01",
      "foundation",
      "Ni wakati gani unaonyeshwa na '-na-' katika kitenzi?",
      mcq(["zamani", "kisasa", "baadaye", "hali"], 1),
      "kisasa",
      ["'-Na-' ni wakati wa kisasa — anasoma sasa."],
    ),
    q1(
      "kckis-a-nya-02",
      "foundation",
      "Kitenzi 'alisoma' ni wakati gani?",
      mcq(["kisasa", "baadaye", "zamani", "hali"], 2),
      "zamani",
      ["'-Li-' ni wakati wa zamani — alisoma jana."],
    ),
    q1(
      "kckis-a-nya-03",
      "foundation",
      "Kitenzi 'atasoma' ni wakati gani?",
      mcq(["kisasa", "baadaye", "zamani", "hali"], 1),
      "baadaye",
      ["'-Ta-' ni wakati wa baadaye — atasoma kesho."],
    ),
    q1(
      "kckis-a-nya-04",
      "foundation",
      "Ni kitenzi gani cha wakati wa '-li-'?",
      mcq(["anasoma", "alisoma", "atasoma", "anasoma leo"], 1),
      "alisoma",
      ["'Alisoma' ni '-li-' — zamani."],
    ),
    q1(
      "kckis-a-nya-05",
      "foundation",
      "Kitenzi 'ni' ni wakati gani?",
      mcq(["kisasa", "zamani", "baadaye", "hali"], 3),
      "hali",
      ["'Ni' ni hali — hali isiyobadilika."],
    ),
    q1(
      "kckis-a-nya-06",
      "standard",
      "Badilisha 'anasoma' kuwa wakati wa '-ta-'.",
      mcq(["atasoma", "alisoma", "tunasoma", "anasoma"], 0),
      "atasoma",
      ["'A-' (mtendaji) + '-ta-' (wakati) + 'som' + '-a' = atasoma."],
    ),
    q1(
      "kckis-a-nya-07",
      "standard",
      "Ni kitenzi gani kinatumia '-ka-' kwa mtindo?",
      mcq(
        [
          "alifika akamuliza",
          "alifika na akamuliza",
          "alifika ili kumuliza",
          "alifika akimwomba",
        ],
        0,
      ),
      "alifika akamuliza",
      ["'-Ka-' huonyesha kitendo kinachofuatana — akamuliza baada ya kufika."],
    ),
    q1(
      "kckis-a-nya-08",
      "standard",
      "Sentensi 'Nilipofika, walikuwa wameondoka' inatumia:",
      mcq(
        [
          "wakati wa '-po-'",
          "wakati wa '-li-'",
          "wakati wa '-ta-'",
          "wakati wa '-na-'",
        ],
        0,
      ),
      "wakati wa '-po-'",
      ["'Nilipofika' na 'walikuwa' hutumia '-po-' na '-kwenda-'."],
    ),
    q1(
      "kckis-a-nya-09",
      "standard",
      "Kitenzi 'unasoma' ni mtendaji gani na wakati gani?",
      mcq(["mimi, kisasa", "wewe, kisasa", "yeye, zamani", "sisi, baadaye"], 1),
      "wewe, kisasa",
      ["'U-' ni wewe; '-na-' ni kisasa."],
    ),
    q1(
      "kckis-a-nya-10",
      "standard",
      "Ni kitenzi gani cha '-e-' (sharti)?",
      mcq(["anafika", "alifika", "tafika", "atakifika"], 2),
      "tafika",
      ["'Tafika' ni '-e-' — sharti: 'kama utakapofika'."],
    ),
    bq({
      key: "kckis-a-nya-11",
      difficulty: "standard",
      prompt:
        "Badilisha kitenzi 'enda' kwa nyakati '-na-', '-li-' na '-ta-' kwa mtendaji 'yeye'.",
      answer: text([
        "anaenda, alienda, ataenda",
        "anaenda / alienda / ataenda",
      ]),
      finalAnswer: "anaenda, alienda, ataenda",
      steps: [
        ["Taja mtendaji", "'Yeye' ni 'a-'.", "B1"],
        ["Andika '-na-', '-li-', '-ta-'", "anaenda, alienda, ataenda.", "A1"],
      ],
    }),
    q1(
      "kckis-a-nya-12",
      "advanced",
      "Sentensi 'Nilikuwa nimesoma kitabu' inatumia:",
      mcq(
        [
          "wakati wa '-li-' na '-kwenda-'",
          "wakati wa '-na-' tu",
          "wakati wa '-ta-' tu",
          "wakati wa '-a-' tu",
        ],
        0,
      ),
      "wakati wa '-li-' na '-kwenda-'",
      ["'Nilikuwa' ni '-li-' + '-kwenda-'; 'nimesoma' ni '-me-'."],
    ),
    bq({
      key: "kckis-a-nya-13",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi tatu — moja ya '-na-', moja ya '-li-' na moja ya '-ta-'.",
      answer: text([
        "Anasoma kitabu; alisoma kitabu; atasoma kitabu",
        "Ninasoma; nilisoma; nitasoma",
      ]),
      finalAnswer:
        "Mfano: 'Anasoma kitabu.' (kisasa), 'Alisoma kitabu.' (zamani), 'Atasoma kitabu.' (baadaye).",
      steps: [
        ["Tunga sentensi ya '-na-'", "Mfano 'anasoma'.", "B1"],
        [
          "Tunga sentensi za '-li-' na '-ta-'",
          "Mfano 'alisoma' na 'atasoma'.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis-a-nya-14",
      "foundation",
      "Ni wakati gani '-me-' katika kitenzi?",
      mcq(["kisasa", "kamili", "zamani", "baadaye"], 1),
      "kamili",
      ["'-Me-' ni wakati kamili — 'nimesoma' (sasa nimekamilisha kusoma)."],
    ),
    q1(
      "kckis-a-nya-15",
      "standard",
      "Kitenzi 'walikuwa wakicheza' inaonyesha:",
      mcq(
        [
          "walikuwa wakicheza = walikuwa -li- + -kwenda- + -na-",
          "walikuwa wakicheza = walikuwa -na- tu",
          "walikuwa wakicheza = walikuwa -ta- tu",
          "walikuwa wakicheza = walikuwa -a- tu",
        ],
        0,
      ),
      "walikuwa wakicheza = walikuwa -li- + -kwenda- + -na-",
      ["'Walikuwa' ni '-li-' + '-kwenda-'; 'wakicheza' ni '-na-'."],
    ),
    q1(
      "kckis-a-nya-16",
      "advanced",
      "Sentensi 'Ukifika, nitakusaidia' inatumia '-e-'. 'Ukifika' ni wakati gani?",
      mcq(["-li-", "-e-", "-ta-", "-na-"], 1),
      "-e-",
      ["'Ukifika' ni '-e-' — sharti: 'kama utakapofika'."],
    ),
    bq({
      key: "kckis-a-nya-17",
      difficulty: "standard",
      prompt:
        "Andika sentensi moja kwa kila wakati: '-na-', '-li-', '-ta-' ukitumia kitenzi 'pika'.",
      answer: text([
        "Anapika wali; alipika wali; atapika wali",
        "Ninapika, nilipika, nitapika",
      ]),
      finalAnswer:
        "Mfano: 'Anapika wali.' (kisasa), 'Alipika wali.' (zamani), 'Atapika wali.' (baadaye).",
      steps: [
        ["Tunga '-na-'", "Anapika / ninapika.", "B1"],
        ["Tunga '-li-' na '-ta-'", "Alipika, atapika.", "A1"],
      ],
    }),
    q1(
      "kckis-a-nya-18",
      "foundation",
      "Ni wakati gani '-a-' katika 'ni mrembo'?",
      mcq(["kisasa", "zamani", "baadaye", "hali"], 3),
      "hali",
      ["'-A-' ni hali — 'ni mrembo' ni hali isiyobadilika."],
    ),
    q1(
      "kckis-a-nya-19",
      "standard",
      "Kitenzi 'nitakujia' ina viambishi:",
      mcq(
        [
          "ni (mimi), -ta- (baadaye), -ku- (wewe)",
          "ni (mimi), -ta- (zamani), -ku- (wewe)",
          "ni (mimi), -ta- (baadaye), -wa- (wao)",
          "ni (mimi), -li- (zamani), -ku- (wewe)",
        ],
        0,
      ),
      "ni (mimi), -ta- (baadaye), -ku- (wewe)",
      ["'Ni-' ni mimi; '-ta-' ni baadaye; '-ku-' ni wewe."],
    ),
    q1(
      "kckis-a-nya-20",
      "advanced",
      "Sentensi 'Nilipokwenda sokoni, mvua ilinyesha' inatumia:",
      mcq(
        [
          "wakati '-po-' na '-li-'",
          "wakati '-na-' tu",
          "wakati '-ta-' tu",
          "wakati '-a-' tu",
        ],
        0,
      ),
      "wakati '-po-' na '-li-'",
      ["'Nilipokwenda' ni '-li-' + '-po-'; 'ilinyesha' ni '-li-'."],
    ),
    bq({
      key: "kckis-a-nya-21",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya '-na-' na '-kwenda-' kwa kutumia mifano.",
      answer: text([
        "-na- ni wakati wa kisasa (anasoma sasa); -kwenda- huonyesha kitendo kinachoendelea wakati mwingine (nilikuwa nikisoma)",
        "-na- ni '-na-' cha '-na-' (kisasa); -kwenda- ni '-kwenda-' cha '-kwenda-' (inzoni)",
      ]),
      finalAnswer:
        "'-Na-' ni wakati wa kisasa; '-kwenda-' huonyesha kitendo kinachoendelea wakati mwingine.",
      steps: [
        ["Eleza '-na-'", "Wakati wa kisasa: anasoma.", "B1"],
        ["Eleza '-kwenda-'", "Inaonyesha: nilikuwa nikisoma.", "A1"],
      ],
      notes: ["'-Kwenda-' huonyesha kitendo kinachoendelea wakati mwingine."],
    }),
    q1(
      "kckis-a-nya-22",
      "foundation",
      "Ni kitenzi gani cha '-ta-'?",
      mcq(["ninakuja", "nilikuja", "nitakuja", "nikija"], 2),
      "nitakuja",
      ["'Nitakuja' ni '-ta-' — baadaye."],
    ),
    q1(
      "kckis-a-nya-23",
      "standard",
      "Kitenzi 'walikuwa wamesoma' inaonyesha:",
      mcq(
        [
          "walikuwa -li- + -kwenda- + -me- (walikuwa wamesoma)",
          "walikuwa -na- tu",
          "walikuwa -ta- tu",
          "walikuwa -a- tu",
        ],
        0,
      ),
      "walikuwa -li- + -kwenda- + -me- (walikuwa wamesoma)",
      ["'Walikuwa' ni '-li-' + '-kwenda-'; 'wamesoma' ni '-me-'."],
    ),
    bq({
      key: "kckis-a-nya-24",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi kwa '-po-' na '-kwenda-' pamoja — 'Nilipofika, walikuwa wameondoka'.",
      answer: text([
        "Nilipofika, walikuwa wameondoka",
        "Nilipofika nyumbani, walikuwa wameondoka",
        "Nilipofika darasani, walikuwa wameondoka",
      ]),
      finalAnswer: "Nilipofika, walikuwa wameondoka.",
      steps: [
        ["Tumia '-po-'", "'Nilipofika' — '-li-' + '-po-'.", "B1"],
        ["Tumia '-kwenda-'", "'Walikuwa' — '-li-' + '-kwenda-'.", "A1"],
      ],
      notes: [
        "Sentensi nyingine za mtindo zenye '-po-' na '-kwenda-' zinakubalika.",
      ],
    }),
  ],
});

const kauliZaVitenzi = makeConcept({
  slug: "kauli-za-vitenzi",
  title: "Kauli za vitenzi",
  summary:
    "Tambua kauli za mtenda, mtendwa, mtendezi, mahali, hali na kurudia na vitenzi vinavyobadilika.",
  lesson: {
    objectives: [
      "Kufafanua kauli ya mtenda na mtendwa",
      "Kufafanua kauli ya mtendezi, mahali, hali na kurudia",
      "Kuchagua kauli sahihi kwa vitendo na madhumuni",
    ],
    explanation: [
      "Kauli ni mtindo wa kitenzi unaoonyesha kama mtendaji anafanya, anafanyiwa, anateseka, au kama kitendo kina mahali na hali. Kauli kuu ni: mtenda (tenda), mtendwa (tendwa), mtendezi (tendesha), mahali (tendea), hali (tendeka), vyombo (tendana) na kurudia (tendatenda).",
      "Kauli ya mtenda ('-a-'): 'anapika' — analipika chenyewe. Kauli ya mtendwa ('-w-'): 'anapikwa' — anapikwa na wengine. Kauli ya mtendeezi ('-ish-'): 'alimlisha' — alimlisha mtu. Kauli ya mahali ('-ea'): 'anapikia' — anapikia mahali fulani. Kauli ya hali ('-eka'): 'inapikika' — inaonyesha hali ya kitu. Kauli ya kurudia ('-at-'): 'anapindatenda' — anafanya kitendo mara kwa mara.",
      "Mfano wa vitenzi: 'soma' (kusoma), 'pika' (kupika), 'ruka' (kuruka), 'piga' (kupiga). Vitenzi vya kauli ya mtendezi: 'fundisha' (kufundisha), 'patia' (kupatia), 'lisha' (kulisha). Vitenzi vya kauli ya hali: 'baki' (kubaki), 'faa' (kufaa).",
    ],
    keyFacts: [
      {
        title: "Mtenda",
        statement: "Kitendo cha mtendaji mwenyewe: anapika, anasoma.",
      },
      {
        title: "Mtendwa",
        statement: "Kitendo cha kufanyiwa: anapikwa, anasomwa.",
      },
      {
        title: "Mtendezi",
        statement: "Kufanya kwa ajili ya mtu: alimlisha, alimpatia.",
      },
      {
        title: "Mahali na hali",
        statement: "Mahali: anapikia; hali: inapikika, inafaa.",
      },
    ],
    workedExample: {
      problem: "Badilisha kitenzi 'pika' kuwa kauli ya mtendwa.",
      diagram: kauliSim("pika", "tendwa"),
      steps: [
        "'Pika' ni kauli ya mtenda — mtendaji anapika.",
        "Kauli ya mtendwa ni '-wa-': anapikwa — anapikwa na wengine.",
      ],
      answer: "anapikwa",
    },
    commonMistakes: [
      "Kuchanganya kauli ya mtenda na ya mtendwa",
      "Kusahau '-ish-' kwa mtendezi",
      "Kuchanganya kauli ya mahali '-ea' na ya hali '-eka'",
    ],
    realLifeLink:
      "Kauli hutumika kila mahali — 'alipika' (mtenda), 'alipikwa' (mtendwa), 'alimlisha' (mtendezi), 'inapikika' (hali).",
  },
  principles: [
    {
      kind: "definition",
      title: "Kauli",
      statement:
        "Mtindo wa kitenzi unaoonyesha kama kitendo ni cha mtendaji, mtendwa, mtendezi, mahali, hali au kurudia.",
    },
    {
      kind: "convention",
      title: "Kiambishi cha kauli",
      statement:
        "Mtenda -a-, mtendwa -w-, mtendezi -ish-, mahali -e-, hali -eka, kurudia -at-.",
    },
  ],
  questions: [
    q1(
      "kckis-a-kau-01",
      "foundation",
      "Ni kauli gani 'anapika'?",
      mcq(["mtendwa", "mtenda", "mtendezi", "hali"], 1),
      "mtenda",
      ["'Anapika' ni mtenda — analipika chenyewe."],
    ),
    q1(
      "kckis-a-kau-02",
      "foundation",
      "Kitenzi 'anapikwa' ni kauli gani?",
      mcq(["mtenda", "mtendwa", "mtendezi", "mahali"], 1),
      "mtendwa",
      ["'Anapikwa' ni mtendwa — anapikwa na wengine."],
    ),
    q1(
      "kckis-a-kau-03",
      "foundation",
      "Kauli '-ish-' huonyesha:",
      mcq(["mtendwa", "mtendeezi", "mahali", "hali"], 1),
      "mtendeezi",
      ["'-Ish-' ni mtendeezi — alimlisha, alimpatia."],
    ),
    q1(
      "kckis-a-kau-04",
      "foundation",
      "Kitenzi 'inapikika' ni kauli gani?",
      mcq(["mtenda", "mtendwa", "mahali", "hali"], 3),
      "hali",
      ["'Inapikika' ni hali — inaonyesha hali ya kitu."],
    ),
    q1(
      "kckis-a-kau-05",
      "standard",
      "Badilisha 'soma' kuwa kauli ya mtendwa.",
      mcq(["anasoma", "anasomwa", "anamusomea", "anasomeka"], 1),
      "anasomwa",
      ["Kauli ya mtendwa ni '-w-': anasomwa."],
    ),
    q1(
      "kckis-a-kau-06",
      "standard",
      "Kitenzi 'alimlisha' ni kauli gani?",
      mcq(["mtendwa", "mtendeezi", "mahali", "hali"], 1),
      "mtendeezi",
      ["'Alimlisha' ni mtendeezi — alimlisha mtu."],
    ),
    q1(
      "kckis-a-kau-07",
      "standard",
      "Ni kitenzi gani cha kauli ya mahali?",
      mcq(["anapika", "anapikwa", "anapikia", "inapikika"], 2),
      "anapikia",
      ["'Anapikia' ni mahali — anapikia mahali fulani."],
    ),
    q1(
      "kckis-a-kau-08",
      "standard",
      "Kauli ya kurudia hutumia kiambishi:",
      mcq(["-at-", "-ish-", "-w-", "-e-"], 0),
      "-at-",
      ["'-At-' ni kurudia — anapindatenda."],
    ),
    q1(
      "kckis-a-kau-09",
      "standard",
      "Sentensi 'Aliniletea kitabu' inatumia kauli gani?",
      mcq(["mtendwa", "mtendeezi", "mahali", "hali"], 1),
      "mtendeezi",
      ["'-Le-' ni mtendeezi — alituletea (alimletea sisi)."],
    ),
    q1(
      "kckis-a-kau-10",
      "standard",
      "Kitenzi 'anapendeka' ni kauli gani?",
      mcq(["mtenda", "mtendwa", "mtendeezi", "hali"], 3),
      "hali",
      ["'-Eka' ni hali — anapendeka (anapendeza)."],
    ),
    bq({
      key: "kckis-a-kau-11",
      difficulty: "standard",
      prompt: "Badilisha kitenzi 'pika' kuwa kauli ya mtendeezi na ya hali.",
      answer: text([
        "mtendeezi: alimlisha; hali: inapikika",
        "alimlisha (mtendeezi), inapikika (hali)",
      ]),
      finalAnswer: "Mtendeezi: alimlisha; hali: inapikika.",
      steps: [
        ["Andika kauli ya mtendeezi", "'-Ish-': alimlisha.", "B1"],
        ["Andika kauli ya hali", "'-Eka': inapikika.", "A1"],
      ],
      notes: [
        "Kitenzi 'pika' kauli ya mtendeezi ni 'lisha'; ya hali ni 'pikika'.",
      ],
    }),
    q1(
      "kckis-a-kau-12",
      "advanced",
      "Sentensi 'Kitabu hiki kimeandikwa vizuri' inatumia kauli gani?",
      mcq(["mtenda", "mtendwa", "mtendeezi", "mahali"], 1),
      "mtendwa",
      ["'Kimeandikwa' ni mtendwa — kitabu kimeandikwa na mtu."],
    ),
    q1(
      "kckis-a-kau-13",
      "advanced",
      "Ni kitenzi gani kinatumia '-at-' (kurudia)?",
      mcq(["alipiga", "alipiga mara kwa mara", "alipigwa", "alipigia"], 1),
      "alipiga mara kwa mara",
      ["Kurudia ni '-at-': alipiga mara kwa mara."],
    ),
    bq({
      key: "kckis-a-kau-14",
      difficulty: "advanced",
      prompt:
        "Toa sentensi mbili — moja ya kauli ya mtendezi na nyingine ya kauli ya mahali.",
      answer: text([
        "Alimpatia mtu zawadi; anapikia mahali alipofika",
        "Alifundisha wanafunzi; anapikia kitabu",
      ]),
      finalAnswer:
        "Mfano: 'Alimpatia mtu zawadi.' (mtendeezi) na 'Anapikia mahali.' (mahali).",
      steps: [
        ["Tunga sentensi ya mtendeezi", "'-Ish-': alimpatia.", "B1"],
        ["Tunga sentensi ya mahali", "'-Ea': anapikia.", "A1"],
      ],
    }),
    q1(
      "kckis-a-kau-15",
      "foundation",
      "Kauli ya mtendeezi hutumia kiambishi:",
      mcq(["-w-", "-ish-", "-ea-", "-at-"], 1),
      "-ish-",
      ["'-Ish-' ni mtendeezi."],
    ),
    q1(
      "kckis-a-kau-16",
      "standard",
      "Sentensi 'Anapika kwa uangalifu' ni kauli gani?",
      mcq(["mtendwa", "mtendeezi", "mtenda", "hali"], 2),
      "mtenda",
      ["'Anapika' ni mtenda — analipika chenyewe."],
    ),
    bq({
      key: "kckis-a-kau-17",
      difficulty: "standard",
      prompt:
        "Badilisha kitenzi 'soma' kuwa kauli ya mtendeezi — 'alimfundisha'?",
      answer: text(["alimfundisha", "alimfunshea", "alimfundishia"]),
      finalAnswer: "alimfundisha",
      steps: [
        ["Chagua kitenzi cha mtendeezi", "'Fundisha' ni mtendeezi.", "B1"],
        ["Tunga sentensi sahihi", "'Alimfundisha' — alifundisha mtu.", "A1"],
      ],
      notes: [
        "Kitenzi 'fundisha' ni mtendeezi wa 'soma' — anafundisha kusoma.",
      ],
    }),
    q1(
      "kckis-a-kau-18",
      "advanced",
      "Ni kitenzi gani cha kauli ya '-eka' (hali)?",
      mcq(["anapika", "anapikwa", "anapendeka", "anapikia"], 2),
      "anapendeka",
      ["'Anapendeka' ni '-eka' — hali: anapendeza."],
    ),
    bq({
      key: "kckis-a-kau-19",
      difficulty: "advanced",
      prompt:
        "Andika kitenzi 'pika' kwa kauli zote nne kuu: mtenda, mtendwa, mtendeezi, hali.",
      answer: text([
        "mtenda: anapika; mtendwa: anapikwa; mtendeezi: alimlisha; hali: inapikika",
        "anapika, anapikwa, alimlisha, inapikika",
      ]),
      finalAnswer:
        "Mtenda: anapika; mtendwa: anapikwa; mtendeezi: alimlisha; hali: inapikika.",
      steps: [
        ["Andika mtenda na mtendwa", "Anapika, anapikwa.", "B1"],
        ["Andika mtendeezi na hali", "Alimlisha, inapikika.", "A1"],
      ],
    }),
    q1(
      "kckis-a-kau-20",
      "foundation",
      "Ni kauli gani 'anapendeka'?",
      mcq(["mtendwa", "mtendeezi", "mtenda", "hali"], 3),
      "hali",
      ["'-Eka' ni hali — anapendeza."],
    ),
    q1(
      "kckis-a-kau-21",
      "standard",
      "Kitenzi 'anajisomea' inatumia:",
      mcq(["-m-", "-i-", "-wa-", "-tu-"], 1),
      "-i-",
      ["'-I-' ni mtendeezi (anajisomea — anasomea mwenyewe)."],
    ),
    bq({
      key: "kckis-a-kau-22",
      difficulty: "advanced",
      prompt:
        "Toa sentensi moja ya kila kauli: mtenda, mtendwa, mtendeezi, mahali.",
      answer: text([
        "Anapika wali; anapikwa wali; alimlisha; anapikia mahali",
        "Anapika, anapikwa, alimlisha, anapikia",
      ]),
      finalAnswer:
        "Mfano: 'Anapika wali.' (mtenda), 'Anapikwa wali.' (mtendwa), 'Alimlisha.' (mtendeezi), 'Anapikia mahali.' (mahali).",
      steps: [
        ["Andika mtenda na mtendwa", "Anapika, anapikwa.", "B1"],
        ["Andika mtendeezi na mahali", "Alimlisha, anapikia.", "A1"],
      ],
    }),
    q1(
      "kckis-a-kau-23",
      "standard",
      "Kitenzi 'alimpa' ni mtendeezi kwa sababu:",
      mcq(
        [
          "alimpa chakula",
          "alimpa mtu chakula kwa ajili yake",
          "alimpa mtu chakula bila madhumuni",
          "alimpa mtu chakula na kumkatalia",
        ],
        1,
      ),
      "alimpa mtu chakula kwa ajili yake",
      ["'-I-' ni mtendeezi — anampa mtu chakula kwa ajili yake."],
    ),
    q1(
      "kckis-a-kau-24",
      "foundation",
      "Ni kitenzi gani cha kauli ya mtendwa?",
      mcq(["anapika", "anapikwa", "alimlisha", "inapikika"], 1),
      "anapikwa",
      ["'Anapikwa' ni mtendwa."],
    ),
  ],
});

const silabiNaAlama = makeConcept({
  slug: "silabi-na-alama",
  title: "Silabi na alama za uandishi",
  summary:
    "Jifunze silabi za Kiswahili na alama za uandishi zinazotumika katika sentensi.",
  lesson: {
    objectives: [
      "Kugawanya maneno ya Kiswahili kuwa silabi",
      "Kuzingatia idadi ya silabi katika maneno",
      "Kuelewa alama za uandishi: nukta, koma, nukta mkato, alama ya mshangao",
    ],
    explanation: [
      "Silabi ni kipande cha neno chenye irabu moja (a, e, i, o, u) au irabu mbili zinazokuja pamoja (au, ei, oi, ua). Kila silabi huanza na konsonanti na ina irabu. Maneno ya Kiswahili yana silabi 1 hadi 5 au zaidi.",
      "Mfano: 'soma' ina silabi mbili (so-ma), 'mtoto' ina silabi tatu (m-to-to), 'kalamu' ina silabi tatu (ka-la-mu), 'wakati' ina silabi tatu (wa-ka-ti). Silabi hutenganishwa kwa kupiga mguso wa sauti; maneno ya Kiswahili hayana irabu mbili zenye konsonanti kati.",
      "Alama za uandishi hutumika kuonyesha kusimamisha, kuuliza, kushangaza au kutenga. Nukta (.) huonyesha mwisho wa sentensi ya taarifa. Koma (,) huonyesha kusimama kidogo katikati. Nukta mkato (?) huonyesha swali. Alama ya mshangao (!) huonyesha mshangao au amri. Nukta ya mkato (:)'huonyesha orodha au maelezo.",
    ],
    keyFacts: [
      {
        title: "Silabi",
        statement: "Kipande cha neno chenye irabu moja — 'so-ma', 'm-to-to'.",
      },
      {
        title: "Idadi ya silabi",
        statement:
          "Maneno yana silabi 1-5+: 'a' (1), 'soma' (2), 'mtoto' (3), 'kalamu' (3).",
      },
      {
        title: "Alama",
        statement:
          "Nukta (.), koma (,), nukta mkato (?), mshangao (!), nukta ya mkato (:).",
      },
    ],
    workedExample: {
      problem: "Gawanya 'mtoto' na 'kalamu' kuwa silabi.",
      steps: [
        "Mtoto: m-to-to — silabi tatu.",
        "Kalamu: ka-la-mu — silabi tatu.",
      ],
      answer: "mtoto: m-to-to (3); kalamu: ka-la-mu (3).",
    },
    commonMistakes: [
      "Kugawanya silabi vibaya — 'soma' ni so-ma, si so-m-a",
      "Kusahau kuwa 'au', 'ei', 'oi' ni silabi moja",
      "Kuchanganya nukta mkato (?) na nukta ya mkato (:)",
    ],
    realLifeLink:
      "Silabi husaidia kusoma maneno mapya kwa mguso sahihi; alama husaidia kusoma sentensi kwa usahihi na kuelewa maana.",
  },
  principles: [
    {
      kind: "definition",
      title: "Silabi",
      statement:
        "Kipande cha neno chenye irabu moja (a, e, i, o, u) au irabu mbili zinazokuja pamoja.",
    },
    {
      kind: "convention",
      title: "Alama za uandishi",
      statement:
        "Nukta (.), koma (,), nukta mkato (?), mshangao (!), nukta ya mkato (:).",
    },
  ],
  questions: [
    q1(
      "kckis-a-sil-01",
      "foundation",
      "Ni neno lipi lenye silabi mbili?",
      mcq(["mtoto", "soma", "kalamu", "wakati"], 1),
      "soma",
      ["'Soma' ni so-ma — silabi mbili."],
    ),
    q1(
      "kckis-a-sil-02",
      "foundation",
      "Gawanya 'mtoto' kuwa silabi.",
      mcq(["mto-to", "mt-oto", "m-to-to", "mot-o"], 2),
      "m-to-to",
      ["Mtoto ni m-to-to — silabi tatu."],
    ),
    q1(
      "kckis-a-sil-03",
      "foundation",
      "Ni neno lipi lenye silabi tatu?",
      mcq(["soma", "mtoto", "a", "hau"], 1),
      "mtoto",
      ["Mtoto ni m-to-to — silabi tatu."],
    ),
    q1(
      "kckis-a-sil-04",
      "standard",
      "Silabi ngapi katika 'kalamu'?",
      mcq(["2", "3", "4", "5"], 1),
      "3",
      ["Ka-la-mu — silabi tatu."],
    ),
    q1(
      "kckis-a-sil-05",
      "standard",
      "Ni neno lipi lenye silabi moja?",
      mcq(["soma", "mtoto", "a", "kalamu"], 2),
      "a",
      ["'A' ni silabi moja — irabu tu."],
    ),
    q1(
      "kckis-a-sil-06",
      "standard",
      "Gawanya 'wakati' kuwa silabi.",
      mcq(["wa-ka-ti", "wak-ati", "wa-kati", "wakati"], 0),
      "wa-ka-ti",
      ["Wakati ni wa-ka-ti — silabi tatu."],
    ),
    q1(
      "kckis-a-sil-07",
      "foundation",
      "Alama gani hutumika mwisho wa sentensi ya taarifa?",
      mcq(["?", "!", ".", ","], 2),
      ".",
      ["Nukta (.) — sentensi ya taarifa."],
    ),
    q1(
      "kckis-a-sil-08",
      "foundation",
      "Alama gani huonyesha swali?",
      mcq([".", "?", "!", ":"], 1),
      "?",
      ["Nukta mkato (?) — swali."],
    ),
    q1(
      "kckis-a-sil-09",
      "foundation",
      "Alama gani huonyesha mshangao?",
      mcq([".", "?", "!", ","], 2),
      "!",
      ["Alama ya mshangao (!) — mshangao au amri."],
    ),
    q1(
      "kckis-a-sil-10",
      "standard",
      "Alama gani hutumika katikati ya sentensi kusimama kidogo?",
      mcq([".", "?", ",", ":"], 2),
      ",",
      ["Koma (,) — kusimama kidogo katikati."],
    ),
    bq({
      key: "kckis-a-sil-11",
      difficulty: "standard",
      prompt:
        "Gawanya maneno 'soma', 'mtoto', 'kalamu' na 'wakati' kuwa silabi.",
      answer: text([
        "so-ma, m-to-to, ka-la-mu, wa-ka-ti",
        "soma (2), mtoto (3), kalamu (3), wakati (3)",
      ]),
      finalAnswer:
        "Soma: so-ma; mtoto: m-to-to; kalamu: ka-la-mu; wakati: wa-ka-ti.",
      steps: [
        ["Gawanya 'soma'", "So-ma — silabi mbili.", "B1"],
        [
          "Gawanya 'mtoto', 'kalamu', 'wakati'",
          "M-to-to, ka-la-mu, wa-ka-ti.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis-a-sil-12",
      "advanced",
      "Ni neno lipi lenye silabi nne?",
      mcq(["soma", "mtoto", "kalamu", "mwanafunzi"], 3),
      "mwanafunzi",
      ["Mwanafunzi ni mwa-na-u-swa — silabi nne."],
    ),
    bq({
      key: "kckis-a-sil-13",
      difficulty: "advanced",
      prompt: "Andika sentensi na alama sahihi: 'una kitabu ___' (swali).",
      answer: text(["Una kitabu?", "Una kitabu ?"]),
      finalAnswer: "Una kitabu?",
      steps: [
        ["Chagua alama sahihi", "Nukta mkato (?) kwa swali.", "B1"],
        ["Andika sentensi kamili", "'Una kitabu?'", "A1"],
      ],
    }),
    q1(
      "kckis-a-sil-14",
      "foundation",
      "Ni alama gani ya ':', inayotumiwa kuonyesha orodha?",
      mcq(["nukta", "koma", "nukta ya mkato", "alama ya mshangao"], 2),
      "nukta ya mkato",
      ["Nukta ya mkato ni ':' — hutumika orodha."],
    ),
    q1(
      "kckis-a-sil-15",
      "standard",
      "Alama gani hutumika kuonyesha orodha?",
      mcq([":", "?", "!", ","], 0),
      ":",
      ["Nukta ya mkato (:) — orodha au maelezo."],
    ),
    bq({
      key: "kckis-a-sil-16",
      difficulty: "advanced",
      prompt:
        "Andika sentensi moja na kila alama: nukta, koma, nukta mkato, mshangao.",
      answer: text([
        "Nukta: Anasoma kitabu. Koma: Nilikwenda sokoni, nilipata mboga. Swali: Una kitabu? Mshangao: Ahsante sana!",
        "Anasoma kitabu. Nilikwenda sokoni, nilipata mboga. Una kitabu? Ahsante sana!",
      ]),
      finalAnswer:
        "Mfano: 'Anasoma kitabu.' (nukta), 'Nilikwenda sokoni, nilipata mboga.' (koma), 'Una kitabu?' (swali), 'Ahsante sana!' (mshangao).",
      steps: [
        ["Andika sentensi ya nukta", "Taarifa na nukta.", "B1"],
        [
          "Andika sentensi za koma, swali, mshangao",
          "Koma katikati; '?' kwa swali; '!' kwa mshangao.",
          "A1",
        ],
      ],
      notes: ["Alama nyingine za sentensi sahihi zinakubalika."],
    }),
    q1(
      "kckis-a-sil-17",
      "foundation",
      "Ni neno lipi lenye silabi mbili?",
      mcq(["mtoto", "kalamu", "soma", "wakati"], 2),
      "soma",
      ["'Soma' ni so-ma — silabi mbili."],
    ),
    q1(
      "kckis-a-sil-18",
      "standard",
      "Gawanya 'mtoto' na 'soma' kwa usahihi.",
      mcq(
        [
          "m-to-to na so-ma",
          "mtoto na so-ma",
          "m-to-to na som-a",
          "mto-to na so-ma",
        ],
        0,
      ),
      "m-to-to na so-ma",
      ["Mtoto ni m-to-to; soma ni so-ma."],
    ),
  ],
});

const upatanishoWaMtendaji = makeConcept({
  slug: "upatanisho-wa-mtendaji",
  title: "Upatanisho wa mtendaji na kitenzi",
  summary:
    "Jifunze jinsi kitenzi linavyolingana na mtendaji wake kwa umoja na wingi kulingana na ngeli.",
  lesson: {
    objectives: [
      "Kuelewa kuwa kitenzi hupatana na mtendaji wake",
      "Kuchagua kiambishi sahihi cha mtendaji kwa kila ngeli",
      "Kutubaini sentensi zenye upatanisho sahihi na zisizo sahihi",
    ],
    explanation: [
      "Upatanisho ni kanuni inayosema kuwa kitenzi lazima lingane na mtendaji wake kwa kiambishi cha kwanza. Kila ngeli ina kiambishi chake cha mtendaji: A-WA hutumia a- (umoja) na wa- (wingi); KI-VI hutumia ki- na vi-; LI-YA hutumia li- na ya-; U-I hutumia u- na i-; I-ZI hutumia i- na zi-; U-ZI hutumia u- na zi-; YA-YA hutumia ya-.",
      "Kwa hivyo tunasema 'mtoto anacheza' (A-WA umoja) lakini 'watoto wanacheza' (A-WA wingi); 'kitabu kimeanguka' (KI-VI umoja) lakini 'vitabu vimeanguka' (KI-VI wingi); 'mti umeanguka' (U-I umoja) lakini 'miti imeanguka' (U-I wingi); 'maji yamefurika' (YA-YA).",
      "Kosa la kawaida ni kutumia kiambishi kisicholingana na ngeli: 'mtoto wanacheza' ni makosa — inapaswa kuwa 'mtoto anacheza' au 'watoto wanacheza'. Vivumishi na viashiria pia hupatana na nomino, kwa mfano 'kitabu hiki' na 'vitabu hivi'.",
    ],
    keyFacts: [
      {
        title: "Upatanisho",
        statement:
          "Kitenzi lazima lifanane na mtendaji kwa kiambishi cha kwanza.",
      },
      {
        title: "A-WA",
        statement: "a- (umoja), wa- (wingi): mtu anasoma, watu wanasoma.",
      },
      {
        title: "KI-VI",
        statement:
          "ki- (umoja), vi- (wingi): kitabu kimepotea, vitabu vimepotea.",
      },
      {
        title: "YA-YA",
        statement: "ya- tu: maji yamefurika, mafuta yameungua.",
      },
    ],
    workedExample: {
      problem:
        "Chagua sentensi sahihi: 'Watoto ___ kitabu' (anasoma / wanacheza / wanafunda).",
      diagram: ngeliSim("A-WA", "wingi"),
      steps: [
        "Watoto ni wingi wa A-WA — kiambishi ni wa-.",
        "Sentensi sahihi ni 'Watoto wanacheza' au 'watoto wanasoma'.",
      ],
      answer: "Watoto wanacheza.",
    },
    commonMistakes: [
      "Kuchanganya umoja na wingi: 'watoto anacheza' ni makosa",
      "Kutoa kiambishi kisicholingana na ngeli: 'nyumba imejaa' badala ya 'nyumba zimejaa'",
      "Kusahau YA-YA hutumia ya- tu",
    ],
    realLifeLink:
      "Upatanisho ni msingi wa Kiswahili — kila sentensi unayoandika au unasema lazima ifanane na nomino na kitenzi.",
  },
  principles: [
    {
      kind: "principle",
      title: "Upatanisho",
      statement:
        "Kitenzi lazima lifanane na mtendaji wake kwa kiambishi cha kwanza kulingana na ngeli.",
    },
  ],
  questions: [
    q1(
      "kckis-a-mte-01",
      "foundation",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Mtoto anacheza",
          "Mtoto wanacheza",
          "Watoto anacheza",
          "Mtoto vicheza",
        ],
        0,
      ),
      "Mtoto anacheza",
      ["Mtoto ni A-WA umoja — kiambishi ni a-."],
    ),
    q1(
      "kckis-a-mte-02",
      "foundation",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Watoto wanacheza",
          "Watoto anacheza",
          "Watoto wanacheza?",
          "Watoto wanacheza,",
        ],
        0,
      ),
      "Watoto wanacheza",
      ["Watoto ni A-WA wingi — kiambishi ni wa-."],
      sentenceSim(["Watoto", "wanacheza", "sasa"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "kckis-a-mte-03",
      "foundation",
      "Kitenzi 'kimeanguka' linapatana na nomino gani?",
      mcq(["kitabu", "vitabu", "mtoto", "maji"], 0),
      "kitabu",
      ["Kitabu ni KI-VI umoja — ki-."],
    ),
    q1(
      "kckis-a-mte-04",
      "standard",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Vitabu vimepotea",
          "Vitabu kimepotea",
          "Vitabu imepotea",
          "Vitabu yamepotea",
        ],
        0,
      ),
      "Vitabu vimepotea",
      ["Vitabu ni KI-VI wingi — vi-."],
    ),
    q1(
      "kckis-a-mte-05",
      "standard",
      "Sentensi 'Nyumba ___ watu wengi' — ni sahihi?",
      mcq(["imejaa", "zimejaa", "limejaa", "kimejaa"], 0),
      "imejaa",
      ["Nyumba ni I-ZI umoja — kiambishi ni i-: imejaa."],
    ),
    q1(
      "kckis-a-mte-06",
      "standard",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Miti imeanguka",
          "Miti umeanguka",
          "Miti imeanguka?",
          "Miti yameanguka",
        ],
        0,
      ),
      "Miti imeanguka",
      ["Miti ni U-I wingi — i-."],
    ),
    q1(
      "kckis-a-mte-07",
      "standard",
      "Sentensi 'Maji ___ baridi' — ni sahihi?",
      mcq(["yamefurika", "imefurika", "limefurika", "kimefurika"], 0),
      "yamefurika",
      ["Maji ni YA-YA — ya-."],
    ),
    q1(
      "kckis-a-mte-08",
      "standard",
      "Ni kiambishi gani kinapatana na nomino ya I-ZI katika wingi?",
      mcq(["i-", "zi-", "vi-", "ya-"], 1),
      "zi-",
      ["I-ZI hutumia zi- katika wingi: nyumba zimefungwa."],
    ),
    bq({
      key: "kckis-a-mte-09",
      difficulty: "standard",
      prompt:
        "Tunga sentensi mbili — moja ya umoja na nyingine ya wingi kwa nomino 'mtoto'.",
      answer: text([
        "Mtoto anacheza; watoto wanacheza",
        "Mtoto anasoma; watoto wanasoma",
      ]),
      finalAnswer:
        "Mfano: 'Mtoto anacheza.' (umoja) na 'Watoto wanacheza.' (wingi).",
      steps: [
        ["Tunga sentensi ya umoja", "Mtoto anacheza — a-.", "B1"],
        ["Tunga sentensi ya wingi", "Watoto wanacheza — wa-.", "A1"],
      ],
    }),
    q1(
      "kckis-a-mte-10",
      "advanced",
      "Ni sentensi ipi isiyo sahihi?",
      mcq(
        [
          "Mtoto anacheza",
          "Watoto wanacheza",
          "Watoto anacheza",
          "Watoto wanapenda",
        ],
        2,
      ),
      "Watoto anacheza",
      ["Watoto ni wingi — lazima iwe 'wanacheza', si 'anacheza'."],
    ),
    q1(
      "kckis-a-mte-11",
      "foundation",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Kitabu kimepotea",
          "Kitabu vimepotea",
          "Kitabu imepotea?",
          "Kitabu yamepotea",
        ],
        0,
      ),
      "Kitabu kimepotea",
      ["Kitabu ni KI-VI umoja — ki-."],
    ),
    bq({
      key: "kckis-a-mte-12",
      difficulty: "advanced",
      prompt:
        "Andika sentensi sahihi kwa nomino 'nyumba' na 'kiti' kwa wakati wa '-li-'.",
      answer: text([
        "Nyumba ilijengwa; kiti kilivunjika",
        "Nyumba ilijengwa; kiti kilivunjika",
      ]),
      finalAnswer: "Nyumba ilijengwa; kiti kilivunjika.",
      steps: [
        ["Tunga 'nyumba'", "Nyumba ni I-ZI umoja — ilijengwa.", "B1"],
        ["Tunga 'kiti'", "Kiti ni KI-VI umoja — kilivunjika.", "A1"],
      ],
    }),
    q1(
      "kckis-a-mte-13",
      "standard",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Mwalimu hufundisha",
          "Mwalimu anafundisha",
          "Mwalimu atasoma",
          "Mwalimu sili",
        ],
        1,
      ),
      "Mwalimu anafundisha",
      ["Mwalimu ni A-WA umoja — a- (anafundisha)."],
    ),
    q1(
      "kckis-a-mte-14",
      "standard",
      "Sentensi 'Tunda ___ limeanguka' — ni sahihi?",
      mcq(["limeanguka", "limeanguka?", "limeanguka,", "limeanguka!"], 0),
      "limeanguka",
      ["Tunda ni LI-YA umoja — li-."],
    ),
    bq({
      key: "kckis-a-mte-15",
      difficulty: "advanced",
      prompt:
        "Tofautisha sentensi sahihi na isiyo sahihi: 'Watoto wanacheza' na 'Watoto anacheza'.",
      answer: text([
        "'Watoto wanacheza' ni sahihi; 'Watoto anacheza' si sahihi kwa sababu watoto ni wingi na inapaswa 'wanacheza'",
        "sahihi: wanacheza; si sahihi: anacheza",
      ]),
      finalAnswer: "'Watoto wanacheza' ni sahihi; 'Watoto anacheza' si sahihi.",
      steps: [
        ["Tambua sahihi", "'Wanacheza' ni sahihi — wa- ni wingi.", "B1"],
        ["Tambua isiyo sahihi", "'Anacheza' ni makosa — a- ni umoja.", "A1"],
      ],
    }),
    q1(
      "kckis-a-mte-16",
      "foundation",
      "Ni nomino ipi inapatana na 'vimepotea'?",
      mcq(["kitabu", "vitabu", "mti", "jina"], 1),
      "vitabu",
      ["Vitabu ni KI-VI wingi — vi-."],
    ),
    q1(
      "kckis-a-mte-17",
      "standard",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Maji yamefurika",
          "Maji imefurika",
          "Maji limefurika",
          "Maji kimefurika",
        ],
        0,
      ),
      "Maji yamefurika",
      ["Maji ni YA-YA — ya-."],
    ),
    bq({
      key: "kckis-a-mte-18",
      difficulty: "advanced",
      prompt: "Andika sentensi moja kwa kila ngeli: A-WA, KI-VI, LI-YA, U-I.",
      answer: text([
        "Mtu anasoma; kitabu kimepotea; tunda limeanguka; mti umeanguka",
        "Mtoto anacheza; kiti kimevunjika; embe limeoza; mlima umejaa theluji",
      ]),
      finalAnswer:
        "Mfano: 'Mtoto anacheza.' (A-WA), 'Kitabu kimepotea.' (KI-VI), 'Tunda limeanguka.' (LI-YA), 'Mti umeanguka.' (U-I).",
      steps: [
        ["Andika A-WA na KI-VI", "Mtoto anacheza; kitabu kimepotea.", "B1"],
        ["Andika LI-YA na U-I", "Tunda limeanguka; mti umeanguka.", "A1"],
      ],
    }),
  ],
});

export const kcseKisF1ExpandA: StrandSeed[] = [
  {
    slug: "sarufi-ngeli-kauli",
    title: "Sarufi: Ngeli, Viambishi, Nyakati na Kauli",
    subStrands: [
      {
        slug: "ngeli-na-viambishi",
        title: "Ngeli na viambishi",
        description: "Ngeli saba za nomino na viambishi vya kitenzi na nomino.",
        concepts: [ngeliZaNomino, viambishi],
      },
      {
        slug: "nyakati-kauli-silabi-alama",
        title: "Nyakati, kauli, silabi na alama",
        description:
          "Nyakati za vitenzi, kauli za vitenzi, silabi na alama za uandishi.",
        concepts: [nyakatiZaVitenzi, kauliZaVitenzi, silabiNaAlama],
      },
      {
        slug: "upatanisho-wa-mtendaji",
        title: "Upatanisho wa mtendaji",
        description: "Kufanisha kitenzi na mtendaji kwa ngeli na wingi.",
        concepts: [upatanishoWaMtendaji],
      },
    ],
  },
];
