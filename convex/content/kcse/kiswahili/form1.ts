import type { GradeSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";
import {
  kcseKiswahiliF1FasihiExtras,
  kcseKiswahiliF1MaandishiExtras,
  kcseKiswahiliF1SarufiExtras,
  kcseKiswahiliF1UfahamuExtras,
} from "./form1_extra.ts";
import { kcseKisF1ExpandA } from "./form1_expand_a.ts";
import { kcseKisF1ExpandB } from "./form1_expand_b.ts";

const nomino = makeConcept({
  slug: "nomino-na-viashiria",
  title: "Nomino na viashiria",
  summary:
    "Tambua na tumia nomino za dhana, mahali na watu pamoja na viashiria vyake ipasavyo.",
  lesson: {
    objectives: [
      "Kutambua aina za nomino: dhahania, mahali na watu",
      "Kutumia viashiria vya nomino kwa usahihi",
      "Kutofautisha nomino ya dhahania na ya mahali",
    ],
    explanation: [
      "Nomino ni jina la kitu, mtu, wanyama, mahali au dhana. Nomino za watu ni kama 'Juma', 'mwalimu', 'daktari'. Nomino za wanyama ni 'ng'ombe', 'paka', 'ndovu'. Nomino za mahali ni 'shule', 'soko', 'nyumbani' — hizi huonyesha mahali pale kitendo kinapotokea.",
      "Nomino za dhahania zinaonyesha mambo yasiyoonekana kama hisia au mawazo: 'upendo', 'huzuni', 'wema', 'uchovu'. Hizo haziwezi kuguswa kwa mkono.",
      "Viashiria ni maneno yanayoashiria nomino. Kila nomino ina kivumishi chake kinacholingana nayo. Kwa mfano 'mtu huyu' (mtu = m), 'kiti hiki' (kiti = ki), 'nyumba ile' (nyumba = i). Kivumishi kinabadilika kulingana na ngeli ya nomino.",
    ],
    keyFacts: [
      {
        title: "Aina za nomino",
        statement:
          "Watu, wanyama, mahali na dhahania — kila aina ina kazi yake.",
      },
      {
        title: "Viashiria",
        statement:
          "Viashiria vinafanana na ngeli ya nomino: huyu, hii, li, vi, n, u.",
      },
      {
        title: "Nomino ya dhahania",
        statement:
          "Inaonyesha hisia au mawazo: furaha, hofu, wema — haionekani kwa macho.",
      },
    ],
    workedExample: {
      problem:
        "Taja aina ya nomino katika sentensi: 'Upendo wa mama hauwezi kulinganishwa.'",
      steps: [
        "'Upendo' ni nomino ya dhahania — hisia isiyoonekana.",
        "'Mama' ni nomino ya mtu.",
        "'Upendo' ndiyo nomino kuu ya sentensi hiyo.",
      ],
      answer: "'Upendo' ni nomino ya dhahania; 'Mama' ni nomino ya mtu.",
    },
    commonMistakes: [
      "Kuchanganya nomino ya mahali na ya dhahania",
      "Kushindwa kutambua viashiria vinavyolingana na nomino",
      "Kuita nomino za wanyama kama nomino za watu",
    ],
    realLifeLink:
      "Kujua nomino na viashiria husaidia kuandika sentensi sahihi na kuelewa hadithi unazosoma shuleni na nyumbani.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nomino",
      statement: "Nomino ni jina la mtu, kiumbe, kitu, mahali au dhana.",
    },
    {
      kind: "convention",
      title: "Kiashiria na ngeli",
      statement: "Kiashiria lazima lifanane na ngeli ya nomino inayorejelea.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-swa-nomino-1",
      "foundation",
      "Ni nomino gani ya mahali katika sentensi: 'Tulitembea sokoni jana asubuhi.'?",
      mcq(["Tulitembea", "sokoni", "jana", "asubuhi"], 1),
      "sokoni",
      ["'Sokoni' ni mahali — nomino ya mahali."],
    ),
    q1(
      "kcse-f1-swa-nomino-2",
      "foundation",
      "Ni nomino gani ya dhahania?",
      mcq(["Kitabu", "Happiness", "Mti", "Kiti"], 1),
      "Happiness",
      ["'Happiness' (furaha) ni hisia — nomino ya dhahania."],
    ),
    bq({
      key: "kcse-f1-swa-nomino-3",
      difficulty: "standard",
      prompt:
        "Tunga sentensi moja sahihi kwa kutumia nomino ya dhahania 'huzuni'.",
      answer: text([
        "Nilijisikia huzuni nilipofika nyumbani na kukuta nyumba imeharibiwa.",
        "Huzuni ilinizika niliposikia habari mbaya za shangazi yangu.",
      ]),
      finalAnswer:
        "Sentensi yoyote sahihi inayotumia 'huzuni' kama nomino ya dhahania.",
      steps: [
        [
          "'Huzuni' lazima itumike kama nomino ya dhahania (hisia).",
          "Dhahania haionekani kwa macho.",
          "M1",
        ],
        [
          "Sentensi iwe na muundo sahihi na maana wazi.",
          "Kila sentensi inahitaji mtendaji na kitendo.",
          "A1",
        ],
      ],
      notes: [
        "Sentensi nyingine zozote sahihi zinazotumia 'huzuni' zinakubalika.",
      ],
    }),
  ],
});

const vitenzi = makeConcept({
  slug: "vitenzi",
  title: "Vitenzi",
  summary:
    "Tambua na tumia vitenzi kwa nyakati tofauti na viambishi vya wakati.",
  lesson: {
    objectives: [
      "Kutambua vitenzi katika sentensi",
      "Kutumia nyakati za kisasa na za zamani kwa usahihi",
      "Kuelewa viambishi vya wakati vinavyoelekeza",
    ],
    explanation: [
      "Kitenzi ni neno linaloonyesha kitendo au hali: 'kula', 'kwenda', 'kusoma', 'kuwa'. Kila sentensi ya Kiswahili huwa na mtendaji (yeye anayefanya kitendo) na kitenzi.",
      "Nyakati za kisasa (present) zinaonyesha kitendo kinachoendelea au kilichozoea: 'Anasoma kitabu sasa' au 'Yeye hula ugali kila siku'. Nyakati za zamani (past) zinaonyesha kitendo kilichokamilika: 'Alisoma kitabu jana' au 'Walikwenda sokoni jana'.",
      "Kitenzi hubadilika kulingana na mtendaji wake. Kwa mfano 'ana-' kwa mtendaji wa mtu mmoja, 'wa-' kwa wengi. Kiambishi 'a-...-ki-' huonyesha kitendo kilichokuwa kinaendelea wakati fulani (kama 'alikuwa akisoma').",
    ],
    keyFacts: [
      {
        title: "Kitenzi",
        statement: "Neno linaloonyesha kitendo au hali: kula, kwenda, kuwa.",
      },
      {
        title: "Nyakati",
        statement: "Kisasa: anasoma, husoma. Zamani: alisoma, walikuenda.",
      },
      {
        title: "Mtendaji na kitenzi",
        statement: "Kitenzi lazima lifanane na mtendaji wake kwa umbo.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha kitenzi 'soma' kuwa wakati wa zamani kwa mtendaji 'yeye'.",
      steps: [
        "'Soma' ni kitenzi cha kitendo.",
        "Mtendaji 'yeye' (mtu mmoja) na wakati wa zamani hutumia kiambishi 'a-'.",
        "Matokeo: 'Alisoma' — alisoma kitabu jana.",
      ],
      answer: "Alisoma",
    },
    commonMistakes: [
      "Kuchanganya nyakati za kisasa na za zamani",
      "Kushindwa kutofautisha mtendaji mmoja na wengi",
      "Kuitumia kitenzi kisicho na mtendaji sahihi",
    ],
    realLifeLink:
      "Vitenzi ni moyo wa lugha — hujionyesha katika mazungumzo ya kila siku, barua na hadithi unazozisoma.",
  },
  principles: [
    {
      kind: "definition",
      title: "Kitenzi",
      statement: "Kitenzi ni neno linaloonyesha kitendo au hali.",
    },
    {
      kind: "convention",
      title: "Umbo la kitenzi",
      statement: "Kitenzi hubadilika kulingana na mtendaji na wakati.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-swa-vit-1",
      "foundation",
      "Ni kitenzi gani katika sentensi: 'Mtoto analia kwa sauti.'?",
      mcq(["Mtoto", "analia", "kwa", "sauti"], 1),
      "analia",
      ["'Analia' ni kitenzi — linaonyesha kitendo cha kulia."],
    ),
    q1(
      "kcse-f1-swa-vit-2",
      "standard",
      "Chagua umbo sahihi la kitenzi kwa wakati wa zamani: 'Yeye ___ shuleni jana.'",
      mcq(["anaenda", "alienda", "ataenda", "endesh"], 1),
      "alienda",
      ["'Jana' ni wakati wa zamani; mtendaji 'yeye' (moja) hutumia 'alienda'."],
    ),
    bq({
      key: "kcse-f1-swa-vit-3",
      difficulty: "standard",
      prompt:
        "Tunga sentensi moja kwa wakati wa zamani ukitumia kitenzi 'pika'.",
      answer: text([
        "Mama alipika wali jana jioni.",
        "Tulipika ugali jana usiku.",
      ]),
      finalAnswer:
        "Sentensi yoyote sahihi inayotumia kitenzi 'pika' kwa wakati wa zamani.",
      steps: [
        [
          "'Pika' lazima ibadilishwe kwa wakati wa zamani (kiambishi 'li-').",
          "Zamani hutumia viambishi vya 'li'.",
          "M1",
        ],
        [
          "Sentensi iwe na mtendaji, kitenzi na mtindo sahihi.",
          "Sentensi kamili ina sehemu zake.",
          "A1",
        ],
      ],
      notes: [
        "Sentensi nyingine zozote sahihi za wakati wa zamani zinakubalika.",
      ],
    }),
  ],
});

const fasihi = makeConcept({
  slug: "fasihi",
  title: "Fasihi",
  summary: "Tambua aina za fasihi: ushairi, riwaya, tamthilia na hadithi fupi.",
  lesson: {
    objectives: [
      "Kuelewa maana ya fasihi",
      "Kutofautisha ushairi, riwaya, tamthilia na hadithi fupi",
      "Kutambua sifa za kila aina ya fasihi",
    ],
    explanation: [
      "Fasihi ni kazi za sanaa za fasihi zinazojitokeza kwa lugha: mashairi, riwaya, tamthilia, hadithi fupi na nyimbo. Kila aina ina sifa zake za kipekee.",
      "Ushairi hutumia mistari na vina; mara nyingi huwa na vina na urudi wa sauti (rhyme). Mashairi hujieleza kwa ufupi na kwa msimbo — mshororo ni mstari mmoja wa shairi na seti ya mishororo huitwa 'kifungu'. Riwaya ni hadithi ndefu iliyoandikwa kwa vitabu — ina wahusika, matukio na njama.",
      "Tamthilia ni hadithi inayochezwa kwa jukwaani — ina wahusika, mazungumzo na 'vionjo' (stage directions). Hadithi fupi ni hadithi fupi iliyokamilika katika kurasa chache — huwa na mwanzo, katikati na mwisho.",
    ],
    keyFacts: [
      {
        title: "Ushairi",
        statement: "Mistari na vina; msimbo na ufupi.",
      },
      {
        title: "Riwaya",
        statement: "Hadithi ndefu katika vitabu — wahusika na njama.",
      },
      {
        title: "Tamthilia",
        statement: "Hadithi inayochezwa — mazungumzo na vionjo.",
      },
    ],
    workedExample: {
      problem:
        "Kitabu kina hadithi ndefu ya wahusika na matukio mengi. Ni aina gani ya fasihi?",
      steps: [
        "Hadithi ndefu katika kitabu = riwaya.",
        "Tamthilia huchezwa, si kusomwa tu.",
        "Ushairi ni mistari fupi, si hadithi ndefu.",
      ],
      answer: "Riwaya",
    },
    commonMistakes: [
      "Kuchanganya riwaya na hadithi fupi",
      "Kudhani ushairi lazima u-vee vina",
      "Kushindwa kutambua tamthilia kwa sababu ya mazungumzo",
    ],
    realLifeLink:
      "Fasihi husaidia kukuza mawazo, hisia na utamaduni — husomwa shuleni na pia kwa burudani nyumbani.",
  },
  principles: [
    {
      kind: "definition",
      title: "Fasihi",
      statement:
        "Fasihi ni sanaa ya lugha: mashairi, riwaya, tamthilia, hadithi.",
    },
    {
      kind: "property",
      title: "Sifa za tamthilia",
      statement: "Tamthilia huchezwa kwa jukwaani — ina mazungumzo na vionjo.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-swa-fasi-1",
      "foundation",
      "Ni aina gani ya fasihi inayochezwa kwa jukwaani?",
      mcq(["Ushairi", "Riwaya", "Tamthilia", "Hadithi fupi"], 2),
      "Tamthilia",
      ["Tamthilia ni hadithi inayochezwa kwa jukwaani."],
    ),
    q1(
      "kcse-f1-swa-fasi-2",
      "foundation",
      "Shairi lina mistari na vina. Ni aina gani ya fasihi?",
      mcq(["Riwaya", "Ushairi", "Tamthilia", "Insha"], 1),
      "Ushairi",
      ["Ushairi hutumia mistari na vina — si riwaya wala tamthilia."],
    ),
    bq({
      key: "kcse-f1-swa-fasi-3",
      difficulty: "standard",
      prompt:
        "Eleza tofauti kati ya riwaya na hadithi fupi kwa kutoa sifa mbili za kila moja.",
      answer: text([
        "Riwaya ni ndefu na ina wahusika wengi; hadithi fupi ni fupi na ina wahusika wachache.",
        "Riwaya huandikwa kwa vitabu; hadithi fupi kwa kurasa chache.",
      ]),
      finalAnswer:
        "Riwaya ni ndefu (vitabu, wahusika wengi); hadithi fupi ni fupi (kurasa chache, wahusika wachache).",
      steps: [
        [
          "Riwaya: ndefu, vitabu, wahusika wengi, matukio mengi.",
          "Kila aina ina sifa zake za kipekee.",
          "M1",
        ],
        [
          "Hadithi fupi: fupi, kurasa chache, wahusika wachache, matukio machache.",
          "Utofautishaji ni muhimu katika fasihi.",
          "A1",
        ],
      ],
      notes: ["Sentensi nyingine zinazolinganisha sifa sahihi zinakubalika."],
    }),
  ],
});

const ufahamu = makeConcept({
  slug: "ufahamu-wa-kusoma",
  title: "Ufahamu wa kusoma",
  summary: "Soma hadithi na kuelewa maana, wahusika na matukio muhimu.",
  lesson: {
    objectives: [
      "Kusoma hadithi kwa makini na kuelewa",
      "Kutambua wahusika na matukio muhimu",
      "Kujibu maswali kuhusu hadithi uliyosoma",
    ],
    explanation: [
      "Ufahamu wa kusoma ni uwezo wa kuelewa unachosoma — siyo tu kusoma maneno bali kuelewa maana yake. Unaposoma hadithi, uliza: nani wahusika? Wanafanya nini? Mahali gani? Na kwa nini?",
      "Hadithi huwa na mwanzo, katikati na mwisho. Mwanzo huanzisha wahusika na mandhari. Katikati kuna matukio muhimu yanayokwenda sambamba na njama (plot). Mwisho huwa na hitimisho — huenda ni wa furaha, huzuni au mafundisho.",
      "Kujibu maswali kuhusu hadithi: soma swali kwanza, kisha tafuta jibu kwenye hadithi. Maswali ya 'kwanini' yanahitajiuelewa sababu, siyo tu matukio. 'Mhusika alifanya nini?' — jibu ni kitendo; 'Kwa nini alifanya hivyo?' — jibu ni sababu au lengo.",
    ],
    keyFacts: [
      {
        title: "Sehemu za hadithi",
        statement:
          "Mwanzo (utangulizi), katikati (matukio), mwisho (hitimisho).",
      },
      {
        title: "Mhusika",
        statement:
          "Mhusika ni mtu au kiumbe kinachofanya kitendo katika hadithi.",
      },
      {
        title: "Njama",
        statement: "Njama ni mkondo wa matukio unaoendesha hadithi mbele.",
      },
    ],
    workedExample: {
      problem:
        "Hadithi: 'Amina alikwenda shambani na kupanda mbegu. Baada ya miezi mitatu, mimea ilikuwa imeota.' Mhusika ni nani?",
      steps: [
        "Mhusika ni yule anayefanya kitendo — hapa ni Amina.",
        "Amina alifanya kazi mbili: kwenda shambani na kupanda mbegu.",
        "Mwisho: mimea ilimea — hitimisho la kazi yake.",
      ],
      answer: "Mhusika ni Amina.",
    },
    commonMistakes: [
      "Kusoma bila kuelewa — kukariri maneno bila maana",
      "Kushindwa kutambua wahusika na matukio",
      "Kujibu maswali bila kutafuta ushahidi kwenye hadithi",
    ],
    realLifeLink:
      "Ufahamu wa kusoma unakusaidia kila mahali — kusoma hadithi, barua, taarifa na masomo mengine shuleni.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ufahamu",
      statement: "Uwezo wa kuelewa na kufasiri unachosoma.",
    },
    {
      kind: "principle",
      title: "Ushahidi kwenye hadithi",
      statement:
        "Majibu ya maswali yanatokana na matukio na sifa zilizomo kwenye hadithi.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-swa-ufahamu-1",
      "foundation",
      "Hadithi: 'Juma alichapa nguo na kuzifungia kwenye kabati.' Mhusika ni nani?",
      mcq(["Nguo", "Juma", "Kabati", "Hakuna"], 1),
      "Juma",
      ["Juma ndiye anayefanya matukio — chopping na kufungia."],
    ),
    q1(
      "kcse-f1-swa-ufahamu-2",
      "standard",
      "Ni sehemu gani ya hadithi huanza na huanzisha wahusika?",
      mcq(["Mwisho", "Mwanzo", "Katikati", "Hitimisho"], 1),
      "Mwanzo",
      ["Mwanzo huanzisha wahusika na mandhari — katikati huwa na matukio."],
    ),
    bq({
      key: "kcse-f1-swa-ufahamu-3",
      difficulty: "standard",
      prompt:
        "Hadithi: 'Kamau alifanya bidii masomoni na akafaulu mtihani wake.' Eleza kwa ufupi matukio mawili muhimu.",
      answer: text([
        "Kamau alifanya bidii masomoni.",
        "Kamau alifaulu mtihani.",
      ]),
      finalAnswer: "Alifanya bidii na akafaulu — matukio mawili muhimu.",
      steps: [
        [
          "Tafuta matukio muhimu kwenye hadithi.",
          "Matukio ni mambo yanayofanyika kwa wahusika.",
          "M1",
        ],
        [
          "Andika matukio mawili kwa ufupi na usahihi.",
          "Ufahamu unahitaji kuelewa hadithi nzima.",
          "A1",
        ],
      ],
      notes: [
        "Matukio mengine kama 'alifanya bidii' na 'akafaulu' yanakubalika.",
      ],
    }),
  ],
});

const insha = makeConcept({
  slug: "insha-na-maandishi",
  title: "Insha na maandishi",
  summary: "Jifunze kuandika insha rahisi na barua fupi kwa mpangilio sahihi.",
  lesson: {
    objectives: [
      "Kujua sehemu za insha: utangulizi, mwili na hitimisho",
      "Kuchagua mada na kuandika insha fupi",
      "Kuelewa mpangilio wa barua fupi",
    ],
    explanation: [
      "Insha ni maandishi yanayoelezea hoja fulani kwa mpangilio. Insha rahisi ina sehemu tatu: utangulizi (utangulizi wa mada), mwili (maelezo na hoja) na hitimisho (muhtasari au hitimisho la hoja).",
      "Insha ya utungulizi huanza kwa sentensi ya kwanza inayovutia — 'Mada yangu ni...' au 'Nilipoanza...'. Mwili una sentensi zinazozungumzia mada kwa mpangilio: kwanza unafafanua, kisha unatoa mifano, halafu unatoa hoja.",
      "Barua fupi (informal letter) ina mpangilio tofauti: anwani za mwandishi na mpendwa, salamu (Dear...), mwili wa barua, na hitimisho ('Yako kwa undani'). Barua fupi huwa na lengo maalum — mwaliko, shukrani, au habari.",
    ],
    keyFacts: [
      {
        title: "Sehemu za insha",
        statement: "Utangulizi, mwili, hitimisho — kila moja ina kazi yake.",
      },
      {
        title: "Barua fupi",
        statement: "Anwani, salamu, mwili, hitimisho — mpangilio maalum.",
      },
      {
        title: "Mada ya insha",
        statement: "Mada zinapaswa kuwa za kufahamika na za kuvutia.",
      },
    ],
    workedExample: {
      problem:
        "Andika sentensi ya utangulizi ya insha kuhusu 'Siku yangu ya kwanza shuleni'.",
      steps: [
        "Utangulizi lazima uvute na ueleze mada.",
        "Sentensi: 'Nilipokaribia shule kwa mara ya kwanza, nilijisikia msisimko na wasiwasi.'",
        "Inatambulisha mada na hisia — inashangaza msomaji.",
      ],
      answer:
        "Nilipokaribia shule kwa mara ya kwanza, nilijisikia msisimko na wasiwasi.",
    },
    commonMistakes: [
      "Kushauri tu bila kuandika — insha inahitaji maandishi kamili",
      "Kutokuweka mpangilio wa sehemu za insha",
      "Kuchanganya barua fupi na insha",
    ],
    realLifeLink:
      "Kujua kuandika insha na barua husaidia katika mitihani na mawasiliano ya kawaida — barua za shukrani, mialiko na taarifa.",
  },
  principles: [
    {
      kind: "definition",
      title: "Insha",
      statement:
        "Maandishi yanayoelezea hoja kwa mpangilio wa utangulizi, mwili, hitimisho.",
    },
    {
      kind: "convention",
      title: "Mpangilio wa barua",
      statement:
        "Barua fupi ina anwani, salamu, mwili na hitimisho kwa mpangilio maalum.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-swa-insha-1",
      "foundation",
      "Ni sehemu gani ya insha huanza na huanzisha mada?",
      mcq(["Mwili", "Utangulizi", "Hitimisho", "Muhtasari"], 1),
      "Utangulizi",
      ["Utangulizi huanza na mada na huvutia msomaji."],
    ),
    q1(
      "kcse-f1-swa-insha-2",
      "foundation",
      "Ni mpangilio gani sahihi wa barua fupi?",
      mcq(
        [
          "Salamu, anwani, mwili, hitimisho",
          "Anwani, salamu, mwili, hitimisho",
          "Mwili, anwani, salamu, hitimisho",
          "Hitimisho, anwani, mwili, salamu",
        ],
        1,
      ),
      "Anwani, salamu, mwili, hitimisho",
      ["Anwani huja kwanza, kisha salamu, mwili na hitimisho mwishoni."],
    ),
    bq({
      key: "kcse-f1-swa-insha-3",
      difficulty: "standard",
      prompt:
        "Andika sentensi ya utangulizi ya insha kuhusu 'Likizo yangu ya kupendeza'.",
      answer: text([
        "Likizo yangu ya mwisho ilikuwa ya kupendeza kwa sababu nilitembea pwani na kukutana na familia yangu.",
        "Nilipofika nyumbani kwa likizo, nilifurahi kuona familia yangu na marafiki zangu.",
      ]),
      finalAnswer:
        "Sentensi ya utangulizi inayovutia na kuonyesha mada ya likizo.",
      steps: [
        [
          "Utangulizi lazima uvute na uonyeshe mada.",
          "Sentensi ya kwanza inapaswa kuwa ya kuvutia.",
          "M1",
        ],
        [
          "Sentensi iwe na muundo sahihi na maana ya likizo.",
          "Insha inahitaji mtindo sahihi.",
          "A1",
        ],
      ],
      notes: ["Sentensi nyingine za kuvutia zinazohusu likizo zinakubalika."],
    }),
  ],
});

/** KCSE Form 1 Kiswahili seed, kept separate from CBE Kiswahili grades. */
export const kcseKiswahiliForm1: GradeSeed = {
  subject: "kcse-kiswahili",
  grade: 1,
  strands: [
    {
      slug: "sarufi",
      title: "Sarufi",
      subStrands: [
        {
          slug: "nomino",
          title: "Nomino",
          description: "Aina za nomino na viashiria.",
          concepts: [nomino],
        },
        {
          slug: "vitenzi",
          title: "Vitenzi",
          description: "Nyakati na umbo la vitenzi.",
          concepts: [vitenzi],
        },
        ...kcseKiswahiliF1SarufiExtras,
      ],
    },
    {
      slug: "fasihi",
      title: "Fasihi",
      subStrands: [
        {
          slug: "aina-za-fasihi",
          title: "Aina za fasihi",
          description: "Ushairi, riwaya, tamthilia na hadithi fupi.",
          concepts: [fasihi],
        },
        ...kcseKiswahiliF1FasihiExtras,
      ],
    },
    {
      slug: "ufahamu",
      title: "Ufahamu na Kusoma",
      subStrands: [
        {
          slug: "kusoma-na-kuelewa",
          title: "Kusoma na kuelewa",
          description: "Kuelewa hadithi na majibu ya maswali.",
          concepts: [ufahamu],
        },
        ...kcseKiswahiliF1UfahamuExtras,
      ],
    },
    {
      slug: "maandishi",
      title: "Insha na Maandishi",
      subStrands: [
        {
          slug: "insha",
          title: "Insha",
          description: "Kuandika insha na barua fupi.",
          concepts: [insha],
        },
        ...kcseKiswahiliF1MaandishiExtras,
      ],
    },
    ...kcseKisF1ExpandA,
    ...kcseKisF1ExpandB,
  ],
};
