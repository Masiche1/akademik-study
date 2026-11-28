import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 10 — expansion strand B.
 * Inashughulikia mada MPYA zisizojitokeza kwenye nyuzi zilizopo:
 * ufasiri (msamiati na tafsiri ya sentensi, tafsiri ya vifungu
 * na mbinu) na utamaduni (mila na desturi, methali, vitendawili
 * na misemo). Funguo za maswali zinaanza na "k10b-" ili ziwe
 * za kipekee kabisa. */

/* ------------------------------------------------------------------ */
/* Sehemu za pamoja                                                   */
/* ------------------------------------------------------------------ */

const mbinuUfasiri = flow(
  "Hatua za kuufasiri kifungu",
  [
    [
      "Soma na elewa",
      "Soma kifungu mara mbili; elewa maana ya jumla kabla ya kutafsiri.",
      "people",
    ],
    [
      "Tambua msamiati",
      "Tambua maneno muhimu kama vitenzi, nyakati na viashiria.",
      "cog",
    ],
    [
      "Tafsiri sentensi kwa sentensi",
      "Tafsiri kila sentensi kwa mkondo wake; uweke taabu za msamiati mahali pale.",
      "layers",
    ],
    [
      "Rejesha na sahihisha",
      "Rerejea tafsiri kwa usahihi wa kisarufi na mtiririko wa mawazo.",
      "check",
    ],
  ],
  { caption: "Hatua nne za ufasiri." },
);

const ufasiriMfano = passage(
  "prose",
  [
    "Mwanafunzi alisoma kitabu kizuri sana machalizoni mwa wiki. Alikumpa rafiki yake muhtasari wake baadaye.",
    "“Mwanafunzi alisoma kitabu kizuri sana mwishoni mwa wiki. Alimpa rafiki yake muhtasari wake baadaye.”",
  ],
  {
    title: "Mfano wa tafsiri kati ya Kiswahili na Kiingereza",
    caption: "Sentensi moja tafsiriwa kwenye lugha mbili.",
  },
);

const muundoMila = table(
  ["Kipengele", "Maelezo", "Mfano"],
  [
    ["Mila", "Mila ni desturi, taratibu au tabia za jamii", "Kuheshimu wazee"],
    ["Desturi", "Desturi ni tabia maalum ya jamii", "Kumshika mkono mzee"],
    ["Hadithi", "Hadithi hutufundisha maadili na historia", "Hadithi za mababu"],
    ["Urithi", "Mila na desturi hufundishwa kizazi kwa kizazi", "Mila ya kienyeji"],
  ],
  "Vipengele vya utamaduni wa Kiafrika",
);

const methaliJedwali = table(
  ["Methali", "Maana", "Matumizi"],
  [
    ["Haraka haraka haina baraka", "Kufanya haraka huleta makosa", "Kufanya kazi kwa pupa"],
    ["Polepole ndiyo mwendo", "Kuwa na uvumilivu na subira", "Kutetea subira katika kazi"],
    ["Asiye na militia arifa", "Mtu asiye na jamii hupotea", "Kuhimiza ushirikiano"],
    ["Mgeni siku mbili, mgeni wa tatu ni mwenyeji", "Mgeni akichukua muda msimu hufanikiwa", "Kufungua milango kwa wageni"],
  ],
  "Methali za Kiswahili",
);

const ufanisiMfano = passage(
  "prose",
  [
    "Wigili wasilisha ripoti zao kwa idhini. Kaimu wa kamati anasoma ripoti na kuchunguza maudhui. Tafsiri ya ripoti hupatikana kwa urahisi iwapo msamiati unaofaa unatumika.",
  ],
  {
    title: "Kifungu cha ufahamu",
    caption: "Kifungu kifupi cha kufanyia ufasiri.",
  },
);

/* ------------------------------------------------------------------ */
/* 1. Msamiati na tafsiri ya sentensi                                */
/* ------------------------------------------------------------------ */

const msamiati = makeConcept({
  slug: "k10b-msamiati",
  title: "Msamiati na tafsiri ya sentensi",
  summary:
    "Ufasiri ni kubadili maneno au sentensi kutoka lugha moja kwenda nyingine bila kupoteza maana. Jifunze msamiati na mistria ya kutafsiri sentensi.",
  lesson: {
    objectives: [
      "Kueleza maana ya ufasiri na msamiati",
      "Kutafsiri sentensi rahisi kutoka Kiingereza hadi Kiswahili na kinyume chake",
      "Kuitambua na kusahihisha makosa ya kawaida ya ufasiri",
    ],
    explanation: [
      "Ufasiri ni kubadili maneno au sentensi kutoka lugha moja kwenda nyingine bila kupoteza maana. Mfasiri anahitaji kujua msamiati wa lugha zote mbili. Msamiati ni mkusanyiko wa maneno au misamiati na maana zake.",
      "Tafsiri ya sentensi ni kuhamisha maana ya sentensi moja kutoka lugha moja kwenda nyingine. Kiingereza na Kiswahili zina tofauti za sarufi na msamiati. Misingi ni kwamba sentensi lazima iwe na kitenzi, kiima na idadi sahihi ya nafsi na wakati.",
      "Kuna makosa ya kawaida katika ufasiri: kutafsiri neno kwa neno bila kuelewa maana ya jumla, kupoteza kitendwa au kitenzi, na kukosea nafsi au wakati. Ni bora kusoma sentensi nzima kwanza kisha kutafsiri hitimisho wake.",
      "Mfano: 'She reads books every day' tafsiriwa kuwa 'Yeye husoma vitabu kila siku.' 'I am going to school' tafsiriwa kuwa 'Minaenda shuleni' au 'Ninaenda shuleni.' Kila sentensi lazima iwe na mtiririko wa mawazo na usahihi wa kisarufi.",
    ],
    keyFacts: [
      {
        title: "Ufasiri",
        statement:
          "Kubadili maneno au sentensi kutoka lugha moja kwenda nyingine bila kupoteza maana.",
      },
      {
        title: "Msamiati",
        statement: "Mkusanyiko wa maneno na maana zake katika lugha.",
      },
      {
        title: "Tafsiri ya sentensi",
        statement: "Kuhamisha maana ya sentensi kutoka lugha moja kwenda nyingine.",
      },
      {
        title: "Makosa ya ufasiri",
        statement: "Kutafsiri neno kwa neno, kupoteza kitendwa na kukosea nafsi au wakati.",
      },
    ],
    workedExample: {
      problem:
        "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'We are learning Kiswahili.'",
      steps: [
        "Tambua nafsi: we = sisi",
        "Tambua wakati: are learning = tunajifunza",
        "Tafsiri sentensi: 'Sisi tunajifunza Kiswahili.'",
      ],
      answer: "Sisi tunajifunza Kiswahili.",
    },
    commonMistakes: [
      "Kutafsiri neno kwa neno bila kuelewa maana ya sentensi",
      "Kupoteza kitendwa au kitenzi katika sentensi",
      "Kukosea nafsi au wakati katika tafsiri",
    ],
    realLifeLink:
      "Ufasiri hutumika katika mitihani, kazi za kimataifa, na mawasiliano kati ya watu wa lugha tofauti.",
    diagrams: [ufasiriMfano, mbinuUfasiri],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufasiri",
      statement:
        "Ufasiri ni kubadili maneno au sentensi kutoka lugha moja kwenda nyingine bila kupoteza maana.",
    },
    {
      kind: "convention",
      title: "Sentensi sahihi",
      statement:
        "Sentensi iliyotafsiriwa lazima iwe na kitenzi, kiima, nafsi na wakati sahihi.",
    },
  ],
  questions: [
    q1(
      "k10b-msamiati-01",
      "foundation",
      "Ufasiri ni nini?",
      mcq(
        [
          "Kubadili maneno kutoka lugha moja kwenda nyingine",
          "Kuandika sentensi kwa lugha ya Kiswahili",
          "Kusoma sentensi kwa sauti",
          "Kuchambua sentensi kwa makini",
        ],
        0,
      ),
      "Kubadili maneno kutoka lugha moja kwenda nyingine",
      ["Ufasiri ni kubadili maneno au sentensi kutoka lugha moja kwenda nyingine."],
    ),
    q1(
      "k10b-msamiati-02",
      "foundation",
      "Msamiati ni nini?",
      mcq(
        [
          "Mkusanyiko wa maneno na maana zake",
          "Mkusanyiko wa sentensi fupi",
          "Mkusanyiko wa hadithi",
          "Mkusanyiko wa mashairi",
        ],
        0,
      ),
      "Mkusanyiko wa maneno na maana zake",
      ["Msamiati ni mkusanyiko wa maneno na maana zake."],
    ),
    q1(
      "k10b-msamiati-03",
      "foundation",
      "Tafsiri ya sentensi ni nini?",
      mcq(
        [
          "Kuhamisha maana ya sentensi kutoka lugha moja kwenda nyingine",
          "Kuandika sentensi kwa ufupi",
          "Kusoma sentensi kwa sauti",
          "Kuandika sentensi kwa mkato",
        ],
        0,
      ),
      "Kuhamisha maana ya sentensi kutoka lugha moja kwenda nyingine",
      ["Tafsiri ya sentensi ni kuhamisha maana ya sentensi kutoka lugha moja kwenda nyingine."],
    ),
    q1(
      "k10b-msamiati-04",
      "foundation",
      "Mfasiri anahitaji kujua nini?",
      mcq(
        [
          "Msamiati wa lugha zote mbili",
          "Sarufi ya lugha moja tu",
          "Maandishi ya lugha moja tu",
          "Sauti ya lugha moja tu",
        ],
        0,
      ),
      "Msamiati wa lugha zote mbili",
      ["Mfasiri anahitaji kujua msamiati wa lugha zote mbili."],
    ),
    q1(
      "k10b-msamiati-05",
      "foundation",
      "Sentensi 'I am a student' tafsiriwa kuwa:",
      text([
        "Mimi ni mwanafunzi",
        "Mimi ni mwanafunzi.",
        "Mimi ni mwanafunzi",
      ]),
      "Mimi ni mwanafunzi",
      ["'I am a student' = 'Mimi ni mwanafunzi.'"],
    ),
    bq({
      key: "k10b-msamiati-06",
      difficulty: "foundation",
      prompt: "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'He is reading a book.'",
      answer: text(["Yeye anasoma kitabu", "Yeye anasoma kitabu."]),
      finalAnswer: "Yeye anasoma kitabu.",
      steps: [
        ["He = yeye", "Tambua nafsi", "A1"],
        ["is reading = anasoma", "Tambua wakati", "A1"],
        ["a book = kitabu", "Tambua msamiati", "A1"],
      ],
    }),
    q1(
      "k10b-msamiati-08",
      "foundation",
      "Sentensi 'They are playing football' tafsiriwa kuwa:",
      text([
        "Wao wanacheza mpira",
        "Wao wanacheza mpira.",
        "Wao wanacheza mpira",
      ]),
      "Wao wanacheza mpira",
      ["'They are playing football' = 'Wao wanacheza mpira.'"],
    ),
    q1(
      "k10b-msamiati-09",
      "foundation",
      "Sentensi 'She is a teacher' tafsiriwa kuwa:",
      text(["Yeye ni mwalimu", "Yeye ni mwalimu.", "Yeye ni mwalimu"]),
      "Yeye ni mwalimu",
      ["'She is a teacher' = 'Yeye ni mwalimu.'"],
    ),
    bq({
      key: "k10b-msamiati-10",
      difficulty: "foundation",
      prompt: "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'I am eating rice.'",
      answer: text(["Mimi ninakula wali", "Mimi ninakula wali."]),
      finalAnswer: "Mimi ninakula wali.",
      steps: [
        ["I = mimi", "Tambua nafsi", "A1"],
        ["am eating = ninakula", "Tambua wakati", "A1"],
        ["rice = wali", "Tambua msamiati", "A1"],
      ],
    }),
    bq({
      key: "k10b-msamiati-12",
      difficulty: "standard",
      prompt: "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'We are learning Kiswahili.'",
      answer: text(["Sisi tunajifunza Kiswahili", "Sisi tunajifunza Kiswahili."]),
      finalAnswer: "Sisi tunajifunza Kiswahili.",
      steps: [
        ["We = sisi", "Tambua nafsi", "A1"],
        ["are learning = tunajifunza", "Tambua wakati", "A1"],
        ["Kiswahili = Kiswahili", "Tambua msamiati", "A1"],
      ],
    }),
    q1(
      "k10b-msamiati-13",
      "standard",
      "Sentensi 'He is going to the market' tafsiriwa kuwa:",
      text([
        "Yeye anaenda sokoni",
        "Yeye anaenda sokoni.",
        "Yeye anaenda sokoni",
      ]),
      "Yeye anaenda sokoni",
      ["'He is going to the market' = 'Yeye anaenda sokoni.'"],
    ),
    bq({
      key: "k10b-msamiati-14",
      difficulty: "standard",
      prompt: "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'They are writing letters.'",
      answer: text(["Wao wanaandika barua", "Wao wanaandika barua."]),
      finalAnswer: "Wao wanaandika barua.",
      steps: [
        ["They = wao", "Tambua nafsi", "A1"],
        ["are writing = wanaandika", "Tambua wakati", "A1"],
        ["letters = barua", "Tambua msamiati", "A1"],
      ],
    }),
    q1(
      "k10b-msamiati-15",
      "standard",
      "Sentensi 'I am reading a book' tafsiriwa kuwa:",
      text(["Mimi ninakusoma kitabu", "Mimi ninakusoma kitabu.", "Mimi ninakusoma kitabu"]),
      "Mimi ninakusoma kitabu",
      ["'I am reading a book' = 'Mimi ninakusoma kitabu.'"],
    ),
    bq({
      key: "k10b-msamiati-16",
      difficulty: "standard",
      prompt: "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'She is singing a song.'",
      answer: text(["Yeye anaimba wimbo", "Yeye anaimba wimbo."]),
      finalAnswer: "Yeye anaimba wimbo.",
      steps: [
        ["She = yeye", "Tambua nafsi", "A1"],
        ["is singing = anaimba", "Tambua wakati", "A1"],
        ["a song = wimbo", "Tambua msamiati", "A1"],
      ],
    }),
    q1(
      "k10b-msamiati-17",
      "standard",
      "Sentensi 'We are playing in the field' tafsiriwa kuwa:",
      text([
        "Sisi tunacheza uwanjani",
        "Sisi tunacheza uwanjani.",
        "Sisi tunacheza uwanjani",
      ]),
      "Sisi tunacheza uwanjani",
      ["'We are playing in the field' = 'Sisi tunacheza uwanjani.'"],
    ),
    bq({
      key: "k10b-msamiati-18",
      difficulty: "standard",
      prompt: "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'You are eating food.'",
      answer: text(["Wewe unakula chakula", "Wewe unakula chakula."]),
      finalAnswer: "Wewe unakula chakula.",
      steps: [
        ["You = wewe", "Tambua nafsi", "A1"],
        ["are eating = unakula", "Tambua wakati", "A1"],
        ["food = chakula", "Tambua msamiati", "A1"],
      ],
    }),
    q1(
      "k10b-msamiati-19",
      "standard",
      "Sentensi 'He is a farmer' tafsiriwa kuwa:",
      text(["Yeye ni mkulima", "Yeye ni mkulima.", "Yeye ni mkulima"]),
      "Yeye ni mkulima",
      ["'He is a farmer' = 'Yeye ni mkulima.'"],
    ),
    bq({
      key: "k10b-msamiati-20",
      difficulty: "advanced",
      prompt:
        "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'They are going to the school.'",
      answer: text(["Wao wanaenda shuleni", "Wao wanaenda shuleni."]),
      finalAnswer: "Wao wanaenda shuleni.",
      steps: [
        ["They = wao", "Tambua nafsi", "A1"],
        ["are going = wanaenda", "Tambua wakati", "A1"],
        ["to the school = shuleni", "Tambua mahali", "A1"],
      ],
    }),
    bq({
      key: "k10b-msamiati-21",
      difficulty: "advanced",
      prompt:
        "Tafsirisha sentensi ya Kiingereza na ueleze makosa ya kawaida ya ufasiri.",
      answer: text([
        "kutafsiri neno kwa neno",
        "kupoteza kitendwa",
        "kukosea nafsi au wakati",
      ]),
      finalAnswer: "Makosa ya kawaida ni kutafsiri neno kwa neno, kupoteza kitendwa na kukosea nafsi au wakati.",
      steps: [
        ["Kutafsiri neno kwa neno", "Meme ya kwanza", "A1"],
        ["Kupoteza kitendwa", "Meme ya pili", "A1"],
        ["Kukosea nafsi au wakati", "Meme ya tatu", "A1"],
      ],
    }),
    q1(
      "k10b-msamiati-22",
      "advanced",
      "Sentensi 'She is a beautiful girl' tafsiriwa kuwa:",
      text(["Yeye ni msichana mzuri", "Yeye ni msichana mzuri.", "Yeye ni msichana mzuri"]),
      "Yeye ni msichana mzuri",
      ["'She is a beautiful girl' = 'Yeye ni msichana mzuri.'"],
    ),
    bq({
      key: "k10b-msamiati-23",
      difficulty: "advanced",
      prompt:
        "Tafsiri sentensi hii kutoka Kiingereza hadi Kiswahili: 'We are reading a story.'",
      answer: text(["Sisi tunasoma hadithi", "Sisi tunasoma hadithi."]),
      finalAnswer: "Sisi tunasoma hadithi.",
      steps: [
        ["We = sisi", "Tambua nafsi", "A1"],
        ["are reading = tunasoma", "Tambua wakati", "A1"],
        ["a story = hadithi", "Tambua msamiati", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Tafsiri ya vifungu na mbinu za ufasiri                          */
/* ------------------------------------------------------------------ */

const vifungu = makeConcept({
  slug: "k10b-vifungu",
  title: "Tafsiri ya vifungu na mbinu za ufasiri",
  summary:
    "Ufasiri wa kifungu unahitaji uelewa wa sentensi na maktaba ya msamiati. Jifunze mbinu za ufasiri na makosa ya kufuta.",
  lesson: {
    objectives: [
      "Kutafsiri vifungu vifupi kutoka Kiingereza hadi Kiswahili",
      "Kueleza mbinu za ufasiri wa kifungu",
      "Kuchambua makosa ya ufasiri wa kifungu",
    ],
    explanation: [
      "Vifungu ni vifungu vya maneno yanayofanana na sentensi. Ufasiri wa kifungu unahitaji uelewa wa sentensi na msamiati. Mbinu za ufasiri ni kusoma kifungu mara mbili, kutafsiri sentensi kwa sentensi, na kurejesha kwa usahihi wa kisarufi.",
      "Mbinu ya kwanza ni kusoma kifungu mara mbili. Mbinu ya pili ni kutafsiri sentensi kwa sentensi. Mbinu ya tatu ni kurejesha kwa usahihi wa kisarufi na mtiririko wa mawazo. Mbinu ya nne ni kutumia kamusi na maktaba ya msamiati.",
      "Makosa ya ufasiri wa kifungu ni kutafsiri neno kwa neno, kupoteza kitendwa, kukosea nafsi au wakati, na kutotumia kamusi. Ni bora kusoma kifungu nzima kisha kutafsiri hitimisho wake.",
      "Mfano: 'The quick brown fox jumps over the lazy dog' tafsiriwa kuwa 'Mbweha mweupe huruka juu ya mbwa mvivu.' Kila kifungu lazima iwe na mtiririko wa mawazo na usahihi wa kisarufi.",
    ],
    keyFacts: [
      {
        title: "Vifungu",
        statement: "Vifungu vya maneno yanayofanana na sentensi.",
      },
      {
        title: "Mbinu za ufasiri",
        statement: "Kusoma mara mbili, kutafsiri sentensi kwa sentensi, kurejesha na kutumia kamusi.",
      },
      {
        title: "Makosa ya ufasiri",
        statement: "Kutafsiri neno kwa neno, kupoteza kitendwa, kukosea nafsi na wakati.",
      },
      {
        title: "Kamusi",
        statement: "Maktaba ya msamiati inayosaidia ufasiri.",
      },
    ],
    workedExample: {
      problem:
        "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The sun is shining brightly.'",
      steps: [
        "Tambua nafsi: the sun = jua",
        "Tambua wakati: is shining = inang'aa",
        "Tafsiri kifungu: 'Jua linang'aa kwa mwangaza.'",
      ],
      answer: "Jua linang'aa kwa mwangaza.",
    },
    commonMistakes: [
      "Kutafsiri neno kwa neno bila kuelewa maana ya kifungu",
      "Kupoteza kitendwa au kitenzi katika kifungu",
      "Kukosea nafsi au wakati katika tafsiri",
      "Kutotumia kamusi kwa msamiati mgumu",
    ],
    realLifeLink:
      "Ufasiri wa vifungu hutumika katika mitihani, kazi za kimataifa, na mawasiliano kati ya watu wa lugha tofauti.",
    diagrams: [ufanisiMfano, mbinuUfasiri],
  },
  principles: [
    {
      kind: "definition",
      title: "Vifungu",
      statement: "Vifungu ni vifungu vya maneno yanayofanana na sentensi.",
    },
    {
      kind: "convention",
      title: "Mbinu za ufasiri",
      statement: "Kusoma mara mbili, kutafsiri sentensi kwa sentensi, kurejesha na kutumia kamusi.",
    },
  ],
  questions: [
    q1(
      "k10b-vifungu-01",
      "foundation",
      "Vifungu ni nini?",
      mcq(
        [
          "Vifungu vya maneno yanayofanana na sentensi",
          "Vifungu vya maneno mafupi",
          "Vifungu vya maneno marefu",
          "Vifungu vya maneno ya Kiswahili",
        ],
        0,
      ),
      "Vifungu vya maneno yanayofanana na sentensi",
      ["Vifungu ni vifungu vya maneno yanayofanana na sentensi."],
    ),
    q1(
      "k10b-vifungu-02",
      "foundation",
      "Mbinu za ufasiri ni:",
      mcq(
        [
          "Kusoma mara mbili, kutafsiri sentensi kwa sentensi, kurejesha na kutumia kamusi",
          "Kusoma mara moja, kutafsiri neno kwa neno",
          "Kusoma mara tatu, kutafsiri bila kamusi",
          "Kusoma mara nne, kutafsiri bila kurejesha",
        ],
        0,
      ),
      "Kusoma mara mbili, kutafsiri sentensi kwa sentensi, kurejesha na kutumia kamusi",
      ["Mbinu za ufasiri ni kusoma mara mbili, kutafsiri sentensi kwa sentensi, kurejesha na kutumia kamusi."],
    ),
    q1(
      "k10b-vifungu-03",
      "foundation",
      "Kamusi ni nini?",
      mcq(
        [
          "Maktaba ya msamiati",
          "Maktaba ya hadithi",
          "Maktaba ya mashairi",
          "Maktaba ya riwaya",
        ],
        0,
      ),
      "Maktaba ya msamiati",
      ["Kamusi ni maktaba ya msamiati inayosaidia ufasiri."],
    ),
    q1(
      "k10b-vifungu-04",
      "foundation",
      "Makosa ya ufasiri ni:",
      mcq(
        [
          "Kutafsiri neno kwa neno, kupoteza kitendwa, kukosea nafsi na wakati",
          "Kusoma mara mbili, kutafsiri sentensi kwa sentensi",
          "Kurejesha kwa usahihi wa kisarufi",
          "Kutumia kamusi kwa msamiati mgumu",
        ],
        0,
      ),
      "Kutafsiri neno kwa neno, kupoteza kitendwa, kukosea nafsi na wakati",
      ["Makosa ya ufasiri ni kutafsiri neno kwa neno, kupoteza kitendwa, kukosea nafsi na wakati."],
    ),
    q1(
      "k10b-vifungu-05",
      "foundation",
      "Kifungu 'The sun is shining brightly' tafsiriwa kuwa:",
      text([
        "Jua linang'aa kwa mwangaza",
        "Jua linang'aa kwa mwangaza.",
        "Jua linang'aa kwa mwangaza",
      ]),
      "Jua linang'aa kwa mwangaza",
      ["'The sun is shining brightly' = 'Jua linang'aa kwa mwangaza.'"],
    ),
    bq({
      key: "k10b-vifungu-06",
      difficulty: "foundation",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The moon is bright.'",
      answer: text(["Mwezi una mwangaza", "Mwezi una mwangaza."]),
      finalAnswer: "Mwezi una mwangaza.",
      steps: [
        ["The moon = mwezi", "Tambua msamiati", "A1"],
        ["is bright = una mwangaza", "Tambua hali", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
    q1(
      "k10b-vifungu-07",
      "foundation",
      "Kifungu 'The cat is sleeping' tafsiriwa kuwa:",
      text(["Paka analala", "Paka analala.", "Paka analala"]),
      "Paka analala",
      ["'The cat is sleeping' = 'Paka analala.'"],
    ),
    q1(
      "k10b-vifungu-09",
      "foundation",
      "Kifungu 'The bird is flying' tafsiriwa kuwa:",
      text(["Ndege anaruka", "Ndege anaruka.", "Ndege anaruka"]),
      "Ndege anaruka",
      ["'The bird is flying' = 'Ndege anaruka.'"],
    ),
    bq({
      key: "k10b-vifungu-10",
      difficulty: "foundation",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The child is playing.'",
      answer: text(["Mtoto anacheza", "Mtoto anacheza."]),
      finalAnswer: "Mtoto anacheza.",
      steps: [
        ["The child = mtoto", "Tambua msamiati", "A1"],
        ["is playing = anacheza", "Tambua wakati", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
    bq({
      key: "k10b-vifungu-12",
      difficulty: "standard",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The students are reading.'",
      answer: text(["Wanafunzi wanasoma", "Wanafunzi wanasoma."]),
      finalAnswer: "Wanafunzi wanasoma.",
      steps: [
        ["The students = wanafunzi", "Tambua msamiati", "A1"],
        ["are reading = wanasoma", "Tambua wakati", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
    q1(
      "k10b-vifungu-13",
      "standard",
      "Kifungu 'The sun is shining' tafsiriwa kuwa:",
      text(["Jua linang'aa", "Jua linang'aa.", "Jua linang'aa"]),
      "Jua linang'aa",
      ["'The sun is shining' = 'Jua linang'aa.'"],
    ),
    bq({
      key: "k10b-vifungu-14",
      difficulty: "standard",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The farmer is working.'",
      answer: text(["Mkulima anafanya kazi", "Mkulima anafanya kazi."]),
      finalAnswer: "Mkulima anafanya kazi.",
      steps: [
        ["The farmer = mkulima", "Tambua msamiati", "A1"],
        ["is working = anafanya kazi", "Tambua wakati", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
    q1(
      "k10b-vifungu-15",
      "standard",
      "Kifungu 'The mother is cooking' tafsiriwa kuwa:",
      text(["Mama anapika", "Mama anapika.", "Mama anapika"]),
      "Mama anapika",
      ["'The mother is cooking' = 'Mama anapika.'"],
    ),
    bq({
      key: "k10b-vifungu-16",
      difficulty: "standard",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The father is reading.'",
      answer: text(["Baba anasoma", "Baba anasoma."]),
      finalAnswer: "Baba anasoma.",
      steps: [
        ["The father = baba", "Tambua msamiati", "A1"],
        ["is reading = anasoma", "Tambua wakati", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
    q1(
      "k10b-vifungu-17",
      "standard",
      "Kifungu 'The water is cold' tafsiriwa kuwa:",
      text(["Maji ni baridi", "Maji ni baridi.", "Maji ni baridi"]),
      "Maji ni baridi",
      ["'The water is cold' = 'Maji ni baridi.'"],
    ),
    bq({
      key: "k10b-vifungu-18",
      difficulty: "standard",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The milk is hot.'",
      answer: text(["Maziwa ni moto", "Maziwa ni moto."]),
      finalAnswer: "Maziwa ni moto.",
      steps: [
        ["The milk = maziwa", "Tambua msamiati", "A1"],
        ["is hot = ni moto", "Tambua hali", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
    q1(
      "k10b-vifungu-19",
      "standard",
      "Kifungu 'The sky is blue' tafsiriwa kuwa:",
      text(["Anga ni bluu", "Anga ni bluu.", "Anga ni bluu"]),
      "Anga ni bluu",
      ["'The sky is blue' = 'Anga ni bluu.'"],
    ),
    bq({
      key: "k10b-vifungu-20",
      difficulty: "advanced",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The quick brown fox jumps over the lazy dog.'",
      answer: text(["Mbweha mweupe huruka juu ya mbwa mvivu", "Mbweha mweupe huruka juu ya mbwa mvivu."]),
      finalAnswer: "Mbweha mweupe huruka juu ya mbwa mvivu.",
      steps: [
        ["The quick brown fox = mbweha mweupe", "Tambua msamiati", "A1"],
        ["jumps over = huruka juu ya", "Tambua kitenzi", "A1"],
        ["the lazy dog = mbwa mvivu", "Tambua msamiati", "A1"],
      ],
    }),
    bq({
      key: "k10b-vifungu-21",
      difficulty: "advanced",
      prompt: "Tafsirisha kifungu cha Kiingereza na ueleze mbinu ya ufasiri.",
      answer: text([
        "Mbweha mweupe huruka juu ya mbwa mvivu",
        "Mbweha mweupe huruka juu ya mbwa mvivu.",
      ]),
      finalAnswer: "'The quick brown fox jumps over the lazy dog' = 'Mbweha mweupe huruka juu ya mbwa mvivu.'",
      steps: [
        ["Kusoma mara mbili", "Hatua ya kwanza", "A1"],
        ["Kutafsiri sentensi kwa sentensi", "Hatua ya pili", "A1"],
        ["Kurejesha kwa usahihi", "Hatua ya tatu", "A1"],
      ],
    }),
    q1(
      "k10b-vifungu-22",
      "advanced",
      "Kifungu 'The rain is falling' tafsiriwa kuwa:",
      text(["Mvua inanyesha", "Mvua inanyesha.", "Mvua inanyesha"]),
      "Mvua inanyesha",
      ["'The rain is falling' = 'Mvua inanyesha.'"],
    ),
    bq({
      key: "k10b-vifungu-23",
      difficulty: "advanced",
      prompt: "Tafsiri kifungu hiki kutoka Kiingereza hadi Kiswahili: 'The wind is blowing.'",
      answer: text(["Upepo unavuma", "Upepo unavuma."]),
      finalAnswer: "Upepo unavuma.",
      steps: [
        ["The wind = upepo", "Tambua msamiati", "A1"],
        ["is blowing = unavuma", "Tambua wakati", "A1"],
        ["Tafsiri kifungu", "Toa tafsiri sahihi", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Mila na desturi                                                */
/* ------------------------------------------------------------------ */

const mila = makeConcept({
  slug: "k10b-mila",
  title: "Mila na desturi za jamii",
  summary:
    "Mila na desturi ni tabia za jamii zinazofushwa kizazi kwa kizazi. Jifunze akazi za mila na umuhimu wake.",
  lesson: {
    objectives: [
      "Kueleza maana ya mila na desturi",
      "Kujua akazi za mila na desturi za jamii",
      "Kueleza umuhimu wa mila na desturi katika jamii",
    ],
    explanation: [
      "Mila ni desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi. Desturi ni tabia maalum ya jamii. Mila na desturi hutofautiana kulingana na jamii na eneo.",
      "Akazi za mila na desturi ni Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii na Kuheshimu mali. Mila na desturi husaidia jamii kuwa na utulivu na amani.",
      "Umuhimu wa mila na desturi ni kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii, na kuimarisha urithi wa kienyeji. Mila na desturi husaidia vizazi vipya kujua historia na tabia za mababu.",
      "Mfano: 'Kuheshimu wazee' ni mila ya Kiafrika. 'Kumshika mkono mzee' ni desturi ya heshima. 'Kufanya kazi kwa bidii' ni mila ya kazi. 'Kuheshimu mali' ni desturi ya ulinzi. Mila na desturi ni sehemu ya utamaduni wa Afrika.",
    ],
    keyFacts: [
      {
        title: "Mila",
        statement: "Desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi.",
      },
      {
        title: "Desturi",
        statement: "Tabia maalum ya jamii.",
      },
      {
        title: "Akazi za mila",
        statement: "Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii, Kuheshimu mali.",
      },
      {
        title: "Umuhimu",
        statement: "Kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii.",
      },
    ],
    workedExample: {
      problem:
        "Eleza mila na desturi za jamii na umuhimu wake.",
      steps: [
        "Mila ni desturi, taratibu au tabia za jamii",
        "Desturi ni tabia maalum ya jamii",
        "Umuhimu ni kuhifadhi utamaduni na kufundisha maadili",
      ],
      answer:
        "Mila na desturi ni tabia za jamii zinazofushwa kizazi kwa kizazi na husaidia kuhifadhi utamaduni na kufundisha maadili.",
    },
    commonMistakes: [
      "Kuchanganya mila na desturi",
      "Kudhani mila na desturi ni sawa na sheria",
      "Kusahau umuhimu wa mila na desturi katika jamii",
    ],
    realLifeLink:
      "Mila na desturi hutumika katika harusi, mazishi, sherehe za kienyeji, na maisha ya kila siku ya jamii.",
    diagrams: [muundoMila, mbinuUfasiri],
  },
  principles: [
    {
      kind: "definition",
      title: "Mila",
      statement: "Mila ni desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi.",
    },
    {
      kind: "convention",
      title: "Desturi",
      statement: "Desturi ni tabia maalum ya jamii.",
    },
  ],
  questions: [
    q1(
      "k10b-mila-01",
      "foundation",
      "Mila ni nini?",
      mcq(
        [
          "Desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi",
          "Sheria ya serikali",
          "Kiu ya kidini",
          "Taratibu za shule",
        ],
        0,
      ),
      "Desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi",
      ["Mila ni desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi."],
    ),
    q1(
      "k10b-mila-02",
      "foundation",
      "Desturi ni nini?",
      mcq(
        [
          "Tabia maalum ya jamii",
          "Sheria ya serikali",
          "Kiu ya kidini",
          "Taratibu za shule",
        ],
        0,
      ),
      "Tabia maalum ya jamii",
      ["Desturi ni tabia maalum ya jamii."],
    ),
    q1(
      "k10b-mila-03",
      "foundation",
      "Akazi za mila ni:",
      mcq(
        [
          "Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii, Kuheshimu mali",
          "Kula chakula, Kulala, Kufanya kazi",
          "Kusoma kitabu, Kuandika insha, Kujifunza",
          "Kuheshimu mali, Kula chakula, Kulala",
        ],
        0,
      ),
      "Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii, Kuheshimu mali",
      ["Akazi za mila ni Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii, Kuheshimu mali."],
    ),
    q1(
      "k10b-mila-04",
      "foundation",
      "Umuhimu wa mila na desturi ni:",
      mcq(
        [
          "Kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii",
          "Kufanya kazi kwa bidii, Kuheshimu mali",
          "Kuheshimu wazee, Kuheshimu wageni",
          "Kula chakula, Kulala, Kufanya kazi",
        ],
        0,
      ),
      "Kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii",
      ["Umuhimu wa mila na desturi ni kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii."],
    ),
    q1(
      "k10b-mila-05",
      "foundation",
      "Mila na desturi hutofautiana kulingana na:",
      mcq(
        ["Jamii na eneo", "Mtu na mke", "Shule na darasa", "Miji na vijiji"],
        0,
      ),
      "Jamii na eneo",
      ["Mila na desturi hutofautiana kulingana na jamii na eneo."],
    ),
    bq({
      key: "k10b-mila-06",
      difficulty: "foundation",
      prompt: "Eleza mila na desturi za jamii.",
      answer: text([
        "Mila ni desturi, taratibu au tabia za jamii",
        "Desturi ni tabia maalum ya jamii",
      ]),
      finalAnswer: "Mila ni desturi, taratibu au tabia za jamii; desturi ni tabia maalum ya jamii.",
      steps: [
        ["Mila ni desturi, taratibu au tabia za jamii", "Eleza mila", "A1"],
        ["Desturi ni tabia maalum ya jamii", "Eleza desturi", "A1"],
      ],
    }),
    q1(
      "k10b-mila-07",
      "foundation",
      "Kuheshimu wazee ni:",
      mcq(
        ["Mila ya Kiafrika",
          "Desturi ya Kiafrika",
          "Sheria ya serikali",
          "Kiu ya kidini"],
        0,
      ),
      "Mila ya Kiafrika",
      ["Kuheshimu wazee ni mila ya Kiafrika."],
    ),
    q1(
      "k10b-mila-09",
      "foundation",
      "Kufanya kazi kwa bidii ni:",
      mcq(
        ["Mila ya kazi",
          "Desturi ya Kiafrika",
          "Sheria ya serikali",
          "Kiu ya kidini"],
        0,
      ),
      "Mila ya kazi",
      ["Kufanya kazi kwa bidii ni mila ya kazi."],
    ),
    bq({
      key: "k10b-mila-10",
      difficulty: "foundation",
      prompt: "Eleza akazi za mila na desturi za jamii.",
      answer: text([
        "Kuheshimu wazee",
        "Kuheshimu wageni",
        "Kufanya kazi kwa bidii",
        "Kuheshimu mali",
      ]),
      finalAnswer: "Akazi za mila ni Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii, Kuheshimu mali.",
      steps: [
        ["Kuheshimu wazee", "Akazi ya kwanza", "A1"],
        ["Kuheshimu wageni", "Akazi ya pili", "A1"],
        ["Kufanya kazi kwa bidii", "Akazi ya tatu", "A1"],
        ["Kuheshimu mali", "Akazi ya nne", "A1"],
      ],
    }),
    bq({
      key: "k10b-mila-12",
      difficulty: "standard",
      prompt: "Tofautisha mila na desturi.",
      answer: text([
        "Mila ni desturi, taratibu au tabia za jamii; desturi ni tabia maalum ya jamii",
        "Mila ni desturi; desturi ni tabia maalum",
      ]),
      finalAnswer: "Mila ni desturi, taratibu au tabia za jamii; desturi ni tabia maalum ya jamii.",
      steps: [
        ["Mila ni desturi, taratibu au tabia za jamii", "Eleza mila", "A1"],
        ["Desturi ni tabia maalum ya jamii", "Eleza desturi", "A1"],
      ],
    }),
    q1(
      "k10b-mila-13",
      "standard",
      "Mila na desturi hutofautiana kulingana na:",
      mcq(
        ["Jamii na eneo",
          "Mtu na mke",
          "Shule na darasa",
          "Miji na vijiji"],
        0,
      ),
      "Jamii na eneo",
      ["Mila na desturi hutofautiana kulingana na jamii na eneo."],
    ),
    bq({
      key: "k10b-mila-14",
      difficulty: "standard",
      prompt: "Eleza umuhimu wa mila na desturi katika jamii.",
      answer: text([
        "Kuhifadhi utamaduni",
        "Kufundisha maadili",
        "Kuunganisha jamii",
        "Kuimarisha urithi wa kienyeji",
      ]),
      finalAnswer: "Umuhimu wa mila na desturi ni kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii na kuimarisha urithi wa kienyeji.",
      steps: [
        ["Kuhifadhi utamaduni", "Umuhimu wa kwanza", "A1"],
        ["Kufundisha maadili", "Umuhimu wa pili", "A1"],
        ["Kuunganisha jamii", "Umuhimu wa tatu", "A1"],
      ],
    }),
    q1(
      "k10b-mila-15",
      "standard",
      "Kuheshimu mali ni:",
      mcq(
        ["Desturi ya ulinzi",
          "Mila ya Kiafrika",
          "Sheria ya serikali",
          "Kiu ya kidini"],
        0,
      ),
      "Desturi ya ulinzi",
      ["Kuheshimu mali ni desturi ya ulinzi."],
    ),
    bq({
      key: "k10b-mila-16",
      difficulty: "standard",
      prompt: "Eleza mila ni nini kwa maneno matano.",
      answer: text([
        "Mila ni desturi, taratibu au tabia za jamii",
        "Mila ni desturi za jamii zinazofushwa kizazi kwa kizazi",
      ]),
      finalAnswer: "Mila ni desturi, taratibu au tabia za jamii zinazofushwa kizazi kwa kizazi.",
      steps: [
        ["Mila ni desturi, taratibu au tabia za jamii", "Eleza mila", "A1"],
        ["Mila hufushwa kizazi kwa kizazi", "Ongeza ufafanuzi", "A1"],
      ],
    }),
    q1(
      "k10b-mila-17",
      "standard",
      "Ni ipi kati ya yafuatayo ni desturi ya heshima?",
      mcq(
        ["Kumshika mkono mzee unapomsalimia",
          "Kula chakula bila kuosha mikono",
          "Kucheza mpira bila nguo",
          "Kulala mchana mzima",
        ],
        0,
      ),
      "Kumshika mkono mzee unapomsalimia",
      ["Kumshika mkono mzee unapomsalimia ni desturi ya heshima."],
    ),
    bq({
      key: "k10b-mila-18",
      difficulty: "standard",
      prompt: "Taja akazi nne za mila na desturi za jamii.",
      answer: text([
        "Kuheshimu wazee",
        "Kuheshimu wageni",
        "Kufanya kazi kwa bidii",
        "Kuheshimu mali",
      ]),
      finalAnswer: "Akazi za mila ni Kuheshimu wazee, Kuheshimu wageni, Kufanya kazi kwa bidii, Kuheshimu mali.",
      steps: [
        ["Kuheshimu wazee", "Akazi ya kwanza", "A1"],
        ["Kuheshimu wageni", "Akazi ya pili", "A1"],
        ["Kufanya kazi kwa bidii", "Akazi ya tatu", "A1"],
        ["Kuheshimu mali", "Akazi ya nne", "A1"],
      ],
    }),
    q1(
      "k10b-mila-19",
      "standard",
      "Ni-ipi muhimu zaidi ya mila na desturi katika jamii?",
      mcq(
        [
          "Kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii",
          "Kufanya kazi kwa bidii, Kuheshimu mali",
          "Kuheshimu wazee, Kuheshimu wageni",
          "Kula chakula, Kulala, Kufanya kazi",
        ],
        0,
      ),
      "Kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii",
      ["Umuhimu wa mila na desturi ni kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii."],
    ),
    bq({
      key: "k10b-mila-20",
      difficulty: "advanced",
      prompt: "Tathmini umuhimu wa mila na desturi katika jamii.",
      answer: text([
        "Kuhifadhi utamaduni",
        "Kufundisha maadili",
        "Kuunganisha jamii",
        "Kuimarisha urithi wa kienyeji",
      ]),
      finalAnswer: "Mila na desturi ni muhimu kwa sababu huhifadhi utamaduni, kufundisha maadili, kuunganisha jamii na kuimarisha urithi wa kienyeji.",
      steps: [
        ["Kuhifadhi utamaduni", "Umuhimu wa kwanza", "A1"],
        ["Kufundisha maadili", "Umuhimu wa pili", "A1"],
        ["Kuunganisha jamii", "Umuhimu wa tatu", "A1"],
      ],
    }),
    bq({
      key: "k10b-mila-21",
      difficulty: "advanced",
      prompt: "Eleza mila na desturi za jamii na umuhimu wake.",
      answer: text([
        "Mila ni desturi, taratibu au tabia za jamii",
        "Desturi ni tabia maalum ya jamii",
        "Umuhimu ni kuhifadhi utamaduni na kufundisha maadili",
      ]),
      finalAnswer: "Mila ni desturi, taratibu au tabia za jamii; desturi ni tabia maalum ya jamii; umuhimu ni kuhifadhi utamaduni na kufundisha maadili.",
      steps: [
        ["Mila ni desturi, taratibu au tabia za jamii", "Eleza mila", "A1"],
        ["Desturi ni tabia maalum ya jamii", "Eleza desturi", "A1"],
        ["Umuhimu ni kuhifadhi utamaduni na kufundisha maadili", "Eleza umuhimu", "A1"],
      ],
    }),
    bq({
      key: "k10b-mila-22",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa mila na desturi katika jamii.",
      answer: text([
        "Kuhifadhi utamaduni",
        "Kufundisha maadili",
        "Kuunganisha jamii",
        "Kuimarisha urithi wa kienyeji",
      ]),
      finalAnswer: "Mila na desturi zina mchango katika kuhifadhi utamaduni, kufundisha maadili, kuunganisha jamii na kuimarisha urithi wa kienyeji.",
      steps: [
        ["Kuhifadhi utamaduni", "Mchango wa kwanza", "A1"],
        ["Kufundisha maadili", "Mchango wa pili", "A1"],
        ["Kuunganisha jamii", "Mchango wa tatu", "A1"],
      ],
    }),
    bq({
      key: "k10b-mila-23",
      difficulty: "advanced",
      prompt: "Changanua jinsi mila na desturi hufundisha vizazi vipya.",
      answer: text([
        "kwa kufundisha maadili na tabia",
        "kwa kuonyesha mienendo ya mababu",
        "kwa kutunza historia ya jamii",
      ]),
      finalAnswer: "Mila na desturi hufundisha vizazi vipya kwa kufundisha maadili, kuonyesha mienendo ya mababu na kutunza historia ya jamii.",
      steps: [
        ["Mila na desturi hufundisha maadili", "Jina la kwanza", "A1"],
        ["Hubainisha mienendo ya mababu", "Jina la pili", "A1"],
        ["Huhifadhi historia ya jamii", "Jina la tatu", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Methali, vitendawili na misemo                                 */
/* ------------------------------------------------------------------ */

const methali = makeConcept({
  slug: "k10b-methali",
  title: "Methali, vitendawili na misemo",
  summary:
    "Methali, vitendawili na misemo ni sehemu ya fasihi simulizi inayofundisha maadili. Jifunze maana na matumizi yao.",
  lesson: {
    objectives: [
      "Kueleza maana ya methali, vitendawili na misemo",
      "Kujua mifano ya methali, vitendawili na misemo",
      "Kueleza matumizi ya methali, vitendawili na misemo",
    ],
    explanation: [
      "Methali ni sentensi fupi zenye hekima inayotumika kufundisha maadili. Vitendawili ni maneno au sentensi zinazoelezea kitu kwa njia ya fumbo. Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti na maneno yake.",
      "Mifano ya methali ni 'Haraka haraka haina baraka', 'Polepole ndiyo mwendo', 'Asiye na militia arifa', 'Mgeni siku mbili, mgeni wa tatu ni mwenyeji'. Mifano ya vitendawili ni 'Nimekula ninyi mmebaki', 'Nimefika bila miguu'. Mifano ya misemo ni 'Kuwa na macho', 'Kuwa na mikono', 'Kuwa na miguu'.",
      "Matumizi ya methali ni kufundisha maadili, kufundisha subira, kuhimiza ushirikiano, kufungua milango kwa wageni. Matumizi ya vitendawili ni kufundisha fumbo, kufundisha logiki, kufurahisha. Matumizi ya misemo ni kuonyesha hisia, kufundisha tabia, kuonyesha busara.",
      "Mfano: 'Haraka haraka haina baraka' inafundisha subira. 'Polepole ndiyo mwendo' inafundisha uvumilivu. 'Asiye na militia arifa' inahimiza ushirikiano. 'Mgeni siku mbili, mgeni wa tatu ni mwenyeji' inafungua milango kwa wageni.",
    ],
    keyFacts: [
      {
        title: "Methali",
        statement: "Sentensi fupi zenye hekima inayotumika kufundisha maadili.",
      },
      {
        title: "Vitendawili",
        statement: "Maneno au sentensi zinazoelezea kitu kwa njia ya fumbo.",
      },
      {
        title: "Misemo",
        statement: "Maneno yanayofanana na sentensi lakini yana maana tofauti na maneno yake.",
      },
      {
        title: "Matumizi",
        statement: "Kufundisha maadili, subira, ushirikiano, kufungua milango kwa wageni.",
      },
    ],
    workedExample: {
      problem:
        "Eleza methali, vitendawili na misemo na mifano yake.",
      steps: [
        "Methali ni sentensi fupi zenye hekima",
        "Vitendawili ni maneno yanayoelezea kitu kwa fumbo",
        "Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti",
      ],
      answer:
        "Methali ni sentensi fupi zenye hekima; vitendawili ni maneno yanayoelezea kitu kwa fumbo; misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti.",
    },
    commonMistakes: [
      "Kuchanganya methali na vitendawili",
      "Kuchanganya misemo na sentensi za kawaida",
      "Kusahau matumizi ya methali, vitendawili na misemo",
    ],
    realLifeLink:
      "Methali, vitendawili na misemo hutumika katika hadithi, mashairi, tamthilia, na maisha ya kila siku ya jamii.",
    diagrams: [methaliJedwali, muundoMila],
  },
  principles: [
    {
      kind: "definition",
      title: "Methali",
      statement: "Methali ni sentensi fupi zenye hekima inayotumika kufundisha maadili.",
    },
    {
      kind: "convention",
      title: "Vitendawili",
      statement: "Vitendawili ni maneno au sentensi zinazoelezea kitu kwa njia ya fumbo.",
    },
  ],
  questions: [
    q1(
      "k10b-methali-01",
      "foundation",
      "Methali ni nini?",
      mcq(
        [
          "Sentensi fupi zenye hekima inayotumika kufundisha maadili",
          "Maneno yanayofanana na sentensi",
          "Maneno yanayofanana na sentensi lakini yana maana tofauti",
          "Sentensi fupi za kawaida",
        ],
        0,
      ),
      "Sentensi fupi zenye hekima inayotumika kufundisha maadili",
      ["Methali ni sentensi fupi zenye hekima inayotumika kufundisha maadili."],
    ),
    q1(
      "k10b-methali-02",
      "foundation",
      "Vitendawili ni nini?",
      mcq(
        [
          "Maneno au sentensi zinazoelezea kitu kwa njia ya fumbo",
          "Sentensi fupi zenye hekima",
          "Maneno yanayofanana na sentensi",
          "Sentensi fupi za kawaida",
        ],
        0,
      ),
      "Maneno au sentensi zinazoelezea kitu kwa njia ya fumbo.",
      ["Vitendawili ni maneno au sentensi zinazoelezea kitu kwa njia ya fumbo."],
    ),
    q1(
      "k10b-methali-03",
      "foundation",
      "Misemo ni nini?",
      mcq(
        [
          "Maneno yanayofanana na sentensi lakini yana maana tofauti na maneno yake",
          "Sentensi fupi zenye hekima",
          "Maneno au sentensi zinazoelezea kitu kwa njia ya fumbo",
          "Sentensi fupi za kawaida",
        ],
        0,
      ),
      "Maneno yanayofanana na sentensi lakini yana maana tofauti na maneno yake",
      ["Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti na maneno yake."],
    ),
    q1(
      "k10b-methali-04",
      "foundation",
      "Mfano wa methali ni:",
      mcq(
        [
          "Haraka haraka haina baraka",
          "Nimekula ninyi mmebaki",
          "Kuwa na macho",
          "Polepole ndiyo mwendo",
        ],
        0,
      ),
      "Haraka haraka haina baraka",
      ["Haraka haraka haina baraka ni methali."],
    ),
    q1(
      "k10b-methali-05",
      "foundation",
      "Mfano wa vitendawili ni:",
      mcq(
        [
          "Nimekula ninyi mmebaki",
          "Haraka haraka haina baraka",
          "Kuwa na macho",
          "Polepole ndiyo mwendo",
        ],
        0,
      ),
      "Nimekula ninyi mmebaki",
      ["Nimekula ninyi mmebaki ni vitendawili."],
    ),
    bq({
      key: "k10b-methali-06",
      difficulty: "foundation",
      prompt: "Eleza methali, vitendawili na misemo.",
      answer: text([
        "Methali ni sentensi fupi zenye hekima",
        "Vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo",
        "Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti",
      ]),
      finalAnswer: "Methali ni sentensi fupi zenye hekima; vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo; misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti.",
      steps: [
        ["Methali ni sentensi fupi zenye hekima", "Eleza methali", "A1"],
        ["Vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo", "Eleza vitendawili", "A1"],
        ["Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti", "Eleza misemo", "A1"],
      ],
    }),
    q1(
      "k10b-methali-08",
      "foundation",
      "Matumizi ya methali ni:",
      mcq(
        [
          "Kufundisha maadili, subira, ushirikiano",
          "Kufundisha fumbo, kufundisha logiki",
          "Kufurahisha, kufundisha tabia",
          "Kufundisha historia, kufundisha mila",
        ],
        0,
      ),
      "Kufundisha maadili, subira, ushirikiano",
      ["Matumizi ya methali ni kufundisha maadili, subira, ushirikiano."],
    ),
    q1(
      "k10b-methali-09",
      "foundation",
      "Matumizi ya vitendawili ni:",
      mcq(
        [
          "Kufundisha fumbo, kufundisha logiki",
          "Kufundisha maadili, subira, ushirikiano",
          "Kufurahisha, kufundisha tabia",
          "Kufundisha historia, kufundisha mila",
        ],
        0,
      ),
      "Kufundisha fumbo, kufundisha logiki",
      ["Matumizi ya vitendawili ni kufundisha fumbo, kufundisha logiki."],
    ),
    bq({
      key: "k10b-methali-10",
      difficulty: "foundation",
      prompt: "Eleza matumizi ya misemo.",
      answer: text([
        "Kufurahisha",
        "Kufundisha tabia",
        "Kufundisha hisia",
      ]),
      finalAnswer: "Matumizi ya misemo ni kufurahisha, kufundisha tabia na kufundisha hisia.",
      steps: [
        ["Kufurahisha", "Matumizi ya kwanza", "A1"],
        ["Kufundisha tabia", "Matumizi ya pili", "A1"],
        ["Kufundisha hisia", "Matumizi ya tatu", "A1"],
      ],
    }),
    bq({
      key: "k10b-methali-12",
      difficulty: "standard",
      prompt: "Tofautisha methali na vitendawili.",
      answer: text([
        "Methali ni sentensi fupi zenye hekima; vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo",
        "Methali ni sentensi fupi; vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo",
      ]),
      finalAnswer: "Methali ni sentensi fupi zenye hekima; vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo.",
      steps: [
        ["Methali ni sentensi fupi zenye hekima", "Eleza methali", "A1"],
        ["Vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo", "Eleza vitendawili", "A1"],
      ],
    }),
    q1(
      "k10b-methali-13",
      "standard",
      "Methali 'Polepole ndiyo mwendo' inafundisha:",
      mcq(
        [
          "Uvumilivu",
          "Subira",
          "Ushirikiano",
          "Ukarimu",
        ],
        0,
      ),
      "Uvumilivu",
      ["Methali 'Polepole ndiyo mwendo' inafundisha uvumilivu."],
    ),
    bq({
      key: "k10b-methali-14",
      difficulty: "standard",
      prompt: "Eleza matumizi ya methali.",
      answer: text([
        "Kufundisha maadili",
        "Kufundisha subira",
        "Kuhimiza ushirikiano",
        "Kufungua milango kwa wageni",
      ]),
      finalAnswer: "Matumizi ya methali ni kufundisha maadili, subira, ushirikiano na kufungua milango kwa wageni.",
      steps: [
        ["Kufundisha maadili", "Matumizi ya kwanza", "A1"],
        ["Kufundisha subira", "Matumizi ya pili", "A1"],
        ["Kuhimiza ushirikiano", "Matumizi ya tatu", "A1"],
      ],
    }),
    q1(
      "k10b-methali-15",
      "standard",
      "Methali 'Asiye na militia arifa' inahimiza:",
      mcq(
        [
          "Ushirikiano",
          "Subira",
          "Uvumilivu",
          "Ukarimu",
        ],
        0,
      ),
      "Ushirikiano",
      ["Methali 'Asiye na militia arifa' inahimiza ushirikiano."],
    ),
    bq({
      key: "k10b-methali-16",
      difficulty: "standard",
      prompt: "Tofautisha vitendawili na misemo kwa mifano.",
      answer: text([
        "Vitendawili ni fumbo; misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti",
        "Vitendawili huuliza; misemo huelezea tabia",
      ]),
      finalAnswer: "Vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo; misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti.",
      steps: [
        ["Vitendawili ni fumbo", "Tofauti ya kwanza", "A1"],
        ["Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti", "Tofauti ya pili", "A1"],
      ],
    }),
    q1(
      "k10b-methali-17",
      "standard",
      "Methali 'Mgeni siku mbili, mgeni wa tatu ni mwenyeji' inafungua:",
      mcq(
        [
          "Milango kwa wageni",
          "Milango kwa wanyama",
          "Milango kwa wavulana",
          "Milango kwa wasichana",
        ],
        0,
      ),
      "Milango kwa wageni",
      ["Methali 'Mgeni siku mbili, mgeni wa tatu ni mwenyeji' inafungua milango kwa wageni."],
    ),
    bq({
      key: "k10b-methali-18",
      difficulty: "standard",
      prompt: "Tofautisha misemo na sentensi za kawaida.",
      answer: text([
        "Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti",
        "Misemo ni maneno yanayofanana na sentensi",
      ]),
      finalAnswer: "Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti na maneno yake.",
      steps: [
        ["Misemo ni maneno yanayofanana na sentensi", "Eleza misemo", "A1"],
        ["Misemo yana maana tofauti na maneno yake", "Eleza tofauti", "A1"],
      ],
    }),
    q1(
      "k10b-methali-19",
      "standard",
      "Vitendawili 'Nimekula ninyi mmebaki' ni:",
      mcq(
        [
          "Vitendawili",
          "Methali",
          "Msemo",
          "Sentensi",
        ],
        0,
      ),
      "Vitendawili",
      ["Vitendawili 'Nimekula ninyi mmebaki' ni vitendawili."],
    ),
    bq({
      key: "k10b-methali-20",
      difficulty: "advanced",
      prompt: "Tathmini matumizi ya methali, vitendawili na misemo.",
      answer: text([
        "Kufundisha maadili",
        "Kufundisha fumbo",
        "Kufurahisha",
        "Kufundisha tabia",
      ]),
      finalAnswer: "Methali hutumika kufundisha maadili; vitendawili hutumika kufundisha fumbo; misemo hutumika kufurahisha na kufundisha tabia.",
      steps: [
        ["Kufundisha maadili", "Matumizi ya methali", "A1"],
        ["Kufundisha fumbo", "Matumizi ya vitendawili", "A1"],
        ["Kufurahisha na kufundisha tabia", "Matumizi ya misemo", "A1"],
      ],
    }),
    bq({
      key: "k10b-methali-21",
      difficulty: "advanced",
      prompt: "Eleza methali, vitendawili na misemo na mifano yake.",
      answer: text([
        "Methali ni sentensi fupi zenye hekima",
        "Vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo",
        "Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti",
      ]),
      finalAnswer: "Methali ni sentensi fupi zenye hekima; vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo; misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti.",
      steps: [
        ["Methali ni sentensi fupi zenye hekima", "Eleza methali", "A1"],
        ["Vitendawili ni maneno yanayoelezea kitu kwa njia ya fumbo", "Eleza vitendawili", "A1"],
        ["Misemo ni maneno yanayofanana na sentensi lakini yana maana tofauti", "Eleza misemo", "A1"],
      ],
    }),
    bq({
      key: "k10b-methali-22",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa methali katika jamii.",
      answer: text([
        "Kufundisha maadili",
        "Kufundisha subira",
        "Kuhimiza ushirikiano",
        "Kufungua milango kwa wageni",
      ]),
      finalAnswer: "Methali zina mchango katika kufundisha maadili, subira, ushirikiano na kufungua milango kwa wageni.",
      steps: [
        ["Kufundisha maadili", "Mchango wa kwanza", "A1"],
        ["Kufundisha subira", "Mchango wa pili", "A1"],
        ["Kuhimiza ushirikiano", "Mchango wa tatu", "A1"],
      ],
    }),
    bq({
      key: "k10b-methali-23",
      difficulty: "advanced",
      prompt: "Changanua jinsi vitendawili husaidia mtoto kufikiri.",
      answer: text([
        "kwa kufundisha fumbo na logiki",
        "kwa kutuma maneno kwa njia ya fumbo",
        "kwa kukua kiakili",
      ]),
      finalAnswer: "Vitendawili husaidia mtoto kufikiri kwa kufundisha fumbo, logiki na kutuma maneno kwa njia ya fumbo.",
      steps: [
        ["Vitendawili hufundisha fumbo", "Jina la kwanza", "A1"],
        ["Vinaboresha logiki", "Jina la pili", "A1"],
        ["Vinakuza fikra", "Jina la tatu", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili10ExpandB: StrandSeed = {
  slug: "ufasiri-utamaduni",
  title: "Ufasiri na Utamaduni",
  subStrands: [
    {
      slug: "ufasiri",
      title: "Ufasiri",
      description: "Ufasiri wa sentensi na vifungu kutoka Kiingereza hadi Kiswahili.",
      concepts: [msamiati, vifungu],
    },
    {
      slug: "utamaduni",
      title: "Mila, Desturi na Fasihi Simulizi",
      description: "Mila, desturi, methali, vitendawili na misemo za jamii.",
      concepts: [mila, methali],
    },
  ],
};
