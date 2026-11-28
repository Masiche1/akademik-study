import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  img,
  kauliSim,
  makeConcept,
  mcq,
  net,
  ngeliSim,
  passage,
  s,
  sentenceSim,
  table,
  vq,
  flow,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 5, kipengele: Sarufi.
 * Vipengele vidogo: ngeli; vitenzi; maneno. */

/* ------------------------------------------------------------------ */
/* 1. Ngeli ya LI-YA                                                  */
/* ------------------------------------------------------------------ */

const liYaJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya umoja"],
    [
      ["tunda", "matunda", "Tunda langu limeiva."],
      ["jicho", swali ? "?" : "macho", "Jicho langu linauma."],
      ["jiwe", "mawe", "Jiwe lile ni kubwa."],
      ["embe", "maembe", "Embe hili ni tamu."],
      ["yai", "mayai", "Yai limevunjika."],
    ],
    "Nomino za ngeli ya LI-YA",
  );

const liYa = makeConcept({
  slug: "k5-ngeli-li-ya",
  title: "Ngeli ya LI-YA",
  summary:
    "Ngeli ya LI-YA ina nomino kama tunda na jicho. Jifunze wingi wake na jinsi maneno mengine yanavyopatana nayo.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya LI-YA",
      "Kuandika wingi wa nomino za LI-YA",
      "Kupatanisha nomino za LI-YA na vivumishi, vimilikishi na vitenzi",
    ],
    explanation: [
      "Ngeli ni kundi la nomino zinazopata viambishi vinavyofanana katika sentensi. Ngeli ya LI-YA ina nomino nyingi za vitu kama tunda, jicho, jiwe, embe, yai na darasa. Umoja wake hupatana na li- na wingi wake hupatana na ya-.",
      "Wingi wa nomino nyingi za LI-YA huanza na ma-: tunda huwa matunda, embe huwa maembe, darasa huwa madarasa. Nomino zingine hubadilika zaidi: jicho huwa macho, jiwe huwa mawe na yai huwa mayai. Lazima uzikariri nomino hizi.",
      "Upatanisho ni muhimu. Tunasema: Tunda langu zuri limeanguka. Katika wingi tunasema: Matunda yangu mazuri yameanguka. Angalia kwamba kimilikishi hubadilika kutoka langu hadi yangu, kivumishi kutoka zuri hadi mazuri, na kitenzi kutoka li- hadi ya-.",
      "Kumbuka kuwa nomino za watu kama mtoto na mwalimu ziko katika A-WA, si LI-YA. Tumia kichezeo hapa chini kuona jinsi sentensi inavyobadilika kutoka umoja hadi wingi.",
    ],
    keyFacts: [
      { title: "Umoja", statement: "Hupatana na li-: Tunda limeanguka." },
      { title: "Wingi", statement: "Hupatana na ya-: Matunda yameanguka." },
      {
        title: "Wingi wa kawaida",
        statement: "Nomino nyingi huanza na ma-: tunda, matunda.",
      },
      {
        title: "Wingi usio wa kawaida",
        statement: "jicho, macho; jiwe, mawe; yai, mayai.",
      },
    ],
    workedExample: {
      problem: "Andika wingi wa sentensi: “Tunda langu zuri limeanguka.”",
      diagram: ngeliSim("LI-YA", "wingi"),
      steps: [
        "Tunda liko katika LI-YA. Wingi wake ni matunda.",
        "Kimilikishi cha wingi ni yangu, kivumishi ni mazuri na kitenzi huanza na ya-.",
      ],
      answer: "Matunda yangu mazuri yameanguka.",
    },
    commonMistakes: [
      "Kuandika wingi wa jicho kuwa “majicho” badala ya “macho”",
      "Kutumia upatanisho wa ngeli nyingine, kwa mfano “Matunda yangu imeiva”",
      "Kusahau kubadilisha kimilikishi na kitenzi nomino inapokuwa wingi",
    ],
    realLifeLink:
      "Sokoni unaposema “Maembe haya ni matamu” au “Mayai yote yamevunjika”, unatumia ngeli ya LI-YA.",
    diagrams: [
      liYaJedwali(false),
      ngeliSim("LI-YA", "umoja"),
      img(
        LANG_IMG.market,
        "Soko lenye matunda na mboga",
        "Matunda, maembe na mayai sokoni ni nomino za LI-YA.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "LI-YA",
      statement:
        "Ngeli ya LI-YA ina nomino zinazopatana na li- katika umoja na ya- katika wingi.",
    },
    {
      kind: "convention",
      title: "Wingi",
      statement:
        "Nomino nyingi za LI-YA hupata ma- katika wingi; zingine hubadilika kama jicho kuwa macho.",
    },
  ],
  questions: [
    vq({
      key: "kis5-liya-1",
      difficulty: "foundation",
      prompt: "Wingi wa “jiwe” ni upi?",
      answer: mcq(["majiwe", "mawe", "viwe", "miwe"], 1),
      finalAnswer: "mawe",
      steps: [
        s("Jiwe ni nomino ya LI-YA", "Wingi wake si majiwe bali mawe.", "B1"),
      ],
    }),
    vq({
      key: "kis5-liya-2",
      difficulty: "foundation",
      prompt: "Ni nomino ipi iko katika ngeli ya LI-YA?",
      answer: mcq(["kiti", "mtoto", "embe", "mlima"], 2),
      finalAnswer: "embe",
      steps: [
        s(
          "Embe huwa maembe katika wingi",
          "Hupatana na li- na ya-, kwa hiyo ni LI-YA.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-liya-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa wingi gani wa “jicho”?",
      diagram: liYaJedwali(true),
      answer: mcq(["macho", "majicho", "vicho", "micho"], 0),
      finalAnswer: "macho",
      steps: [
        s(
          "Wingi wa jicho ni macho",
          "Ni wingi usio wa kawaida wa LI-YA.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-liya-4",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha nomino ya wingi ya LI-YA. Kitenzi chake huanza na kiambishi kipi?",
      diagram: ngeliSim("LI-YA", "wingi", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["vi-", "li-", "i-", "ya-"], 3),
      finalAnswer: "ya-",
      steps: [s("Wingi wa LI-YA hupatana na ya-", "Matunda yameanguka.", "B1")],
    }),
    vq({
      key: "kis5-liya-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi ina upatanisho sahihi?",
      answer: mcq(
        [
          "Yai yangu imevunjika.",
          "Yai langu limevunjika.",
          "Yai zangu zimevunjika.",
          "Yai wangu amevunjika.",
        ],
        1,
      ),
      finalAnswer: "Yai langu limevunjika.",
      steps: [
        s(
          "Yai ni umoja wa LI-YA",
          "Kimilikishi ni langu na kitenzi huanza na li-.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-liya-6",
      difficulty: "advanced",
      prompt: "Badilisha kuwa wingi: “Jicho langu zuri linauma.”",
      answer: mcq(
        [
          "Majicho yangu mazuri yanauma.",
          "Macho langu zuri linauma.",
          "Macho yangu mazuri yanauma.",
          "Macho yangu mazuri inauma.",
        ],
        2,
      ),
      finalAnswer: "Macho yangu mazuri yanauma.",
      steps: [
        s("Wingi wa jicho ni macho", "Si majicho.", "M1"),
        s(
          "Upatanisho wa wingi: yangu, mazuri, yanauma",
          "Maneno yote hupatana na ya-.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ngeli ya U-I                                                    */
/* ------------------------------------------------------------------ */

const uIJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya umoja"],
    [
      ["mti", "miti", "Mti umeanguka."],
      ["mlima", "milima", "Mlima ule ni mrefu."],
      ["mto", "mito", "Mto umejaa maji."],
      ["mkono", swali ? "?" : "mikono", "Mkono wangu unauma."],
      ["mlango", "milango", "Mlango umefungwa."],
    ],
    "Nomino za ngeli ya U-I",
  );

const uI = makeConcept({
  slug: "k5-ngeli-u-i",
  title: "Ngeli ya U-I",
  summary:
    "Ngeli ya U-I ina nomino kama mti na mlima. Jifunze wingi wake na upatanisho wa maneno.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya U-I",
      "Kuandika wingi wa nomino za U-I",
      "Kutunga sentensi zenye upatanisho sahihi wa U-I",
    ],
    explanation: [
      "Ngeli ya U-I ina nomino za vitu na sehemu za mwili kama mti, mlima, mto, mkono, mguu na mlango. Nomino hizi huanza na m- katika umoja na mi- katika wingi. Umoja hupatana na u- na wingi hupatana na i-.",
      "Kanuni ya wingi ni rahisi: m- hubadilika kuwa mi-. Mti huwa miti, mlima huwa milima, mto huwa mito na mlango huwa milango. Hakuna nomino ya U-I inayobadilika kwa njia ngumu kama jicho kuwa macho.",
      "Tunasema: Mti wetu mrefu umeanguka. Katika wingi tunasema: Miti yetu mirefu imeanguka. Angalia kwamba wetu hubaki, lakini mrefu huwa mirefu na u- huwa i-.",
      "Usichanganye U-I na A-WA. Nomino za watu na wanyama kama mtoto, mwalimu na mbwa ziko katika A-WA hata zikianza na m-. Kama nomino si kiumbe hai na umoja wake huanza na m-, ni U-I.",
    ],
    keyFacts: [
      {
        title: "Umoja",
        statement: "Huanza na m- na hupatana na u-: Mti umeanguka.",
      },
      {
        title: "Wingi",
        statement: "Huanza na mi- na hupatana na i-: Miti imeanguka.",
      },
      { title: "Mifano", statement: "mti, mlima, mto, mkono, mguu, mlango." },
      { title: "Tahadhari", statement: "Mtoto na mwalimu ni A-WA, si U-I." },
    ],
    workedExample: {
      problem: "Andika wingi wa sentensi: “Mlango wetu mkubwa umefungwa.”",
      diagram: ngeliSim("U-I", "wingi", {
        nouns: { umoja: "mlango", wingi: "milango" },
      }),
      steps: [
        "Mlango uko katika U-I. Wingi wake ni milango.",
        "Kivumishi mkubwa huwa mikubwa na kitenzi umefungwa huwa imefungwa.",
      ],
      answer: "Milango yetu mikubwa imefungwa.",
    },
    commonMistakes: [
      "Kuweka nomino ya mtu kama mtoto katika U-I kwa sababu inaanza na m-",
      "Kutumia ya- badala ya i- kwenye kitenzi, kwa mfano “Miti yameanguka”",
      "Kusahau kubadilisha kivumishi kuwa mi- katika wingi",
    ],
    realLifeLink:
      "Unapoeleza kuhusu miti shuleni, mito na milima ya Kenya, unatumia ngeli ya U-I kila siku.",
    diagrams: [
      uIJedwali(false),
      ngeliSim("U-I", "umoja"),
      passage(
        "prose",
        [
          "Katika shule yetu kuna [miti] mingi. Mti mkubwa kuliko yote uko karibu na mlango wa darasa. Wanafunzi hukaa chini ya mti huo wakati wa mapumziko.",
        ],
        { title: "Mti wa shule" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "U-I",
      statement:
        "Ngeli ya U-I ina nomino zisizo viumbe hai zinazopatana na u- katika umoja na i- katika wingi.",
    },
    {
      kind: "convention",
      title: "Wingi",
      statement: "Nomino za U-I hubadilisha m- kuwa mi- katika wingi.",
    },
  ],
  questions: [
    vq({
      key: "kis5-ui-1",
      difficulty: "foundation",
      prompt: "Wingi wa “mlima” ni upi?",
      answer: mcq(["wilima", "milima", "malima", "vilima"], 1),
      finalAnswer: "milima",
      steps: [s("M- hubadilika kuwa mi-", "Mlima huwa milima.", "B1")],
    }),
    vq({
      key: "kis5-ui-2",
      difficulty: "foundation",
      prompt: "Ni nomino ipi iko katika ngeli ya U-I?",
      answer: mcq(["mtoto", "kiti", "mto", "jiwe"], 2),
      finalAnswer: "mto",
      steps: [
        s(
          "Mto si kiumbe hai na huwa mito",
          "Hupatana na u- na i-, kwa hiyo ni U-I.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-ui-3",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha nomino ya umoja ya U-I. Kitenzi chake huanza na kiambishi kipi?",
      diagram: ngeliSim("U-I", "umoja", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["u-", "i-", "ki-", "a-"], 0),
      finalAnswer: "u-",
      steps: [s("Umoja wa U-I hupatana na u-", "Mti umeanguka.", "B1")],
    }),
    vq({
      key: "kis5-ui-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa wingi gani wa “mkono”?",
      diagram: uIJedwali(true),
      answer: mcq(["wakono", "mikono", "makono", "vikono"], 1),
      finalAnswer: "mikono",
      steps: [
        s("Mkono huwa mikono", "M- hubadilika kuwa mi- katika wingi.", "B1"),
      ],
    }),
    vq({
      key: "kis5-ui-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi ina upatanisho sahihi?",
      answer: mcq(
        [
          "Mto wetu mrefu limejaa maji.",
          "Mto wetu mrefu amejaa maji.",
          "Mto wetu mrefu umejaa maji.",
          "Mto wetu mrefu imejaa maji.",
        ],
        2,
      ),
      finalAnswer: "Mto wetu mrefu umejaa maji.",
      steps: [s("Mto ni umoja wa U-I", "Kitenzi huanza na u-: umejaa.", "B1")],
    }),
    vq({
      key: "kis5-ui-6",
      difficulty: "advanced",
      prompt: "Badilisha kuwa wingi: “Mguu wangu mrefu umevunjika.”",
      answer: mcq(
        [
          "Miguu yangu mirefu umevunjika.",
          "Miguu wangu mrefu imevunjika.",
          "Maguu yangu marefu yamevunjika.",
          "Miguu yangu mirefu imevunjika.",
        ],
        3,
      ),
      finalAnswer: "Miguu yangu mirefu imevunjika.",
      steps: [
        s("Wingi wa mguu ni miguu", "Mguu uko katika U-I.", "M1"),
        s(
          "Upatanisho: yangu, mirefu, imevunjika",
          "Wingi wa U-I hupatana na mi- na i-.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Ukanushaji wa nyakati                                           */
/* ------------------------------------------------------------------ */

const ukanushajiJedwali = (swali: boolean) =>
  table(
    ["Wakati", "Uthibitisho", "Ukanushaji"],
    [
      ["Uliopita (-li-)", "Alisoma", "Hakusoma"],
      ["Uliopo (-na-)", "Anasoma", "Hasomi"],
      ["Ujao (-ta-)", "Atasoma", swali ? "?" : "Hatasoma"],
      ["Timilifu (-me-)", "Amesoma", "Hajasoma"],
    ],
    "Ukanushaji wa kitenzi “soma”",
  );

const nafsiHasiJedwali = table(
  ["Nafsi", "Uliopita", "Uliopo", "Ujao"],
  [
    ["Mimi", "Sikucheza", "Sichezi", "Sitacheza"],
    ["Wewe", "Hukucheza", "Huchezi", "Hutacheza"],
    ["Yeye", "Hakucheza", "Hachezi", "Hatacheza"],
    ["Sisi", "Hatukucheza", "Hatuchezi", "Hatutacheza"],
    ["Ninyi", "Hamkucheza", "Hamchezi", "Hamtacheza"],
    ["Wao", "Hawakucheza", "Hawachezi", "Hawatacheza"],
  ],
  "Ukanushaji wa “cheza” kwa nafsi zote",
);

const hatuaZaKukanusha = flow(
  "Kukanusha kitenzi",
  [
    [
      "Tambua wakati",
      "Angalia kama kitenzi kina -li-, -na-, -ta- au -me-.",
      "search",
    ],
    [
      "Chagua nafsi hasi",
      "Mimi huwa si-, wewe hu-, yeye ha-, sisi hatu-, ninyi ham-, wao hawa-.",
      "people",
    ],
    [
      "Weka kiambishi cha wakati hasi",
      "Uliopita hutumia -ku-, ujao hubaki -ta-, timilifu hutumia -ja-. Uliopo hauna kiambishi.",
      "timer",
    ],
    [
      "Maliza kitenzi",
      "Katika wakati uliopo, kiishio a hubadilika kuwa i: hasomi.",
      "check",
    ],
  ],
  { caption: "Hatua nne za kukanusha." },
);

const ukanushaji = makeConcept({
  slug: "k5-ukanushaji",
  title: "Ukanushaji wa nyakati",
  summary:
    "Ukanushaji ni kukataa kwamba kitendo kimefanyika. Jifunze kukanusha nyakati za -li-, -na-, -ta- na -me-.",
  lesson: {
    objectives: [
      "Kukanusha vitenzi katika wakati uliopita, uliopo, ujao na timilifu",
      "Kutumia viambishi vya nafsi vya ukanushaji",
      "Kuandika sentensi hasi zenye makosa machache",
    ],
    explanation: [
      "Sentensi ya uthibitisho husema kitendo kimefanyika, kwa mfano “Wanafunzi walisoma jana”. Sentensi ya ukanushaji husema kitendo hakijafanyika: “Wanafunzi hawakusoma jana”. Kitenzi hubadilika kwa kuongeza viambishi vya ukanushaji.",
      "Kila nafsi ina kiambishi chake cha kukataa: mimi si-, wewe hu-, yeye ha-, sisi hatu-, ninyi ham- na wao hawa-. Kiambishi hiki huchukua nafasi ya kiambishi cha nafsi cha uthibitisho.",
      "Wakati uliopita hutumia -ku-: alisoma huwa hakusoma. Wakati ujao hubaki -ta-: atasoma huwa hatasoma. Wakati timilifu hutumia -ja-: amesoma huwa hajasoma. Wakati uliopo hauna kiambishi cha wakati, na kiishio a hubadilika kuwa i: anasoma huwa hasomi.",
      "Jedwali la nafsi hapa chini linaonyesha ukanushaji wa cheza kwa nafsi zote. Kumbuka kuwa kiambishi cha wakati (-li-, -na-, -me-) hakitumiki tena katika ukanushaji.",
    ],
    keyFacts: [
      {
        title: "Uliopita",
        statement: "Hutumia -ku-: hakusoma, sikusoma, hawakusoma.",
      },
      {
        title: "Uliopo",
        statement: "Kiishio huwa i: hasomi, sisomi, hawasomi.",
      },
      {
        title: "Ujao",
        statement: "Hubaki -ta-: hatasoma, sitasoma, hawatasoma.",
      },
      {
        title: "Timilifu",
        statement: "Hutumia -ja-: hajasoma, sijasoma, hawajasoma.",
      },
    ],
    workedExample: {
      problem: "Kanusha sentensi: “Wanafunzi walifika shuleni jana.”",
      diagram: sentenceSim(["Wanafunzi", "hawakufika", "shuleni", "jana."], {
        hint: "Panga maneno ili kupata sentensi iliyokanushwa.",
      }),
      steps: [
        "Wakati ni uliopita (-li-). Nafsi ni wao (wa-).",
        "Ukanushaji wa wao ni hawa-, na uliopita hutumia -ku-: hawakufika.",
      ],
      answer: "Wanafunzi hawakufika shuleni jana.",
    },
    commonMistakes: [
      "Kusema “hakusomi” badala ya “hasomi” au “hakusoma”",
      "Kuacha -li- katika ukanushaji, kwa mfano “hawalisoma”",
      "Kusahau kubadilisha kiishio kuwa i katika wakati uliopo",
    ],
    realLifeLink:
      "Unapomweleza mwalimu kwa nini hukufanya kazi, kama “Sikuleta kitabu” au “Sijamaliza kazi”, unatumia ukanushaji.",
    diagrams: [ukanushajiJedwali(false), hatuaZaKukanusha, nafsiHasiJedwali],
  },
  principles: [
    {
      kind: "convention",
      title: "Viambishi vya ukanushaji",
      statement:
        "Uliopita hutumia -ku-, ujao hubaki -ta-, timilifu hutumia -ja-, uliopo hubadilisha kiishio kuwa i.",
    },
    {
      kind: "convention",
      title: "Nafsi hasi",
      statement:
        "Si-, hu-, ha-, hatu-, ham- na hawa- hutumika kukanusha nafsi.",
    },
  ],
  questions: [
    vq({
      key: "kis5-ukanushaji-1",
      difficulty: "foundation",
      prompt: "Ukanushaji wa “Nilicheza” ni upi?",
      answer: mcq(["Sichezi", "Sikucheza", "Sitacheza", "Sijacheza"], 1),
      finalAnswer: "Sikucheza",
      steps: [
        s(
          "Ni wakati uliopita na nafsi ni mimi",
          "Si- + -ku- + cheza = sikucheza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-ukanushaji-2",
      difficulty: "foundation",
      prompt: "Ukanushaji wa “Anasoma” ni upi?",
      answer: mcq(["Hasomi", "Hakusoma", "Hatasoma", "Hajasoma"], 0),
      finalAnswer: "Hasomi",
      steps: [
        s(
          "Wakati uliopo hubadilisha kiishio kuwa i",
          "Ha- + som- + -i = hasomi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-ukanushaji-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      diagram: ukanushajiJedwali(true),
      answer: mcq(["Hasomi", "Hakutasoma", "Hajasoma", "Hatasoma"], 3),
      finalAnswer: "Hatasoma",
      steps: [s("Wakati ujao hubaki -ta-", "Atasoma huwa hatasoma.", "B1")],
    }),
    vq({
      key: "kis5-ukanushaji-4",
      difficulty: "standard",
      prompt: "Ukanushaji wa “Tunacheza” ni upi?",
      diagram: nafsiHasiJedwali,
      answer: mcq(
        ["Hatukucheza", "Hatutacheza", "Hatuchezi", "Hatujacheza"],
        2,
      ),
      finalAnswer: "Hatuchezi",
      steps: [
        s(
          "Ni wakati uliopo na nafsi ni sisi",
          "Hatu- + chez- + -i = hatuchezi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-ukanushaji-5",
      difficulty: "standard",
      prompt:
        "Maneno kwenye mchoro yakipangwa vizuri hutengeneza sentensi iliyokanushwa. Mpangilio upi ni sahihi?",
      diagram: sentenceSim(["Wanafunzi", "hawakuja", "shuleni", "jana."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Hawakuja wanafunzi jana shuleni.",
          "Wanafunzi hawakuja shuleni jana.",
          "Jana shuleni wanafunzi hawakuja.",
          "Shuleni jana hawakuja wanafunzi.",
        ],
        1,
      ),
      finalAnswer: "Wanafunzi hawakuja shuleni jana.",
      steps: [
        s(
          "Kiima kinatangulia, kisha kitenzi",
          "Wanafunzi (kiima) hawakuja (kitenzi) shuleni jana.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-ukanushaji-6",
      difficulty: "advanced",
      prompt:
        "Soma mazungumzo. Wanafunzi walijibu kwa ukanushaji wa wakati ujao. Jibu lao lilikuwa lipi?",
      diagram: passage(
        "dialogue",
        [
          "Mwalimu Njeri: Je, mtafika mapema kesho?",
          "Wanafunzi: Hapana, mwalimu.",
        ],
        { title: "Darasani" },
      ),
      answer: mcq(
        [
          "Hatukufika mapema.",
          "Hatufiki mapema.",
          "Hatutafika mapema.",
          "Hatujafika mapema.",
        ],
        2,
      ),
      finalAnswer: "Hatutafika mapema.",
      steps: [
        s(
          "Swali ni la wakati ujao (mtafika)",
          "Jibu linapaswa kuwa la wakati ujao hasi.",
          "M1",
        ),
        s(
          "Nafsi ni sisi na -ta- hubaki",
          "Hatu- + -ta- + fika = hatutafika.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Kauli ya kutendea                                               */
/* ------------------------------------------------------------------ */

const tendeaJedwali = (swali: boolean) =>
  table(
    ["Kitenzi", "Kutendea", "Irabu ya mzizi"],
    [
      ["pika", "pikia", "i"],
      ["soma", "somea", "o"],
      ["andika", "andikia", "i"],
      ["cheza", "chezea", "e"],
      ["funga", swali ? "?" : "fungia", "u"],
      ["leta", "letea", "e"],
    ],
    "Kauli ya kutendea",
  );

const tendea = makeConcept({
  slug: "k5-kauli-tendea",
  title: "Kauli ya kutendea",
  summary:
    "Kauli ya kutendea huonyesha kitendo kimefanywa kwa ajili ya mtu fulani au mahali fulani. Jifunze kuunda pikia na somea.",
  lesson: {
    objectives: [
      "Kueleza maana ya kauli ya kutendea",
      "Kunyambua vitenzi katika kauli ya kutendea",
      "Kutumia vitenzi hivyo katika sentensi",
    ],
    explanation: [
      "Kitenzi kina mzizi na kiishio. Kwa mfano, pika ina mzizi pik- na kiishio -a. Tukiongeza kiambishi kati ya mzizi na kiishio, tunapata kitenzi chenye maana mpya. Hii huitwa mnyambuliko.",
      "Kauli ya kutendea huonyesha kuwa kitendo kimefanywa kwa ajili ya mtu mwingine au mahali fulani. Mama anapika ugali. Mama anampikia mgeni ugali. Katika sentensi ya pili, ugali umepikwa kwa ajili ya mgeni.",
      "Kanuni ya kuunda kauli hii ni kuangalia irabu ya mwisho ya mzizi. Kama ni a, i au u, tunaongeza -i-: pika huwa pikia, funga huwa fungia, andika huwa andikia. Kama ni e au o, tunaongeza -e-: soma huwa somea, cheza huwa chezea, leta huwa letea.",
      "Tumia kichezeo hapa chini kuona jinsi mzizi, kiambishi na kiishio vinavyoungana. Mfano wa sentensi: Baba anamsomea mwanawe hadithi kila usiku.",
    ],
    keyFacts: [
      {
        title: "Maana",
        statement: "Kitendo kimefanywa kwa ajili ya mtu au mahali fulani.",
      },
      {
        title: "Kiambishi -i-",
        statement: "Mzizi wenye a, i au u: pikia, andikia, fungia.",
      },
      {
        title: "Kiambishi -e-",
        statement: "Mzizi wenye e au o: somea, chezea, letea.",
      },
    ],
    workedExample: {
      problem:
        "Nyambua kitenzi “soma” katika kauli ya kutendea na utunge sentensi.",
      diagram: kauliSim("soma", "tendea"),
      steps: [
        "Mzizi wa soma ni som-. Irabu ya mwisho ya mzizi ni o.",
        "Irabu o hupata kiambishi -e-, kwa hiyo som- + -e- + -a = somea.",
        "Sentensi: Baba anamsomea mwanawe hadithi.",
      ],
      answer: "somea: Baba anamsomea mwanawe hadithi.",
    },
    commonMistakes: [
      "Kusema “pikea” badala ya “pikia”, kwa kusahau kanuni ya irabu",
      "Kusema “somia” badala ya “somea”",
      "Kuchanganya kutendea (kwa ajili ya mtu) na kutendwa (kitendo kinafanywa na mtu mwingine)",
    ],
    realLifeLink:
      "Unapoomba “Nisomee hadithi” au kusema “Mama alituwekea chakula”, unatumia kauli ya kutendea.",
    diagrams: [
      tendeaJedwali(false),
      kauliSim("pika", "tendea"),
      kauliSim("cheza", "tendea"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kutendea",
      statement:
        "Kauli ya kutendea huonyesha kitendo kilichofanywa kwa ajili ya mtu au mahali.",
    },
    {
      kind: "convention",
      title: "Kanuni ya irabu",
      statement:
        "Irabu ya mwisho ya mzizi ikiwa e au o, kiambishi ni -e-; vinginevyo ni -i-.",
    },
  ],
  questions: [
    vq({
      key: "kis5-tendea-1",
      difficulty: "foundation",
      prompt: "Kauli ya kutendea ya kitenzi “pika” ni ipi?",
      answer: mcq(["pikea", "pikwa", "pikia", "pikana"], 2),
      finalAnswer: "pikia",
      steps: [s("Mzizi pik- una irabu i", "Irabu i hupata -i-: pikia.", "B1")],
    }),
    vq({
      key: "kis5-tendea-2",
      difficulty: "foundation",
      prompt: "Kauli ya kutendea ya kitenzi “soma” ni ipi?",
      answer: mcq(["somia", "somea", "somwa", "somana"], 1),
      finalAnswer: "somea",
      steps: [s("Mzizi som- una irabu o", "Irabu o hupata -e-: somea.", "B1")],
    }),
    vq({
      key: "kis5-tendea-3",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha kitenzi “lima” katika kauli ya kutendea. Kitenzi hicho ni kipi?",
      diagram: kauliSim("lima", "tendea", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["limwa", "limea", "limana", "limia"], 3),
      finalAnswer: "limia",
      steps: [s("Mzizi lim- una irabu i", "Irabu i hupata -i-: limia.", "B1")],
    }),
    vq({
      key: "kis5-tendea-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kitenzi gani?",
      diagram: tendeaJedwali(true),
      answer: mcq(["fungia", "fungea", "fungwa", "fungana"], 0),
      finalAnswer: "fungia",
      steps: [
        s("Mzizi fung- una irabu u", "Irabu u hupata -i-: fungia.", "B1"),
      ],
    }),
    vq({
      key: "kis5-tendea-5",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha kitenzi “leta” katika kauli ya kutendea. Kiambishi kilichoongezwa ni kipi?",
      diagram: kauliSim("leta", "tendea", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["-i-", "-e-", "-w-", "-an-"], 1),
      finalAnswer: "-e-",
      steps: [s("Mzizi let- una irabu e", "Irabu e hupata -e-: letea.", "B1")],
    }),
    vq({
      key: "kis5-tendea-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi ina kitenzi katika kauli ya kutendea?",
      answer: mcq(
        [
          "Kitabu kilinunuliwa dukani.",
          "Baba alinunua kitabu.",
          "Baba alimnunulia mtoto kitabu.",
          "Kitabu kimenunuka.",
        ],
        2,
      ),
      finalAnswer: "Baba alimnunulia mtoto kitabu.",
      steps: [
        s("Kitenzi “alimnunulia” kina -i-", "Kimeundwa kutoka nunua.", "M1"),
        s(
          "Kitabu kimenunuliwa kwa ajili ya mtoto",
          "Hii ndiyo maana ya kutendea.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Vivumishi vimilikishi                                           */
/* ------------------------------------------------------------------ */

const vimilikishiJedwali = (swali: boolean) =>
  table(
    ["Ngeli", "-angu (mimi)", "-ako (wewe)", "-ake (yeye)"],
    [
      ["A-WA umoja", "mtoto wangu", "mtoto wako", "mtoto wake"],
      ["A-WA wingi", "watoto wangu", "watoto wako", "watoto wake"],
      ["KI-VI umoja", "kitabu changu", "kitabu chako", "kitabu chake"],
      ["KI-VI wingi", "vitabu vyangu", "vitabu vyako", "vitabu vyake"],
      ["LI-YA umoja", "tunda langu", "tunda lako", "tunda lake"],
      [
        "LI-YA wingi",
        "matunda yangu",
        swali ? "?" : "matunda yako",
        "matunda yake",
      ],
      ["U-I umoja", "mti wangu", "mti wako", "mti wake"],
      ["I-ZI wingi", "nyumba zangu", "nyumba zako", "nyumba zake"],
    ],
    "Vivumishi vimilikishi kwa ngeli",
  );

const vimilikishi = makeConcept({
  slug: "k5-vimilikishi",
  title: "Vivumishi vimilikishi: -angu, -ako, -ake",
  summary:
    "Vimilikishi huonyesha nani anamiliki kitu. Jifunze wangu, wako na wake na viambishi vya ngeli.",
  lesson: {
    objectives: [
      "Kutambua vimilikishi -angu, -ako na -ake",
      "Kuchagua kimilikishi kinachopatana na ngeli ya nomino",
      "Kutunga sentensi zenye vimilikishi sahihi",
    ],
    explanation: [
      "Kivumishi kimilikishi ni neno linaloonyesha nani anamiliki kitu. Kinafuata nomino: kitabu changu, kalamu yako, mwalimu wake. Vimilikishi vya umoja ni -angu (mimi), -ako (wewe) na -ake (yeye). Vya wingi ni -etu (sisi), -enu (ninyi) na -ao (wao).",
      "Kimilikishi hubadilika kulingana na ngeli ya nomino, si mmiliki. Kwa mfano, ngeli ya A-WA hutumia wangu, wako na wake. Ngeli ya KI-VI hutumia changu na vyangu. LI-YA hutumia langu na yangu. U-I hutumia wangu na yangu. I-ZI hutumia yangu na zangu.",
      "Tuseme Otieno anaongea kuhusu vitu vyake. Anasema: Mtoto wangu amefika, kitabu changu kimepotea, tunda langu limeiva, mti wangu umeanguka na nyumba yangu ni kubwa. Maneno wangu, changu, langu na yangu yote yanamaanisha “cha mimi”, lakini yanapatana na nomino tofauti.",
      "Angalia jedwali hapa chini na ujaribu kichezeo. Ukijifunza ngeli vizuri, vimilikishi vitakuwa rahisi kwako.",
    ],
    keyFacts: [
      {
        title: "Maana",
        statement: "Vimilikishi huonyesha umiliki: wangu, wako, wake.",
      },
      {
        title: "Upatanisho",
        statement: "Hubadilika kulingana na ngeli ya nomino iliyomilikiwa.",
      },
      {
        title: "Mifano",
        statement: "kitabu changu, tunda lako, miti yake, nyumba zangu.",
      },
      {
        title: "Wingi wa wamiliki",
        statement: "-etu (sisi), -enu (ninyi), -ao (wao): kitabu chetu.",
      },
    ],
    workedExample: {
      problem: "Kamilisha: “Vitabu ___ viko mezani.” (vya yeye)",
      diagram: ngeliSim("KI-VI", "wingi"),
      steps: [
        "Vitabu ni wingi wa KI-VI. Kimilikishi cha KI-VI wingi huanza na vy-.",
        "Kimilikishi cha yeye ni -ake, kwa hiyo vyake.",
      ],
      answer: "Vitabu vyake viko mezani.",
    },
    commonMistakes: [
      "Kutumia “wangu” kwa nomino zote, kwa mfano “kitabu wangu”",
      "Kuchagua kimilikishi kwa kuangalia mmiliki badala ya nomino",
      "Kuchanganya yangu (U-I wingi, LI-YA wingi, I-ZI umoja) na zangu (I-ZI wingi)",
    ],
    realLifeLink:
      "Unapoandika jina lako kwenye vitu vyako, “Kitabu changu” au “Daftari langu”, unatumia vimilikishi.",
    diagrams: [
      vimilikishiJedwali(false),
      ngeliSim("I-ZI", "wingi"),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Vitabu vyetu na madaftari yetu ni vimilikishi katika kitendo.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kimilikishi",
      statement: "Kivumishi kimilikishi huonyesha nani anamiliki kitu.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kimilikishi hupata kiambishi cha ngeli ya nomino: kitabu changu, tunda langu, nyumba yangu.",
    },
  ],
  questions: [
    vq({
      key: "kis5-vimilikishi-1",
      difficulty: "foundation",
      prompt: "Kamilisha: “Kitabu ___ kiko mezani.” (cha mimi)",
      answer: mcq(["wangu", "changu", "langu", "yangu"], 1),
      finalAnswer: "changu",
      steps: [
        s(
          "Kitabu kiko katika KI-VI",
          "Kimilikishi cha KI-VI umoja ni changu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vimilikishi-2",
      difficulty: "foundation",
      prompt: "Kamilisha: “Mtoto ___ anacheza.” (wa yeye)",
      answer: mcq(["chake", "yake", "wake", "lake"], 2),
      finalAnswer: "wake",
      steps: [
        s(
          "Mtoto yuko katika A-WA",
          "Kimilikishi cha A-WA umoja ni wake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vimilikishi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa maneno gani?",
      diagram: vimilikishiJedwali(true),
      answer: mcq(
        ["matunda lako", "matunda wako", "matunda zako", "matunda yako"],
        3,
      ),
      finalAnswer: "matunda yako",
      steps: [
        s(
          "Matunda ni wingi wa LI-YA",
          "Kimilikishi cha wewe katika LI-YA wingi ni yako.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vimilikishi-4",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha nomino ya wingi ya I-ZI. Kimilikishi chake cha “mimi” ni kipi?",
      diagram: ngeliSim("I-ZI", "wingi", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["yangu", "zangu", "vyangu", "wangu"], 1),
      finalAnswer: "zangu",
      steps: [s("Wingi wa I-ZI hupatana na z-", "Nyumba zangu.", "B1")],
    }),
    vq({
      key: "kis5-vimilikishi-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi iko sahihi?",
      answer: mcq(
        [
          "Vitabu yake viko mezani.",
          "Vitabu zake viko mezani.",
          "Vitabu vyake viko mezani.",
          "Vitabu wake viko mezani.",
        ],
        2,
      ),
      finalAnswer: "Vitabu vyake viko mezani.",
      steps: [s("Vitabu ni wingi wa KI-VI", "Kimilikishi ni vyake.", "B1")],
    }),
    vq({
      key: "kis5-vimilikishi-6",
      difficulty: "advanced",
      prompt:
        "Soma mazungumzo. Kamilisha jibu la Achieng: “Baiskeli ___ ni ile ya buluu.”",
      diagram: passage(
        "dialogue",
        [
          "Otieno: Hii ni baiskeli yako, Achieng?",
          "Achieng: Hapana, baiskeli ___ ni ile ya buluu.",
        ],
        { title: "Uwanjani" },
      ),
      answer: mcq(["wangu", "yangu", "changu", "langu"], 1),
      finalAnswer: "yangu",
      steps: [
        s("Baiskeli ni nomino ya I-ZI umoja", "Hupatana na y-.", "M1"),
        s(
          "Achieng anazungumzia kitu chake mwenyewe",
          "Kwa hiyo kimilikishi ni yangu.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Viunganishi                                                     */
/* ------------------------------------------------------------------ */

const viunganishiJedwali = (swali: boolean) =>
  table(
    ["Kiunganishi", "Kazi", "Mfano"],
    [
      ["na", "Huongeza jambo kwa jingine", "Mama alinunua sukari na chumvi."],
      [
        "lakini",
        "Huonyesha jambo lililo kinyume",
        "Napenda chai lakini sipendi kahawa.",
      ],
      [
        swali ? "?" : "kwa sababu",
        "Hutoa sababu",
        "Nilibaki nyumbani kwa sababu mvua ilinyesha.",
      ],
      ["au", "Huonyesha chaguo", "Utakunywa maji au maziwa?"],
    ],
    "Viunganishi vya kawaida",
  );

const mtiWaViunganishi = net(
  "Kuchagua kiunganishi",
  [
    ["start", "Sentensi mbili", 0.5, 0, "search"],
    ["d1", "Mambo yanaongezeka?", 0.5, 0.22, "search", "decision"],
    ["na", "na", 0.12, 0.5, "check", "result"],
    ["d2", "Mambo yanapingana?", 0.62, 0.5, "search", "decision"],
    ["lakini", "lakini", 0.3, 1, "warning", "result"],
    ["d3", "Kuna sababu?", 0.82, 0.74, "search", "decision"],
    ["sababu", "kwa sababu", 0.64, 1, "bulb", "result"],
    ["au", "au", 0.94, 1, "layers", "result"],
  ],
  [
    ["start", "d1"],
    ["d1", "na", "Ndiyo"],
    ["d1", "d2", "Hapana"],
    ["d2", "lakini", "Ndiyo"],
    ["d2", "d3", "Hapana"],
    ["d3", "sababu", "Ndiyo"],
    ["d3", "au", "Hapana"],
  ],
  [
    [
      "Anza na sentensi mbili",
      "Jiulize jinsi sentensi hizo zinavyohusiana.",
      "search",
    ],
    ["Zinaongezeka", "Tumia na: Juma na Wanjiru wanacheza.", "check"],
    [
      "Zinapingana",
      "Tumia lakini: Nilitaka kucheza lakini mvua ilinyesha.",
      "warning",
    ],
    [
      "Ya kwanza ni sababu",
      "Tumia kwa sababu: Nilichelewa kwa sababu basi liliharibika.",
      "bulb",
    ],
  ],
  { aspect: 0.85, caption: "Anza juu na ufuate majibu ya ndiyo au hapana." },
);

const viunganishi = makeConcept({
  slug: "k5-viunganishi",
  title: "Viunganishi: na, lakini, kwa sababu",
  summary:
    "Viunganishi huunganisha maneno au sentensi. Jifunze kutumia na, lakini na kwa sababu.",
  lesson: {
    objectives: [
      "Kueleza kazi ya kiunganishi",
      "Kutumia na, lakini na kwa sababu kuunganisha sentensi",
      "Kuchagua kiunganishi kinachofaa kwa maana ya sentensi",
    ],
    explanation: [
      "Kiunganishi ni neno linalounganisha maneno, vishazi au sentensi. Bila viunganishi, tungeandika sentensi fupi fupi zisizohusiana. Viunganishi hufanya maandishi yaeleweke vizuri na kusomeka kwa urahisi.",
      "Kiunganishi “na” huongeza jambo kwa jingine: Wanjiru na Otieno wanacheza. Kiunganishi “lakini” huonyesha jambo lililo kinyume na lile la kwanza: Napenda mpira lakini sipendi kuogelea. Kiunganishi “kwa sababu” hutoa sababu: Tulibaki nyumbani kwa sababu mvua ilikuwa inanyesha.",
      "Kuna pia kiunganishi “au”, kinachoonyesha chaguo: Utakula wali au ugali? Mti wa maamuzi hapa chini unakusaidia kuchagua kiunganishi kinachofaa kulingana na uhusiano wa sentensi mbili.",
      "Hakikisha maana ya sentensi mpya inaeleweka. Kusema “Nilikula sana kwa sababu nilikuwa na njaa” ni sahihi. Lakini kusema “Nilikula sana kwa sababu nilishiba” hakuna mantiki. Soma sentensi kwa makini kabla ya kuchagua kiunganishi.",
    ],
    keyFacts: [
      { title: "na", statement: "Huongeza jambo kwa jingine." },
      { title: "lakini", statement: "Huonyesha jambo lililo kinyume." },
      { title: "kwa sababu", statement: "Hutoa sababu ya jambo." },
      { title: "au", statement: "Huonyesha chaguo kati ya mambo mawili." },
    ],
    workedExample: {
      problem: "Unganisha sentensi: “Atieno anapenda mpira. Hapendi kuogelea.”",
      diagram: sentenceSim(
        ["Atieno", "anapenda", "mpira", "lakini", "hapendi", "kuogelea."],
        { hint: "Panga maneno ili kupata sentensi moja yenye kiunganishi." },
      ),
      steps: [
        "Sentensi mbili zinapingana: anapenda mpira lakini hapendi kuogelea.",
        "Kiunganishi kinachoonyesha kinyume ni “lakini”.",
      ],
      answer: "Atieno anapenda mpira lakini hapendi kuogelea.",
    },
    commonMistakes: [
      "Kutumia “na” wakati sentensi zinapingana, kwa mfano “Napenda chai na sipendi kahawa”",
      "Kuandika “kwasababu” kwa pamoja badala ya “kwa sababu”",
      "Kutumia “kwa sababu” bila sababu halisi",
    ],
    realLifeLink:
      "Unapomweleza mwalimu kwa nini umechelewa, “Nilichelewa kwa sababu basi liliharibika”, unatumia kiunganishi.",
    diagrams: [viunganishiJedwali(false), mtiWaViunganishi],
  },
  principles: [
    {
      kind: "definition",
      title: "Kiunganishi",
      statement:
        "Kiunganishi ni neno linalounganisha maneno, vishazi au sentensi.",
    },
    {
      kind: "convention",
      title: "Matumizi",
      statement:
        "Na huongeza, lakini hupinga, kwa sababu hutoa sababu, au huonyesha chaguo.",
    },
  ],
  questions: [
    vq({
      key: "kis5-viunganishi-1",
      difficulty: "foundation",
      prompt: "Kamilisha: “Mama alinunua sukari ___ chumvi.”",
      answer: mcq(["lakini", "kwa sababu", "au", "na"], 3),
      finalAnswer: "na",
      steps: [
        s("Vitu viwili vinaongezeka", "Kiunganishi cha kuongeza ni na.", "B1"),
      ],
    }),
    vq({
      key: "kis5-viunganishi-2",
      difficulty: "foundation",
      prompt: "Kamilisha: “Napenda chai ___ sipendi kahawa.”",
      answer: mcq(["na", "kwa sababu", "lakini", "pia"], 2),
      finalAnswer: "lakini",
      steps: [
        s(
          "Mambo mawili yanapingana",
          "Kiunganishi cha kinyume ni lakini.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-viunganishi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kiunganishi gani?",
      diagram: viunganishiJedwali(true),
      answer: mcq(["kwa sababu", "na", "lakini", "au"], 0),
      finalAnswer: "kwa sababu",
      steps: [
        s(
          "Kazi ni kutoa sababu",
          "Kiunganishi cha sababu ni kwa sababu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-viunganishi-4",
      difficulty: "standard",
      prompt:
        "Maneno kwenye mchoro yakipangwa vizuri hutengeneza sentensi moja. Mpangilio upi ni sahihi?",
      diagram: sentenceSim(
        ["Tulibaki", "nyumbani", "kwa sababu", "mvua", "ilikuwa", "inanyesha."],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Mvua ilikuwa inanyesha tulibaki nyumbani kwa sababu.",
          "Tulibaki nyumbani kwa sababu mvua ilikuwa inanyesha.",
          "Kwa sababu tulibaki nyumbani mvua inanyesha ilikuwa.",
          "Nyumbani tulibaki mvua kwa sababu ilikuwa inanyesha.",
        ],
        1,
      ),
      finalAnswer: "Tulibaki nyumbani kwa sababu mvua ilikuwa inanyesha.",
      steps: [
        s(
          "Tendo kwanza, kisha sababu",
          "Kiunganishi kwa sababu hufuata tendo na kutangulia sababu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-viunganishi-5",
      difficulty: "standard",
      prompt: "Soma kifungu. Kiunganishi kilichoangaziwa kinaonyesha nini?",
      diagram: passage(
        "prose",
        [
          "Amani hakwenda sokoni [kwa sababu] alikuwa mgonjwa. Alilala nyumbani na mama yake alimletea chai.",
        ],
        { title: "Amani" },
      ),
      answer: mcq(["Sababu", "Kinyume", "Kuongeza", "Chaguo"], 0),
      finalAnswer: "Sababu",
      steps: [
        s(
          "Alikuwa mgonjwa ndiyo sababu ya kutokwenda sokoni",
          "Kwa sababu hutoa sababu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-viunganishi-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi imetumia kiunganishi kwa mantiki sahihi?",
      diagram: mtiWaViunganishi,
      answer: mcq(
        [
          "Alikuwa na njaa kwa sababu alikula mkate mwingi.",
          "Alikuwa na njaa lakini hakula chakula cha asubuhi.",
          "Alikuwa na njaa lakini kwa sababu alikula mkate.",
          "Alikuwa na njaa kwa sababu hakula chakula cha asubuhi.",
        ],
        3,
      ),
      finalAnswer: "Alikuwa na njaa kwa sababu hakula chakula cha asubuhi.",
      steps: [
        s(
          "Njaa inatokana na kutokula",
          "Kutokula chakula ni sababu ya njaa.",
          "M1",
        ),
        s(
          "Kwa sababu hutoa sababu",
          "Sentensi nyingine hazina mantiki au sarufi.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const sarufi5: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "ngeli",
      title: "Ngeli",
      description:
        "Ngeli ya LI-YA na ngeli ya U-I pamoja na upatanisho wa maneno.",
      concepts: [liYa, uI],
    },
    {
      slug: "vitenzi",
      title: "Vitenzi",
      description: "Ukanushaji wa nyakati na kauli ya kutendea.",
      concepts: [ukanushaji, tendea],
    },
    {
      slug: "maneno",
      title: "Maneno",
      description:
        "Vivumishi vimilikishi na viunganishi vya na, lakini na kwa sababu.",
      concepts: [vimilikishi, viunganishi],
    },
  ],
};
