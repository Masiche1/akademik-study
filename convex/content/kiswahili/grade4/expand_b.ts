import { bq, makeConcept, mcq, passage, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 4 — expansion strand B.
 * Covers NEW topics not in the existing strands nor in expand_a:
 * nyakati -me- na -ka-, nyakati -nge- na -po-, na ufasiri.
 * Question keys are prefixed "k4b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const nyakatiJedwali = table(
  ["Kiambishi", "Mfano", "Maana"],
  [
    ["-me-", "Amefika shuleni", "Kitendo kimekamilika"],
    ["-ka-", "Akafika akacheza", "Kitendo kinachofuata kingine"],
    ["-nge-", "Ningependa kusoma", "Matamanio au sharti"],
    ["-po-", "Nilipokuwa nyumbani", "Wakati au mahali"],
  ],
  "Nyakati nyingine za vitenzi",
);

const fasiriJedwali = table(
  ["Kiingereza", "Kiswahili", "Kiingereza", "Kiswahili"],
  [
    ["teacher", "mwalimu", "water", "maji"],
    ["book", "kitabu", "school", "shule"],
    ["friend", "rafiki", "house", "nyumba"],
    ["morning", "asubuhi", "evening", "jioni"],
  ],
  "Baadhi ya maneno ya kufasiri",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Nyakati Nyingine za Vitenzi                            */
/* ------------------------------------------------------------------ */

const nyakatiMeKa = makeConcept({
  slug: "nyakati-me-ka",
  title: "Nyakati -me- na -ka-",
  summary:
    "Nyakati -me- huonyesha kitendo kimekamilika. Nyakati -ka- huonyesha kitendo kinachofuata kingine.",
  lesson: {
    objectives: [
      "Kueleza kiambishi -me- na -ka-",
      "Kutumia vitenzi vya -me- na -ka- katika sentensi",
      "Kuchagua umbo sahihi la kitenzi",
      "Kuandika sentensi zenye nyakati -me- na -ka-",
    ],
    explanation: [
      "Kiambishi -me- huwekwa ndani ya kitenzi kuonyesha kwamba kitendo kimekamilika. Tunasema “Amekula” kumaanisha amekula tayari; “Alifika” inamaanisha alifika na yuko hapo. Kwa Kiswahili, “Amekula” ina maana amekula tayari.",
      "Kiambishi -ka- huwekwa ndani ya kitenzi kuonyesha kitendo kinachofuata kingine. Tunasema “Alifungua kitabu akasoma” yaani kwanza alifungua kitabu, kisha akasoma. Pia “Alisoma akajibu” ina maana alisoma kwanza kisha akajibu.",
      "Viambishi hivi hubadilika kufuatana na ngeli ya nomino. Kwa A-WA tunasema “amefika” na “amekula”; kwa KI-VI “kimeanguka”; kwa LI-YA “limeisha”; kwa U-I “umejaa”; kwa I-ZI “imevunjika”. Wingi hutumia a-me-, ki-... vitumishi vinavyofanana.",
      "Unapotumia -me- na -ka- pamoja, sentensi zinakuwa na maana ya mfululizo. Tunasema “Nimefunga mlango” kuonyesha kazi imekamilika, na “Alifungua kitabu akasoma” kuonyesha mfululizo wa matukio.",
    ],
    keyFacts: [
      { title: "-me-", statement: "Kitendo kimekamilika: Amekula, tumefika." },
      { title: "-ka-", statement: "Kitendo kinachofuata: Akafika akacheza." },
      {
        title: "Upatanisho",
        statement: "a-me-, ki-me-, li-me-, u-me-, i-me- kufuatana na ngeli.",
      },
      {
        title: "Tofauti",
        statement: "-me- ni kukamilika; -ka- ni mfululizo.",
      },
    ],
    workedExample: {
      problem: "Andika sentensi kwa wakati -me-: “Wanafunzi wanacheza.”",
      diagram: nyakatiJedwali,
      steps: [
        "Wanafunzi ni A-WA; kitenzi ‘kucheza’ unapokea a- kwa wingi.",
        "Ongeza -me- ndani: wamecheza. Kitendo kimekamilika.",
      ],
      answer: "Wanafunzi wamecheza.",
    },
    commonMistakes: [
      "Kuandika “amecheza” badala ya “amekula” unapokosea kiambishi",
      "Kuchanganya -me- na -ka-; -me- ni kukamilika, -ka- ni mfululizo",
      "Kusahau mabadiliko ya viambishi kwa ngeli tofauti",
    ],
    realLifeLink:
      "Unaposema “Nimefunga mlango” unapokamilisha kazi, na “Alifungua kitabu akasoma” unapouonyesha mfululizo wa matukio.",
    diagrams: [nyakatiJedwali, table(["Ngeli", "Umoja", "Wingi"], [["A-WA", "amefika", "wamefika"], ["KI-VI", "kimeanguka", "vimeanguka"], ["LI-YA", "limeisha", "yameisha"], ["U-I", "umejaa", "imejaa"], ["I-ZI", "imevunjika", "zimevunjika"]], "Upatanisho wa -me-")],
  },
  principles: [
    {
      kind: "definition",
      title: "-me-",
      statement: "Kiambishi kinachoonyesha kitendo kimekamilika.",
    },
    {
      kind: "convention",
      title: "-ka-",
      statement: "Kiambishi kinachoonyesha kitendo kinachofuata kingine.",
    },
  ],
  questions: [
    q1(
      "k4b-meka-01",
      "foundation",
      "Kiambishi -me- huonyesha nini?",
      mcq(
        [
          "Kitendo kinachoendelea",
          "Kitendo kimekamilika",
          "Kitendo kinachofuata",
          "Kitendo cha baadaye",
        ],
        1,
      ),
      "Kitendo kimekamilika",
      ["-me- huonyesha kitendo kimekamilika."],
      nyakatiJedwali,
    ),
    q1(
      "k4b-meka-02",
      "foundation",
      "Kiambishi -ka- huonyesha nini?",
      mcq(
        [
          "Kitendo kimekamilika",
          "Kitendo kinachofuata kingine",
          "Kitendo cha baadaye",
          "Kitendo cha wakati uliopita",
        ],
        1,
      ),
      "Kitendo kinachofuata kingine",
      ["-ka- huonyesha kitendo kinachofuata kingine."],
    ),
    q1(
      "k4b-meka-03",
      "foundation",
      "Kamilisha: “Amefika” ni kitenzi cha wakati gani?",
      mcq(["-li-", "-me-", "-ka-", "-nge-"], 1),
      "-me-",
      ["Amefika ina -me-, yaani kitendo kimekamilika."],
    ),
    q1(
      "k4b-meka-04",
      "foundation",
      "Kamilisha: “Akafika akacheza” ni kitenzi cha wakati gani?",
      mcq(["-me-", "-ka-", "-li-", "-ta-"], 1),
      "-ka-",
      ["Akafika na akacheza vina -ka-, yaani mfululizo."],
    ),
    q1(
      "k4b-meka-05",
      "standard",
      "Ni sentensi ipi inatumia -me- kwa usahihi?",
      mcq(
        [
          "Nimefunga mlango.",
          "Nilifunga mlango.",
          "Nitafunga mlango.",
          "Ninafunga mlango.",
        ],
        0,
      ),
      "Nimefunga mlango.",
      ["Nimefunga ina -me- na inamaanisha kazi imekamilika."],
    ),
    q1(
      "k4b-meka-06",
      "standard",
      "Ni sentensi ipi inatumia -ka- kwa usahihi?",
      mcq(
        [
          "Amekula mkate.",
          "Alikula akamwosha mikono.",
          "Atakula mkate.",
          "Anakula mkate.",
        ],
        1,
      ),
      "Alikula akamwosha mikono.",
      ["Aka- katika sentensi hiyo huonyesha mfululizo wa matukio."],
    ),
    q1(
      "k4b-meka-07",
      "foundation",
      "Kamilisha: “___mefika” (mtoto).",
      mcq(["A-", "U-", "I-", "Ki-"], 0),
      "A-",
      ["Mtoto ni A-WA; kitenzi huanza na a-."],
    ),
    q1(
      "k4b-meka-08",
      "standard",
      "Kamilisha: “Kitabu ___meanguka.”",
      mcq(["lime-", "kime-", "ime-", "yame-"], 1),
      "kime-",
      ["Kitabu ni KI-VI; kitenzi cha umoja huanza na ki-."],
    ),
    q1(
      "k4b-meka-09",
      "foundation",
      "Ni sentensi ipi inatumia -me- sahihi na A-WA?",
      mcq(
        [
          "Watoto wamecheza.",
          "Watoto limecheza.",
          "Watoto kimecheza.",
          "Watoto imecheza.",
        ],
        0,
      ),
      "Watoto wamecheza.",
      ["Watoto ni A-WA wingi; kitenzi huanza na wa- na -me-."],
    ),
    q1(
      "k4b-meka-10",
      "standard",
      "Ni sentensi ipi inatumia -ka- kwa usahihi?",
      mcq(
        [
          "Alifungua kitabu akasoma.",
          "Amekula akajibu.",
          "Atakula akajibu.",
          "Anakula akajibu.",
        ],
        0,
      ),
      "Alifungua kitabu akasoma.",
      ["Aka- kwa kitenzi ya pili huonyesha kitendo kinachofuata."],
    ),
    q1(
      "k4b-meka-11",
      "standard",
      "Kamilisha: “Nyumba ___mevunjika.”",
      mcq(["ime-", "lime-", "kime-", "yame-"], 0),
      "ime-",
      ["Nyumba ni I-ZI; kitenzi huanza na i-."],
    ),
    q1(
      "k4b-meka-12",
      "foundation",
      "Soma sentensi: “Amefika.” Ni kiambishi gani kilichotumika?",
      mcq(["-li-", "-me-", "-ka-", "-ta-"], 1),
      "-me-",
      ["Amefika ina -me-."],
      nyakatiJedwali,
    ),
    bq({
      key: "k4b-meka-13",
      difficulty: "standard",
      prompt: "Andika sentensi kwa wakati -me-: “Walimu wanapanga somo.”",
      answer: text(["Walimu wamepanga somo"]),
      finalAnswer: "Walimu wamepanga somo.",
      steps: [
        ["Walimu ni A-WA wingi; kitenzi huanza na wa-.", "Weka -me- ndani ya kitenzi.", "M1"],
        ["Walimu wamepanga somo.", "Kitendo kimekamilika.", "A1"],
      ],
      notes: ["Kubali ‘walimu wamepanga somo’ bila nukta ya mwisho."],
    }),
    q1(
      "k4b-meka-14",
      "standard",
      "Ni sentensi ipi inatumia -me- kwa KI-VI?",
      mcq(
        [
          "Vitabu vimepotea.",
          "Vitabu limepotea.",
          "Vitabu imepotea.",
          "Vitabu yamepotea.",
        ],
        0,
      ),
      "Vitabu vimepotea.",
      ["Vitabu ni KI-VI wingi; kitenzi huanza na vi-."],
    ),
    q1(
      "k4b-meka-15",
      "advanced",
      "Soma kifungu. Kifungu kinaeleza nini kuhusu nyakati -me- na -ka-?",
      mcq(
        [
          "-me- ni kitendo kinachofuata",
          "-ka- ni kitendo kimekamilika",
          "-me- ni kitendo kimekamilika",
          "-ka- ni kitendo cha baadaye",
        ],
        2,
      ),
      "-me- ni kitendo kimekamilika",
      ["Kifungu kinaonyesha -me- kwa kukamilika na -ka- kwa mfululizo."],
      passage(
        "prose",
        [
          "Nimekula chakula cha mchana na sasa nimeketi.",
          "Alifika shuleni akacheza mpira na akarudi nyumbani.",
        ],
        { title: "Matukio ya leo" },
      ),
    ),
    q1(
      "k4b-meka-16",
      "advanced",
      "Ni sentensi ipi inatumia nyakati -me- na -ka- kwa usahihi?",
      mcq(
        [
          "Nimefunga mlango na nikaanza kusoma.",
          "Nifunga mlango na nikaanza kusoma.",
          "Nimefunga mlango na nitaanza kusoma.",
          "Nimefunga mlango na nimeanza kusoma.",
        ],
        0,
      ),
      "Nimefunga mlango na nikaanza kusoma.",
      ["Nimefunga ni -me- (kimekamilika); nikaanza ni -ka- (kinachofuata)."],
    ),
    q1(
      "k4b-meka-17",
      "standard",
      "Kamilisha: “Mitoto ___mecheza.”",
      mcq(["ime-", "zi-", "va-", "ya-"], 1),
      "zi-",
      ["Mitoto ni I-ZI wingi; kitenzi huanza na zi-."],
    ),
    q1(
      "k4b-meka-18",
      "advanced",
      "Andika kwa wakati -me-: “Wamekula chakula.” Badilisha kuwa nyakati -ka-.",
      mcq(
        [
          "Wakakula chakula.",
          "Wamekula chakula.",
          "Watakula chakula.",
          "Wanakula chakula.",
        ],
        0,
      ),
      "Wakakula chakula.",
      ["-ka- huonyesha kitendo kinachofuata; kwa A-WA ni wa-ka-."],
    ),
    q1(
      "k4b-meka-19",
      "standard",
      "Ni sentensi ipi ina makosa?",
      mcq(
        [
          "Wanafunzi wamefika.",
          "Kitabu kimeanguka.",
          "Nyumba yamevunjika.",
          "Mti umeuka.",
        ],
        2,
      ),
      "Nyumba yamevunjika.",
      ["Nyumba ni I-ZI; kitenzi kinapaswa kuwa imevunjika, si yamevunjika."],
    ),
    q1(
      "k4b-meka-20",
      "foundation",
      "Kamilisha: “Mito ___mejaa.”",
      mcq(["ime-", "ume-", "lime-", "yame-"], 0),
      "ime-",
      ["Mito ni U-I wingi; kitenzi huanza na i-."],
    ),
    bq({
      key: "k4b-meka-21",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja inayotumia -me- na -ka- pamoja.",
      answer: text([
        "Nimefunga mlango nikaanza kusoma",
        "Amekula akalala kitandani",
        "Tumefika tukacheza mpira",
      ]),
      finalAnswer: "Nimefunga mlango nikaanza kusoma.",
      steps: [
        ["Tumia -me- kuonyesha kitendo kimekamilika.", "Tumia -ka- kuonyesha kitendo kinachofuata.", "M1"],
        ["Sentensi inatumia viambishi kwa usahihi.", "Sentensi ina maana ya mfululizo.", "A1"],
      ],
      notes: ["Kubali sentensi nyingine sahihi zinazotumia -me- na -ka-."],
    }),
  ],
});

const nyakatiNgePo = makeConcept({
  slug: "nyakati-nge-po",
  title: "Nyakati -nge- na -po-",
  summary:
    "Nyakati -nge- huonyesha matamanio, sharti au imagining. Nyakati -po- huonyesha wakati au mahali.",
  lesson: {
    objectives: [
      "Kueleza kiambishi -nge- na -po-",
      "Kutumia -nge- kwa matamanio na sharti",
      "Kutumia -po- kwa wakati na mahali",
      "Kuandika sentensi zenye -nge- na -po-",
    ],
    explanation: [
      "Kiambishi -nge- huwekwa ndani ya kitenzi kuonyesha matamanio, sharti au kitu kinachoweza kutokea. Tunasema “Ningependa kuwa daktari” yaani ningependa lakini bado sijawa daktari. Pia “Angesoma vizuri angefaulu” ni sharti.",
      "Kiambishi -po- huwekwa ndani ya kitenzi kuonyesha mahali au wakati. Tunasema “Nilipokuwa nyumbani nilisoma” yaani nilipokuwa nyumbani, nimesoma. Pia “Anapokaa shuleni anasoma” inamaanisha mahali anapokaa.",
      "Viambishi hivi hubadilika kufuatana na ngeli. Kwa A-WA: “ningependa”, “nilipokuwa”; kwa KI-VI: “kingeingia”, “kilipokuwa”; kwa LI-YA: “lingekula”, “lilipokuwa”; kwa U-I: “ungepomaa”, “ulipokuwa”; kwa I-ZI: “ingefika”, “ilipokuwa”.",
      "Unapotumia -nge- unasema matamanio au mambo yasiyokuwa halisi bado. Unapotumia -po- unaelezea mahali au wakati wa kitendo kingine.",
    ],
    keyFacts: [
      { title: "-nge-", statement: "Matamanio/sharti: Ningependa, angesoma." },
      { title: "-po-", statement: "Mahali/wakati: Nilipokuwa, anapokaa." },
      {
        title: "Tofauti",
        statement: "-nge- ni imagining; -po- ni mahali/wakati.",
      },
      {
        title: "Upatanisho",
        statement: "viambishi hubadilika: ni-, ki-, li-, u-, i-.",
      },
    ],
    workedExample: {
      problem: "Andika sentensi kwa -nge-: “Nataka kuwa mwalimu.”",
      diagram: nyakatiJedwali,
      steps: [
        "Nataka kuwa mwalimu ni matamanio ya baadaye.",
        "Tumia -nge- ndani ya kitenzi: ningependa.",
      ],
      answer: "Ningependa kuwa mwalimu.",
    },
    commonMistakes: [
      "Kuchanganya -nge- na -me-; -nge- ni imagining, -me- ni kukamilika",
      "Kuchanganya -po- na -li-; -po- ni mahali/wakati, -li- ni wakati uliopita",
      "Kusahau viambishi vinavyobadilika kwa ngeli",
    ],
    realLifeLink:
      "Unaposema “Ningependa kuwa daktari” unatoa matamanio; “Nilipokuwa shuleni nilisoma” unatoa mahali na wakati.",
    diagrams: [nyakatiJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "-nge-",
      statement: "Kiambishi kinachoonyesha matamanio, sharti au imagining.",
    },
    {
      kind: "convention",
      title: "-po-",
      statement: "Kiambishi kinachoonyesha mahali au wakati wa kitendo.",
    },
  ],
  questions: [
    q1(
      "k4b-ngepo-01",
      "foundation",
      "Kiambishi -nge- huonyesha nini?",
      mcq(
        [
          "Kitendo kimekamilika",
          "Matamanio au sharti",
          "Kitendo kinachofuata",
          "Wakati uliopita",
        ],
        1,
      ),
      "Matamanio au sharti",
      ["-nge- huonyesha matamanio, sharti au imagining."],
    ),
    q1(
      "k4b-ngepo-02",
      "foundation",
      "Kiambishi -po- huonyesha nini?",
      mcq(
        [
          "Matamanio",
          "Wakati au mahali",
          "Kitendo cha baadaye",
          "Kitendo kimekamilika",
        ],
        1,
      ),
      "Wakati au mahali",
      ["-po- huonyesha mahali au wakati."],
    ),
    q1(
      "k4b-ngepo-03",
      "foundation",
      "Kamilisha: “Ningependa” ni kitenzi cha wakati gani?",
      mcq(["-me-", "-nge-", "-ka-", "-li-"], 1),
      "-nge-",
      ["Ningependa ina -nge-, yaani matamanio."],
    ),
    q1(
      "k4b-ngepo-04",
      "foundation",
      "Kamilisha: “Nilipokuwa” ni kitenzi cha wakati gani?",
      mcq(["-me-", "-ka-", "-po-", "-ta-"], 2),
      "-po-",
      ["Nilipokuwa ina -po-, yaani mahali/wakati."],
    ),
    q1(
      "k4b-ngepo-05",
      "standard",
      "Ni sentensi ipi inatumia -nge- kwa usahihi?",
      mcq(
        [
          "Nimependa kuwa daktari.",
          "Ningependa kuwa daktari.",
          "Nilipenda kuwa daktari.",
          "Nitapenda kuwa daktari.",
        ],
        1,
      ),
      "Ningependa kuwa daktari.",
      ["Ningependa ina -nge- na inamaanisha matamanio."],
    ),
    q1(
      "k4b-ngepo-06",
      "standard",
      "Ni sentensi ipi inatumia -po- kwa usahihi?",
      mcq(
        [
          "Nilikuwa nyumbani nilisoma.",
          "Nilipokuwa nyumbani nilisoma.",
          "Nitakuwa nyumbani nitaisoma.",
          "Nimekuwa nyumbani nimesoma.",
        ],
        1,
      ),
      "Nilipokuwa nyumbani nilisoma.",
      ["Nilipokuwa ina -po- na inamaanisha mahali na wakati."],
    ),
    q1(
      "k4b-ngepo-07",
      "foundation",
      "Kamilisha: “___ngependa” (mimi).",
      mcq(["Ni-", "A-", "Ki-", "U-"], 0),
      "Ni-",
      ["Mimi ni nafsi ya kwanza; kitenzi huanza na ni-."],
    ),
    q1(
      "k4b-ngepo-08",
      "standard",
      "Kamilisha: “Kitabu ___poa” (mahali).",
      mcq(["kipo-", "lime-", "kime-", "yapo-"], 0),
      "kipo-",
      ["Kitabu ni KI-VI; kitenzi cha mahali huanza na ki- na -po-."],
    ),
    q1(
      "k4b-ngepo-09",
      "foundation",
      "Ni sentensi ipi inatumia -nge- na KI-VI?",
      mcq(
        [
          "Kitabu kingeingia darasani.",
          "Kitabu limeingia darasani.",
          "Kitabu ingeingia darasani.",
          "Kitabu kipo darasani.",
        ],
        0,
      ),
      "Kitabu kingeingia darasani.",
      ["Kitabu ni KI-VI; kitenzi huanza na ki- na -nge-."],
    ),
    q1(
      "k4b-ngepo-10",
      "standard",
      "Ni sentensi ipi inatumia -po- kwa LI-YA?",
      mcq(
        [
          "Tunda lilipokuwa zuri.",
          "Tunda limekuwa zuri.",
          "Tunda kipo zuri.",
          "Tunda lipo zuri.",
        ],
        0,
      ),
      "Tunda lilipokuwa zuri.",
      ["Tunda ni LI-YA; kitenzi huanza na li- na -po-."],
    ),
    q1(
      "k4b-ngepo-11",
      "foundation",
      "Soma sentensi: “Ningependa kusoma.” Ni kiambishi gani kilichotumika?",
      mcq(["-me-", "-nge-", "-po-", "-ka-"], 1),
      "-nge-",
      ["Ningependa ina -nge-."],
      nyakatiJedwali,
    ),
    q1(
      "k4b-ngepo-12",
      "standard",
      "Kamilisha: “Mti ___poa” (mahali).",
      mcq(["upo-", "ipo-", "apo-", "lipo-"], 0),
      "upo-",
      ["Mti ni U-I; kitenzi cha mahali huanza na u- na -po-."],
    ),
    bq({
      key: "k4b-ngepo-13",
      difficulty: "standard",
      prompt: "Andika sentensi kwa wakati -nge-: “Nataka kuwa mwalimu.”",
      answer: text(["Ningependa kuwa mwalimu"]),
      finalAnswer: "Ningependa kuwa mwalimu.",
      steps: [
        ["Nataka kuwa mwalimu ni matamanio.", "Tumia -nge- ndani ya kitenzi.", "M1"],
        ["Ningependa kuwa mwalimu.", "Kitendo kinaonyesha matamanio.", "A1"],
      ],
      notes: ["Kubali ‘ningependa kuwa mwalimu’ bila nukta."],
    }),
    q1(
      "k4b-ngepo-14",
      "advanced",
      "Soma kifungu. Kifungu kinaeleza nini kuhusu -nge- na -po-?",
      mcq(
        [
          "-nge- ni mahali, -po- ni matamanio",
          "-nge- ni matamanio, -po- ni mahali/wakati",
          "-nge- ni wakati uliopita, -po- ni baadaye",
          "-nge- ni kukamilika, -po- ni mfululizo",
        ],
        1,
      ),
      "-nge- ni matamanio, -po- ni mahali/wakati",
      ["Kifungu kinaonyesha -nge- kwa matamanio na -po- kwa mahali/wakati."],
      passage(
        "prose",
        [
          "Ningependa kuwa daktari siku moja.",
          "Nilipokuwa shuleni nilisoma kwa bidii.",
        ],
        { title: "Matamanio na mahali" },
      ),
    ),
    q1(
      "k4b-ngepo-15",
      "standard",
      "Ni sentensi ipi inatumia -po- kwa U-I?",
      mcq(
        [
          "Mlima ulipokuwa mrefu.",
          "Mlima limekuwa mrefu.",
          "Mlima ungekuwa mrefu.",
          "Mlima upo mrefu.",
        ],
        0,
      ),
      "Mlima ulipokuwa mrefu.",
      ["Mlima ni U-I; kitenzi huanza na u- na -po-."],
    ),
    q1(
      "k4b-ngepo-16",
      "advanced",
      "Ni sentensi ipi inatumia -nge- na -po- kwa usahihi?",
      mcq(
        [
          "Ningependa kuwa daktari nilipokuwa mdogo.",
          "Nimekuwa daktari nilipokuwa mdogo.",
          "Nitakuwa daktari nilipokuwa mdogo.",
          "Nilikuwa daktari nilipokuwa mdogo.",
        ],
        0,
      ),
      "Ningependa kuwa daktari nilipokuwa mdogo.",
      ["Ningependa ni -nge- (matamanio); nilipokuwa ni -po- (mahali/wakati)."],
    ),
    q1(
      "k4b-ngepo-17",
      "standard",
      "Kamilisha: “Nyumba ___poa” (mahali).",
      mcq(["ipo-", "ime-", "lime-", "yapo-"], 0),
      "ipo-",
      ["Nyumba ni I-ZI; kitenzi cha mahali huanza na i- na -po-."],
    ),
    q1(
      "k4b-ngepo-18",
      "advanced",
      "Andika kwa -nge-: “Tunataka kuwa madaktari.”",
      mcq(
        [
          "Tungependa kuwa madaktari.",
          "Tumependa kuwa madaktari.",
          "Tulipenda kuwa madaktari.",
          "Tutapenda kuwa madaktari.",
        ],
        0,
      ),
      "Tungependa kuwa madaktari.",
      ["-nge- kwa A-WA ni u-; tungependa ni sahihi kwa matamanio ya wingi."],
    ),
    q1(
      "k4b-ngepo-19",
      "standard",
      "Kamilisha kwa umbo la -nge-: “___ngependa kuwa mwalimu.” (mimi)",
      mcq(["Ni-", "A-", "Ki-", "U-"], 0),
      "Ni-",
      ["Mimi ni nafsi ya kwanza; kitenzi huanza na ni- na -nge-."],
    ),
    q1(
      "k4b-ngepo-20",
      "foundation",
      "Kamilisha: “___poa” (mtoto, mahali).",
      mcq(["Apo-", "Nipo-", "Kipo-", "Lipo-"], 0),
      "Apo-",
      ["Mtoto ni A-WA; kitenzi cha mahali huanza na a- na -po-."],
    ),
    bq({
      key: "k4b-ngepo-21",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja inayotumia -nge- na -po- pamoja.",
      answer: text([
        "Ningependa kuwa daktari nilipokuwa mdogo",
        "Angependa kusoma alipokuwa shuleni",
        "Tungependa kuwa walimu tulipokuwa wadogo",
      ]),
      finalAnswer: "Ningependa kuwa daktari nilipokuwa mdogo.",
      steps: [
        ["Tumia -nge- kwa matamanio.", "Tumia -po- kwa mahali/wakati.", "M1"],
        ["Sentensi inatumia viambishi kwa usahihi.", "Sentensi ina maana ya matamanio na mahali.", "A1"],
      ],
      notes: ["Kubali sentensi nyingine sahihi zinazotumia -nge- na -po-."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Ufasiri                                               */
/* ------------------------------------------------------------------ */

const ufasiriManeno = makeConcept({
  slug: "ufasiri-maneno",
  title: "Ufasiri wa Maneno",
  summary:
    "Ufasiri ni kutafsiri maneno au sentensi kutoka Kiingereza hadi Kiswahili au kinyume chake.",
  lesson: {
    objectives: [
      "Kueleza maana ya ufasiri",
      "Kutafsiri maneno rahisi kutoka Kiingereza hadi Kiswahili",
      "Kutafsiri maneno rahisi kutoka Kiswahili hadi Kiingereza",
      "Kuchagua tafsiri sahihi",
    ],
    explanation: [
      "Ufasiri ni kutafsiri maneno, sentensi au maandishi kutoka lugha moja hadi nyingine. Katika Kiswahili, tunatafsiri kati ya Kiingereza na Kiswahili. Kwa mfano, “teacher” kwa Kiingereza ni “mwalimu” kwa Kiswahili.",
      "Baadhi ya maneno yana tafsiri moja moja: “book” ni “kitabu”, “school” ni “shule”, “water” ni “maji”. Baadhi yanaweza kuwa na tafsiri nyingi kulingana na mtazamo.",
      "Unapotafsiri, hakikisha unachagua neno linalofaa zaidi. Kwa mfano, “friend” ni “rafiki” au “sahili”. “Morning” ni “asubuhi”, “evening” ni “jioni”.",
      "Ufasiri husaidia kujifunza lugha mpya na kuelewa maandishi kwa lugha nyingine. Ni muhimu kujifunza maneno ya msingi ili uweze kutafsiri kwa urahisi.",
    ],
    keyFacts: [
      { title: "teacher", statement: "mwalimu" },
      { title: "book", statement: "kitabu" },
      { title: "school", statement: "shule" },
      { title: "water", statement: "maji" },
      { title: "friend", statement: "rafiki / sahili" },
      { title: "morning", statement: "asubuhi" },
      { title: "evening", statement: "jioni" },
      { title: "house", statement: "nyumba" },
    ],
    workedExample: {
      problem: "Tafsiri “teacher” kwa Kiswahili.",
      diagram: fasiriJedwali,
      steps: [
        "Teacher ni neno la Kiingereza.",
        "Mwalimu ni tafsiri yake kwa Kiswahili.",
      ],
      answer: "Mwalimu",
    },
    commonMistakes: [
      "Kuchanganya “book” na “kitabu”; book ni kitabu, si “mti”",
      "Kuchanganya “water” na “maji”; water ni maji, si “moto”",
      "Kutumia neno lisilofaa kwa tafsiri",
    ],
    realLifeLink:
      "Unaposema “Mwalimu wangu anafundisha” unatafsiri “My teacher teaches”; unapotafsiri “kitabu” unapata “book”.",
    diagrams: [fasiriJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufasiri",
      statement: "Ufasiri ni kutafsuri maneno au sentensi kutoka lugha moja hadi nyingine.",
    },
    {
      kind: "convention",
      title: "Matumizi",
      statement: "Tafsiri lazima iwe sahihi na inafaa kwa lugha lengwa.",
    },
  ],
  questions: [
    q1(
      "k4b-ufam-01",
      "foundation",
      "Ufasiri ni nini?",
      mcq(
        [
          "Kusoma maandishi",
          "Kutafsuri maneno au sentensi kutoka lugha moja hadi nyingine",
          "Kuandika barua",
          "Kuzungumza na mtu",
        ],
        1,
      ),
      "Kutafsuri maneno au sentensi kutoka lugha moja hadi nyingine",
      ["Ufasiri ni kutafsuri maneno au sentensi kutoka lugha moja hadi nyingine."],
    ),
    q1(
      "k4b-ufam-02",
      "foundation",
      "Tafsiri “teacher” kwa Kiswahili.",
      mcq(["mwalimu", "mtoto", "mkubwa", "mdogo"], 0),
      "mwalimu",
      ["Teacher ni mwalimu kwa Kiswahili."],
      fasiriJedwali,
    ),
    q1(
      "k4b-ufam-03",
      "foundation",
      "Tafsiri “book” kwa Kiswahili.",
      mcq(["kitabu", "mti", "nyumba", "meza"], 0),
      "kitabu",
      ["Book ni kitabu kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-04",
      "foundation",
      "Tafsiri “water” kwa Kiswahili.",
      mcq(["maji", "moto", "udongo", "hewa"], 0),
      "maji",
      ["Water ni maji kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-05",
      "standard",
      "Tafsiri “school” kwa Kiswahili.",
      mcq(["shule", "nyumba", "soko", "mti"], 0),
      "shule",
      ["School ni shule kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-06",
      "standard",
      "Tafsiri “friend” kwa Kiswahili.",
      mcq(["rafiki", "mpenzi", "mwana", "baba"], 0),
      "rafiki",
      ["Friend ni rafiki au sahili kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-07",
      "foundation",
      "Tafsiri “house” kwa Kiswahili.",
      mcq(["nyumba", "shule", "soko", "mkahawa"], 0),
      "nyumba",
      ["House ni nyumba kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-08",
      "standard",
      "Tafsiri “morning” kwa Kiswahili.",
      mcq(["asubuhi", "mchana", "jioni", "usiku"], 0),
      "asubuhi",
      ["Morning ni asubuhi kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-09",
      "standard",
      "Tafsiri “evening” kwa Kiswahili.",
      mcq(["jioni", "asubuhi", "mchana", "usiku"], 0),
      "jioni",
      ["Evening ni jioni kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-10",
      "foundation",
      "Tafsiri “maji” kwa Kiingereza.",
      mcq(["water", "fire", "earth", "air"], 0),
      "water",
      ["Maji ni water kwa Kiingereza."],
    ),
    q1(
      "k4b-ufam-11",
      "standard",
      "Tafsiri “kitabu” kwa Kiingereza.",
      mcq(["book", "table", "chair", "pen"], 0),
      "book",
      ["Kitabu ni book kwa Kiingereza."],
    ),
    q1(
      "k4b-ufam-12",
      "foundation",
      "Tafsiri “shule” kwa Kiingereza.",
      mcq(["school", "house", "market", "church"], 0),
      "school",
      ["Shule ni school kwa Kiingereza."],
    ),
    bq({
      key: "k4b-ufam-13",
      difficulty: "standard",
      prompt: "Tafsiri “mwalimu” na “kitabu” kwa Kiingereza.",
      answer: text(["teacher and book", "teacher, book"]),
      finalAnswer: "teacher and book",
      steps: [
        ["Mwalimu ni teacher; kitabu ni book.", "Tafsiri maneno yote mawili.", "M1"],
        ["teacher and book", "Tafsiri ni sahihi kwa Kiingereza.", "A1"],
      ],
      notes: ["Kubali ‘teacher book’ bila ‘and’ kwa sababu ni orodha fupi."],
    }),
    q1(
      "k4b-ufam-14",
      "advanced",
      "Soma kifungu. Kifungu kinaeleza nini kuhusu ufasiri?",
      mcq(
        [
          "Ufasiri ni kusoma tu",
          "Ufasiri ni kutafsuri kutoka lugha moja hadi nyingine",
          "Ufasiri ni kuandika barua",
          "Ufasiri ni kuzungumza na mtu",
        ],
        1,
      ),
      "Ufasiri ni kutafsuri kutoka lugha moja hadi nyingine",
      ["Kifungu kinaonyesha ufasiri ni kutafsuri maneno au sentensi."],
      passage(
        "prose",
        [
          "Ufasiri ni muhimu sana katika kusoma na kuandika.",
          "Tunapo tafsiri, tunahakensure tunaelewa maana ya maneno.",
        ],
        { title: "Ufasiri" },
      ),
    ),
    q1(
      "k4b-ufam-15",
      "standard",
      "Tafsiri “nyumba” kwa Kiingereza.",
      mcq(["house", "school", "market", "church"], 0),
      "house",
      ["Nyumba ni house kwa Kiingereza."],
    ),
    q1(
      "k4b-ufam-16",
      "advanced",
      "Ni jozi ipi ya tafsiri sahihi?",
      mcq(
        [
          "book - kitabu, water - maji",
          "book - kitabu, water - moto",
          "book - mti, water - maji",
          "book - kitabu, water - hewa",
        ],
        0,
      ),
      "book - kitabu, water - maji",
      ["Book ni kitabu na water ni maji."],
    ),
    q1(
      "k4b-ufam-17",
      "standard",
      "Tafsiri “asubuhi” kwa Kiingereza.",
      mcq(["morning", "evening", "afternoon", "night"], 0),
      "morning",
      ["Asubuhi ni morning kwa Kiingereza."],
    ),
    q1(
      "k4b-ufam-18",
      "advanced",
      "Tafsiri “rafiki” kwa Kiingereza.",
      mcq(["friend", "enemy", "teacher", "student"], 0),
      "friend",
      ["Rafiki ni friend kwa Kiingereza."],
    ),
    q1(
      "k4b-ufam-19",
      "standard",
      "Ni sentensi ipi inatumia tafsiri sahihi?",
      mcq(
        [
          "“Book” ni “kitabu”",
          "“Book” ni “mti”",
          "“Water” ni “moto”",
          "“School” ni “nyumba”",
        ],
        0,
      ),
      "“Book” ni “kitabu”",
      ["Book ni kitabu kwa Kiswahili."],
    ),
    q1(
      "k4b-ufam-20",
      "foundation",
      "Tafsiri “moto” kwa Kiingereza.",
      mcq(["fire", "water", "earth", "air"], 0),
      "fire",
      ["Moto ni fire kwa Kiingereza."],
    ),
    bq({
      key: "k4b-ufam-21",
      difficulty: "advanced",
      prompt: "Tafsiri “house” na “friend” kwa Kiswahili.",
      answer: text(["nyumba na rafiki", "nyumba, rafiki"]),
      finalAnswer: "nyumba na rafiki",
      steps: [
        ["House ni nyumba; friend ni rafiki.", "Tafsiri maneno yote mawili.", "M1"],
        ["nyumba na rafiki", "Tafsiri ni sahihi kwa Kiswahili.", "A1"],
      ],
      notes: ["Kubali ‘nyumba rafiki’ bila ‘na’ kwa sababu ni orodha fupi."],
    }),
  ],
});

const ufasiriSentensi = makeConcept({
  slug: "ufasiri-sentensi",
  title: "Ufasiri wa Sentensi",
  summary:
    "Ufasiri wa sentensi ni kutafsuri sentensi nzima kutoka lugha moja hadi nyingine kwa usahihi.",
  lesson: {
    objectives: [
      "Kueleza ufasiri wa sentensi",
      "Kutafsuri sentensi rahisi kutoka Kiingereza hadi Kiswahili",
      "Kutafsuri sentensi rahisi kutoka Kiswahili hadi Kiingereza",
      "Kuchagua tafsiri sahihi ya sentensi",
    ],
    explanation: [
      "Ufasiri wa sentensi ni kutafsuri sentensi nzima kutoka lugha moja hadi nyingine. Si maneno tu, bali sentensi nzima inapaswa kuwa na maana sawa. Kwa mfano, “The boy is reading” ni “Kijana anasoma”.",
      "Unapotafsuri sentensi, hakikisha unachagua maneno sahihi na mpangilio sahihi. “The teacher is teaching” ni “Mwalimu anafundisha”. “The children are playing” ni “Watoto wanacheza”.",
      "Ufasiri wa Kiswahili hadi Kiingereza pia ni muhimu. “Mwalimu anasoma” ni “The teacher is reading”. “Watoto wanacheza” ni “The children are playing”.",
      "Ufasiri bora unahitaji uelewa wa lugha zote mbili. Unapojifunza maneno na sentensi za msingi, unaweza kutafsuri kwa urahisi na usahihi.",
    ],
    keyFacts: [
      { title: "The boy is reading", statement: "Kijana anasoma" },
      { title: "The teacher is teaching", statement: "Mwalimu anafundisha" },
      { title: "The children are playing", statement: "Watoto wanacheza" },
      { title: "Mwalimu anasoma", statement: "The teacher is reading" },
      { title: "Watoto wanacheza", statement: "The children are playing" },
      { title: "Mimi anasoma", statement: "I am reading" },
      { title: "Wewe unasoma", statement: "You are reading" },
      { title: "Yeye anasoma", statement: "He/She is reading" },
    ],
    workedExample: {
      problem: "Tafsuri “The children are playing” kwa Kiswahili.",
      diagram: fasiriJedwali,
      steps: [
        "The children ni watoto.",
        "Are playing ni wanacheza.",
      ],
      answer: "Watoto wanacheza.",
    },
    commonMistakes: [
      "Kuchanganya “the boy” na “the girl”; boy ni kijana, girl ni msichana",
      "Kuchanganya “is reading” na “are reading”; is ni umoja, are ni wingi",
      "Kutumia maneno yasiyofaa kwa tafsiri",
    ],
    realLifeLink:
      "Unaposema “Mwalimu anasoma” unatafsiri “The teacher is reading”; unapotafsiri “Watoto wanacheza” unapata “The children are playing”.",
    diagrams: [fasiriJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufasiri wa sentensi",
      statement: "Ufasiri wa sentensi ni kutafsuri sentensi nzima kutoka lugha moja hadi nyingine.",
    },
    {
      kind: "convention",
      title: "Usahihi",
      statement: "Tafsiri lazima iwe na maana sawa na sentensi asilia.",
    },
  ],
  questions: [
    q1(
      "k4b-ufas-01",
      "foundation",
      "Ufasiri wa sentensi ni nini?",
      mcq(
        [
          "Kusoma sentensi",
          "Kutafsuri sentensi nzima kutoka lugha moja hadi nyingine",
          "Kuandika sentensi",
          "Kuzungumza na mtu",
        ],
        1,
      ),
      "Kutafsuri sentensi nzima kutoka lugha moja hadi nyingine",
      ["Ufasiri wa sentensi ni kutafsuri sentensi nzima kutoka lugha moja hadi nyingine."],
    ),
    q1(
      "k4b-ufas-02",
      "foundation",
      "Tafsuri “The boy is reading” kwa Kiswahili.",
      mcq(["Kijana anasoma", "Msichana anasoma", "Watoto wanasoma", "Mwalimu anasoma"], 0),
      "Kijana anasoma",
      ["The boy ni kijana; is reading ni anasoma."],
    ),
    q1(
      "k4b-ufas-03",
      "foundation",
      "Tafsuri “The teacher is teaching” kwa Kiswahili.",
      mcq(["Mwalimu anafundisha", "Mwalimu anasoma", "Mtoto anacheza", "Kijana anasoma"], 0),
      "Mwalimu anafundisha",
      ["The teacher ni mwalimu; is teaching ni anafundisha."],
    ),
    q1(
      "k4b-ufas-04",
      "foundation",
      "Tafsuri “The children are playing” kwa Kiswahili.",
      mcq(["Watoto wanacheza", "Watoto wanasoma", "Kijana anacheza", "Mwalimu anacheza"], 0),
      "Watoto wanacheza",
      ["The children ni watoto; are playing ni wanacheza."],
    ),
    q1(
      "k4b-ufas-05",
      "standard",
      "Tafsuri “Mwalimu anasoma” kwa Kiingereza.",
      mcq(["The teacher is reading", "The teacher is teaching", "The student is reading", "The teacher is playing"], 0),
      "The teacher is reading",
      ["Mwalimu ni teacher; anasoma ni is reading."],
    ),
    q1(
      "k4b-ufas-06",
      "standard",
      "Tafsuri “Watoto wanacheza” kwa Kiingereza.",
      mcq(["The children are playing", "The children are reading", "The boy is playing", "The teacher is playing"], 0),
      "The children are playing",
      ["Watoto ni children; wanacheza ni are playing."],
    ),
    q1(
      "k4b-ufas-07",
      "foundation",
      "Tafsuri “I am reading” kwa Kiswahili.",
      mcq(["Mimi anasoma", "Mimi unasoma", "Mimi wanasoma", "Mimi anacheza"], 0),
      "Mimi anasoma",
      ["I am reading ni mimi anasoma."],
    ),
    q1(
      "k4b-ufas-08",
      "standard",
      "Tafsuri “You are reading” kwa Kiswahili.",
      mcq(["Wewe unasoma", "Mimi anasoma", "Yeye anasoma", "Sisi tunasoma"], 0),
      "Wewe unasoma",
      ["You are reading ni wewe unasoma."],
    ),
    q1(
      "k4b-ufas-09",
      "standard",
      "Tafsuri “He is reading” kwa Kiswahili.",
      mcq(["Yeye anasoma", "Mimi anasoma", "Wewe unasoma", "Sisi tunasoma"], 0),
      "Yeye anasoma",
      ["He is reading ni yeye anasoma."],
    ),
    q1(
      "k4b-ufas-10",
      "foundation",
      "Tafsuri “The girl is playing” kwa Kiswahili.",
      mcq(["Msichana anacheza", "Kijana anacheza", "Watoto wanacheza", "Mwalimu anacheza"], 0),
      "Msichana anacheza",
      ["The girl ni msichana; is playing ni anacheza."],
    ),
    q1(
      "k4b-ufas-11",
      "standard",
      "Ni sentensi ipi inatumia tafsiri sahihi?",
      mcq(
        [
          "“The boy is reading” ni “Kijana anasoma”",
          "“The boy is reading” ni “Msichana anasoma”",
          "“The boy is reading” ni “Watoto wanasoma”",
          "“The boy is reading” ni “Mwalimu anasoma”",
        ],
        0,
      ),
      "“The boy is reading” ni “Kijana anasoma”",
      ["The boy ni kijana; is reading ni anasoma."],
    ),
    q1(
      "k4b-ufas-12",
      "foundation",
      "Tafsuri “Sisi tunasoma” kwa Kiingereza.",
      mcq(["We are reading", "They are reading", "You are reading", "I am reading"], 0),
      "We are reading",
      ["Sisi ni we; tunasoma ni are reading."],
    ),
    bq({
      key: "k4b-ufas-13",
      difficulty: "standard",
      prompt: "Tafsuri “The teacher is teaching” na “The children are playing” kwa Kiswahili.",
      answer: text(["Mwalimu anafundisha na Watoto wanacheza"]),
      finalAnswer: "Mwalimu anafundisha na Watoto wanacheza.",
      steps: [
        ["The teacher ni mwalimu; is teaching ni anafundisha.", "The children ni watoto; are playing ni wanacheza.", "M1"],
        ["Mwalimu anafundisha na Watoto wanacheza.", "Tafsiri ni sahihi kwa Kiswahili.", "A1"],
      ],
      notes: ["Kubali ‘Mwalimu anafundisha. Watoto wanacheza.’ pia."],
    }),
    q1(
      "k4b-ufas-14",
      "advanced",
      "Soma kifungu. Kifungu kinaeleza nini kuhusu ufasiri wa sentensi?",
      mcq(
        [
          "Ufasiri wa sentensi ni kusoma tu",
          "Ufasiri wa sentensi ni kutafsuri sentensi nzima",
          "Ufasiri wa sentensi ni kuandika barua",
          "Ufasiri wa sentensi ni kuzungumza na mtu",
        ],
        1,
      ),
      "Ufasiri wa sentensi ni kutafsuri sentensi nzima",
      ["Kifungu kinaonyesha ufasiri wa sentensi ni kutafsuri sentensi nzima."],
      passage(
        "prose",
        [
          "Ufasiri wa sentensi ni muhimu katika kusoma na kuandika.",
          "Tunapo tafsuri, tunahakensure tunamaliza sentensi kwa usahihi.",
        ],
        { title: "Ufasiri wa sentensi" },
      ),
    ),
    q1(
      "k4b-ufas-15",
      "standard",
      "Tafsuri “The students are reading” kwa Kiswahili.",
      mcq(["Wanafunzi wanasoma", "Wanafunzi wanacheza", "Mwalimu anasoma", "Watoto wanasoma"], 0),
      "Wanafunzi wanasoma",
      ["The students ni wanafunzi; are reading ni wanasoma."],
    ),
    q1(
      "k4b-ufas-16",
      "advanced",
      "Ni jozi ipi ya tafsiri sahihi?",
      mcq(
        [
          "“The boy is playing” - “Kijana anacheza”",
          "“The boy is playing” - “Msichana anacheza”",
          "“The boy is playing” - “Watoto wanacheza”",
          "“The boy is playing” - “Mwalimu anacheza”",
        ],
        0,
      ),
      "“The boy is playing” - “Kijana anacheza”",
      ["The boy ni kijana; is playing ni anacheza."],
    ),
    q1(
      "k4b-ufas-17",
      "standard",
      "Tafsuri “Wanafunzi wanasoma” kwa Kiingereza.",
      mcq(["The students are reading", "The students are playing", "The teacher is reading", "The children are reading"], 0),
      "The students are reading",
      ["Wanafunzi ni students; wanasoma ni are reading."],
    ),
    q1(
      "k4b-ufas-18",
      "advanced",
      "Tafsuri “Mimi anasoma” kwa Kiingereza.",
      mcq(["I am reading", "You are reading", "He is reading", "We are reading"], 0),
      "I am reading",
      ["Mimi ni I; anasoma ni am reading."],
    ),
    q1(
      "k4b-ufas-19",
      "standard",
      "Ni sentensi ipi inatumia tafsiri sahihi?",
      mcq(
        [
          "“The children are playing” ni “Watoto wanacheza”",
          "“The children are playing” ni “Watoto wanasoma”",
          "“The children are playing” ni “Kijana anacheza”",
          "“The children are playing” ni “Mwalimu anacheza”",
        ],
        0,
      ),
      "“The children are playing” ni “Watoto wanacheza”",
      ["The children ni watoto; are playing ni wanacheza."],
    ),
    q1(
      "k4b-ufas-20",
      "foundation",
      "Tafsuri “Yeye anacheza” kwa Kiingereza.",
      mcq(["He is playing", "She is playing", "They are playing", "We are playing"], 0),
      "He is playing",
      ["Yeye ni he/she; anacheza ni is/are playing."],
    ),
    bq({
      key: "k4b-ufas-21",
      difficulty: "advanced",
      prompt: "Tafsuri “The teacher is reading” na “The students are playing” kwa Kiswahili.",
      answer: text(["Mwalimu anasoma na Wanafunzi wanacheza"]),
      finalAnswer: "Mwalimu anasoma na Wanafunzi wanacheza.",
      steps: [
        ["The teacher ni mwalimu; is reading ni anasoma.", "The students ni wanafunzi; are playing ni wanacheza.", "M1"],
        ["Mwalimu anasoma na Wanafunzi wanacheza.", "Tafsiri ni sahihi kwa Kiswahili.", "A1"],
      ],
      notes: ["Kubali ‘Mwalimu anasoma. Wanafunzi wanacheza.’ pia."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili4ExpandB: StrandSeed = {
  slug: "nyakati-na-ufasiri",
  title: "Nyakati na Ufasiri",
  subStrands: [
    {
      slug: "nyakati-nyingine",
      title: "Nyakati Nyingine za Vitenzi",
      description: "Nyakati -me-, -ka-, -nge- na -po-.",
      concepts: [nyakatiMeKa, nyakatiNgePo],
    },
    {
      slug: "ufasiri",
      title: "Ufasiri",
      description: "Ufasiri wa maneno na sentensi.",
      concepts: [ufasiriManeno, ufasiriSentensi],
    },
  ],
};
