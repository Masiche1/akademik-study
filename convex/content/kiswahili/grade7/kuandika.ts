import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 7, kipengele: Kuandika.
 * Vipengele vidogo: uandishi wa kiuamilifu; insha za kubuni. */

/* ------------------------------------------------------------------ */
/* 1. Viakifishi                                                      */
/* ------------------------------------------------------------------ */

const viakifishiJedwali = (swali: boolean) =>
  table(
    ["Kiakifishi", "Jina", "Matumizi", "Mfano"],
    [
      [".", "Nukta", "Hukomesha sentensi ya kauli", "Juma anasoma kitabu."],
      [
        ",",
        "Mkato",
        "Hutenganisha vitu katika orodha na hutenga sehemu za sentensi",
        "Nilinunua mayai, maziwa na mkate.",
      ],
      [
        "?",
        swali ? "?" : "Alama ya kuuliza",
        "Humalizia swali",
        "Unaenda wapi?",
      ],
      [
        "!",
        "Alama ya mshangao",
        "Huonyesha mshangao, hisia kali au amri kali",
        "Hongera sana!",
      ],
      [
        ":",
        "Koloni",
        "Huanzisha orodha au maelezo",
        "Nilinunua vitu hivi: sukari, unga na chumvi.",
      ],
      [
        "“ ”",
        "Alama za usemi",
        "Hunukuu maneno ya msemaji",
        "“Karibu,” alisema Mama.",
      ],
    ],
    "Viakifishi muhimu",
  );

const viakifishi = makeConcept({
  slug: "k7-viakifishi",
  title: "Viakifishi",
  summary:
    "Viakifishi ni alama za uandishi zinazotusaidia kusoma na kuelewa maandishi. Jifunze majina na matumizi yake.",
  lesson: {
    objectives: [
      "Kutaja viakifishi muhimu na majina yake",
      "Kueleza matumizi ya kila kiakifishi",
      "Kuandika sentensi zenye viakifishi sahihi na herufi kubwa mahali pake",
    ],
    explanation: [
      "Viakifishi ni alama zinazotumika katika uandishi ili kuonyesha mapumziko, hisia na maana. Bila viakifishi, sentensi inaweza kuwa vigumu kuelewa. Kwa mfano, “Mama njoo tule” na “Mama, njoo tule” zina maana tofauti: ya kwanza ni kama mama anaalikwa kula na ya pili ni kumwita mama.",
      "Nukta (.) hukomesha sentensi ya kauli: Wanjiru alienda sokoni. Alama ya kuuliza (?) humalizia swali: Ulifika lini? Alama ya mshangao (!) hutumika kuonyesha mshangao, furaha au hofu: Safi sana! Mkato (,) hutenganisha vitu katika orodha na hutenga sehemu za sentensi: Sokoni nilinunua nyanya, vitunguu, sukuma wiki na mchicha.",
      "Koloni (:) huanzisha orodha au maelezo: Nilibeba vitu hivi: kitabu, kalamu na daftari. Alama za usemi (“ ”) huweka maneno ya msemaji: “Karibu nyumbani,” alisema nyanya. Kimstari kifupi (-) hutumika kuunganisha maneno au sehemu za neno, na mabano ( ) huweka maelezo ya ziada.",
      "Herufi kubwa hutumika mwanzoni mwa sentensi, katika nomino za pekee (Kenya, Wambui, Mto Tana), na baada ya nukta. Kosa la kawaida ni kusahau nukta mwisho wa sentensi au kutumia alama ya mshangao kupita kiasi. Soma tena kila sentensi yako ili kuangalia viakifishi.",
    ],
    keyFacts: [
      {
        title: "Nukta na alama ya kuuliza",
        statement: "Nukta humaliza kauli; alama ya kuuliza (?) humaliza swali.",
      },
      {
        title: "Mkato",
        statement: "Hutenganisha vitu kwenye orodha: mayai, maziwa na mkate.",
      },
      {
        title: "Alama za usemi",
        statement: "Huweka maneno ya msemaji: “Hodi!” alisema mgeni.",
      },
      {
        title: "Herufi kubwa",
        statement: "Mwanzoni mwa sentensi na katika nomino za pekee.",
      },
    ],
    workedExample: {
      problem: "Weka viakifishi sahihi: wanjiru umefika lini aliuliza mwalimu",
      diagram: sentenceSim(
        ["“Wanjiru,", "umefika", "lini?”", "aliuliza", "mwalimu."],
        { hint: "Panga maneno kwa mpangilio sahihi." },
      ),
      steps: [
        "Maneno ya mwalimu yako ndani ya alama za usemi, kwa hiyo tunaanza na “.",
        "Jina Wanjiru ni nomino ya pekee, kwa hiyo linaanza na herufi kubwa na kufuatwa na mkato.",
        "Maneno ya mwalimu ni swali, kwa hiyo yanaisha na ?, kisha alama ya usemi ”.",
        "Sentensi nzima inaisha na nukta.",
      ],
      answer: "“Wanjiru, umefika lini?” aliuliza mwalimu.",
    },
    commonMistakes: [
      "Kusahau nukta mwishoni mwa sentensi",
      "Kutumia nukta badala ya alama ya kuuliza mwishoni mwa swali",
      "Kuandika nomino za pekee, kama Mombasa, kwa herufi ndogo",
    ],
    realLifeLink:
      "Unapotuma ujumbe, kuandika barua au kujibu mtihani, viakifishi vinakusaidia kueleweka bila kuchanganya msomaji.",
    diagrams: [
      viakifishiJedwali(false),
      img(
        LANG_IMG.library,
        "Wanafunzi wakisoma maktabani",
        "Kusoma kwa makini huanza na viakifishi sahihi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Viakifishi",
      statement:
        "Viakifishi ni alama za uandishi zinazoonyesha mapumziko, hisia na maana.",
    },
    {
      kind: "convention",
      title: "Herufi kubwa",
      statement:
        "Herufi kubwa hutumika mwanzoni mwa sentensi na katika nomino za pekee.",
    },
  ],
  questions: [
    vq({
      key: "kis7-viakifishi-1",
      difficulty: "foundation",
      prompt: "Kiakifishi gani humalizia swali?",
      answer: mcq(
        ["Nukta (.)", "Alama ya kuuliza (?)", "Mkato (,)", "Koloni (:)"],
        1,
      ),
      finalAnswer: "Alama ya kuuliza (?)",
      steps: [
        s(
          "Swali humalizwa kwa alama ya kuuliza",
          "Ni kiakifishi maalum cha maswali.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-viakifishi-2",
      difficulty: "foundation",
      prompt: "Andika jina la kiakifishi hiki: ( . )",
      answer: text(["nukta", "Nukta", "nukta.", "kituo"]),
      finalAnswer: "Nukta",
      steps: [
        s("Nukta", "Ni kiakifishi kinachokomesha sentensi ya kauli.", "B1"),
      ],
    }),
    vq({
      key: "kis7-viakifishi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa jina gani la kiakifishi (?)?",
      diagram: viakifishiJedwali(true),
      answer: mcq(
        ["Nukta", "Alama ya kuuliza", "Mkato", "Alama ya mshangao"],
        1,
      ),
      finalAnswer: "Alama ya kuuliza",
      steps: [
        s(
          "Mfano “Unaenda wapi?” ni swali",
          "Kiakifishi ni alama ya kuuliza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-viakifishi-4",
      difficulty: "standard",
      prompt: "Ni sentensi ipi imeandikwa kwa viakifishi sahihi?",
      answer: mcq(
        [
          "“Karibu nyumbani” alisema nyanya.",
          "“Karibu nyumbani,” alisema nyanya.",
          "Karibu nyumbani, alisema nyanya",
          "“Karibu nyumbani” alisema, nyanya",
        ],
        1,
      ),
      finalAnswer: "“Karibu nyumbani,” alisema nyanya.",
      steps: [
        s(
          "Maneno ya msemaji yamo ndani ya alama za usemi na mkato",
          "Sentensi inaisha na nukta.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-viakifishi-5",
      difficulty: "standard",
      prompt:
        "Maneno kwenye mchoro yakipangwa vizuri hutengeneza sentensi yenye mkato katika orodha. Ni mpangilio upi ulio sahihi?",
      diagram: sentenceSim(
        ["Sokoni", "nilinunua", "nyanya,", "vitunguu", "na", "mchicha."],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Nilinunua sokoni nyanya, vitunguu na mchicha.",
          "Sokoni nilinunua nyanya, vitunguu na mchicha.",
          "Nyanya, vitunguu na sokoni nilinunua mchicha.",
          "Sokoni na nilinunua nyanya, vitunguu mchicha.",
        ],
        1,
      ),
      finalAnswer: "Sokoni nilinunua nyanya, vitunguu na mchicha.",
      steps: [
        s(
          "Kielezi, kitenzi, kisha orodha yenye mkato",
          "Sentensi inaanza kwa herufi kubwa na inaisha kwa nukta.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-viakifishi-6",
      difficulty: "advanced",
      prompt:
        "Soma ujumbe huu. Ni kosa lipi la viakifishi liko katika sentensi ya mwisho?",
      diagram: passage(
        "dialogue",
        [
          "Otieno: Je, utakuja sokoni kesho.",
          "Akinyi: Nitakuja, lakini nitaondoka mapema.",
          "Otieno: Safi sana",
        ],
        { title: "Mazungumzo ya Otieno na Akinyi" },
      ),
      answer: mcq(
        [
          "Swali la Otieno linapaswa kuisha na alama ya kuuliza, na “Safi sana” inapaswa kuisha na alama ya mshangao",
          "Hakuna kosa lolote",
          "Akinyi alipaswa kutumia koloni",
          "Majina ya wasemaji yanapaswa kuandikwa kwa herufi ndogo",
        ],
        0,
      ),
      finalAnswer:
        "Swali linapaswa kuisha na alama ya kuuliza, na “Safi sana” inapaswa kuisha na alama ya mshangao.",
      steps: [
        s(
          "Je, utakuja sokoni kesho? ni swali",
          "Linahitaji alama ya kuuliza, si nukta.",
          "M1",
        ),
        s("Safi sana! huonyesha furaha", "Linahitaji alama ya mshangao.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Barua ya kirafiki ya mwaliko na baruapepe                       */
/* ------------------------------------------------------------------ */

const barua = (swali: boolean) =>
  passage(
    "letter",
    [
      "S.L.P. 120,\nKISUMU.\n12 Novemba 2026",
      "Mpendwa Akinyi,",
      "Salamu nyingi kutoka Kisumu. Natumaini u mzima na familia yako. Mimi na wazazi wangu hatujambo.",
      "Ninakuandikia kukualika kwenye sherehe ya kuzaliwa kwangu itakayofanyika Jumamosi, tarehe 28 Novemba 2026, nyumbani kwetu Milimani, kuanzia saa nane mchana. Tutakula, kucheza na kusimulia hadithi.",
      swali
        ? "Tunatumaini utakuja kufurahi pamoja nasi."
        : "Tafadhali nijulishe kama utaweza kuja ili tujue idadi ya wageni. Wazazi wangu wanakusalimu sana.",
      "Rafiki yako mpenzi,\nWanjiru",
    ],
    { title: "Barua ya kirafiki ya mwaliko" },
  );

const baruapepe = passage(
  "letter",
  [
    "Kwa: akinyi@mfano.co.ke\nKutoka: wanjiru@mfano.co.ke\nKichwa: Mwaliko wa sherehe ya kuzaliwa",
    "Mpendwa Akinyi,",
    "Hujambo? Nakualika kwenye sherehe yangu ya kuzaliwa Jumamosi, tarehe 28 Novemba, saa nane mchana, nyumbani kwetu Milimani, Kisumu. Tafadhali nijibu kabla ya Ijumaa.",
    "Rafiki yako,\nWanjiru",
  ],
  { title: "Baruapepe ya mwaliko" },
);

const sehemuZaBarua = (swali: boolean) =>
  flow(
    "Sehemu za barua ya kirafiki kwa mpangilio",
    [
      [
        "Anwani na tarehe",
        "Anwani ya mwandishi na tarehe huandikwa upande wa kulia juu.",
        "house",
      ],
      [
        "Salamu",
        "Mpendwa, Hujambo, au jina la rafiki, ikifuatwa na mkato.",
        "heart",
      ],
      ["Utangulizi", "Salamu na kuuliza hali ya mpokeaji.", "people"],
      swali
        ? ["?"]
        : [
            "Kiini cha barua",
            "Habari kuu au mwaliko: nini, lini, wapi na saa ngapi.",
            "box",
          ],
      [
        "Hitimisho",
        "Sentensi ya kumalizia, kama kuomba jibu au kutuma salamu.",
        "check",
      ],
      [
        "Kimalizio na jina",
        "Rafiki yako mpenzi, ikifuatwa na jina la mwandishi.",
        "hand",
      ],
    ],
    { caption: "Barua ya kirafiki ina sehemu hizi sita." },
  );

const barua2 = makeConcept({
  slug: "k7-barua-ya-mwaliko-na-baruapepe",
  title: "Barua ya kirafiki ya mwaliko na baruapepe",
  summary:
    "Barua ya kirafiki hualika au huwasiliana na rafiki. Jifunze muundo wa barua na jinsi baruapepe inavyotofautiana.",
  lesson: {
    objectives: [
      "Kutaja sehemu za barua ya kirafiki ya mwaliko",
      "Kuandika barua ya kirafiki yenye taarifa kamili",
      "Kuandika baruapepe fupi na kutambua tofauti zake na barua ya kawaida",
    ],
    explanation: [
      "Barua ya kirafiki huandikwa kwa rafiki, jamaa au mtu unayemfahamu vizuri. Lugha yake ni rafiki lakini yenye adabu na sahihi. Barua ya mwaliko humwalika mtu kwenye tukio kama sherehe, harusi au mkutano. Lazima ieleze tukio ni nini, lini, wapi na saa ngapi.",
      "Barua ya kirafiki ina sehemu hizi: anwani ya mwandishi na tarehe (juu kulia), salamu (Mpendwa Akinyi,), utangulizi, kiini cha barua, hitimisho na kimalizio kilicho na jina la mwandishi (Rafiki yako mpenzi, Wanjiru). Katika barua ya mwaliko, kiini ndicho kinachotaja tukio, tarehe, mahali na saa.",
      "Baruapepe (barua pepe) ni barua inayotumwa kwa njia ya kielektroniki. Ina anwani ya mpokeaji (Kwa), anwani ya mtumaji (Kutoka) na kichwa cha habari kinachoeleza ujumbe kwa ufupi. Baruapepe huwa fupi, na haihitaji anwani ya posta wala tarehe, kwa sababu mfumo huweka tarehe yenyewe.",
      "Katika barua zote mbili, tumia viakifishi sahihi na herufi kubwa katika majina ya watu na mahali. Mwishoni, kumbuka kuomba jibu ili mwandishi ajue nani atakuja. Soma tena barua yako kabla ya kuituma.",
    ],
    keyFacts: [
      {
        title: "Sehemu za barua",
        statement:
          "Anwani na tarehe, salamu, utangulizi, kiini, hitimisho, kimalizio na jina.",
      },
      {
        title: "Barua ya mwaliko",
        statement: "Lazima itaje tukio, tarehe, mahali na saa.",
      },
      {
        title: "Baruapepe",
        statement:
          "Ina Kwa, Kutoka na Kichwa; ni fupi na haina anwani ya posta.",
      },
    ],
    workedExample: {
      problem: "Barua ya kirafiki ya mwaliko ina kiini gani?",
      diagram: barua(false),
      steps: [
        "Tafuta sehemu inayotaja tukio: sherehe ya kuzaliwa.",
        "Tafuta tarehe, mahali na saa: Jumamosi, 28 Novemba 2026, nyumbani Milimani, saa nane mchana.",
      ],
      answer:
        "Kiini cha barua ni aya inayotaja sherehe, tarehe, mahali na saa.",
    },
    commonMistakes: [
      "Kusahau kutaja tarehe, mahali au saa ya tukio katika barua ya mwaliko",
      "Kuweka anwani ya mpokeaji badala ya mwandishi upande wa kulia juu",
      "Kuacha kichwa cha habari katika baruapepe",
    ],
    realLifeLink:
      "Unaweza kumwalika rafiki kwenye sherehe ya shule au nyumbani kwa barua au baruapepe, na kumwomba ajibu ili ujiandae.",
    diagrams: [barua(false), sehemuZaBarua(false), baruapepe],
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua",
      statement:
        "Barua ya kirafiki ina anwani na tarehe, salamu, utangulizi, kiini, hitimisho na kimalizio.",
    },
    {
      kind: "principle",
      title: "Mwaliko kamili",
      statement: "Mwaliko huwa kamili ukitaja tukio, tarehe, mahali na saa.",
    },
  ],
  questions: [
    vq({
      key: "kis7-barua-1",
      difficulty: "foundation",
      prompt: "Barua ya kirafiki huandikwa kwa nani?",
      answer: mcq(
        ["Mkurugenzi usiyemfahamu", "Rafiki au jamaa", "Waziri", "Gazeti"],
        1,
      ),
      finalAnswer: "Rafiki au jamaa",
      steps: [
        s(
          "Barua ya kirafiki huandikwa kwa mtu unayemfahamu vizuri",
          "Rafiki na jamaa ni mfano.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-barua-2",
      difficulty: "foundation",
      prompt: "Katika baruapepe, “Kichwa” kinaonyesha nini?",
      diagram: baruapepe,
      answer: mcq(
        ["Jina la mpokeaji", "Ujumbe kwa ufupi", "Tarehe", "Anwani ya posta"],
        1,
      ),
      finalAnswer: "Ujumbe kwa ufupi",
      steps: [
        s(
          "Kichwa hueleza kwa ufupi ujumbe ni nini",
          "Mfano: Mwaliko wa sherehe ya kuzaliwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-barua-3",
      difficulty: "standard",
      prompt:
        "Tazama mchoro. Mahali palipoandikwa ? panapaswa kuandikwa sehemu gani ya barua?",
      diagram: sehemuZaBarua(true),
      answer: mcq(
        ["Anwani", "Kiini cha barua", "Jina la mpokeaji", "Tarehe"],
        1,
      ),
      finalAnswer: "Kiini cha barua",
      steps: [
        s(
          "Baada ya utangulizi ndipo mwandishi hueleza habari kuu",
          "Hiki ni kiini cha barua.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-barua-4",
      difficulty: "standard",
      prompt: "Soma barua. Sherehe itafanyika saa ngapi?",
      diagram: barua(false),
      answer: mcq(
        [
          "Saa mbili asubuhi",
          "Saa nane mchana",
          "Saa kumi jioni",
          "Saa tatu usiku",
        ],
        1,
      ),
      finalAnswer: "Saa nane mchana",
      steps: [
        s(
          "Barua inasema kuanzia saa nane mchana",
          "Saa ya tukio imetajwa kwenye kiini.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-barua-5",
      difficulty: "standard",
      prompt:
        "Kwa nini baruapepe haihitaji tarehe na anwani ya posta ya mwandishi?",
      answer: mcq(
        [
          "Kwa sababu tarehe haina umuhimu",
          "Kwa sababu mfumo wa barua pepe huweka tarehe na anwani ya barua pepe iko tayari",
          "Kwa sababu baruapepe huandikwa kwa mkono",
          "Kwa sababu baruapepe haina kiini",
        ],
        1,
      ),
      finalAnswer:
        "Kwa sababu mfumo huweka tarehe na anwani ya barua pepe iko tayari",
      steps: [
        s(
          "Baruapepe hutumwa kwa mfumo wa kielektroniki",
          "Mfumo hurekodi tarehe na anwani ya mtumaji.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-barua-6",
      difficulty: "advanced",
      prompt:
        "Soma barua. Ni jambo lipi lililokosekana katika aya ya mwisho ambalo mwandishi alipaswa kuongeza ili mwaliko uwe kamili?",
      diagram: barua(true),
      answer: mcq(
        [
          "Kuomba mpokeaji ajibu kama atakuja, na kutuma salamu",
          "Jina la mwandishi mara mbili",
          "Anwani ya Rais",
          "Orodha ya vitabu",
        ],
        0,
      ),
      finalAnswer: "Kuomba mpokeaji ajibu kama atakuja, na kutuma salamu",
      steps: [
        s(
          "Hitimisho la barua ya mwaliko huomba jibu",
          "Mwandishi anahitaji kujua nani atakuja.",
          "M1",
        ),
        s(
          "Salamu za wazazi hukamilisha adabu",
          "Barua ya kirafiki huisha kwa salamu.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Insha ya masimulizi                                             */
/* ------------------------------------------------------------------ */

const mpangoWaInsha = (swali: boolean) =>
  net(
    "Muundo wa insha ya masimulizi",
    [
      ["anza", "Mwanzo (utangulizi)", 0.5, 0, "baby"],
      ["kati", "Kati (kisa na mgogoro)", 0.5, 0.35, "layers"],
      ["kilele", swali ? "?" : "Kilele", 0.5, 0.65, "warning"],
      ["mwisho", "Mwisho (suluhisho)", 0.5, 1, "check"],
    ],
    [
      ["anza", "kati"],
      ["kati", "kilele"],
      ["kilele", "mwisho"],
    ],
    swali
      ? []
      : [
          [
            "Mwanzo",
            "Tambulisha wahusika, mahali na wakati wa kisa: Jioni moja Kisumu, Awino alikuwa akitoka shuleni.",
            "baby",
          ],
          ["Kati", "Eleza kisa na tatizo linalotokea.", "layers"],
          [
            "Kilele",
            "Sehemu yenye mvutano mkubwa zaidi, ambapo tatizo linafikia kilele.",
            "warning",
          ],
          ["Mwisho", "Tatizo hupata suluhisho na funzo hutolewa.", "check"],
        ],
    {
      aspect: 0.7,
      caption:
        "Insha ya masimulizi husimulia kisa chenye mwanzo, kati, kilele na mwisho.",
    },
  );

const insha1 = passage(
  "prose",
  [
    "Jioni moja nilipokuwa ninatoka shuleni Kisumu, mvua kubwa ilianza kunyesha. Nilikimbia kwa haraka lakini mto mdogo karibu na nyumbani ulikuwa umejaa maji. Mwanzoni sikujua la kufanya.",
    "Ghafla nilimwona mzee Odhiambo upande wa pili akiniashiria. Alinielekeza kupitia daraja dogo la mbao. Nilipitia kwa uangalifu na kufika salama. Tangu siku hiyo nilijifunza kwamba mtu mwenye subira hawezi kuumia na kwamba tunapaswa kusikiliza ushauri wa wakubwa.",
  ],
  { title: "Mvua ya jioni", source: "Insha ya mfano" },
);

const inshaMasimulizi = makeConcept({
  slug: "k7-insha-ya-masimulizi",
  title: "Insha ya masimulizi",
  summary:
    "Insha ya masimulizi husimulia kisa chenye mwanzo, kati na mwisho. Jifunze kupanga na kuandika kisa kizuri.",
  lesson: {
    objectives: [
      "Kueleza insha ya masimulizi ni nini",
      "Kutaja sehemu za insha ya masimulizi",
      "Kuandika insha fupi ya masimulizi yenye mpangilio mzuri",
    ],
    explanation: [
      "Insha ya masimulizi husimulia kisa kinachoweza kuwa cha kweli au cha kubuni. Kisa hicho kinaweza kuwa kuhusu safari, tukio shuleni, ugeni au siku ya kukumbukwa. Insha nzuri hushika msomaji kuanzia mwanzo hadi mwisho na hutumia wakati uliopita, kwa mfano “nilienda”, “alisema”, “tulifika”.",
      "Insha ya masimulizi ina sehemu nne: mwanzo, kati, kilele na mwisho. Mwanzo unatambulisha wahusika, mahali na wakati. Kati unaeleza kisa na tatizo linalotokea. Kilele ni sehemu yenye mvutano mkubwa zaidi. Mwisho unaleta suluhisho na funzo.",
      "Mwandishi mzuri huanza kwa sentensi inayovutia, kama “Jioni moja, mvua kubwa ilianza kunyesha.” Hutumia methali, nahau na mazungumzo mafupi kuongeza ladha. Hutumia aya kadhaa, kila aya ikiwa na wazo moja kuu, na hupanga matukio kwa mfuatano wa wakati.",
      "Kabla ya kuandika, tumia hatua hizi: chagua mada, panga mawazo (mwanzo, kati, kilele, mwisho), andika rasimu, isahihishe na uihariri. Soma insha ya mfano hapa chini kuona jinsi sehemu hizi zinavyoonekana.",
    ],
    keyFacts: [
      { title: "Sehemu nne", statement: "Mwanzo, kati, kilele na mwisho." },
      {
        title: "Wakati",
        statement: "Insha ya masimulizi huandikwa kwa wakati uliopita.",
      },
      { title: "Funzo", statement: "Mwisho wa insha mara nyingi hutoa funzo." },
    ],
    workedExample: {
      problem: "Tambua sehemu za insha ya mfano “Mvua ya jioni”.",
      diagram: insha1,
      steps: [
        "Mwanzo: jioni moja mvua ilianza kunyesha na mwandishi alikuwa akitoka shuleni.",
        "Kati na kilele: mto ulikuwa umejaa maji na hakujua la kufanya.",
        "Mwisho: mzee Odhiambo alimwongoza na mwandishi alijifunza subira na kusikiliza wakubwa.",
      ],
      answer:
        "Insha ina mwanzo, kati na kilele (mto uliojaa) na mwisho wenye funzo.",
    },
    commonMistakes: [
      "Kuandika bila mpangilio wa matukio",
      "Kutumia wakati wa sasa na wakati uliopita kwa kuchanganya",
      "Kusahau kuweka mwisho wenye suluhisho au funzo",
    ],
    realLifeLink:
      "Unapomsimulia mzazi kilichotokea shuleni au kuandika insha ya mtihani wa Kiswahili, unatumia ujuzi huu wa masimulizi.",
    diagrams: [
      mpangoWaInsha(false),
      insha1,
      img(
        LANG_IMG.storyteller,
        "Bibi akisimulia hadithi chini ya mti",
        "Hadithi nzuri ina mwanzo, kati na mwisho.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya masimulizi",
      statement:
        "Insha inayosimulia kisa chenye mwanzo, kati, kilele na mwisho.",
    },
    {
      kind: "convention",
      title: "Wakati",
      statement: "Masimulizi huandikwa kwa wakati uliopita kwa kutumia -li-.",
    },
  ],
  questions: [
    vq({
      key: "kis7-masimulizi-1",
      difficulty: "foundation",
      prompt: "Insha ya masimulizi hufanya nini?",
      answer: mcq(
        [
          "Huelezea picha tu",
          "Husimulia kisa",
          "Huomba kazi",
          "Hutangaza bidhaa",
        ],
        1,
      ),
      finalAnswer: "Husimulia kisa",
      steps: [
        s(
          "Insha ya masimulizi husimulia tukio au kisa",
          "Ndio maana ya jina lake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-masimulizi-2",
      difficulty: "foundation",
      prompt: "Insha ya masimulizi huandikwa kwa wakati gani?",
      answer: mcq(["Uliopita", "Ujao", "Uliopo tu", "Hakuna wakati"], 0),
      finalAnswer: "Uliopita",
      steps: [
        s(
          "Kisa kilishatokea",
          "Kwa hiyo vitenzi huwa na -li-, kwa mfano nilienda.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-masimulizi-3",
      difficulty: "standard",
      prompt:
        "Tazama mchoro. Mahali palipoandikwa ? panapaswa kuandikwa sehemu gani?",
      diagram: mpangoWaInsha(true),
      answer: mcq(["Kilele", "Anwani", "Salamu", "Kichwa"], 0),
      finalAnswer: "Kilele",
      steps: [
        s(
          "Baada ya kati huja sehemu yenye mvutano mkubwa",
          "Hiyo ni kilele.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-masimulizi-4",
      difficulty: "standard",
      prompt:
        "Soma insha ya mfano. Funzo gani linapatikana mwishoni mwa insha?",
      diagram: insha1,
      answer: mcq(
        [
          "Mvua ni mbaya",
          "Mtu mwenye subira na anayesikiliza wakubwa huwa salama",
          "Mito ni hatari kila mara",
          "Usiende shuleni",
        ],
        1,
      ),
      finalAnswer: "Mtu mwenye subira na anayesikiliza wakubwa huwa salama",
      steps: [
        s(
          "Mwisho wa insha unataja subira na kusikiliza wakubwa",
          "Hilo ndilo funzo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-masimulizi-5",
      difficulty: "standard",
      prompt:
        "Maneno kwenye mchoro yakipangwa vizuri hutengeneza sentensi ya mwanzo wa insha. Ni mpangilio upi ulio sahihi?",
      diagram: sentenceSim(
        ["Jioni", "moja", "mvua", "kubwa", "ilianza", "kunyesha."],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Mvua jioni moja kubwa ilianza kunyesha.",
          "Jioni moja mvua kubwa ilianza kunyesha.",
          "Kunyesha ilianza jioni mvua kubwa moja.",
          "Moja jioni kubwa mvua kunyesha ilianza.",
        ],
        1,
      ),
      finalAnswer: "Jioni moja mvua kubwa ilianza kunyesha.",
      steps: [
        s("Wakati, kiima, kitenzi", "Mpangilio huo huleta maana kamili.", "B1"),
      ],
    }),
    vq({
      key: "kis7-masimulizi-6",
      difficulty: "advanced",
      prompt:
        "Ni sentensi ipi inafaa zaidi kuanzisha insha ya masimulizi yenye kichwa “Siku ya soko”?",
      diagram: img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi",
        "Soko la Kenya asubuhi.",
      ),
      answer: mcq(
        [
          "Nitakwenda sokoni kesho.",
          "Asubuhi moja ya Jumamosi, mimi na mama tulifika sokoni mapema, wauzaji wakiwa wanapanga bidhaa zao.",
          "Soko ni mahali pa kuuzia vitu.",
          "Mwisho wa siku nilirudi nyumbani.",
        ],
        1,
      ),
      finalAnswer:
        "Asubuhi moja ya Jumamosi, mimi na mama tulifika sokoni mapema, wauzaji wakiwa wanapanga bidhaa zao.",
      steps: [
        s(
          "Sentensi inatambulisha wakati, wahusika na mahali",
          "Hizi ni sifa za mwanzo mzuri.",
          "M1",
        ),
        s(
          "Imeandikwa kwa wakati uliopita",
          "Masimulizi hutumia wakati uliopita.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Insha ya maelezo                                                */
/* ------------------------------------------------------------------ */

const hisiaJedwali = (swali: boolean) =>
  table(
    ["Hisi", "Mfano katika soko"],
    [
      ["Kuona", "Rundo la nyanya nyekundu na mabuyu ya rangi"],
      ["Kusikia", "Wauzaji wakipaza sauti: “Nyanya, nyanya!”"],
      ["Kunusa", "Harufu ya samaki wa kukaanga na matunda"],
      ["Kuonja", swali ? "?" : "Tamu ya embe iliyoiva"],
      ["Kugusa", "Ubaridi wa maji na ukavu wa mchele"],
    ],
    "Kutumia hisi tano katika maelezo",
  );

const inshaMaelezo1 = passage(
  "prose",
  [
    "Soko la Kongowea mjini Mombasa huwa na shughuli nyingi kila asubuhi. Wauzaji hupanga rundo la nyanya nyekundu, machungwa ya manjano na mboga za kijani kibichi. Harufu ya samaki wa kukaanga na viungo vya pilau hujaza hewa.",
    "Sauti za wauzaji zikiita wateja zinasikika kila upande: “Nyanya, nyanya! Embe tamu!” Watu wengi hupita kwa haraka, wengine wakibeba vikapu vizito. Ni mahali penye uhai, rangi na kelele ya furaha.",
  ],
  { title: "Soko la Kongowea", source: "Insha ya mfano" },
);

const inshaMaelezo = makeConcept({
  slug: "k7-insha-ya-maelezo",
  title: "Insha ya maelezo",
  summary:
    "Insha ya maelezo humchorea msomaji picha ya mtu, mahali au kitu kwa maneno. Jifunze kutumia hisi tano na vivumishi.",
  lesson: {
    objectives: [
      "Kueleza insha ya maelezo ni nini",
      "Kutumia hisi tano na vivumishi kueleza mahali au kitu",
      "Kuandika aya ya maelezo yenye mpangilio mzuri",
    ],
    explanation: [
      "Insha ya maelezo humchorea msomaji picha ya mtu, mahali, kitu au tukio kwa maneno. Msomaji anapaswa kuona, kusikia na kuhisi kana kwamba yuko pale. Mada zinaweza kuwa soko la kijijini, bahari ya Lamu, mama yangu au shule yetu.",
      "Mwandishi wa insha ya maelezo hutumia hisi tano: kuona, kusikia, kunusa, kuonja na kugusa. Anatumia vivumishi vingi, kwa mfano rundo la nyanya nyekundu, kelele ya furaha na harufu tamu. Hutumia pia tashbihi, kama “mweupe kama theluji”, na wakati uliopo au uliopita kwa mpangilio mmoja.",
      "Insha ya maelezo inapaswa kuwa na mpangilio. Anza na utangulizi unaotaja mahali au kitu na umuhimu wake. Kisha eleza sehemu moja moja, kwa mfano kutoka mbali hadi karibu au kutoka juu hadi chini. Mwishoni, toa hisia yako kuhusu kile ulichoeleza.",
      "Tumia aya tofauti kwa mawazo tofauti. Epuka kuandika orodha ya maneno; badala yake, tunga sentensi kamili zenye viakifishi sahihi. Soma insha ya mfano ya soko la Kongowea ili uone jinsi hisi zinavyotumika.",
    ],
    keyFacts: [
      {
        title: "Lengo",
        statement: "Kumchorea msomaji picha ya mtu, mahali au kitu kwa maneno.",
      },
      {
        title: "Hisi tano",
        statement: "Kuona, kusikia, kunusa, kuonja na kugusa.",
      },
      {
        title: "Mpangilio",
        statement: "Utangulizi, sehemu za maelezo katika mfuatano, hitimisho.",
      },
    ],
    workedExample: {
      problem:
        "Tambua hisi mbili zilizotumika katika kifungu cha soko la Kongowea.",
      diagram: inshaMaelezo1,
      steps: [
        "Kuona: rundo la nyanya nyekundu na machungwa ya manjano.",
        "Kunusa: harufu ya samaki wa kukaanga na viungo vya pilau.",
      ],
      answer: "Kuona na kunusa (pia kusikia: sauti za wauzaji).",
    },
    commonMistakes: [
      "Kuandika kisa badala ya kueleza kitu au mahali",
      "Kutumia vivumishi vichache kupita kiasi: “soko zuri”",
      "Kuruka kutoka sehemu moja hadi nyingine bila mpangilio",
    ],
    realLifeLink:
      "Unapomweleza rafiki kuhusu shule yako au kijiji chako, au kuandika matangazo na maelezo ya mahali, unatumia ujuzi wa maelezo.",
    diagrams: [
      hisiaJedwali(false),
      inshaMaelezo1,
      img(
        LANG_IMG.dhow,
        "Jahazi pwani ya Lamu",
        "Pwani ya Lamu inaweza kuelezwa kwa hisi zote tano.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya maelezo",
      statement:
        "Insha inayomchorea msomaji picha ya mtu, mahali au kitu kwa maneno.",
    },
    {
      kind: "principle",
      title: "Hisi tano",
      statement:
        "Maelezo mazuri hutumia kuona, kusikia, kunusa, kuonja na kugusa.",
    },
  ],
  questions: [
    vq({
      key: "kis7-maelezo-1",
      difficulty: "foundation",
      prompt: "Lengo la insha ya maelezo ni lipi?",
      answer: mcq(
        [
          "Kusimulia kisa",
          "Kumchorea msomaji picha kwa maneno",
          "Kuomba kazi",
          "Kuandika mazungumzo",
        ],
        1,
      ),
      finalAnswer: "Kumchorea msomaji picha kwa maneno",
      steps: [
        s(
          "Insha ya maelezo huchora picha kwa maneno",
          "Msomaji huona, husikia na huhisi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maelezo-2",
      difficulty: "foundation",
      prompt: "Zipi ni hisi tano?",
      answer: mcq(
        [
          "Kuona, kusikia, kunusa, kuonja na kugusa",
          "Kuona, kuandika, kusoma, kuimba na kucheza",
          "Kula, kunywa, kulala, kutembea na kukimbia",
          "Kuota, kusema, kusikia, kuona na kucheza",
        ],
        0,
      ),
      finalAnswer: "Kuona, kusikia, kunusa, kuonja na kugusa",
      steps: [
        s(
          "Hisi tano za mwili",
          "Ni kuona, kusikia, kunusa, kuonja na kugusa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maelezo-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa mfano wa hisi gani? Mfano unahusu embe iliyoiva.",
      diagram: hisiaJedwali(true),
      answer: mcq(
        [
          "Tamu ya embe iliyoiva",
          "Harufu ya moshi",
          "Rangi nyekundu",
          "Kelele za gari",
        ],
        0,
      ),
      finalAnswer: "Tamu ya embe iliyoiva",
      steps: [
        s("Kuonja hutumia ulimi", "Tamu ya embe ni mfano wa kuonja.", "B1"),
      ],
    }),
    vq({
      key: "kis7-maelezo-4",
      difficulty: "standard",
      prompt:
        "Soma kifungu. Sentensi “Harufu ya samaki wa kukaanga na viungo vya pilau hujaza hewa” inatumia hisi gani?",
      diagram: inshaMaelezo1,
      answer: mcq(["Kuona", "Kunusa", "Kugusa", "Kuonja"], 1),
      finalAnswer: "Kunusa",
      steps: [s("Harufu inanusiwa", "Hisi ya kunusa imetumika.", "B1")],
    }),
    vq({
      key: "kis7-maelezo-5",
      difficulty: "standard",
      prompt:
        "Ni sentensi ipi ni bora zaidi katika insha ya maelezo kuhusu soko?",
      diagram: img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi",
        "Soko la Kenya.",
      ),
      answer: mcq(
        [
          "Soko ni zuri.",
          "Rundo la nyanya nyekundu, harufu ya samaki wa kukaanga na sauti za wauzaji vilijaza soko.",
          "Nilienda sokoni jana.",
          "Soko lina watu.",
        ],
        1,
      ),
      finalAnswer:
        "Rundo la nyanya nyekundu, harufu ya samaki wa kukaanga na sauti za wauzaji vilijaza soko.",
      steps: [
        s(
          "Sentensi inatumia hisi nyingi na vivumishi",
          "Inamchorea msomaji picha kamili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maelezo-6",
      difficulty: "advanced",
      prompt:
        "Mwanafunzi ameandika: “Pwani ya Lamu ni nzuri sana.” Ni uboreshaji upi ni bora zaidi?",
      diagram: img(LANG_IMG.dhow, "Jahazi pwani ya Lamu", "Lamu."),
      answer: mcq(
        [
          "Pwani ya Lamu ni nzuri nzuri nzuri.",
          "Mchanga mweupe wa pwani ya Lamu uling'aa juani, na upepo wa bahari ulibeba harufu ya chumvi huku majahazi yakitikisika taratibu.",
          "Lamu ni mji.",
          "Nilienda Lamu mwaka jana.",
        ],
        1,
      ),
      finalAnswer:
        "Mchanga mweupe wa pwani ya Lamu uling'aa juani, na upepo wa bahari ulibeba harufu ya chumvi huku majahazi yakitikisika taratibu.",
      steps: [
        s(
          "Sentensi inatumia vivumishi na hisi (kuona, kunusa)",
          "Inatoa picha kamili ya pwani.",
          "M1",
        ),
        s(
          "Inaepuka kurudia neno nzuri",
          "Maelezo mahususi ni bora kuliko neno la jumla.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kuandika7: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "uandishi-wa-kiuamilifu",
      title: "Uandishi wa kiuamilifu",
      description: "Viakifishi; barua ya kirafiki ya mwaliko na baruapepe.",
      concepts: [viakifishi, barua2],
    },
    {
      slug: "insha-za-kubuni",
      title: "Insha za kubuni",
      description: "Insha ya masimulizi na insha ya maelezo.",
      concepts: [inshaMasimulizi, inshaMaelezo],
    },
  ],
};
