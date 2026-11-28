import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Kiswahili — expansion B.
 * Uandishi (insha ya kina, barua, ripoti, hotuba, tamthilia, ushairi),
 * fasihi ya kina (riwaya, fasihi simulizi) na usemi na mawasiliano
 * (semi, usemi wa kivipande, lugha ya kishairi na ya kishungi). */

const inshaYaKina = makeConcept({
  slug: "insha-ya-kina",
  title: "Insha ya kina",
  summary:
    "Jifunze kuandika insha za aina mbalimbali: muhtasari, wasifu, safari, wazo na kisa kwa mpangilio sahihi.",
  lesson: {
    objectives: [
      "Tofautisha aina za insha",
      "Kujua mpangilio wa insha: utangulizi, mwili, hitimisho",
      "Kuandika insha kwa lugha sahihi na mtiririko mzuri",
    ],
    explanation: [
      "Insha ni maandishi ya mawazo yako mwenyewe. Insha nzuri ina utangulizi (maelezo ya mwanzo), mwili (maelezo ya kina) na hitimisho (muhtasari wa mwisho). Aina za insha ni: muhtasari (ufupisho wa hadithi), wasifu (maelezo ya mtu, mahali au kitu), safari (maelezo ya safari), wazo (maoni na mapendekezo), kisa (hadithi ya kufikirisha) na barua (maandishi ya kirafiki au rasmi).",
      "Insha ya muhtasari inahitaji kufupisha hadithi kwa maneno machache bila kupoteza maana — utangulizi unaelezea mada, mwili unaelezea matukio muhimu, hitimisho inaelezea hitimisho la hadithi. Insha ya wasifu inahitaji maelezo ya sifa za mtu au kitu — muonekano, tabia, tabia za kimaadili na Buffet.",
      "Insha ya safari inahitaji maelezo ya safari — mahali, wakati, matukio, hisia na ujuzi. Insha ya wazo inahitaji maoni na mapendekezo — utangulizi unaelezea tatizo, mwili unaelezea hoja, hitimisho inaelezea mapendekezo. Insha ya kisa inahitaji hadithi ya kufikirisha — wahusika, matukio, maudhui na hitimisho.",
      "Kila insha lazima iwe na lugha sahihi — sentensi sahihi, viunganishi sahihi, na mtiririko mzuri. Insha ya KCSE inahitaji kuzingatia idadi ya maneno, mpangilio wa tungwa na usahihi wa sarufi.",
    ],
    keyFacts: [
      {
        title: "Muundo wa insha",
        statement: "Utangulizi, mwili, hitimisho.",
      },
      {
        title: "Aina za insha",
        statement: "Muhtasari, wasifu, safari, wazo, kisa, barua.",
      },
      {
        title: "Utangulizi",
        statement: "Maelezo ya mwanzo — mada na utangulizi wa mada.",
      },
      {
        title: "Hitimisho",
        statement: "Muhtasari wa mwisho — hitimisho la insha.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu tatu za insha.",
      steps: [
        "Utangulizi — maelezo ya mwanzo.",
        "Mwili — maelezo ya kina.",
        "Hitimisho — muhtasari wa mwisho.",
      ],
      answer: "Utangulizi, mwili, hitimisho.",
    },
    commonMistakes: [
      "Kutotumia utangulizi, mwili, hitimisho",
      "Kutumia lugha isiyo sahihi",
      "Kutotambua aina ya insha",
    ],
    realLifeLink:
      "Insha ni muhimu katika mitihani na maisha — kuandika barua, ripoti, hotuba na maoni.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa insha",
      statement: "Utangulizi, mwili, hitimisho.",
    },
    {
      kind: "principle",
      title: "Lugha sahihi",
      statement: "Sentensi sahihi, viunganishi sahihi, mtiririko mzuri.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-ins-01",
      "foundation",
      "Insha ni:",
      mcq(
        [
          "maandishi ya mawazo yako",
          "hadithi ya mdomo",
          "riwaya ya Kiswahili",
          "shairi la kusomwa",
        ],
        0,
      ),
      "maandishi ya mawazo yako",
      ["Insha ni maandishi ya mawazo yako."],
    ),
    q1(
      "kckis3-b-ins-02",
      "foundation",
      "Muundo wa insha ni:",
      mcq(
        [
          "utangulizi, mwili, hitimisho",
          "mwanzo, katikati, mwisho",
          "sehemu, sehemu, sehemu",
          "maelezo, maelezo, maelezo",
        ],
        0,
      ),
      "utangulizi, mwili, hitimisho",
      ["Insha ina utangulizi, mwili, hitimisho."],
    ),
    q1(
      "kckis3-b-ins-03",
      "foundation",
      "Utangulizi ni:",
      mcq(
        [
          "maelezo ya mwanzo",
          "maelezo ya mwili",
          "maelezo ya mwisho",
          "maelezo ya kati",
        ],
        0,
      ),
      "maelezo ya mwanzo",
      ["Utangulizi ni maelezo ya mwanzo."],
    ),
    q1(
      "kckis3-b-ins-04",
      "foundation",
      "Hitimisho ni:",
      mcq(
        [
          "muhtasari wa mwisho",
          "maelezo ya mwanzo",
          "maelezo ya mwili",
          "maelezo ya kati",
        ],
        0,
      ),
      "muhtasari wa mwisho",
      ["Hitimisho ni muhtasari wa mwisho."],
    ),
    q1(
      "kckis3-b-ins-05",
      "foundation",
      "Aina za insha ni:",
      mcq(
        [
          "muhtasari, wasifu, safari, wazo, kisa",
          "riwaya, tamthilia, ushairi",
          "barua, notisi, tangazo",
          "hotuba, ripoti, barua",
        ],
        0,
      ),
      "muhtasari, wasifu, safari, wazo, kisa",
      ["Aina za insha ni muhtasari, wasifu, safari, wazo, kisa."],
    ),
    q1(
      "kckis3-b-ins-06",
      "standard",
      "Insha ya muhtasari inahitaji:",
      mcq(
        [
          "kufupisha hadithi bila kupoteza maana",
          "kuongeza hadithi",
          "kubadilisha hadithi",
          "kuandika hadithi",
        ],
        0,
      ),
      "kufupisha hadithi bila kupoteza maana",
      ["Muhtasari ni kufupisha bila kupoteza maana."],
    ),
    q1(
      "kckis3-b-ins-07",
      "standard",
      "Insha ya wasifu inahusu:",
      mcq(
        [
          "maelezo ya mtu, mahali au kitu",
          "maelezo ya safari",
          "maoni na mapendekezo",
          "hadithi ya kufikirisha",
        ],
        0,
      ),
      "maelezo ya mtu, mahali au kitu",
      ["Wasifu ni maelezo ya mtu, mahali au kitu."],
    ),
    q1(
      "kckis3-b-ins-08",
      "standard",
      "Insha ya safari inahitaji:",
      mcq(
        [
          "maelezo ya safari",
          "maelezo ya mtu",
          "maoni na mapendekezo",
          "hadithi ya kufikirisha",
        ],
        0,
      ),
      "maelezo ya safari",
      ["Safari ni maelezo ya safari — mahali, wakati, matukio."],
    ),
    bq({
      key: "kckis3-b-ins-09",
      difficulty: "standard",
      prompt: "Taja sehemu tatu za insha na kazi ya kila moja.",
      answer: text([
        "utangulizi=maelezo ya mwanzo; mwili=maelezo ya kina; hitimisho=muhtasari",
        "utangulizi, mwili, hitimisho",
      ]),
      finalAnswer:
        "Utangulizi (maelezo ya mwanzo), mwili (maelezo ya kina), hitimisho (muhtasari).",
      steps: [
        ["Taja sehemu", "Utangulizi, mwili, hitimisho.", "B1"],
        [
          "Toa kazi",
          "Utangulizi=mwanzo; mwili=kina; hitimisho=muhtasari.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-ins-10",
      "standard",
      "Insha ya wazo inahitaji:",
      mcq(
        [
          "maoni na mapendekezo",
          "maelezo ya safari",
          "maelezo ya mtu",
          "hadithi ya kufikirisha",
        ],
        0,
      ),
      "maoni na mapendekezo",
      ["Wazo ni maoni na mapendekezo."],
    ),
    q1(
      "kckis3-b-ins-11",
      "standard",
      "Insha ya kisa inahitaji:",
      mcq(
        [
          "hadithi ya kufikirisha",
          "maelezo ya safari",
          "maoni na mapendekezo",
          "maelezo ya mtu",
        ],
        0,
      ),
      "hadithi ya kufikirisha",
      ["Kisa ni hadithi ya kufikirisha."],
    ),
    q1(
      "kckis3-b-ins-12",
      "advanced",
      "Insha ya KCSE inahitaji:",
      mcq(
        [
          "idadi ya maneno, mpangilio wa tungwa, usahihi wa sarufi",
          "idadi ya maneno, mpangilio wa tungwa, usahihi wa fasihi",
          "idadi ya maneno, mpangilio wa tungwa, usahihi wa mshairi",
          "idadi ya maneno, mpangilio wa tungwa, usahihi wa riwaya",
        ],
        0,
      ),
      "idadi ya maneno, mpangilio wa tungwa, usahihi wa sarufi",
      ["Insha ya KCSE inahitaji idadi, mpangilio, usahihi wa sarufi."],
    ),
    bq({
      key: "kckis3-b-ins-13",
      difficulty: "advanced",
      prompt:
        "Tofautishe insha ya wasifu na ya safari na utofautishe na ya wazo.",
      answer: text([
        "wasifu=maelezo ya mtu; safari=maelezo ya safari; wazo=maoni na mapendekezo",
        "wasifu ni mtu, safari ni safari, wazo ni maoni",
      ]),
      finalAnswer:
        "Wasifu ni maelezo ya mtu; safari ni maelezo ya safari; wazo ni maoni.",
      steps: [
        ["Fafanua wasifu", "Maelezo ya mtu.", "B1"],
        [
          "Fafanua safari na wazo",
          "Safari=maelezo ya safari; wazo=maoni.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-ins-14",
      "foundation",
      "Mwili wa insha ni:",
      mcq(
        [
          "maelezo ya kina",
          "maelezo ya mwanzo",
          "muhtasari wa mwisho",
          "maelezo ya kati",
        ],
        0,
      ),
      "maelezo ya kina",
      ["Mwili ni maelezo ya kina."],
    ),
    q1(
      "kckis3-b-ins-15",
      "standard",
      "Insha ya barua ni:",
      mcq(
        [
          "maandishi ya kirafiki au rasmi",
          "maandishi ya hadithi",
          "maandishi ya riwaya",
          "maandishi ya shairi",
        ],
        0,
      ),
      "maandishi ya kirafiki au rasmi",
      ["Barua ni maandishi ya kirafiki au rasmi."],
    ),
    q1(
      "kckis3-b-ins-16",
      "advanced",
      "Insha ya muhtasari inahitaji:",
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
      ["Muhtasari: maneno yako, mpangilio wa awali, hakuna maoni."],
    ),
    q1(
      "kckis3-b-ins-17",
      "standard",
      "Sehemu gani ya insha inaelezea mada na utangulizi wake?",
      mcq(["utangulizi", "mwili", "hitimisho", "mwisho"], 0),
      "utangulizi",
      ["Utangulizi unaelezea mada na uvutio wake."],
    ),
    bq({
      key: "kckis3-b-ins-18",
      difficulty: "advanced",
      prompt:
        "Andika sentensi mbili za utangulizi za insha yenye mada 'Elimu'.",
      answer: text([
        "Elimu ni msingi wa maendeleo ya jamii; Elimu ni ufunguo wa mafanikio",
        "Elimu ni muhimu kwa mtu na jamii; Elimu hubadilisha maisha",
      ]),
      finalAnswer: "Mfano: 'Elimu ni msingi wa maendeleo ya jamii.'",
      steps: [
        [
          "Tunga sentensi ya kwanza",
          "Mfano 'Elimu ni msingi wa maendeleo'.",
          "B1",
        ],
        [
          "Tunga sentensi ya pili",
          "Mfano 'Elimu ni ufunguo wa mafanikio'.",
          "A1",
        ],
      ],
      notes: ["Sentensi nyingine sahihi za utangulizi zinakubalika."],
    }),
  ],
});

const baruaRipoti = makeConcept({
  slug: "barua-ripoti",
  title: "Barua na ripoti",
  summary:
    "Jifunze kuandika barua rasmi, barua ya kirafiki, notisi, tangazo, ripoti na vipeperushi kwa mpangilio sahihi.",
  lesson: {
    objectives: [
      "Tofautisha barua rasmi na ya kirafiki",
      "Kujua mpangilio wa notisi, tangazo, ripoti na vipeperushi",
      "Kuandika barua na ripoti kwa lugha rasmi",
    ],
    explanation: [
      "Barua rasmi ni barua ya kikazi au rasmi — ina anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili na salamu. Barua ya kirafiki ni barua ya kirafiki — ina anwani, tarehe, somo, mwili na salamu lakini lugha ni ya kirafiki. Notisi ni taarifa fupi — ina anwani, tarehe, somo, mwili na salamu. Tangazo ni tangazo la matangazo — ina anwani, tarehe, somo, mwili na maelezo.",
      "Ripoti ni taarifa ya matukio au utafiti — ina utangulizi, mwili, hitimisho. Ripoti ya matukio inaelezea matukio yaliyofanyika; ripoti ya utafiti inaelezea matokeo ya utafiti. Vipeperushi ni vipeperushi vya matangazo — vina anwani, tarehe, somo, mwili na maelezo.",
      "Barua rasmi inahitaji lugha rasmi — 'Nawasilisha', 'Tafadhali', 'Asante'. Barua ya kirafiki inahitaji lugha ya kirafiki — 'Habari', 'Nakutakia', 'Tafadhali'. Notisi inahitaji lugha fupi na wazi. Tangazo inahitaji lugha ya kuvutia.",
      "Ripoti inahitaji mpangilio sahihi — utangulizi (lengo), mwili (matukio au matokeo), hitimisho (mapendekezo). Ripoti ya matukio inahitaji tarehe, mahali, washiriki na matukio. Ripoti ya utafiti inahitaji lengo, mbinu, matokeo na mapendekezo.",
    ],
    keyFacts: [
      {
        title: "Barua rasmi",
        statement:
          "Anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu.",
      },
      {
        title: "Barua ya kirafiki",
        statement: "Anwani, tarehe, somo, mwili, salamu — lugha ya kirafiki.",
      },
      {
        title: "Notisi",
        statement: "Taarifa fupi — anwani, tarehe, somo, mwili, salamu.",
      },
      {
        title: "Ripoti",
        statement: "Utangulizi, mwili, hitimisho — matukio au utafiti.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu za barua rasmi.",
      steps: [
        "Anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu.",
      ],
      answer:
        "Anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu.",
    },
    commonMistakes: [
      "Kuchanganya barua rasmi na ya kirafiki",
      "Kutotumia lugha rasmi katika barua rasmi",
      "Kutotumia mpangilio sahihi katika ripoti",
    ],
    realLifeLink:
      "Barua na ripoti hutumika katika kazi na mitihani — barua za kikazi, ripoti za matukio, notisi za shule.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua rasmi",
      statement:
        "Anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu.",
    },
    {
      kind: "convention",
      title: "Muundo wa ripoti",
      statement: "Utangulizi, mwili, hitimisho.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-bar-01",
      "foundation",
      "Barua rasmi ni:",
      mcq(
        [
          "barua ya kikazi au rasmi",
          "barua ya kirafiki",
          "barua ya shuleni",
          "barua ya nyumbani",
        ],
        0,
      ),
      "barua ya kikazi au rasmi",
      ["Barua rasmi ni ya kikazi au rasmi."],
    ),
    q1(
      "kckis3-b-bar-02",
      "foundation",
      "Muundo wa barua rasmi ni:",
      mcq(
        [
          "anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu",
          "anwani, tarehe, somo, mwili, salamu",
          "somo, mwili, salamu",
          "anwani, somo, mwili",
        ],
        0,
      ),
      "anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu",
      ["Barua rasmi ina sehemu saba."],
    ),
    q1(
      "kckis3-b-bar-03",
      "foundation",
      "Barua ya kirafiki ni:",
      mcq(
        [
          "barua ya kirafiki",
          "barua ya kikazi",
          "barua ya rasmi",
          "barua ya shuleni",
        ],
        0,
      ),
      "barua ya kirafiki",
      ["Barua ya kirafiki ni ya kirafiki."],
    ),
    q1(
      "kckis3-b-bar-04",
      "foundation",
      "Notisi ni:",
      mcq(["taarifa fupi", "taarifa ndefu", "barua rasmi", "ripoti"], 0),
      "taarifa fupi",
      ["Notisi ni taarifa fupi."],
    ),
    q1(
      "kckis3-b-bar-05",
      "foundation",
      "Ripoti ni:",
      mcq(
        [
          "taarifa ya matukio au utafiti",
          "barua ya kirafiki",
          "notisi",
          "tangazo",
        ],
        0,
      ),
      "taarifa ya matukio au utafiti",
      ["Ripoti ni taarifa ya matukio au utafiti."],
    ),
    q1(
      "kckis3-b-bar-06",
      "standard",
      "Barua rasmi inahitaji:",
      mcq(
        [
          "lugha rasmi",
          "lugha ya kirafiki",
          "lugha ya kishairi",
          "lugha ya kishungi",
        ],
        0,
      ),
      "lugha rasmi",
      ["Barua rasmi inahitaji lugha rasmi."],
    ),
    q1(
      "kckis3-b-bar-07",
      "standard",
      "Ripoti ya matukio inahitaji:",
      mcq(
        [
          "tarehe, mahali, washiriki, matukio",
          "anwani, tarehe, somo, salamu",
          "utangulizi, mwili, hitimisho",
          "somo, mwili, salamu",
        ],
        0,
      ),
      "tarehe, mahali, washiriki, matukio",
      ["Ripoti ya matukio inahitaji tarehe, mahali, washiriki."],
    ),
    q1(
      "kckis3-b-bar-08",
      "standard",
      "Notisi inahitaji:",
      mcq(
        [
          "anwani, tarehe, somo, mwili, salamu",
          "anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili, salamu",
          "somo, mwili, salamu",
          "anwani, somo, mwili",
        ],
        0,
      ),
      "anwani, tarehe, somo, mwili, salamu",
      ["Notisi ina anwani, tarehe, somo, mwili, salamu."],
    ),
    bq({
      key: "kckis3-b-bar-09",
      difficulty: "standard",
      prompt: "Tofautishe barua rasmi na ya kirafiki na utofautishe na notisi.",
      answer: text([
        "rasi=lugha rasmi; kirafiki=lugha ya kirafiki; notisi=taarifa fupi",
        "rasi ni rasmi, kirafiki ni kirafiki, notisi ni fupi",
      ]),
      finalAnswer:
        "Barua rasmi ni rasmi; ya kirafiki ni kirafiki; notisi ni fupi.",
      steps: [
        ["Fafanua rasmi", "Lugha rasmi.", "B1"],
        ["Fafanua kirafiki na notisi", "Kirafiki=kirafiki; notisi=fupi.", "A1"],
      ],
    }),
    q1(
      "kckis3-b-bar-10",
      "standard",
      "Tangazo ni:",
      mcq(
        [
          "tangazo la matangazo",
          "taarifa ya matukio",
          "barua ya kirafiki",
          "notisi",
        ],
        0,
      ),
      "tangazo la matangazo",
      ["Tangazo ni tangazo la matangazo."],
    ),
    q1(
      "kckis3-b-bar-11",
      "standard",
      "Ripoti ya utafiti inahitaji:",
      mcq(
        [
          "lengo, mbinu, matokeo, mapendekezo",
          "tarehe, mahali, washiriki, matukio",
          "anwani, tarehe, somo, salamu",
          "somo, mwili, salamu",
        ],
        0,
      ),
      "lengo, mbinu, matokeo, mapendekezo",
      ["Ripoti ya utafiti inahitaji lengo, mbinu, matokeo, mapendekezo."],
    ),
    q1(
      "kckis3-b-bar-12",
      "advanced",
      "Barua rasmi inahitaji:",
      mcq(
        [
          "anwani ya mpokeaji na msisitizo",
          "anwani na somo tu",
          "somo na mwili tu",
          "anwani na tarehe tu",
        ],
        0,
      ),
      "anwani ya mpokeaji na msisitizo",
      ["Barua rasmi inahitaji anwani ya mpokeaji na msisitizo."],
    ),
    bq({
      key: "kckis3-b-bar-13",
      difficulty: "advanced",
      prompt: "Taja vipengele vitatu vya ripoti na kazi ya kila moja.",
      answer: text([
        "utangulizi=lengo; mwili=matukio/matokeo; hitimisho=mapendekezo",
        "utangulizi, mwili, hitimisho",
      ]),
      finalAnswer:
        "Utangulizi (lengo), mwili (matukio/matokeo), hitimisho (mapendekezo).",
      steps: [
        ["Taja vipengele", "Utangulizi, mwili, hitimisho.", "B1"],
        [
          "Toa kazi",
          "Utangulizi=lengo; mwili=matukio; hitimisho=mapendekezo.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-bar-14",
      "foundation",
      "Vipeperushi ni:",
      mcq(
        [
          "vipeperushi vya matangazo",
          "vipeperushi vya barua",
          "vipeperushi vya ripoti",
          "vipeperushi vya notisi",
        ],
        0,
      ),
      "vipeperushi vya matangazo",
      ["Vipeperushi ni vipeperushi vya matangazo."],
    ),
    q1(
      "kckis3-b-bar-15",
      "standard",
      "Barua ya kirafiki inahitaji:",
      mcq(
        [
          "lugha ya kirafiki",
          "lugha rasmi",
          "lugha ya kishairi",
          "lugha ya kishungi",
        ],
        0,
      ),
      "lugha ya kirafiki",
      ["Barua ya kirafiki inahitaji lugha ya kirafiki."],
    ),
    q1(
      "kckis3-b-bar-16",
      "advanced",
      "Notisi inahitaji:",
      mcq(
        [
          "lugha fupi na wazi",
          "lugha ndefu na ngumu",
          "lugha ya kirafiki",
          "lugha ya kishairi",
        ],
        0,
      ),
      "lugha fupi na wazi",
      ["Notisi inahitaji lugha fupi na wazi."],
    ),
    q1(
      "kckis3-b-bar-17",
      "standard",
      "Anwani ya mpokeaji katika barua rasmi inapaswa kuwa:",
      mcq(
        [
          "jina na cheo cha mpokeaji",
          "jina la mwandishi",
          "jina la shule",
          "jina la mji",
        ],
        0,
      ),
      "jina na cheo cha mpokeaji",
      ["Anwani ya mpokeaji ina jina na cheo."],
    ),
    bq({
      key: "kckis3-b-bar-18",
      difficulty: "advanced",
      prompt: "Andika mistari mitatu ya barua rasmi: anwani, somo na salamu.",
      answer: text([
        "Dar es Salaam; Habari za shule; Wako kwa heshima, Mwalimu",
        "Anwani: Nairobi; Somo: Mahudhurio; Salamu: Kwa heshima",
      ]),
      finalAnswer:
        "Mfano: Anwani 'Dar es Salaam', somo 'Habari za shule', salamu 'Wako kwa heshima'.",
      steps: [
        [
          "Andika anwani na somo",
          "Mfano 'Dar es Salaam' na 'Habari za shule'.",
          "B1",
        ],
        ["Andika salamu", "Mfano 'Wako kwa heshima, Mwalimu'.", "A1"],
      ],
      notes: ["Mistari nyingine sahihi ya barua rasmi zinakubalika."],
    }),
  ],
});

const hotuba = makeConcept({
  slug: "hotuba",
  title: "Hotuba",
  summary:
    "Jifunze kuandika na kutoa hotuba kwa mpangilio sahihi: utangulizi, mwili, hitimisho na lugha ya kusisimua.",
  lesson: {
    objectives: [
      "Tofautisha hotuba na maandishi mengine",
      "Kujua mpangilio wa hotuba",
      "Kutumia lugha ya kusisimua na maelezo",
    ],
    explanation: [
      "Hotuba ni hotuba ya hadhara — inatolewa kwa sauti mbele ya hadhira. Hotuba ina utangulizi (kusisimua hadhira), mwili (maelezo ya mada) na hitimisho (muhtasari na ombi). Lugha ya hotuba ni ya kusisimua — hutumia 'Ndugu...', 'Wageni...', 'Asante...'.",
      "Hotuba inahitaji mpangilio sahihi: utangulizi (kutambulisha mada na kusisimua hadhira), mwili (maelezo ya mada kwa mpangilio), hitimisho (muhtasari na ombi). Hotuba inahitaji viunganishi vya mpangilio — 'kwanza', 'pili', 'hatimaye'.",
      "Lugha ya hotuba ni ya kusisimua — hutumia maneno ya kusisimua ('Wageni wapendwa', 'Ndugu zangu'), maneno ya kusikitisha ('Pole', 'Pole sana'), na maneno ya kushangaza ('Je!', 'Aisee!'). Hotuba inahitaji sauti ya kujitokeza — sauti, mwendo, msamiati.",
      "Hotuba ya KCSE inahitaji kuzingatia idadi ya maneno, mpangilio wa tungwa, usahihi wa sarufi, na lugha ya kusisimua. Hotuba inahitaji kutambulisha mada, kutoa maelezo, na kutoa hitimisho.",
    ],
    keyFacts: [
      {
        title: "Hotuba",
        statement: "Hotuba ya hadhara — inatolewa kwa sauti.",
      },
      {
        title: "Muundo wa hotuba",
        statement: "Utangulizi, mwili, hitimisho.",
      },
      {
        title: "Lugha ya hotuba",
        statement: "Ya kusisimua — 'Wageni', 'Ndugu', 'Asante'.",
      },
      {
        title: "Viunganishi",
        statement: "'kwanza', 'pili', 'hatimaye' — mpangilio.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu za hotuba.",
      steps: [
        "Utangulizi — kusisimua hadhira.",
        "Mwili — maelezo ya mada.",
        "Hitimisho — muhtasari na ombi.",
      ],
      answer: "Utangulizi, mwili, hitimisho.",
    },
    commonMistakes: [
      "Kutotumia lugha ya kusisimua",
      "Kutotumia mpangilio sahihi",
      "Kutotambulisha mada",
    ],
    realLifeLink:
      "Hotuba hutumika katika mikutano, sherehe, matukio ya shule — hotuba ya mwalimu, hotuba ya mkuu wa shule.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa hotuba",
      statement: "Utangulizi, mwili, hitimisho.",
    },
    {
      kind: "principle",
      title: "Lugha ya kusisimua",
      statement: "Maneno ya kusisimua, kusikitisha, kushangaza.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-hot-01",
      "foundation",
      "Hotuba ni:",
      mcq(["hotuba ya hadhara", "barua ya rasmi", "riwaya", "shairi"], 0),
      "hotuba ya hadhara",
      ["Hotuba ni hotuba ya hadhara."],
    ),
    q1(
      "kckis3-b-hot-02",
      "foundation",
      "Muundo wa hotuba ni:",
      mcq(
        [
          "utangulizi, mwili, hitimisho",
          "mwanzo, katikati, mwisho",
          "sehemu, sehemu, sehemu",
          "maelezo, maelezo, maelezo",
        ],
        0,
      ),
      "utangulizi, mwili, hitimisho",
      ["Hotuba ina utangulizi, mwili, hitimisho."],
    ),
    q1(
      "kckis3-b-hot-03",
      "foundation",
      "Utangulizi wa hotuba ni:",
      mcq(
        [
          "kusisimua hadhira",
          "maelezo ya mwili",
          "muhtasari wa mwisho",
          "maelezo ya kati",
        ],
        0,
      ),
      "kusisimua hadhira",
      ["Utangulizi ni kusisimua hadhira."],
    ),
    q1(
      "kckis3-b-hot-04",
      "foundation",
      "Hitimisho wa hotuba ni:",
      mcq(
        [
          "muhtasari na ombi",
          "maelezo ya mwanzo",
          "maelezo ya mwili",
          "maelezo ya kati",
        ],
        0,
      ),
      "muhtasari na ombi",
      ["Hitimisho ni muhtasari na ombi."],
    ),
    q1(
      "kckis3-b-hot-05",
      "foundation",
      "Lugha ya hotuba ni:",
      mcq(["ya kusisimua", "ya kirafiki", "ya rasmi", "ya kishairi"], 0),
      "ya kusisimua",
      ["Lugha ya hotuba ni ya kusisimua."],
    ),
    q1(
      "kckis3-b-hot-06",
      "standard",
      "Maneno ya kusisimua ni:",
      mcq(
        [
          "Wageni, Ndugu, Asante",
          "Habari, Nakutakia, Tafadhali",
          "Pole, Pole sana, Aisee",
          "Kweli, Kweli, Kweli",
        ],
        0,
      ),
      "Wageni, Ndugu, Asante",
      ["'Wageni', 'Ndugu', 'Asante' ni kusisimua."],
    ),
    q1(
      "kckis3-b-hot-07",
      "standard",
      "Viunganishi vya mpangilio ni:",
      mcq(
        [
          "kwanza, pili, hatimaye",
          "na, au, lakini",
          "kwa, ili, kwa sababu",
          "ingawa, popote, hata",
        ],
        0,
      ),
      "kwanza, pili, hatimaye",
      ["'Kwanza', 'pili', 'hatimaye' ni mpangilio."],
    ),
    q1(
      "kckis3-b-hot-08",
      "standard",
      "Hotuba inahitaji:",
      mcq(
        [
          "sauti, mwendo, msamiati",
          "maneno, sentensi, vifungu",
          "kusoma, kuandika, kuzungumza",
          "mwanzo, katikati, mwisho",
        ],
        0,
      ),
      "sauti, mwendo, msamiati",
      ["Hotuba inahitaji sauti, mwendo, msamiati."],
    ),
    bq({
      key: "kckis3-b-hot-09",
      difficulty: "standard",
      prompt: "Taja sehemu za hotuba na kazi ya kila moja.",
      answer: text([
        "utangulizi=kusisimua; mwili=maelezo; hitimisho=muhtasari+ombi",
        "utangulizi, mwili, hitimisho",
      ]),
      finalAnswer:
        "Utangulizi (kusisimua), mwili (maelezo), hitimisho (muhtasari+ombi).",
      steps: [
        ["Taja sehemu", "Utangulizi, mwili, hitimisho.", "B1"],
        [
          "Toa kazi",
          "Utangulizi=kusisimua; mwili=maelezo; hitimisho=muhtasari.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-hot-10",
      "standard",
      "Maneno ya kusikitisha ni:",
      mcq(
        [
          "Pole, Pole sana, Aisee",
          "Wageni, Ndugu, Asante",
          "Habari, Nakutakia, Tafadhali",
          "Kweli, Kweli, Kweli",
        ],
        0,
      ),
      "Pole, Pole sana, Aisee",
      ["'Pole', 'Pole sana', 'Aisee' ni kusikitisha."],
    ),
    q1(
      "kckis3-b-hot-11",
      "standard",
      "Hotuba ya KCSE inahitaji:",
      mcq(
        [
          "idadi ya maneno, mpangilio, usahihi, lugha ya kusisimua",
          "idadi ya maneno, mpangilio, usahihi, lugha ya kirafiki",
          "idadi ya maneno, mpangilio, usahihi, lugha ya rasmi",
          "idadi ya maneno, mpangilio, usahihi, lugha ya kishairi",
        ],
        0,
      ),
      "idadi ya maneno, mpangilio, usahihi, lugha ya kusisimua",
      ["Hotuba ya KCSE inahitaji idadi, mpangilio, usahihi, kusisimua."],
    ),
    q1(
      "kckis3-b-hot-12",
      "advanced",
      "Hotuba inahitaji kutambulisha:",
      mcq(
        [
          "mada na kutoa maelezo",
          "anwani na tarehe",
          "wahusika na mandhari",
          "vina na mizani",
        ],
        0,
      ),
      "mada na kutoa maelezo",
      ["Hotuba inahitaji kutambulisha mada na kutoa maelezo."],
    ),
    bq({
      key: "kckis3-b-hot-13",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya hotuba na barua rasmi.",
      answer: text([
        "hotuba=inatumwa kwa sauti mbele ya hadhira; barua=maandishi ya rasmi",
        "hotuba ni sauti, barua ni maandishi",
      ]),
      finalAnswer:
        "Hotuba ni sauti mbele ya hadhira; barua rasmi ni maandishi.",
      steps: [
        ["Fafanua hotuba", "Sauti mbele ya hadhira.", "B1"],
        ["Fafanua barua", "Maandishi ya rasmi.", "A1"],
      ],
    }),
    q1(
      "kckis3-b-hot-14",
      "foundation",
      "Mwili wa hotuba ni:",
      mcq(
        [
          "maelezo ya mada",
          "maelezo ya mwanzo",
          "muhtasari wa mwisho",
          "maelezo ya kati",
        ],
        0,
      ),
      "maelezo ya mada",
      ["Mwili ni maelezo ya mada."],
    ),
    q1(
      "kckis3-b-hot-15",
      "standard",
      "Hotuba inahitaji:",
      mcq(
        [
          "kutambulisha mada na kutoa maelezo",
          "kutambulisha anwani na tarehe",
          "kutambulisha wahusika na mandhari",
          "kutambulisha vina na mizani",
        ],
        0,
      ),
      "kutambulisha mada na kutoa maelezo",
      ["Hotuba inahitaji kutambulisha mada na maelezo."],
    ),
    q1(
      "kckis3-b-hot-16",
      "advanced",
      "Hotuba ya KCSE inahitaji:",
      mcq(
        [
          "lugha ya kusisimua na mpangilio",
          "lugha ya kirafiki na mpangilio",
          "lugha rasmi na mpangilio",
          "lugha ya kishairi na mpangilio",
        ],
        0,
      ),
      "lugha ya kusisimua na mpangilio",
      ["Hotuba ya KCSE inahitaji kusisimua na mpangilio."],
    ),
    q1(
      "kckis3-b-hot-17",
      "standard",
      "Sauti ya hotuba inapaswa kuwa:",
      mcq(
        [
          "ya kujishughulisha na hadhira",
          "ya kusoma tu",
          "ya kuandika tu",
          "ya kutulia tu",
        ],
        0,
      ),
      "ya kujishughulisha na hadhira",
      ["Sauti ya hotuba inajishughulisha na hadhira."],
    ),
    bq({
      key: "kckis3-b-hot-18",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi moja ya kusisimua na moja ya hitimisho kwa hotuba.",
      answer: text([
        "Wageni wapendwa; Asante kwa makini yenu",
        "Ndugu zangu; Nakutakia mema",
      ]),
      finalAnswer:
        "Mfano: 'Wageni wapendwa' (kusisimua) na 'Asante kwa makini yenu' (hitimisho).",
      steps: [
        ["Tunga sentensi ya kusisimua", "Mfano 'Wageni wapendwa'.", "B1"],
        [
          "Tunga sentensi ya hitimisho",
          "Mfano 'Asante kwa makini yenu'.",
          "A1",
        ],
      ],
      notes: ["Sentensi nyingine za hotuba sahihi zinakubalika."],
    }),
  ],
});

const tamthiliaNaUshairi = makeConcept({
  slug: "tamthilia-na-ushairi",
  title: "Tamthilia na ushairi",
  summary:
    "Jifunze kuandika tamthilia na ushairi: wahusika, matukio, mazungumzo, mapambo, mshororo, kifungu na vina.",
  lesson: {
    objectives: [
      "Tofautisha tamthilia na ushairi",
      "Kujua vipengele vya tamthilia na ushairi",
      "Kuandika tamthilia na ushairi kwa usahihi",
    ],
    explanation: [
      "Tamthilia ni kazi ya sanaa inayochezwa kwa uhai — ina wahusika, matukio, mazungumzo, mapambo na uigizaji. Tamthilia ya kuandika inahitaji kuzingatia wahusika (watu wanaocheza), matukio (vituko), mazungumzo (maongezi), mapambo (nguo, mapambo ya jukwaa) na uigizaji (michezo ya tamthilia).",
      "Ushairi ni shairi — ina mshororo (mstari), kifungu (kikundi cha mishororo), vina (silabi zinazorudiwa), sifa (pigo, msamiati, mafumbo) na aina (utendi, tenzi, nyimbo). Ushairi wa kuandika inahitaji kuzingatia mpangilio wa silabi, vina na sifa.",
      "Tamthilia maarufu za Kiswahili ni 'Kinjeketile' ya Ebrahim Hussein, 'Jogoo Kijijini' ya Ebrahim Hussein, 'Nguzo Mama' ya Penina Mhando, 'Kilio Chetu' ya Medical Aid Foundation. Ushairi maarufu wa Kiswahili ni 'Ngoma' ya Shaaban Robert, 'Utendi wa Inkishafi' ya Shaaban Robert, 'Diwani ya Malenga Mpya', 'Diwani ya Wasakatonge'.",
      "Tamthilia na ushairi hutumiwa kufundisha na kufurahisha — tamthilia inahusu mambo ya kijamii, ushairi inahusu hisia na utamaduni. Uchambuzi wa tamthilia unahitaji kutambua wahusika, matukio, mazungumzo na mapambo; uchambuzi wa ushairi unahitaji kutambua mishororo, vifungu, vina na sifa.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement: "Wahusika, matukio, mazungumzo, mapambo, uigizaji.",
      },
      {
        title: "Ushairi",
        statement: "Mshororo, kifungu, vina, sifa, aina.",
      },
      {
        title: "Tamthilia maarufu",
        statement: "Kinjeketile, Jogoo Kijijini, Nguzo Mama, Kilio Chetu.",
      },
      {
        title: "Ushairi maarufu",
        statement: "Ngoma, Utendi wa Inkishafi, Diwani ya Malenga Mpya.",
      },
    ],
    workedExample: {
      problem: "Tofautisha tamthilia na ushairi.",
      steps: [
        "Tamthilia ni igizo — wahusika, matukio, mazungumzo.",
        "Ushairi ni shairi — mshororo, kifungu, vina.",
      ],
      answer: "Tamthilia = igizo; ushairi = shairi.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na ushairi",
      "Kusahau vipengele vya tamthilia",
      "Kusahau vipengele vya ushairi",
    ],
    realLifeLink:
      "Tamthilia na ushairi hutumika katika sherehe, matukio ya shule na utamaduni — ni sehemu ya fasihi ya Kiswahili.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Kazi ya sanaa inayochezwa — wahusika, matukio, mazungumzo, mapambo.",
    },
    {
      kind: "definition",
      title: "Ushairi",
      statement: "Shairi — mshororo, kifungu, vina, sifa.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-tam-01",
      "foundation",
      "Tamthilia ni:",
      mcq(
        [
          "kazi ya sanaa inayochezwa",
          "hadithi ndefu ya maandishi",
          "shairi la kusomwa",
          "hadithi fupi ya mdomo",
        ],
        0,
      ),
      "kazi ya sanaa inayochezwa",
      ["Tamthilia ni igizo."],
    ),
    q1(
      "kckis3-b-tam-02",
      "foundation",
      "Ushairi ni:",
      mcq(["shairi", "igizo", "riwaya", "hadithi"], 0),
      "shairi",
      ["Ushairi ni shairi."],
    ),
    q1(
      "kckis3-b-tam-03",
      "foundation",
      "Vipengele vya tamthilia ni:",
      mcq(
        [
          "wahusika, matukio, mazungumzo, mapambo, uigizaji",
          "mshororo, kifungu, vina, sifa",
          "utangulizi, mwili, hitimisho",
          "anwani, tarehe, somo, salamu",
        ],
        0,
      ),
      "wahusika, matukio, mazungumzo, mapambo, uigizaji",
      ["Tamthilia ina wahusika, matukio, mazungumzo, mapambo."],
    ),
    q1(
      "kckis3-b-tam-04",
      "foundation",
      "Vipengele vya ushairi ni:",
      mcq(
        [
          "mshororo, kifungu, vina, sifa",
          "wahusika, matukio, mazungumzo, mapambo",
          "utangulizi, mwili, hitimisho",
          "anwani, tarehe, somo, salamu",
        ],
        0,
      ),
      "mshororo, kifungu, vina, sifa",
      ["Ushairi ina mshororo, kifungu, vina, sifa."],
    ),
    q1(
      "kckis3-b-tam-05",
      "foundation",
      "Tamthilia 'Kinjeketile' ni ya:",
      mcq(
        ["Ebrahim Hussein", "Shaaban Robert", "Penina Mhando", "John Ruganda"],
        0,
      ),
      "Ebrahim Hussein",
      ["'Kinjeketile' ni ya Ebrahim Hussein."],
    ),
    q1(
      "kckis3-b-tam-06",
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
    q1(
      "kckis3-b-tam-07",
      "standard",
      "Mapambo ni:",
      mcq(
        [
          "nguo na mapambo ya jukwaa",
          "wahusika wa tamthilia",
          "matukio ya tamthilia",
          "mazungumzo ya tamthilia",
        ],
        0,
      ),
      "nguo na mapambo ya jukwaa",
      ["Mapambo ni nguo na mapambo ya jukwaa."],
    ),
    q1(
      "kckis3-b-tam-08",
      "standard",
      "Sifa za ushairi ni:",
      mcq(
        [
          "pigo, msamiati, mafumbo, vina, mizani",
          "wahusika, matukio, mazungumzo",
          "utangulizi, mwili, hitimisho",
          "anwani, tarehe, somo, salamu",
        ],
        0,
      ),
      "pigo, msamiati, mafumbo, vina, mizani",
      ["Sifa za ushairi ni pigo, msamiati, mafumbo, vina, mizani."],
    ),
    bq({
      key: "kckis3-b-tam-09",
      difficulty: "standard",
      prompt: "Taja vipengele vitatu vya tamthilia na vitatu vya ushairi.",
      answer: text([
        "tamthilia: wahusika, matukio, mazungumzo; ushairi: mshororo, kifungu, vina",
        "wahusika, matukio, mazungumzo; mshororo, kifungu, vina",
      ]),
      finalAnswer:
        "Tamthilia: wahusika, matukio, mazungumzo; ushairi: mshororo, kifungu, vina.",
      steps: [
        [
          "Taja vipengele vya tamthilia",
          "Wahusika, matukio, mazungumzo.",
          "B1",
        ],
        ["Taja vipengele vya ushairi", "Mshororo, kifungu, vina.", "A1"],
      ],
    }),
    q1(
      "kckis3-b-tam-10",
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
      "kckis3-b-tam-11",
      "standard",
      "Uigizaji ni:",
      mcq(
        [
          "michezo ya tamthilia",
          "maelezo ya tamthilia",
          "wahusika wa tamthilia",
          "matukio ya tamthilia",
        ],
        0,
      ),
      "michezo ya tamthilia",
      ["Uigizaji ni michezo ya tamthilia."],
    ),
    q1(
      "kckis3-b-tam-12",
      "advanced",
      "Tamthilia 'Jogoo Kijijini' ni ya:",
      mcq(
        ["Ebrahim Hussein", "Shaaban Robert", "Penina Mhando", "John Ruganda"],
        0,
      ),
      "Ebrahim Hussein",
      ["'Jogoo Kijijini' ni ya Ebrahim Hussein."],
    ),
    bq({
      key: "kckis3-b-tam-13",
      difficulty: "advanced",
      prompt:
        "Eleza tofauti kati ya tamthilia na ushairi na utofautishe na riwaya.",
      answer: text([
        "tamthilia=igizo; ushairi=shairi; riwaya=hadithi ndefu",
        "tamthilia ni igizo, ushairi ni shairi, riwaya ni hadithi",
      ]),
      finalAnswer:
        "Tamthilia ni igizo; ushairi ni shairi; riwaya ni hadithi ndefu.",
      steps: [
        ["Fafanua tamthilia", "Igizo.", "B1"],
        ["Fafanua ushairi na riwaya", "Ushairi=shairi; riwaya=hadithi.", "A1"],
      ],
    }),
    q1(
      "kckis3-b-tam-14",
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
      ["Kifungu ni kikundi cha mishororo."],
    ),
    q1(
      "kckis3-b-tam-15",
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
      "kckis3-b-tam-16",
      "advanced",
      "Tamthilia na ushairi hutumika:",
      mcq(
        [
          "kufundisha na kufurahisha",
          "kufundisha tu",
          "kufurahisha tu",
          "kuhifadhi tu",
        ],
        0,
      ),
      "kufundisha na kufurahisha",
      ["Tamthilia na ushairi hutumika kufundisha na kufurahisha."],
    ),
    q1(
      "kckis3-b-tam-17",
      "standard",
      "Mazungumzo katika tamthilia ni:",
      mcq(
        [
          "maongezi ya wahusika",
          "maelezo ya mwandishi",
          "maelezo ya jukwaa",
          "maelezo ya hadhira",
        ],
        0,
      ),
      "maongezi ya wahusika",
      ["Mazungumzo ni maongezi ya wahusika."],
    ),
    bq({
      key: "kckis3-b-tam-18",
      difficulty: "advanced",
      prompt: "Taja vipengele vitatu vya tamthilia na utoe mfano wa kila moja.",
      answer: text([
        "wahusika=mtoto; matukio=arusi; mazungumzo=mazungumzo ya wahusika",
        "wahusika, matukio, mazungumzo",
      ]),
      finalAnswer:
        "Wahusika (mtoto), matukio (arusi), mazungumzo (mazungumzo ya wahusika).",
      steps: [
        ["Taja vipengele", "Wahusika, matukio, mazungumzo.", "B1"],
        ["Toa mifano", "Mtoto, arusi, mazungumzo ya wahusika.", "A1"],
      ],
    }),
  ],
});

const riwayaZaKiswahili = makeConcept({
  slug: "riwaya-za-kiswahili",
  title: "Riwaya za Kiswahili",
  summary:
    "Changanua riwaya za Kiswahili: sifa, wahusika, mandhari, mtiririko, maudhui na mtindo.",
  lesson: {
    objectives: [
      "Tofautisha riwaya na tamthilia",
      "Kujua sifa za riwaya",
      "Kuchanganua riwaya kwa wahusika, mandhari, mtiririko, maudhui, mtindo",
    ],
    explanation: [
      "Riwaya ni hadithi ndefu ya maandishi — ina wahusika (watu wakuu na wasaidizi), mandhari (mahali na wakati), mtiririko (mpangilio wa matukio: mwanzo, katikati, mwisho), maudhui (mafundisho na mada) na mtindo (lugha na msamiati).",
      "Riwaya za Kiswahili ni 'Utoto katika Pasuni' ya Shaaban Robert (riwaya ya kwanza ya Kiswahili), 'Kusadikika Kwamba Nini' ya Gabriel Ruhumbika, 'Ngome ya Mianzi' ya M.M. Mulokozi, 'Nuru ya Bhoke' ya Shabani Kajala Wambura, 'Mwisho wa Upenzi' ya Shafi Adam Shafi, 'Kufikirika' ya Shaaban Robert.",
      "Riwaya ya karne ya 20 inazungumzia maisha ya kienyeji, mapenzi, malezi, jamii na utamaduni. Riwaya ya karne ya 21 inazungumzia mambo ya kisasa — elimu, teknolojia, ujamaa na ustaarabu.",
      "Uchambuzi wa riwaya unahitaji kutambua wahusika wakuu, mandhari, mtiririko, maudhui na mtindo. Riwaya hutumiwa kufundisha na kufurahisha — inahifadhi historia na utamaduni.",
    ],
    keyFacts: [
      {
        title: "Riwaya",
        statement:
          "Hadithi ndefu: wahusika, mandhari, mtiririko, maudhui, mtindo.",
      },
      {
        title: "Wahusika",
        statement: "Watu wakuu na wasaidizi.",
      },
      {
        title: "Mandhari",
        statement: "Mahali na wakati wa hadithi.",
      },
      {
        title: "Mtiririko",
        statement: "Mpangilio wa matukio: mwanzo, katikati, mwisho.",
      },
    ],
    workedExample: {
      problem: "Taja sifa za riwaya.",
      steps: ["Wahusika, mandhari, mtiririko, maudhui, mtindo."],
      answer: "Wahusika, mandhari, mtiririko, maudhui, mtindo.",
    },
    commonMistakes: [
      "Kuchanganya riwaya na tamthilia",
      "Kusahau wahusika na mandhari",
      "Kuchanganya riwaya za Kiswahili na za kigeni",
    ],
    realLifeLink:
      "Riwaya hutumika katika mitihani na maisha — kusoma riwaya, kuandika riwaya, na uchambuzi wa riwaya.",
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Hadithi ndefu ya maandishi yenye wahusika, mandhari, mtiririko, maudhui, mtindo.",
    },
    {
      kind: "definition",
      title: "Mandhari",
      statement: "Mahali na wakati wa hadithi.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-riw-01",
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
      ["Riwaya ni hadithi ndefu."],
    ),
    q1(
      "kckis3-b-riw-02",
      "foundation",
      "Sifa za riwaya ni:",
      mcq(
        [
          "wahusika, mandhari, mtiririko, maudhui, mtindo",
          "wahusika, matukio, mazungumzo, mapambo",
          "mshororo, kifungu, vina, sifa",
          "utangulizi, mwili, hitimisho",
        ],
        0,
      ),
      "wahusika, mandhari, mtiririko, maudhui, mtindo",
      ["Riwaya ina wahusika, mandhari, mtiririko, maudhui, mtindo."],
    ),
    q1(
      "kckis3-b-riw-03",
      "foundation",
      "Wahusika ni:",
      mcq(
        [
          "watu wakuu na wasaidizi",
          "matukio ya hadithi",
          "mahali pa hadithi",
          "wakati wa hadithi",
        ],
        0,
      ),
      "watu wakuu na wasaidizi",
      ["Wahusika ni watu wakuu na wasaidizi."],
    ),
    q1(
      "kckis3-b-riw-04",
      "foundation",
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
      ["Mandhari ni mahali na wakati."],
    ),
    q1(
      "kckis3-b-riw-05",
      "foundation",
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
      ["Mtiririko ni mpangilio wa matukio."],
    ),
    q1(
      "kckis3-b-riw-06",
      "standard",
      "Riwaya 'Utoto katika Pasuni' ni ya:",
      mcq(
        [
          "Shaaban Robert",
          "Ebrahim Hussein",
          "Gabriel Ruhumbika",
          "M.M. Mulokozi",
        ],
        0,
      ),
      "Shaaban Robert",
      ["'Utoto katika Pasuni' ni ya Shaaban Robert."],
    ),
    q1(
      "kckis3-b-riw-07",
      "standard",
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
    q1(
      "kckis3-b-riw-08",
      "standard",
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
      ["Maudhui ni mafundisho na mada."],
    ),
    bq({
      key: "kckis3-b-riw-09",
      difficulty: "standard",
      prompt: "Taja sifa tano za riwaya na utoe mfano wa kila moja.",
      answer: text([
        "wahusika=mtoto; mandhari=nyumbani; mtiririko=mwanzo-katikati-mwisho; maudhui=malezi; mtindo=lugha",
        "wahusika, mandhari, mtiririko, maudhui, mtindo",
      ]),
      finalAnswer: "Wahusika, mandhari, mtiririko, maudhui, mtindo.",
      steps: [
        ["Taja sifa", "Wahusika, mandhari, mtiririko, maudhui, mtindo.", "B1"],
        [
          "Toa mifano",
          "Mtoto, nyumbani, mwanzo-katikati-mwisho, malezi, lugha.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-riw-10",
      "standard",
      "Mtindo ni:",
      mcq(
        [
          "lugha na msamiati wa hadithi",
          "wahusika wa hadithi",
          "mahali pa hadithi",
          "wakati wa hadithi",
        ],
        0,
      ),
      "lugha na msamiati wa hadithi",
      ["Mtindo ni lugha na msamiati."],
    ),
    q1(
      "kckis3-b-riw-11",
      "standard",
      "Riwaya 'Ngome ya Mianzi' ni ya:",
      mcq(
        [
          "M.M. Mulokozi",
          "Shaaban Robert",
          "Gabriel Ruhumbika",
          "Ebrahim Hussein",
        ],
        0,
      ),
      "M.M. Mulokozi",
      ["'Ngome ya Mianzi' ni ya M.M. Mulokozi."],
    ),
    q1(
      "kckis3-b-riw-12",
      "advanced",
      "Riwaya 'Nuru ya Bhoke' ni ya:",
      mcq(
        [
          "Shabani Kajala Wambura",
          "Shaaban Robert",
          "M.M. Mulokozi",
          "Gabriel Ruhumbika",
        ],
        0,
      ),
      "Shabani Kajala Wambura",
      ["'Nuru ya Bhoke' ni ya Shabani Kajala Wambura."],
    ),
    bq({
      key: "kckis3-b-riw-13",
      difficulty: "advanced",
      prompt: "Tofautishe riwaya na tamthilia na utofautishe na hadithi fupi.",
      answer: text([
        "riwaya=hadithi ndefu ya maandishi; tamthilia=igizo; hadithi fupi=fupi",
        "riwaya ni ndefu, tamthilia ni igizo, hadithi fupi ni fupi",
      ]),
      finalAnswer:
        "Riwaya ni hadithi ndefu; tamthilia ni igizo; hadithi fupi ni fupi.",
      steps: [
        ["Fafanua riwaya", "Hadithi ndefu ya maandishi.", "B1"],
        [
          "Fafanua tamthilia na hadithi fupi",
          "Tamthilia=igizo; hadithi fupi=fupi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-riw-14",
      "foundation",
      "Riwaya 'Mwisho wa Upenzi' ni ya:",
      mcq(
        [
          "Shafi Adam Shafi",
          "Shaaban Robert",
          "Gabriel Ruhumbika",
          "M.M. Mulokozi",
        ],
        0,
      ),
      "Shafi Adam Shafi",
      ["'Mwisho wa Upenzi' ni ya Shafi Adam Shafi."],
    ),
    q1(
      "kckis3-b-riw-15",
      "standard",
      "Riwaya ya karne ya 20 inazungumzia:",
      mcq(
        [
          "maisha ya kienyeji, mapenzi, malezi, jamii",
          "maisha ya kisasa tu",
          "maisha ya kigeni tu",
          "maisha ya zamani tu",
        ],
        0,
      ),
      "maisha ya kienyeji, mapenzi, malezi, jamii",
      ["Riwaya ya karne ya 20 inazungumzia maisha ya kienyeji."],
    ),
    q1(
      "kckis3-b-riw-16",
      "advanced",
      "Uchambuzi wa riwaya unahitaji:",
      mcq(
        [
          "wahusika, mandhari, mtiririko, maudhui, mtindo",
          "wahusika, matukio, mazungumzo, mapambo",
          "mshororo, kifungu, vina, sifa",
          "utangulizi, mwili, hitimisho",
        ],
        0,
      ),
      "wahusika, mandhari, mtiririko, maudhui, mtindo",
      ["Uchambuzi wa riwaya unahitaji vitano vya juu."],
    ),
    q1(
      "kckis3-b-riw-17",
      "foundation",
      "Riwaya ya kwanza ya Kiswahili ni:",
      mcq(
        [
          "Utoto katika Pasuni",
          "Kusadikika Kwamba Nini",
          "Ngome ya Mianzi",
          "Nuru ya Bhoke",
        ],
        0,
      ),
      "Utoto katika Pasuni",
      ["'Utoto katika Pasuni' ni riwaya ya kwanza ya Kiswahili."],
    ),
    bq({
      key: "kckis3-b-riw-18",
      difficulty: "advanced",
      prompt: "Eleza sifa ya mtindo katika riwaya.",
      answer: text([
        "mtindo ni lugha na msamiati wa hadithi — hutofautiana na riwaya nyingine",
        "mtindo ni lugha na msamiati wa riwaya",
      ]),
      finalAnswer:
        "Mtindo ni lugha na msamiati wa hadithi — hutofautiana na riwaya nyingine.",
      steps: [
        ["Fafanua mtindo", "Lugha na msamiati wa hadithi.", "B1"],
        ["Toa sifa", "Hutofautiana na riwaya nyingine.", "A1"],
      ],
    }),
  ],
});

const fasihiSimulizi = makeConcept({
  slug: "fasihi-simulizi-za-kisasa",
  title: "Fasihi simulizi",
  summary:
    "Changanua fasihi simulizi: semi, miliva, nyimbo, vigano, sifi na nyimbo za jadi.",
  lesson: {
    objectives: [
      "Tofautisha semi, miliva, nyimbo, vigano, sifi",
      "Kujua sifa za kila kipengele",
      "Kutoa mifano sahihi",
    ],
    explanation: [
      "Fasihi simulizi ni hadithi, semi, methali, vitendawili, ngano, miliva, tondo, nyimbo, vigano, sifi na nyimbo za jadi zinazotumika mdomoni. Semi ni hadithi fupi za mdomo — 'semi ya Mfalme', 'semi ya mgeni'. Miliva ni vitendawili vinavyorudiwa katika sherehe — 'lipuli likala, likamwa na mti'. Nyimbo ni mashairi yanayoiimbwa — nyimbo za harusi, za kazi, za mapumziko.",
      "Vigano ni hadithi za kufikirisha — 'Ngano ya Chura', 'Ngano ya Fisi na Sungura'. Sifi ni semi za hekima — 'Sifi ya Mfalme', 'Sifi ya Mzee'. Nyimbo za jadi ni nyimbo za jadi — nyimbo za harusi, za kazi, za mapumziko, za sherehe.",
      "Fasihi simulizi hutumika kufundisha, kufurahisha na kuhifadhi utamaduni. Semi na hadithi hufundisha maadili; methali hufundisha hekima; vitendawili hufundisha kufikiri; nyimbo hufundisha historia na hisia.",
      "Kila kipengele kina sifa yake: semi ni hadithi fupi, miliva ni vitendawili vya sherehe, nyimbo ni mashairi ya kuimbwa, vigano ni hadithi za kufikirisha, sifi ni semi za hekima, nyimbo za jadi ni nyimbo za jadi.",
    ],
    keyFacts: [
      {
        title: "Semi",
        statement: "Hadithi fupi za mdomo.",
      },
      {
        title: "Miliva",
        statement: "Vitendawili vya sherehe.",
      },
      {
        title: "Nyimbo",
        statement: "Mashairi yanayoiimbwa.",
      },
      {
        title: "Vigano",
        statement: "Hadithi za kufikirisha.",
      },
    ],
    workedExample: {
      problem: "Tofautisha semi na miliva.",
      steps: [
        "Semi ni hadithi fupi za mdomo.",
        "Miliva ni vitendawili vya sherehe.",
      ],
      answer: "Semi = hadithi; miliva = vitendawili.",
    },
    commonMistakes: [
      "Kuchanganya semi na miliva",
      "Kusahau vigano na sifi",
      "Kuchanganya nyimbo na ushairi",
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
      title: "Miliva",
      statement: "Vitendawili vya sherehe.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-fas-01",
      "foundation",
      "Semi ni:",
      mcq(
        [
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
          "hadithi za kufikirisha",
        ],
        0,
      ),
      "hadithi fupi za mdomo",
      ["Semi ni hadithi fupi."],
    ),
    q1(
      "kckis3-b-fas-02",
      "foundation",
      "Miliva ni:",
      mcq(
        [
          "vitendawili vya sherehe",
          "hadithi fupi za mdomo",
          "mashairi ya kuimbwa",
          "hadithi za kufikirisha",
        ],
        0,
      ),
      "vitendawili vya sherehe",
      ["Miliva ni vitendawili vya sherehe."],
    ),
    q1(
      "kckis3-b-fas-03",
      "foundation",
      "Nyimbo ni:",
      mcq(
        [
          "mashairi yanayoiimbwa",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "hadithi za kufikirisha",
        ],
        0,
      ),
      "mashairi yanayoiimbwa",
      ["Nyimbo ni mashairi yanayoiimbwa."],
    ),
    q1(
      "kckis3-b-fas-04",
      "foundation",
      "Vigano ni:",
      mcq(
        [
          "hadithi za kufikirisha",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "hadithi za kufikirisha",
      ["Vigano ni hadithi za kufikirisha."],
    ),
    q1(
      "kckis3-b-fas-05",
      "foundation",
      "Sifi ni:",
      mcq(
        [
          "semi za hekima",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "semi za hekima",
      ["Sifi ni semi za hekima."],
    ),
    q1(
      "kckis3-b-fas-06",
      "standard",
      "Nyimbo za jadi ni:",
      mcq(
        [
          "nyimbo za harusi, za kazi, za mapumziko",
          "nyimbo za kisasa tu",
          "nyimbo za kigeni tu",
          "nyimbo za zamani tu",
        ],
        0,
      ),
      "nyimbo za harusi, za kazi, za mapumziko",
      ["Nyimbo za jadi ni harusi, kazi, mapumziko."],
    ),
    q1(
      "kckis3-b-fas-07",
      "standard",
      "Vigano 'Ngano ya Chura' ni:",
      mcq(
        [
          "hadithi ya kufikirisha",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "hadithi ya kufikirisha",
      ["'Ngano ya Chura' ni hadithi ya kufikirisha."],
    ),
    q1(
      "kckis3-b-fas-08",
      "standard",
      "Sifi ni:",
      mcq(
        [
          "semi za hekima",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "semi za hekima",
      ["Sifi ni semi za hekima."],
    ),
    bq({
      key: "kckis3-b-fas-09",
      difficulty: "standard",
      prompt:
        "Taja vipengele vitatu vya fasihi simulizi na utoe mfano wa kila moja.",
      answer: text([
        "semi=semi ya Mfalme; miliva=vitendawili vya sherehe; nyimbo=nyimbo za harusi",
        "semi, miliva, nyimbo",
      ]),
      finalAnswer: "Semi, miliva, nyimbo (na vigano, sifi).",
      steps: [
        ["Taja vipengele", "Semi, miliva, nyimbo.", "B1"],
        [
          "Toa mifano",
          "Semi ya Mfalme; vitendawili vya sherehe; nyimbo za harusi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-fas-10",
      "standard",
      "Miliva ni:",
      mcq(
        [
          "vitendawili vya sherehe",
          "hadithi fupi za mdomo",
          "mashairi ya kuimbwa",
          "hadithi za kufikirisha",
        ],
        0,
      ),
      "vitendawili vya sherehe",
      ["Miliva ni vitendawili vya sherehe."],
    ),
    q1(
      "kckis3-b-fas-11",
      "standard",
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
    q1(
      "kckis3-b-fas-12",
      "advanced",
      "Vigano ni:",
      mcq(
        [
          "hadithi za kufikirisha",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "hadithi za kufikirisha",
      ["Vigano ni hadithi za kufikirisha."],
    ),
    bq({
      key: "kckis3-b-fas-13",
      difficulty: "advanced",
      prompt: "Tofautishe semi na miliva na utofautishe na nyimbo.",
      answer: text([
        "semi=hadithi fupi; miliva=vitendawili vya sherehe; nyimbo=mashairi ya kuimbwa",
        "semi ni hadithi, miliva ni vitendawili, nyimbo ni mashairi",
      ]),
      finalAnswer:
        "Semi ni hadithi; miliva ni vitendawili; nyimbo ni mashairi.",
      steps: [
        ["Fafanua semi", "Hadithi fupi.", "B1"],
        [
          "Fafanua miliva na nyimbo",
          "Miliva=vitendawili; nyimbo=mashairi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-fas-14",
      "foundation",
      "Nyimbo za jadi ni:",
      mcq(
        [
          "nyimbo za harusi, za kazi, za mapumziko",
          "nyimbo za kisasa tu",
          "nyimbo za kigeni tu",
          "nyimbo za zamani tu",
        ],
        0,
      ),
      "nyimbo za harusi, za kazi, za mapumziko",
      ["Nyimbo za jadi ni harusi, kazi, mapumziko."],
    ),
    q1(
      "kckis3-b-fas-15",
      "standard",
      "Sifi ni:",
      mcq(
        [
          "semi za hekima",
          "hadithi fupi za mdomo",
          "vitendawili vya sherehe",
          "mashairi ya kuimbwa",
        ],
        0,
      ),
      "semi za hekima",
      ["Sifi ni semi za hekima."],
    ),
    q1(
      "kckis3-b-fas-16",
      "advanced",
      "Fasihi simulizi ni:",
      mcq(
        [
          "hadithi, semi, methali, vitendawili, nyimbo",
          "riwaya, tamthilia, ushairi",
          "barua, notisi, tangazo",
          "hotuba, ripoti, barua",
        ],
        0,
      ),
      "hadithi, semi, methali, vitendawili, nyimbo",
      ["Fasihi simulizi ni hadithi, semi, methali, vitendawili, nyimbo."],
    ),
    q1(
      "kckis3-b-fas-17",
      "standard",
      "Nyimbo za harusi ni:",
      mcq(
        [
          "nyimbo za kuimbwa kwenye harusi",
          "nyimbo za kazi",
          "nyimbo za mapumziko",
          "nyimbo za sherehe",
        ],
        0,
      ),
      "nyimbo za kuimbwa kwenye harusi",
      ["Nyimbo za harusi ni za kuimbwa kwenye harusi."],
    ),
    bq({
      key: "kckis3-b-fas-18",
      difficulty: "advanced",
      prompt:
        "Semi na hadithi hufundisha nini? Taja vipengele vitatu vya fasihi simulizi.",
      answer: text([
        "hufundisha maadili; vipengele: semi, miliva, nyimbo",
        "maadili; semi, miliva, nyimbo",
      ]),
      finalAnswer: "Hufundisha maadili; vipengele: semi, miliva, nyimbo.",
      steps: [
        ["Jibu sehemu ya kwanza", "Hufundisha maadili.", "B1"],
        ["Taja vipengele", "Semi, miliva, nyimbo.", "A1"],
      ],
    }),
  ],
});

const usemiNaMawasiliano = makeConcept({
  slug: "usemi-na-mawasiliano",
  title: "Usemi na mawasiliano",
  summary:
    "Jifunze semi, usemi wa kivipande, lahaja, lugha ya kishairi, lugha ya kishungi na nishati za lugha.",
  lesson: {
    objectives: [
      "Tofautisha semi na usemi wa kivipande",
      "Kujua lahaja, lugha rasmi, ya kishairi na ya kishungi",
      "Kutumia nishati za lugha",
    ],
    explanation: [
      "Semi ni alama ya uandishi (`;`) inayotenganisha vifungu viwili vilivyohusiana — 'Alisoma; alifaulu'. Usemi wa kivipande ni tamathali za lugha: tashbihi ('kama simba'), chuku ('sauti ya radi'), ishara ('kifua kizito'), tani ('kijinga'), tanbihi ('ole!'). Lahaja ni lahaja ya eneo — 'Kiswahili cha Pwani', 'Kiswahili cha Nairobi', 'Kiswahili cha Kiganda'.",
      "Lugha rasmi ni lugha ya heshima — 'Tafadhali', 'Asante', 'Samahani'. Lugha ya kishairi ni lugha ya ushairi — 'mshairi', 'shairi', 'vina'. Lugha ya kishungi ni lugha mbaya au mchafu — 'kuvuja', 'kupiga debe', 'kufanya huni'. Nishati za lugha ni nguvu za lugha — lugha ya kusisimua, ya kusikitisha, ya kushangaza.",
      "Usemi wa kivipande pia ni tamathali za lugha — tashbihi (kulinganisha), chuku (kufupisha), ishara (kuonyesha), tani (kuonyesha dharau), tanbihi (kuonyesha kusikitisha). Semi hutumiwa kutenganisha vifungu viwili vilivyohusiana — 'Alisoma; alifaulu'.",
      "Lahaja hutumiwa katika mawasiliano ya kila siku — 'Kiswahili cha Pwani', 'Kiswahili cha Nairobi', 'Kiswahili cha Kiganda'. Lugha rasmi hutumiwa katika barua rasmi, ripoti, hotuba. Lugha ya kishairi hutumiwa katika ushairi. Lugha ya kishungi hutumiwa katika mawasiliano ya kawaida.",
    ],
    keyFacts: [
      {
        title: "Semi",
        statement: "Alama ya uandishi (`;`) — kutenganisha vifungu viwili.",
      },
      {
        title: "Usemi wa kivipande",
        statement: "Tashbihi, chuku, ishara, tani, tanbihi.",
      },
      {
        title: "Lahaja",
        statement: "Lahaja ya eneo — Pwani, Nairobi, Kiganda.",
      },
      {
        title: "Lugha",
        statement: "Rasmi, ya kishairi, ya kishungi.",
      },
    ],
    workedExample: {
      problem: "Taja tamathali mbili za lugha.",
      steps: ["Tashbihi — 'kama simba'.", "Chuku — 'sauti ya radi'."],
      answer: "Tashbihi, chuku.",
    },
    commonMistakes: [
      "Kuchanganya semi na usemi wa kivipande",
      "Kusahau lahaja",
      "Kuchanganya lugha rasmi na ya kishungi",
    ],
    realLifeLink:
      "Usemi na mawasiliano hutumika kila mahali — kuandika, kuzungumza, kusoma, na mawasiliano ya kila siku.",
  },
  principles: [
    {
      kind: "definition",
      title: "Semi",
      statement: "Alama ya uandishi (`;`) — kutenganisha vifungu viwili.",
    },
    {
      kind: "definition",
      title: "Usemi wa kivipande",
      statement: "Tashbihi, chuku, ishara, tani, tanbihi.",
    },
  ],
  questions: [
    q1(
      "kckis3-b-use-01",
      "foundation",
      "Semi ni:",
      mcq(
        [
          "alama ya uandishi (`;`)",
          "alama ya uandishi (`:`)",
          "alama ya uandishi (`?`)",
          "alama ya uandishi (`!`)",
        ],
        0,
      ),
      "alama ya uandishi (`;`)",
      ["Semi ni `;` — kutenganisha vifungu viwili."],
    ),
    q1(
      "kckis3-b-use-02",
      "foundation",
      "Usemi wa kivipande ni:",
      mcq(
        [
          "tamathali za lugha",
          "alama za uandishi",
          "lahaja za eneo",
          "lugha za tofauti",
        ],
        0,
      ),
      "tamathali za lugha",
      ["Usemi wa kivipande ni tamathali za lugha."],
    ),
    q1(
      "kckis3-b-use-03",
      "foundation",
      "Lahaja ni:",
      mcq(
        [
          "lahaja ya eneo",
          "lugha rasmi",
          "lugha ya kishairi",
          "lugha ya kishungi",
        ],
        0,
      ),
      "lahaja ya eneo",
      ["Lahaja ni lahaja ya eneo — Pwani, Nairobi, Kiganda."],
    ),
    q1(
      "kckis3-b-use-04",
      "foundation",
      "Lugha rasmi ni:",
      mcq(
        [
          "lugha ya heshima",
          "lugha ya kirafiki",
          "lugha ya kishairi",
          "lugha ya kishungi",
        ],
        0,
      ),
      "lugha ya heshima",
      ["Lugha rasmi ni ya heshima."],
    ),
    q1(
      "kckis3-b-use-05",
      "foundation",
      "Lugha ya kishairi ni:",
      mcq(
        [
          "lugha ya ushairi",
          "lugha rasmi",
          "lugha ya kirafiki",
          "lugha ya kishungi",
        ],
        0,
      ),
      "lugha ya ushairi",
      ["Lugha ya kishairi ni ya ushairi."],
    ),
    q1(
      "kckis3-b-use-06",
      "standard",
      "Lugha ya kishungi ni:",
      mcq(
        [
          "lugha mbaya au mchafu",
          "lugha rasmi",
          "lugha ya kirafiki",
          "lugha ya kishairi",
        ],
        0,
      ),
      "lugha mbaya au mchafu",
      ["Lugha ya kishungi ni mbaya au mchafu."],
    ),
    q1(
      "kckis3-b-use-07",
      "standard",
      "Tashbihi ni:",
      mcq(["kulinganisha", "kufupisha", "kuonyesha", "kuonyesha dharau"], 0),
      "kulinganisha",
      ["Tashbihi ni kulinganisha — 'kama simba'."],
    ),
    q1(
      "kckis3-b-use-08",
      "standard",
      "Chuku ni:",
      mcq(["kufupisha", "kulinganisha", "kuonyesha", "kuonyesha dharau"], 0),
      "kufupisha",
      ["Chuku ni kufupisha — 'sauti ya radi'."],
    ),
    bq({
      key: "kckis3-b-use-09",
      difficulty: "standard",
      prompt: "Taja tamathali mbili za lugha na utoe mfano wa kila moja.",
      answer: text([
        "tashbihi='kama simba'; chuku='sauti ya radi'",
        "tashbihi, chuku",
      ]),
      finalAnswer: "Tashbihi ('kama simba'), chuku ('sauti ya radi').",
      steps: [
        ["Taja tamathali", "Tashbihi, chuku.", "B1"],
        ["Toa mifano", "Tashbihi='kama simba'; chuku='sauti ya radi'.", "A1"],
      ],
    }),
    q1(
      "kckis3-b-use-10",
      "standard",
      "Ishara ni:",
      mcq(["kuonyesha", "kulinganisha", "kufupisha", "kuonyesha dharau"], 0),
      "kuonyesha",
      ["Ishara ni kuonyesha — 'kifua kizito'."],
    ),
    q1(
      "kckis3-b-use-11",
      "standard",
      "Tani ni:",
      mcq(["kuonyesha dharau", "kuonyesha", "kulinganisha", "kufupisha"], 0),
      "kuonyesha dharau",
      ["Tani ni kuonyesha dharau — 'kijinga'."],
    ),
    q1(
      "kckis3-b-use-12",
      "advanced",
      "Semi hutumiwa:",
      mcq(
        [
          "kutenganisha vifungu viwili vilivyohusiana",
          "kutenganisha sentensi mbili",
          "kutenganisha maneno mawili",
          "kutenganisha vifungu vinne",
        ],
        0,
      ),
      "kutenganisha vifungu viwili vilivyohusiana",
      ["Semi hutumiwa kutenganisha vifungu viwili."],
    ),
    bq({
      key: "kckis3-b-use-13",
      difficulty: "advanced",
      prompt:
        "Tofautishe lugha rasmi na ya kishungi na utofautishe na ya kishairi.",
      answer: text([
        "rasmi=ya heshima; kishungi=mbaya/mchafu; kishairi=ya ushairi",
        "rasmi ni heshima, kishungi ni mbaya, kishairi ni ushairi",
      ]),
      finalAnswer:
        "Lugha rasmi ni heshima; ya kishungi ni mbaya; ya kishairi ni ushairi.",
      steps: [
        ["Fafanua rasmi", "Ya heshima.", "B1"],
        [
          "Fafanua kishungi na kishairi",
          "Kishungi=mbaya; kishairi=ushairi.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckis3-b-use-14",
      "foundation",
      "Tanbihi ni:",
      mcq(
        [
          "kuonyesha kusikitisha",
          "kuonyesha dharau",
          "kuonyesha",
          "kulinganisha",
        ],
        0,
      ),
      "kuonyesha kusikitisha",
      ["Tanbihi ni kuonyesha kusikitisha — 'ole!'."],
    ),
    q1(
      "kckis3-b-use-15",
      "standard",
      "Nishati za lugha ni:",
      mcq(
        [
          "lugha ya kusisimua, ya kusikitisha, ya kushangaza",
          "lugha ya kirafiki, ya rasmi, ya kishairi",
          "lugha ya kigeni, ya kinyama, ya kienyeji",
          "lugha ya haraka, ya polepole, ya taratibu",
        ],
        0,
      ),
      "lugha ya kusisimua, ya kusikitisha, ya kushangaza",
      ["Nishati za lugha ni kusisimua, kusikitisha, kushangaza."],
    ),
    q1(
      "kckis3-b-use-16",
      "advanced",
      "Lahaja ya Pwani ni:",
      mcq(
        [
          "lahaja ya Kiswahili ya Pwani",
          "lugha rasmi",
          "lugha ya kishairi",
          "lugha ya kishungi",
        ],
        0,
      ),
      "lahaja ya Kiswahili ya Pwani",
      ["Lahaja ya Pwani ni lahaja ya Kiswahili ya Pwani."],
    ),
    q1(
      "kckis3-b-use-17",
      "standard",
      "Lugha ya kishungi hutumiwa:",
      mcq(
        [
          "katika mawasiliano ya kawaida",
          "katika barua rasmi",
          "katika hotuba",
          "katika ripoti",
        ],
        0,
      ),
      "katika mawasiliano ya kawaida",
      ["Lugha ya kishungi hutumiwa katika mawasiliano ya kawaida."],
    ),
    bq({
      key: "kckis3-b-use-18",
      difficulty: "advanced",
      prompt: "Taja tamathali mbili za lugha na maelezo ya kila moja.",
      answer: text([
        "tashbihi=kulinganisha ('kama simba'); chuku=kufupisha ('sauti ya radi')",
        "tashbihi, chuku",
      ]),
      finalAnswer: "Tashbihi (kulinganisha), chuku (kufupisha).",
      steps: [
        ["Taja tamathali", "Tashbihi, chuku.", "B1"],
        ["Toa maelezo", "Tashbihi=kulinganisha; chuku=kufupisha.", "A1"],
      ],
    }),
  ],
});

const ufahamuWaMatini = makeConcept({
  slug: "ufahamu-wa-matini",
  title: "Ufahamu wa matini",
  summary:
    "Changanua matini: mbinu za ufahamu wa kina, uchambuzi wa matini, majibu ya maswali ya KCSE.",
  lesson: {
    objectives: [
      "Kutilewa mbinu za ufahamu wa kina",
      "Kujua uchambuzi wa matini",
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
      "kckis3-b-ufa-01",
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
      ["Ufahamu ni uelewa wa maudhui."],
    ),
    q1(
      "kckis3-b-ufa-02",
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
      "kckis3-b-ufa-03",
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
      "kckis3-b-ufa-04",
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
      "kckis3-b-ufa-05",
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
      "kckis3-b-ufa-06",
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
      "kckis3-b-ufa-07",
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
      "kckis3-b-ufa-08",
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
      key: "kckis3-b-ufa-09",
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
      "kckis3-b-ufa-10",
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
      "kckis3-b-ufa-11",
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
      "kckis3-b-ufa-12",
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
      key: "kckis3-b-ufa-13",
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
      "kckis3-b-ufa-14",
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
      "kckis3-b-ufa-15",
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
      "kckis3-b-ufa-16",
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
    q1(
      "kckis3-b-ufa-17",
      "standard",
      "Kusoma mara mbili ni muhimu kwa sababu:",
      mcq(
        [
          "inasaidia kuelewa kwa kina",
          "inasaidia kusoma haraka",
          "inasaidia kuandika",
          "inasaidia kuzungumza",
        ],
        0,
      ),
      "inasaidia kuelewa kwa kina",
      ["Kusoma mara mbili inasaidia kuelewa kwa kina."],
    ),
    bq({
      key: "kckis3-b-ufa-18",
      difficulty: "advanced",
      prompt:
        "Eleza kwa nini ni muhimu kutumia ushahidi katika majibu ya KCSE.",
      answer: text([
        "ushahidi unaonyesha uelewa wa kweli na unathibitisha jibu",
        "ushahidi unaonyesha uelewa na unathibitisha",
      ]),
      finalAnswer: "Ushahidi unaonyesha uelewa wa kweli na unathibitisha jibu.",
      steps: [
        ["Eleza faida ya ushahidi", "Unaonyesha uelewa wa kweli.", "B1"],
        ["Eleza faida ya pili", "Unathibitisha jibu.", "A1"],
      ],
    }),
  ],
});

export const kcseKisF3ExpandB: StrandSeed[] = [
  {
    slug: "maandishi",
    title: "Maandishi",
    subStrands: [
      {
        slug: "insha-barua-ripoti",
        title: "Insha, Barua na Ripoti",
        description:
          "Insha ya kina, barua rasmi, barua ya kirafiki, notisi, ripoti.",
        concepts: [inshaYaKina, baruaRipoti],
      },
      {
        slug: "hotuba-tamthilia-ushairi",
        title: "Hotuba, Tamthilia na Ushairi",
        description: "Hotuba, tamthilia ya kuandika na ushairi.",
        concepts: [hotuba, tamthiliaNaUshairi],
      },
    ],
  },
  {
    slug: "fasihi",
    title: "Fasihi",
    subStrands: [
      {
        slug: "riwaya-simulizi",
        title: "Riwaya na Fasihi simulizi",
        description: "Riwaya za Kiswahili na fasihi simulizi.",
        concepts: [riwayaZaKiswahili, fasihiSimulizi],
      },
    ],
  },
  {
    slug: "usemi-na-mawasiliano",
    title: "Usemi na Mawasiliano",
    subStrands: [
      {
        slug: "usemi-mawasiliano",
        title: "Usemi na mawasiliano",
        description: "Semi, usemi wa kivipande, lahaja, lugha.",
        concepts: [usemiNaMawasiliano],
      },
      {
        slug: "ufahamu-wa-matini",
        title: "Ufahamu wa matini",
        description: "Mbinu za ufahamu, uchambuzi, majibu ya KCSE.",
        concepts: [ufahamuWaMatini],
      },
    ],
  },
];
