import type { GradeSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";
import { kcseKisF3ExpandA } from "./form3_expand_a.ts";
import { kcseKisF3ExpandB } from "./form3_expand_b.ts";

/* KCSE Form 3 Kiswahili — old 8-4-4 syllabus.
 * Covers: sarufi ya kina (umbo la nomino, vitenzi, viunganishi),
 * fasihi ya fasihi simulizi na andishi, ufahamu na maandishi. */

/* ------------------------------------------------------------------ */
/* Sarufi: umbo la nomino na vitenzi                                     */
/* ------------------------------------------------------------------ */

const sarufiYaKina = makeConcept({
  slug: "sarufi-ya-kina",
  title: "Sarufi ya kina",
  summary:
    "Tambua umbo la nomino, vitenzi vya mnyambuliko na viunganishi vya kirafiki.",
  lesson: {
    objectives: [
      "Kuptambua umbo la nomino (umoja, wingi, umiliki)",
      "Kujua vitenzi vya mnyambuliko: kauli, nyakati, vielezi",
      "Kujua viunganishi vya kirafiki",
    ],
    explanation: [
      "Nomino za Kiswahili zina umbo tofauti: umoja (mtoto), wingi (watoto), umiliki (mtoto wangu), mahali (mtotoni), na wingi wa vitendawili. Kila umbo lina kiambishi chake kinachobadilika kulingana na ngeli.",
      "Vitenzi vya Kiswahili vina mnyambuliko: nyakati (sasa, zamani, baadaye), kauli (kutenda, kutendwa, kutendea, kutendesha) na vielezi (kufanya, kufanyika, kufanyiwa). Kila mnyambuliko hubadilisha umbo la kitenzi.",
      "Viunganishi vya kirafiki ni viunganishi vinavyounganisha vifungu vya sentensi: na, au, lakini, kwa, ili, kwa sababu, ingawa, popote. Kila kiunganishi kina kazi yake maalum.",
    ],
    keyFacts: [
      {
        title: "Umbo la nomino",
        statement:
          "Umoja, wingi, umiliki, mahali — kila moja na kiambishi chake.",
      },
      {
        title: "Mnyambuliko wa vitenzi",
        statement: "Nyakati, kauli, vielezi — hubadilisha umbo la kitenzi.",
      },
      {
        title: "Kauli za vitenzi",
        statement: "Kutenda, kutendwa, kutendea, kutendesha.",
      },
      {
        title: "Viunganishi",
        statement: "Na, au, lakini, kwa, ili, ingawa — vinaunganisha vifungu.",
      },
    ],
    workedExample: {
      problem: "Taja umbo mbili za 'mtoto' na viambishi vyake.",
      steps: ["Umoja: mtoto huyu, wangu.", "Wingi: watoto hawa, wangu."],
      answer: "Umoja 'mtoto huyu', wingi 'watoto hawa'.",
    },
    commonMistakes: [
      "Kuchanganya umbo la nomino na ngeli",
      "Kusahau mnyambuliko wa vitenzi",
      "Kutotumia viunganishi sahihi",
    ],
    realLifeLink:
      "Kujua sarufi ya kina husaidia kuandika sentensi ngumu na kuelewa fasihi.",
  },
  principles: [
    {
      kind: "convention",
      title: "Umbo la nomino",
      statement:
        "Kila nomino ina umbo la umoja, wingi, umiliki na mahali — viambishi hubadilika.",
    },
    {
      kind: "principle",
      title: "Mnyambuliko wa vitenzi",
      statement: "Vitenzi hubadilika kulingana na wakati, kauli na vielezi.",
    },
  ],
  questions: [
    bq({
      key: "kcse-f3-swa-sarufi-1",
      difficulty: "foundation",
      prompt: "Taja umbo mbili za 'mtoto'.",
      answer: text([
        "umoja na wingi",
        "mtoto/watoto",
        "umoja mtoto, wingi watoto",
      ]),
      finalAnswer: "Umoja: mtoto; wingi: watoto.",
      steps: [["Umoja = mtoto; wingi = watoto", "Umbo la nomino", "B1"]],
    }),
    bq({
      key: "kcse-f3-swa-sarufi-2",
      difficulty: "foundation",
      prompt:
        "Ni kiunganishi gani kinachounganisha 'Ali alisoma, ___ hakufaulu'?",
      answer: mcq(["na", "lakini", "au", "kwa"], 1),
      finalAnswer: "'Lakini' — inaonyesha kinyume.",
      steps: [["'Lakini' huonyesha kinyume", "Kiunganishi cha kinyume", "B1"]],
    }),
    bq({
      key: "kcse-f3-swa-sarufi-3",
      difficulty: "standard",
      prompt: "Taja kauli mbili za vitenzi.",
      answer: text([
        "kutenda na kutendwa",
        "kutenda, kutendwa, kutendea",
        "kutenda na kutendea",
      ]),
      finalAnswer: "Kutenda na kutendwa (pia kutendea).",
      steps: [
        ["Kutenda = kufanya; kutendwa = kupokea", "Kauli za vitenzi", "M1"],
        ["Kutendea = kumfanyia", "Kauli za vitenzi", "A1"],
      ],
    }),
    bq({
      key: "kcse-f3-swa-sarufi-4",
      difficulty: "standard",
      prompt: "Badilisha 'alimsomea' kuwa kauli ya kutendwa.",
      answer: text(["alisomwa", "alimsomwa", "alisomwa na"]),
      finalAnswer: "Alisomwa.",
      steps: [
        ["-mea (mufanyia) → kutendwa", "Badilisha kauli", "M1"],
        ["'Alimsomea' → 'alisomwa'", "Kauli ya kutendwa", "A1"],
      ],
    }),
    bq({
      key: "kcse-f3-swa-sarufi-5",
      difficulty: "advanced",
      prompt: "Eleza tofauti kati ya 'alitemsa' na 'alitemiza'.",
      answer: text([
        "alitema = alikwisha; alitemiza = alitema kwa mpangilio",
        "-ka- = kwisha; -iza- = mpangilio",
      ]),
      finalAnswer:
        "'Alitema' = alikwisha; 'alitemiza' = alitema kwa mpangilio.",
      steps: [
        ["-ka- = kukamilika", "Kiambishi cha kukamilika", "M1"],
        ["-iza- = mpangilio", "Kiambishi cha mpangilio", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Fasihi: riwaya, tamthilia na ushairi                                  */
/* ------------------------------------------------------------------ */

const fasihiYaKina = makeConcept({
  slug: "fasihi-ya-kina",
  title: "Fasihi ya kina",
  summary:
    "Tambua sifa za riwaya, tamthilia na ushairi; eleza misingi ya fasihi simulizi na andishi.",
  lesson: {
    objectives: [
      "Kuptambua sifa za riwaya na tamthilia",
      "Kujua sifa za ushairi (vina, mizani, misamiati)",
      "Kuelewa fasihi simulizi na andishi",
    ],
    explanation: [
      "Riwaya ni hadithi ndefu yenye wahusika na matukio kwa mtiririko: mwanzo, katikati, mwisho. Sifa zake ni tabia (watu), mandhari (mahali na wakati), maudhui (mafundisho) na lugha (maelezo na mazungumzo).",
      "Tamthilia ni kazi ya sanaa inayochezwa kwa uhai: ina wahusika, matukio na mazungumzo ya moja kwa moja. Ina vituko (masuala) na mwishoni hutatuliwa.",
      "Ushairi wa Kiswahili una vina (mizani), misamiati (vifaa vya sauti) na maana. Unaweza kuwa wa kufuatana vina au huru. Fasihi simulizi ni hadithi, methali, vitendawili, ngano na nyimbo; fasihi andishi ni riwaya, tamthilia, hadithi fupi na mashairi.",
    ],
    keyFacts: [
      {
        title: "Riwaya",
        statement: "Hadithi ndefu: tabia, mandhari, mtiririko, maudhui.",
      },
      {
        title: "Tamthilia",
        statement: "Kazi ya sanaa inayochezwa — wahusika na mazungumzo.",
      },
      {
        title: "Ushairi",
        statement: "Vina, mizani, misamiati — lugha ya ufupisho.",
      },
      {
        title: "Fasihi simulizi",
        statement: "Hadithi, methali, vitendawili, ngano, nyimbo.",
      },
      {
        title: "Fasihi andishi",
        statement: "Riwaya, tamthilia, hadithi fupi, mashairi.",
      },
    ],
    workedExample: {
      problem: "Taja sifa tatu za riwaya.",
      steps: [
        "Riwaya ni hadithi ndefu yenye wahusika.",
        "Ina mtiririko, mandhari na maudhui.",
      ],
      answer: "Tabia, mandhari na mtiririko.",
    },
    commonMistakes: [
      "Kuchanganya riwaya na tamthilia",
      "Kusahau vina katika ushairi",
      "Kutotambua fasihi simulizi",
    ],
    realLifeLink:
      "Fasihi husaidia kuelewa utamaduni na hisia za watu — riwaya na tamthilia hufundisha maadili.",
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Hadithi ndefu inayozunguka wahusika na matukio kwa mtiririko.",
    },
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Kazi ya sanaa inayochezwa kwa uhai yenye wahusika na mazungumzo.",
    },
  ],
  questions: [
    bq({
      key: "kcse-f3-swa-fasi-1",
      difficulty: "foundation",
      prompt: "Taja sifa tatu za riwaya.",
      answer: text([
        "tabia, mandhari, mtiririko",
        "tabia na mandhari",
        "wahusika, matukio, maudhui",
      ]),
      finalAnswer: "Tabia, mandhari na mtiririko.",
      steps: [["Riwaya ina tabia na mandhari", "Sifa za riwaya", "B1"]],
    }),
    bq({
      key: "kcse-f3-swa-fasi-2",
      difficulty: "foundation",
      prompt: "Ni nini tamthilia?",
      answer: text([
        "kazi ya sanaa inayochezwa",
        "hadithi inayochezwa kwa uhai",
        "tamthilia ni igizo",
      ]),
      finalAnswer: "Tamthilia ni kazi ya sanaa inayochezwa kwa uhai.",
      steps: [["Tamthilia = igizo", "Ufafanuzi", "B1"]],
    }),
    bq({
      key: "kcse-f3-swa-fasi-3",
      difficulty: "standard",
      prompt: "Taja sifa mbili za ushairi wa Kiswahili.",
      answer: text([
        "vina na mizani",
        "mizani na misamiati",
        "vina, mizani, misamiati",
      ]),
      finalAnswer: "Vina na mizani (pia misamiati).",
      steps: [
        ["Ushairi una vina na mizani", "Sifa za ushairi", "M1"],
        ["Misamiati pia", "Sifa za ushairi", "A1"],
      ],
    }),
    bq({
      key: "kcse-f3-swa-fasi-4",
      difficulty: "standard",
      prompt: "Tofautisha fasihi simulizi na fasihi andishi.",
      answer: text([
        "simulizi = hadithi za mdomo; andishi = riwaya, tamthilia, mashairi",
        "simulizi ni mdomo; andishi ni maandishi",
      ]),
      finalAnswer:
        "Simulizi ni hadithi za mdomo; andishi ni riwaya, tamthilia na mashairi.",
      steps: [
        ["Simulizi = mdomo", "Tofauti", "M1"],
        ["Andishi = maandishi", "Tofauti", "A1"],
      ],
    }),
    bq({
      key: "kcse-f3-swa-fasi-5",
      difficulty: "advanced",
      prompt: "Eleza kwa nini riwaya hutumia 'mazungumzo' zaidi ya maelezo.",
      answer: text([
        "mazungumzo huonyesha tabia za wahusika na kusisimua msomaji",
        "mazungumzo huonyesha hisia na tabia",
      ]),
      finalAnswer:
        "Mazungumzo huonyesha tabia za wahusika na hufanya riwaya kuwa ya kusisimua.",
      steps: [
        ["Mazungumzo = tabia", "Kazi ya mazungumzo", "M1"],
        ["Hufanya riwaya ya kusisimua", "Faida ya mazungumzo", "A1"],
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
    "Boresha uelewa wa kusoma, kusikiliza na kuandika; jifunze insha, barua rasmi, ufupisho, ripoti na hotuba.",
  lesson: {
    objectives: [
      "Kuelewa hadithi na maswali ya ufahamu",
      "Kuandika insha, barua rasmi, ufupisho na ripoti",
      "Kutoa hotuba kwa mpangilio sahihi",
    ],
    explanation: [
      "Ufahamu ni uelewa wa maudhui unayosoma au kusikia. Kusoma kwa uelewa kunahitaji kusoma mara mbili, kutambua wazo kuu na kujibu maswali kwa ushahidi kutoka kwenye maandishi.",
      "Insha ni maandishi ya mawazo yako mwenyewe. Insha nzuri ina utangulizi, mwili na hitimisho. Barua rasmi ina mpangilio maalum: anwani, tarehe, anwani ya mpokeaji, somo, msisitizo, mwili na salamu.",
      "Ufupisho ni kufupisha hadithi kwa maneno machache bila kupoteza maana. Ripoti ni taarifa ya matukio au utafiti. Hotuba ni hotuba ya hadhara inayotumia lugha ya kusisimua na maelezo.",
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
        statement: "Anwani, tarehe, somo, msisitizo, mwili, salamu.",
      },
      {
        title: "Ufupisho",
        statement: "Maneno yako, mpangilio wa awali, hakuna maoni.",
      },
      {
        title: "Ripoti",
        statement: "Taarifa ya matukio au utafiti kwa mpangilio.",
      },
    ],
    workedExample: {
      problem: "Taja sehemu tatu za ripoti.",
      steps: [
        "Ripoti ina utangulizi, mwili na hitimisho.",
        "Mwili una matokeo na mapendekezo.",
      ],
      answer: "Utangulizi, mwili na hitimisho.",
    },
    commonMistakes: [
      "Kujibu maswali bila ushahidi",
      "Kutotumia lugha rasmi katika barua rasmi",
      "Kuongeza maoni katika ufupisho",
    ],
    realLifeLink:
      "Ujuzi wa kusoma na kuandika ni muhimu shuleni na kazini — ripoti na hotuba hutumika katika mihutano ya kikazi.",
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa maandishi",
      statement:
        "Insha: utangulizi, mwili, hitimisho. Barua rasmi: anwani, somo, mwili, salamu.",
    },
    {
      kind: "principle",
      title: "Ufupisho sahihi",
      statement: "Tumia maneno yako, ufuate mpangilio, usiongeze maoni.",
    },
  ],
  questions: [
    bq({
      key: "kcse-f3-swa-ufahamu-1",
      difficulty: "foundation",
      prompt: "Ni nini ufahamu?",
      answer: text([
        "uelewa wa maudhui",
        "kuelewa hadithi unayosoma",
        "ufahamu ni uelewa",
      ]),
      finalAnswer: "Ufahamu ni uelewa wa maudhui unayosoma au kusikia.",
      steps: [["Ufahamu = uelewa", "Ufafanuzi", "B1"]],
    }),
    bq({
      key: "kcse-f3-swa-ufahamu-2",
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
      key: "kcse-f3-swa-ufahamu-3",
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
      key: "kcse-f3-swa-ufahamu-4",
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
      key: "kcse-f3-swa-ufahamu-5",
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

/** KCSE Form 3 Kiswahili seed, kept separate from CBE grades. */
export const kcseKiswahiliForm3: GradeSeed = {
  subject: "kcse-kiswahili",
  grade: 3,
  strands: [
    {
      slug: "sarufi",
      title: "Sarufi",
      subStrands: [
        {
          slug: "sarufi-ya-kina",
          title: "Sarufi ya kina",
          description: "Umbo la nomino, mnyambuliko wa vitenzi na viunganishi.",
          concepts: [sarufiYaKina],
        },
      ],
    },
    {
      slug: "fasihi",
      title: "Fasihi",
      subStrands: [
        {
          slug: "fasihi-ya-kina",
          title: "Fasihi ya kina",
          description: "Riwaya, tamthilia, ushairi na fasihi simulizi.",
          concepts: [fasihiYaKina],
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
            "Kuelewa maandishi, kuandika insha, barua, ufupisho, ripoti na hotuba.",
          concepts: [ufahamuNaMaandishi],
        },
      ],
    },
    ...kcseKisF3ExpandA,
    ...kcseKisF3ExpandB,
  ],
};
