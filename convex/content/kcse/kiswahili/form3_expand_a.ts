import type { StrandSeed } from "../../types.ts";
import {
  bq,
  makeConcept,
  mcq,
  ngeliSim,
  q1,
  sentenceSim,
  text,
} from "../../_bulk.ts";

/* KCSE Form 3 Kiswahili — expansion A.
 * Sarufi ya kina (muundo wa nendo, dhana za kisarufi, sintaksia,
 * utendaji wa sarufi, tafsiri ya sarufi), fasihi ya kina (riwaya,
 * tamthilia, ushairi, fasihi simulizi) na ufahamu na maandishi. */

const muundoWaNendo = makeConcept({
  slug: "muundo-wa-nendo",
  title: "Muundo wa nendo",
  summary:
    "Changanua nendo ya Kiswahili: kiambishi cha ngeli, kiambishi cha umiliki, kiashiria, kivumishi na kiulizi.",
  lesson: {
    objectives: [
      "Kutambua kiambishi cha ngeli katika nomino",
      "Kujua kiambishi cha umiliki na kiambishi cha ishara",
      "Kuchagua kiulizi, kiashiria na kivumishi vinavyofaa",
    ],
    explanation: [
      "Nendo ni kipande cha sentensi chenye maana kamili — nomino, kivumishi, kiashiria, kiulizi au kivumishi. Muundo wa nendo huchunguza viambishi vinavyounda nendo: kiambishi cha ngeli (m-/wa-, ki-/vi-, li-/ya-, u-/i-, i-/zi-, u-/zi-, ya-/ya-), kiambishi cha umiliki (-angu, -ako, -ake, -etu, -enu, -ao), kiambishi cha ishara (-a-, -o-) na kiulizi (-pi, -ngapi, -gani).",
      "Kiambishi cha umiliki huonyesha mmiliki wa kitu. Mfano: 'mtoto wangu', 'kitabu changu', 'nyumba yetu'. Kiambishi cha ishara hutumika kuashiria kitu au mtu: 'mtoto huyu' (kiashiria -hu-), 'mtoto huo' (kiashiria -hu-), 'mtoto ule' (kiashiria -o-). Kiambishi cha umiliki '-a-' huunganishwa na nomino ili kuonyesha uhusiano: 'jina la mtoto' (jina la mtoto), 'shule ya watoto'.",
      "Kiulizi huuliza swali: '-pi' (yapi: 'mtoto yupi?'), '-ngapi' (wangapi: 'watoto wangapi?'), '-gani' (ngani: 'somo gani?'). Kivumishi hupata umbo kulingana na nomino: 'mtoto mzuri', 'watoto wazuri', 'kitabu kizuri', 'vitabu vizuri'. Kiashiria hupatana na ngeli: 'mtoto huyu', 'watoto hawa', 'kitabu hiki', 'vitabu hivi', 'nyumba hii', 'nyumba hizi'.",
      "Muundo wa nendo pia unahusu urudufu (kurejea neno): 'mtoto yule aliyekufa alifungwa mazishi mazuri' — 'mtoto' inarudiwa na 'yule' ni kiashiria kinachorudiwa. Wakati wa kuchanganua nendo, lazima ufuate mpangilio: kiambishi cha ngeli → kiambishi cha umiliki → kiambishi cha ishara → kiulizi.",
    ],
    keyFacts: [
      {
        title: "Kiambishi cha ngeli",
        statement:
          "m-/wa-, ki-/vi-, li-/ya-, u-/i-, i-/zi-, u-/zi-, ya-/ya- — hutambulisha nendo.",
      },
      {
        title: "Kiambishi cha umiliki",
        statement: "-angu, -ako, -ake, -etu, -enu, -ao — huonyesha mmiliki.",
      },
      {
        title: "Kiashiria",
        statement: "-hu-, -le-, -o- — huonyesha kitu au mtu: huyu, yule, huo.",
      },
      {
        title: "Kiulizi",
        statement: "-pi, -ngapi, -gani — huuliza: yupi, wangapi, gani.",
      },
    ],
    workedExample: {
      problem: "Changanua nendo 'kitabu changu hiki'.",
      diagram: ngeliSim("KI-VI", "umoja", {
        nouns: { umoja: "kitabu", wingi: "vitabu" },
      }),
      steps: [
        "'ki-' ni kiambishi cha ngeli ya KI-VI.",
        "'-angu' ni kiambishi cha umiliki — 'changu'.",
        "'hi-' ni kiashiria — 'hiki' (KI-VI umoja).",
      ],
      answer: "ki-tabu-cha-ngu hi-ki — kitabu changu hiki.",
    },
    commonMistakes: [
      "Kuchanganya kiambishi cha umiliki na kiashiria",
      "Kutoa kiulizi kisichofaa: 'mtoto wapi?' badala ya 'mtoto yupi?'",
      "Kusahau kuwa kiashiria hupatana na ngeli",
    ],
    realLifeLink:
      "Muundo wa nendo ni msingi wa kusoma na kuandika Kiswahili — kila sentensi unayosema au kuandika ina nendo zilizojengwa kwa viambishi hivi.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nendo",
      statement:
        "Kipande cha sentensi chenye maana kamili — nomino, kivumishi, kiashiria, kiulizi.",
    },
    {
      kind: "convention",
      title: "Muundo wa nendo",
      statement:
        "Kiambishi cha ngeli + kiambishi cha umiliki + kiashiria + kiulizi.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-mwe-01",
      "foundation",
      "Kiambishi gani cha umiliki katika 'mtoto wangu'?",
      mcq(["-angu", "-ako", "-ake", "-etu"], 0),
      "-angu",
      ["'-Angu' ni umiliki wa 'mimi' — mtoto wangu."],
    ),
    q1(
      "kckis3-a-mwe-02",
      "foundation",
      "Ni kiambishi gani cha ngeli katika 'vitabu'?",
      mcq(["ki-", "vi-", "li-", "ya-"], 1),
      "vi-",
      ["Vitabu ni KI-VI — wingi hutumia vi-."],
      ngeliSim("KI-VI", "wingi"),
    ),
    q1(
      "kckis3-a-mwe-03",
      "foundation",
      "Kiashiria 'hiki' linapatana na nomino gani?",
      mcq(["mtoto", "kitabu", "nyumba", "mti"], 1),
      "kitabu",
      ["'Hiki' ni KI-VI umoja — kitabu hiki."],
    ),
    q1(
      "kckis3-a-mwe-04",
      "foundation",
      "Ni kiulizi gani kinacholingana na 'watoto wangapi?'",
      mcq(["-pi", "-ngapi", "-gani", "-o-"], 1),
      "-ngapi",
      ["'-Ngapi' huuliza 'wangapi' — watoto wangapi?"],
    ),
    q1(
      "kckis3-a-mwe-05",
      "foundation",
      "Kivumishi 'mzuri' linapatana na nomino gani?",
      mcq(["watoto", "kitabu", "mtoto", "vitabu"], 2),
      "mtoto",
      ["'Mzuri' ni KI-VI? — 'mtoto mzuri' ni sahihi (A-WA)."],
    ),
    q1(
      "kckis3-a-mwe-06",
      "foundation",
      "Ni kiambishi gani cha umiliki '-aku'?",
      mcq(["wewe", "mimi", "yeye", "sisi"], 0),
      "wewe",
      ["'-Aku' ni umiliki wa 'wewe' — kitabu chako."],
    ),
    q1(
      "kckis3-a-mwe-07",
      "standard",
      "Changanua nendo 'nyumba yetu'.",
      mcq(
        [
          "ny-umba-ye-tu: kiambishi cha ngeli I-ZI + umiliki -etu",
          "ny-umba-ye-tu: KI-VI + -angu",
          "ny-umba-ye-tu: YA-YA + -ako",
          "ny-umba-ye-tu: U-ZI + -ake",
        ],
        0,
      ),
      "ny-umba-ye-tu: kiambishi cha ngeli I-ZI + umiliki -etu",
      ["Nyumba ni I-ZI; '-etu' ni umiliki wa 'sisi'."],
    ),
    q1(
      "kckis3-a-mwe-08",
      "standard",
      "Ni sentensi ipi sahihi kwa kiashiria?",
      mcq(
        [
          "Watoto hawa wanacheza",
          "Watoto huyu wanacheza",
          "Watoto huyu anacheza",
          "Watoto haya wanacheza",
        ],
        0,
      ),
      "Watoto hawa wanacheza",
      ["Watoto ni A-WA wingi — kiashiria ni 'hawa'."],
    ),
    bq({
      key: "kckis3-a-mwe-09",
      difficulty: "standard",
      prompt:
        "Taja viambishi vitatu vya umiliki vya nomino na mfano wa kila moja.",
      answer: text([
        "-angu (mtoto wangu), -ako (kitabu chako), -ake (nyumba yake)",
        "wangu, chako, yake",
      ]),
      finalAnswer: "-angu (wangu), -ako (chako), -ake (yake).",
      steps: [
        ["Andika viambishi vitatu", "-angu, -ako, -ake.", "B1"],
        ["Toa mifano", "mtoto wangu, kitabu chako, nyumba yake.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-mwe-10",
      "standard",
      "Kiulizi '-pi' huuliza nini?",
      mcq(["wangapi", "yapi", "ngani", "pepo"], 1),
      "yapi",
      ["'-Pi' huuliza 'yapi' — kitabu kipi?"],
    ),
    q1(
      "kckis3-a-mwe-11",
      "standard",
      "Ni nendo ipi katika 'Kitabu changu ni kizuri'?",
      mcq(["kitabu", "changu", "kizuri", "ni"], 2),
      "kizuri",
      ["'Kizuri' ni kivumishi — hupata umbo kulingana na ngeli."],
    ),
    q1(
      "kckis3-a-mwe-12",
      "advanced",
      "Sentensi 'Mtoto yule aliyekufa alifungwa mazishi mazuri' ina urudufu gani?",
      mcq(
        [
          "'mtoto' inarudiwa na 'yule' ni kiashiria kinachorudiwa",
          "Hakuna urudufu",
          "'yule' ni kiulizi",
          "'mazishi' ni urudufu",
        ],
        0,
      ),
      "'mtoto' inarudiwa na 'yule' ni kiashiria kinachorudiwa",
      ["'Yule' ni kiashiria kinachorejelea 'mtoto'."],
    ),
    bq({
      key: "kckis3-a-mwe-13",
      difficulty: "advanced",
      prompt:
        "Andika sentensi mbili ukitumia kiambishi cha umiliki -ake na kiashiria -o-.",
      answer: text([
        "Kitabu chake ni kizuri; nyumba yake imeunganishwa",
        "Mtoto wake anasoma; gari lake ni jepesi",
      ]),
      finalAnswer:
        "Mfano: 'Kitabu chake ni kizuri.' na 'Nyumba yake imeunganishwa.'",
      steps: [
        ["Tunga sentensi ya -ake", "Mfano 'kitabu chake'.", "B1"],
        ["Tunga sentensi ya -o-", "Mfano 'nyumba yake' au 'mtoto wake'.", "A1"],
      ],
      notes: ["Sentensi nyingine sahihi zinakubalika."],
    }),
    q1(
      "kckis3-a-mwe-14",
      "foundation",
      "Ni kiulizi gani kinacholingana na 'kitabu kipi?'",
      mcq(["-pi", "-ngapi", "-gani", "-o-"], 0),
      "-pi",
      ["'-Pi' huuliza 'ipi' — kitabu kipi?"],
    ),
    q1(
      "kckis3-a-mwe-15",
      "standard",
      "Changanua nendo 'kitabu changu hiki' kwa mpangilio sahihi.",
      mcq(
        [
          "ki-tabu-cha-ngu hi-ki",
          "ki-tabu-cha-ngu ki-hi",
          "ki-tabu-ngu-cha hi-ki",
          "ki-tabu-cha-ki ngu-hi",
        ],
        0,
      ),
      "ki-tabu-cha-ngu hi-ki",
      ["Ngeli KI-VI → umiliki -angu → kiashiria hiki."],
    ),
    q1(
      "kckis3-a-mwe-16",
      "advanced",
      "Sentensi 'Mti ule una matunda mazuri' — 'ule' ni:",
      mcq(["kiulizi", "kiashiria", "kiambishi cha umiliki", "kivumishi"], 1),
      "kiashiria",
      ["'Ule' ni kiashiria cha ngeli ya U-I — mti ule."],
    ),
  ],
});

const dhanaZaKisarufi = makeConcept({
  slug: "dhana-za-kisarufi",
  title: "Dhana za kisarufi",
  summary:
    "Elewa dhana za kiashiria, utungo, upatanisho na umbo la sentensi katika sarufi ya Kiswahili.",
  lesson: {
    objectives: [
      "Kufafanua dhana za kiashiria na utungo",
      "Kuelewa upatanisho wa vitungo",
      "Kujua dhana za umbo la sentensi",
    ],
    explanation: [
      "Dhana za kisarufi ni dhana za msingi zinazotumika kuchanganua sentensi. Dhana ya kiashiria ni utungaji wa maneno yanayoashiria kitu: kiashiria 'hiki' (kitabu hiki), kiashiria 'yule' (mtoto yule), kiashiria 'hizo' (nyumba hizo). Dhana ya utungo ni mpangilio wa vitungo katika sentensi: mtendaji, mtendwa, mtihani, vitendwa.",
      "Upatanisho ni kanuni inayosema kuwa kitenzi lazima lifanane na mtendaji kwa kiambishi cha kwanza. Mfano: 'mtoto anacheza' (A-WA umoja), 'watoto wanacheza' (A-WA wingi), 'kitabu kimeanguka' (KI-VI), 'vitabu vimeanguka' (KI-VI wingi). Vivumishi na viashiria pia hupatana na nomino.",
      "Umbo la sentensi ni utungo wake: sentensi tangafu (ina mtendaji na kitenzi kamili), sentensi ambatano (ina viunganishi viwili au zaidi), sentensi swali (ina kiulizi), sentensi amri (ina mtendaji ulioachwa au '-e-'). Dhana ya urudufu ni kurejea neno kwa kiashiria au kiambishi cha umiliki.",
      "Dhana ya tanbihi ni vitisho vinavyotumika kuonyesha kukata tamaa, kushangaza au kusikitisha: 'Laiti!', 'Ole wangu!', 'Pole!', 'Pole sana!'. Dhana ya tashihika ni kutegemeza neno moja kwa kingine: 'ukuu' na 'kubwa', 'mrefu' na 'refu'.",
    ],
    keyFacts: [
      {
        title: "Kiashiria",
        statement: "Hiki, yule, hizo — huonyesha kitu au mtu.",
      },
      {
        title: "Utungo",
        statement:
          "Mpangilio wa vitungo: mtendaji, mtendwa, mtihani, vitendwa.",
      },
      {
        title: "Upatanisho",
        statement:
          "Kitenzi lazima lifanane na mtendaji kwa kiambishi cha kwanza.",
      },
      {
        title: "Urudufu",
        statement: "Kurejea neno kwa kiashiria au kiambishi cha umiliki.",
      },
    ],
    workedExample: {
      problem:
        "Tambua dhana za kisarufi katika 'Watoto hawa wanapenda vitabu vyao'.",
      steps: [
        "'hawa' ni kiashiria cha A-WA wingi.",
        "'wanapenda' ni kitenzi kinachopatana na 'watoto' (wa-).",
        "'vyao' ni kiambishi cha umiliki cha KI-VI wingi.",
      ],
      answer: "Kiashiria + upatanisho + umiliki.",
    },
    commonMistakes: [
      "Kuchanganya kiashiria na kivumishi",
      "Kusahau upatanisho wa kitenzi na mtendaji",
      "Kutotambua urudufu katika sentensi",
    ],
    realLifeLink:
      "Dhana za kisarufi husaidia kusoma sentensi kwa kina na kuandika sentensi sahihi — kila sentensi unayoandika inatumia dhana hizi.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kiashiria",
      statement:
        "Neno linaloonyesha kitu au mtu kwa karibu au mbali: huyu, yule, hii, hizo.",
    },
    {
      kind: "principle",
      title: "Upatanisho",
      statement:
        "Kitenzi lazima lifanane na mtendaji wake kwa kiambishi cha kwanza.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-dha-01",
      "foundation",
      "Ni nini dhana ya kiashiria?",
      mcq(
        [
          "Neno linaloonyesha kitu au mtu",
          "Neno linaloonyesha kitendo",
          "Neno linaloonyesha mahali",
          "Neno linaloonyesha wakati",
        ],
        0,
      ),
      "Neno linaloonyesha kitu au mtu",
      ["Kiashiria huonyesha kitu au mtu: huyu, yule, hii."],
    ),
    q1(
      "kckis3-a-dha-02",
      "foundation",
      "Upatanisho ni:",
      mcq(
        [
          "kitenzi kufanana na mtendaji kwa kiambishi",
          "nomino kufanana na kivumishi",
          "kiashiria kufanana na kiulizi",
          "kivumishi kufanana na kiashiria",
        ],
        0,
      ),
      "kitenzi kufanana na mtendaji kwa kiambishi",
      ["Kitenzi lazima lifanane na mtendaji kwa kiambishi cha kwanza."],
    ),
    q1(
      "kckis3-a-dha-03",
      "foundation",
      "Urudufu ni:",
      mcq(
        [
          "kurejea neno kwa kiashiria",
          "kufupisha neno",
          "kuongeza neno",
          "kubadilisha neno",
        ],
        0,
      ),
      "kurejea neno kwa kiashiria",
      ["Urudufu ni kurejea neno kwa kiashiria au kiambishi cha umiliki."],
    ),
    q1(
      "kckis3-a-dha-04",
      "foundation",
      "Ni sentensi ipi inayofuata upatanisho?",
      mcq(
        [
          "Mtoto anacheza",
          "Watoto anacheza",
          "Mtoto wanacheza",
          "Watoto vicheza",
        ],
        0,
      ),
      "Mtoto anacheza",
      ["Mtoto ni A-WA umoja — 'anacheza' ni sahihi."],
      ngeliSim("A-WA", "umoja"),
    ),
    q1(
      "kckis3-a-dha-05",
      "foundation",
      "Kiashiria 'hizo' linapatana na nomino gani?",
      mcq(["nyumba", "mtoto", "kitabu", "mti"], 0),
      "nyumba",
      ["'Hizo' ni I-ZI wingi — nyumba hizo."],
    ),
    q1(
      "kckis3-a-dha-06",
      "foundation",
      "Tashikio ni:",
      mcq(
        [
          "vitisho vya kukata tamaa au kushangaza",
          "tamathali za lugha",
          "matumizi ya kiulizi",
          "mpangilio wa vitungo",
        ],
        0,
      ),
      "vitisho vya kukata tamaa au kushangaza",
      ["'Laiti!', 'Ole!', 'Pole!' ni tashikio."],
    ),
    q1(
      "kckis3-a-dha-07",
      "standard",
      "Sentensi 'Vitabu hivi ni vizuri' ina dhana gani?",
      mcq(
        [
          "kiashiria + kivumishi + upatanisho",
          "kiulizi + kiambishi cha umiliki",
          "kiashiria tu",
          "kivumishi tu",
        ],
        0,
      ),
      "kiashiria + kivumishi + upatanisho",
      ["'Hivi' ni kiashiria; 'vizuri' ni kivumishi; 'ni' ni kitenzi."],
    ),
    q1(
      "kckis3-a-dha-08",
      "standard",
      "Ni sentensi ipi isiyo sahihi kwa upatanisho?",
      mcq(
        [
          "Kitabu kimepotea",
          "Vitabu vimepotea",
          "Kitabu vimepotea",
          "Kitabu imepotea",
        ],
        2,
      ),
      "Kitabu vimepotea",
      ["Kitabu ni KI-VI umoja — 'kimepotea', si 'vimepotea'."],
    ),
    bq({
      key: "kckis3-a-dha-09",
      difficulty: "standard",
      prompt: "Eleza dhana ya urudufu kwa kutumia sentensi moja ya mifano.",
      answer: text([
        "'Mtoto yule alitembea na mama yake' — 'yule' ni kiashiria kinachorudiwa",
        "'Kitabu hiki ni changu' — 'hiki' ni kiashiria, 'changu' ni umiliki",
      ]),
      finalAnswer:
        "Urudufu ni kurejea neno kwa kiashiria au kiambishi cha umiliki.",
      steps: [
        ["Fafanua urudufu", "Kurejea neno kwa kiashiria/umiliki.", "B1"],
        ["Toa mfano", "'Mtoto yule' au 'kitabu hiki'.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-dha-10",
      "standard",
      "Sentensi 'Nyumba hizo ni kubwa' — 'hizo' ni:",
      mcq(["kiashiria", "kiulizi", "kivumishi", "kiambishi cha umiliki"], 0),
      "kiashiria",
      ["'Hizo' ni kiashiria cha I-ZI wingi."],
    ),
    q1(
      "kckis3-a-dha-11",
      "standard",
      "Dhana ya utungo ni:",
      mcq(
        [
          "mpangilio wa vitungo katika sentensi",
          "mpangilio wa silabi",
          "mpangilio wa neno",
          "mpangilio wa kifungu",
        ],
        0,
      ),
      "mpangilio wa vitungo katika sentensi",
      ["Utungo ni mpangilio wa vitungo: mtendaji, mtendwa, mtihani."],
    ),
    q1(
      "kckis3-a-dha-12",
      "advanced",
      "Sentensi 'Aliyekufa jana hana watoto' ina dhana ya urudufu kwa:",
      mcq(
        [
          "'Ali' — kiashiria kinachorejelea mtu",
          "'jana' — wakati",
          "'hana' — kitenzi",
          "Hakuna urudufu",
        ],
        0,
      ),
      "'Ali' — kiashiria kinachorejelea mtu",
      ["'Ali' ni kiashiria cha A-WA kinachorejelea mtu."],
    ),
    bq({
      key: "kckis3-a-dha-13",
      difficulty: "advanced",
      prompt: "Taja dhana tatu za kisarufi na utoe mfano wa kila moja.",
      answer: text([
        "kiashiria (mtoto huyu), upatanisho (mtoto anacheza), urudufu (yule alifika)",
        "kiashiria, upatanisho, utungo",
      ]),
      finalAnswer: "Kiashiria, upatanisho, utungo (na urudufu).",
      steps: [
        ["Taja dhana", "Kiashiria, upatanisho, utungo.", "B1"],
        ["Toa mifano", "Mtoto huyu; mtoto anacheza; mtendaji+mtendwa.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-dha-14",
      "foundation",
      "Tashikio 'Laiti!' ni:",
      mcq(["tashikio", "tamthilia", "ushairi", "riwaya"], 0),
      "tashikio",
      ["'Laiti!' ni tashikio — hutumika kukata tamaa."],
    ),
    q1(
      "kckis3-a-dha-15",
      "standard",
      "Sentensi 'Mti huu una matunda' — 'huu' ni:",
      mcq(["kiashiria", "kiulizi", "kivumishi", "kiambishi cha umiliki"], 0),
      "kiashiria",
      ["'Huu' ni kiashiria cha U-I umoja."],
    ),
    q1(
      "kckis3-a-dha-16",
      "advanced",
      "Sentensi 'Kitabu hiki nilikinunua jana' ina:",
      mcq(
        [
          "kiashiria + upatanisho + wakati -li-",
          "kiulizi + umiliki",
          "kivumishi tu",
          "kiashiria tu",
        ],
        0,
      ),
      "kiashiria + upatanisho + wakati -li-",
      ["'Hiki' ni kiashiria; 'nilikinunua' ni -li- (zamani)."],
    ),
  ],
});

const sintaksia = makeConcept({
  slug: "sintaksia",
  title: "Sintaksia",
  summary:
    "Changanua tungwa na vitungo vya sentensi: mtendaji, mtendwa, mtihani, vitendwa, kirai na kishazi.",
  lesson: {
    objectives: [
      "Kufafanua tungwa na vitungo vya sentensi",
      "Kutambua kirai, kishazi na kishaziinego",
      "Kuchanganua sentensi kwa mpangilio wa tungwa",
    ],
    explanation: [
      "Sintaksia ni utawala wa mpangilio wa vitungo katika sentensi. Tungwa ni sehemu kuu za sentensi: mtendaji (mtu anayefanya kitendo), mtendwa (mtu anayefanyiwa), mtihani (kitu kinachohusishwa) na vitendwa (vitu au watu vinavyohusishwa). Vitungo ni sehemu ndogo za tungwa.",
      "Kirai ni kundi la maneno linalofanya kazi ya nomino: 'mtoto mzuri', 'kitabu changu', 'mtoto wa mwalimu'. Kishazi ni kipande cha sentensi chenye kiashiria na kitenzi: 'mtoto anasoma' ni kishazi; 'mtoto anayecheza' pia ni kishazi. Kishaziinego ni kishazi kinachoweza kusimama peke yake: 'Mtoto anasoma'. Kishaziambatano ni kishazi kinachohitaji kingine: 'kwa sababu...'.",
      "Mpangilio wa vitungo katika sentensi ya Kiswahili ni: mtendaji + kitenzi + mtendwa + vitendwa. Mfano: 'Mwalimu (mtendaji) anafundisha (kitenzi) wanafunzi (mtendwa) somo (mtihani)'. Vitungo vingine ni kiashiria, kivumishi, kiulizi na kiambishi cha mahali.",
      "Sintaksia pia inahusu sentensi fupi na ndefu: sentensi fupi (n.k. 'Anasoma'), sentensi ndefu (ina vitungo vingi), sentensi sharti ('kama...', 'iwapo...'), sentensi shuhuda ('kwa kweli...', 'kweli...'). Uchanganuzi wa sentensi unahitaji kutambua kila tungwa na kazi yake.",
    ],
    keyFacts: [
      {
        title: "Tungwa",
        statement:
          "Mtendaji, mtendwa, mtihani, vitendwa — sehemu kuu za sentensi.",
      },
      {
        title: "Kirai",
        statement: "Kundi la maneno linalofanya kazi ya nomino: 'mtoto mzuri'.",
      },
      {
        title: "Kishazi",
        statement: "Kipande cha sentensi chenye kiashiria na kitenzi.",
      },
      {
        title: "Kishaziinego",
        statement: "Kishazi kinachoweza kusimama peke yake.",
      },
    ],
    workedExample: {
      problem: "Changanua sentensi 'Mwalimu anafundisha wanafunzi somo'.",
      steps: [
        "Mwalimu = mtendaji.",
        "anafundisha = kitenzi.",
        "wanafunzi = mtendwa; somo = mtihani.",
      ],
      answer: "Mtendaji + kitenzi + mtendwa + mtihani.",
    },
    commonMistakes: [
      "Kuchanganya kirai na kishazi",
      "Kutotambua mtendwa na mtihani",
      "Kusahau mpangilio wa vitungo",
    ],
    realLifeLink:
      "Sintaksia husaidia kusoma sentensi kwa kina na kuandika sentensi zilizo na mtiririko mzuri — kila sentensi unayoandika ina tungwa na vitungo.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tungwa",
      statement:
        "Sehemu kuu za sentensi: mtendaji, mtendwa, mtihani, vitendwa.",
    },
    {
      kind: "convention",
      title: "Mpangilio wa vitungo",
      statement: "Mtendaji + kitenzi + mtendwa + mtihani.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-sin-01",
      "foundation",
      "Mtendaji ni:",
      mcq(
        [
          "mtu anayefanya kitendo",
          "mtu anayefanyiwa kitendo",
          "kitu kinachohusishwa",
          "kitu kinachofanya kitendo",
        ],
        0,
      ),
      "mtu anayefanya kitendo",
      ["Mtendaji ni mtu anayefanya kitendo: 'mtoto anasoma'."],
    ),
    q1(
      "kckis3-a-sin-02",
      "foundation",
      "Kirai ni:",
      mcq(
        [
          "kundi la maneno linalofanya kazi ya nomino",
          "kundi la maneno linalofanya kazi ya kitenzi",
          "kundi la maneno linalofanya kazi ya kivumishi",
          "kundi la maneno linalofanya kazi ya kiulizi",
        ],
        0,
      ),
      "kundi la maneno linalofanya kazi ya nomino",
      ["Kirai ni 'mtoto mzuri', 'kitabu changu' — kazi ya nomino."],
    ),
    q1(
      "kckis3-a-sin-03",
      "foundation",
      "Kishazi ni:",
      mcq(
        [
          "kipande cha sentensi chenye kiashiria na kitenzi",
          "kipande cha sentensi chenye nomino tu",
          "kipande cha sentensi chenye kivumishi tu",
          "kipande cha sentensi chenye kiulizi tu",
        ],
        0,
      ),
      "kipande cha sentensi chenye kiashiria na kitenzi",
      ["Kishazi ni 'mtoto anasoma' — kiashiria + kitenzi."],
    ),
    q1(
      "kckis3-a-sin-04",
      "foundation",
      "Mtendwa ni:",
      mcq(
        [
          "mtu anayefanyiwa kitendo",
          "mtu anayefanya kitendo",
          "kitu kinachofanya kitendo",
          "kitu kinachofanyiwa kitendo",
        ],
        0,
      ),
      "mtu anayefanyiwa kitendo",
      ["Mtendwa ni 'mtoto' katika 'mama amemlisha mtoto'."],
    ),
    q1(
      "kckis3-a-sin-05",
      "foundation",
      "Kishaziinego ni:",
      mcq(
        [
          "kishazi kinachoweza kusimama peke yake",
          "kishazi kinachohitaji kingine",
          "kishazi kinachotumia kiulizi",
          "kishazi kinachotumia kiashiria",
        ],
        0,
      ),
      "kishazi kinachoweza kusimama peke yake",
      ["'Mtoto anasoma' ni kishaziinego — lina maana kamili."],
    ),
    q1(
      "kckis3-a-sin-06",
      "standard",
      "Changanua 'Mwalimu anafundisha wanafunzi somo' kwa tungwa.",
      mcq(
        [
          "mtendaji + kitenzi + mtendwa + mtihani",
          "mtendwa + kitenzi + mtendaji + mtihani",
          "mtendaji + mtihani + kitenzi + mtendwa",
          "kitenzi + mtendaji + mtihani + mtendwa",
        ],
        0,
      ),
      "mtendaji + kitenzi + mtendwa + mtihani",
      [
        "Mwalimu=mtendaji, anafundisha=kitenzi, wanafunzi=mtendwa, somo=mtihani.",
      ],
      sentenceSim(["Mwalimu", "anafundisha", "wanafunzi", "somo"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "kckis3-a-sin-07",
      "standard",
      "Ni sentensi ipi yenye kishaziambatano?",
      mcq(
        [
          "Kwa sababu mvua ilinyesha, tulichelewa",
          "Mtoto anasoma",
          "Mwalimu anafundisha",
          "Watoto wanacheza",
        ],
        0,
      ),
      "Kwa sababu mvua ilinyesha, tulichelewa",
      ["'Kwa sababu' ni kishaziambatano — kinahitaji kingine."],
    ),
    q1(
      "kckis3-a-sin-08",
      "standard",
      "'Kitabu changu' ni:",
      mcq(["kirai", "kishazi", "tungwa", "kivumishi"], 0),
      "kirai",
      ["'Kitabu changu' ni kirai — kazi ya nomino."],
    ),
    bq({
      key: "kckis3-a-sin-09",
      difficulty: "standard",
      prompt:
        "Changanua sentensi 'Baba alinunua mbuzi shambani' kwa tungwa na vitungo.",
      answer: text([
        "Baba=mtendaji, alinunua=kitenzi, mbuzi=mtendwa, shambani=mahali",
        "mtendaji+kitenzi+mtendwa+mahali",
      ]),
      finalAnswer:
        "Baba=mtendaji, alinunua=kitenzi, mbuzi=mtendwa, shambani=mahali.",
      steps: [
        ["Taja mtendaji na kitenzi", "Baba anafanya; alinunua.", "B1"],
        ["Taja mtendwa na mahali", "Mbuzi; shambani.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-sin-10",
      "standard",
      "Sentensi 'Kwa sababu Nilipofika, walikuwa wameondoka' ina:",
      mcq(
        [
          "kishaziambatano + kishaziinego",
          "kirai tu",
          "kivumishi tu",
          "kiashiria tu",
        ],
        0,
      ),
      "kishaziambatano + kishaziinego",
      ["'Kwa sababu' ni ambatano; 'walikuwa wameondoka' ni ishazi."],
    ),
    q1(
      "kckis3-a-sin-11",
      "standard",
      "Ni sentensi ipi fupi?",
      mcq(
        [
          "Anasoma kitabu",
          "Anasoma",
          "Alipofika nyumbani jana",
          "Amefanya kazi nzima",
        ],
        1,
      ),
      "Anasoma",
      ["'Anasoma' ni sentensi fupi — mtendaji + kitenzi tu."],
    ),
    q1(
      "kckis3-a-sin-12",
      "advanced",
      "Sentensi 'Mwanafunzi aliyecheza alishinda' ina:",
      mcq(
        ["kirai + kitenzi + kishazi", "kirai tu", "kivumishi tu", "kiulizi tu"],
        0,
      ),
      "kirai + kitenzi + kishazi",
      ["'Mwanafunzi aliyecheza' ni kirai; 'alishinda' ni kitenzi."],
    ),
    bq({
      key: "kckis3-a-sin-13",
      difficulty: "advanced",
      prompt: "Tofautisha kirai na kishazi kwa kutumia mifano miwili.",
      answer: text([
        "kirai='mtoto mzuri' (kazi ya nomino); kishazi='mtoto anasoma' (kiashiria+kitenzi)",
        "kirai ni kibinua cha nomino; kishazi ni kipande chenye kitenzi",
      ]),
      finalAnswer:
        "Kirai ni kundi la nomino; kishazi ni kipande chenye kiashiria na kitenzi.",
      steps: [
        ["Fafanua kirai", "Kazi ya nomino: 'mtoto mzuri'.", "B1"],
        ["Fafanua kishazi", "Kazi ya kitenzi: 'mtoto anasoma'.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-sin-14",
      "foundation",
      "Mtihani ni:",
      mcq(
        [
          "kitu kinachohusishwa na kitendo",
          "mtu anayefanya kitendo",
          "mtu anayefanyiwa kitendo",
          "kitu kinachofanya kitendo",
        ],
        0,
      ),
      "kitu kinachohusishwa na kitendo",
      ["Mtihani ni 'somo' katika 'mwalimu anafundisha somo'."],
    ),
    q1(
      "kckis3-a-sin-15",
      "standard",
      "Sentensi 'Ikiwa atafika, nitakusaidia' ni:",
      mcq(
        [
          "sentensi sharti",
          "sentensi swali",
          "sentensi amri",
          "sentensi taarifa",
        ],
        0,
      ),
      "sentensi sharti",
      ["'Ikiwa' huonyesha sharti."],
    ),
    q1(
      "kckis3-a-sin-16",
      "advanced",
      "Sentensi 'Yeye, niliyeomba msaada, aliniingiza' ina tungwa:",
      mcq(
        [
          "mtendaji + mtendwa + kitenzi + vitendwa",
          "mtendwa + mtendaji tu",
          "kivumishi + kiashiria tu",
          "kiulizi + kiambishi tu",
        ],
        0,
      ),
      "mtendaji + mtendwa + kitenzi + vitendwa",
      ["Yeye=mtendaji, niliyeomba=mtendwa, aliniingiza=kitenzi."],
    ),
  ],
});

const utendajiWaSarufi = makeConcept({
  slug: "utendaji-wa-sarufi",
  title: "Utendaji wa sarufi",
  summary:
    "Elewa utendaji wa sentensi: taarifa, swali, amri, tashikio na ombi — na utendaji wa tungwa.",
  lesson: {
    objectives: [
      "Tofautisha sentensi ya taarifa, swali, amri na tashikio",
      "Kujua utendaji wa tungwa katika sentensi",
      "Kuchagua tungwa sahihi kwa madhumuni",
    ],
    explanation: [
      "Utendaji wa sarufi ni kazi ya sentensi — sentensi inaweza kuwa ya taarifa (inampa habari), ya swali (inauliza), ya amri (inaagiza), ya tashikio (inaonyesha hisia) au ya ombi (inaomba). Kila aina ina umbo lake maalum la kitenzi na kiulizi.",
      "Sentensi ya taarifa hutumia '-na-', '-li-', '-ta-': 'Anasoma' (habari: anasoma sasa). Sentensi ya swali hutumia kiulizi '-pi', '-ngapi', '-gani': 'Anasoma nani?' Sentensi ya amri hutumia '-e-' au kuacha mtendaji: 'Soma!' (amri) au 'Usisome' (kukanusha). Sentensi ya tashikio hutumia alama ya mshangao '!': 'Ahsante!' Sentensi ya ombi hutumia '-e-': 'Tafadhali nisaidie'.",
      "Utendaji wa tungwa pia ni muhimu: mtendaji anaandika au anaandika — 'mtoto anasoma kitabu' (mtoto anaandika kitabu?). Vitendwa huonyesha kitendo kilichofanywa: 'mtoto analisoma kitabu' (kitabu kinakithibitisha). Mtihani huonyesha kitu kinachohusishwa: 'mtoto anasoma somo' (somo ni mtihani).",
      "Utendaji wa sarufi pia ni matumizi ya sarufi katika vitungo: sentensi za kimudu (inzoni), sentensi za ngazi (mpangilio), sentensi za taratibu (mpangilio wa busara). Sentensi za kimudu hutumia '-na-' kwa vituko; sentensi za ngazi hutumia '-ta-' kwa vivuko; sentensi za taratibu hutumia '-li-' kwa vianzoni.",
    ],
    keyFacts: [
      {
        title: "Taarifa",
        statement: "Sentensi inayogusa habari: '-na-', '-li-', '-ta-'.",
      },
      {
        title: "Swali",
        statement: "Sentensi inayouliza: '-pi', '-ngapi', '-gani'.",
      },
      {
        title: "Amri",
        statement: "Sentensi inayoagiza: '-e-' au kuacha mtendaji.",
      },
      {
        title: "Tashikio",
        statement: "Sentensi inayoonyesha hisia: alama ya mshangao '!'.",
      },
    ],
    workedExample: {
      problem: "Tambua utendaji wa 'Usisome kitabu!'",
      steps: [
        "'Usisome' ni '-e-' + '-si-' — kukanusha + amri.",
        "Alama ya mshangao '!' inaonyesha amri kali.",
      ],
      answer: "Amri (kukanusha).",
    },
    commonMistakes: [
      "Kuchanganya sentensi ya swali na ya taarifa",
      "Kusahau '-e-' kwa amri",
      "Kuchanganya tashikio na tashikio",
    ],
    realLifeLink:
      "Utendaji wa sarufi hutumika kila mahali — kuandika barua, ripoti, hotuba, insha — kila maandishi yana utendaji wake maalum.",
  },
  principles: [
    {
      kind: "definition",
      title: "Utendaji wa sentensi",
      statement: "Jina la sentensi: taarifa, swali, amri, tashikio, ombi.",
    },
    {
      kind: "convention",
      title: "Umbo la sentensi",
      statement: "Taarifa '-na-', swali '-pi', amri '-e-', tashikio '!'.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-uta-01",
      "foundation",
      "Sentensi ya taarifa hutumia:",
      mcq(["-na-", "-pi", "-e-", "!"], 0),
      "-na-",
      ["'-Na-' ni wakati wa kisasa — taarifa."],
    ),
    q1(
      "kckis3-a-uta-02",
      "foundation",
      "Sentensi 'Anasoma kitabu' ni:",
      mcq(["taarifa", "swali", "amri", "tashikio"], 0),
      "taarifa",
      ["'Anasoma kitabu' ni taarifa — inampa habari."],
    ),
    q1(
      "kckis3-a-uta-03",
      "foundation",
      "Sentensi ya swali hutumia:",
      mcq(["-pi", "-na-", "-e-", "-li-"], 0),
      "-pi",
      ["'-Pi' huuliza — 'Anasoma nani?'"],
    ),
    q1(
      "kckis3-a-uta-04",
      "foundation",
      "Sentensi 'Soma!' ni:",
      mcq(["amri", "taarifa", "swali", "tashikio"], 0),
      "amri",
      ["'Soma!' ni amri — inamuamuru kusoma."],
    ),
    q1(
      "kckis3-a-uta-05",
      "foundation",
      "Sentensi ya tashikio hutumia:",
      mcq(["!", "?", ".", ":"], 0),
      "!",
      ["'!' ni alama ya tashikio — 'Ahsante!'"],
    ),
    q1(
      "kckis3-a-uta-06",
      "foundation",
      "Sentensi 'Usisome!' ni:",
      mcq(["amri ya kukanusha", "taarifa", "swali", "ombi"], 0),
      "amri ya kukanusha",
      ["'Usisome' ni amri ya kukanusha — '-e-' + '-si-'."],
    ),
    q1(
      "kckis3-a-uta-07",
      "standard",
      "Sentensi 'Tafadhali nisaidie' ni:",
      mcq(["ombi", "tashikio", "amri", "taarifa"], 0),
      "ombi",
      ["'Tafadhali' huonyesha ombi."],
    ),
    q1(
      "kckis3-a-uta-08",
      "standard",
      "Mtendaji katika 'Mtoto anasoma kitabu' ni:",
      mcq(["mtoto", "anasoma", "kitabu", "ni"], 0),
      "mtoto",
      ["'Mtoto' ni mtendaji — anaandika kitabu."],
    ),
    bq({
      key: "kckis3-a-uta-09",
      difficulty: "standard",
      prompt: "Tofautisha sentensi ya taarifa na ya swali kwa mifano miwili.",
      answer: text([
        "taarifa: 'Anasoma kitabu'; swali: 'Anasoma nani?'",
        "taarifa inampa habari; swali inauliza",
      ]),
      finalAnswer:
        "Taarifa hutumia '-na-' na inampa habari; swali hutumia '-pi' na inauliza.",
      steps: [
        ["Fafanua taarifa", "'Anasoma kitabu' — '-na-'.", "B1"],
        ["Fafanua swali", "'Anasoma nani?' — '-pi'.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-uta-10",
      "standard",
      "Sentensi 'Ahsante kwa msaada!' ni:",
      mcq(["tashikio", "taarifa", "swali", "amri"], 0),
      "tashikio",
      ["'!' na 'Ahsante' ni tashikio."],
    ),
    q1(
      "kckis3-a-uta-11",
      "standard",
      "Vitendwa katika 'Mama amemlisha mtoto' ni:",
      mcq(["mtoto", "mama", "lisha", "hana"], 0),
      "mtoto",
      ["'Mtoto' ni mtendwa — anayefanyiwa kitendo."],
    ),
    q1(
      "kckis3-a-uta-12",
      "advanced",
      "Sentensi 'Yeye ndiye aliyefundisha somo' — 'yeye' ni:",
      mcq(["mtendaji", "mtendwa", "mtihani", "kiashiria"], 0),
      "mtendaji",
      ["'Yeye' ni mtendaji — aliyefundisha."],
    ),
    bq({
      key: "kckis3-a-uta-13",
      difficulty: "advanced",
      prompt:
        "Andika sentensi moja ya kila utendaji: taarifa, swali, amri, tashikio.",
      answer: text([
        "taarifa: 'Anasoma'; swali: 'Anasoma nani?'; amri: 'Soma!'; tashikio: 'Ahsante!'",
        "Anasoma, Anasoma nani?, Soma!, Ahsante!",
      ]),
      finalAnswer:
        "Taarifa: 'Anasoma'; swali: 'Anasoma nani?'; amri: 'Soma!'; tashikio: 'Ahsante!'.",
      steps: [
        ["Andika taarifa na swali", "'Anasoma' na 'Anasoma nani?'.", "B1"],
        ["Andika amri na tashikio", "'Soma!' na 'Ahsante!'.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-uta-14",
      "foundation",
      "Sentensi 'Mwalimu anafundisha somo' — 'somo' ni:",
      mcq(["mtihani", "mtendaji", "mtendwa", "vitendwa"], 0),
      "mtihani",
      ["'Somo' ni mtihani — kitu kinachohusishwa."],
    ),
    q1(
      "kckis3-a-uta-15",
      "standard",
      "Sentensi 'Nipe kitabu!' ni:",
      mcq(["amri", "taarifa", "swali", "tashikio"], 0),
      "amri",
      ["'Nipe' ni amri — inamuagiza kutoa kitabu."],
    ),
    q1(
      "kckis3-a-uta-16",
      "advanced",
      "Sentensi 'Kwa kweli alifanya hivyo!' ni sentensi ya:",
      mcq(["tashikio", "taarifa", "swali", "amri"], 0),
      "tashikio",
      ["'!' na 'kwa kweli' ni tashikio."],
    ),
  ],
});

const tafsiriYaSarufi = makeConcept({
  slug: "tafsiri-ya-sarufi",
  title: "Tafsiri ya sarufi",
  summary:
    "Jifunze kubadilisha sentensi: kutafsiri kitenzi, kubadilisha umbo la sentensi, na ufupisho wa maneno.",
  lesson: {
    objectives: [
      "Tofautisha tafsiri ya sarufi na tafsiri ya fasihi",
      "Kujua mbinu za kubadilisha sentensi",
      "Kufupisha maneno na sentensi kwa usahihi",
    ],
    explanation: [
      "Tafsiri ya sarufi ni kubadilisha sentensi kutoka umbo moja hadi lingine — kitenzi, nomino, kivumishi. Tafsiri ya fasihi ni kubadilisha hadithi kutoka lugha moja hadi nyingine. Tafsiri ya sarufi hutumika sana katika KCSE — unahitaji kubadilisha 'kufa' kuwa 'kifo', 'piga' kuwa 'pigio', 'endesha' kuwa 'endeshaji'.",
      "Mbinu za tafsiri ya sarufi: kubadilisha kitenzi kuwa nomino ('soma' → 'usomaji' au 'somaji'), kubadilisha nomino kuwa kitenzi ('kifo' → 'kufa'), kubadilisha sentensi kuwa swali ('Alisoma' → 'Alisoma nani?'), kubadilisha sentensi kuwa amri ('Alisoma' → 'Soma!'), kubadilisha sentensi kuwa tashikio ('Alisoma' → 'Amesoma!').",
      "Ufupisho wa maneno ni kuunganisha neno kwa kingine: 'kitabu cha kusoma' → 'kitabu cha kusoma', 'mtoto mchanga' → 'mtoto'. Ufupisho wa sentensi ni kufupisha sentensi ndefu kuwa fupi bila kupoteza maana: 'Mtoto aliyekuwa anacheza uwanjani alijikwa maumivu' → 'Mtoto alijikwa maumivu'.",
      "Tafsiri ya sarufi pia inahusu kubadilisha umbo la nomino: 'mtoto' → 'watoto', 'kitabu' → 'vitabu', 'nyumba' → 'nyumba'. Kubadilisha umbo la kitenzi: 'anasoma' → 'alisoma', 'atasoma', 'amesoma'. Kubadilisha kiashiria: 'hii' → 'hizo', 'huu' → 'haya'.",
    ],
    keyFacts: [
      {
        title: "Tafsiri ya sarufi",
        statement:
          "Kubadilisha sentensi au neno kutoka umbo moja hadi lingine.",
      },
      {
        title: "Kitenzi → nomino",
        statement:
          "'soma' → 'usomaji'; 'piga' → 'pigio'; 'endesha' → 'endeshaji'.",
      },
      {
        title: "Nomino → kitenzi",
        statement: "'kifo' → 'kufa'; 'ugonjwa' → 'ugonjwa'.",
      },
      {
        title: "Ufupisho",
        statement:
          "Kuunganisha neno au kufupisha sentensi bila kupoteza maana.",
      },
    ],
    workedExample: {
      problem: "Badilisha 'kufa' kuwa nomino.",
      steps: ["'kufa' ni kitenzi — 'kufa'.", "Nomino ni 'kifo' — 'kifo'."],
      answer: "kifo",
    },
    commonMistakes: [
      "Kuchanganya tafsiri ya sarufi na ya fasihi",
      "Kusahau kubadilisha umbo la nomino",
      "Kufupisha sentensi vibaya na kupoteza maana",
    ],
    realLifeLink:
      "Tafsiri ya sarufi hutumika katika kuandika na kusoma — kubadilisha sentensi, kufupisha maneno, na kuandika kwa urahisi.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tafsiri ya sarufi",
      statement: "Kubadilisha sentensi au neno kutoka umbo moja hadi lingine.",
    },
    {
      kind: "convention",
      title: "Mbinu za tafsiri",
      statement:
        "Kitenzi → nomino, nomino → kitenzi, sentensi → swali/amri/tashikio.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-taf-01",
      "foundation",
      "Tafsiri ya sarufi ni:",
      mcq(
        [
          "kubadilisha sentensi au nendo",
          "kubadilisha hadithi",
          "kubadilisha lugha",
          "kubadilisha maandishi",
        ],
        0,
      ),
      "kubadilisha sentensi au nendo",
      ["Tafsiri ya sarufi hubadilisha sentensi/nendo, si hadithi."],
    ),
    q1(
      "kckis3-a-taf-02",
      "foundation",
      "Badilisha 'kufa' kuwa nomino.",
      mcq(["kifo", "kufisha", "kufika", "kufa"], 0),
      "kifo",
      ["'Kufa' → 'kifo' — kitenzi kuwa nomino."],
    ),
    q1(
      "kckis3-a-taf-03",
      "foundation",
      "Badilisha 'soma' kuwa nomino.",
      mcq(["usomaji", "somaji", "somo", "usoma"], 0),
      "usomaji",
      ["'Soma' → 'usomaji' — somaji."],
    ),
    q1(
      "kckis3-a-taf-04",
      "foundation",
      "Badilisha 'piga' kuwa nomino.",
      mcq(["pigio", "pigo", "pigaji", "mipigo"], 0),
      "pigio",
      ["'Piga' → 'pigio' — kitendo cha kupiga."],
    ),
    q1(
      "kckis3-a-taf-05",
      "foundation",
      "Badilisha 'Alisoma' kuwa swali.",
      mcq(
        ["Alisoma nani?", "Alisoma kitabu?", "Alisoma wapi?", "Alisoma lini?"],
        0,
      ),
      "Alisoma nani?",
      ["'Alisoma' → 'Alisoma nani?' — mtendaji."],
    ),
    q1(
      "kckis3-a-taf-06",
      "foundation",
      "Badilisha 'kifo' kuwa kitenzi.",
      mcq(["kufa", "kifo", "kufisha", "kufika"], 0),
      "kufa",
      ["'Kifo' → 'kufa' — nomino kuwa kitenzi."],
    ),
    q1(
      "kckis3-a-taf-07",
      "standard",
      "Ufupisho wa 'mtoto mchanga' ni:",
      mcq(["mtoto", "mtoto mchanga", "watoto", "mtoto mzuri"], 0),
      "mtoto",
      ["Ufupisho wa 'mtoto mchanga' ni 'mtoto'."],
    ),
    q1(
      "kckis3-a-taf-08",
      "standard",
      "Badilisha 'mtoto' kuwa wingi.",
      mcq(["watoto", "mtoto", "watotoo", "watotu"], 0),
      "watoto",
      ["'Mtoto' → 'watoto' — A-WA wingi."],
    ),
    bq({
      key: "kckis3-a-taf-09",
      difficulty: "standard",
      prompt: "Badilisha kitenzi 'piga' kuwa nomino na sentensi kuwa swali.",
      answer: text([
        "pigio; 'Alipiga' → 'Alipiga nani?'",
        "pigio; Alipiga nani?",
      ]),
      finalAnswer: "Pigio; Alipiga nani?",
      steps: [
        ["Badilisha kitenzi", "'Piga' → 'pigio'.", "B1"],
        ["Badilisha sentensi", "'Alipiga' → 'Alipiga nani?'.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-taf-10",
      "standard",
      "Ufupisho wa 'kitabu cha kusoma' ni:",
      mcq(
        [
          "kitabu cha kusoma",
          "kitabu",
          "kitabu cha lektaza",
          "kitabu cha vitabu",
        ],
        0,
      ),
      "kitabu cha kusoma",
      ["Ufupisho ni 'kitabu cha kusoma' — hakuna mabadiliko."],
    ),
    q1(
      "kckis3-a-taf-11",
      "standard",
      "Badilisha 'kitabu' kuwa wingi.",
      mcq(["vitabu", "vitabuo", "vitabuza", "vitabue"], 0),
      "vitabu",
      ["'Kitabu' → 'vitabu' — KI-VI wingi."],
    ),
    q1(
      "kckis3-a-taf-12",
      "advanced",
      "Badilisha 'anasoma' kuwa '-ta-'.",
      mcq(["atasoma", "alisoma", "amesoma", "anasoma"], 0),
      "atasoma",
      ["'Anasoma' → 'atasoma' — '-ta-' ni baadaye."],
    ),
    bq({
      key: "kckis3-a-taf-13",
      difficulty: "advanced",
      prompt:
        "Badilisha sentensi 'Mtoto analisoma kitabu' kuwa sentensi ya swali na ya amri.",
      answer: text([
        "swali: 'Mtoto analisoma nani?'; amri: 'Soma kitabu!'",
        "Mtoto analisoma nani?; Soma kitabu!",
      ]),
      finalAnswer: "Swali: 'Mtoto analisoma nani?'; amri: 'Soma kitabu!'.",
      steps: [
        ["Badilisha kuwa swali", "'Analisaoma nani?'.", "B1"],
        ["Badilisha kuwa amri", "'Soma kitabu!'.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-taf-14",
      "foundation",
      "Badilisha 'nyumba' kuwa umoja.",
      mcq(["nyumba", "nyumbaa", "nyumbau", "nyumbae"], 0),
      "nyumba",
      ["'Nyumba' ni I-ZI — umoja na wingi ni sawa."],
    ),
    q1(
      "kckis3-a-taf-15",
      "standard",
      "Ufupisho wa 'mtoto mchanga anacheza uwanjani' ni:",
      mcq(
        [
          "mtoto anacheza uwanjani",
          "mtoto mchanga anacheza",
          "mtoto anacheza",
          "mtoto mchanga",
        ],
        0,
      ),
      "mtoto anacheza uwanjani",
      ["Ufupisho ni 'mtoto anacheza uwanjani' — 'mchanga' imeondolewa."],
      sentenceSim(["Mtoto", "anacheza", "uwanjani"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "kckis3-a-taf-16",
      "advanced",
      "Badilisha 'endesha' kuwa nomino.",
      mcq(["endeshaji", "endeshaa", "endeshe", "endeshi"], 0),
      "endeshaji",
      ["'Endesha' → 'endeshaji' — kitenzi kuwa nomino."],
    ),
  ],
});

const riwayaNaTamthilia = makeConcept({
  slug: "riwaya-na-tamthilia",
  title: "Riwaya na tamthilia",
  summary:
    "Tambua riwaya na tamthilia za Kiswahili simulizi na karne ya 20 — wahusika, mandhari, mtiririko na maudhui.",
  lesson: {
    objectives: [
      "Tofautisha riwaya na tamthilia",
      "Kujua riwaya na tamthilia maarufu za Kiswahili",
      "Kuchanganua wahusika, mandhari na maudhui",
    ],
    explanation: [
      "Riwaya ni hadithi ndefu inayosimuliwa kwa maandishi — ina wahusika, matukio, mandhari, mtiririko na maudhui. Riwaya za Kiswahili simulizi ni 'Utoto katika Pasuni' ya Shaaban Robert (riwaya ya kwanza ya Kiswahili), 'Kusadikika Kwamba Nini' ya Gabriel Ruhumbika, 'Ngome ya Mianzi' ya M.M. Mulokozi, 'Nuru ya Bhoke' ya Shabani Kajala Wambura, 'Mwisho wa Upenzi' ya Shafi Adam Shafi. Riwaya ya karne ya 20 inazungumzia maisha ya kienyeji, mapenzi, malezi na jamii.",
      "Tamthilia ni kazi ya sanaa inayochezwa kwa uhai — ina wahusika, matukio, mazungumzo na mapambo (michezo ya tamthilia). Tamthilia za Kiswahili ni 'Kinjeketile' ya Ebrahim Hussein (kwenye uasi wa Maji Maji), 'Jogoo Kijijini' ya Ebrahim Hussein, 'Arusi' ya Ebrahim Hussein, 'Nguzo Mama' ya Penina Mhando, 'Kilio Chetu' ya Medical Aid Foundation, 'Ngoswe Penzi Kitovu cha Uzembe' ya Edwin Semzaba, 'Shujaa Buti' ya John Ruganda.",
      "Sifa za riwaya: wahusika (watu wakuu na wasaidizi), mandhari (mahali na wakati), mtiririko (mpangilio wa matukio: mwanzo, katikati, mwisho), maudhui (mafundisho na mada), mtindo (lugha na msamiati). Sifa za tamthilia: wahusika, matukio, mazungumzo, mapambo (nguo, mapambo ya jukwaa), na uigizaji.",
      "Riwaya na tamthilia hutumiwa kufundisha na kufurahisha — riwaya inahifadhi historia na utamaduni, tamthilia inahusu mambo ya kijamii. Uchambuzi wa riwaya unahitaji kutambua wahusika wakuu, mandhari, mtiririko na maudhui.",
    ],
    keyFacts: [
      {
        title: "Riwaya",
        statement:
          "Hadithi ndefu: wahusika, mandhari, mtiririko, maudhui, mtindo.",
      },
      {
        title: "Tamthilia",
        statement: "Kazi ya sanaa inayochezwa — wahusika, mazungumzo, mapambo.",
      },
      {
        title: "Riwaya maarufu",
        statement:
          "Utoto katika Pasuni (Shaaban Robert), Kusadikika Kwamba Nini (Ruhumbika), Ngome ya Mianzi (Mulokozi).",
      },
      {
        title: "Tamthilia maarufu",
        statement:
          "Kinjeketile (Ebrahim Hussein), Jogoo Kijijini (Ebrahim Hussein), Nguzo Mama (Penina Mhando).",
      },
    ],
    workedExample: {
      problem: "Tofautisha riwaya na tamthilia.",
      steps: [
        "Riwaya ni hadithi ndefu ya maandishi.",
        "Tamthilia ni kazi ya sanaa inayochezwa.",
      ],
      answer: "Riwaya = maandishi; tamthilia = uigizaji.",
    },
    commonMistakes: [
      "Kuchanganya riwaya na tamthilia",
      "Kusahau wahusika na mandhari",
      "Kuchanganya riwaya za Kiswahili na za kigeni",
    ],
    realLifeLink:
      "Riwaya na tamthilia hufundisha historia, utamaduni na maadili — ni sehemu muhimu ya fasihi ya Kiswahili.",
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Hadithi ndefu ya maandishi yenye wahusika, mandhari, mtiririko na maudhui.",
    },
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Kazi ya sanaa inayochezwa kwa uhai yenye wahusika, mazungumzo na mapambo.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-rta-01",
      "foundation",
      "Riwaya ni:",
      mcq(
        [
          "hadithi ndefu ya maandishi",
          "kazi ya sanaa inayochezwa",
          "shairi la kusomwa",
          "hadithi fupi ya mdomo",
        ],
        0,
      ),
      "hadithi ndefu ya maandishi",
      ["Riwaya ni hadithi ndefu — 'Utoto katika Pasuni'."],
    ),
    q1(
      "kckis3-a-rta-02",
      "foundation",
      "Tamthilia ni:",
      mcq(
        [
          "kazi ya sanaa inayochezwa",
          "hadithi ndefu ya maandishi",
          "shairi la kusomwa",
          "riwaya ya Kiswahili",
        ],
        0,
      ),
      "kazi ya sanaa inayochezwa",
      ["Tamthilia ni igizo — 'Kinjeketile'."],
    ),
    q1(
      "kckis3-a-rta-03",
      "foundation",
      "Mwandishi wa 'Utoto katika Pasuni' ni:",
      mcq(
        [
          "Shaaban Robert",
          "Ebrahim Hussein",
          "Gabriel Ruhumbika",
          "Penina Mhando",
        ],
        0,
      ),
      "Shaaban Robert",
      ["'Utoto katika Pasuni' ni ya Shaaban Robert."],
    ),
    q1(
      "kckis3-a-rta-04",
      "foundation",
      "Mwandishi wa 'Kinjeketile' ni:",
      mcq(
        ["Ebrahim Hussein", "Shaaban Robert", "Penina Mhando", "M.M. Mulokozi"],
        0,
      ),
      "Ebrahim Hussein",
      ["'Kinjeketile' ni ya Ebrahim Hussein."],
    ),
    q1(
      "kckis3-a-rta-05",
      "foundation",
      "Riwaya 'Ngome ya Mianzi' ni ya:",
      mcq(
        [
          "M.M. Mulokozi",
          "Shaaban Robert",
          "Ebrahim Hussein",
          "Gabriel Ruhumbika",
        ],
        0,
      ),
      "M.M. Mulokozi",
      ["'Ngome ya Mianzi' ni ya M.M. Mulokozi."],
    ),
    q1(
      "kckis3-a-rta-06",
      "foundation",
      "Sifa za riwaya ni:",
      mcq(
        [
          "wahusika, mandhari, mtiririko, maudhui",
          "wahusika, mazungumzo, mapambo",
          "vina, mizani, misamiati",
          "semi, methali, vitendawili",
        ],
        0,
      ),
      "wahusika, mandhari, mtiririko, maudhui",
      ["Riwaya ina wahusika, mandhari, mtiririko, maudhui."],
    ),
    q1(
      "kckis3-a-rta-07",
      "standard",
      "Tamthilia 'Nguzo Mama' ni ya:",
      mcq(
        ["Penina Mhando", "Ebrahim Hussein", "Shaaban Robert", "Edwin Semzaba"],
        0,
      ),
      "Penina Mhando",
      ["'Nguzo Mama' ni ya Penina Mhando."],
    ),
    q1(
      "kckis3-a-rta-08",
      "standard",
      "Tamthilia 'Shujaa Buti' ni ya:",
      mcq(
        [
          "John Ruganda",
          "Ebrahim Hussein",
          "Penina Mhando",
          "Medical Aid Foundation",
        ],
        0,
      ),
      "John Ruganda",
      ["'Shujaa Buti' ni ya John Ruganda."],
    ),
    bq({
      key: "kckis3-a-rta-09",
      difficulty: "standard",
      prompt: "Taja riwaya mbili na tamthilia mbili za Kiswahili simulizi.",
      answer: text([
        "riwaya: Utoto katika Pasuni, Ngome ya Mianzi; tamthilia: Kinjeketile, Nguzo Mama",
        "riwaya: Utoto katika Pasuni; tamthilia: Jogoo Kijijini",
      ]),
      finalAnswer:
        "Riwaya: Utoto katika Pasuni, Ngome ya Mianzi; tamthilia: Kinjeketile, Nguzo Mama.",
      steps: [
        ["Taja riwaya mbili", "Utoto katika Pasuni, Ngome ya Mianzi.", "B1"],
        ["Taja tamthilia mbili", "Kinjeketile, Nguzo Mama.", "A1"],
      ],
      notes: ["Riwaya na tamthilia nyingine za Kiswahili zinakubalika."],
    }),
    q1(
      "kckis3-a-rta-10",
      "standard",
      "Mandhari ni:",
      mcq(
        [
          "mahali na wakati wa hadithi",
          "wahusika wa hadithi",
          "mtiririko wa hadithi",
          "maudhui ya hadithi",
        ],
        0,
      ),
      "mahali na wakati wa hadithi",
      ["Mandhari ni mahali na wakati — 'arusi', 'mji', 'usiku'."],
    ),
    q1(
      "kckis3-a-rta-11",
      "standard",
      "Mtiririko ni:",
      mcq(
        [
          "mpangilio wa matukio",
          "mpangilio wa wahusika",
          "mpangilio wa mandhari",
          "mpangilio wa maudhui",
        ],
        0,
      ),
      "mpangilio wa matukio",
      ["Mtiririko ni mpangilio wa matukio: mwanzo, katikati, mwisho."],
    ),
    q1(
      "kckis3-a-rta-12",
      "advanced",
      "Riwaya 'Kusadikika Kwamba Nini' ni ya:",
      mcq(
        [
          "Gabriel Ruhumbika",
          "Shaaban Robert",
          "Ebrahim Hussein",
          "M.M. Mulokozi",
        ],
        0,
      ),
      "Gabriel Ruhumbika",
      ["'Kusadikika Kwamba Nini' ni ya Gabriel Ruhumbika."],
    ),
    bq({
      key: "kckis3-a-rta-13",
      difficulty: "advanced",
      prompt: "Eleza sifa za tamthilia na utofautishe na riwaya.",
      answer: text([
        "tamthilia ina wahusika, matukio, mazungumzo, mapambo na uigizaji; riwaya ina wahusika, mandhari, mtiririko, maudhui",
        "tamthilia = uigizaji; riwaya = maandishi",
      ]),
      finalAnswer:
        "Tamthilia ina uigizaji na mazungumzo; riwaya ina mtiririko na maudhui.",
      steps: [
        ["Fafanua tamthilia", "Uigizaji, mazungumzo, mapambo.", "B1"],
        ["Tofautisha na riwaya", "Riwaya = maandishi, mtiririko.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-rta-14",
      "foundation",
      "Wahusika ni:",
      mcq(
        [
          "watu au viumbe vinavyofanya kazi katika hadithi",
          "matukio ya hadithi",
          "mahali pa hadithi",
          "wakati wa hadithi",
        ],
        0,
      ),
      "watu au viumbe vinavyofanya kazi katika hadithi",
      ["Wahusika ni watu wakuu na wasaidizi."],
    ),
    q1(
      "kckis3-a-rta-15",
      "standard",
      "Tamthilia 'Arusi' ni ya:",
      mcq(
        ["Ebrahim Hussein", "Shaaban Robert", "Penina Mhando", "John Ruganda"],
        0,
      ),
      "Ebrahim Hussein",
      ["'Arusi' ni ya Ebrahim Hussein."],
    ),
    q1(
      "kckis3-a-rta-16",
      "advanced",
      "Maudhui ni:",
      mcq(
        [
          "mafundisho na mada ya hadithi",
          "wahusika wa hadithi",
          "mahali pa hadithi",
          "wakati wa hadithi",
        ],
        0,
      ),
      "mafundisho na mada ya hadithi",
      ["Maudhui ni mafundisho — 'malezi', 'mapenzi', 'ukoloni'."],
    ),
  ],
});

const ushairi = makeConcept({
  slug: "ushairi",
  title: "Ushairi",
  summary:
    "Tambua vipengele vya ushairi: mshororo, kifungu, vina, mizani, sifa na aina za mashairi.",
  lesson: {
    objectives: [
      "Kufafanua vipengele vya ushairi",
      "Kutofautisha mshororo, kifungu na vina",
      "Kujua sifa na aina za mashairi",
    ],
    explanation: [
      "Ushairi ni aina ya fasihi inayotumia lugha ya kishairi — mapigo, vina na hisia. Mshororo ni mstari mmoja wa shairi; kifungu ni kikundi cha mishororo kinachofanana; vina ni silabi zinazorudiwa mwishoni mwa mishororo. Silabi ni kipande cha neno chenye irabu moja.",
      "Sifa za ushairi ni: pigo (mpigo wa sauti), msamiati (maneno ya kishairi), mafumbo (maana ya ndani), vina (silabi zinazorudiwa), mizani (mpangilio wa silabi). Ushairi wa jadi hutumia mpangilio mkali wa silabi na vina; ushairi wa kisasa una mpangilio huru zaidi lakini bado una hisia.",
      "Aina za ushairi ni: utendi (shairi refu la hadithi), tenzi (shairi fupi la mapenzi), nyimbo (shairi la kuimbwa), mashairi ya kisasa (huru zaidi). Ushairi maarufu wa Kiswahili ni 'Ngoma' ya Shaaban Robert, 'Utendi wa Inkishafi' ya Shaaban Robert, 'Utendi wa Siti binti Saad' ya Hemedi Abdallah, 'Diwani ya Malenga Mpya', 'Diwani ya Wasakatonge'.",
      "Uchanganuzi wa ushairi unahitaji kutambua mishororo, vifungu, vina, sifa na maana. Ushairi hutumiwa kuhimiza, kufundisha, kufurahisha na kuhifadhi utamaduni.",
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
        title: "Sifa",
        statement: "Pigo, msamiati, mafumbo, vina, mizani.",
      },
    ],
    workedExample: {
      problem: "Shairi lina mishororo minne inayofanana. Ni nini kinachoitwa?",
      steps: [
        "Mistari inayofanana huitwa mishororo.",
        "Kikundi cha mishororo huitwa kifungu.",
      ],
      answer: "Kifungu",
    },
    commonMistakes: [
      "Kuchanganya mshororo na kifungu",
      "Kusahau vina katika ushairi",
      "Kuchanganya utendi na tenzi",
    ],
    realLifeLink:
      "Ushairi husomwa shuleni, hutumiwa katika matangazo na burudani — ni sehemu ya utamaduni wetu.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mshororo",
      statement: "Mstari mmoja wa shairi.",
    },
    {
      kind: "definition",
      title: "Vina",
      statement: "Silabi zinazorudiwa mwishoni mwa mishororo.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-ush-01",
      "foundation",
      "Mshororo ni:",
      mcq(
        [
          "mstari mmoja wa shairi",
          "kifungu cha shairi",
          "diwani ya shairi",
          "tenzi la shairi",
        ],
        0,
      ),
      "mstari mmoja wa shairi",
      ["Mshororo ni mstari mmoja — 'Nilikuona...'."],
    ),
    q1(
      "kckis3-a-ush-02",
      "foundation",
      "Kifungu ni:",
      mcq(
        [
          "kikundi cha mishororo kinachofanana",
          "mstari mmoja wa shairi",
          "diwani ya shairi",
          "tenzi la shairi",
        ],
        0,
      ),
      "kikundi cha mishororo kinachofanana",
      ["Kifungu ni kikundi cha mishororo — 2-4 mishororo."],
    ),
    q1(
      "kckis3-a-ush-03",
      "foundation",
      "Vina ni:",
      mcq(
        [
          "silabi zinazorudiwa mwishoni mwa mishororo",
          "maneno ya shairi",
          "maana ya shairi",
          "mpigo wa shairi",
        ],
        0,
      ),
      "silabi zinazorudiwa mwishoni mwa mishororo",
      ["Vina ni silabi za mwisho — 'la', 'na', 'ta'."],
    ),
    q1(
      "kckis3-a-ush-04",
      "foundation",
      "Utendi ni:",
      mcq(
        [
          "shairi refu la hadithi",
          "shairi fupi la mapenzi",
          "shairi la kuimbwa",
          "shairi huru",
        ],
        0,
      ),
      "shairi refu la hadithi",
      ["Utendi ni shairi refu — 'Utendi wa Inkishafi'."],
    ),
    q1(
      "kckis3-a-ush-05",
      "foundation",
      "Tenzi ni:",
      mcq(
        [
          "shairi fupi la mapenzi",
          "shairi refu la hadithi",
          "shairi la kuimbwa",
          "shairi huru",
        ],
        0,
      ),
      "shairi fupi la mapenzi",
      ["Tenzi ni shairi fupi la mapenzi."],
    ),
    q1(
      "kckis3-a-ush-06",
      "standard",
      "Silabi ni:",
      mcq(
        [
          "kipande cha nendo chenye irabu moja",
          "kipande cha sentensi",
          "kipande cha neno",
          "kipande cha kifungu",
        ],
        0,
      ),
      "kipande cha nendo chenye irabu moja",
      ["Silabi ni 'so-ma', 'm-to-to'."],
    ),
    q1(
      "kckis3-a-ush-07",
      "standard",
      "Sifa za ushairi ni:",
      mcq(
        [
          "pigo, msamiati, mafumbo, vina, mizani",
          "mtu, mahali, wakati",
          "mwisho, mwanzo, katikati",
          "kusoma, kuandika, kuzungumza",
        ],
        0,
      ),
      "pigo, msamiati, mafumbo, vina, mizani",
      ["Sifa za ushairi ni pigo, msamiati, mafumbo, vina, mizani."],
    ),
    q1(
      "kckis3-a-ush-08",
      "standard",
      "Ushairi 'Ngoma' ni ya:",
      mcq(
        [
          "Shaaban Robert",
          "Ebrahim Hussein",
          "Penina Mhando",
          "Hemedi Abdallah",
        ],
        0,
      ),
      "Shaaban Robert",
      ["'Ngoma' ni ya Shaaban Robert."],
    ),
    bq({
      key: "kckis3-a-ush-09",
      difficulty: "standard",
      prompt: "Taja vipengele vitatu vya ushairi na utoe mfano wa kila moja.",
      answer: text([
        "mshororo (mstari), kifungu (kikundi), vina (silabi)",
        "mshororo, kifungu, vina",
      ]),
      finalAnswer: "Mshororo, kifungu, vina.",
      steps: [
        ["Taja vipengele", "Mshororo, kifungu, vina.", "B1"],
        ["Toa mifano", "Mshororo=mstari; kifungu=kikundi; vina=silabi.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-ush-10",
      "standard",
      "Ushairi wa jadi hutumia:",
      mcq(
        [
          "mpangilio mkali wa silabi na vina",
          "mpangilio huru",
          "hakuna vina",
          "hakuna silabi",
        ],
        0,
      ),
      "mpangilio mkali wa silabi na vina",
      ["Ushairi wa jadi una mpangilio mkali."],
    ),
    q1(
      "kckis3-a-ush-11",
      "standard",
      "Nyimbo ni:",
      mcq(
        [
          "shairi la kuimbwa",
          "shairi refu la hadithi",
          "shairi fupi la mapenzi",
          "shairi huru",
        ],
        0,
      ),
      "shairi la kuimbwa",
      ["Nyimbo ni mashairi yanayoiimbwa."],
    ),
    q1(
      "kckis3-a-ush-12",
      "advanced",
      "Ushairi 'Utendi wa Siti binti Saad' ni ya:",
      mcq(
        [
          "Hemedi Abdallah",
          "Shaaban Robert",
          "Ebrahim Hussein",
          "M.M. Mulokozi",
        ],
        0,
      ),
      "Hemedi Abdallah",
      ["'Utendi wa Siti binti Saad' ni ya Hemedi Abdallah."],
    ),
    bq({
      key: "kckis3-a-ush-13",
      difficulty: "advanced",
      prompt: "Tofautisha utendi na tenzi na utofautishe na nyimbo.",
      answer: text([
        "utendi=shairi refu la hadithi; tenzi=shairi fupi la mapenzi; nyimbo=shairi la kuimbwa",
        "utendi refu, tenzi fupi, nyimbo za kuimbwa",
      ]),
      finalAnswer: "Utendi ni refu; tenzi ni fupi; nyimbo ni za kuimbwa.",
      steps: [
        ["Fafanua utendi", "Shairi refu la hadithi.", "B1"],
        ["Fafanua tenzi na nyimbo", "Tenzi fupi; nyimbo za kuimbwa.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-ush-14",
      "foundation",
      "Diwani ni:",
      mcq(
        [
          "mkusanyiko wa mashairi",
          "kifungu cha shairi",
          "mstari wa shairi",
          "tenzi la shairi",
        ],
        0,
      ),
      "mkusanyiko wa mashairi",
      ["Diwani ni mkusanyiko wa mashairi."],
    ),
    q1(
      "kckis3-a-ush-15",
      "standard",
      "Mizani ni:",
      mcq(
        [
          "mpangilio wa silabi katika ushairi",
          "mpangilio wa mishororo",
          "mpangilio wa vifungu",
          "mpangilio wa vinavyorudiwa",
        ],
        0,
      ),
      "mpangilio wa silabi katika ushairi",
      ["Mizani ni mpangilio wa silabi."],
    ),
    q1(
      "kckis3-a-ush-16",
      "advanced",
      "Mafumbo ni:",
      mcq(
        [
          "maana ya ndani ya shairi",
          "maana ya nje ya shairi",
          "mpigo wa shairi",
          "msamiati wa shairi",
        ],
        0,
      ),
      "maana ya ndani ya shairi",
      ["Mafumbo ni maana ya ndani — 'hujui...'"],
    ),
  ],
});

const fasihiSimulizi = makeConcept({
  slug: "fasihi-simulizi",
  title: "Fasihi simulizi",
  summary:
    "Tambua semi, methali, vitendawili, miliva, tondo na nyimbo za fasihi simulizi.",
  lesson: {
    objectives: [
      "Tofautisha semi, methali, vitendawili, miliva na tondo",
      "Kujua sifa za kila kipengele",
      "Kutoa mifano sahihi",
    ],
    explanation: [
      "Fasihi simulizi ni hadithi, semi, methali, vitendawili, ngano, miliva, tondo na nyimbo zinazotumika mdomoni. Semi ni hadithi fupi za mdomo — 'semi ya Mfalme', 'semi ya mgeni'. Methali ni semi fupi zenye hekima: 'Haba na haba hujaza kibaba', 'Pole pole ndicho matelezo', 'Haraka haraka haina baraka'.",
      "Vitendawili ni maswali yanayouliza kitu kwa njia ya fumbo — 'Nina jicho moja, likitazama chini likiona, likitazama juu haliioni' (jibu: shimo). Miliva ni vitendawili vinavyorudiwa katika sherehe — 'lipuli likala, likamwa na mti'. Tondo ni vitendawili vya watoto — 'Aliwa, yuala; ala, aliwa' (jibu: papa). Nyimbo ni mashairi yanayoiimbwa — nyimbo za harusi, za kazi, za mapumziko.",
      "Fasihi simulizi hutumika kufundisha, kufurahisha na kuhifadhi utamaduni. Semi na hadithi hufundisha maadili; methali hufundisha hekima; vitendawili hufundisha kufikiri; nyimbo hufundisha historia na hisia.",
      "Kila kipengele kina sifa yake: semi ni hadithi fupi, methali ni semi fupi za hekima, vitendawili ni maswali ya fumbo, miliva ni vitendawili vya sherehe, tondo ni vitendawili vya watoto, nyimbo ni mashairi ya kuimbwa.",
    ],
    keyFacts: [
      {
        title: "Semi",
        statement: "Hadithi fupi za mdomo.",
      },
      {
        title: "Methali",
        statement: "Semi fupi zenye hekima: 'Haba na haba hujaza kibaba'.",
      },
      {
        title: "Vitendawili",
        statement: "Maswali ya fumbo: 'Nina jicho moja...' (shimo).",
      },
      {
        title: "Miliva na tondo",
        statement: "Vitendawili vya sherehe na vya watoto.",
      },
    ],
    workedExample: {
      problem: "Tofautisha methali na vitendawili.",
      steps: [
        "Methali ni semi fupi za hekima: 'Pole pole ndicho matelezo'.",
        "Vitendawili ni maswali ya fumbo: 'Nina jicho moja...'",
      ],
      answer: "Methali = hekima; vitendawili = fumbo.",
    },
    commonMistakes: [
      "Kuchanganya methali na vitendawili",
      "Kusahau miliva na tondo",
      "Kuchanganya semi na hadithi ndefu",
    ],
    realLifeLink:
      "Fasihi simulizi hutumika kila mahali — mdomoni mwa wazee, katika sherehe, katika kufundisha watoto.",
  },
  principles: [
    {
      kind: "definition",
      title: "Semi",
      statement: "Hadithi fupi za mdomo.",
    },
    {
      kind: "definition",
      title: "Vitendawili",
      statement: "Maswali ya fumbo yanayouliza kitu kwa njia ya fumbo.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-fas-01",
      "foundation",
      "Semi ni:",
      mcq(
        [
          "hadithi fupi za mdomo",
          "maswali ya fumbo",
          "semi fupi za hekima",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "hadithi fupi za mdomo",
      ["Semi ni hadithi fupi — 'semi ya Mfalme'."],
    ),
    q1(
      "kckis3-a-fas-02",
      "foundation",
      "Methali ni:",
      mcq(
        [
          "semi fupi zenye hekima",
          "maswali ya fumbo",
          "hadithi ndefu",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "semi fupi zenye hekima",
      ["Methali ni 'Haba na haba hujaza kibaba'."],
    ),
    q1(
      "kckis3-a-fas-03",
      "foundation",
      "Vitendawili ni:",
      mcq(
        [
          "maswali ya fumbo",
          "semi fupi za hekima",
          "hadithi ndefu",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "maswali ya fumbo",
      ["Vitendawili ni 'Nina jicho moja...' — fumbo."],
    ),
    q1(
      "kckis3-a-fas-04",
      "foundation",
      "Miliva ni:",
      mcq(
        [
          "vitendawili vya sherehe",
          "vitendawili vya watoto",
          "semi fupi za hekima",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "vitendawili vya sherehe",
      ["Miliva ni vitendawili vinavyorudiwa katika sherehe."],
    ),
    q1(
      "kckis3-a-fas-05",
      "foundation",
      "Tondo ni:",
      mcq(
        [
          "vitendawili vya watoto",
          "vitendawili vya sherehe",
          "semi fupi za hekima",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "vitendawili vya watoto",
      ["Tondo ni vitendawili vya watoto — 'Aliwa, yuala; ala, aliwa'."],
    ),
    q1(
      "kckis3-a-fas-06",
      "standard",
      "Methali 'Haba na haba hujaza kibaba' inamaanisha:",
      mcq(
        [
          "kila kitu hujazwa polepole",
          "kila kitu ni haraka",
          "kila kitu ni ngumu",
          "kila kitu ni rahisi",
        ],
        0,
      ),
      "kila kitu hujazwa polepole",
      ["'Haba na haba' ni polepole — kila kitu hujazwa."],
    ),
    q1(
      "kckis3-a-fas-07",
      "standard",
      "Vitendawili 'Nina jicho moja, likitazama chini likiona, likitazama juu haliioni' — jibu ni:",
      mcq(["shimo", "jicho", "nyota", "jua"], 0),
      "shimo",
      ["Shimo lina jicho moja — chini linaona, juu haliioni."],
    ),
    q1(
      "kckis3-a-fas-08",
      "standard",
      "Nyimbo ni:",
      mcq(
        [
          "mashairi yanayoiimbwa",
          "semi fupi za mdomo",
          "maswali ya fumbo",
          "semi fupi za hekima",
        ],
        0,
      ),
      "mashairi yanayoiimbwa",
      ["Nyimbo ni mashairi yanayoiimbwa — harusi, kazi, mapumziko."],
    ),
    bq({
      key: "kckis3-a-fas-09",
      difficulty: "standard",
      prompt: "Tofautisha methali na vitendawili na utofautishe na semi.",
      answer: text([
        "methali=semi za hekima; vitendawili=maswali ya fumbo; semi=hadithi fupi",
        "methali ni hekima, vitendawili ni fumbo, semi ni hadithi",
      ]),
      finalAnswer:
        "Methali ni hekima; vitendawili ni fumbo; semi ni hadithi fupi.",
      steps: [
        ["Fafanua methali", "Semi za hekima.", "B1"],
        [
          "Fafanua vitendawili na semi",
          "Vitendawili=fumbo; semi=hadithi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-a-fas-10",
      "standard",
      "Vitendawili 'Chombo chenye mdomo lakini hakiwezi kusema' — jibu ni:",
      mcq(["mtungi", "mtu", "mti", "nyumba"], 0),
      "mtungi",
      ["Mtungi una mdomo lakini hautengi."],
    ),
    q1(
      "kckis3-a-fas-11",
      "standard",
      "Tondo ni:",
      mcq(
        [
          "vitendawili vya watoto",
          "semi fupi za hekima",
          "hadithi ndefu",
          "riwaya",
        ],
        0,
      ),
      "vitendawili vya watoto",
      ["Tondo ni vitendawili vya watoto."],
    ),
    q1(
      "kckis3-a-fas-12",
      "advanced",
      "Methali 'Pole pole ndicho matelezo' inamaanisha:",
      mcq(
        [
          "kila kitu hufanywa polepole",
          "kila kitu ni haraka",
          "kila kitu ni ngumu",
          "kila kitu ni rahisi",
        ],
        0,
      ),
      "kila kitu hufanywa polepole",
      ["'Pole pole' ni polepole — kila kitu hufanywa polepole."],
    ),
    bq({
      key: "kckis3-a-fas-13",
      difficulty: "advanced",
      prompt:
        "Taja vipengele vitatu vya fasihi simulizi na utoe mfano wa kila moja.",
      answer: text([
        "methali (Haba na haba), vitendawili (Nina jicho moja), nyimbo (nyimbo za harusi)",
        "semi, methali, vitendawili",
      ]),
      finalAnswer: "Methali, vitendawili, nyimbo (na semi).",
      steps: [
        ["Taja vipengele", "Methali, vitendawili, nyimbo.", "B1"],
        [
          "Toa mifano",
          "Haba na haba; Nina jicho moja; nyimbo za harusi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-a-fas-14",
      "foundation",
      "Ngano ni:",
      mcq(
        [
          "hadithi ya kufundisha",
          "maswali ya fumbo",
          "semi fupi za hekima",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "hadithi ya kufundisha",
      ["Ngano ni hadithi ya kufundisha — 'Ngano ya Chura'."],
    ),
    q1(
      "kckis3-a-fas-15",
      "standard",
      "Vitendawili 'Ana miguu minne lakini hawezi kutembea' — jibu ni:",
      mcq(["meza", "mtu", "mti", "nyumba"], 0),
      "meza",
      ["Meza ina miguu minne lakini haiendi."],
    ),
    q1(
      "kckis3-a-fas-16",
      "advanced",
      "Fasihi simulizi hutumika:",
      mcq(
        [
          "kufundisha, kufurahisha, kuhifadhi utamaduni",
          "kufundisha tu",
          "kufurahisha tu",
          "kuhifadhi tu",
        ],
        0,
      ),
      "kufundisha, kufurahisha, kuhifadhi utamaduni",
      ["Fasihi simulizi hutumika kwa mambo matatu."],
    ),
  ],
});

const ufahamuYaKina = makeConcept({
  slug: "ufahamu-ya-kina",
  title: "Ufahamu na maandishi",
  summary:
    "Boresha ufahamu wa kusoma na kuandika: mbinu za ufahamu, ufupisho, muhtasari, uchambuzi wa matini na majibu ya maswali ya KCSE.",
  lesson: {
    objectives: [
      "Kutilewa mbinu za ufahamu wa kina",
      "Kujua ufupisho, muhtasari na uchambuzi wa matini",
      "Kujibu maswali ya KCSE kwa usahihi",
    ],
    explanation: [
      "Ufahamu ni uelewa wa maudhui unayosoma au kusikia. Mbinu za ufahamu wa kina ni: kusoma kwa ufupisho (kusoma kwa haraka na kuelewa), kutafuta wazo kuu (kusoma kwa makini na kutambua wazo kuu), kusoma mara mbili (kusoma kwanza kwa ufupisho, pili kwa kina), na kujibu maswali kwa ushahidi kutoka kwenye maandishi.",
      "Ufupisho ni kufupisha hadithi kwa maneno machache bila kupoteza maana — unahitaji kutumia maneno yako mwenyewe, kufuata mpangilio wa awali na kutotumia maoni. Muhtasari ni ufupisho wa ufahamu — unahitaji kutambua hoja kuu na kuzifupisha. Uchambuzi wa matini ni kuchanganua matini kwa kina — kutambua wahusika, mandhari, mtiririko, maudhui na mtindo.",
      "Majibu ya maswali ya KCSE yanahitaji: kujibu kwa maneno yako mwenyewe, kutumia ushahidi kutoka kwenye maandishi, kutotumia maneno ya matini moja kwa moja, na kujibu kwa ufupi na usahihi. Maswali ya ufahamu yana aina: maswali ya ufahamu (eleza), maswali ya ufupisho (fupisha), maswali ya uchambuzi (changanua).",
      "Ufahamu wa kina pia ni kusoma kwa uelewa — kusoma hadithi, riwaya, tamthilia, ushairi na kujibu maswali kwa usahihi. Kusoma kwa uelewa kunahitaji kusoma kwa makini, kutambua wazo kuu, na kujibu maswali kwa ushahidi.",
    ],
    keyFacts: [
      {
        title: "Mbinu za ufahamu",
        statement: "Kusoma kwa ufupisho, kutafuta wazo kuu, kusoma mara mbili.",
      },
      {
        title: "Ufupisho",
        statement: "Maneno yako, mpangilio wa awali, hakuna maoni.",
      },
      {
        title: "Uchambuzi",
        statement: "Wahusika, mandhari, mtiririko, maudhui, mtindo.",
      },
      {
        title: "Majibu ya KCSE",
        statement: "Maneno yako, ushahidi, ufupi, usahihi.",
      },
    ],
    workedExample: {
      problem: "Taja mbinu mbili za ufahamu wa kina.",
      steps: ["Kusoma kwa ufupisho.", "Kutafuta wazo kuu."],
      answer: "Kusoma kwa ufupisho, kutafuta wazo kuu.",
    },
    commonMistakes: [
      "Kujibu maswali bila ushahidi",
      "Kutumia maneno ya matini moja kwa moja",
      "Kuongeza maoni katika ufupisho",
    ],
    realLifeLink:
      "Ufahamu wa kina ni muhimu katika mitihani na maisha — kusoma kwa uelewa na kuandika kwa usahihi.",
  },
  principles: [
    {
      kind: "principle",
      title: "Ufupisho sahihi",
      statement: "Tumia maneno yako, ufuate mpangilio, usiongeze maoni.",
    },
    {
      kind: "principle",
      title: "Majibu ya KCSE",
      statement: "Maneno yako, ushahidi, ufupi, usahihi.",
    },
  ],
  questions: [
    q1(
      "kckis3-a-ufa-01",
      "foundation",
      "Ufahamu ni:",
      mcq(
        [
          "uelewa wa maudhui",
          "kusoma haraka",
          "kuandika haraka",
          "kuzungumza haraka",
        ],
        0,
      ),
      "uelewa wa maudhui",
      ["Ufahamu ni uelewa wa maudhui unayosoma."],
    ),
    q1(
      "kckis3-a-ufa-02",
      "foundation",
      "Mbinu ya kusoma kwa ufupisho ni:",
      mcq(
        [
          "kusoma kwa haraka na kuelewa",
          "kusoma polepole",
          "kusoma mara nyingi",
          "kusoma kwa sauti",
        ],
        0,
      ),
      "kusoma kwa haraka na kuelewa",
      ["Kusoma kwa ufupisho ni haraka na kuelewa."],
    ),
    q1(
      "kckis3-a-ufa-03",
      "foundation",
      "Wazo kuu ni:",
      mcq(
        [
          "wazo kuu la hadithi",
          "wazo mdogo la hadithi",
          "wazo wa mwandishi",
          "wazo wa msomaji",
        ],
        0,
      ),
      "wazo kuu la hadithi",
      ["Wazo kuu ni wazo kuu la hadithi."],
    ),
    q1(
      "kckis3-a-ufa-04",
      "foundation",
      "Ufupisho ni:",
      mcq(
        [
          "kufupisha hadithi kwa maneno machache",
          "kuongeza hadithi",
          "kubadilisha hadithi",
          "kuandika hadithi",
        ],
        0,
      ),
      "kufupisha hadithi kwa maneno machache",
      ["Ufupisho ni kufupisha bila kupoteza maana."],
    ),
    q1(
      "kckis3-a-ufa-05",
      "foundation",
      "Uchambuzi wa matini ni:",
      mcq(
        [
          "kuchanganua matini kwa kina",
          "kufupisha matini",
          "kuandika matini",
          "kusoma matini",
        ],
        0,
      ),
      "kuchanganua matini kwa kina",
      ["Uchambuzi ni kuchanganua wahusika, mandhari, mtiririko."],
    ),
    q1(
      "kckis3-a-ufa-06",
      "standard",
      "Mbinu ya kusoma mara mbili ni:",
      mcq(
        [
          "kusoma kwanza kwa ufupisho, pili kwa kina",
          "kusoma mara mbili kwa sauti",
          "kusoma mara mbili kwa haraka",
          "kusoma mara mbili kwa polepole",
        ],
        0,
      ),
      "kusoma kwanza kwa ufupisho, pili kwa kina",
      ["Kusoma mara mbili: kwanza ufupisho, pili kina."],
    ),
    q1(
      "kckis3-a-ufa-07",
      "standard",
      "Ufupisho unahitaji:",
      mcq(
        [
          "maneno yako, mpangilio wa awali, hakuna maoni",
          "maneno ya matini, mpangilio mpya, maoni",
          "maneno ya mwandishi, mpangilio wa awali, maoni",
          "maneno yako, mpangilio mpya, maoni",
        ],
        0,
      ),
      "maneno yako, mpangilio wa awali, hakuna maoni",
      ["Ufupisho: maneno yako, mpangilio wa awali, hakuna maoni."],
    ),
    q1(
      "kckis3-a-ufa-08",
      "standard",
      "Uchambuzi wa matini unahitaji:",
      mcq(
        [
          "wahusika, mandhari, mtiririko, maudhui, mtindo",
          "maneno, sentensi, vifungu",
          "kusoma, kuandika, kuzungumza",
          "mwanzo, katikati, mwisho",
        ],
        0,
      ),
      "wahusika, mandhari, mtiririko, maudhui, mtindo",
      ["Uchambuzi: wahusika, mandhari, mtiririko, maudhui, mtindo."],
    ),
    bq({
      key: "kckis3-a-ufa-09",
      difficulty: "standard",
      prompt: "Taja mbinu tatu za ufahamu wa kina na utoe mfano wa kila moja.",
      answer: text([
        "kusoma kwa ufupisho, kutafuta wazo kuu, kusoma mara mbili",
        "ufupisho, wazo kuu, kusoma mara mbili",
      ]),
      finalAnswer: "Kusoma kwa ufupisho, kutafuta wazo kuu, kusoma mara mbili.",
      steps: [
        ["Taja mbinu", "Ufupisho, wazo kuu, mara mbili.", "B1"],
        [
          "Toa mifano",
          "Kusoma haraka; kutambua wazo kuu; kusoma mara mbili.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-a-ufa-10",
      "standard",
      "Majibu ya maswali ya KCSE yanahitaji:",
      mcq(
        [
          "maneno yako, ushahidi, ufupi, usahihi",
          "maneno ya matini, ushahidi, ufupi, usahihi",
          "maneno yako, ushahidi, urefu, usahihi",
          "maneno ya mwandishi, ushahidi, ufupi, usahihi",
        ],
        0,
      ),
      "maneno yako, ushahidi, ufupi, usahihi",
      ["Majibu ya KCSE: maneno yako, ushahidi, ufupi, usahihi."],
    ),
    q1(
      "kckis3-a-ufa-11",
      "standard",
      "Muhtasari ni:",
      mcq(
        [
          "ufupisho wa ufahamu",
          "ufupisho wa hadithi",
          "ufupisho wa riwaya",
          "ufupisho wa tamthilia",
        ],
        0,
      ),
      "ufupisho wa ufahamu",
      ["Muhtasari ni ufupisho wa ufahamu."],
    ),
    q1(
      "kckis3-a-ufa-12",
      "advanced",
      "Uchambuzi wa matini unahitaji kutambua:",
      mcq(
        [
          "wahusika, mandhari, mtiririko, maudhui, mtindo",
          "maneno, sentensi, vifungu",
          "kusoma, kuandika, kuzungumza",
          "mwanzo, katikati, mwisho",
        ],
        0,
      ),
      "wahusika, mandhari, mtiririko, maudhui, mtindo",
      ["Uchambuzi unahitaji vitano vya juu."],
    ),
    bq({
      key: "kckis3-a-ufa-13",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya ufupisho na muhtasari.",
      answer: text([
        "ufupisho=kufupisha hadithi; muhtasari=ufupisho wa ufahamu",
        "ufupisho ni hadithi, muhtasari ni ufahamu",
      ]),
      finalAnswer:
        "Ufupisho ni kufupisha hadithi; muhtasari ni ufupisho wa ufahamu.",
      steps: [
        ["Fafanua ufupisho", "Kufupisha hadithi kwa maneno machache.", "B1"],
        ["Fafanua muhtasari", "Ufupisho wa ufahamu.", "A1"],
      ],
    }),
    q1(
      "kckis3-a-ufa-14",
      "foundation",
      "Kusoma kwa uelewa ni:",
      mcq(
        [
          "kusoma kwa makini na kutambua wazo kuu",
          "kusoma haraka",
          "kusoma polepole",
          "kusoma mara nyingi",
        ],
        0,
      ),
      "kusoma kwa makini na kutambua wazo kuu",
      ["Kusoma kwa uelewa ni makini na kutambua wazo kuu."],
    ),
    q1(
      "kckis3-a-ufa-15",
      "standard",
      "Ushahidi katika majibu ya KCSE ni:",
      mcq(
        [
          "maneno kutoka kwenye matini",
          "maoni ya msomaji",
          "maneno ya mwandishi",
          "maneno ya mwalimu",
        ],
        0,
      ),
      "maneno kutoka kwenye matini",
      ["Ushahidi ni maneno kutoka kwenye matini."],
    ),
    q1(
      "kckis3-a-ufa-16",
      "advanced",
      "Ufahamu wa kina ni:",
      mcq(
        [
          "uelewa wa kina wa maudhui",
          "uelewa wa juu wa maudhui",
          "uelewa wa chini wa maudhui",
          "uelewa wa nje wa maudhui",
        ],
        0,
      ),
      "uelewa wa kina wa maudhui",
      ["Ufahamu wa kina ni uelewa wa kina."],
    ),
  ],
});

export const kcseKisF3ExpandA: StrandSeed[] = [
  {
    slug: "sarufi-ya-kina",
    title: "Sarufi ya kina",
    subStrands: [
      {
        slug: "muundo-dhana-sintaksia",
        title: "Muundo, Dhana na Sintaksia",
        description:
          "Muundo wa nendo, dhana za kisarufi, sintaksia, utendaji na tafsiri.",
        concepts: [muundoWaNendo, dhanaZaKisarufi, sintaksia],
      },
      {
        slug: "utendaji-tafsiri",
        title: "Utendaji na Tafsiri",
        description: "Utendaji wa sentensi na tafsiri ya sarufi.",
        concepts: [utendajiWaSarufi, tafsiriYaSarufi],
      },
    ],
  },
  {
    slug: "fasihi-ya-kina",
    title: "Fasihi ya kina",
    subStrands: [
      {
        slug: "riwaya-tamthilia-ushairi",
        title: "Riwaya, Tamthilia na Ushairi",
        description: "Riwaya na tamthilia za Kiswahili, na ushairi.",
        concepts: [riwayaNaTamthilia, ushairi],
      },
      {
        slug: "fasihi-simulizi",
        title: "Fasihi simulizi",
        description: "Semi, methali, vitendawili, miliva, tondo na nyimbo.",
        concepts: [fasihiSimulizi],
      },
    ],
  },
  {
    slug: "ufahamu-na-maandishi",
    title: "Ufahamu na maandishi",
    subStrands: [
      {
        slug: "ufahamu-ya-kina",
        title: "Ufahamu ya kina",
        description:
          "Mbinu za ufahamu, ufupisho, muhtasari, uchambuzi na majibu.",
        concepts: [ufahamuYaKina],
      },
    ],
  },
];
