import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Kiswahili — expansion B.
 * Fasihi simulizi (ngano za jadi, whywa), ufahamu (mbinu za kusoma,
 * ufupisho, muhtasari) na maandishi (barua fupi, ripoti, hotuba,
 * insha, shairi). */

const nganoZaJadi = makeConcept({
  slug: "ngano-za-jadi",
  title: "Ngano za jadi na whywa",
  summary:
    "Tambua ngano za jadi, whywa na hadithi za asili — miundo, wahusika na maadili yake.",
  lesson: {
    objectives: [
      "Kuptambua ngano za jadi na whywa",
      "Kujua miundo na wahusika wa ngano",
      "Kuelewa maadili yanayofunzwa na ngano",
    ],
    explanation: [
      "Ngano za jadi ni hadithi za zamani zinazohifadhi utamaduni wa jamii — zina wahusika kama wanyama,wadudu na watu, na hutumia lugha ya ushairi na mafumbo. Ngano huwa na mwanzo (utangulizi), katikati (matukio na matatizo) na mwisho (hitimisho lenye fundisho).",
      "Whywa ni alwaysa (ngano fupi) inayohusu wanyama wanaozungumza — 'Sungura na Kiboko', 'Tumbili na Ndovu'. Whywa hutumia wanyama kuwakilisha tabia za watu — sungura ni mjanja, kiboko ni mjinga, nyoka ni hila.",
      "Ngano za jadi hufundisha maadili: heshima kwa wazee, uvumilivu, ujanja, na madhara ya hasira. Hadithi za asili zinaelezea asili ya vitu — ' Kwa nini mbwa hula mfupa?', 'Kwa nini sungura hana mkia'.",
    ],
    keyFacts: [
      {
        title: "Ngano za jadi",
        statement:
          "Hadithi za zamani za utamaduni — wahusika wanyama/watu, mafumbo, maadili.",
      },
      {
        title: "Whywa",
        statement: "Ngano fupi za wanyama wanaozungumza — tabia za watu.",
      },
      {
        title: "Miundo",
        statement: "Mwanzo → katikati → mwisho lenye fundisho.",
      },
      {
        title: "Maadili",
        statement: "Heshima, uvumilivu, ujanja, madhara ya hasira.",
      },
    ],
    workedExample: {
      problem: "Taja whywa moja na tabia inayowakilishwa.",
      steps: [
        "'Sungura na Kiboko' ni whywa.",
        "Sungura ni mjanja; kiboko ni mjinga.",
      ],
      answer: "'Sungura na Kiboko' — sungura ni mjanja, kiboko ni mjinga.",
    },
    commonMistakes: [
      "Kuchanganya ngano na riwaya",
      "Kusahau kuwa whywa ni ngano fupi za wanyama",
      "Kutotambua maadili ya ngano",
    ],
    realLifeLink:
      "Ngano za jadi hutumiwa na wazee kuwafundisha watoto maadili — unajifunza utamaduni na hekima ya jamii.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ngano za jadi",
      statement: "Hadithi za zamani za utamaduni zinazofundisha maadili.",
    },
    {
      kind: "definition",
      title: "Whywa",
      statement: "Ngano fupi za wanyama wanaozungumza — tabia za watu.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-b-ngan-01",
      difficulty: "foundation",
      prompt: "Ngano za jadi ni hadithi za nini?",
      answer: mcq(["sasa", "zamani za utamaduni", "kisasa", "riwaya"], 1),
      finalAnswer: "zamani za utamaduni",
      steps: [["Ngano za jadi ni hadithi za zamani za utamaduni."]],
    }),
    bq({
      key: "kckis2-b-ngan-02",
      difficulty: "foundation",
      prompt: "Whywa ni ngano fupi za nini?",
      answer: mcq(["watu", "wanyama wanaozungumza", "wadudu", "miogo"], 1),
      finalAnswer: "wanyama wanaozungumza",
      steps: [["Whywa ni ngano fupi za wanyama wanaozungumza."]],
    }),
    bq({
      key: "kckis2-b-ngan-03",
      difficulty: "foundation",
      prompt: "Mtiririko wa ngano ni upi?",
      answer: mcq(
        [
          "mwanzo, katikati, mwisho",
          "utangulizi, hadithi, hitimisho",
          "mahali, wakati, wahusika",
          "matukio, mihusiano, maudhui",
        ],
        0,
      ),
      finalAnswer: "mwanzo, katikati, mwisho",
      steps: [["Ngano = mwanzo, katikati, mwisho."]],
    }),
    bq({
      key: "kckis2-b-ngan-04",
      difficulty: "foundation",
      prompt: "Sungura katika whywa kwa kawaida ni tabia gani?",
      answer: mcq(["mjinga", "mjanja", "mvivu", "mpumbavu"], 1),
      finalAnswer: "mjanja",
      steps: [["Sungura ni mjanja katika whywa."]],
    }),
    bq({
      key: "kckis2-b-ngan-05",
      difficulty: "foundation",
      prompt: "Kiboko katika whywa kwa kawaida ni tabia gani?",
      answer: mcq(["mjanja", "mjinga", "mvivu", "mpumbavu"], 1),
      finalAnswer: "mjinga",
      steps: [["Kiboko ni mjinga katika whywa."]],
    }),
    bq({
      key: "kckis2-b-ngan-06",
      difficulty: "foundation",
      prompt: "Ngano za jadi hufundisha nini?",
      answer: mcq(
        ["matendo ya kisasa", "maadili ya jamii", "sanaa ya kisasa", "riwaya"],
        1,
      ),
      finalAnswer: "maadili ya jamii",
      steps: [["Ngano hufundisha maadili ya jamii."]],
    }),
    bq({
      key: "kckis2-b-ngan-07",
      difficulty: "foundation",
      prompt: "Ni nini 'hadithi za asili'?",
      answer: mcq(
        [
          "hadithi za kisasa",
          "hadithi zinazoelezea asili ya vitu",
          "hadithi za riwaya",
          "hadithi za tamthilia",
        ],
        1,
      ),
      finalAnswer: "hadithi zinazoelezea asili ya vitu",
      steps: [["Hadithi za asili zinaelezea asili ya vitu."]],
    }),
    bq({
      key: "kckis2-b-ngan-08",
      difficulty: "foundation",
      prompt: "Wahusika wa whywa ni nani?",
      answer: mcq(["watu", "wanyama", "wadudu", "miogo"], 1),
      finalAnswer: "wanyama",
      steps: [["Whywa hutumia wanyama kama wahusika."]],
    }),
    bq({
      key: "kckis2-b-ngan-09",
      difficulty: "foundation",
      prompt: "Mwanzo wa ngano huitwa nini?",
      answer: mcq(["hitimisho", "utangulizi", "utatazi", "msukumo"], 1),
      finalAnswer: "utangulizi",
      steps: [["Mwanzo = utangulizi."]],
    }),
    bq({
      key: "kckis2-b-ngan-10",
      difficulty: "foundation",
      prompt: "Hitimisho la ngano huwa na nini?",
      answer: mcq(["matukio", "fundisho", "wazo", "utatazi"], 1),
      finalAnswer: "fundisho",
      steps: [["Hitimisho la ngano huwa na fundisho."]],
    }),
    bq({
      key: "kckis2-b-ngan-11",
      difficulty: "standard",
      prompt: "Taja whywa mbili.",
      answer: text([
        "'Sungura na Kiboko', 'Tumbili na Ndovu'",
        "'Sungura na Kiboko', 'Mbwa na Paka'",
        "'Tumbili na Ndovu', 'Ng'ombe na Farasi'",
      ]),
      finalAnswer: "'Sungura na Kiboko', 'Tumbili na Ndovu'.",
      steps: [["Whywa ni ngano fupi za wanyama."]],
    }),
    bq({
      key: "kckis2-b-ngan-12",
      difficulty: "standard",
      prompt: "Chagua tabia sahihi: 'Sungura ni ___'.",
      answer: mcq(["mjinga", "mjanja", "mvivu", "mpumbavu"], 1),
      finalAnswer: "mjanja",
      steps: [["Sungura ni mjanja."]],
    }),
    bq({
      key: "kckis2-b-ngan-13",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'ngano za jadi' na 'whywa'.",
      answer: text([
        "ngano za jadi ni ndefu; whywa ni fupi za wanyama",
        "ngano za jadi ni za wanyama; whywa ni za watu",
        "ngano za jadi ni za kisasa; whywa ni za zamani",
      ]),
      finalAnswer: "Ngano za jadi ni ndefu; whywa ni ngano fupi za wanyama.",
      steps: [["Ngano = ndefu."], ["Whywa = fupi za wanyama."]],
    }),
    bq({
      key: "kckis2-b-ngan-14",
      difficulty: "standard",
      prompt: "Ni alwaysa gani: 'Kwa nini mbwa hula mfupa?'",
      answer: mcq(["riwaya", "hadithi za asili", "tamthilia", "ushairi"], 1),
      finalAnswer: "hadithi za asili",
      steps: [["Hadithi za asili zinaelezea asili ya vitu."]],
    }),
    bq({
      key: "kckis2-b-ngan-15",
      difficulty: "standard",
      prompt: "Taja maadili matatu yanayofunzwa na ngano.",
      answer: text([
        "heshima, uvumilivu, ujanja",
        "hasira, chuki, wivu",
        "uzembe, uvivu, ujinga",
      ]),
      finalAnswer: "Heshima, uvumilivu, ujanja.",
      steps: [["Ngano hufundisha maadili mema."]],
    }),
    bq({
      key: "kckis2-b-ngan-16",
      difficulty: "standard",
      prompt: "'Sungura alimshawishi Kiboko...' — ni wazo gani?",
      answer: mcq(
        [
          "kiboko alikataa",
          "sungura alimtumia ujanja",
          "kiboko alikubali",
          "sungura alikata tamaa",
        ],
        1,
      ),
      finalAnswer: "sungura alimtumia ujanja",
      steps: [["Sungura hutumia ujanja katika whywa."]],
    }),
    bq({
      key: "kckis2-b-ngan-17",
      difficulty: "standard",
      prompt: "Ni tabia gani ya wanyama katika whywa?",
      answer: mcq(["watu", "wanyama", "wadudu", "miogo"], 1),
      finalAnswer: "wanyama",
      steps: [["Whywa hutumia wanyama kama wahusika."]],
    }),
    bq({
      key: "kckis2-b-ngan-18",
      difficulty: "standard",
      prompt: "Chagua fundisho sahihi: 'Ngano za jadi hufundisha...'",
      answer: mcq(
        ["matendo ya kisasa", "maadili ya jamii", "sanaa ya kisasa", "riwaya"],
        1,
      ),
      finalAnswer: "maadili ya jamii",
      steps: [["Ngano hufundisha maadili."]],
    }),
    bq({
      key: "kckis2-b-ngan-19",
      difficulty: "standard",
      prompt: "'Tumbili na Ndovu' ni whywa ya nini?",
      answer: mcq(["watu", "wanyama", "wadudu", "miogo"], 1),
      finalAnswer: "wanyama",
      steps: [["Whywa ni ya wanyama."]],
    }),
    bq({
      key: "kckis2-b-ngan-20",
      difficulty: "advanced",
      prompt: "Eleza kwa nini whywa hutumia wanyama badala ya watu.",
      answer: text([
        "wanyama huwakilisha tabia za watu kwa urahisi",
        "wanyama ni rahisi kuigiza",
        "wanyama ni wa zamani",
        "wanyama ni wa kisasa",
      ]),
      finalAnswer:
        "Wanyama huwakilisha tabia za watu kwa urahisi — sungura ni mjanja, kiboko ni mjinga.",
      steps: [["Wanyama = tabia za watu."], ["Whywa = ufupisho wa tabia."]],
    }),
    bq({
      key: "kckis2-b-ngan-21",
      difficulty: "advanced",
      prompt: "Changanua ngano: 'Mzee alifundisha vijana...' — ni sehemu gani?",
      answer: text(["utangulizi", "katikati", "hitimisho", "utatazi"]),
      finalAnswer: "Hitimisho (fundisho la mwalimu).",
      steps: [["'Alifundisha' ni fundisho = hitimisho."]],
    }),
    bq({
      key: "kckis2-b-ngan-22",
      difficulty: "advanced",
      prompt: "Taja alwaysa tatu za ngano za jadi.",
      answer: text([
        "'Sungura na Kiboko', 'Tumbili na Ndovu', 'Kwa nini mbwa hula mfupa'",
        "'Sungura na Kiboko', 'Tumbili na Ndovu', 'Riwaya'",
        "'Tumbili na Ndovu', 'Kwa nini mbwa', 'Tamthilia'",
      ]),
      finalAnswer:
        "'Sungura na Kiboko', 'Tumbili na Ndovu', 'Kwa nini mbwa hula mfupa'.",
      steps: [["Ngano za jadi ni alwaysa."]],
    }),
    bq({
      key: "kckis2-b-ngan-23",
      difficulty: "advanced",
      prompt: "Badilisha 'ngano za jadi' kuwa 'whywa' kwa ufupi.",
      answer: text([
        "whywa",
        "ngano fupi za wanyama",
        "hadithi za wanyama",
        "riwaya",
      ]),
      finalAnswer: "Whywa (ngano fupi za wanyama).",
      steps: [["Whywa = ngano fupi za wanyama."]],
    }),
    bq({
      key: "kckis2-b-ngan-24",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'ngano za jadi' na 'riwaya'.",
      answer: text([
        "ngano ni za zamani na mafumbo; riwaya ni ya kisasa na hadithi ndefu",
        "ngano ni ya kike; riwaya ni ya kiume",
        "ngano ni fupi; riwaya ni ndefu",
        "ngano ni za wanyama; riwaya ni ya watu",
      ]),
      finalAnswer:
        "Ngano za jadi ni za zamani na mafumbo (maadili); riwaya ni hadithi ndefu ya kisasa.",
      steps: [["Ngano = zamani/mafumbo."], ["Riwaya = kisasa/ndefu."]],
    }),
  ],
});

const mbinuZaKusoma = makeConcept({
  slug: "mbinu-za-kusoma",
  title: "Mbinu za kusoma na ufahamu",
  summary:
    "Jifunze mbinu za kusoma: kusoma kwa uelewa, haraka, polepole, uchunguzi na kusoma kwa mukato.",
  lesson: {
    objectives: [
      "Kujua mbinu za kusoma",
      "Kuelewa kusoma kwa uelewa na haraka",
      "Kujifunza kusoma kwa uchunguzi na mukato",
    ],
    explanation: [
      "Kusoma ni muhimu kwa ufahamu — kuna mbinu mbalimbali. Kusoma kwa uelewa kunahitaji kusoma mara mbili, kutambua wazo kuu na kujibu maswali kwa ushahidi. Kusoma haraka (speed reading) ni kusoma haraka bila kupoteza maana — muhimu kwa mitihani.",
      "Kusoma kwa polepole ni kusoma kwa makini — muhimu kwa maandishi magumu au ushairi. Kusoma kwa uchunguzi ni kusoma ili kutafuta habari maalum — kwa mfano kutafuta tarehe, jina, au namba katika maandishi.",
      "Kusoma kwa mukato (skimming) ni kusoma haraka ili kupata wazo kuu — kusoma aya ya kwanza na ya mwisho, au kichwa cha habari. Kusoma kwa kina ni kusoma kwa makini kila neno — muhimu kwa ufahamu wa kina.",
    ],
    keyFacts: [
      {
        title: "Kusoma kwa uelewa",
        statement: "Kusoma mara mbili, kutambua wazo kuu, kujibu kwa ushahidi.",
      },
      {
        title: "Kusoma haraka",
        statement: "Kusoma haraka bila kupoteza maana — muhimu kwa mitihani.",
      },
      {
        title: "Kusoma kwa uchunguzi",
        statement: "Kusoma ili kutafuta habari maalum.",
      },
      {
        title: "Kusoma kwa mukato",
        statement: "Kusoma haraka ili kupata wazo kuu — kichwa, aya ya kwanza.",
      },
    ],
    workedExample: {
      problem:
        "Ni mbinu gani ya kusoma unayotumia kutafuta jina katika gazeti?",
      steps: [
        "Kusoma kwa uchunguzi = kutafuta habari maalum.",
        "Jina ni habari maalum.",
      ],
      answer: "Kusoma kwa uchunguzi.",
    },
    commonMistakes: [
      "Kusoma bila kufikiria",
      "Kusoma haraka bila kuelewa",
      "Kutotambua mbinu sahihi ya kusoma",
    ],
    realLifeLink:
      "Unapotafuta habari kwenye gazeti au mtandao, unatumia kusoma kwa uchunguzi — unajifunza mbinu za utafiti.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kusoma kwa uelewa",
      statement: "Kusoma ili kuelewa maudhui — mara mbili, wazo kuu, ushahidi.",
    },
    {
      kind: "convention",
      title: "Mbinu za kusoma",
      statement:
        "Uelewa, haraka, polepole, uchunguzi, mukato, kina — kila moja na madhumuni yake.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-b-mbun-01",
      difficulty: "foundation",
      prompt: "Kusoma kwa uelewa kunahitaji nini?",
      answer: mcq(
        [
          "kusoma mara moja",
          "kusoma mara mbili, kutambua wazo kuu",
          "kusoma haraka",
          "kusoma bila kufikiria",
        ],
        1,
      ),
      finalAnswer: "kusoma mara mbili, kutambua wazo kuu",
      steps: [["Kusoma kwa uelewa = mara mbili + wazo kuu."]],
    }),
    bq({
      key: "kckis2-b-mbun-02",
      difficulty: "foundation",
      prompt: "Kusoma haraka ni nini?",
      answer: mcq(
        [
          "kusoma polepole",
          "kusoma haraka bila kupoteza maana",
          "kusoma kwa uchunguzi",
          "kusoma kwa mukato",
        ],
        1,
      ),
      finalAnswer: "kusoma haraka bila kupoteza maana",
      steps: [["Kusoma haraka = haraka bila kupoteza maana."]],
    }),
    bq({
      key: "kckis2-b-mbun-03",
      difficulty: "foundation",
      prompt: "Kusoma kwa uchunguzi ni nini?",
      answer: mcq(
        [
          "kusoma kwa uelewa",
          "kusoma ili kutafuta habari maalum",
          "kusoma kwa mukato",
          "kusoma kwa polepole",
        ],
        1,
      ),
      finalAnswer: "kusoma ili kutafuta habari maalum",
      steps: [["Kusoma kwa uchunguzi = kutafuta habari maalum."]],
    }),
    bq({
      key: "kckis2-b-mbun-04",
      difficulty: "foundation",
      prompt: "Kusoma kwa mukato ni nini?",
      answer: mcq(
        [
          "kusoma kwa makini",
          "kusoma haraka ili kupata wazo kuu",
          "kusoma kwa uchunguzi",
          "kusoma polepole",
        ],
        1,
      ),
      finalAnswer: "kusoma haraka ili kupata wazo kuu",
      steps: [["Kusoma kwa mukato = haraka ili kupata wazo kuu."]],
    }),
    bq({
      key: "kckis2-b-mbun-05",
      difficulty: "foundation",
      prompt: "Kusoma kwa polepole ni nini?",
      answer: mcq(
        [
          "kusoma haraka",
          "kusoma kwa makini",
          "kusoma kwa uchunguzi",
          "kusoma kwa mukato",
        ],
        1,
      ),
      finalAnswer: "kusoma kwa makini",
      steps: [["Kusoma kwa polepole = kusoma kwa makini."]],
    }),
    bq({
      key: "kckis2-b-mbun-06",
      difficulty: "foundation",
      prompt:
        "Ni mbinu gani ya kusoma unayotumia kutafuta tarehe katika maandishi?",
      answer: mcq(["mukato", "uchunguzi", "haraka", "polepole"], 1),
      finalAnswer: "uchunguzi",
      steps: [["Tarehe ni habari maalum — kusoma kwa uchunguzi."]],
    }),
    bq({
      key: "kckis2-b-mbun-07",
      difficulty: "foundation",
      prompt: "Ni mbinu gani ya kusoma unayotumia kupata wazo kuu?",
      answer: mcq(["uchunguzi", "mukato", "haraka", "polepole"], 1),
      finalAnswer: "mukato",
      steps: [["Kusoma kwa mukato = kupata wazo kuu."]],
    }),
    bq({
      key: "kckis2-b-mbun-08",
      difficulty: "foundation",
      prompt: "Kusoma kwa kina ni nini?",
      answer: mcq(
        [
          "kusoma haraka",
          "kusoma kwa makini kila neno",
          "kusoma kwa uchunguzi",
          "kusoma kwa mukato",
        ],
        1,
      ),
      finalAnswer: "kusoma kwa makini kila neno",
      steps: [["Kusoma kwa kina = makini kila neno."]],
    }),
    bq({
      key: "kckis2-b-mbun-09",
      difficulty: "foundation",
      prompt: "Kusoma kwa uelewa kunahitaji nini zaidi?",
      answer: mcq(
        [
          "kusoma haraka",
          "ushahidi kutoka kwenye maandishi",
          "kusoma bila kufikiria",
          "kusoma kwa uchunguzi",
        ],
        1,
      ),
      finalAnswer: "ushahidi kutoka kwenye maandishi",
      steps: [["Ufahamu = ushahidi kutoka kwenye maandishi."]],
    }),
    bq({
      key: "kckis2-b-mbun-10",
      difficulty: "foundation",
      prompt:
        "Ni mbinu gani ya kusoma unayotumia kusoma aya ya kwanza na ya mwisho?",
      answer: mcq(["uchunguzi", "mukato", "haraka", "polepole"], 1),
      finalAnswer: "mukato",
      steps: [["Kusoma kwa mukato = aya ya kwanza na ya mwisho."]],
    }),
    bq({
      key: "kckis2-b-mbun-11",
      difficulty: "standard",
      prompt: "Taja mbinu nne za kusoma.",
      answer: text([
        "uelewa, haraka, polepole, uchunguzi",
        "mukato, kina, haraka, polepole",
        "uchunguzi, mukato, uelewa, haraka",
      ]),
      finalAnswer: "Uelewa, haraka, polepole, uchunguzi.",
      steps: [["Mbinu za kusoma ni nyingi."]],
    }),
    bq({
      key: "kckis2-b-mbun-12",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'kusoma haraka' na 'kusoma kwa uelewa'.",
      answer: text([
        "haraka = kasi; uelewa = mara mbili + wazo kuu",
        "haraka = polepole; uelewa = haraka",
        "haraka = uchunguzi; uelewa = mukato",
      ]),
      finalAnswer:
        "Kusoma haraka = kasi bila kupoteza maana; kusoma kwa uelewa = mara mbili + wazo kuu + ushahidi.",
      steps: [["Haraka = kasi."], ["Uelewa = mara mbili."]],
    }),
    bq({
      key: "kckis2-b-mbun-13",
      difficulty: "standard",
      prompt: "Chagua mbinu sahihi: 'Kusoma ili kutafuta jina'.",
      answer: mcq(["mukato", "uchunguzi", "haraka", "polepole"], 1),
      finalAnswer: "uchunguzi",
      steps: [["Jina ni habari maalum — uchunguzi."]],
    }),
    bq({
      key: "kckis2-b-mbun-14",
      difficulty: "standard",
      prompt: "Ni mbinu gani ya kusoma kwa maandishi magumu?",
      answer: mcq(["haraka", "polepole", "uchunguzi", "mukato"], 1),
      finalAnswer: "polepole",
      steps: [["Maandishi magumu = kusoma kwa polepole."]],
    }),
    bq({
      key: "kckis2-b-mbun-15",
      difficulty: "standard",
      prompt: "'Kusoma kwa mukato' hutumia nini?",
      answer: mcq(
        [
          "kila neno",
          "kichwa, aya ya kwanza, aya ya mwisho",
          "habari maalum",
          "silabi",
        ],
        1,
      ),
      finalAnswer: "kichwa, aya ya kwanza, aya ya mwisho",
      steps: [["Mukato = kichwa + aya ya kwanza + ya mwisho."]],
    }),
    bq({
      key: "kckis2-b-mbun-16",
      difficulty: "standard",
      prompt: "Chagua mbinu sahihi: 'Kusoma kwa mitihani'.",
      answer: mcq(["polepole", "haraka", "uchunguzi", "mukato"], 1),
      finalAnswer: "haraka",
      steps: [["Mitihani = kusoma haraka bila kupoteza maana."]],
    }),
    bq({
      key: "kckis2-b-mbun-17",
      difficulty: "standard",
      prompt: "Eleza 'kusoma kwa uelewa' kwa ufupi.",
      answer: text([
        "kusoma mara mbili, kutambua wazo kuu, kujibu kwa ushahidi",
        "kusoma haraka bila kufikiria",
        "kusoma kwa uchunguzi",
      ]),
      finalAnswer:
        "Kusoma mara mbili, kutambua wazo kuu, kujibu maswali kwa ushahidi.",
      steps: [
        ["Mara mbili = uelewa."],
        ["Wazo kuu = uelewa."],
        ["Ushahidi = uelewa."],
      ],
    }),
    bq({
      key: "kckis2-b-mbun-18",
      difficulty: "standard",
      prompt: "Ni mbinu gani ya kusoma unayotumia ushairi?",
      answer: mcq(["haraka", "polepole", "uchunguzi", "mukato"], 1),
      finalAnswer: "polepole",
      steps: [["Ushairi = kusoma kwa polepole kwa makini."]],
    }),
    bq({
      key: "kckis2-b-mbun-19",
      difficulty: "standard",
      prompt: "'Kichwa cha habari' ni muhimu kwa mbinu gani?",
      answer: mcq(["uchunguzi", "mukato", "haraka", "polepole"], 1),
      finalAnswer: "mukato",
      steps: [["Kichwa cha habari = mukato."]],
    }),
    bq({
      key: "kckis2-b-mbun-20",
      difficulty: "advanced",
      prompt:
        "Eleza tofauti kati ya 'kusoma kwa uchunguzi' na 'kusoma kwa mukato'.",
      answer: text([
        "uchunguzi = kutafuta habari maalum; mukato = kupata wazo kuu",
        "uchunguzi = wazo kuu; mukato = habari maalum",
        "uchunguzi = polepole; mukato = haraka",
      ]),
      finalAnswer:
        "Uchunguzi = kutafuta habari maalum; mukato = kupata wazo kuu haraka.",
      steps: [["Uchunguzi = maalum."], ["Mukato = wazo kuu."]],
    }),
    bq({
      key: "kckis2-b-mbun-21",
      difficulty: "advanced",
      prompt:
        "Changanua mbinu: 'Alisoma aya ya kwanza na ya mwisho' — ni mbinu gani?",
      answer: text(["uchunguzi", "mukato", "haraka", "polepole"]),
      finalAnswer: "Kusoma kwa mukato.",
      steps: [["Aya ya kwanza + ya mwisho = mukato."]],
    }),
    bq({
      key: "kckis2-b-mbun-22",
      difficulty: "advanced",
      prompt: "Taja mbinu za kusoma zinazohitajika kwa ufahamu wa kina.",
      answer: text([
        "uelewa, polepole, kina",
        "uchunguzi, mukato, haraka",
        "polepole, uchunguzi, mukato",
      ]),
      finalAnswer: "Uelewa, polepole, kina.",
      steps: [["Ufahamu wa kina = uelewa + polepole + kina."]],
    }),
    bq({
      key: "kckis2-b-mbun-23",
      difficulty: "advanced",
      prompt: "Badilisha 'kusoma haraka' kuwa 'kusoma kwa uelewa' kwa ufupi.",
      answer: text([
        "kusoma kwa uelewa",
        "kusoma mara mbili",
        "kusoma kwa ushahidi",
        "kusoma kwa wazo kuu",
      ]),
      finalAnswer: "Kusoma kwa uelewa (mara mbili + wazo kuu + ushahidi).",
      steps: [["Uelewa = mara mbili + wazo kuu."]],
    }),
    bq({
      key: "kckis2-b-mbun-24",
      difficulty: "advanced",
      prompt: "Eleza kwa nini 'kusoma kwa uchunguzi' ni muhimu kwa utafiti.",
      answer: text([
        "uchunguzi hutafuta habari maalum haraka",
        "uchunguzi ni rahisi",
        "uchunguzi ni haraka",
        "uchunguzi husaidia utafiti",
      ]),
      finalAnswer:
        "Uchunguzi hutafuta habari maalum haraka — muhimu kwa utafiti.",
      steps: [["Uchunguzi = habari maalum."]],
    }),
  ],
});

const ufupishoNaMuhtasari = makeConcept({
  slug: "ufupisho-na-muhtasari",
  title: "Ufupisho na muhtasari",
  summary:
    "Jifunze ufupisho na muhtasari — kanuni, mbinu na mifano ya maandishi mafupi.",
  lesson: {
    objectives: [
      "Kujua kanuni za ufupisho",
      "Kuelewa muhtasari na ufupisho",
      "Kufupisha hadithi bila kupoteza maana",
    ],
    explanation: [
      "Ufupisho ni kufupisha maandishi kwa maneno machache bila kupoteza maana — lazima utumie maneno yako mwenyewe, ufuate mpangilio wa awali na usiongeze maoni yako. Ufupisho ni mbinu muhimu ya uandishi.",
      "Muhtasari ni ufupisho wa zaidi — hadithi inafupishwa hadi sentensi chache au aya moja. Muhtasari unahitaji uelewa wa kina wa maudhui — lazima uelewe kila aya kabla ya kuifupisha.",
      "Mbinu za ufupisho: soma hadithi kwa uelewa, tambua wazo kuu, andika kwa maneno yako, fuata mpangilio wa awali, hakikisha hauna maoni, hakikisha una maana kamili. Ufupisho mzuri ni mfupi lakini una maana kamili.",
    ],
    keyFacts: [
      {
        title: "Ufupisho",
        statement:
          "Maneno machache, maneno yako, mpangilio wa awali, hakuna maoni.",
      },
      {
        title: "Muhtasari",
        statement: "Ufupisho wa zaidi — sentensi chache au aya moja.",
      },
      {
        title: "Kanuni",
        statement: "Maneno yako, mpangilio, hakuna maoni.",
      },
    ],
    workedExample: {
      problem: "Fupisha: 'Alikuja. Alisoma. Alifanya kazi.'",
      steps: [
        "Andika kwa maneno yako: 'Alisoma na kufanya kazi.'",
        "Fupisha zaidi: 'Alifanya kazi baada ya kusoma.'",
      ],
      answer: "'Alifanya kazi baada ya kusoma.'",
    },
    commonMistakes: [
      "Kuongeza maoni",
      "Kutotumia maneno yako",
      "Kuchanganya mpangilio",
    ],
    realLifeLink:
      "Ufupisho hutumiwa katika mitihani, ripoti na uandishi — unajifunza kuandika kwa ufupi na usahihi.",
  },
  principles: [
    {
      kind: "convention",
      title: "Kanuni za ufupisho",
      statement: "Maneno yako, mpangilio wa awali, hakuna maoni.",
    },
    {
      kind: "principle",
      title: "Ufupisho sahihi",
      statement: "Mfupi lakini una maana kamili.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-b-ufup-01",
      difficulty: "foundation",
      prompt: "Ni kanuni gani ya ufupisho?",
      answer: text([
        "tumia maneno yako, ufuate mpangilio, usiongeze maoni",
        "maneno yako, mpangilio wa awali, hakuna maoni",
      ]),
      finalAnswer: "Tumia maneno yako, ufuate mpangilio, usiongeze maoni.",
      steps: [
        ["Ufupisho = maneno yako", "Kanuni ya ufupisho", "B1"],
        ["Hakuna maoni", "Kanuni ya ufupisho", "B1"],
      ],
    }),
    bq({
      key: "kckis2-b-ufup-02",
      difficulty: "foundation",
      prompt: "Ufupisho ni nini?",
      answer: mcq(
        [
          "kufupisha maneno",
          "kufupisha maandishi bila kupoteza maana",
          "kuandika hadithi",
          "kusoma haraka",
        ],
        1,
      ),
      finalAnswer: "kufupisha maandishi bila kupoteza maana",
      steps: [["Ufupisho = maneno machache bila kupoteza maana."]],
    }),
    bq({
      key: "kckis2-b-ufup-03",
      difficulty: "foundation",
      prompt: "Muhtasari ni nini?",
      answer: mcq(
        [
          "ufupisho wa kawaida",
          "ufupisho wa zaidi — sentensi chache",
          "hadithi ndefu",
          "riwaya",
        ],
        1,
      ),
      finalAnswer: "ufupisho wa zaidi — sentensi chache",
      steps: [["Muhtasari = ufupisho wa zaidi."]],
    }),
    bq({
      key: "kckis2-b-ufup-04",
      difficulty: "foundation",
      prompt: "Ufupisho lazima utumie nini?",
      answer: mcq(
        [
          "maneno ya mwandishi",
          "maneno yako mwenyewe",
          "maneno ya nje",
          "maneno ya ndani",
        ],
        1,
      ),
      finalAnswer: "maneno yako mwenyewe",
      steps: [["Ufupisho = maneno yako."]],
    }),
    bq({
      key: "kckis2-b-ufup-05",
      difficulty: "foundation",
      prompt: "Ufupisho unafupishwa hadi wapi?",
      answer: mcq(
        [
          "hadithi ndefu",
          "maneno machache bila kupoteza maana",
          "riwaya",
          "tamthilia",
        ],
        1,
      ),
      finalAnswer: "maneno machache bila kupoteza maana",
      steps: [["Ufupisho = maneno machache."]],
    }),
    bq({
      key: "kckis2-b-ufup-06",
      difficulty: "foundation",
      prompt: "Ni nini 'muhtasari'?",
      answer: mcq(["ufupisho", "ufupisho wa zaidi", "hadithi", "riwaya"], 1),
      finalAnswer: "ufupisho wa zaidi",
      steps: [["Muhtasari = ufupisho wa zaidi."]],
    }),
    bq({
      key: "kckis2-b-ufup-07",
      difficulty: "foundation",
      prompt: "Ufupisho unafaa kutumika wapi?",
      answer: mcq(
        [
          "mitihani, ripoti, uandishi",
          "riwaya, tamthilia, ushairi",
          "ngano, whywa, hadithi",
          "barua, hotuba, insha",
        ],
        0,
      ),
      finalAnswer: "mitihani, ripoti, uandishi",
      steps: [["Ufupisho hutumiwa katika mitihani, ripoti na uandishi."]],
    }),
    bq({
      key: "kckis2-b-ufup-08",
      difficulty: "foundation",
      prompt: "Ufupisho unahitaji nini?",
      answer: mcq(
        [
          "maoni",
          "maneno yako, mpangilio, hakuna maoni",
          "maneno ya nje",
          "maneno ya ndani",
        ],
        1,
      ),
      finalAnswer: "maneno yako, mpangilio, hakuna maoni",
      steps: [["Ufupisho = maneno yako, mpangilio, hakuna maoni."]],
    }),
    bq({
      key: "kckis2-b-ufup-09",
      difficulty: "foundation",
      prompt: "Ufupisho ni muhimu kwa nini?",
      answer: mcq(
        [
          "kuandika hadithi ndefu",
          "kuandika kwa ufupi na usahihi",
          "kusoma haraka",
          "kuimba",
        ],
        1,
      ),
      finalAnswer: "kuandika kwa ufupi na usahihi",
      steps: [["Ufupisho = ufupi na usahihi."]],
    }),
    bq({
      key: "kckis2-b-ufup-10",
      difficulty: "foundation",
      prompt: "Ufupisho lazima ufupishwe vipi?",
      answer: mcq(
        [
          "kwa maneno ya nje",
          "kwa maneno yako mwenyewe",
          "kwa maneno ya ndani",
          "kwa maneno ya mtihani",
        ],
        1,
      ),
      finalAnswer: "kwa maneno yako mwenyewe",
      steps: [["Ufupisho = maneno yako."]],
    }),
    bq({
      key: "kckis2-b-ufup-11",
      difficulty: "standard",
      prompt: "Fupisha: 'Alikuja. Alisoma. Alifanya kazi.'",
      answer: text([
        "alifanya kazi baada ya kusoma",
        "alisoma na kufanya kazi",
        "alikuja alisoma alifanya kazi",
      ]),
      finalAnswer: "Alifanya kazi baada ya kusoma.",
      steps: [["Fupisha kwa maneno yako."]],
    }),
    bq({
      key: "kckis2-b-ufup-12",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'ufupisho' na 'muhtasari'.",
      answer: text([
        "ufupisho ni wa kawaida; muhtasari ni wa zaidi",
        "ufupisho ni ndefu; muhtasari ni fupi",
        "ufupisho ni riwaya; muhtasari ni hadithi",
      ]),
      finalAnswer: "Ufupisho ni wa kawaida; muhtasari ni ufupisho wa zaidi.",
      steps: [["Ufupisho = wa kawaida."], ["Muhtasari = wa zaidi."]],
    }),
    bq({
      key: "kckis2-b-ufup-13",
      difficulty: "standard",
      prompt: "Chagua ufupisho sahihi: 'Alikuja na alikaa' → ?",
      answer: text([
        "alikuja na alikaa",
        "alikuja alikaa",
        "alikuja akakaa",
        "alikuja na akakaa",
      ]),
      finalAnswer: "Alikuja na alikaa (au 'alikuja akakaa').",
      steps: [["Ufupisho = maneno yako, mpangilio."]],
    }),
    bq({
      key: "kckis2-b-ufup-14",
      difficulty: "standard",
      prompt: "Ni nini 'ufupisho wa zaidi'?",
      answer: mcq(["ufupisho", "muhtasari", "hadithi", "riwaya"], 1),
      finalAnswer: "muhtasari",
      steps: [["Ufupisho wa zaidi = muhtasari."]],
    }),
    bq({
      key: "kckis2-b-ufup-15",
      difficulty: "standard",
      prompt: "Ufupisho lazima ufuate nini?",
      answer: mcq(
        [
          "mpangilio wa awali",
          "mpangilio mpya",
          "mpangilio wa nje",
          "mpangilio wa ndani",
        ],
        0,
      ),
      finalAnswer: "mpangilio wa awali",
      steps: [["Ufupisho = mpangilio wa awali."]],
    }),
    bq({
      key: "kckis2-b-ufup-16",
      difficulty: "standard",
      prompt: "'Ufupisho unafaa kutumika wapi?'",
      answer: mcq(
        [
          "mitihani, ripoti",
          "riwaya, tamthilia",
          "ngano, whywa",
          "barua, hotuba",
        ],
        0,
      ),
      finalAnswer: "mitihani, ripoti",
      steps: [["Ufupisho = mitihani, ripoti, uandishi."]],
    }),
    bq({
      key: "kckis2-b-ufup-17",
      difficulty: "standard",
      prompt: "Fupisha: 'Alisoma kitabu. Alifanya kazi. Alilala.'",
      answer: text([
        "alifanya kazi baada ya kusoma",
        "alisoma kitabu alifanya kazi alilala",
        "alilala baada ya kufanya kazi",
      ]),
      finalAnswer: "Alifanya kazi baada ya kusoma (na kulala).",
      steps: [["Fupisha kwa maneno yako."]],
    }),
    bq({
      key: "kckis2-b-ufup-18",
      difficulty: "standard",
      prompt: "Chagua ufupisho sahihi: 'Alikuja. Alikaa.'",
      answer: text([
        "alikuja na alikaa",
        "alikuja alikaa",
        "alikuja na akakaa",
        "alikuja alikaa tena",
      ]),
      finalAnswer: "Alikuja na alikaa.",
      steps: [["Ufupisho = maneno yako, mpangilio."]],
    }),
    bq({
      key: "kckis2-b-ufup-19",
      difficulty: "standard",
      prompt: "Ufupisho haupaswi kuwa na nini?",
      answer: mcq(
        ["maoni", "maneno yako", "mpangilio wa awali", "maana kamili"],
        0,
      ),
      finalAnswer: "maoni",
      steps: [["Ufupisho haupaswi kuwa na maoni."]],
    }),
    bq({
      key: "kckis2-b-ufup-20",
      difficulty: "advanced",
      prompt: "Eleza mbinu za ufupisho.",
      answer: text([
        "soma kwa uelewa, tambua wazo kuu, andika kwa maneno yako",
        "soma haraka, andika haraka",
        "soma bila kufikiria, andika haraka",
      ]),
      finalAnswer:
        "Soma kwa uelewa, tambua wazo kuu, andika kwa maneno yako, fuata mpangilio, hakuna maoni.",
      steps: [
        ["Uelewa = ufupisho."],
        ["Wazo kuu = ufupisho."],
        ["Maneno yako = ufupisho."],
      ],
    }),
    bq({
      key: "kckis2-b-ufup-21",
      difficulty: "advanced",
      prompt:
        "Changanua ufupisho: 'Alikuja. Alikaa. Alisoma.' → 'Alikuja na alisoma.' — ni sahihi?",
      answer: text(["sahihi", "si sahihi", "labda", "haijulikani"]),
      finalAnswer: "Sahihi (ufupisho wa kawaida).",
      steps: [["Ufupisho = maneno yako, mpangilio."]],
    }),
    bq({
      key: "kckis2-b-ufup-22",
      difficulty: "advanced",
      prompt: "Taja kanuni tatu za ufupisho.",
      answer: text([
        "maneno yako, mpangilio, hakuna maoni",
        "maneno ya nje, mpangilio, maoni",
        "maneno yako, mpangilio, maoni",
      ]),
      finalAnswer: "Maneno yako, mpangilio wa awali, hakuna maoni.",
      steps: [["Kanuni = maneno yako + mpangilio + hakuna maoni."]],
    }),
    bq({
      key: "kckis2-b-ufup-23",
      difficulty: "advanced",
      prompt: "Badilisha 'ufupisho' kuwa 'muhtasari' kwa ufupi.",
      answer: text([
        "muhtasari",
        "ufupisho wa zaidi",
        "hadithi fupi",
        "riwaya fupi",
      ]),
      finalAnswer: "Muhtasari (ufupisho wa zaidi).",
      steps: [["Muhtasari = ufupisho wa zaidi."]],
    }),
    bq({
      key: "kckis2-b-ufup-24",
      difficulty: "advanced",
      prompt: "Eleza kwa nini 'hakuna maoni' ni muhimu katika ufupisho.",
      answer: text([
        "maoni si ufupisho — ni uchunguzi wa mwandishi",
        "maoni ni rahisi",
        "maoni ni haraka",
        "maoni hubadilisha maana",
      ]),
      finalAnswer: "Maoni si ufupisho — ufupisho lazima uwe wa maandishi tu.",
      steps: [["Ufupisho = maandishi tu."]],
    }),
  ],
});

const baruaFupiNaRipoti = makeConcept({
  slug: "barua-fupi-na-ripoti",
  title: "Barua fupi na ripoti",
  summary:
    "Jifunze kuandika barua fupi na ripoti — vipengele, muundo na mifano.",
  lesson: {
    objectives: [
      "Kujua vipengele vya barua fupi",
      "Kuelewa muundo wa ripoti",
      "Kuweka barua na ripoti kwa usahihi",
    ],
    explanation: [
      "Barua fupi ni barua isiyo na maneno mengi — inafaa kwa maombi, malalamiko, au taarifa za haraka. Vipengele vyake ni: anwani ya mwandishi, anwani ya mpokeaji, tarehe, somo, msisitizo, mwili na salamu. Lugha ni ya kawaida lakini inakubalika.",
      "Ripoti ni maandishi yanayoripoti matukio au matokeo — yana muundo maalum: kichwa (title), utangulizi (madhumuni), mwili (maelezo ya matukio), hitimisho (matokeo) na sahihi (mwandishi). Ripoti hutumia lugha rasmi na takwimu.",
      "Barua fupi hutofautiana na barua rasmi — barua rasmi ina muundo mkali (anwani, tarehe, somo, msisitizo), barua fupi ni rahisi zaidi lakini ina muundo sawa. Ripoti hutofautiana na barua — ripoti inaripoti matukio, barua ina mawasiliano.",
    ],
    keyFacts: [
      {
        title: "Barua fupi",
        statement:
          "Anwani, tarehe, somo, msisitizo, mwili, salamu — lugha ya kawaida.",
      },
      {
        title: "Ripoti",
        statement:
          "Kichwa, utangulizi, mwili, hitimisho, sahihi — lugha rasmi.",
      },
      {
        title: "Tofauti",
        statement: "Barua = mawasiliano; ripoti = matukio/matokeo.",
      },
    ],
    workedExample: {
      problem: "Taja vipengele vya barua fupi.",
      steps: [
        "Anwani ya mwandishi na mpokeaji.",
        "Tarehe, somo, msisitizo.",
        "Mwili na salamu.",
      ],
      answer: "Anwani, tarehe, somo, msisitizo, mwili, salamu.",
    },
    commonMistakes: [
      "Kuchanganya barua fupi na barua rasmi",
      "Kusahau vipengele vya ripoti",
      "Kutotumia lugha rasmi",
    ],
    realLifeLink:
      "Barua fupi hutumiwa kwa maombi na malalamiko; ripoti hutumiwa shuleni na kazini — unajifunza kuandika kwa rasmi.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua fupi",
      statement:
        "Anwani → tarehe → anwani → somo → msisitizo → mwili → salamu.",
    },
    {
      kind: "convention",
      title: "Muundo wa ripoti",
      statement: "Kichwa → utangulizi → mwili → hitimisho → sahihi.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-b-barua-01",
      difficulty: "foundation",
      prompt: "Barua fupi ni barua ya nini?",
      answer: mcq(
        ["maneno mengi", "maneno machache", "lugha ngumu", "lugha rasmi"],
        1,
      ),
      finalAnswer: "maneno machache",
      steps: [["Barua fupi = maneno machache."]],
    }),
    bq({
      key: "kckis2-b-barua-02",
      difficulty: "foundation",
      prompt: "Vipengele vya barua fupi ni nini?",
      answer: mcq(
        [
          "anwani, tarehe, somo, msisitizo, mwili, salamu",
          "kichwa, utangulizi, mwili, hitimisho",
          "mahali, wakati, wahusika",
          "matukio, mihusiano, maudhui",
        ],
        0,
      ),
      finalAnswer: "anwani, tarehe, somo, msisitizo, mwili, salamu",
      steps: [["Barua fupi = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-03",
      difficulty: "foundation",
      prompt: "Ripoti ni maandishi yanayoripoti nini?",
      answer: mcq(["barua", "matukio au matokeo", "hadithi", "riwaya"], 1),
      finalAnswer: "matukio au matokeo",
      steps: [["Ripoti = matukio/matokeo."]],
    }),
    bq({
      key: "kckis2-b-barua-04",
      difficulty: "foundation",
      prompt: "Muundo wa ripoti ni upi?",
      answer: mcq(
        [
          "anwani, tarehe, somo, msisitizo, mwili, salamu",
          "kichwa, utangulizi, mwili, hitimisho, sahihi",
          "mwanzo, katikati, mwisho",
          "mahali, wakati, wahusika",
        ],
        1,
      ),
      finalAnswer: "kichwa, utangulizi, mwili, hitimisho, sahihi",
      steps: [["Ripoti = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-05",
      difficulty: "foundation",
      prompt: "Barua fupi inafaa kwa nini?",
      answer: mcq(
        [
          "maombi, malalamiko, taarifa za haraka",
          "riwaya, tamthilia, ushairi",
          "ngano, whywa, hadithi",
          "hotuba, insha, shairi",
        ],
        0,
      ),
      finalAnswer: "maombi, malalamiko, taarifa za haraka",
      steps: [["Barua fupi = maombi, malalamiko."]],
    }),
    bq({
      key: "kckis2-b-barua-06",
      difficulty: "foundation",
      prompt: "Ripoti hutumia lugha gani?",
      answer: mcq(
        [
          "lugha ya kawaida",
          "lugha rasmi",
          "lugha ya kifahamu",
          "lugha ya ufahamu",
        ],
        1,
      ),
      finalAnswer: "lugha rasmi",
      steps: [["Ripoti = lugha rasmi."]],
    }),
    bq({
      key: "kckis2-b-barua-07",
      difficulty: "foundation",
      prompt: "Barua fupi na barua rasmi ni tofauti vipi?",
      answer: mcq(
        [
          "barua fupi ni rahisi; rasmi ni mkali",
          "barua fupi ni ndefu; rasmi ni fupi",
          "barua fupi ni ya kike; rasmi ni ya kiume",
          "barua fupi ni ya kisasa; rasmi ni ya zamani",
        ],
        0,
      ),
      finalAnswer: "barua fupi ni rahisi; rasmi ni mkali",
      steps: [["Barua fupi = rahisi; rasmi = mkali."]],
    }),
    bq({
      key: "kckis2-b-barua-08",
      difficulty: "foundation",
      prompt: "Ripoti na barua ni tofauti vipi?",
      answer: mcq(
        [
          "ripoti = matukio; barua = mawasiliano",
          "ripoti = barua; barua = ripoti",
          "ripoti = hadithi; barua = riwaya",
          "ripoti = ushairi; barua = tamthilia",
        ],
        0,
      ),
      finalAnswer: "ripoti = matukio; barua = mawasiliano",
      steps: [["Ripoti = matukio; barua = mawasiliano."]],
    }),
    bq({
      key: "kckis2-b-barua-09",
      difficulty: "foundation",
      prompt: "Sahihi katika ripoti ni nini?",
      answer: mcq(["mwandishi", "msomaji", "mtunzi", "mchezaji"], 0),
      finalAnswer: "mwandishi",
      steps: [["Sahihi = mwandishi wa ripoti."]],
    }),
    bq({
      key: "kckis2-b-barua-10",
      difficulty: "foundation",
      prompt: "Ripoti hutumia nini zaidi?",
      answer: mcq(["maoni", "takwimu", "mazungumzo", "hadithi"], 1),
      finalAnswer: "takwimu",
      steps: [["Ripoti hutumia takwimu."]],
    }),
    bq({
      key: "kckis2-b-barua-11",
      difficulty: "standard",
      prompt: "Taja vipengele vya barua fupi.",
      answer: text([
        "anwani, tarehe, somo, msisitizo, mwili, salamu",
        "kichwa, utangulizi, mwili, hitimisho",
        "mahali, wakati, wahusika",
      ]),
      finalAnswer: "Anwani, tarehe, somo, msisitizo, mwili, salamu.",
      steps: [["Barua fupi = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-12",
      difficulty: "standard",
      prompt: "Taja vipengele vya ripoti.",
      answer: text([
        "kichwa, utangulizi, mwili, hitimisho, sahihi",
        "anwani, tarehe, somo, msisitizo, mwili, salamu",
        "mahali, wakati, wahusika",
      ]),
      finalAnswer: "Kichwa, utangulizi, mwili, hitimisho, sahihi.",
      steps: [["Ripoti = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-13",
      difficulty: "standard",
      prompt: "Chagua vipengele sahihi vya barua fupi.",
      answer: mcq(
        [
          "kichwa, utangulizi, mwili, hitimisho",
          "anwani, tarehe, somo, msisitizo, mwili, salamu",
          "mahali, wakati, wahusika",
          "matukio, mihusiano, maudhui",
        ],
        1,
      ),
      finalAnswer: "anwani, tarehe, somo, msisitizo, mwili, salamu",
      steps: [["Barua fupi = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-14",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya 'barua fupi' na 'barua rasmi'.",
      answer: text([
        "barua fupi ni rahisi; rasmi ni mkali",
        "barua fupi ni ndefu; rasmi ni fupi",
        "barua fupi ni ya kike; rasmi ni ya kiume",
      ]),
      finalAnswer: "Barua fupi ni rahisi; barua rasmi ni mkali.",
      steps: [["Barua fupi = rahisi."], ["Rasmi = mkali."]],
    }),
    bq({
      key: "kckis2-b-barua-15",
      difficulty: "standard",
      prompt: "Ripoti hutumia lugha gani?",
      answer: mcq(
        [
          "lugha ya kawaida",
          "lugha rasmi",
          "lugha ya kifahamu",
          "lugha ya ufahamu",
        ],
        1,
      ),
      finalAnswer: "lugha rasmi",
      steps: [["Ripoti = lugha rasmi."]],
    }),
    bq({
      key: "kckis2-b-barua-16",
      difficulty: "standard",
      prompt: "'Ripoti inaripoti...' — ni nini?",
      answer: mcq(["barua", "matukio/matokeo", "hadithi", "riwaya"], 1),
      finalAnswer: "matukio/matokeo",
      steps: [["Ripoti = matukio/matokeo."]],
    }),
    bq({
      key: "kckis2-b-barua-17",
      difficulty: "standard",
      prompt: "Chagua sahihi: 'Barua fupi inafaa kwa...'",
      answer: mcq(
        [
          "maombi, malalamiko",
          "riwaya, tamthilia",
          "ngano, whywa",
          "hotuba, insha",
        ],
        0,
      ),
      finalAnswer: "maombi, malalamiko",
      steps: [["Barua fupi = maombi, malalamiko."]],
    }),
    bq({
      key: "kckis2-b-barua-18",
      difficulty: "standard",
      prompt: "Ni nini 'sahihi' katika ripoti?",
      answer: mcq(["mwandishi", "msomaji", "mtunzi", "mchezaji"], 0),
      finalAnswer: "mwandishi",
      steps: [["Sahihi = mwandishi."]],
    }),
    bq({
      key: "kckis2-b-barua-19",
      difficulty: "standard",
      prompt: "Ripoti na barua ni tofauti vipi?",
      answer: mcq(
        [
          "ripoti = matukio; barua = mawasiliano",
          "ripoti = barua; barua = ripoti",
          "ripoti = hadithi; barua = riwaya",
          "ripoti = ushairi; barua = tamthilia",
        ],
        0,
      ),
      finalAnswer: "ripoti = matukio; barua = mawasiliano",
      steps: [["Ripoti = matukio; barua = mawasiliano."]],
    }),
    bq({
      key: "kckis2-b-barua-20",
      difficulty: "advanced",
      prompt: "Eleza muundo wa barua fupi.",
      answer: text([
        "anwani → tarehe → anwani → somo → msisitizo → mwili → salamu",
        "kichwa → utangulizi → mwili → hitimisho → sahihi",
        "mwanzo → katikati → mwisho",
      ]),
      finalAnswer:
        "Anwani → tarehe → anwani → somo → msisitizo → mwili → salamu.",
      steps: [["Barua fupi = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-21",
      difficulty: "advanced",
      prompt:
        "Changanua ripoti: 'Ripoti ya matukio ya shuleni' — ni kipengele gani?",
      answer: text(["kichwa", "mwili", "hitimisho", "sahihi"]),
      finalAnswer: "Kichwa (title).",
      steps: [["'Ripoti ya...' ni kichwa."]],
    }),
    bq({
      key: "kckis2-b-barua-22",
      difficulty: "advanced",
      prompt: "Taja vipengele vya ripoti.",
      answer: text([
        "kichwa, utangulizi, mwili, hitimisho, sahihi",
        "anwani, tarehe, somo, msisitizo, mwili, salamu",
        "mahali, wakati, wahusika",
      ]),
      finalAnswer: "Kichwa, utangulizi, mwili, hitimisho, sahihi.",
      steps: [["Ripoti = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-barua-23",
      difficulty: "advanced",
      prompt: "Badilisha 'barua fupi' kuwa 'barua rasmi' kwa ufupi.",
      answer: text([
        "barua rasmi",
        "barua ya kawaida",
        "barua ya haraka",
        "barua ya kirafiki",
      ]),
      finalAnswer: "Barua rasmi (muundo mkali).",
      steps: [["Barua rasmi = muundo mkali."]],
    }),
    bq({
      key: "kckis2-b-barua-24",
      difficulty: "advanced",
      prompt: "Eleza kwa nini ripoti hutumia takwimu.",
      answer: text([
        "takwimu huonyesha matukio kwa usahihi",
        "takwimu ni rahisi",
        "takwimu ni haraka",
        "takwimu husaidia ripoti",
      ]),
      finalAnswer: "Takwimu huonyesha matukio kwa usahihi.",
      steps: [["Takwimu = usahihi."]],
    }),
  ],
});

const hotuba = makeConcept({
  slug: "hotuba",
  title: "Hotuba",
  summary:
    "Jifunze kuandika hotuba — vipengele, muundo na mbinu za kuwasilisha.",
  lesson: {
    objectives: [
      "Kujua vipengele vya hotuba",
      "Kuelewa muundo wa hotuba",
      "Kujifunza mbinu za kuwasilisha hotuba",
    ],
    explanation: [
      "Hotuba ni mazungumzo kwa hadhira — inaweza kuwa rasmi (baraza, harusi) au isiyo rasmi (sherehe, shuleni). Vipengele vyake ni: utangulizi (salamu, shukrani), mwili (hojaji kuu), na hitimisho (hitimisho, shukrani). Hotuba hutumia lugha ya kuwasilisha — rahisi, ya kuvutia, na ya kushangaza.",
      "Muundo wa hotuba ni: utangulizi (salamu kwa kiongozi, shukrani kwa hadhira), mwili (hojaji kuu — hoja kuu, mifano, ushahidi), na hitimisho (muhtasari, shukrani, baraka). Hotuba ya rasmi ina muundo mkali; isiyo rasmi ni rahisi.",
      "Mbinu za hotuba: tumia sauti nzito, mwendo wa polepole, msisitizo kwenye maneno muhimu, usitaje maandishi tu — jipa moyo, onyesha sifa, tumia mifano na hadithi, na mwishoni shukuru hadhira.",
    ],
    keyFacts: [
      {
        title: "Hotuba",
        statement: "Mazungumzo kwa hadhira — rasmi au isiyo rasmi.",
      },
      {
        title: "Vipengele",
        statement: "Utangulizi, mwili, hitimisho.",
      },
      {
        title: "Muundo",
        statement: "Salamu → shukrani → hoja → muhtasari → shukrani.",
      },
      {
        title: "Mbinu",
        statement: "Sauti, mwendo, msisitizo, mifano, hadithi.",
      },
    ],
    workedExample: {
      problem: "Taja vipengele vya hotuba.",
      steps: [
        "Utangulizi — salamu, shukrani.",
        "Mwili — hoja kuu.",
        "Hitimisho — muhtasari, shukrani.",
      ],
      answer: "Utangulizi, mwili, hitimisho.",
    },
    commonMistakes: [
      "Kusahau salamu na shukrani",
      "Kusoma hotuba bila moyo",
      "Kusahau kufunga kwa shukrani",
    ],
    realLifeLink:
      "Hotuba hutumiwa shuleni, barazani, harusini — unajifunza kuwasilisha mawazo kwa hadhira.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa hotuba",
      statement: "Utangulizi → mwili → hitimisho.",
    },
    {
      kind: "principle",
      title: "Hotuba ya kufaa",
      statement: "Sauti, mwendo, msisitizo, mifano — hotuba ya kuvutia.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-b-hotu-01",
      difficulty: "foundation",
      prompt: "Hotuba ni mazungumzo kwa nani?",
      answer: mcq(["mtu mmoja", "hadhira", "msomaji", "mwandishi"], 1),
      finalAnswer: "hadhira",
      steps: [["Hotuba = mazungumzo kwa hadhira."]],
    }),
    bq({
      key: "kckis2-b-hotu-02",
      difficulty: "foundation",
      prompt: "Vipengele vya hotuba ni nini?",
      answer: mcq(
        [
          "anwani, tarehe, somo",
          "utangulizi, mwili, hitimisho",
          "kichwa, mwili, sahihi",
          "mwanzo, katikati, mwisho",
        ],
        1,
      ),
      finalAnswer: "utangulizi, mwili, hitimisho",
      steps: [["Hotuba = utangulizi, mwili, hitimisho."]],
    }),
    bq({
      key: "kckis2-b-hotu-03",
      difficulty: "foundation",
      prompt: "Utangulizi wa hotuba huwa na nini?",
      answer: mcq(["maoni", "salamu, shukrani", "hojaji", "muhtasari"], 1),
      finalAnswer: "salamu, shukrani",
      steps: [["Utangulizi = salamu, shukrani."]],
    }),
    bq({
      key: "kckis2-b-hotu-04",
      difficulty: "foundation",
      prompt: "Mwili wa hotuba huwa na nini?",
      answer: mcq(["salamu", "hojaji kuu", "muhtasari", "shukrani"], 1),
      finalAnswer: "hojaji kuu",
      steps: [["Mwili = hoja kuu."]],
    }),
    bq({
      key: "kckis2-b-hotu-05",
      difficulty: "foundation",
      prompt: "Hitimisho la hotuba huwa na nini?",
      answer: mcq(["hojaji", "muhtasari, shukrani", "salamu", "hojaji kuu"], 1),
      finalAnswer: "muhtasari, shukrani",
      steps: [["Hitimisho = muhtasari, shukrani."]],
    }),
    bq({
      key: "kckis2-b-hotu-06",
      difficulty: "foundation",
      prompt: "Hotuba ya rasmi ni hotuba ya wapi?",
      answer: mcq(["sherehe", "baraza, harusi", "shuleni", "nyumbani"], 1),
      finalAnswer: "baraza, harusi",
      steps: [["Hotuba ya rasmi = baraza, harusi."]],
    }),
    bq({
      key: "kckis2-b-hotu-07",
      difficulty: "foundation",
      prompt: "Hotuba isiyo rasmi ni ya wapi?",
      answer: mcq(["baraza", "sherehe, shuleni", "harusi", "mazungumzo"], 1),
      finalAnswer: "sherehe, shuleni",
      steps: [["Hotuba isiyo rasmi = sherehe, shuleni."]],
    }),
    bq({
      key: "kckis2-b-hotu-08",
      difficulty: "foundation",
      prompt: "Hotuba hutumia lugha gani?",
      answer: mcq(
        [
          "lugha ngumu",
          "lugha ya kuwasilisha — rahisi, ya kuvutia",
          "lugha ya kifahamu",
          "lugha ya ufahamu",
        ],
        1,
      ),
      finalAnswer: "lugha ya kuwasilisha — rahisi, ya kuvutia",
      steps: [["Hotuba = lugha ya kuwasilisha."]],
    }),
    bq({
      key: "kckis2-b-hotu-09",
      difficulty: "foundation",
      prompt: "Mbinu ya hotuba ni nini?",
      answer: mcq(
        [
          "kusoma tu",
          "sauti, mwendo, msisitizo, mifano",
          "kuandika tu",
          "kuimba tu",
        ],
        1,
      ),
      finalAnswer: "sauti, mwendo, msisitizo, mifano",
      steps: [["Mbinu = sauti, mwendo, msisitizo, mifano."]],
    }),
    bq({
      key: "kckis2-b-hotu-10",
      difficulty: "foundation",
      prompt: "Hitimisho la hotuba huwa na nini?",
      answer: mcq(
        ["hojaji", "muhtasari, shukrani, baraka", "salamu", "hojaji kuu"],
        1,
      ),
      finalAnswer: "muhtasari, shukrani, baraka",
      steps: [["Hitimisho = muhtasari, shukrani, baraka."]],
    }),
    bq({
      key: "kckis2-b-hotu-11",
      difficulty: "standard",
      prompt: "Taja vipengele vya hotuba.",
      answer: text([
        "utangulizi, mwili, hitimisho",
        "anwani, tarehe, somo",
        "kichwa, mwili, sahihi",
      ]),
      finalAnswer: "Utangulizi, mwili, hitimisho.",
      steps: [["Hotuba = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-hotu-12",
      difficulty: "standard",
      prompt: "Eleza muundo wa hotuba.",
      answer: text([
        "salamu → shukrani → hoja → muhtasari → shukrani",
        "anwani → tarehe → somo → msisitizo → mwili → salamu",
        "kichwa → utangulizi → mwili → hitimisho → sahihi",
      ]),
      finalAnswer: "Salamu → shukrani → hoja → muhtasari → shukrani.",
      steps: [["Hotuba = muundo huu."]],
    }),
    bq({
      key: "kckis2-b-hotu-13",
      difficulty: "standard",
      prompt: "Chagua vipengele sahihi vya hotuba.",
      answer: mcq(
        [
          "anwani, tarehe, somo, msisitizo",
          "utangulizi, mwili, hitimisho",
          "kichwa, mwili, sahihi",
          "mwanzo, katikati, mwisho",
        ],
        1,
      ),
      finalAnswer: "utangulizi, mwili, hitimisho",
      steps: [["Hotuba = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-hotu-14",
      difficulty: "standard",
      prompt: "Ni nini 'hojaji kuu' katika hotuba?",
      answer: mcq(["salamu", "hoja kuu ya hotuba", "muhtasari", "shukrani"], 1),
      finalAnswer: "hoja kuu ya hotuba",
      steps: [["Hoja kuu = mwili wa hotuba."]],
    }),
    bq({
      key: "kckis2-b-hotu-15",
      difficulty: "standard",
      prompt: "Mbinu gani ya hotuba: 'sauti nzito'?",
      answer: mcq(
        [
          "kusoma tu",
          "sauti nzito, mwendo, msisitizo",
          "kuandika tu",
          "kuimba tu",
        ],
        1,
      ),
      finalAnswer: "sauti nzito, mwendo, msisitizo",
      steps: [["Mbinu = sauti, mwendo, msisitizo."]],
    }),
    bq({
      key: "kckis2-b-hotu-16",
      difficulty: "standard",
      prompt: "Hotuba ya rasmi ni ya wapi?",
      answer: mcq(["sherehe", "baraza, harusi", "shuleni", "nyumbani"], 1),
      finalAnswer: "baraza, harusi",
      steps: [["Hotuba ya rasmi = baraza, harusi."]],
    }),
    bq({
      key: "kckis2-b-hotu-17",
      difficulty: "standard",
      prompt: "Hotuba isiyo rasmi ni ya wapi?",
      answer: mcq(["baraza", "sherehe, shuleni", "harusi", "mazungumzo"], 1),
      finalAnswer: "sherehe, shuleni",
      steps: [["Hotuba isiyo rasmi = sherehe, shuleni."]],
    }),
    bq({
      key: "kckis2-b-hotu-18",
      difficulty: "standard",
      prompt: "'Shukrani' katika hotuba ni nini?",
      answer: mcq(["hojaji", "shukrani kwa hadhira", "salamu", "muhtasari"], 1),
      finalAnswer: "shukrani kwa hadhira",
      steps: [["Shukrani = shukrani kwa hadhira."]],
    }),
    bq({
      key: "kckis2-b-hotu-19",
      difficulty: "standard",
      prompt: "Hotuba hutumia nini zaidi?",
      answer: mcq(["maoni", "mifano, hadithi", "mazungumzo", "takwimu"], 1),
      finalAnswer: "mifano, hadithi",
      steps: [["Hotuba hutumia mifano na hadithi."]],
    }),
    bq({
      key: "kckis2-b-hotu-20",
      difficulty: "advanced",
      prompt: "Eleza muundo wa hotuba.",
      answer: text([
        "utangulizi → mwili → hitimisho",
        "anwani → tarehe → somo → msisitizo → mwili → salamu",
        "kichwa → utangulizi → mwili → hitimisho → sahihi",
      ]),
      finalAnswer: "Utangulizi → mwili → hitimisho.",
      steps: [["Hotuba = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-hotu-21",
      difficulty: "advanced",
      prompt: "Changanua hotuba: 'Mheshimiwa...' — ni kipengele gani?",
      answer: text(["utangulizi", "mwili", "hitimisho", "hojaji"]),
      finalAnswer: "Utangulizi (salamu).",
      steps: [["'Mheshimiwa' ni salamu = utangulizi."]],
    }),
    bq({
      key: "kckis2-b-hotu-22",
      difficulty: "advanced",
      prompt: "Taja mbinu nne za hotuba.",
      answer: text([
        "sauti, mwendo, msisitizo, mifano",
        "kusoma, kuandika, kuimba, kucheza",
        "sauti, mwendo, msisitizo, takwimu",
      ]),
      finalAnswer: "Sauti, mwendo, msisitizo, mifano.",
      steps: [["Mbinu = hizi nne."]],
    }),
  ],
});

const inshaNaShairi = makeConcept({
  slug: "insha-na-shairi",
  title: "Insha na kuandika shairi",
  summary: "Jifunze kuandika insha na shairi — muundo, mbinu na mifano.",
  lesson: {
    objectives: [
      "Kujua muundo wa insha",
      "Kuelewa kuandika shairi",
      "Kujifunza mbinu za uandishi wa fasihi",
    ],
    explanation: [
      "Insha ni maandishi ya mawazo yako mwenyewe — ina muundo wa utangulizi, mwili na hitimisho. Insha nzuri ina wazo kuu, hoja zinazolingana, mifano, na hitimisho lililofungwa. Insha hutumia lugha ya kawaida lakini iliyo sahihi.",
      "Shairi ni maandishi ya vina, mizani na misamiati — lina sifa za ushairi. Kuandika shairi kunahitaji kufuata vina, mizani, na misamiati. Shairi linaweza kuwa wa kufuatana vina (vina lazima viingiliane) au huru.",
      "Mbinu za uandishi: andika kwa maneno yako, fuata mpangilio, tumia mifano na ushahidi, hakikisha una hitimisho, rekebisha makosa. Insha na shairi hutumiwa shuleni na mitihani — unajifunza kuandika kwa ubunifu.",
    ],
    keyFacts: [
      {
        title: "Insha",
        statement: "Utangulizi, mwili, hitimisho — mawazo yako mwenyewe.",
      },
      {
        title: "Shairi",
        statement: "Vina, mizani, misamiati — ushairi.",
      },
      {
        title: "Mbinu",
        statement: "Maneno yako, mpangilio, mifano, hitimisho.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu za insha.",
      steps: [
        "Utangulizi — utangulizi wa wazo.",
        "Mwili — hoja na mifano.",
        "Hitimisho — muhtasari.",
      ],
      answer: "Utangulizi, mwili, hitimisho.",
    },
    commonMistakes: [
      "Kusahau hitimisho",
      "Kutotumia mifano",
      "Kuchanganya insha na ripoti",
    ],
    realLifeLink:
      "Insha na shairi hutumiwa shuleni na mitihani — unajifunza kuandika kwa ubunifu na usahihi.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa insha",
      statement: "Utangulizi → mwili → hitimisho.",
    },
    {
      kind: "definition",
      title: "Shairi",
      statement: "Maandishi ya vina, mizani, misamiati.",
    },
  ],
  questions: [
    bq({
      key: "kckis2-b-insh-01",
      difficulty: "foundation",
      prompt: "Insha ni maandishi ya nini?",
      answer: mcq(
        [
          "maneno ya nje",
          "mawazo yako mwenyewe",
          "maneno ya ndani",
          "maneno ya mtihani",
        ],
        1,
      ),
      finalAnswer: "mawazo yako mwenyewe",
      steps: [["Insha = mawazo yako."]],
    }),
    bq({
      key: "kckis2-b-insh-02",
      difficulty: "foundation",
      prompt: "Muundo wa insha ni upi?",
      answer: mcq(
        [
          "anwani, tarehe, somo, msisitizo",
          "utangulizi, mwili, hitimisho",
          "kichwa, utangulizi, mwili, hitimisho, sahihi",
          "mwanzo, katikati, mwisho",
        ],
        1,
      ),
      finalAnswer: "utangulizi, mwili, hitimisho",
      steps: [["Insha = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-03",
      difficulty: "foundation",
      prompt: "Shairi ni maandishi ya nini?",
      answer: mcq(
        ["maneno ya kawaida", "vina, mizani, misamiati", "hadithi", "riwaya"],
        1,
      ),
      finalAnswer: "vina, mizani, misamiati",
      steps: [["Shairi = vina, mizani, misamiati."]],
    }),
    bq({
      key: "kckis2-b-insh-04",
      difficulty: "foundation",
      prompt: "Utangulizi wa insha huwa na nini?",
      answer: mcq(["hojaji", "wazo kuu", "muhtasari", "shukrani"], 1),
      finalAnswer: "wazo kuu",
      steps: [["Utangulizi = wazo kuu."]],
    }),
    bq({
      key: "kckis2-b-insh-05",
      difficulty: "foundation",
      prompt: "Mwili wa insha huwa na nini?",
      answer: mcq(
        ["wazo kuu", "hojaji, mifano, ushahidi", "muhtasari", "shukrani"],
        1,
      ),
      finalAnswer: "hojaji, mifano, ushahidi",
      steps: [["Mwili = hoja, mifano, ushahidi."]],
    }),
    bq({
      key: "kckis2-b-insh-06",
      difficulty: "foundation",
      prompt: "Hitimisho la insha huwa na nini?",
      answer: mcq(["hojaji", "muhtasari, hitimisho", "wazo kuu", "salamu"], 1),
      finalAnswer: "muhtasari, hitimisho",
      steps: [["Hitimisho = muhtasari, hitimisho."]],
    }),
    bq({
      key: "kckis2-b-insh-07",
      difficulty: "foundation",
      prompt: "Insha hutumia lugha gani?",
      answer: mcq(
        [
          "lugha ngumu",
          "lugha ya kawaida lakini sahihi",
          "lugha ya kishairi",
          "lugha ya kigeni",
        ],
        1,
      ),
      finalAnswer: "lugha ya kawaida lakini sahihi",
      steps: [["Insha = lugha ya kawaida lakini sahihi."]],
    }),
    bq({
      key: "kckis2-b-insh-08",
      difficulty: "foundation",
      prompt: "Shairi hutumia nini?",
      answer: mcq(
        ["maneno ya kawaida", "vina, mizani, misamiati", "hadithi", "riwaya"],
        1,
      ),
      finalAnswer: "vina, mizani, misamiati",
      steps: [["Shairi = vina, mizani, misamiati."]],
    }),
    bq({
      key: "kckis2-b-insh-09",
      difficulty: "foundation",
      prompt: "Insha na shairi ni tofauti vipi?",
      answer: mcq(
        [
          "insha = maneno; shairi = vina",
          "insha = riwaya; shairi = ushairi",
          "insha = barua; shairi = hotuba",
          "insha = ngano; shairi = whywa",
        ],
        0,
      ),
      finalAnswer: "insha = maneno; shairi = vina",
      steps: [["Insha = maneno; shairi = vina."]],
    }),
    bq({
      key: "kckis2-b-insh-10",
      difficulty: "foundation",
      prompt: "Insha nzuri ina nini?",
      answer: mcq(
        [
          "maoni",
          "wazo kuu, hoja, mifano, hitimisho",
          "maneno ya nje",
          "maneno ya ndani",
        ],
        1,
      ),
      finalAnswer: "wazo kuu, hoja, mifano, hitimisho",
      steps: [["Insha nzuri = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-11",
      difficulty: "standard",
      prompt: "Taja vipengele vya insha.",
      answer: text([
        "utangulizi, mwili, hitimisho",
        "anwani, tarehe, somo",
        "kichwa, mwili, sahihi",
      ]),
      finalAnswer: "Utangulizi, mwili, hitimisho.",
      steps: [["Insha = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-12",
      difficulty: "standard",
      prompt: "Taja vipengele vya shairi.",
      answer: text([
        "vina, mizani, misamiati",
        "utangulizi, mwili, hitimisho",
        "anwani, tarehe, somo",
      ]),
      finalAnswer: "Vina, mizani, misamiati.",
      steps: [["Shairi = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-13",
      difficulty: "standard",
      prompt: "Chagua vipengele sahihi vya insha.",
      answer: mcq(
        [
          "anwani, tarehe, somo, msisitizo",
          "utangulizi, mwili, hitimisho",
          "kichwa, mwili, sahihi",
          "mwanzo, katikati, mwisho",
        ],
        1,
      ),
      finalAnswer: "utangulizi, mwili, hitimisho",
      steps: [["Insha = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-14",
      difficulty: "standard",
      prompt: "Ni nini 'wazo kuu' katika insha?",
      answer: mcq(["hojaji", "wazo kuu la insha", "muhtasari", "shukrani"], 1),
      finalAnswer: "wazo kuu la insha",
      steps: [["Wazo kuu = utangulizi."]],
    }),
    bq({
      key: "kckis2-b-insh-15",
      difficulty: "standard",
      prompt: "Mwili wa insha huwa na nini?",
      answer: mcq(
        ["wazo kuu", "hojaji, mifano, ushahidi", "muhtasari", "shukrani"],
        1,
      ),
      finalAnswer: "hojaji, mifano, ushahidi",
      steps: [["Mwili = hoja, mifano, ushahidi."]],
    }),
    bq({
      key: "kckis2-b-insh-16",
      difficulty: "standard",
      prompt: "Shairi hutumia nini zaidi?",
      answer: mcq(
        ["maneno ya kawaida", "vina, mizani, misamiati", "hadithi", "riwaya"],
        1,
      ),
      finalAnswer: "vina, mizani, misamiati",
      steps: [["Shairi = vina, mizani, misamiati."]],
    }),
    bq({
      key: "kckis2-b-insh-17",
      difficulty: "standard",
      prompt: "Insha na ripoti ni tofauti vipi?",
      answer: mcq(
        [
          "insha = mawazo yako; ripoti = matukio",
          "insha = matukio; ripoti = mawazo",
          "insha = barua; ripoti = hotuba",
          "insha = ngano; ripoti = whywa",
        ],
        0,
      ),
      finalAnswer: "insha = mawazo yako; ripoti = matukio",
      steps: [["Insha = mawazo; ripoti = matukio."]],
    }),
    bq({
      key: "kckis2-b-insh-18",
      difficulty: "standard",
      prompt: "Hitimisho la insha huwa na nini?",
      answer: mcq(["hojaji", "muhtasari, hitimisho", "wazo kuu", "salamu"], 1),
      finalAnswer: "muhtasari, hitimisho",
      steps: [["Hitimisho = muhtasari, hitimisho."]],
    }),
    bq({
      key: "kckis2-b-insh-19",
      difficulty: "standard",
      prompt: "Shairi na riwaya ni tofauti vipi?",
      answer: mcq(
        [
          "shairi = vina; riwaya = hadithi ndefu",
          "shairi = hadithi; riwaya = vina",
          "shairi = barua; riwaya = hotuba",
          "shairi = ngano; riwaya = whywa",
        ],
        0,
      ),
      finalAnswer: "shairi = vina; riwaya = hadithi ndefu",
      steps: [["Shairi = vina; riwaya = hadithi ndefu."]],
    }),
    bq({
      key: "kckis2-b-insh-20",
      difficulty: "advanced",
      prompt: "Eleza muundo wa insha.",
      answer: text([
        "utangulizi → mwili → hitimisho",
        "anwani → tarehe → somo → msisitizo → mwili → salamu",
        "kichwa → utangulizi → mwili → hitimisho → sahihi",
      ]),
      finalAnswer: "Utangulizi → mwili → hitimisho.",
      steps: [["Insha = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-21",
      difficulty: "advanced",
      prompt: "Changanua insha: 'Wazo langu ni...' — ni kipengele gani?",
      answer: text(["utangulizi", "mwili", "hitimisho", "hojaji"]),
      finalAnswer: "Utangulizi (wazo kuu).",
      steps: [["'Wazo langu' ni wazo kuu = utangulizi."]],
    }),
    bq({
      key: "kckis2-b-insh-22",
      difficulty: "advanced",
      prompt: "Taja vipengele vya shairi.",
      answer: text([
        "vina, mizani, misamiati",
        "utangulizi, mwili, hitimisho",
        "anwani, tarehe, somo",
      ]),
      finalAnswer: "Vina, mizani, misamiati.",
      steps: [["Shairi = vipengele hivi."]],
    }),
    bq({
      key: "kckis2-b-insh-23",
      difficulty: "advanced",
      prompt: "Badilisha 'insha' kuwa 'shairi' kwa ufupi.",
      answer: text(["shairi", "ushairi", "riwaya", "tamthilia"]),
      finalAnswer: "Shairi (ushairi).",
      steps: [["Shairi = ushairi."]],
    }),
    bq({
      key: "kckis2-b-insh-24",
      difficulty: "advanced",
      prompt: "Eleza kwa nini insha inahitaji hitimisho.",
      answer: text([
        "hitimisho hufunga insha kwa muhtasari",
        "hitimisho ni rahisi",
        "hitimisho ni haraka",
        "hitimisho hubeba fundisho",
      ]),
      finalAnswer: "Hitimisho hufunga insha kwa muhtasari.",
      steps: [["Hitimisho = kufunga."]],
    }),
    bq({
      key: "kckis2-b-insh-25",
      difficulty: "advanced",
      prompt: "Changanua shairi: 'Vina ni...' — ni kipengele gani?",
      answer: text(["vina", "mizani", "misamiati", "maana"]),
      finalAnswer: "Vina (silabi zinazolingana).",
      steps: [["'Vina' ni kipengele cha shairi."]],
    }),
    bq({
      key: "kckis2-b-insh-26",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'insha' na 'shairi'.",
      answer: text([
        "insha = maneno; shairi = vina/mizani",
        "insha = riwaya; shairi = ushairi",
        "insha = barua; shairi = hotuba",
        "insha = ngano; shairi = whywa",
      ]),
      finalAnswer:
        "Insha = maneno ya kawaida; shairi = vina, mizani, misamiati.",
      steps: [["Insha = maneno."], ["Shairi = vina."]],
    }),
  ],
});

export const kcseKisF2ExpandB: StrandSeed[] = [
  {
    slug: "fasihi-simulizi",
    title: "Fasihi simulizi",
    subStrands: [
      {
        slug: "ngano-za-jadi",
        title: "Ngano za jadi",
        description: "Ngano za jadi, whywa na hadithi za asili.",
        concepts: [nganoZaJadi],
      },
    ],
  },
  {
    slug: "ufahamu",
    title: "Ufahamu",
    subStrands: [
      {
        slug: "mbinu-za-kusoma",
        title: "Mbinu za kusoma",
        description:
          "Mbinu za kusoma: uelewa, haraka, polepole, uchunguzi, mukato.",
        concepts: [mbinuZaKusoma],
      },
      {
        slug: "ufupisho-na-muhtasari",
        title: "Ufupisho na muhtasari",
        description: "Ufupisho, muhtasari na kanuni zake.",
        concepts: [ufupishoNaMuhtasari],
      },
    ],
  },
  {
    slug: "maandishi",
    title: "Maandishi",
    subStrands: [
      {
        slug: "barua-fupi-na-ripoti",
        title: "Barua fupi na ripoti",
        description: "Barua fupi, ripoti na vipengele vyake.",
        concepts: [baruaFupiNaRipoti],
      },
      {
        slug: "hotuba",
        title: "Hotuba",
        description: "Hotuba: vipengele, muundo na mbinu za kuwasilisha.",
        concepts: [hotuba],
      },
      {
        slug: "insha-na-shairi",
        title: "Insha na shairi",
        description: "Insha na kuandika shairi.",
        concepts: [inshaNaShairi],
      },
    ],
  },
];
