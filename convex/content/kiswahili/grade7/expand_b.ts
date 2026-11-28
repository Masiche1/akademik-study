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

/* KICD Kiswahili Gredi 7 — expansion strand (b).
 * Covers NEW topics not in the existing strands (kusikiliza,
 * kusoma, sarufi, kuandika) or expand_a (hotuba na mjadala):
 * fasihi simulizi — tamthilia na mashairi; lugha — nahau,
 * misemo na barua rasmi.
 * Question keys are prefixed "k7b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const vipengeleTamthilia = table(
  ["Kipengele", "Kazi", "Mfano"],
  [
    ["Wahusika", "Watu wanaocheza vitendo", "Mama, baba, mwalimu"],
    ["Mandhari", "Mahali pa tukio", "Darasa, shamba, mji"],
    ["Wakati", "Muda unaotokea", "Asubuhi, kisasa, zamani"],
    ["Vitendo", "Matukio yanayofanyika", "Kusuluhishwa, kugombana"],
    ["Mazungumzo", "Maneno ya wahusika", "Mazungumzo ya Khalifa na Zaina"],
    ["Mhimili", "Mada kuu ya tamthilia", "Uaminifu katika urafiki"],
  ],
  "Vipengele vya tamthilia",
);

const muundoTamthilia = flow(
  "Muundo wa tamthilia",
  [
    ["Utangulizi", "Kuingiza wahusika, mandhari na wakati.", "check"],
    ["Mgogoro", "Matatizo yanayozuka miongoni mwa wahusika.", "people"],
    ["Kitindi cha juu", "Kitovu cha mgogoro; msukosuko wake.", "people"],
    ["Hitimisho", "Kutatua matukio na kufunzaWasomaji.", "check"],
  ],
  { caption: "Hatua za tamthilia." },
);

const vipengeleShairi = table(
  ["Kipengele", "Maelezo", "Mfano"],
  [
    [
      "Mistari",
      "Mstari ni mstari mmoja wa shairi",
      "Tunaenda shambani — mstari 1",
    ],
    ["Vina", "Mistari inayolingana sauti mwishoni", "ndani, shambani"],
    ["Mizani", "Kipimo cha silabi", "Tunavyohesabu neno kwa neno"],
    ["Mhimili", "Ujumbe mkuu wa shairi", "Uaminifu katika kazi"],
  ],
  "Vipengele vya shairi",
);

const nahauJedwali = table(
  ["Nahau", "Maana ya moja kwa moja", "Maana halisi"],
  [
    [
      "Kupiga kelele",
      "Kugonga kelele kwa mikono",
      "Kulalamika sana au kuumizwa moyoni",
    ],
    ["Kufa roho", "Kufa kiini cha mwili", "Kufa kabisa"],
    ["Kunywa mate", "Kunywa mate halisi", "Kutamani sana kitu"],
    ["Tumbo la moto", "Tumbo linalochoma", "Hasira kali"],
    ["Moyo wa chuma", "Moyo unaotengenezwa kwa chuma", "Ujasiri na subira"],
    ["Kunyakua shilingi", "Kuchukua shilingi kwa nguvu", "Kuiba"],
  ],
  "Mifano ya nahau",
);

const sehemuBaruaRasmi = table(
  ["Sehemu", "Kazi"],
  [
    ["Anwani ya mtoa barua", "Jina, cheo na anwani ya mtoa"],
    ["Anwani ya mpokeaji", "Jina na anwani ya mpokeaji"],
    ["Tarehe na namba ya kumbukumbu", "Muda na kumbukumbu"],
    ["Salamu", "Mahojiano ya heshima"],
    ["Mwili", "Sababu na maelezo kamili"],
    ["Hitimisho na sahihi", "Muhtasari na saini"],
  ],
  "Sehemu za barua rasmi",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Fasihi                                                */
/* ------------------------------------------------------------------ */

const tamthilia = makeConcept({
  slug: "tamthilia",
  title: "Tamthilia",
  summary:
    "Tamthilia ni tanzu ya fasihi simulizi inayowasilishwa kwa vitendo. Ina vipengele kama wahusika, mandhari, wakati na mazungumzo.",
  lesson: {
    objectives: [
      "Kueleza tamthilia ni nini",
      "Kutaja vipengele vya tamthilia",
      "Kueleza muundo wa tamthilia",
      "Kulinganisha tamthilia na hadithi na mashairi",
    ],
    explanation: [
      "Tamthilia ni tanzu ya fasihi simulizi inayosimuliwa jukwaani na mwigizaji, au kusomwa kama maandishi. Tofauti na hadithi inayosimuliwa kwa maneno na vitendo vya moja kwa moja, tamthilia hutumia wahusika wanaocheza matukio kwenye mandhari fulani.",
      "Vipengele vya tamthilia ni vipengele vyake vya msingi. Wahusika ni watu wanaocheza vitendo; mandhari ni mahali pa tukio; wakati ni muda unaotokea; vitendo ni matukio yanayofanyika; mazungumzo ni maneno yanayosemwa na wahusika; mhimili ni mada kuu.",
      "Muundo wa tamthilia unaanza kwa utangulizi wa kuingiza wahusika na mandhari, kisha mgogoro unatokea miongoni mwa wahusika. Kitovu cha tamthilia ni mgogoro; baadaye hitimisho hutatua matukio na kufunza hadhira.",
      "Tamthilia hutofautiana na hadithi (ambayo ni simulizi ya matukio kwa maneno), na na mashairi (ambayo ni maneno yanayopangwa kwa vina na mizani). Tamthilia inahitaji mwigizaji, jukwaa na uigizaji.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement: "Tanzu ya fasihi simulizi inayotumia vitendo.",
      },
      {
        title: "Wahusika",
        statement: "Watu wanaocheza vitendo katika tamthilia.",
      },
      {
        title: "Mgogoro",
        statement:
          "Kitovu cha tamthilia; matatizo yanayozuka miongoni mwa wahusika.",
      },
      {
        title: "Hitimisho",
        statement: "Sehemu inayotatua matukio na kufunza hadhira.",
      },
    ],
    workedExample: {
      problem: "Tambua kipengele: 'Shamba la Khalifa, jioni ya Jumamosi.'",
      diagram: vipengeleTamthilia,
      steps: [
        "'Shamba' ni mahali — kipengele cha mandhari.",
        "'Jioni ya Jumamosi' ni muda — kipengele cha wakati.",
        "Tamthilia hutumia vipengele hivi kuunda mandhari.",
      ],
      answer: "Sentensi hiyo ina mandhari na wakati.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na hadithi",
      "Kusahau vitendo kama kipengele vya tamthilia",
      "Kuti consider mazungumzo kama sehemu ya tamthilia",
      "Kuandika tamthilia bila mgogoro",
    ],
    realLifeLink:
      "Shule huwasilisha tamthilia kwenye sherehe za tamthilia, tamasha la tamthilia na tamthilia za Kiikwanjua. Ujuzi wa vipengele hukusaidia kuelewa na kuandika tamthilia.",
    diagrams: [vipengeleTamthilia, muundoTamthilia],
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement: "Tamthilia ni tanzu ya fasihi simulizi inayotumia vitendo.",
    },
    {
      kind: "convention",
      title: "Vipengele vya tamthilia",
      statement:
        "Tamthilia ina wahusika, mandhari, wakati, vitendo, mazungumzo na mhimili.",
    },
    {
      kind: "convention",
      title: "Mgogoro",
      statement:
        "Mgogoro ni kitovu cha tamthilia; kukosa mgogoro hufanya tamthilia kuchosha.",
    },
    {
      kind: "convention",
      title: "Hitimisho",
      statement: "Hitimisho la tamthilia hutatua matukio na kufunza hadhira.",
    },
  ],
  questions: [
    q1(
      "k7b-tamthilia-01",
      "foundation",
      "Tamthilia ni tanzu gani ya fasihi?",
      mcq(
        [
          "Fasihi simulizi",
          "Fasihi ya fasihi",
          "Fasihi ya sanaa",
          "Fasihi ya awali",
        ],
        0,
      ),
      "Fasihi simulizi",
      ["Tamthilia ni tanzu ya fasihi simulizi."],
    ),
    q1(
      "k7b-tamthilia-02",
      "foundation",
      "Vipengele vya tamthilia ni nini?",
      mcq(
        [
          "Maneno, vina na mizani",
          "Wahusika, mandhari na vitendo",
          "Sauti, mwili na imani",
          "Ujumbe, mtindo na hadhira",
        ],
        1,
      ),
      "Wahusika, mandhari na vitendo",
      [
        "Tamthilia ina vipengele vya wahusika, mandhari, wakati, vitendo, mazungumzo na mhimili.",
      ],
      vipengeleTamthilia,
    ),
    q1(
      "k7b-tamthilia-03",
      "foundation",
      "Wahusika katika tamthilia ni nani?",
      mcq(
        [
          "Watu wanaosikiliza",
          "Watu wanaocheza vitendo",
          "Watu wanaoandika",
          "Watu wanaosoma",
        ],
        1,
      ),
      "Watu wanaocheza vitendo",
      ["Wahusika ni watu wanaocheza vitendo katika tamthilia."],
    ),
    q1(
      "k7b-tamthilia-04",
      "foundation",
      "Mandhari katika tamthilia ni nini?",
      mcq(
        [
          "Muda wa tukio",
          "Mahali pa tukio",
          "Mwanzo wa hadithi",
          "Mwisho wa tamthilia",
        ],
        1,
      ),
      "Mahali pa tukio",
      ["Mandhari ni mahali pa tukio katika tamthilia."],
    ),
    q1(
      "k7b-tamthilia-05",
      "foundation",
      "Wakati katika tamthilia ni nini?",
      mcq(
        [
          "Muda wa tukio",
          "Mahali pa tukio",
          "Mwanzo wa tamthilia",
          "Mwisho wa tamthilia",
        ],
        0,
      ),
      "Muda wa tukio",
      ["Wakati ni muda unaotokea katika tamthilia."],
    ),
    q1(
      "k7b-tamthilia-06",
      "foundation",
      "Mazungumzo katika tamthilia ni nini?",
      mcq(
        [
          "Maneno ya msanidi",
          "Maneno yanayosemwa na wahusika",
          "Maneno ya hadhira",
          "Maneno ya mwongozaji",
        ],
        1,
      ),
      "Maneno yanayosemwa na wahusika",
      ["Mazungumzo ni maneno yanayosemwa na wahusika."],
    ),
    q1(
      "k7b-tamthilia-07",
      "foundation",
      "Mhimili wa tamthilia ni nini?",
      mcq(
        [
          "Mada kuu ya tamthilia",
          "Muda wa tamthilia",
          "Mahali pa tamthilia",
          "Watu wa tamthilia",
        ],
        0,
      ),
      "Mada kuu ya tamthilia",
      ["Mhimili ni mada kuu ya tamthilia."],
    ),
    q1(
      "k7b-tamthilia-08",
      "foundation",
      "Vitendo katika tamthilia ni nini?",
      mcq(
        [
          "Maneno ya wahusika",
          "Matukio yanayofanyika",
          "Mahali pa tukio",
          "Mada ya tamthilia",
        ],
        1,
      ),
      "Matukio yanayofanyika",
      ["Vitendo ni matukio yanayofanyika katika tamthilia."],
    ),
    q1(
      "k7b-tamthilia-11",
      "standard",
      "Tazama sentensi: 'Darasa la mwalimu, asubuhi.'",
      mcq(
        [
          "Mandhari na wakati",
          "Wahusika na vitendo",
          "Mazungumzo na mhimili",
          "Wakati na mazungumzo",
        ],
        0,
      ),
      "Mandhari na wakati",
      ["'Darasa' ni mahali (mandhari); 'asubuhi' ni muda (wakati)."],
      passage(
        "prose",
        ["Darasa la mwalimu, asubuhi. Wahusika wa tamthilia wadakuja."],
        { title: "Mfano wa tamthilia" },
      ),
    ),
    q1(
      "k7b-tamthilia-12",
      "standard",
      "Kitovu cha tamthilia ni nini?",
      mcq(["Wahusika", "Mandhari", "Mgogoro", "Mazungumzo"], 2),
      "Mgogoro",
      ["Mgogoro ni kitovu cha tamthilia."],
      muundoTamthilia,
    ),
    q1(
      "k7b-tamthilia-13",
      "standard",
      "Utangulizi wa tamthilia hufanya nini?",
      mcq(
        [
          "Kutoa hitimisho",
          "Kuingiza wahusika, mandhari na wakati",
          "Kutoa mgogoro",
          "Kutoa maneno ya mwisho",
        ],
        1,
      ),
      "Kuingiza wahusika, mandhari na wakati",
      ["Utangulizi huingiza vipengele vya tamthilia."],
      muundoTamthilia,
    ),
    q1(
      "k7b-tamthilia-14",
      "standard",
      "Hitimisho la tamthilia hufanya nini?",
      mcq(
        [
          "Kuingiza wahusika",
          "Kutoa mgogoro",
          "Kutatua matukio na kufunza hadhira",
          "Kutoa vitendo",
        ],
        2,
      ),
      "Kutatua matukio na kufunza hadhira",
      ["Hitimisho hutatua matukio na kufunza hadhira."],
      muundoTamthilia,
    ),
    q1(
      "k7b-tamthilia-15",
      "standard",
      "Andika kipengele cha tamthilia kinachohusiana na mahali: ______.",
      text(["mandhari", "mahali"]),
      "Mandhari",
      ["Mandhari ni mahali pa tukio katika tamthilia."],
    ),
    q1(
      "k7b-tamthilia-16",
      "standard",
      "Ni sentensi ipi ni mazungumzo ya tamthilia?",
      mcq(
        [
          "Nataka kwenda shuleni.",
          "Hujambo, Khalifa! Una ambaje?",
          "Huu ni darasa.",
          "Asubuhi hii.",
        ],
        1,
      ),
      "Hujambo, Khalifa! Una ambaje?",
      ["Mazungumzo ni maneno yanayosemwa na wahusika."],
      passage(
        "dialogue",
        [
          "Khalifa: Hujambo, Zaina! Una ambaje?",
          "Zaina: Sijambo, Khalifa. Nina habari njema.",
        ],
        { title: "Mazungumzo ya tamthilia" },
      ),
    ),
    q1(
      "k7b-tamthilia-17",
      "standard",
      "Kwa nini mgogoro ni muhimu katika tamthilia?",
      mcq(
        [
          "Kwa sababu mgogoro ni kitovu cha tamthilia",
          "Kwa sababu mgogoro ni ushauri",
          "Kwa sababu mgogoro ni vina",
          "Kwa sababu mgogoro ni mizani",
        ],
        0,
      ),
      "Kwa sababu mgogoro ni kitovu cha tamthilia",
      ["Mgogoro hutengeneza msukosuko wa tamthilia."],
    ),
    q1(
      "k7b-tamthilia-18",
      "standard",
      "Tazama jedwali. Kipengele gani kinahusu 'Darasa la mwalimu'?",
      mcq(["Wahusika", "Mandhari", "Wakati", "Mazungumzo"], 1),
      "Mandhari",
      ["'Darasa la mwalimu' ni mahali — mandhari."],
      vipengeleTamthilia,
    ),
    q1(
      "k7b-tamthilia-19",
      "standard",
      "Tamthilia inahitaji nini zaidi ya hadithi?",
      mcq(
        [
          "Vina na mizani",
          "Mwigizaji na jukwaa",
          "Kamusi na kamusi ya maneno",
          "Vina vya kusini",
        ],
        1,
      ),
      "Mwigizaji na jukwaa",
      ["Tamthilia inahitaji mwigizaji na jukwaa kwa uigizaji."],
    ),
    q1(
      "k7b-tamthilia-21",
      "advanced",
      "Tamthilia ya 'Shamba la Khalifa' ina vitendo vya nani?",
      mcq(["Wahusika wa tamthilia", "Hadhira", "Mwigizaji", "Mwandishi"], 0),
      "Wahusika wa tamthilia",
      ["Vitendo ni matukio yanayofanyika na wahusika."],
      passage(
        "prose",
        ["Shamba la Khalifa, jioni ya Jumamosi. Wahusika wanacheza vitendo."],
        { title: "Mfano wa tamthilia" },
      ),
    ),
    q1(
      "k7b-tamthilia-22",
      "advanced",
      "Kwa nini tamthilia inahitaji mwigizaji?",
      mcq(
        [
          "Kwa sababu mwigizaji ni mhimili",
          "Kwa sababu tamthilia hutumia vitendo",
          "Kwa sababu mwigizaji ni vina",
          "Kwa sababu tamthilia ni shairi",
        ],
        1,
      ),
      "Kwa sababu tamthilia hutumia vitendo",
      ["Tamthilia hutumia vitendo ya kuigizwa na mwigizaji."],
    ),
    q1(
      "k7b-tamthilia-23",
      "advanced",
      "Ni kipengele gani kinahusiana na 'Muda wa tamthilia'?",
      mcq(["Mandhari", "Wakati", "Wahusika", "Mazungumzo"], 1),
      "Wakati",
      ["Wakati ni muda wa tamthilia."],
    ),
    bq({
      key: "k7b-tamthilia-31",
      difficulty: "advanced",
      prompt: "Taja vipengele vitatu vya tamthilia na maelezo yake.",
      answer: text([
        "wahusika mandhari wakati",
        "wahusika na mandhari",
        "mandhari na wakati",
      ]),
      finalAnswer:
        "Wahusika (watu wanaocheza vitendo), mandhari (mahali pa tukio), wakati (muda wa tukio).",
      steps: [
        [
          "Wahusika: watu wanaocheza vitendo.",
          "Kipengele cha kwanza cha tamthilia.",
          "B1",
        ],
        [
          "Mandhari: mahali pa tukio.",
          "Kipengele cha pili cha tamthilia.",
          "B1",
        ],
        ["Wakati: muda wa tukio.", "Kipengele cha tatu cha tamthilia.", "B1"],
      ],
      notes: ["Kipengele vyote vitatu lazima vitajwe."],
      diagram: vipengeleTamthilia,
    }),
  ],
});

const mashairi = makeConcept({
  slug: "mashairi",
  title: "Mashairi: vipengele na aina",
  summary:
    "Shairi ni tanzu ya fasihi yenye mistari, vina, mizani na mhimili. Aina za mashairi ni za kimapokeo na za kisasa.",
  lesson: {
    objectives: [
      "Kueleza shairi ni nini",
      "Kutaja vipengele vya shairi",
      "Kueleza aina za mashairi",
      "Kutofautisha vina na mizani",
    ],
    explanation: [
      "Shairi ni tanzu ya fasihi inayotumia maneno yaliyopangwa kwa mpangilio. Shairi lina mistari (mistari ya maneno), vina (sauti zinazolingana), mizani (kipimo cha silabi) na mhimili (mada kuu).",
      "Mistari ni mistari ya maneno yanayoundwa kwa shairi. Vina ni sauti zinazolingana mwishoni mwa mistari, kama 'ndani' na 'shambani'. Mizani ni kipimo cha silabi au sauti; kimapokeo hutumia mizani ya maneno, kisasa hutumia mizani ya silabi.",
      "Aina za mashairi ni za kimapokeo (mpangilio wa jadi, vina na mizani) na za kisasa (mtindo wa kisasa, vina na mizani za kisasa). Shairi la kimapokeo hutumia vina vya jadi; shairi la kisasa hutumia vina vya kisasa.",
      "Mhimili ni mada kuu ya shairi; ushauri ni wazo la kufunza; mtindo ni umbo la maneno. Shairi hutumia maneno mafupi, vina na mizani ili kuleta hisia.",
    ],
    keyFacts: [
      {
        title: "Shairi",
        statement: "Tanzu ya fasihi yenye mistari, vina, mizani na mhimili.",
      },
      {
        title: "Vina",
        statement: "Sauti zinazolingana mwishoni mwa mistari.",
      },
      {
        title: "Mizani",
        statement: "Kipimo cha silabi au sauti.",
      },
      {
        title: "Mhimili",
        statement: "Mada kuu ya shairi.",
      },
    ],
    workedExample: {
      problem:
        "Tambua kipengele: 'Shamba ni uncleari.' — 'ndani' na 'shambani' vina vina vinavyolingana.",
      diagram: vipengeleShairi,
      steps: [
        "'ndani' na 'shambani' vina vina vinavyolingana — kipengele cha vina.",
        "Mistari ya shairi hutumia vina ili kuunda mwimbaji.",
        "Shairi hutumia vina na mizani ili kuleta usikilizaji.",
      ],
      answer: "'ndani' na 'shambani' ni vina vya shairi.",
    },
    commonMistakes: [
      "Kuchanganya vina na mizani",
      "Kusasisha mistari na vina",
      "Kuita shairi ni hadithi",
      "Kukosa kutofautisha aina za mashairi",
    ],
    realLifeLink:
      "Mashairi hutumika kwenye tamasha la mashairi, tamthilia za muziki, nyimbo za kienyeji na mashairi ya shule. Ujuzi wa vipengele hukusaidia kuelewa na kuandika mashairi.",
    diagrams: [vipengeleShairi],
  },
  principles: [
    {
      kind: "definition",
      title: "Shairi",
      statement:
        "Shairi ni tanzu ya fasihi yenye mistari, vina, mizani na mhimili.",
    },
    {
      kind: "convention",
      title: "Vina",
      statement: "Vina ni sauti zinazolingana mwishoni mwa mistari.",
    },
    {
      kind: "convention",
      title: "Mizani",
      statement: "Mizani ni kipimo cha silabi au sauti.",
    },
    {
      kind: "convention",
      title: "Aina za mashairi",
      statement: "Aina za mashairi ni za kimapokeo na za kisasa.",
    },
  ],
  questions: [
    q1(
      "k7b-mashairi-01",
      "foundation",
      "Shairi ni tanzu gani ya fasihi?",
      mcq(
        [
          "Fasihi simulizi",
          "Fasihi ya fasihi",
          "Fasihi ya sanaa",
          "Fasihi ya awali",
        ],
        1,
      ),
      "Fasihi ya fasihi",
      ["Shairi ni tanzu ya fasihi ya fasihi."],
    ),
    q1(
      "k7b-mashairi-02",
      "foundation",
      "Vipengele vya shairi ni nini?",
      mcq(
        [
          "Wahusika, mandhari, wakati",
          "Mistari, vina, mizani na mhimili",
          "Mazungumzo, vitendo, mhimili",
          "Vina, mizani, mandhari",
        ],
        1,
      ),
      "Mistari, vina, mizani na mhimili",
      ["Shairi ina mistari, vina, mizani na mhimili."],
      vipengeleShairi,
    ),
    q1(
      "k7b-mashairi-03",
      "foundation",
      "Mistari katika shairi ni nini?",
      mcq(
        [
          "Sauti zinazolingana",
          "Mistari ya maneno",
          "Mada kuu",
          "Kipimo cha silabi",
        ],
        1,
      ),
      "Mistari ya maneno",
      ["Mistari ni mistari ya maneno yanayoundwa kwa shairi."],
    ),
    q1(
      "k7b-mashairi-04",
      "foundation",
      "Vina katika shairi ni nini?",
      mcq(
        [
          "Mistari ya maneno",
          "Sauti zinazolingana mwishoni mwa mistari",
          "Mada kuu",
          "Kipimo cha silabi",
        ],
        1,
      ),
      "Sauti zinazolingana mwishoni mwa mistari",
      ["Vina ni sauti zinazolingana mwishoni mwa mistari."],
    ),
    q1(
      "k7b-mashairi-05",
      "foundation",
      "Mizani katika shairi ni nini?",
      mcq(
        [
          "Mistari ya maneno",
          "Sauti zinazolingana",
          "Kipimo cha silabi au sauti",
          "Mada kuu",
        ],
        2,
      ),
      "Kipimo cha silabi au sauti",
      ["Mizani ni kipimo cha silabi au sauti."],
    ),
    q1(
      "k7b-mashairi-06",
      "foundation",
      "Mhimili wa shairi ni nini?",
      mcq(
        [
          "Mistari ya maneno",
          "Sauti zinazolingana",
          "Kipimo cha silabi",
          "Mada kuu ya shairi",
        ],
        3,
      ),
      "Mada kuu ya shairi",
      ["Mhimili ni mada kuu ya shairi."],
    ),
    q1(
      "k7b-mashairi-07",
      "foundation",
      "Aina za mashairi ni gani?",
      mcq(
        [
          "Ya kimapokeo na ya kisasa",
          "Ya hadithi na ya tamthilia",
          "Ya barua na ya hotuba",
          "Ya nyimbo na ya kwenye shairi",
        ],
        0,
      ),
      "Ya kimapokeo na ya kisasa",
      ["Aina za mashairi ni za kimapokeo na za kisasa."],
    ),
    q1(
      "k7b-mashairi-08",
      "foundation",
      "Shairi la kimapokeo hutumia nini?",
      mcq(
        [
          "Vina vya kisasa",
          "Mizani ya kisasa",
          "Vina na mizani za jadi",
          "Maneno ya kisasa",
        ],
        2,
      ),
      "Vina na mizani za jadi",
      ["Shairi la kimapokeo hutumia vina na mizani za jadi."],
    ),
    q1(
      "k7b-mashairi-11",
      "standard",
      "Tazama shairi: 'Tunaenda shambani / tunaenda shuleni'.",
      mcq(["Mistari", "Vina", "Mizani", "Mhimili"], 1),
      "Vina",
      ["'shambani' na 'shuleni' vina vina vinavyolingana — vina."],
      passage("prose", ["Tunaenda shambani / tunaenda shuleni."], {
        title: "Mfano wa shairi",
      }),
    ),
    q1(
      "k7b-mashairi-12",
      "standard",
      "Ni sentensi ipi ni vina vya shairi?",
      mcq(
        [
          "Tunaenda shambani.",
          "Tunaenda shuleni.",
          "shambani na shuleni",
          "Tunaenda shambani / Tunaenda shuleni.",
        ],
        2,
      ),
      "shambani na shuleni",
      ["Vina ni sauti zinazolingana mwishoni mwa mistari."],
    ),
    q1(
      "k7b-mashairi-13",
      "standard",
      "Mizani ya kimapokeo hutumia nini?",
      mcq(["Silabi", "Maneno", "Mizani ya kisasa", "Vina vya kisasa"], 1),
      "Maneno",
      ["Mizani ya kimapokeo hutumia maneno; ya kisasa hutumia silabi."],
    ),
    q1(
      "k7b-mashairi-14",
      "standard",
      "Mizani ya kisasa hutumia nini?",
      mcq(["Maneno", "Silabi", "Vina", "Mistari"], 1),
      "Silabi",
      ["Mizani ya kisasa hutumia silabi."],
    ),
    q1(
      "k7b-mashairi-15",
      "standard",
      "Andika kipengele cha shairi kinachohusiana na mada: ______.",
      text(["mhimili", "mada kuu", "us-hauri"]),
      "Mhimili",
      ["Mhimili ni mada kuu ya shairi."],
    ),
    q1(
      "k7b-mashairi-16",
      "standard",
      "Ni sentensi ipi ni ushauri wa shairi?",
      mcq(
        [
          "Tunaenda shambani.",
          "Tunaenda shuleni.",
          "Tuweke bidii katika kazi.",
          "Huu ni shairi.",
        ],
        2,
      ),
      "Tuweke bidii katika kazi.",
      ["Ushauri ni wazo la kufunza."],
    ),
    q1(
      "k7b-mashairi-17",
      "standard",
      "Kwa nini shairi hutumia vina?",
      mcq(
        [
          "Kwa sababu vina ni mzani",
          "Kwa sababu vina hufanya shairi kusikika vizuri",
          "Kwa sababu vina ni mhimili",
          "Kwa sababu vina ni mistari",
        ],
        1,
      ),
      "Kwa sababu vina hufanya shairi kusikika vizuri",
      ["Vina hufanya shairi kusikika vizuri."],
    ),
    q1(
      "k7b-mashairi-18",
      "standard",
      "Tazama jedwali. Kipengele gani kinahusu 'Kipimo cha silabi'?",
      mcq(["Mistari", "Vina", "Mizani", "Mhimili"], 2),
      "Mizani",
      ["Mizani ni kipimo cha silabi au sauti."],
      vipengeleShairi,
    ),
    q1(
      "k7b-mashairi-19",
      "standard",
      "Ni sentensi ipi ni shairi la kisasa?",
      mcq(
        [
          "Shairi la kimapokeo",
          "Shairi la kisasa",
          "Shairi la jadi",
          "Shairi la zamani",
        ],
        1,
      ),
      "Shairi la kisasa",
      ["Shairi la kisasa hutumia vina na mizani za kisasa."],
    ),
    q1(
      "k7b-mashairi-21",
      "advanced",
      "Shairi 'Tunaenda shambani / Tunaenda shuleni' unaaina gani?",
      mcq(["Ya kimapokeo", "Ya kisasa", "Ya hadithi", "Ya tamthilia"], 1),
      "Ya kisasa",
      ["Shairi hili lina vina na mizani za kisasa."],
      passage("prose", ["Tunaenda shambani / tunaenda shuleni."], {
        title: "Mfano wa shairi",
      }),
    ),
    q1(
      "k7b-mashairi-22",
      "advanced",
      "Kwa nini mizani ni muhimu katika shairi?",
      mcq(
        [
          "Kwa sababu mizani ni mhimili",
          "Kwa sababu mizani hupima silabi na sauti",
          "Kwa sababu mizani ni vina",
          "Kwa sababu mizani ni mistari",
        ],
        1,
      ),
      "Kwa sababu mizani hupima silabi na sauti",
      ["Mizani hupima silabi na sauti."],
    ),
    q1(
      "k7b-mashairi-23",
      "advanced",
      "Ni kipengele gani kinahusiana na 'Mada kuu'?",
      mcq(["Mistari", "Vina", "Mizani", "Mhimili"], 3),
      "Mhimili",
      ["Mhimili ni mada kuu ya shairi."],
    ),
    bq({
      key: "k7b-mashairi-31",
      difficulty: "advanced",
      prompt: "Taja vipengele vitatu vya shairi na maelezo yake.",
      answer: text([
        "mistari vina mizani",
        "mistari na vina",
        "vina na mizani",
      ]),
      finalAnswer:
        "Mistari (mistari ya maneno), vina (sauti zinazolingana), mizani (kipimo cha silabi).",
      steps: [
        [
          "Mistari: mistari ya maneno.",
          "Kipengele cha kwanza cha shairi.",
          "B1",
        ],
        ["Vina: sauti zinazolingana.", "Kipengele cha pili cha shairi.", "B1"],
        [
          "Mizani: kipimo cha silabi au sauti.",
          "Kipengele cha tatu cha shairi.",
          "B1",
        ],
      ],
      notes: ["Kipengele vyote vitatu lazima vitajwe."],
      diagram: vipengeleShairi,
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Lugha                                                 */
/* ------------------------------------------------------------------ */

const nahau = makeConcept({
  slug: "nahau",
  title: "Nahau na misemo",
  summary:
    "Nahau ni maneno yenye maana tofauti na maneno halisi. Misemo ni maneno mafupi yanayoleta maana maalum.",
  lesson: {
    objectives: [
      "Kueleza nahau ni nini",
      "Kutaja misemo ya Kiswahili",
      "Kueleza tofauti kati ya nahau na misemo",
      "Kutoa mifano ya nahau",
    ],
    explanation: [
      "Nahau ni maneno au vifungu vya maneno ambayo yana maana tofauti na maana halisi ya maneno. Mfano: 'kupiga kelele' ina maana halisi ya kulalamika sana, si kupiga kelele kwa mikono.",
      "Misemo ni maneno mafupi yanayoleta maana maalum. Mfano: 'kunyakua shilingi' ina maana ya kuiba, si kuchukua shilingi kwa nguvu. Misemo ni sehemu ya nahau.",
      "Nahau na misemo hutofautiana kwa sababu nahau ni maneno ya maana tofauti, ilhali misemo ni maneno mafupi yanayoleta maana maalum. Nahau ni pana zaidi kuliko misemo.",
      "Nahau hutumika katika mazungumzo, maandishi na fasihi. Ujuzi wa nahau husaidia kuelewa maandishi na kuandika kwa usahihi.",
    ],
    keyFacts: [
      {
        title: "Nahau",
        statement: "Maneno yenye maana tofauti na maneno halisi.",
      },
      {
        title: "Misemo",
        statement: "Maneno mafupi yanayoleta maana maalum.",
      },
      {
        title: "Mfano",
        statement:
          "'Kupiga kelele' = kulalamika sana; 'kunyakua shilingi' = kuiba.",
      },
    ],
    workedExample: {
      problem:
        "Tambua nahau: 'Kufa roho' — 'Kufa roho' ina maana halisi ya kufa kabisa.",
      diagram: nahauJedwali,
      steps: [
        "'Kufa roho' ina maana halisi ya kufa kabisa, si kufa kiini cha mwili.",
        "Nahau hutumia maneno ya maana tofauti na halisi.",
        "Nahau hutumika katika mazungumzo na maandishi.",
      ],
      answer: "'Kufa roho' ni nahau.",
    },
    commonMistakes: [
      "Kuchanganya nahau na misemo",
      "Kuelewa nahau kwa maana halisi",
      "Kukosa kutofautisha nahau na maneno ya kawaida",
      "Kuisoma nahau bila kufahamu maana",
    ],
    realLifeLink:
      "Nahau hutumika katika mazungumzo ya kila siku, maandishi ya fasihi, na misemo ya kienyeji. Ujuzi wa nahau husaidia kuelewa mazungumzo na kuandika kwa usahihi.",
    diagrams: [nahauJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "Nahau",
      statement: "Nahau ni maneno yenye maana tofauti na maneno halisi.",
    },
    {
      kind: "convention",
      title: "Misemo",
      statement: "Misemo ni maneno mafupi yanayoleta maana maalum.",
    },
    {
      kind: "convention",
      title: "Tuso",
      statement: "Nahau ni pana zaidi kuliko misemo.",
    },
    {
      kind: "convention",
      title: "Matumizi",
      statement: "Nahau hutumika katika mazungumzo, maandishi na fasihi.",
    },
  ],
  questions: [
    q1(
      "k7b-nahau-01",
      "foundation",
      "Nahau ni nini?",
      mcq(
        [
          "Maneno yenye maana halisi",
          "Maneno yenye maana tofauti na maneno halisi",
          "Maneno mafupi",
          "Maneno marefu",
        ],
        1,
      ),
      "Maneno yenye maana tofauti na maneno halisi",
      ["Nahau ni maneno yenye maana tofauti na maneno halisi."],
    ),
    q1(
      "k7b-nahau-02",
      "foundation",
      "Misemo ni nini?",
      mcq(
        [
          "Maneno marefu",
          "Maneno mafupi yanayoleta maana maalum",
          "Maneno ya kawaida",
          "Maneno magumu",
        ],
        1,
      ),
      "Maneno mafupi yanayoleta maana maalum",
      ["Misemo ni maneno mafupi yanayoleta maana maalum."],
    ),
    q1(
      "k7b-nahau-03",
      "foundation",
      "Nahau hutofautiana na misemo kwa nini?",
      mcq(
        [
          "Nahau ni pana zaidi kuliko misemo",
          "Misemo ni pana zaidi kuliko nahau",
          "Zote mbili ni sawa",
          "Nahau ni misemo",
        ],
        0,
      ),
      "Nahau ni pana zaidi kuliko misemo",
      ["Nahau ni pana zaidi kuliko misemo."],
    ),
    q1(
      "k7b-nahau-04",
      "foundation",
      "Mfano wa nahau ni upi?",
      mcq(
        ["Kupiga kelele", "Kupiga mlango", "Kupiga simu", "Kupiga mshipi"],
        0,
      ),
      "Kupiga kelele",
      ["'Kupiga kelele' ni nahau yenye maana ya kulalamika sana."],
      nahauJedwali,
    ),
    q1(
      "k7b-nahau-05",
      "foundation",
      "Maana halisi ya 'kupiga kelele' ni nini?",
      mcq(
        [
          "Kulalamika sana au kuumizwa moyoni",
          "Kupiga kelele kwa mikono",
          "Kupiga kelele kwa macho",
          "Kupiga kelele kwa miguu",
        ],
        0,
      ),
      "Kulalamika sana au kuumizwa moyoni",
      ["'Kupiga kelele' ina maana halisi ya kulalamika sana."],
      nahauJedwali,
    ),
    q1(
      "k7b-nahau-06",
      "foundation",
      "Maana halisi ya 'kunyakua shilingi' ni nini?",
      mcq(
        [
          "Kuchukua shilingi kwa nguvu",
          "Kuiba",
          "Kununua shilingi",
          "Kuhifadhi shilingi",
        ],
        1,
      ),
      "Kuiba",
      ["'Kunyakua shilingi' ina maana halisi ya kuiba."],
      nahauJedwali,
    ),
    q1(
      "k7b-nahau-07",
      "foundation",
      "Maana halisi ya 'kufa roho' ni nini?",
      mcq(
        ["Kufa kiini cha mwili", "Kufa kabisa", "Kufa polepole", "Kufa haraka"],
        1,
      ),
      "Kufa kabisa",
      ["'Kufa roho' ina maana halisi ya kufa kabisa."],
      nahauJedwali,
    ),
    q1(
      "k7b-nahau-08",
      "foundation",
      "Maana halisi ya 'kunywa mate' ni nini?",
      mcq(
        [
          "Kunywa mate halisi",
          "Kutamani sana kitu",
          "Kunywa maji",
          "Kunywa maziwa",
        ],
        1,
      ),
      "Kutamani sana kitu",
      ["'Kunywa mate' ina maana halisi ya kutamani sana kitu."],
      nahauJedwali,
    ),
    q1(
      "k7b-nahau-11",
      "standard",
      "Tazama sentensi: 'Alipiga kelele baada ya kukosa mtihani.'",
      mcq(
        [
          "Alipiga kelele kwa mikono",
          "Alilalamika sana",
          "Alipiga kelele kwa macho",
          "Alipiga kelele kwa miguu",
        ],
        1,
      ),
      "Alilalamika sana",
      ["'Kupiga kelele' ina maana halisi ya kulalamika sana."],
      passage("prose", ["Alipiga kelele baada ya kukosa mtihani."], {
        title: "Mfano wa nahau",
      }),
    ),
    q1(
      "k7b-nahau-12",
      "standard",
      "Ni sentensi ipi ni nahau?",
      mcq(
        [
          "Alinunua shilingi.",
          "Alikunyakua shilingi.",
          "Alipiga shilingi.",
          "Alipiga mlango.",
        ],
        1,
      ),
      "Alikunyakua shilingi.",
      ["'Kunyakua shilingi' ni nahau yenye maana ya kuiba."],
    ),
    q1(
      "k7b-nahau-13",
      "standard",
      "Ni sentensi ipi ni misemo?",
      mcq(
        [
          "Alikunyakua shilingi.",
          "Alipiga kelele.",
          "Alikufa roho.",
          "Alikunywa mate.",
        ],
        1,
      ),
      "Alipiga kelele.",
      ["'Kupiga kelele' ni misemo."],
    ),
    q1(
      "k7b-nahau-14",
      "standard",
      "Andika nahau yenye maana ya kuiba.",
      text(["kunyakua shilingi", "kunyakua-fedha", "kuiba-shilingi"]),
      "Kunyakua shilingi",
      ["'Kunyakua shilingi' ina maana ya kuiba."],
    ),
    q1(
      "k7b-nahau-15",
      "standard",
      "Maana halisi ya 'kufa roho' ni nini?",
      mcq(
        ["Kufa kiini cha mwili", "Kufa kabisa", "Kufa polepole", "Kufa haraka"],
        1,
      ),
      "Kufa kabisa",
      ["'Kufa roho' ina maana halisi ya kufa kabisa."],
    ),
    q1(
      "k7b-nahau-16",
      "standard",
      "Maana halisi ya 'kunywa mate' ni nini?",
      mcq(
        [
          "Kunywa mate halisi",
          "Kutamani sana kitu",
          "Kunywa maji",
          "Kunywa maziwa",
        ],
        1,
      ),
      "Kutamani sana kitu",
      ["'Kunywa mate' ina maana halisi ya kutamani sana kitu."],
    ),
    q1(
      "k7b-nahau-17",
      "standard",
      "Maana halisi ya 'tumbo la moto' ni nini?",
      mcq(
        [
          "Tumbo linalochoma",
          "Hasira kali",
          "Tumbo la chakula",
          "Tumbo la maji",
        ],
        1,
      ),
      "Hasira kali",
      ["'Tumbo la moto' ina maana halisi ya hasira kali."],
    ),
    q1(
      "k7b-nahau-18",
      "standard",
      "Tazama jedwali. Nahau gani ina maana ya kulalamika sana?",
      mcq(["Kufa roho", "Kunywa mate", "Kupiga kelele", "Tumbo la moto"], 2),
      "Kupiga kelele",
      ["'Kupiga kelele' ina maana ya kulalamika sana."],
      nahauJedwali,
    ),
    q1(
      "k7b-nahau-19",
      "standard",
      "Ni sentensi ipi ni nahau?",
      mcq(
        [
          "Alinunua shilingi.",
          "Alikunyakua shilingi.",
          "Alipiga shilingi.",
          "Alipiga mlango.",
        ],
        1,
      ),
      "Alikunyakua shilingi.",
      ["'Kunyakua shilingi' ni nahau yenye maana ya kuiba."],
    ),
    q1(
      "k7b-nahau-21",
      "advanced",
      "Tume: 'Alipiga kelele baada ya kukosa mtihani.' — nahau ipi imetumika?",
      mcq(["Kufa roho", "Kunywa mate", "Kupiga kelele", "Tumbo la moto"], 2),
      "Kupiga kelele",
      ["'Kupiga kelele' ni nahau yenye maana ya kulalamika sana."],
      passage("prose", ["Alipiga kelele baada ya kukosa mtihani."], {
        title: "Mfano wa nahau",
      }),
    ),
    q1(
      "k7b-nahau-22",
      "advanced",
      "Kwa nini nahau ni muhimu katika mazungumzo?",
      mcq(
        [
          "Kwa sababu nahau ni maneno ya kawaida",
          "Kwa sababu nahau hufanya mazungumzo kuwa na maana maalum",
          "Kwa sababu nahau ni maneno marefu",
          "Kwa sababu nahau ni maneno mafupi",
        ],
        1,
      ),
      "Kwa sababu nahau hufanya mazungumzo kuwa na maana maalum",
      ["Nahau hufanya mazungumzo kuwa na maana maalum."],
    ),
    q1(
      "k7b-nahau-23",
      "advanced",
      "Ni kipengele gani kinahusiana na 'Maana tofauti'?",
      mcq(["Nahau", "Misemo", "Maneno", "Sauti"], 0),
      "Nahau",
      ["Nahau ni maneno yenye maana tofauti."],
    ),
    bq({
      key: "k7b-nahau-31",
      difficulty: "advanced",
      prompt: "Taja nahau mbili na maana zao halisi.",
      answer: text([
        "kupiga kelele na kunyakua shilingi",
        "kunywa mate na tumbo la moto",
      ]),
      finalAnswer:
        "'Kupiga kelele' = kulalamika sana; 'Kunyakua shilingi' = kuiba.",
      steps: [
        [
          "Nahau ya kwanza: 'Kupiga kelele' = kulalamika sana.",
          "Nahau yenye maana tofauti.",
          "B1",
        ],
        [
          "Nahau ya pili: 'Kunyakua shilingi' = kuiba.",
          "Nahau nyingine yenye maana tofauti.",
          "B1",
        ],
        [
          "Maana zote mbili ni sahihi.",
          "Nahau lazima zitajwe kwa maana sahihi.",
          "A1",
        ],
      ],
      notes: ["Nahau mbili lazima zitajwe kwa maana sahihi."],
      diagram: nahauJedwali,
    }),
  ],
});

const baruaRasmi = makeConcept({
  slug: "barua-rasmi",
  title: "Barua rasmi",
  summary:
    "Barua rasmi ni barua ya kibiashara na kikazi. Ina sehemu maalum na hutumia lugha ya heshima.",
  lesson: {
    objectives: [
      "Kueleza barua rasmi ni nini",
      "Kutaja sehemu za barua rasmi",
      "Kueleza tofauti kati ya barua rasmi na barua isiyo rasmi",
      "Kuandika barua rasmi kwa usahihi",
    ],
    explanation: [
      "Barua rasmi ni barua ya kibiashara na kikazi inayotumwa kwa madhumuni ya kikazi. Barua rasmi hutumia lugha ya heshima na ina sehemu maalum.",
      "Sehemu za barua rasmi ni anwani ya mtoa barua, anwani ya mpokeaji, tarehe na namba ya kumbukumbu, salamu, mwili wa barua na hitimisho na sahihi. Kila sehemu ina kazi yake.",
      "Barua rasmi hutofautiana na barua isiyo rasmi kwa lugha, mtindo na madhumuni. Barua rasmi hutumia lugha ya heshima; barua isiyo rasmi hutumia lugha ya kirafiki.",
      "Barua rasmi hutumiwa katika maombi ya kazi, malalamiko, barua za kikazi na barua za kibiashara. Kuandika barua rasmi kunahitaji umakini wa lugha na muundo.",
    ],
    keyFacts: [
      {
        title: "Barua rasmi",
        statement: "Barua ya kibiashara na kikazi inayotumia lugha ya heshima.",
      },
      {
        title: "Sehemu",
        statement: "Anwani, tarehe, salamu, mwili na sahihi.",
      },
      {
        title: "Lugha",
        statement: "Barua rasmi hutumia lugha ya heshima.",
      },
    ],
    workedExample: {
      problem:
        "Tambua sehemu: 'Mwalimu Mkuu, Shule ya Malazi.' — 'Mwalimu Mkuu' ni mpokeaji; 'Shule ya Malazi' ni anwani.",
      diagram: sehemuBaruaRasmi,
      steps: [
        "'Mwalimu Mkuu' ni mpokeaji wa barua.",
        "'Shule ya Malazi' ni anwani ya mpokeaji.",
        "Barua rasmi ina sehemu hizi kwa mpangilio.",
      ],
      answer: "Sentensi hiyo ina mpokeaji na anwani.",
    },
    commonMistakes: [
      "Kuchanganya barua rasmi na barua isiyo rasmi",
      "Kusahau sehemu za barua rasmi",
      "Kutumia lugha isiyo ya heshima",
      "Kukosa kupangilia sehemu za barua",
    ],
    realLifeLink:
      "Barua rasmi hutumika katika maombi ya kazi, malalamiko, barua za kikazi na barua za kibiashara. Ujuzi wa kuandika barua rasmi ni muhimu katika maisha ya kazi.",
    diagrams: [sehemuBaruaRasmi],
  },
  principles: [
    {
      kind: "definition",
      title: "Barua rasmi",
      statement:
        "Barua rasmi ni barua ya kibiashara na kikazi inayotumia lugha ya heshima.",
    },
    {
      kind: "convention",
      title: "Sehemu za barua rasmi",
      statement: "Barua rasmi ina anwani, tarehe, salamu, mwili na sahihi.",
    },
    {
      kind: "convention",
      title: "Lugha",
      statement: "Barua rasmi hutumia lugha ya heshima.",
    },
    {
      kind: "convention",
      title: "Matumizi",
      statement: "Barua rasmi hutumiwa katika maombi ya kazi na malalamiko.",
    },
  ],
  questions: [
    q1(
      "k7b-barua-01",
      "foundation",
      "Barua rasmi ni nini?",
      mcq(
        [
          "Barua ya kirafiki",
          "Barua ya kibiashara na kikazi",
          "Barua ya shauri",
          "Barua ya utani",
        ],
        1,
      ),
      "Barua ya kibiashara na kikazi",
      ["Barua rasmi ni barua ya kibiashara na kikazi."],
    ),
    q1(
      "k7b-barua-02",
      "foundation",
      "Lugha ya barua rasmi ni gani?",
      mcq(
        [
          "Lugha ya kirafiki",
          "Lugha ya heshima",
          "Lugha ya utani",
          "Lugha ya shauri",
        ],
        1,
      ),
      "Lugha ya heshima",
      ["Barua rasmi hutumia lugha ya heshima."],
    ),
    q1(
      "k7b-barua-03",
      "foundation",
      "Sehemu za barua rasmi ni nini?",
      mcq(
        [
          "Anwani, tarehe, salamu, mwili na sahihi",
          "Anwani tu",
          "Tarehe tu",
          "Salamu tu",
        ],
        0,
      ),
      "Anwani, tarehe, salamu, mwili na sahihi",
      ["Barua rasmi ina sehemu hizi kwa mpangilio."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-04",
      "foundation",
      "Anwani ya mtoa barua ni nini?",
      mcq(
        [
          "Jina na anwani ya mtoa",
          "Jina na anwani ya mpokeaji",
          "Tarehe",
          "Salamu",
        ],
        0,
      ),
      "Jina na anwani ya mtoa",
      ["Anwani ya mtoa barua ni jina na anwani ya mtoa."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-05",
      "foundation",
      "Anwani ya mpokeaji ni nini?",
      mcq(
        [
          "Jina na anwani ya mtoa",
          "Jina na anwani ya mpokeaji",
          "Tarehe",
          "Salamu",
        ],
        1,
      ),
      "Jina na anwani ya mpokeaji",
      ["Anwani ya mpokeaji ni jina na anwani ya mpokeaji."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-06",
      "foundation",
      "Tarehe na namba ya kumbukumbu ni nini?",
      mcq(["Muda na kumbukumbu", "Salamu", "Mwili", "Hitimisho"], 0),
      "Muda na kumbukumbu",
      ["Tarehe na namba ya kumbukumbu ni muda na kumbukumbu."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-07",
      "foundation",
      "Salamu katika barua rasmi ni nini?",
      mcq(
        [
          "Mahojiano ya heshima",
          "Maneno ya shauri",
          "Maneno ya utani",
          "Maneno ya kirafiki",
        ],
        0,
      ),
      "Mahojiano ya heshima",
      ["Salamu ni mahojiano ya heshima."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-08",
      "foundation",
      "Mwili wa barua rasmi ni nini?",
      mcq(["Sababu na maelezo kamili", "Salamu", "Tarehe", "Sahihi"], 0),
      "Sababu na maelezo kamili",
      ["Mwili wa barua rasmi ni sababu na maelezo kamili."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-11",
      "standard",
      "Tazama barua: 'Mwalimu Mkuu, Shule ya Malazi.'",
      mcq(["Anwani ya mtoa", "Anwani ya mpokeaji", "Tarehe", "Salamu"], 1),
      "Anwani ya mpokeaji",
      ["'Mwalimu Mkuu, Shule ya Malazi' ni anwani ya mpokeaji."],
      passage("prose", ["Mwalimu Mkuu, Shule ya Malazi."], {
        title: "Mfano wa barua rasmi",
      }),
    ),
    q1(
      "k7b-barua-12",
      "standard",
      "Ni sentensi ipi ni salamu ya barua rasmi?",
      mcq(
        [
          "Habari za asubuhi.",
          "Nashukuru kwa barua yako.",
          "Salamu za heshima.",
          "Hujambo.",
        ],
        2,
      ),
      "Salamu za heshima.",
      ["Salamu ya barua rasmi ni mahojiano ya heshima."],
    ),
    q1(
      "k7b-barua-13",
      "standard",
      "Ni sentensi ipi ni mwili wa barua rasmi?",
      mcq(
        [
          "Salamu za heshima.",
          "Tarehe: 10/05/2024.",
          "Ninakuomba kujiandikisha kwa kazi.",
          "Nawasilisha heshima.",
        ],
        2,
      ),
      "Ninakuomba kujiandikisha kwa kazi.",
      ["Mwili wa barua rasmi ni sababu na maelezo."],
    ),
    q1(
      "k7b-barua-14",
      "standard",
      "Andika sehemu ya barua rasmi inayohusiana na 'Muda'.",
      text(["tarehe", "tarehe na namba ya kumbukumbu", "tarehe ya barua"]),
      "Tarehe",
      ["Tarehe ni muda wa barua rasmi."],
    ),
    q1(
      "k7b-barua-15",
      "standard",
      "Ni sentensi ipi ni hitimisho ya barua rasmi?",
      mcq(
        [
          "Salamu za heshima.",
          "Tarehe: 10/05/2024.",
          "Ninakuomba kujiandikisha kwa kazi.",
          "Nawasilisha heshima, Amina.",
        ],
        3,
      ),
      "Nawasilisha heshima, Amina.",
      ["Hitimisho na sahihi ni muhtasari na saini."],
    ),
    q1(
      "k7b-barua-16",
      "standard",
      "Maana ya barua rasmi ni nini?",
      mcq(
        [
          "Barua ya kirafiki",
          "Barua ya kibiashara na kikazi",
          "Barua ya shauri",
          "Barua ya utani",
        ],
        1,
      ),
      "Barua ya kibiashara na kikazi",
      ["Barua rasmi ni barua ya kibiashara na kikazi."],
    ),
    q1(
      "k7b-barua-17",
      "standard",
      "Lugha ya barua rasmi ni gani?",
      mcq(
        [
          "Lugha ya kirafiki",
          "Lugha ya heshima",
          "Lugha ya utani",
          "Lugha ya shauri",
        ],
        1,
      ),
      "Lugha ya heshima",
      ["Barua rasmi hutumia lugha ya heshima."],
    ),
    q1(
      "k7b-barua-18",
      "standard",
      "Tazama jedwali. Sehemu gani hutoa 'Ninakuomba kujiandikisha kwa kazi'?",
      mcq(["Salamu", "Tarehe", "Mwili", "Sahihi"], 2),
      "Mwili",
      ["Mwili wa barua rasmi ni sababu na maelezo."],
      sehemuBaruaRasmi,
    ),
    q1(
      "k7b-barua-19",
      "standard",
      "Ni sentensi ipi ni barua rasmi?",
      mcq(
        [
          "Habari za asubuhi.",
          "Nashukuru kwa barua yako.",
          "Salamu za heshima.",
          "Hujambo.",
        ],
        2,
      ),
      "Salamu za heshima.",
      ["Salamu ya barua rasmi ni mahojiano ya heshima."],
    ),
    q1(
      "k7b-barua-21",
      "advanced",
      "Tume barua: 'Ninakuomba kujiandikisha kwa kazi.' — sehemu gani ya barua rasmi imetajwa?",
      mcq(["Salamu", "Tarehe", "Mwili", "Sahihi"], 2),
      "Mwili",
      ["'Ninakuomba kujiandikisha kwa kazi' ni mwili wa barua rasmi."],
      passage("prose", ["Ninakuomba kujiandikisha kwa kazi."], {
        title: "Mfano wa barua rasmi",
      }),
    ),
    q1(
      "k7b-barua-22",
      "advanced",
      "Kwa nini barua rasmi hutumia lugha ya heshima?",
      mcq(
        [
          "Kwa sababu barua rasmi ni barua ya kirafiki",
          "Kwa sababu barua rasmi ni barua ya kibiashara na kikazi",
          "Kwa sababu barua rasmi ni barua ya shauri",
          "Kwa sababu barua rasmi ni barua ya utani",
        ],
        1,
      ),
      "Kwa sababu barua rasmi ni barua ya kibiashara na kikazi",
      ["Barua rasmi ni barua ya kibiashara na kikazi."],
    ),
    q1(
      "k7b-barua-23",
      "advanced",
      "Ni kipengele gani kinahusiana na 'Muda'?",
      mcq(["Salamu", "Tarehe", "Mwili", "Sahihi"], 1),
      "Tarehe",
      ["Tarehe ni muda wa barua rasmi."],
    ),
    bq({
      key: "k7b-barua-31",
      difficulty: "advanced",
      prompt: "Taja sehemu tatu za barua rasmi na maelezo yake.",
      answer: text([
        "anwani tarehe salamu",
        "anwani na tarehe",
        "tarehe na salamu",
      ]),
      finalAnswer:
        "Anwani (jina na anwani ya mtoa/mpokeaji), tarehe (muda), salamu (mahojiano ya heshima).",
      steps: [
        [
          "Anwani: jina na anwani ya mtoa/mpokeaji.",
          "Sehemu ya kwanza ya barua rasmi.",
          "B1",
        ],
        ["Tarehe: muda wa barua.", "Sehemu ya pili ya barua rasmi.", "B1"],
        [
          "Salamu: mahojiano ya heshima.",
          "Sehemu ya tatu ya barua rasmi.",
          "B1",
        ],
      ],
      notes: ["Sehemu zote tatu lazima zitajwe."],
      diagram: sehemuBaruaRasmi,
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                         */
/* ------------------------------------------------------------------ */

export const kiswahili7ExpandB: StrandSeed = {
  slug: "fasihi-na-lugha",
  title: "Fasihi na Lugha",
  subStrands: [
    {
      slug: "fasihi",
      title: "Fasihi",
      description: "Tamthilia na mashairi: vipengele na aina.",
      concepts: [tamthilia, mashairi],
    },
    {
      slug: "lugha",
      title: "Lugha",
      description: "Nahau, misemo na barua rasmi.",
      concepts: [nahau, baruaRasmi],
    },
  ],
};
