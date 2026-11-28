import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi ya 7, mkondo: Kusikiliza na Kuzungumza.
 * Vijimkondo: mazungumzo na matamshi; fasihi simulizi. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const salamuTable = (missing: boolean) =>
  table(
    ["Salamu", "Jibu", "Anayesalimiwa"],
    [
      [
        "Shikamoo",
        missing ? "?" : "Marahaba",
        "Mtu mzima au mkubwa kuliko wewe",
      ],
      ["Hujambo?", "Sijambo", "Mtu mmoja"],
      ["Hamjambo?", "Hatujambo", "Watu wengi"],
      ["Habari za asubuhi?", "Nzuri", "Mtu yeyote"],
      ["Kwaheri", "Kwaheri ya kuonana", "Mtu mmoja"],
      ["Kwaherini", "Kwaheri ya kuonana", "Watu wengi"],
    ],
    "Salamu na majibu yake",
  );

const salamuDialogue = passage(
  "dialogue",
  [
    "Wanjiku: Shikamoo, bibi!",
    "Bibi Zawadi: Marahaba, mjukuu wangu. Hujambo?",
    "Wanjiku: Sijambo, bibi. Habari za asubuhi?",
    "Bibi Zawadi: Nzuri. Karibu ndani ukae.",
    "Bw. Otieno: Hodi! Hodi humu ndani!",
    "Bibi Zawadi: Karibu, Bw. Otieno. Hujambo?",
    "Bw. Otieno: Sijambo. Pole na kazi, bibi.",
    "Bibi Zawadi: Asante. Karibuni nyote mkae.",
    "Wanjiku: Bibi, ni wakati wa kwenda shuleni. Kwaheri!",
    "Bibi Zawadi: Kwaheri ya kuonana, mjukuu wangu.",
  ],
  { title: "Asubuhi kwa Bibi Zawadi" },
);

const sautiTable = (missing: boolean) =>
  table(
    ["Sauti", "Mifano ya maneno", "Maana"],
    [
      ["/dh/", "dhahabu", "madini ya thamani ya rangi ya manjano"],
      ["/th/", missing ? "?" : "thamani", "bei au umuhimu wa kitu"],
      ["/gh/", "ghali", "kitu chenye bei kubwa"],
      ["/ng'/", "ng'ombe", "mnyama wa kufugwa anayetoa maziwa"],
    ],
    "Sauti nne ngumu",
  );

const ngTable = table(
  ["Maneno yenye ng", "Maneno yenye ng'"],
  [
    ["ngoma", "ng'ombe"],
    ["nguo", "ng'ambo"],
    ["ngazi", "ng'oa"],
    ["mwanga", "ng'ang'ana"],
  ],
  "Tofauti ya ng na ng'",
);

const kusimuliaFlow = (missing: boolean) =>
  flow(
    "Hatua za kusimulia hadithi",
    [
      [
        "Utangulizi",
        'Anza kwa fomula ya kuanzia, kwa mfano "Paukwa!" msikilizaji aitikie "Pakawa!". Kisha taja wahusika na mahali.',
        "people",
      ],
      [
        "Kisa",
        "Eleza tukio kuu lililotokea na tatizo lililowakabili wahusika.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Kilele",
            "Hapa ndipo mvutano unapofikia upeo wake na jambo kubwa linapotokea.",
            "warning",
          ],
      [
        "Mwisho na funzo",
        "Maliza kwa fomula ya kumalizia na utaje funzo la hadithi.",
        "check",
      ],
    ],
    { caption: "Msimulizi hufuata hatua hizi ili hadithi ieleweke vizuri." },
  );

const tanzuTable = table(
  ["Tanzu", "Maana", "Mfano"],
  [
    [
      "Hadithi",
      "Masimulizi ya kubuni yenye wahusika na funzo",
      "Sungura na Fisi",
    ],
    [
      "Methali",
      "Msemo mfupi wenye hekima na mafunzo",
      "Haraka haraka haina baraka",
    ],
    [
      "Kitendawili",
      "Fumbo la kutegwa na kuteguliwa",
      "Nyumba yangu haina mlango: yai",
    ],
  ],
  "Tanzu za fasihi simulizi",
);

const hadithiSungura = passage(
  "prose",
  [
    "Paukwa! Pakawa! Hapo zamani za kale, kijijini Kilifi, aliishi sungura mjanja na fisi mlafi.",
    'Siku moja kulikuwa na ukame mkali. Sungura alipata shamba la mihogo na akaanza kuchimba kila siku. Fisi alipomwona, alisema, "Nipe mihogo yote, la sivyo nitakula wewe!"',
    'Sungura alimwambia, "Rafiki yangu, mihogo mikubwa zaidi iko ndani ya shimo hili. Ingia uchukue." Fisi, kwa tamaa yake, aliruka ndani ya shimo bila kufikiri.',
    "Shimo lilikuwa refu na fisi hakuweza kutoka. Sungura aliendelea kuchimba mihogo yake kwa amani, naye fisi alilia usiku kucha.",
    "Hadithi yangu imeishia hapo.",
  ],
  { title: "Sungura na Fisi" },
);

const nyimboKaziWimbo = passage(
  "poem",
  [
    "Tulime, tulime, shamba letu tulime,",
    "Jua limewaka, mvua inakuja,",
    "Tulime pamoja, tuvune mengi!",
    "",
    "Hii hii! Tulime pamoja!",
    "Hii hii! Tuvune mengi!",
    "",
    "Mikono yetu mingi, kazi yetu nyepesi,",
    "Mbegu tupande, mazao yatatoka,",
    "Njaa itakimbia, shibe itakuja!",
  ],
  {
    title: "Wimbo wa kazi shambani",
    caption: 'Mistari "Hii hii!" ni kiitikio kinachorudiwa na wote.',
  },
);

const bembeaWimbo = passage(
  "poem",
  [
    "Lala, lala mwanangu, lala,",
    "Usiku umeingia, nyota zimewaka,",
    "Mama yupo hapa, usiogope,",
    "Lala, lala mwanangu, lala.",
  ],
  { title: "Wimbo wa kubembeleza mtoto" },
);

const nyimboTable = (missing: boolean) =>
  table(
    ["Aina ya wimbo", "Huimbwa lini", "Dhima"],
    [
      ["Wimbo wa bembea", "Wakati wa kumlaza mtoto", "Kumtuliza mtoto alale"],
      [
        "Wimbo wa kazi",
        "Wakati wa kulima, kuvua au kuchuma",
        "Kuhimiza bidii na ushirikiano",
      ],
      [
        "Wimbo wa harusi",
        "Katika sherehe ya ndoa",
        "Kuburudisha na kuwapongeza maharusi",
      ],
      [
        "Wimbo wa maombolezo",
        "Wakati wa msiba",
        missing ? "?" : "Kufariji wafiwa",
      ],
      [
        "Wimbo wa kidini",
        "Katika ibada",
        "Kumsifu Mungu na kufundisha maadili",
      ],
    ],
    "Aina za nyimbo na dhima zake",
  );

/* ------------------------------------------------------------------ */
/* 1. Adabu katika mazungumzo                                         */
/* ------------------------------------------------------------------ */

const adabuSalamu = makeConcept({
  slug: "k7-adabu-salamu-maamkizi",
  title: "Adabu katika mazungumzo: salamu na maamkizi",
  summary:
    "Jifunze kusalimia na kuitikia salamu kwa heshima kulingana na umri na idadi ya watu.",
  lesson: {
    objectives: [
      "Kutumia salamu zinazofaa kwa watu wa umri na idadi tofauti",
      "Kuitikia salamu kwa usahihi",
      "Kuonyesha adabu katika mazungumzo kwa maneno na tabia njema",
    ],
    explanation: [
      'Salamu ni maneno tunayotumia tunapokutana au kuagana na watu. Kusalimia ni ishara ya heshima, upendo na ukarimu. Mtoto anayemsalimia bibi yake kwa "Shikamoo" anaonyesha kwamba anamheshimu. Bibi naye huitikia "Marahaba".',
      'Salamu hubadilika kulingana na idadi ya watu. Mtu mmoja husalimiwa kwa "Hujambo?" naye huitikia "Sijambo". Watu wengi husalimiwa kwa "Hamjambo?" nao huitikia "Hatujambo". Vilevile, tunaaga mtu mmoja kwa "Kwaheri" na watu wengi kwa "Kwaherini".',
      'Salamu pia hutegemea wakati. Asubuhi tunasema "Habari za asubuhi?", mchana "Habari za mchana?" na jioni "Habari za jioni?". Tunapoingia nyumbani kwa mtu tunabisha hodi kwa kusema "Hodi!" naye mwenyeji anajibu "Karibu!". Mtu aliyefiwa tunamwambia "Pole sana" na aliyemaliza kazi "Pole na kazi".',
      'Adabu katika mazungumzo hazikomei kwenye salamu. Msikilizaji mwema hamkatizi mzungumzaji, hutazama anayezungumza, hutumia sauti ya wastani na hutumia maneno ya heshima kama "tafadhali", "samahani" na "asante".',
    ],
    keyFacts: [
      {
        title: "Shikamoo",
        statement: 'Husemwa kwa mtu mzima au mkubwa; jibu lake ni "Marahaba".',
      },
      {
        title: "Hujambo na Hamjambo",
        statement: "Hujambo ni ya mtu mmoja; hamjambo ni ya watu wengi.",
      },
      {
        title: "Kwaheri na Kwaherini",
        statement: "Kwaheri humwagia mtu mmoja; kwaherini huwaagia watu wengi.",
      },
    ],
    workedExample: {
      problem:
        "Unamsalimia mwalimu wako mkuu asubuhi. Unasema nini, na anakujibu nini?",
      diagram: salamuTable(false),
      steps: [
        'Mwalimu mkuu ni mtu mzima, kwa hivyo tunatumia salamu ya heshima: "Shikamoo, mwalimu."',
        'Mtu mzima huitikia "Marahaba".',
        'Unaweza kuongeza "Habari za asubuhi?" naye atajibu "Nzuri".',
      ],
      answer: 'Unasema "Shikamoo" naye anakujibu "Marahaba".',
    },
    commonMistakes: [
      'Kumsalimia mtu mzima kwa "Hujambo" pekee bila heshima ya "Shikamoo"',
      'Kutumia "Hujambo" kwa kundi la watu badala ya "Hamjambo"',
      'Kujibu "Shikamoo" kwa "Sijambo" badala ya "Marahaba"',
    ],
    realLifeLink:
      "Kila siku unapomsalimia babu, mwalimu, jirani au rafiki, unatumia salamu hizi. Salamu nzuri huunda urafiki na heshima katika jamii.",
    diagrams: [salamuTable(false), salamuDialogue],
  },
  principles: [
    {
      kind: "convention",
      title: "Salamu na umri",
      statement:
        'Mtu mkubwa husalimiwa kwa "Shikamoo" naye huitikia "Marahaba".',
    },
    {
      kind: "convention",
      title: "Salamu na idadi",
      statement:
        "Mtu mmoja: hujambo, sijambo, kwaheri. Watu wengi: hamjambo, hatujambo, kwaherini.",
    },
  ],
  questions: [
    vq({
      key: "kis7-salamu-1",
      difficulty: "foundation",
      prompt: 'Neno "Shikamoo" husemwa kwa nani?',
      answer: mcq(
        [
          "Mtu mzima au mkubwa kuliko wewe",
          "Mtoto mchanga",
          "Mnyama",
          "Rafiki wa umri wako tu",
        ],
        0,
      ),
      finalAnswer: "Mtu mzima au mkubwa kuliko wewe",
      steps: [
        s(
          "Shikamoo ni salamu ya heshima",
          "Hutumiwa kwa wazee na watu wakubwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-salamu-2",
      difficulty: "foundation",
      prompt:
        'Mtu mmoja anapokuuliza "Hujambo?", unamjibu nini? Andika neno moja.',
      answer: text(["sijambo", "Sijambo."]),
      finalAnswer: "Sijambo",
      steps: [
        s(
          'Jibu la "Hujambo?" ni "Sijambo"',
          'Mtu mmoja anajibu kwa "Sijambo".',
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-salamu-3",
      difficulty: "standard",
      prompt:
        'Tazama jedwali. Mtu anapokuambia "Shikamoo", unamjibu nini? Andika jibu linalokosekana.',
      diagram: salamuTable(true),
      answer: mcq(["Sijambo", "Marahaba", "Kwaheri", "Hodi"], 1),
      finalAnswer: "Marahaba",
      steps: [
        s(
          'Jibu la "Shikamoo" ni "Marahaba"',
          "Mkubwa huitikia kwa neno hili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-salamu-4",
      difficulty: "standard",
      prompt:
        "Soma mazungumzo. Bw. Otieno anapofika mlangoni anasema nini ili kuomba kuingia?",
      diagram: salamuDialogue,
      answer: mcq(["Kwaheri", "Hodi", "Marahaba", "Pole"], 1),
      finalAnswer: "Hodi",
      steps: [
        s(
          'Bw. Otieno anasema "Hodi!"',
          "Neno hili hutumiwa kuomba ruhusa ya kuingia nyumbani.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-salamu-5",
      difficulty: "standard",
      prompt:
        "Chagua sentensi iliyopangwa vizuri kutoka kwa maneno yaliyo kwenye kadi.",
      diagram: sentenceSim(["Habari", "za", "jioni,", "mwalimu?"], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Habari za jioni, mwalimu?",
          "Za habari jioni, mwalimu?",
          "Mwalimu habari, jioni za?",
          "Jioni habari za mwalimu?",
        ],
        0,
      ),
      finalAnswer: "Habari za jioni, mwalimu?",
      steps: [
        s(
          'Mpangilio sahihi ni "Habari za jioni, mwalimu?"',
          'Salamu huanza na neno "habari" kisha "za" na wakati.',
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-salamu-6",
      difficulty: "advanced",
      prompt:
        "Unaondoka nyumbani kwa shangazi na unawaaga shangazi, mjomba na binamu zako. Unasema nini, na wanakujibu nini?",
      diagram: salamuTable(false),
      answer: mcq(
        [
          'Unasema "Kwaheri", wanajibu "Hatujambo"',
          'Unasema "Kwaherini", wanajibu "Kwaheri ya kuonana"',
          'Unasema "Hamjambo", wanajibu "Marahaba"',
          'Unasema "Hodi", wanajibu "Pole"',
        ],
        1,
      ),
      finalAnswer: 'Unasema "Kwaherini", wanajibu "Kwaheri ya kuonana"',
      steps: [
        s(
          'Unawaaga watu wengi, kwa hivyo unasema "Kwaherini"',
          "Wingi wa kwaheri ni kwaherini.",
          "M1",
        ),
        s(
          'Wanaobaki wanajibu "Kwaheri ya kuonana"',
          "Hili ndilo jibu la kuagana.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Matamshi bora                                                   */
/* ------------------------------------------------------------------ */

const matamshiBora = makeConcept({
  slug: "k7-matamshi-dh-th-gh-ng",
  title: "Matamshi bora: /dh/, /th/, /gh/ na /ng'/",
  summary:
    "Tamka kwa usahihi sauti ngumu za Kiswahili ili usikike na kueleweka vizuri.",
  lesson: {
    objectives: [
      "Kutambua sauti /dh/, /th/, /gh/ na /ng'/ katika maneno",
      "Kutamka maneno yenye sauti hizi kwa usahihi",
      "Kutofautisha ng na ng'",
    ],
    explanation: [
      "Matamshi bora humsaidia msikilizaji kuelewa unachosema. Kiswahili kina sauti chache zinazowasumbua wanafunzi wengi. Nne kati ya hizo ni /dh/, /th/, /gh/ na /ng'/. Tunaposoma maneno yenye sauti hizi kwa sauti, tunazizoea.",
      'Sauti /dh/ hutamkwa ulimi ukigusa meno kidogo huku sauti ikitoka, kama katika "dhahabu", "dhambi" na "dhamana". Sauti /th/ hutamkwa kwa ulimi kati ya meno bila mtetemo wa kamba za sauti, kama katika "thamani", "thelathini" na "theluji".',
      'Sauti /gh/ hutamkwa kwa kukwaruza sehemu ya nyuma ya koo, kama katika "ghali", "ghafla", "ghorofa" na "ghasia". Sauti /ng\'/ ni sauti moja ya puani, kama katika "ng\'ombe", "ng\'ambo" na "ng\'oa". Hapa ng\' hutamkwa kama sauti moja, si n ikifuatwa na g.',
      'Tofauti na hiyo, ng bila kiapostrofi hutamkwa n kisha g, kama katika "ngoma", "nguo" na "ngazi". Kuandika ng\' kwa usahihi pia ni muhimu, kwa sababu "ng\'ombe" na "ngombe" si sawa. Jizoeze kutamka maneno haya polepole kisha haraka.',
    ],
    keyFacts: [
      { title: "/dh/", statement: "Mfano: dhahabu, dhambi, dhamana." },
      { title: "/th/", statement: "Mfano: thamani, thelathini, theluji." },
      {
        title: "/gh/ na /ng'/",
        statement: "Mifano: ghali, ghafla; ng'ombe, ng'ambo.",
      },
    ],
    workedExample: {
      problem: 'Neno "ng\'ombe" na neno "ngoma" yanatofautianaje kimatamshi?',
      diagram: ngTable,
      steps: [
        "Katika \"ng'ombe\", ng' ni sauti moja ya puani.",
        'Katika "ngoma", ng ni sauti mbili: n na g.',
      ],
      answer: "Ng' ni sauti moja; ng ni sauti mbili za n na g.",
    },
    commonMistakes: [
      'Kutamka dh kama d tu, mfano "dahabu" badala ya "dhahabu"',
      "Kuandika ng'ombe bila kiapostrofi",
      'Kutamka gh kama g ya kawaida, mfano "gali" badala ya "ghali"',
    ],
    realLifeLink:
      'Unapotangaza asubuhi shuleni, kusoma habari au kuimba, matamshi mazuri ya maneno kama "ng\'ombe" na "dhahabu" huwafanya wasikilizaji wakuelewe.',
    diagrams: [sautiTable(false), ngTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Ng na ng'",
      statement: "Ng' ni sauti moja ya puani; ng ni n na g zikitamkwa pamoja.",
    },
  ],
  questions: [
    vq({
      key: "kis7-matamshi-1",
      difficulty: "foundation",
      prompt: "Ni neno lipi lina sauti /dh/?",
      answer: mcq(["dhahabu", "sahani", "safi", "kaka"], 0),
      finalAnswer: "dhahabu",
      steps: [
        s('Neno "dhahabu" linaanza kwa dh', "Maneno mengine hayana dh.", "B1"),
      ],
    }),
    vq({
      key: "kis7-matamshi-2",
      difficulty: "foundation",
      prompt: "Ni neno lipi lina sauti /ng'/?",
      answer: mcq(["ngoma", "nguo", "ng'ombe", "nyumba"], 2),
      finalAnswer: "ng'ombe",
      steps: [
        s('"Ng\'ombe" lina kiapostrofi', "Ng' ni sauti moja ya puani.", "B1"),
      ],
    }),
    vq({
      key: "kis7-matamshi-3",
      difficulty: "standard",
      prompt: "Tazama jedwali. Ni neno lipi lenye sauti /th/ linalokosekana?",
      diagram: sautiTable(true),
      answer: mcq(["dhambi", "thamani", "ghali", "ngoma"], 1),
      finalAnswer: "thamani",
      steps: [
        s(
          'Maana ni "bei au umuhimu wa kitu"',
          'Neno lenye maana hiyo na sauti /th/ ni "thamani".',
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-matamshi-4",
      difficulty: "standard",
      prompt: "Ni kundi lipi la maneno yote yenye sauti /gh/?",
      answer: mcq(
        [
          "ghali, ghafla, ghorofa",
          "ghali, gari, ghafla",
          "gari, goma, gunia",
          "ghorofa, gari, goma",
        ],
        0,
      ),
      finalAnswer: "ghali, ghafla, ghorofa",
      steps: [
        s(
          "Maneno yote matatu yanaanza kwa gh",
          "Mengine yana g ya kawaida.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-matamshi-5",
      difficulty: "standard",
      prompt: "Tazama jedwali. Ni kauli ipi ni sahihi kuhusu ng na ng'?",
      diagram: ngTable,
      answer: mcq(
        [
          "Ng na ng' hutamkwa kwa njia ileile",
          "Ng' ni sauti moja; ng ni sauti mbili, n na g",
          "Ng ni sauti moja; ng' ni sauti mbili",
          "Ng' hutumika kwa maneno ya kigeni tu",
        ],
        1,
      ),
      finalAnswer: "Ng' ni sauti moja; ng ni sauti mbili, n na g",
      steps: [
        s(
          "Ng' ni sauti moja ya puani",
          "Katika ng, n na g hutamkwa pamoja kama sauti mbili.",
          "B1",
        ),
        s("Mifano: ng'ombe na ngoma", "Hii inaonyesha tofauti.", "B1"),
      ],
    }),
    vq({
      key: "kis7-matamshi-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi ina sauti zote nne: /dh/, /th/, /gh/ na /ng'/?",
      diagram: sentenceSim(
        ["Ng'ombe", "mwenye", "thamani", "aliuzwa", "ghali", "kwa", "dhahabu."],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Ngoma ilipigwa sokoni.",
          "Mama alipika chakula kitamu.",
          "Ng'ombe mwenye thamani aliuzwa ghali kwa dhahabu.",
          "Baba alinunua gari jipya.",
        ],
        2,
      ),
      finalAnswer: "Ng'ombe mwenye thamani aliuzwa ghali kwa dhahabu.",
      steps: [
        s(
          'Tafuta ng\' katika "ng\'ombe" na th katika "thamani"',
          "Sentensi hiyo ina sauti hizo mbili.",
          "M1",
        ),
        s(
          'Tafuta gh katika "ghali" na dh katika "dhahabu"',
          "Sentensi hiyo ina sauti zote nne.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Tanzu za fasihi simulizi                                        */
/* ------------------------------------------------------------------ */

const tanzuFasihi = makeConcept({
  slug: "k7-hadithi-methali-vitendawili",
  title: "Tanzu za fasihi simulizi: hadithi, methali na vitendawili",
  summary:
    "Tambua hadithi, methali na vitendawili, na ujifunze jinsi ya kuvisimulia na kuvitumia.",
  lesson: {
    objectives: [
      "Kutambua hadithi, methali na vitendawili",
      "Kueleza maana na funzo la hadithi na methali",
      "Kusimulia hadithi kwa hatua zinazofaa",
    ],
    explanation: [
      "Fasihi simulizi ni sanaa ya lugha inayotolewa kwa mdomo. Babu na nyanya walituhadithia chini ya mti jioni, tukisikiliza kwa makini. Hadithi, methali na vitendawili ni baadhi ya tanzu zake.",
      'Hadithi ni masimulizi ya kubuni yenye wahusika kama wanyama au watu, na hufundisha funzo. Msimulizi huanza kwa fomula kama "Paukwa!" msikilizaji akiitikia "Pakawa!" au "Hapo zamani za kale", na humaliza kwa "Hadithi yangu imeishia hapo". Hadithi ina utangulizi, kisa, kilele na mwisho wenye funzo.',
      'Methali ni msemo mfupi wenye hekima unaotumiwa kuonya, kushauri na kufundisha. Kwa mfano, "Haraka haraka haina baraka" inamaanisha kufanya kazi kwa pupa kunaleta makosa. "Subira huvuta heri" inamaanisha uvumilivu huleta mafanikio.',
      'Kitendawili ni fumbo ambalo mtu hulitega na wenzake hulitegua. Anayetega husema "Kitendawili!" nao wanaitikia "Tega!". Mfano: "Nyumba yangu haina mlango" jibu ni "yai". Vitendawili hukuza fikra na ujasiri wa kuzungumza.',
    ],
    keyFacts: [
      {
        title: "Hadithi",
        statement: "Masimulizi ya kubuni yenye wahusika na funzo.",
      },
      { title: "Methali", statement: "Msemo mfupi wenye hekima na mafunzo." },
      { title: "Kitendawili", statement: "Fumbo la kutegwa na kuteguliwa." },
      {
        title: "Fomula",
        statement:
          'Hadithi huanza kwa "Paukwa!" na huisha kwa "Hadithi yangu imeishia hapo".',
      },
    ],
    workedExample: {
      problem: 'Methali "Haraka haraka haina baraka" inamfundisha mtu nini?',
      diagram: tanzuTable,
      steps: [
        "Haraka ni kufanya jambo kwa pupa.",
        "Baraka ni mafanikio mazuri.",
        "Kwa hivyo, kufanya jambo kwa pupa hakuleti mafanikio.",
      ],
      answer: "Mtu asifanye mambo kwa pupa, bali kwa utulivu.",
    },
    commonMistakes: [
      "Kuchanganya methali na kitendawili",
      "Kusahau funzo la hadithi mwishoni",
      "Kutoa maana halisi ya methali badala ya maana ya ndani",
    ],
    realLifeLink:
      "Jioni, familia hukusanyika kusimuliana hadithi na kutegana vitendawili. Wazee hutumia methali kutoa ushauri.",
    diagrams: [
      tanzuTable,
      kusimuliaFlow(false),
      img(
        LANG_IMG.storyteller,
        "Nyanya akisimulia hadithi chini ya mti",
        "Nyanya akiwasimulia wajukuu wake hadithi jioni.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Methali",
      statement: "Methali ni msemo mfupi wenye hekima unaotoa mafunzo.",
    },
    {
      kind: "definition",
      title: "Hadithi",
      statement: "Hadithi ni masimulizi ya kubuni yenye wahusika na funzo.",
    },
  ],
  questions: [
    vq({
      key: "kis7-tanzu-1",
      difficulty: "foundation",
      prompt: "Hadithi nyingi za Kiswahili huanza kwa maneno gani?",
      answer: mcq(
        ["Kwaheri ya kuonana", "Paukwa! Pakawa!", "Hodi hodi", "Marahaba"],
        1,
      ),
      finalAnswer: "Paukwa! Pakawa!",
      steps: [
        s(
          'Fomula ya kuanzia hadithi ni "Paukwa! Pakawa!"',
          "Msimulizi na msikilizaji huitikiana.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-tanzu-2",
      difficulty: "foundation",
      prompt:
        'Jibu la kitendawili "Nyumba yangu haina mlango" ni nini? Andika neno moja.',
      answer: text(["yai", "Yai."]),
      finalAnswer: "Yai",
      steps: [
        s("Yai halina mlango", "Ganda lake limefungwa pande zote.", "B1"),
      ],
    }),
    vq({
      key: "kis7-tanzu-3",
      difficulty: "standard",
      prompt:
        "Tazama mchoro wa hatua za kusimulia hadithi. Ni hatua ipi inakosekana kati ya kisa na mwisho?",
      diagram: kusimuliaFlow(true),
      answer: mcq(["Kilele", "Salamu", "Kitendawili", "Kwaheri"], 0),
      finalAnswer: "Kilele",
      steps: [
        s(
          "Baada ya kisa huja kilele",
          "Hapo mvutano hufikia upeo kabla ya mwisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-tanzu-4",
      difficulty: "standard",
      prompt: "Soma hadithi. Funzo kuu la hadithi hii ni lipi?",
      diagram: hadithiSungura,
      answer: mcq(
        [
          "Tamaa na pupa humwangamiza mtu",
          "Mihogo ni chakula bora",
          "Sungura ni mnyama mdogo",
          "Ukame ni mbaya",
        ],
        0,
      ),
      finalAnswer: "Tamaa na pupa humwangamiza mtu",
      steps: [
        s(
          "Fisi alikula kwa tamaa na akaingia shimoni",
          "Matokeo ya tamaa yake yalikuwa kunaswa.",
          "B1",
        ),
        s("Funzo ni kuwa tamaa ni mbaya", "Hadithi hufundisha maadili.", "B1"),
      ],
    }),
    vq({
      key: "kis7-tanzu-5",
      difficulty: "standard",
      prompt:
        'Tazama jedwali. Methali "Haraka haraka haina baraka" inamaanisha nini?',
      diagram: tanzuTable,
      answer: mcq(
        [
          "Kufanya mambo kwa pupa hakuleti mafanikio",
          "Baraka hupatikana kwa kukimbia",
          "Mtu asiwe na haraka ya kula",
          "Haraka hufanya kazi iishe vizuri",
        ],
        0,
      ),
      finalAnswer: "Kufanya mambo kwa pupa hakuleti mafanikio",
      steps: [
        s(
          "Haraka isiyo na utulivu huleta makosa",
          "Hii ndiyo maana ya ndani ya methali.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-tanzu-6",
      difficulty: "advanced",
      prompt:
        "Soma hadithi. Ni methali ipi inafaa zaidi kuelezea kilichompata fisi?",
      diagram: hadithiSungura,
      answer: mcq(
        [
          "Maji yakimwagika hayazoleki",
          "Tamaa mbele, mauti nyuma",
          "Umoja ni nguvu, utengano ni udhaifu",
          "Subira huvuta heri",
        ],
        1,
      ),
      finalAnswer: "Tamaa mbele, mauti nyuma",
      steps: [
        s(
          "Fisi alifuata tamaa yake",
          "Alikimbilia mihogo bila kufikiri.",
          "M1",
        ),
        s(
          "Tamaa ilimletea madhara",
          'Methali "Tamaa mbele, mauti nyuma" inalingana na tukio.',
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Nyimbo: aina na dhima                                           */
/* ------------------------------------------------------------------ */

const nyimbo = makeConcept({
  slug: "k7-nyimbo-aina-dhima",
  title: "Nyimbo: aina na dhima",
  summary:
    "Tambua aina mbalimbali za nyimbo za jadi na kazi zinazofanywa na nyimbo katika jamii.",
  lesson: {
    objectives: [
      "Kutaja aina za nyimbo za Kiswahili",
      "Kueleza dhima ya nyimbo katika jamii",
      "Kutambua kiitikio na ubeti katika wimbo",
    ],
    explanation: [
      "Wimbo ni utungo wenye maneno na sauti unaoimbwa. Nyimbo ni sehemu ya fasihi simulizi kwa sababu hupitishwa kwa mdomo kutoka kizazi kimoja hadi kingine. Jamii za Kenya zina nyimbo nyingi za kazi, harusi, kubembeleza watoto na maombolezo.",
      "Wimbo wa bembea huimbwa kumlaza mtoto. Wimbo wa kazi huimbwa shambani, baharini au wakati wa kubeba mizigo ili wafanyakazi wasichoke na wafanye kazi kwa pamoja. Nyimbo za harusi huburudisha na kuwapongeza maharusi. Nyimbo za maombolezo hufariji wafiwa.",
      "Nyimbo zina dhima nyingi. Huburudisha, huelimisha, huhimiza kazi, huhifadhi historia na maadili ya jamii, na huunganisha watu. Kwaya ya shule inaweza kuimba wimbo wa kuhimiza usafi wa mazingira ili kuelimisha jamii.",
      'Wimbo mara nyingi una ubeti na kiitikio. Ubeti huimbwa na mwimbaji mkuu, na kiitikio ni sehemu inayorudiwa na wote. Kwa mfano, "Hii hii! Tulime pamoja!" katika wimbo wa kazi ni kiitikio.',
    ],
    keyFacts: [
      { title: "Wimbo wa bembea", statement: "Huimbwa kumlaza mtoto." },
      {
        title: "Wimbo wa kazi",
        statement: "Huhimiza bidii na ushirikiano wakati wa kazi.",
      },
      { title: "Kiitikio", statement: "Sehemu ya wimbo inayorudiwa na wote." },
      {
        title: "Dhima",
        statement:
          "Kuburudisha, kuelimisha, kuhimiza kazi na kuunganisha jamii.",
      },
    ],
    workedExample: {
      problem: "Wimbo wa kazi shambani una dhima gani?",
      diagram: nyimboKaziWimbo,
      steps: [
        'Maneno yanasema "Tulime pamoja, tuvune mengi".',
        "Yanawahimiza wakulima kufanya kazi pamoja.",
      ],
      answer: "Kuhimiza bidii na ushirikiano wa wafanyakazi.",
    },
    commonMistakes: [
      "Kudhani kuwa nyimbo hutumiwa kuburudisha tu",
      "Kuchanganya kiitikio na ubeti",
      "Kuchanganya wimbo wa bembea na wimbo wa maombolezo",
    ],
    realLifeLink:
      "Mama humwimbia mtoto wimbo wa bembea, kwaya huimba shuleni, na wakulima huimba shambani wakilima pamoja.",
    diagrams: [nyimboTable(false), nyimboKaziWimbo, bembeaWimbo],
  },
  principles: [
    {
      kind: "definition",
      title: "Kiitikio",
      statement: "Kiitikio ni sehemu ya wimbo inayorudiwa na wote.",
    },
    {
      kind: "principle",
      title: "Dhima ya nyimbo",
      statement:
        "Nyimbo huburudisha, huelimisha, huhimiza kazi na huunganisha jamii.",
    },
  ],
  questions: [
    vq({
      key: "kis7-nyimbo-1",
      difficulty: "foundation",
      prompt: "Wimbo unaoimbwa kumlaza mtoto huitwaje?",
      answer: mcq(
        [
          "Wimbo wa bembea",
          "Wimbo wa harusi",
          "Wimbo wa maombolezo",
          "Wimbo wa kazi",
        ],
        0,
      ),
      finalAnswer: "Wimbo wa bembea",
      steps: [
        s("Wimbo wa kumlaza mtoto ni wa bembea", "Hutuliza mtoto alale.", "B1"),
      ],
    }),
    vq({
      key: "kis7-nyimbo-2",
      difficulty: "foundation",
      prompt: "Nyimbo za kazi huimbwa lini?",
      answer: mcq(
        [
          "Wakati wa msiba",
          "Wakati wa kufanya kazi",
          "Wakati wa kulala tu",
          "Wakati wa mtihani",
        ],
        1,
      ),
      finalAnswer: "Wakati wa kufanya kazi",
      steps: [
        s("Huimbwa wakati wa kazi", "Huwasaidia wafanyakazi wasichoke.", "B1"),
      ],
    }),
    vq({
      key: "kis7-nyimbo-3",
      difficulty: "standard",
      prompt: "Tazama jedwali. Nyimbo za maombolezo zina dhima gani?",
      diagram: nyimboTable(true),
      answer: mcq(
        [
          "Kuhimiza kilimo",
          "Kufariji wafiwa",
          "Kumlaza mtoto",
          "Kuwapongeza maharusi",
        ],
        1,
      ),
      finalAnswer: "Kufariji wafiwa",
      steps: [
        s(
          "Maombolezo huimbwa wakati wa msiba",
          "Dhima yake ni kufariji walioondokewa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyimbo-4",
      difficulty: "standard",
      prompt: "Soma wimbo. Dhima kuu ya wimbo huu ni ipi?",
      diagram: nyimboKaziWimbo,
      answer: mcq(
        [
          "Kuhimiza wakulima kufanya kazi pamoja kwa bidii",
          "Kumlaza mtoto",
          "Kuomboleza msiba",
          "Kuwapongeza maharusi",
        ],
        0,
      ),
      finalAnswer: "Kuhimiza wakulima kufanya kazi pamoja kwa bidii",
      steps: [
        s(
          "Wimbo unataja kulima na kuvuna pamoja",
          "Unahimiza ushirikiano.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyimbo-5",
      difficulty: "standard",
      prompt:
        'Katika wimbo wa kazi, mistari "Hii hii! Tulime pamoja!" inayorudiwa na wote huitwaje?',
      diagram: nyimboKaziWimbo,
      answer: mcq(["Kiitikio", "Kitendawili", "Methali", "Kichwa"], 0),
      finalAnswer: "Kiitikio",
      steps: [
        s(
          "Sehemu inayorudiwa na wote ni kiitikio",
          "Mwimbaji mkuu huimba ubeti, wengine huitikia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyimbo-6",
      difficulty: "advanced",
      prompt:
        "Kwaya ya shule inaimba wimbo kuhusu kupanda miti ili kutunza mazingira. Dhima kuu ya wimbo huu ni ipi?",
      diagram: nyimboTable(false),
      answer: mcq(
        [
          "Kumlaza mtoto",
          "Kuelimisha na kuhamasisha jamii kuhusu mazingira",
          "Kuomboleza wafu",
          "Kutoa tangazo la harusi",
        ],
        1,
      ),
      finalAnswer: "Kuelimisha na kuhamasisha jamii kuhusu mazingira",
      steps: [
        s(
          "Wimbo unahusu kupanda miti",
          "Unatoa ujumbe wa kutunza mazingira.",
          "M1",
        ),
        s(
          "Dhima ni kuelimisha na kuhamasisha",
          "Nyimbo hufundisha jamii mambo muhimu.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kusikiliza7: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "mazungumzo-na-matamshi",
      title: "Mazungumzo na matamshi",
      description:
        "Salamu, adabu za mazungumzo na matamshi sahihi ya sauti ngumu za Kiswahili.",
      concepts: [adabuSalamu, matamshiBora],
    },
    {
      slug: "fasihi-simulizi",
      title: "Fasihi simulizi",
      description: "Hadithi, methali, vitendawili na nyimbo za jamii.",
      concepts: [tanzuFasihi, nyimbo],
    },
  ],
};
