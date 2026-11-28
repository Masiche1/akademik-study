import type { GradeSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";
import { kcseKisF2ExpandA } from "./form2_expand_a.ts";
import { kcseKisF2ExpandB } from "./form2_expand_b.ts";

/* KCSE Form 2 Kiswahili — old 8-4-4 syllabus.
 * Covers: sarufi ya kina (ngeli, nyakati, kauli, viunganishi),
 * fasihi (ushairi, riwaya, tamthilia), ufahamu na maandishi. */

/* ------------------------------------------------------------------ */
/* Sarufi: ngeli na viambishi                                           */
/* ------------------------------------------------------------------ */

const ngeliNaViambishi = makeConcept({
  slug: "ngeli-na-viambishi",
  title: "Ngeli za nomino na viambishi",
  summary:
    "Tambua ngeli zote za nomino na viambishi vinavyotokana na kila ngeli.",
  lesson: {
    objectives: [
      "Kuptambua ngeli za nomino za wingi",
      "Kutumia viambishi vya nomino na kivumishi kwa usahihi",
      "Kujua viambishi vya wingi na umoja",
    ],
    explanation: [
      "Kiswahili kina ngeli nyingi za nomino. Ngeli kuu ni M-WA (mtu/watu), M-MI (mkate/mikate), KI-VI (kiti/viti), MA (maembe, machungwa), U-I (ubao/ibao), N-N (ndizi/ndizi) na LI-YA (jicho/macho). Kila ngeli ina kiambishi chake kinachobainisha umoja na wingi.",
      "Viambishi vya nomino ni viambishi vinavyotokana na nomino: kiambishi cha umoja, wingi, umiliki, mahali na wingi wa vitendawili. Kwa mfano: 'mtu huyu', 'watu hawa', 'nyumba yangu', 'nyumbani kwangu'.",
      "Kivumishi kinabadilika kulingana na ngeli na idadi ya nomino. Kwa hivyo lazima ujue ngeli ya nomino kabla ya kuchagua kivumishi sahihi.",
    ],
    keyFacts: [
      {
        title: "Ngeli kuu",
        statement:
          "M-WA, M-MI, KI-VI, MA, U-I, N-N, LI-YA — kila moja ina umoja na wingi.",
      },
      {
        title: "Viambishi vya wingi",
        statement:
          "Viambishi vya nomino hubadilika kulingana na ngeli: huyu/hawa, hii/hizi, changu/vyangu.",
      },
      {
        title: "Kivumishi",
        statement: "Kivumishi lazima lingane na ngeli na idadi ya nomino.",
      },
      {
        title: "Umiliki",
        statement: "Viambishi vya umiliki: -angu, -ako, -ake, -etu, -enu, -ao.",
      },
    ],
    workedExample: {
      problem: "Taja ngeli ya 'kiti' na viambishi vyake vya umoja na wingi.",
      steps: [
        "'Kiti' iko ngeli KI-VI (ki- / vi-).",
        "Umoja: kiti hiki, changu. Wingi: viti hivi, vyangu.",
      ],
      answer: "KI-VI; umoja 'kiti hiki', wingi 'viti hivi'.",
    },
    commonMistakes: [
      "Kuchanganya ngeli za KI-VI na LI-YA",
      "Kutotumia kivumishi kinacholingana na ngeli",
      "Kusahau ngeli ya nomino kabla ya kuchagua kiambishi",
    ],
    realLifeLink:
      "Kujua ngeli husaidia kuandika sentensi sahihi za Kiswahili na kuelewa hadithi unazosoma.",
  },
  principles: [
    {
      kind: "convention",
      title: "Ngeli za nomino",
      statement:
        "Kila nomino iko katika ngeli moja — lazima ijue kabla ya kutumia viambishi.",
    },
    {
      kind: "principle",
      title: "Maelewano ya viambishi",
      statement:
        "Viambishi lazima viendane na ngeli na idadi ya nomino vinavyohusu.",
    },
  ],
  questions: [
    bq({
      key: "kcse-f2-swa-ngeli-1",
      difficulty: "foundation",
      prompt: "Nomino 'mtoto' iko katika ngeli gani?",
      answer: text(["M-WA", "mwa", "ngeli ya M-WA", "ngeli M-WA"]),
      finalAnswer: "Ngeli ya M-WA.",
      steps: [
        ["'Mtoto' ni mtu — KI-VI ni vitu, M-WA ni watu", "Ngeli ya watu", "B1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-ngeli-2",
      difficulty: "foundation",
      prompt: "Chagua kivumishi sahihi: '___ kiti hiki.'",
      answer: mcq(["kitabu", "kiti", "mti", "shule"], 1),
      finalAnswer: "'Kiti hiki' — KI-VI.",
      steps: [
        ["'Hiki' ni kiambishi cha KI-VI", "KI-VI inatumia ki-/vi-", "B1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-ngeli-3",
      difficulty: "standard",
      prompt: "Taja umoja na wingi wa 'jicho'.",
      answer: text([
        "jicho/macho",
        "jicho na macho",
        "umoja jicho, wingi macho",
      ]),
      finalAnswer: "Umoja: jicho; wingi: macho (LI-YA).",
      steps: [
        ["'Jicho' iko LI-YA", "LI-YA hubadilisha umoja/wingi", "M1"],
        ["Wingi ni 'macho'", "Jicho → macho", "A1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-ngeli-4",
      difficulty: "standard",
      prompt: "Andika umilikaji wa 'nyumba' kwa 'yangu'.",
      answer: text(["nyumba yangu", "nyumba yangu."]),
      finalAnswer: "Nyumba yangu.",
      steps: [
        [
          "'Nyumba' ni ngeli ya MA — kivumishi 'yangu'",
          "MA inatumia vi-/-a-",
          "B1",
        ],
      ],
    }),
    bq({
      key: "kcse-f2-swa-ngeli-5",
      difficulty: "advanced",
      prompt:
        "Eleza kwa nini 'mtoto huyu' ni sahihi lakini 'mtoto hii' si sahihi.",
      answer: text([
        "mtoto ni M-WA hivyo hutumia 'huyu'; 'hii' ni KI-VI",
        "M-WA hutumia huyu/hawa; KI-VI hutumia hiki/hivi",
      ]),
      finalAnswer:
        "'Mtoto' ni M-WA — 'huyu' inalingana; 'hii' ni KI-VI na hailingani.",
      steps: [
        ["'Mtoto' ni M-WA", "Ngeli ya mtu", "M1"],
        ["M-WA hutumia huyu; KI-VI hutumia hiki", "Viambishi vya ngeli", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sarufi: nyakati na kauli                                             */
/* ------------------------------------------------------------------ */

const nyakatiNaKauli = makeConcept({
  slug: "nyakati-na-kauli",
  title: "Nyakati na kauli za vitenzi",
  summary:
    "Tambua na tumia nyakati za vitenzi (sasa, zamani, baadaye) na kauli (tendee, tendwa, tendedewa).",
  lesson: {
    objectives: [
      "Kuptambua nyakati za vitenzi za Kiswahili",
      "Kubadilisha vitenzi kulingana na wakati",
      "Kujua kauli za vitenzi: kutenda, kutendwa, kutendea",
    ],
    explanation: [
      "Kiswahili kina nyakati tatu kuu: wakati uliopo (sasa), wakati uliopita (zamani) na wakati ujao (baadaye). Kila wakati una viambishi vinavyobadilisha kitenzi. Kwa mfano: '-na-' (sasa), '-li-' (zamani), '-ta-' (baadaye).",
      "Kauli za vitenzi ni: kutenda (mtu analifanya), kutendwa (mtu analipokea), kutendea (mtu analifanyia mtu). Kila kauli ina umbo lake tofauti.",
      "Kiambishi '-ka-' huonyesha kitendo kilichokwisha au kukatika. '-me-' huonyesha hali iliyokwishatimia.",
    ],
    keyFacts: [
      {
        title: "Nyakati",
        statement:
          "Sasa (-na-), Zamani (-li-), Baadaye (-ta-) — na -ka- kwa kukamilika.",
      },
      {
        title: "Kauli",
        statement: "Kutenda, kutendwa, kutendea — kila moja ina muundo wake.",
      },
      {
        title: "Kiambishi -me-",
        statement: "Huonyesha hali iliyokwishatimia: amekwenda, amesoma.",
      },
      {
        title: "Kiambishi -ka-",
        statement: "Huonyesha kitendo kilichokwisha: akafanya kazi, akasoma.",
      },
    ],
    workedExample: {
      problem: "Badilisha 'alitemsisoma' kuwa wakati uliopita kamili.",
      steps: [
        "'alitemsisoma' = alitema + -soma (soma kwa mpangilio).",
        "Wakati uliopita kamili: alimaliza kusoma.",
      ],
      answer: "Alimaliza kusoma.",
    },
    commonMistakes: [
      "Kuchanganya -li- na -me-",
      "Kusahau viambishi vya wakati",
      "Kutumia kauli isiyo sahihi",
    ],
    realLifeLink:
      "Kujua nyakati husaidia kuandika hadithi na ripoti kwa usahihi.",
  },
  principles: [
    {
      kind: "convention",
      title: "Viambishi vya wakati",
      statement:
        "-na- (sasa), -li- (zamani), -ta- (baadaye), -me- (kamilika), -ka- (kwisha).",
    },
    {
      kind: "principle",
      title: "Kauli za vitenzi",
      statement: "Kutenda (kufanya), kutendwa (kupokea), kutendea (kumfanyia).",
    },
  ],
  questions: [
    bq({
      key: "kcse-f2-swa-nyakati-1",
      difficulty: "foundation",
      prompt: "Ni kiambishi gani kinachoonyesha wakati uliopo?",
      answer: text(["-na-", "na", "kiambishi -na-"]),
      finalAnswer: "Kiambishi -na-.",
      steps: [
        [
          "-na- = sasa; -li- = zamani; -ta- = baadaye",
          "Nyakati za Kiswahili",
          "B1",
        ],
      ],
    }),
    bq({
      key: "kcse-f2-swa-nyakati-2",
      difficulty: "foundation",
      prompt: "Badilisha 'anakwenda' kuwa wakati uliopita.",
      answer: text(["alikwenda", "alikwenda."]),
      finalAnswer: "Alikwenda.",
      steps: [["-na- (sasa) → -li- (zamani)", "Badilisha kiambishi", "B1"]],
    }),
    bq({
      key: "kcse-f2-swa-nyakati-3",
      difficulty: "standard",
      prompt: "Taja kauli ya 'alimpigia simu'.",
      answer: text(["kutendea", "kauli ya kutendea", "kufanyia"]),
      finalAnswer: "Kutendea (alimpigia simu = alimfanyia simu).",
      steps: [
        ["-iga/-ea huonyesha kutendea", "Alimpigia = alimfanyia", "M1"],
        ["Kauli ya kutendea", "Jibu sahihi", "A1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-nyakati-4",
      difficulty: "standard",
      prompt: "Andika wakati ujao wa 'anasoma'.",
      answer: text(["atasoma", "atasoma."]),
      finalAnswer: "Atasoma.",
      steps: [["-na- → -ta-", "Wakati ujao", "B1"]],
    }),
    bq({
      key: "kcse-f2-swa-nyakati-5",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'alitema' na 'alitemiza'.",
      answer: text([
        "alitema = alikwisha kutenda; alitemiza = alitema kwa mpangilio",
        "-ka- huonyesha kukamilika; -iza- huonyesha mpangilio",
      ]),
      finalAnswer:
        "'Alitema' = alikwisha; 'alitemiza' = alitema kwa mpangilio.",
      steps: [
        ["-ka- = kwisha", "Kiambishi cha kukamilika", "M1"],
        ["-iza- = mpangilio", "Kiambishi cha mpangilio", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Fasihi: ushairi na riwaya                                            */
/* ------------------------------------------------------------------ */

const ushairiNaRiwaya = makeConcept({
  slug: "ushairi-na-riwaya",
  title: "Ushairi na riwaya",
  summary:
    "Tambua sifa za ushairi (mizani, vina, misamiati) na riwaya (tabia, mandhari, mtiririko wa hadithi).",
  lesson: {
    objectives: [
      "Kuptambua sifa za ushairi wa Kiswahili",
      "Kujua sifa za riwaya",
      "Kuelewa tofauti kati ya ushairi na riwaya",
    ],
    explanation: [
      "Ushairi wa Kiswahili una sifa maalum: vina (mizani), mizani (mpangilio wa silabi), misamiati (vifaa vya sauti kama vina, kofia, vivumo) na maana. Ushairi unaweza kuwa wa kufuatana vina au huru.",
      "Riwaya ni hadithi ndefu inayozunguka wahusika na matukio. Sifa zake ni tabia (watu au wanyama), mandhari (mahali na wakati), mtiririko wa hadithi ( mwanzo, katikati, mwisho) na maudhui (mafundisho au ujumbe).",
      "Ushairi hutumia lugha ya ufupisho na mizani; riwaya hutumia lugha ya maelezo marefu na mazungumzo.",
    ],
    keyFacts: [
      {
        title: "Ushairi",
        statement:
          "Vina, mizani, misamiati, maana — lugha ya ufupisho na mizani.",
      },
      {
        title: "Riwaya",
        statement: "Hadithi ndefu: tabia, mandhari, mtiririko, maudhui.",
      },
      {
        title: "Vina",
        statement: "Silabi zinazolingana mwishoni mwa mistari (kofia, vivumo).",
      },
      {
        title: "Mizani",
        statement: "Mpangilio wa silabi katika ushairi.",
      },
    ],
    workedExample: {
      problem: "Taja sifa mbili za riwaya.",
      steps: [
        "Riwaya ni hadithi ndefu yenye wahusika.",
        "Ina mtiririko wa hadithi na maudhui.",
      ],
      answer: "Tabia na mtiririko wa hadithi.",
    },
    commonMistakes: [
      "Kuchanganya ushairi na riwaya",
      "Kusahau mizani katika ushairi",
      "Kutotambua tabia za riwaya",
    ],
    realLifeLink:
      "Ushairi hutumiwa katika nyimbo na sherehe; riwaya husaidia kusoma hadithi za kienyeji.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ushairi",
      statement:
        "Sanaa ya lugha inayotumia vina, mizani na misamiati kuonyesha maana.",
    },
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Hadithi ndefu inayozunguka tabia, mandhari na matukio kwa mtiririko.",
    },
  ],
  questions: [
    bq({
      key: "kcse-f2-swa-fasi-1",
      difficulty: "foundation",
      prompt: "Taja sifa mbili za ushairi wa Kiswahili.",
      answer: text([
        "vina na mizani",
        "mizani na misamiati",
        "vina, mizani, misamiati",
      ]),
      finalAnswer: "Vina na mizani (pia misamiati).",
      steps: [["Ushairi una vina na mizani", "Sifa za ushairi", "B1"]],
    }),
    bq({
      key: "kcse-f2-swa-fasi-2",
      difficulty: "foundation",
      prompt: "Ni nini 'mizani' katika ushairi?",
      answer: text([
        "mpangilio wa silabi",
        "silabi za ushairi",
        "mizani ni silabi za ushairi",
      ]),
      finalAnswer: "Mizani ni mpangilio wa silabi katika ushairi.",
      steps: [["Mizani = silabi", "Ufafanuzi wa mizani", "B1"]],
    }),
    bq({
      key: "kcse-f2-swa-fasi-3",
      difficulty: "standard",
      prompt: "Taja sifa mbili za riwaya.",
      answer: text([
        "tabia na mandhari",
        "tabia, mandhari, mtiririko",
        "wahusika na matukio",
      ]),
      finalAnswer: "Tabia na mandhari (pia mtiririko na maudhui).",
      steps: [
        ["Riwaya ina tabia na mandhari", "Sifa za riwaya", "M1"],
        ["Mtiririko na maudhui pia", "Sifa za riwaya", "A1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-fasi-4",
      difficulty: "standard",
      prompt: "Tofautisha ushairi na riwaya kwa ufupi.",
      answer: text([
        "ushairi ni ufupisho na mizani; riwaya ni hadithi ndefu na maelezo",
        "ushairi hutumia vina; riwaya hutumia mazungumzo na maelezo",
      ]),
      finalAnswer:
        "Ushairi ni ufupisho na mizani; riwaya ni hadithi ndefu na maelezo.",
      steps: [
        ["Ushairi = ufupisho/mizani", "Sifa ya ushairi", "M1"],
        ["Riwaya = hadithi ndefu", "Sifa ya riwaya", "A1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-fasi-5",
      difficulty: "advanced",
      prompt: "Eleza kwa nini ushairi hutumia 'vina' na 'mizani'.",
      answer: text([
        "vina na mizani hufanya ushairi kuwa na sauti nzuri na urahisi wa kukariri",
        "vina hufananisha sauti; mizani hupanga silabi kwa mpangilio",
      ]),
      finalAnswer:
        "Vina na mizani hufanya ushairi kuwa na sauti nzuri na urahisi wa kukariri.",
      steps: [
        ["Vina hufananisha sauti", "Kazi ya vina", "M1"],
        ["Mizani hupanga silabi", "Kazi ya mizani", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Ufahamu na maandishi                                                 */
/* ------------------------------------------------------------------ */

const ufahamuNaMaandishi = makeConcept({
  slug: "ufahamu-na-maandishi",
  title: "Ufahamu na maandishi",
  summary:
    "Boresha uelewa wa kusoma, kusikiliza na kuandika; jifunze insha, barua rasmi na ufupisho.",
  lesson: {
    objectives: [
      "Kuelewa hadithi unayosoma na kujibu maswali",
      "Kuandika insha na barua rasmi kwa mpangilio sahihi",
      "Kufupisha hadithi kwa maneno machache bila kupoteza maana",
    ],
    explanation: [
      "Ufahamu ni uelewa wa maudhui unayosoma au kusikia. Kusoma kwa uelewa kunahitaji kusoma mara mbili, kutambua wazo kuu na kujibu maswali kwa ushahidi kutoka kwenye maandishi.",
      "Insha ni maandishi ya mawazo yako mwenyewe. Insha nzuri ina utangulizi, mwili na hitimisho. Barua rasmi ina mpangilio maalum: anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili na salamu.",
      "Ufupisho ni kufupisha hadithi kwa maneno machache bila kupoteza maana. Lazima utumie maneno yako mwenyewe, ufuate mpangilio wa awali na usiongeze maoni yako.",
    ],
    keyFacts: [
      {
        title: "Ufahamu",
        statement: "Kuelewa maudhui kwa ushahidi kutoka kwenye maandishi.",
      },
      {
        title: "Insha",
        statement: "Utangulizi, mwili, hitimisho — mawazo yako mwenyewe.",
      },
      {
        title: "Barua rasmi",
        statement:
          "Anwani, tarehe, somo, msisitizo, mwili, salamu — lugha rasmi.",
      },
      {
        title: "Ufupisho",
        statement: "Maneno yako, mpangilio wa awali, hakuna maoni.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu tatu za barua rasmi.",
      steps: [
        "Anwani na tarehe mwanzoni.",
        "Somo na msisitizo.",
        "Mwili na salamu mwishoni.",
      ],
      answer: "Anwani, somo, mwili na salamu.",
    },
    commonMistakes: [
      "Kujibu maswali bila ushahidi",
      "Kutotumia lugha rasmi katika barua rasmi",
      "Kuongeza maoni katika ufupisho",
    ],
    realLifeLink:
      "Ujuzi wa kusoma na kuandika ni muhimu shuleni na kazini — barua rasmi hutumika maombi na malalamiko.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua rasmi",
      statement:
        "Anwani → tarehe → anwani → somo → msisitizo → mwili → salamu.",
    },
    {
      kind: "principle",
      title: "Ufupisho sahihi",
      statement: "Tumia maneno yako, ufuate mpangilio, usiongeze maoni.",
    },
  ],
  questions: [
    bq({
      key: "kcse-f2-swa-ufahamu-1",
      difficulty: "foundation",
      prompt: "Ni nini ufahamu?",
      answer: text([
        "uelewa wa maudhui",
        "kuelewa hadithi unayosoma",
        "ufahamu ni uelewa wa maandishi",
      ]),
      finalAnswer: "Ufahamu ni uelewa wa maudhui unayosoma au kusikia.",
      steps: [["Ufahamu = uelewa", "Ufafanuzi", "B1"]],
    }),
    bq({
      key: "kcse-f2-swa-ufahamu-2",
      difficulty: "foundation",
      prompt: "Taja sehemu tatu za barua rasmi.",
      answer: text([
        "anwani, somo, mwili",
        "anwani, tarehe, somo, msisitizo, mwili, salamu",
        "somo, mwili, salamu",
      ]),
      finalAnswer: "Anwani, somo, mwili na salamu.",
      steps: [["Barua rasmi ina anwani na somo", "Muundo wa barua", "B1"]],
    }),
    bq({
      key: "kcse-f2-swa-ufahamu-3",
      difficulty: "standard",
      prompt: "Ni kanuni gani ya ufupisho?",
      answer: text([
        "tumia maneno yako, ufuate mpangilio, usiongeze maoni",
        "maneno yako mwenyewe, mpangilio wa awali, hakuna maoni",
      ]),
      finalAnswer: "Tumia maneno yako, ufuate mpangilio, usiongeze maoni.",
      steps: [
        ["Ufupisho = maneno yako", "Kanuni ya ufupisho", "M1"],
        ["Hakuna maoni", "Kanuni ya ufupisho", "A1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-ufahamu-4",
      difficulty: "standard",
      prompt: "Insha nzuri ina sehemu gani tatu?",
      answer: text([
        "utangulizi, mwili, hitimisho",
        "utangulizi mwili hitimisho",
      ]),
      finalAnswer: "Utangulizi, mwili na hitimisho.",
      steps: [
        ["Insha = utangulizi, mwili, hitimisho", "Muundo wa insha", "B1"],
      ],
    }),
    bq({
      key: "kcse-f2-swa-ufahamu-5",
      difficulty: "advanced",
      prompt:
        "Eleza kwa nini ni muhimu kujibu maswali ya ufahamu kwa ushahidi.",
      answer: text([
        "ushahidi unaonyesha uelewa wa kweli wa maandishi",
        "ujibu bila ushahidi unaonyesha kutokuelewa",
      ]),
      finalAnswer: "Ushahidi unaonyesha uelewa wa kweli na unathibitisha jibu.",
      steps: [
        ["Ushahidi = ushahidi wa maandishi", "Sababu ya ushahidi", "M1"],
        ["Unathibitisha jibu", "Faida ya ushahidi", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 2 Kiswahili seed, kept separate from CBE grades. */
export const kcseKiswahiliForm2: GradeSeed = {
  subject: "kcse-kiswahili",
  grade: 2,
  strands: [
    {
      slug: "sarufi",
      title: "Sarufi",
      subStrands: [
        {
          slug: "ngeli-na-viambishi",
          title: "Ngeli na viambishi",
          description:
            "Ngeli za nomino na viambishi vinavyotokana na kila ngeli.",
          concepts: [ngeliNaViambishi],
        },
        {
          slug: "nyakati-na-kauli",
          title: "Nyakati na kauli",
          description:
            "Nyakati za vitenzi na kauli: kutenda, kutendwa, kutendea.",
          concepts: [nyakatiNaKauli],
        },
      ],
    },
    {
      slug: "fasihi",
      title: "Fasihi",
      subStrands: [
        {
          slug: "ushairi-na-riwaya",
          title: "Ushairi na riwaya",
          description:
            "Sifa za ushairi (vina, mizani) na riwaya (tabia, mandhari).",
          concepts: [ushairiNaRiwaya],
        },
      ],
    },
    {
      slug: "ufahamu",
      title: "Ufahamu",
      subStrands: [
        {
          slug: "ufahamu-na-maandishi",
          title: "Ufahamu na maandishi",
          description:
            "Kuelewa maandishi, kuandika insha, barua rasmi na ufupisho.",
          concepts: [ufahamuNaMaandishi],
        },
      ],
    },
    ...kcseKisF2ExpandA,
    ...kcseKisF2ExpandB,
  ],
};
