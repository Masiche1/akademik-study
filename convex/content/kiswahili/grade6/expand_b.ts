import type { StrandSeed } from "../../types.ts";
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

/* KICD Kiswahili Gredi 6 — nyongeza (expand_b).
 * Msalaba mpya: Fasihi (tamthilia na riwaya) na ushairi
 * (muundo wa mashairi, sanaa na maudhui).
 * Hakuna vidokezo hivi tayari kwenye grade 6. */

/* ------------------------------------------------------------------ */
/* 1. Tamthilia                                                       */
/* ------------------------------------------------------------------ */

const tamthiliaJedwali = table(
  ["Sehemu", "Maelezo", "Mfano"],
  [
    [
      "Utangulizi",
      "Hutengeneza mandhari ya igizo",
      "Usiku, nyumbani kwa Amani",
    ],
    [
      "Matukio",
      "Mfululizo wa mambo yanayofanyika",
      "Amani anapokea barua ya siri",
    ],
    ["Mazungumzo", "Vitendo na maneno vya wahusika", "‘Nisamehe, sijui!’"],
    ["Hitimisho", "Jambo la mwisho la hadithi", "Watu wote wanafurahi"],
  ],
  "Sehemu za tamthilia",
  "Tamthilia huwa na sehemu nne kuu.",
);

const tamthiliaHatua = flow(
  "Hatua za kuandaa tamthilia",
  [
    ["Maandalizi", "Mwandishi huandika matukio na mazungumzo.", "box"],
    [
      "Uchaguzi wa wahusika",
      "Wahusika huchaguliwa na majukumu yapatikane.",
      "search",
    ],
    ["Uigizaji", "Wahusika huigiza matukio mbele ya hadhira.", "people"],
    ["Uonyeshaji", "Tamthilia huonyeshwa kwa hadhira; ina mwisho.", "eye"],
  ],
  { caption: "Hatua nne za kuandaa na kuonyesha tamthilia." },
);

const tamthilia = makeConcept({
  slug: "k6b-tamthilia",
  title: "Tamthilia",
  summary:
    "Tamthilia ni kazi ya fasihi inayochukuliwa mbele ya hadhira kwa kuigizwa; ina wahusika, matukio na mazungumzo.",
  lesson: {
    objectives: [
      "Kueleza tamthilia ni kazi gani ya fasihi",
      "Kutambua sehemu za tamthilia: utangulizi, matukio, mazungumzo na hitimisho",
      "Kueleza wajibu wa mwandishi, mwigizaji na mratibu",
    ],
    explanation: [
      "Tamthilia ni kazi ya fasihi inayochukuliwa igizoni. Toa neno litokeze mbele ya hadhira kwa njia ya kuigiza. Ina wahusika, matukio na mazungumzo. Matukio huja mfululizo na kuunda hadithi kamili.",
      "Sehemu za tamthilia ni utangulizi, matukio, mazungumzo na hitimisho. Utangulizi huandaa hadhira; matukio hufanya kazi kuu; mazungumzo hufanya wahusika waseme na kutenda; hitimisho hufunga hadithi.",
      "Kuna watu wawili muhimu sana: mwandishi na mwigizaji. Mwandishi huandika tamthilia. Mwigizaji huigiza wahusika. Mratibu husaidia kuongoza uigizaji. Kwa hivyo tamthilia hutumia kalamu na pia mwili.",
      "Tamthilia hutofautiana na hadithi. Hadithi husomwa au kusikizwa, lakini tamthilia huonyeshwa na kuigizwa. Kwa hivyo tamthilia ina mani ya hadhira na matukio yanayoonekana wazi machoni.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement:
          "Kazi ya fasihi inayochukuliwa igizoni na kuonyeshwa kwa hadhira.",
      },
      {
        title: "Sehemu",
        statement: "Utangulizi, matukio, mazungumzo na hitimisho.",
      },
      {
        title: "Wahusika",
        statement: "Watu au wanyama wanaofanya kazi katika tamthilia.",
      },
      {
        title: "Mazungumzo",
        statement:
          "Maneno na vitendo vya wahusika yanayojulikana kama mazungumzo.",
      },
    ],
    workedExample: {
      problem: "Bainisha sehemu nne za tamthilia na taja kazi ya mwigizaji.",
      diagram: tamthiliaJedwali,
      steps: [
        "Sehemu nne ni utangulizi, matukio, mazungumzo na hitimisho.",
        "Utangulizi huandaa mandhari; matukio hufanya kazi kuu.",
        "Mazungumzo hufanya wahusika waseme; hitimisho hufunga hadithi.",
        "Mwigizaji huigiza wahusika mbele ya hadhira.",
      ],
      answer:
        "Tamthilia ina utangulizi, matukio, mazungumzo na hitimisho; mwigizaji huigiza wahusika.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na hadithi; tamthilia huigizwa, hadithi husomwa",
      "Kudhani tamthilia haina matukio; matukio ndilo moyo wake",
      "Kusahau sehemu za tamthilia; ni nne: utangulizi, matukio, mazungumzo, hitimisho",
      "Kuchanganya mwandishi na mwigizaji; mwandishi huandika, mwigizaji huigiza",
    ],
    realLifeLink:
      "Shuleni, uhuishaji wa tamthilia hufanyika wakati wa tamasha la tamthilia. Matukio huonekana mbele ya wanafunzi na walimu.",
    diagrams: [tamthiliaJedwali, tamthiliaHatua],
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Tamthilia ni kazi ya fasihi inayochukuliwa igizoni na kuonyeshwa kwa hadhira.",
    },
    {
      kind: "convention",
      title: "Sehemu za tamthilia",
      statement:
        "Tamthilia huwa na utangulizi, matukio, mazungumzo na hitimisho.",
    },
  ],
  questions: [
    q1(
      "k6b-tamthilia-01",
      "foundation",
      "Tamthilia ni kazi gani ya fasihi?",
      mcq(
        [
          "Kazi inayosomwa kimya",
          "Kazi inayochukuliwa igizoni",
          "Kazi ya kuandika tu",
          "Kazi ya kusikiliza tu",
        ],
        1,
      ),
      "Kazi inayochukuliwa igizoni",
      [
        "Tamthilia huonyeshwa kwa hadhira kwa kuigizwa.",
        "Husomwa na kuigizwa, si kusikilizwa tu.",
      ],
    ),
    q1(
      "k6b-tamthilia-02",
      "foundation",
      "Ni ipi ni sifa kuu ya tamthilia?",
      mcq(
        [
          "Ina mistari ya shairi",
          "Ina matukio na wahusika",
          "Ina mistari ya kusoma tu",
          "Ina picha tu",
        ],
        1,
      ),
      "Ina matukio na wahusika",
      [
        "Tamthilia ina matukio na wahusika.",
        "Matukio huunda hadithi ya igizo.",
      ],
    ),
    q1(
      "k6b-tamthilia-03",
      "foundation",
      "Mtu anayekiandika tamthilia huitwa nani?",
      mcq(["Mwigizaji", "Mratibu", "Mwandishi", "Mhusika"], 2),
      "Mwandishi",
      ["Mwandishi huandika tamthilia.", "Mwigizaji huigiza, si kuandika."],
    ),
    q1(
      "k6b-tamthilia-04",
      "foundation",
      "Ni ipi ni sehemu ya tamthilia?",
      mcq(["Mizani", "Matukio", "Vina", "Mishororo"], 1),
      "Matukio",
      ["Matukio ni sehemu ya tamthilia.", "Mizani na vina ni za ushairi."],
    ),
    q1(
      "k6b-tamthilia-05",
      "foundation",
      "Tamthilia huishia na sehemu gani?",
      mcq(["Utangulizi", "Mazungumzo", "Hitimisho", "Matukio"], 2),
      "Hitimisho",
      ["Hitimisho ni sehemu ya mwisho ya tamthilia.", "Utangulizi ni mwanzo."],
    ),
    q1(
      "k6b-tamthilia-06",
      "foundation",
      "Ni ipi ni sentensi sahihi kuhusu mwigizaji?",
      mcq(
        [
          "Mwigizaji huandika tamthilia",
          "Mwigizaji huigiza wahusika",
          "Mwigizaji husoma tamthilia tu",
          "Mwigizaji huhesabu matukio",
        ],
        1,
      ),
      "Mwigizaji huigiza wahusika",
      ["Mwigizaji huigiza, si kuandika.", "Kazi yake ni kuonyesha tamthilia."],
    ),
    q1(
      "k6b-tamthilia-07",
      "foundation",
      "Watu au wanyama wanaofanya kazi katika tamthilia huitwa nini?",
      mcq(["Wasomaji", "Wahusika", "Wagizaji", "Wanafunzi"], 1),
      "Wahusika",
      [
        "Wahusika ni wanaofanya kazi katika tamthilia.",
        "Wanafunzi na wasomaji si wahusika.",
      ],
    ),
    q1(
      "k6b-tamthilia-08",
      "foundation",
      "Ni ipi ni tofauti kati ya tamthilia na hadithi?",
      mcq(
        [
          "Tamthilia huigizwa, hadithi husomwa",
          "Tamthilia haina wahusika",
          "Hadithi huigizwa tu",
          "Tamthilia haina matukio",
        ],
        0,
      ),
      "Tamthilia huigizwa, hadithi husomwa",
      [
        "Tamthilia huonyeshwa kwa hadhira; hadithi husomwa.",
        "Hizo ni tofauti kuu mbili.",
      ],
    ),
    q1(
      "k6b-tamthilia-09",
      "foundation",
      "Mratibu husaidia nini katika tamthilia?",
      mcq(
        [
          "Kuandika shairi",
          "Kuongoza uigizaji",
          "Kuonyesha picha",
          "Kuandika barua",
        ],
        1,
      ),
      "Kuongoza uigizaji",
      [
        "Mratibu huongoza uigizaji wa tamthilia.",
        "Si kuandika wala kusoma tu.",
      ],
    ),
    q1(
      "k6b-tamthilia-10",
      "standard",
      "Sehemu gani ya tamthilia hutengeneza mandhari ya igizo?",
      mcq(["Hitimisho", "Utangulizi", "Mazungumzo", "Matukio"], 1),
      "Utangulizi",
      [
        "Utangulizi huandaa mandhari ya igizo.",
        "Matukio hufanya kazi kuu baadaye.",
      ],
      tamthiliaJedwali,
    ),
    q1(
      "k6b-tamthilia-11",
      "standard",
      "Ni ipi ni mfululizo sahihi wa sehemu za tamthilia?",
      mcq(
        [
          "Utangulizi, matukio, mazungumzo, hitimisho",
          "Matukio, hitimisho, utangulizi, mazungumzo",
          "Mazungumzo, utangulizi, hitimisho, matukio",
          "Hitimisho, matukio, utangulizi, mazungumzo",
        ],
        0,
      ),
      "Utangulizi, matukio, mazungumzo, hitimisho",
      [
        "Tamthilia huanza na utangulizi na kumalizia na hitimisho.",
        "Matukio na mazungumzo katikati.",
      ],
    ),
    q1(
      "k6b-tamthilia-12",
      "standard",
      "Tamthilia hutumia nini zaidi kufanikisha igizo?",
      mcq(
        ["Mistari ya shairi", "Mazungumzo na vitendo", "Mizani", "Picha tu"],
        1,
      ),
      "Mazungumzo na vitendo",
      ["Mazungumzo na vitendo hufanya tamthilia.", "Mizani ni za ushairi."],
    ),
    q1(
      "k6b-tamthilia-13",
      "standard",
      "Ni ipi ni sentensi sahihi kuhusu matukio?",
      mcq(
        [
          "Matukio ni sehemu moja tu",
          "Matukio ni mfululizo wa mambo yanayofanyika",
          "Matukio hutokea tu mwanzoni",
          "Matukio si muhimu",
        ],
        1,
      ),
      "Matukio ni mfululizo wa mambo yanayofanyika",
      ["Matukio ni mfululizo na huunda hadithi.", "Yanahitajika sana."],
    ),
    q1(
      "k6b-tamthilia-14",
      "standard",
      "Tamthilia ina ___, ___, ___ na ___. (jaza mapengo)",
      mcq(
        [
          "ubeti, mshororo, vina, mizani",
          "utangulizi, matukio, mazungumzo, hitimisho",
          "maudhui, mizani, vina, ubeti",
          "uzuri, ubaya, wingi, umoja",
        ],
        1,
      ),
      "utangulizi, matukio, mazungumzo, hitimisho",
      ["Sehemu nne za tamthilia ni hizo.", "Ubeto na mshororo ni za ushairi."],
    ),
    q1(
      "k6b-tamthilia-15",
      "standard",
      "Kwa nini tamthilia hutumia mazungumzo?",
      mcq(
        [
          "Ili kusoma haraka",
          "Ili wahusika waseme na kutenda",
          "Ili kuongeza mistari",
          "Ili kuepuka vitendo",
        ],
        1,
      ),
      "Ili wahusika waseme na kutenda",
      [
        "Mazungumzo hufanya wahusika waseme na kutenda igizoni.",
        "Hufanya tamthilia iwe hai.",
      ],
    ),
    bq({
      key: "k6b-tamthilia-16",
      difficulty: "standard",
      prompt: "Orodhesha sehemu nne za tamthilia na ueleze kazi ya kila moja.",
      answer: text(["utangulizi", "matukio", "mazungumzo", "hitimisho"]),
      finalAnswer: "Utangulizi, matukio, mazungumzo na hitimisho",
      steps: [
        [
          "Sehemu nne ni utangulizi, matukio, mazungumzo na hitimisho.",
          "Tamthilia huwa na sehemu hizo nne.",
          "B1",
        ],
        [
          "Utangulizi huandaa mandhari; matukio hufanya kazi kuu.",
          "Kila sehemu ina kazi yake.",
          "B1",
        ],
        [
          "Mazungumzo hufanya wahusika waseme; hitimisho hufunga hadithi.",
          "Hitimisho hufunga hadithi ya igizo.",
          "A1",
        ],
      ],
      notes: ["Kazi ya kila sehemu lazima ijulikane."],
    }),
    bq({
      key: "k6b-tamthilia-17",
      difficulty: "standard",
      prompt: "Taja wajibu wawili wa mwigizaji katika kuonyesha tamthilia.",
      answer: text([
        "huigiza wahusika",
        "hutumia sauti na mwili",
        "huonyesha matukio",
      ]),
      finalAnswer: "Kuigiza wahusika na kutumia sauti na mwili",
      steps: [
        [
          "Mwigizaji huigiza wahusika mbele ya hadhira.",
          "Higizo ni kazi yake kuu.",
          "B1",
        ],
        [
          "Hutumia sauti, mwili na hisia kuonyesha matukio.",
          "Higizo hutumia mwili na sauti.",
          "B1",
        ],
        [
          "Mfano: kuonyesha huzuni, furaha au hasira ya mhusika.",
          "Mwigizaji huonyesha hisia za wahusika.",
          "A1",
        ],
      ],
      notes: ["Jibu lolote linalohusu kuigiza na kuonyesha linakubalika."],
    }),
    q1(
      "k6b-tamthilia-18",
      "standard",
      "Soma kifungu. Ni kitendo gani kinachoonyesha kuwa ni tamthilia?",
      mcq(
        [
          "Kulikuwa na pingamizi",
          "Igizo lilionyeshwa mbele ya hadhira",
          "Kulikuwa na sentensi ndefu",
          "Kulikuwa na mistari ya shairi",
        ],
        1,
      ),
      "Igizo lilionyeshwa mbele ya hadhira",
      [
        "Tamthilia huonyeshwa kwa hadhira kwa kuigizwa.",
        "Hiyo ndiyo alama yake.",
      ],
      passage(
        "prose",
        [
          "Darasani, wanafunzi walionesha tamthilia fupi. Kila mhusika alisemwa na mwigizaji na matukio yalionyeshwa kwa sauti na mwili. Hadhira ilifurahi sana mwishoni.",
        ],
        { title: "Igizo la darasani" },
      ),
    ),
    q1(
      "k6b-tamthilia-19",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa kuhusu tamthilia?",
      mcq(
        [
          "Tamthilia huigizwa mbele ya hadhira na kuwa na wahusika, matukio na mazungumzo.",
          "Tamthilia ni hadithi inayosomwa kimya tu.",
          "Tamthilia haina mwandishi.",
          "Tamthilia hutumia vina na mizani.",
        ],
        0,
      ),
      "Tamthilia huigizwa mbele ya hadhira na kuwa na wahusika, matukio na mazungumzo.",
      [
        "Tamthilia huigizwa na ina sehemu zake.",
        "Vina na mizani ni za ushairi.",
      ],
    ),
    q1(
      "k6b-tamthilia-21",
      "advanced",
      "Ni ipi ni sentensi yenye kosa kuhusu tamthilia?",
      mcq(
        [
          "Tamthilia huigizwa kwa hadhira.",
          "Matukio huunda hadithi ya igizo.",
          "Hitimisho hufunga hadithi.",
          "Tamthilia haina wahusika wala matukio.",
        ],
        3,
      ),
      "Tamthilia haina wahusika wala matukio.",
      [
        "Tamthilia lazima iwe na wahusika na matukio.",
        "Sentensi hiyo ina makosa mawili.",
      ],
    ),
    q1(
      "k6b-tamthilia-22",
      "advanced",
      "Kulingana na mchoro, hatua ya tatu ya kuandaa tamthilia ni ipi?",
      mcq(["Maandalizi", "Uchaguzi wa wahusika", "Uigizaji", "Uonyeshaji"], 2),
      "Uigizaji",
      ["Hatua ya tatu ni kuigiza matukio.", "Uonyeshaji ni hatua ya mwisho."],
      tamthiliaHatua,
    ),
    bq({
      key: "k6b-tamthilia-23",
      difficulty: "advanced",
      prompt: "Eleza tofauti tatu kati ya tamthilia na hadithi.",
      answer: text([
        "tamthilia huigizwa",
        "hadithi husomwa",
        "tamthilia ina wahusika wanaoigiza",
        "tamthilia ina matukio yanayoonyeshwa",
      ]),
      finalAnswer: "Tamthilia huigizwa mbele ya hadhira; hadithi husomwa.",
      steps: [
        [
          "Tamthilia huonyeshwa kwa hadhira kwa kuigizwa; hadithi husomwa.",
          "Tofauti ya kwanza ni jinsi ya kupokea.",
          "M1",
        ],
        [
          "Tamthilia ina wahusika wanaoigiza; hadithi ina wahusika wanaosomwa.",
          "Tofauti ya pili ni wahusika.",
          "M1",
        ],
        [
          "Tamthilia hutumia sauti, mwili na mandhari; hadithi hutumia maneno pekee.",
          "Tofauti ya tatu ni njia ya kuonyesha.",
          "A1",
        ],
      ],
      notes: ["Tofauti zozote tatu sahihi zinakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Riwaya                                                          */
/* ------------------------------------------------------------------ */

const riwayaJedwali = table(
  ["Sehemu", "Maelezo", "Mfano"],
  [
    [
      "Utangulizi",
      "Huandaa wahusika, mandhari na wakati",
      "Mji wa Gede, mwaka 1990",
    ],
    [
      "Matukio",
      "Mambo yanayofanyika wahusika",
      "Baraka anapoteza baiskeli yake",
    ],
    ["Mgogoro", "Shida kubwa ya wahusika", "Amejilundika na mteja"],
    ["Hitimisho", "Jinsi hadithi inavyoisha", "Wahusika watatulia tatizo"],
  ],
  "Sehemu za riwaya",
  "Riwaya ni kitabu au kazi ndefu ya hadithi.",
);

const riwayaHatua = flow(
  "Hatua za kusoma riwaya kwa uelewa",
  [
    ["Soma utangulizi", "Tambua wahusika, mandhari na wakati.", "search"],
    ["Fuata matukio", "Tazama jinsi matukio yanavyofuatana.", "check"],
    ["Tambua mgogoro", "Elewa tatizo kuu la wahusika.", "bulb"],
    ["Hitimisho", "Elewa jinsi hadithi inavyoisha.", "eye"],
  ],
  { caption: "Hatua nne za kusoma riwaya kwa uelewa." },
);

const riwaya = makeConcept({
  slug: "k6b-riwaya",
  title: "Riwaya",
  summary:
    "Riwaya ni kazi ndefu ya hadithi inayosomwa au kusikilizwa; ina wahusika, matukio, mgogoro na hitimisho.",
  lesson: {
    objectives: [
      "Kueleza riwaya ni kazi gani ya fasihi",
      "Kutambua sehemu za riwaya: utangulizi, matukio, mgogoro na hitimisho",
      "Kueleza tofauti kati ya riwaya na hadithi fupi",
    ],
    explanation: [
      "Riwaya ni kazi ndefu ya hadithi. Huwa na vitabu vingi na matukio mengi. Hadithi hujengwa kwa wahusika na mandhari. Riwaya husaidia msomaji kufahamu maisha ya wahusika kwa kina.",
      "Sehemu za riwaya ni utangulizi, matukio, mgogoro na hitimisho. Utangulizi huandaa mandhari. Matukio ni mambo yanayofanyika. Mgogoro ni tatizo kubwa. Hitimisho ni mwisho wa hadithi.",
      "Riwaya hutofautiana na hadithi fupi. Hadithi fupi huwa mfupi na matukio machache. Riwaya huwa ndefu, na matukio mengi. Riwaya pia huja na wahusika wengi na mandhari tofauti.",
      "Riwaya huakisi maisha ya jamii. Inaweza kuwa ya kijamii, kisiasa au kiuchumi. Msomaji hujifunza kutambua tabia za wahusika na matukio yanayowakabili.",
    ],
    keyFacts: [
      {
        title: "Riwaya",
        statement: "Kazi ndefu ya hadithi yenye vitabu vingi na matukio mengi.",
      },
      {
        title: "Sehemu",
        statement: "Utangulizi, matukio, mgogoro na hitimisho.",
      },
      {
        title: "Mgogoro",
        statement: "Tatizo kuu au ugumu unaokabili wahusika.",
      },
      {
        title: "Tofauti",
        statement: "Riwaya ni ndefu zaidi ya hadithi fupi.",
      },
    ],
    workedExample: {
      problem:
        "Bainisha sehemu nne za riwaya na taja tofauti yake na hadithi fupi.",
      diagram: riwayaJedwali,
      steps: [
        "Sehemu nne ni utangulizi, matukio, mgogoro na hitimisho.",
        "Utangulizi huandaa wahusika; matukio ni mambo yanayofanyika.",
        "Mgogoro ni tatizo kubwa; hitimisho ni mwisho wa hadithi.",
        "Riwaya ni ndefu na matukio mengi; hadithi fupi ni mfupi.",
      ],
      answer:
        "Riwaya ina utangulizi, matukio, mgogoro na hitimisho; ni ndefu zaidi ya hadithi fupi.",
    },
    commonMistakes: [
      "Kuchanganya riwaya na hadithi fupi; riwaya ni ndefu",
      "Kusahau sehemu za riwaya; ni utangulizi, matukio, mgogoro, hitimisho",
      "Kudhani mgogoro ni hitimisho; mgogoro ni tatizo, hitimisho ni mwisho",
      "Kusahau kuwa riwaya huwa na wahusika wengi",
    ],
    realLifeLink:
      "Umutindo wa riwaya huakisi maisha halisi ya jamii. Unaposoma riwaya, unajifunza kuhusu watu na matukio yanayotokea kwao.",
    diagrams: [riwayaJedwali, riwayaHatua],
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Riwaya ni kazi ndefu ya hadithi yenye vitabu vingi na matukio mengi.",
    },
    {
      kind: "convention",
      title: "Sehemu za riwaya",
      statement: "Riwaya huwa na utangulizi, matukio, mgogoro na hitimisho.",
    },
  ],
  questions: [
    q1(
      "k6b-riwaya-01",
      "foundation",
      "Riwaya ni kazi gani ya fasihi?",
      mcq(
        [
          "Kazi fupi ya shairi",
          "Kazi ndefu ya hadithi",
          "Kazi ya kuigiza",
          "Kazi ya kuandika barua",
        ],
        1,
      ),
      "Kazi ndefu ya hadithi",
      ["Riwaya ni kazi ndefu ya hadithi.", "Tamthilia ni igizo, si riwaya."],
    ),
    q1(
      "k6b-riwaya-02",
      "foundation",
      "Ni ipi ni sifa kuu ya riwaya?",
      mcq(
        [
          "Matukio machache",
          "Matukio mengi na vitabu vingi",
          "Hauna wahusika",
          "Ni hadithi fupi tu",
        ],
        1,
      ),
      "Matukio mengi na vitabu vingi",
      [
        "Riwaya huwa na matukio mengi na vitabu vingi.",
        "Hiyo ndiyo tofauti yake.",
      ],
    ),
    q1(
      "k6b-riwaya-03",
      "foundation",
      "Sehemu gani ya riwaya huandaa mandhari?",
      mcq(["Hitimisho", "Utangulizi", "Mgogoro", "Mazungumzo"], 1),
      "Utangulizi",
      ["Utangulizi huandaa mandhari ya riwaya.", "Mgogoro ni tatizo kuu."],
    ),
    q1(
      "k6b-riwaya-04",
      "foundation",
      "Tatizo kuu linalokabili wahusika katika riwaya huitwa nini?",
      mcq(["Utangulizi", "Hitimisho", "Mgogoro", "Mazungumzo"], 2),
      "Mgogoro",
      ["Mgogoro ni tatizo kuu la wahusika.", "Hitimisho ni mwisho wa hadithi."],
    ),
    q1(
      "k6b-riwaya-05",
      "foundation",
      "Ni ipi ni sehemu ya mwisho ya riwaya?",
      mcq(["Utangulizi", "Matukio", "Hitimisho", "Mgogoro"], 2),
      "Hitimisho",
      ["Hitimisho ni sehemu ya mwisho.", "Utangulizi ni mwanzo."],
    ),
    q1(
      "k6b-riwaya-06",
      "foundation",
      "Riwaya hutofautiana na hadithi fupi kwa nini?",
      mcq(
        [
          "Riwaya ni ndefu na matukio mengi",
          "Riwaya ni fupi tu",
          "Riwaya haina wahusika",
          "Riwaya ni shairi",
        ],
        0,
      ),
      "Riwaya ni ndefu na matukio mengi",
      [
        "Riwaya ni ndefu na matukio mengi.",
        "Hadithi fupi ni mfupi na matukio machache.",
      ],
    ),
    q1(
      "k6b-riwaya-07",
      "foundation",
      "Ni ipi ni sentensi sahihi kuhusu riwaya?",
      mcq(
        [
          "Riwaya huigizwa tu",
          "Riwaya ni kitabu au kazi ndefu ya hadithi",
          "Riwaya haina wahusika",
          "Riwaya ni hadithi fupi",
        ],
        1,
      ),
      "Riwaya ni kitabu au kazi ndefu ya hadithi",
      ["Riwaya ni kazi ndefu ya hadithi.", "Inaweza kusomwa au kusikilizwa."],
    ),
    q1(
      "k6b-riwaya-08",
      "foundation",
      "Watu wanaofanya kazi katika riwaya huitwa nini?",
      mcq(["Wasomaji", "Wahusika", "Wagizaji", "Wanafunzi"], 1),
      "Wahusika",
      [
        "Wahusika ni wanaofanya kazi katika riwaya.",
        "Wasomaji ni watu wanaosoma.",
      ],
    ),
    q1(
      "k6b-riwaya-09",
      "foundation",
      "Ni ipi ni kazi ya matukio katika riwaya?",
      mcq(
        [
          "Kuunda mizani",
          "Kufanya hadithi iendelee",
          "Kuandika shairi",
          "Kutoa maelekezo",
        ],
        1,
      ),
      "Kufanya hadithi iendelee",
      [
        "Matukio ni mambo yanayofanyika na huendesha hadithi.",
        "Haya hayajengi mzani.",
      ],
    ),
    q1(
      "k6b-riwaya-10",
      "standard",
      "Kulingana na jedwali, sehemu gani huandaa wahusika na mandhari?",
      mcq(["Utangulizi", "Matukio", "Mgogoro", "Hitimisho"], 0),
      "Utangulizi",
      [
        "Utangulizi huandaa wahusika na mandhari.",
        "Matukio ni mambo yanayofanyika.",
      ],
      riwayaJedwali,
    ),
    q1(
      "k6b-riwaya-11",
      "standard",
      "Ni ipi ni mfululizo sahihi wa sehemu za riwaya?",
      mcq(
        [
          "Utangulizi, matukio, mgogoro, hitimisho",
          "Matukio, utangulizi, hitimisho, mgogoro",
          "Hitimisho, mgogoro, utangulizi, matukio",
          "Mgogoro, hitimisho, utangulizi, matukio",
        ],
        0,
      ),
      "Utangulizi, matukio, mgogoro, hitimisho",
      [
        "Riwaya huanza na utangulizi na kumalizia na hitimisho.",
        "Mgogoro katikati ya hadithi.",
      ],
    ),
    q1(
      "k6b-riwaya-12",
      "standard",
      "Ni ipi ni sentensi sahihi kuhusu mgogoro?",
      mcq(
        [
          "Mgogoro ni sehemu ya mwisho",
          "Mgogoro ni tatizo kuu linalokabili wahusika",
          "Mgogoro ni utangulizi",
          "Mgogoro si muhimu",
        ],
        1,
      ),
      "Mgogoro ni tatizo kuu linalokabili wahusika",
      [
        "Mgogoro ni tatizo kuu la riwaya.",
        "Hukabili wahusika na kuunda kusisimua.",
      ],
    ),
    q1(
      "k6b-riwaya-13",
      "standard",
      "Riwaya huwa na matukio ___ ikilinganishwa na hadithi fupi.",
      mcq(["machache", "mengi", "moja", "sifuri"], 1),
      "mengi",
      [
        "Riwaya huwa na matukio mengi.",
        "Hadithi fupi huwa na matukio machache.",
      ],
    ),
    q1(
      "k6b-riwaya-14",
      "standard",
      "Ni ipi ni tofauti kuu kati ya riwaya na tamthilia?",
      mcq(
        [
          "Riwaya husomwa, tamthilia huigizwa",
          "Riwaya huigizwa, tamthilia husomwa",
          "Zote huigizwa",
          "Zote husomwa",
        ],
        0,
      ),
      "Riwaya husomwa, tamthilia huigizwa",
      [
        "Riwaya ni kitabu kinachosomwa; tamthilia ni igizo.",
        "Hiyo ndiyo tofauti kuu.",
      ],
    ),
    q1(
      "k6b-riwaya-15",
      "standard",
      "Riwaya huakisi nini kuhusu jamii?",
      mcq(
        [
          "Mizani ya ushairi",
          "Maisha ya watu na matukio yanayowakabili",
          "Mitindo ya kuandika tu",
          "Vina vya mashairi",
        ],
        1,
      ),
      "Maisha ya watu na matukio yanayowakabili",
      ["Riwaya huakisi maisha ya jamii.", "Inawasilisha matukio halisi."],
    ),
    bq({
      key: "k6b-riwaya-16",
      difficulty: "standard",
      prompt: "Eleza tofauti mbili kati ya riwaya na hadithi fupi.",
      answer: text([
        "riwaya ni ndefu",
        "hadithi fupi ni mfupi",
        "riwaya ina matukio mengi",
        "riwaya ina wahusika wengi",
      ]),
      finalAnswer:
        "Riwaya ni ndefu na ina matukio mengi; hadithi fupi ni mfupi.",
      steps: [
        [
          "Riwaya ni ndefu na matukio mengi; hadithi fupi ni mfupi.",
          "Tofauti ya kwanza ni urefu.",
          "B1",
        ],
        [
          "Riwaya ina wahusika wengi na mandhari tofauti; hadithi fupi ina wahusika machache.",
          "Tofauti ya pili ni idadi ya wahusika.",
          "B1",
        ],
        [
          "Riwaya ina vitabu vingi; hadithi fupi inaweza kuwa ukurasa mmoja.",
          "Vitabu vingi ni alama nyingine.",
          "A1",
        ],
      ],
      notes: ["Tofauti zozote mbili sahihi zinakubalika."],
    }),
    bq({
      key: "k6b-riwaya-17",
      difficulty: "standard",
      prompt: "Taja sehemu nne za riwaya na ufafanue kazi ya mgogoro.",
      answer: text(["utangulizi", "matukio", "mgogoro", "hitimisho"]),
      finalAnswer: "Utangulizi, matukio, mgogoro na hitimisho",
      steps: [
        [
          "Sehemu nne ni utangulizi, matukio, mgogoro na hitimisho.",
          "Riwaya huwa na sehemu hizo nne.",
          "B1",
        ],
        [
          "Mgogoro ni tatizo kuu linalokabili wahusika.",
          "Mgogoro hutengeneza kusisimua.",
          "B1",
        ],
        [
          "Mfano: wahusika wakipoteza kitu au kukutana na shida.",
          "Mgogoro ni tatizo, si hitimisho.",
          "A1",
        ],
      ],
      notes: ["Mgogoro lazima aelezwe kama tatizo."],
    }),
    q1(
      "k6b-riwaya-18",
      "standard",
      "Soma kifungu. Ni sehemu gani ya riwaya iliyosimuliwa kwenye kifungu?",
      mcq(["Utangulizi", "Matukio", "Mgogoro", "Hitimisho"], 1),
      "Matukio",
      ["Kifungu kina mambo yanayofanyika wahusika.", "Hiyo ni matukio."],
      passage(
        "prose",
        [
          "Riwaya ya ‘Safari ya Njeri’ ina matukio mengi. Njeri anaanza safari yake asubuhi na kupita miji mipya. Kila siku hutokea jambo jipya linalomshangaza.",
        ],
        { title: "Riwaya ya Njeri" },
      ),
    ),
    q1(
      "k6b-riwaya-19",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa kuhusu riwaya?",
      mcq(
        [
          "Riwaya ni kazi ndefu ya hadithi yenye wahusika, matukio, mgogoro na hitimisho.",
          "Riwaya ni hadithi fupi ya kuigizwa.",
          "Riwaya haina mgogoro.",
          "Riwaya ni shairi la kusoma.",
        ],
        0,
      ),
      "Riwaya ni kazi ndefu ya hadithi yenye wahusika, matukio, mgogoro na hitimisho.",
      ["Riwaya ni ndefu na ina sehemu zake.", "Ina mgogoro na hitimisho."],
    ),
    q1(
      "k6b-riwaya-21",
      "advanced",
      "Ni ipi ni sentensi yenye kosa kuhusu riwaya?",
      mcq(
        [
          "Utangulizi huandaa mandhari.",
          "Mgogoro ni tatizo kuu la wahusika.",
          "Hitimisho ni mwisho wa hadithi.",
          "Riwaya ni hadithi fupi inayosomwa haraka.",
        ],
        3,
      ),
      "Riwaya ni hadithi fupi inayosomwa haraka.",
      ["Riwaya ni ndefu, si fupi.", "Hadithi fupi ndiyo fupi."],
    ),
    q1(
      "k6b-riwaya-22",
      "advanced",
      "Kulingana na mchoro, hatua ya tatu ya kusoma riwaya ni ipi?",
      mcq(
        ["Soma utangulizi", "Fuata matukio", "Tambua mgogoro", "Hitimisho"],
        2,
      ),
      "Tambua mgogoro",
      [
        "Hatua ya tatu ni kutambua tatizo kuu.",
        "Hitimisho ni hatua ya mwisho.",
      ],
      riwayaHatua,
    ),
    bq({
      key: "k6b-riwaya-23",
      difficulty: "advanced",
      prompt: "Eleza kwa nini mgogoro ni muhimu katika riwaya.",
      answer: text([
        "huunda kusisimua",
        "hukabili wahusika",
        "huendesha hadithi",
        "huweka mvutano",
      ]),
      finalAnswer: "Mgogoro huunda kusisimua na hukabili wahusika.",
      steps: [
        [
          "Mgogoro ni tatizo kuu linalokabili wahusika.",
          "Hii ndiyo maana yake.",
          "B1",
        ],
        [
          "Mgogoro huunda mvutano na kusisimua kwa msomaji.",
          "Hufanya riwaya kuwa ya kuvutia.",
          "M1",
        ],
        [
          "Mgogoro huendesha hadithi mbele hadi hitimisho.",
          "Bila mgogoro, hadithi haitaenda mbele.",
          "A1",
        ],
      ],
      notes: ["Jibu lolote linalohusu kusisimua au kukabili linakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Mashairi: muundo                                                 */
/* ------------------------------------------------------------------ */

const mashairiJedwali = table(
  ["Kipengele", "Maelezo", "Mfano"],
  [
    ["Ubeti", "Kundi la mistari ya shairi", "Ubeti wa kwanza, wa pili"],
    ["Mishororo", "Mistari ya shairi", "Mshororo wa kwanza"],
    ["Vina", "Sauti zinazolingana mwishoni", "-a, -i, -e"],
    ["Mizani", "Idadi ya silabi katika mshororo", "Mizani ya 7, 8, 9"],
  ],
  "Muundo wa mashairi",
  "Shairi huwa na vipengele vingine vya kiufundi.",
);

const mashairiHatua = flow(
  "Hatua za kutambua muundo wa shairi",
  [
    [
      "Tazama mishororo",
      "Shairi huundwa na mistari inayoitwa mishororo.",
      "search",
    ],
    ["Tambua vibeti", "Mistari huungana kuwa vibeti.", "check"],
    [
      "Sikiliza vina",
      "Vina ni sauti zinazolingana mwishoni mwa mshororo.",
      "bulb",
    ],
    ["Hesabu mizani", "Mizani ni idadi ya silabi katika mshororo.", "eye"],
  ],
  { caption: "Hatua nne za kutambua muundo wa shairi." },
);

const mashairiMuundo = makeConcept({
  slug: "k6b-mashairi-muundo",
  title: "Mashairi: muundo",
  summary:
    "Shairi huundwa na mishororo, vibeti, vina na mizani; ubeti ni kundi la mishororo.",
  lesson: {
    objectives: [
      "Kueleza vipengele vya muundo wa shairi: ubeti, mshororo, vina, mizani",
      "Kutambua vina na mizani katika shairi",
      "Kueleza tofauti kati ya ubeti na mshororo",
    ],
    explanation: [
      "Shairi ni kazi ya fasihi inayotumia mishororo. Mshororo ni mstari mmoja wa shairi. Mishororo huungana na kuunda ubeti. Ubeti ni kundi la mishororo yanayofanya kazi pamoja.",
      "Vina ni sauti zinazolingana mwishoni mwa mishororo. Vina hufanya shairi kuwa na mdundo. Mizani ni idadi ya silabi katika mshororo. Mizani husaidia kuunda mpangilio wa sauti.",
      "Ubeti na mshororo ni tofauti. Mshororo ni mstari mmoja. Ubeti ni kundi la mishororo. Kwa hivyo shairi lina mishororo mingi na vibeti vingi.",
      "Muundo wa shairi husaidia msomaji kufahamu kikamilifu. Ukijua ubeti, mishororo, vina na mizani, unaweza kutambua shairi vizuri na kuandika shairi wako mwenyewe.",
    ],
    keyFacts: [
      {
        title: "Mishororo",
        statement: "Mistari ya shairi; kila mstari ni mshororo.",
      },
      {
        title: "Ubeti",
        statement: "Kundi la mishororo yanayofanya kazi pamoja.",
      },
      {
        title: "Vina",
        statement: "Sauti zinazolingana mwishoni mwa mishororo.",
      },
      {
        title: "Mizani",
        statement: "Idadi ya silabi katika mshororo.",
      },
    ],
    workedExample: {
      problem: "Bainisha ubeti, mshororo, vina na mizani katika shairi.",
      diagram: mashairiJedwali,
      steps: [
        "Mishororo ni mistari ya shairi.",
        "Ubeti ni kundi la mishororo.",
        "Vina ni sauti zinazolingana mwishoni; mizani ni idadi ya silabi.",
      ],
      answer: "Shairi huundwa na mishororo, vibeti, vina na mizani.",
    },
    commonMistakes: [
      "Kuchanganya ubeti na mshororo; ubeti ni kundi, mshororo ni mstari",
      "Kudhani vina ni silabi; vina ni sauti zinazolingana",
      "Kusahau kuwa mizani ni idadi ya silabi",
      "Kuchanganya shairi na riwaya; shairi hutumia mishororo",
    ],
    realLifeLink:
      "Mashairi huimbwa na kusomwa shuleni, kwenye mitindo ya nyumbani na kwenye tamasha za ushairi. Vina na mizani hufanya mashairi kuwa na muziki.",
    diagrams: [mashairiJedwali, mashairiHatua],
  },
  principles: [
    {
      kind: "definition",
      title: "Mshororo",
      statement: "Mshororo ni mstari mmoja wa shairi.",
    },
    {
      kind: "definition",
      title: "Ubeti",
      statement: "Ubeti ni kundi la mishororo yanayofanya kazi pamoja.",
    },
    {
      kind: "convention",
      title: "Vina na mizani",
      statement:
        "Vina ni sauti zinazolingana mwishoni; mizani ni idadi ya silabi.",
    },
  ],
  questions: [
    q1(
      "k6b-mashairi-01",
      "foundation",
      "Shairi huundwa na nini?",
      mcq(["Matukio", "Mishororo", "Mazungumzo", "Vifaa"], 1),
      "Mishororo",
      [
        "Shairi huundwa na mistari inayoitwa mishororo.",
        "Matukio ni za riwaya na tamthilia.",
      ],
    ),
    q1(
      "k6b-mashairi-02",
      "foundation",
      "Mstari mmoja wa shairi huitwa nini?",
      mcq(["Ubeti", "Mshororo", "Mzani", "Kivina"], 1),
      "Mshororo",
      ["Mstari mmoja ni mshororo.", "Ubeti ni kundi la mishororo."],
    ),
    q1(
      "k6b-mashairi-03",
      "foundation",
      "Kundi la mishororo linalofanya kazi pamoja huitwa nini?",
      mcq(["Mshororo", "Ubeti", "Mzani", "Vina"], 1),
      "Ubeti",
      ["Ubeti ni kundi la mishororo.", "Mshororo ni mstari mmoja."],
    ),
    q1(
      "k6b-mashairi-04",
      "foundation",
      "Vina ni nini?",
      mcq(
        [
          "Idadi ya silabi",
          "Sauti zinazolingana mwishoni",
          "Mistari ya shairi",
          "Maudhui ya shairi",
        ],
        1,
      ),
      "Sauti zinazolingana mwishoni",
      [
        "Vina ni sauti zinazolingana mwishoni mwa mishororo.",
        "Idadi ya silabi ni mizani.",
      ],
    ),
    q1(
      "k6b-mashairi-05",
      "foundation",
      "Mizani ni nini?",
      mcq(
        [
          "Sauti za mwisho",
          "Idadi ya silabi katika mshororo",
          "Kundi la mishororo",
          "Maudhui",
        ],
        1,
      ),
      "Idadi ya silabi katika mshororo",
      ["Mizani ni idadi ya silabi.", "Sauti za mwisho ni vina."],
    ),
    q1(
      "k6b-mashairi-06",
      "foundation",
      "Ni ipi ni tofauti kati ya ubeti na mshororo?",
      mcq(
        [
          "Ubeti ni mstari mmoja, mshororo ni kundi",
          "Ubeti ni kundi la mishororo, mshororo ni mstari",
          "Zote ni mistari",
          "Zote ni makundi",
        ],
        1,
      ),
      "Ubeti ni kundi la mishororo, mshororo ni mstari",
      ["Ubeti ni kundi; mshororo ni mstari mmoja.", "Hiyo ndiyo tofauti kuu."],
    ),
    q1(
      "k6b-mashairi-07",
      "foundation",
      "Vina hufanya shairi kuwa na nini?",
      mcq(["Uzuri", "Mdundo", "Wingi", "Urefu"], 1),
      "Mdundo",
      ["Vina hufanya shairi kuwa na mdundo.", "Mdundo hutokana na vina."],
    ),
    q1(
      "k6b-mashairi-08",
      "foundation",
      "Ni ipi ni sentensi sahihi kuhusu shairi?",
      mcq(
        [
          "Shairi huundwa na mishororo na vibeti",
          "Shairi huundwa na matukio",
          "Shairi huigizwa tu",
          "Shairi haina mishororo",
        ],
        0,
      ),
      "Shairi huundwa na mishororo na vibeti",
      [
        "Shairi huundwa na mishororo na vibeti.",
        "Matukio ni za riwaya na tamthilia.",
      ],
    ),
    q1(
      "k6b-mashairi-09",
      "foundation",
      "Mizani husaidia nini katika shairi?",
      mcq(
        [
          "Kuzalisha hadithi",
          "Kuunda mpangilio wa sauti",
          "Kuandika riwaya",
          "Kuigiza tamthilia",
        ],
        1,
      ),
      "Kuunda mpangilio wa sauti",
      [
        "Mizani husaidia kuunda mpangilio wa sauti.",
        "Huhesabu silabi katika mshororo.",
      ],
    ),
    q1(
      "k6b-mashairi-10",
      "standard",
      "Kulingana na jedwali, kipengele gani kinachohesabu silabi?",
      mcq(["Vina", "Mizani", "Ubeti", "Mshororo"], 1),
      "Mizani",
      ["Mizani ni idadi ya silabi.", "Vina ni sauti za mwisho."],
      mashairiJedwali,
    ),
    q1(
      "k6b-mashairi-11",
      "standard",
      "Ni ipi ni mfululizo sahihi cha vipengele vya shairi?",
      mcq(
        [
          "Ubeti, mshororo, vina, mizani",
          "Mshororo, ubeti, mizani, vina",
          "Vina, mizani, ubeti, mshororo",
          "Mizani, vina, mshororo, ubeti",
        ],
        0,
      ),
      "Ubeti, mshororo, vina, mizani",
      [
        "Hilo ni mpangilio wa vipengele vya shairi.",
        "Ubeti ni kundi la mishororo.",
      ],
    ),
    q1(
      "k6b-mashairi-12",
      "standard",
      "Ni ipi ni sentensi sahihi kuhusu vina?",
      mcq(
        [
          "Vina ni idadi ya silabi",
          "Vina ni sauti zinazolingana mwishoni mwa mishororo",
          "Vina ni mistari ya shairi",
          "Vina ni maudhui ya shairi",
        ],
        1,
      ),
      "Vina ni sauti zinazolingana mwishoni mwa mishororo",
      [
        "Vina ni sauti za mwisho zinazolingana.",
        "Hufanya shairi kuwa na mdundo.",
      ],
    ),
    q1(
      "k6b-mashairi-13",
      "standard",
      "Shairi lina mishororo 8 na vibeti 2. Je, ubeti ni nini?",
      mcq(
        [
          "Kundi la mishororo",
          "Mstari mmoja",
          "Sauti ya mwisho",
          "Idadi ya silabi",
        ],
        0,
      ),
      "Kundi la mishororo",
      ["Ubeti ni kundi la mishororo.", "Hapa vina vibeti viwili."],
    ),
    q1(
      "k6b-mashairi-14",
      "standard",
      "Ni ipi ni tofauti kati ya shairi na riwaya?",
      mcq(
        [
          "Shairi hutumia mishororo, riwaya hutumia matukio",
          "Zote hutumia mishororo",
          "Shairi ni ndefu, riwaya ni fupi",
          "Riwaya hutumia vina",
        ],
        0,
      ),
      "Shairi hutumia mishororo, riwaya hutumia matukio",
      [
        "Shairi huundwa na mishororo; riwaya na matukio.",
        "Hiyo ndiyo tofauti kuu.",
      ],
    ),
    q1(
      "k6b-mashairi-15",
      "standard",
      "Mizani ya mshororo ni idadi ya nini?",
      mcq(["Maneno", "Silabi", "Vina", "Vibeti"], 1),
      "Silabi",
      ["Mizani ni idadi ya silabi.", "Si maneno wala vina."],
    ),
    bq({
      key: "k6b-mashairi-16",
      difficulty: "standard",
      prompt:
        "Taja vipengele vinne vya muundo wa shairi na ueleze kila kimoja.",
      answer: text(["mishororo", "vibeti", "vina", "mizani"]),
      finalAnswer: "Mishororo, vibeti, vina na mizani",
      steps: [
        ["Mishororo ni mistari ya shairi.", "Kila mstari ni mshororo.", "B1"],
        [
          "Vibeti ni makundi ya mishororo; vina ni sauti za mwisho.",
          "Vibeti na vina ni tofauti.",
          "B1",
        ],
        [
          "Mizani ni idadi ya silabi katika mshororo.",
          "Mizani husaidia mpangilio wa sauti.",
          "A1",
        ],
      ],
      notes: ["Jina sahihi la kila kipengele linahitajika."],
    }),
    bq({
      key: "k6b-mashairi-17",
      difficulty: "standard",
      prompt:
        "Andika shairi fupi la mishororo miwili ukionyesha vina vinavyolingana.",
      answer: text(["vina vinavyolingana", "mishororo miwili", "ubeti"]),
      finalAnswer:
        "Mfano: Nenda zako njiani, furahia ujani. Angalia mbingu, furahia uzuri.",
      steps: [
        [
          "Shairi lazima liwe na mishororo miwili.",
          "Mishororo ni mistari ya shairi.",
          "B1",
        ],
        [
          "Vina lazima vilingane mwishoni mwa mishororo.",
          "Vina hufanya mdundo.",
          "B1",
        ],
        [
          "Mfano: Nenda zako njiani, furahia ujani. Angalia mbingu, furahia uzuri.",
          "Vina -i na -i vinafanana.",
          "A1",
        ],
      ],
      notes: ["Kuvina sawa ni muhimu."],
    }),
    q1(
      "k6b-mashairi-18",
      "standard",
      "Soma kifungu. Ni kipengele gani cha muundo wa shairi kilichoonyeshwa?",
      mcq(["Ubeti", "Mshororo", "Vina", "Mizani"], 0),
      "Ubeti",
      ["Kifungu kina vibeti viwili vya mishororo.", "Kila kundi ni ubeti."],
      passage(
        "prose",
        [
          "Shairi la ‘Mvuvi’ lina vibeti viwili. Kila ubeti una mishororo mitatu. Mishororo ina vina vinavyolingana na mizani sawa.",
        ],
        { title: "Muundo wa shairi" },
      ),
    ),
    q1(
      "k6b-mashairi-19",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa kuhusu muundo wa shairi?",
      mcq(
        [
          "Shairi huundwa na mishororo, vibeti, vina na mizani.",
          "Shairi huundwa na matukio na wahusika.",
          "Shairi haina vina.",
          "Shairi ni riwaya fupi.",
        ],
        0,
      ),
      "Shairi huundwa na mishororo, vibeti, vina na mizani.",
      ["Hilo ni muundo kamili wa shairi.", "Matukio ni za riwaya."],
    ),
    q1(
      "k6b-mashairi-21",
      "advanced",
      "Ni ipi ni sentensi yenye kosa kuhusu shairi?",
      mcq(
        [
          "Mshororo ni mstari wa shairi.",
          "Ubeti ni kundi la mishororo.",
          "Vina ni sauti za mwisho.",
          "Ubeti ni mstari mmoja wa shairi.",
        ],
        3,
      ),
      "Ubeti ni mstari mmoja wa shairi.",
      ["Ubeti ni kundi la mishororo, si mstari.", "Mshororo ndiyo mstari."],
    ),
    q1(
      "k6b-mashairi-22",
      "advanced",
      "Kulingana na mchoro, hatua ya nne ya kutambua muundo wa shairi ni ipi?",
      mcq(
        ["Tazama mishororo", "Tambua vibeti", "Sikiliza vina", "Hesabu mizani"],
        3,
      ),
      "Hesabu mizani",
      ["Hatua ya nne ni kuhesabu silabi.", "Mizani ni idadi ya silabi."],
      mashairiHatua,
    ),
    bq({
      key: "k6b-mashairi-23",
      difficulty: "advanced",
      prompt:
        "Tunga shairi fupi la ubeti mmoja lenye mishororo miwili na vina vinavyolingana.",
      answer: text(["vina vinavyolingana", "mishororo miwili", "ubeti"]),
      finalAnswer:
        "Mfano: Angalia macho, tazama mbingu. Furahia maisha, penda amani.",
      steps: [
        [
          "Shairi liwe na ubeti mmoja lenye mishororo miwili.",
          "Ubeti ni kundi la mishororo.",
          "B1",
        ],
        [
          "Vina lazima vilingane mwishoni mwa mishororo.",
          "Vina hufanya mdundo.",
          "B1",
        ],
        [
          "Mfano: Angalia macho, tazama mbingu. Furahia maisha, penda amani.",
          "Vina -u na -i vinafanana.",
          "A1",
        ],
      ],
      notes: ["Vina vinavyolingana ni muhimu."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Mashairi: sanaa na maudhui                                    */
/* ------------------------------------------------------------------ */

const sanaaJedwali = table(
  ["Kipengele", "Maelezo", "Mfano"],
  [
    ["Sanaa", "Ufundi wa lugha wa shairi", "Tashbihi, istiara"],
    ["Maudhui", "Mada au maana ya shairi", "Upendo, amani, maisha"],
    ["Uhusiano", "Sanaa husaidia maudhui", "Tashbihi huonyesha uzuri"],
    ["Msomaji", "Hufahamu shairi kwa kusoma na kusikiliza", "Kuelewa maana"],
  ],
  "Sanaa na maudhui ya mashairi",
  "Sanaa na maudhui hufanya shairi kuwa na maana.",
);

const sanaaHatua = flow(
  "Hatua za kufahamu shairi",
  [
    ["Soma shairi", "Soma mistari na uelewe maneno.", "search"],
    ["Tambua sanaa", "Tafuta tashbihi, istiara na mitindo mingine.", "bulb"],
    ["Tambua maudhui", "Elewa mada kuu ya shairi.", "check"],
    ["Toa maana", "Hukuza maana ya jumla ya shairi.", "eye"],
  ],
  { caption: "Hatua nne za kufahamu shairi." },
);

const sanaaMaudhui = makeConcept({
  slug: "k6b-sanaa-maudhui",
  title: "Sanaa na maudhui ya mashairi",
  summary:
    "Sanaa ni ufundi wa lugha wa shairi, maudhui ni mada yake; vile viwili hufanya shairi kuwa na maana.",
  lesson: {
    objectives: [
      "Kueleza sanaa na maudhui ya shairi",
      "Kutambua tashbihi na istiara katika shairi",
      "Kueleza haja ya sanaa na maudhui",
    ],
    explanation: [
      "Sanaa ni ufundi wa lugha unaotumika na mshairi. Sanaa husaidia kuonyesha uzuri na maana. Tashbihi ni kulinganisha vitu viwili kwa 'kama' au 'sawa'. Istiara ni kulinganisha kitu kimoja na kingine bila kutumia 'kama'.",
      "Maudhui ni mada au maana ya shairi. Maudhui yanaweza kuwa ya upendo, amani, maisha, uchumi au masomo. Maudhui hufanya msomaji afahamu shairi na kuhusiana nao.",
      "Sanaa na maudhui ni tofauti lakini hufanya kazi pamoja. Sanaa hufanya shairi kuwa mzuri; maudhui hufanya shairi kuwa na maana. Bila maudhui, shairi halina lengo; bila sanaa, shairi halina uzuri.",
      "Kufahamu shairi kunahitaji kusoma, kutambua sanaa na maudhui. Msomaji huuliza: shairi hili linahusu nini? Shairi hili linatumia sanaa gani? Jibu la maswali hayo hufungua maana ya shairi.",
    ],
    keyFacts: [
      {
        title: "Sanaa",
        statement: "Ufundi wa lugha wa shairi; husaidia kuonyesha uzuri.",
      },
      {
        title: "Tashbihi",
        statement: "Kulinganisha vitu viwili kwa 'kama' au 'sawa'.",
      },
      {
        title: "Istiara",
        statement: "Kulinganisha kitu kimoja na kingine bila 'kama'.",
      },
      {
        title: "Maudhui",
        statement: "Mada au maana ya shairi; hufanya msomaji afahamu.",
      },
    ],
    workedExample: {
      problem: "Tambua sanaa na maudhui katika shairi 'Upendo wa Mama'.",
      diagram: sanaaJedwali,
      steps: [
        "Sanaa ni ufundi wa lugha: tashbihi na istiara.",
        "Tashbihi hutumia 'kama'; istiara hulinganisha moja kwa moja.",
        "Maudhui ni mada ya shairi: upendo wa mama.",
      ],
      answer: "Sanaa ni tashbihi na istiara; maudhui ni upendo wa mama.",
    },
    commonMistakes: [
      "Kuchanganya sanaa na maudhui; sanaa ni ufundi, maudhui ni mada",
      "Kudhani tashbihi na istiara ni sawa; tashbihi hutumia 'kama'",
      "Kusahau kuwa maudhui ni mada ya shairi",
      "Kuchanganya shairi na riwaya; shairi hutumia mishororo na vina",
    ],
    realLifeLink:
      "Mashairi huimbwa na kusomwa shuleni na nyumbani. Kufahamu sanaa na maudhui husaidia msomaji kufurahia na kujifunza kutoka kwa mashairi.",
    diagrams: [sanaaJedwali, sanaaHatua],
  },
  principles: [
    {
      kind: "definition",
      title: "Sanaa",
      statement: "Sanaa ni ufundi wa lugha unaotumika na mshairi.",
    },
    {
      kind: "definition",
      title: "Maudhui",
      statement: "Maudhui ni mada au maana ya shairi.",
    },
    {
      kind: "convention",
      title: "Tashbihi na istiara",
      statement: "Tashbihi hutumia 'kama'; istiara hulinganisha moja kwa moja.",
    },
  ],
  questions: [
    q1(
      "k6b-sanaa-01",
      "foundation",
      "Sanaa ni nini katika shairi?",
      mcq(
        ["Mada ya shairi", "Ufundi wa lugha wa shairi", "Mishororo", "Vina"],
        1,
      ),
      "Ufundi wa lugha wa shairi",
      ["Sanaa ni ufundi wa lugha.", "Maudhui ni mada, si sanaa."],
    ),
    q1(
      "k6b-sanaa-02",
      "foundation",
      "Maudhui ni nini?",
      mcq(
        ["Ufundi wa lugha", "Mada au maana ya shairi", "Mishororo", "Vina"],
        1,
      ),
      "Mada au maana ya shairi",
      ["Maudhui ni mada ya shairi.", "Sanaa ni ufundi."],
    ),
    q1(
      "k6b-sanaa-03",
      "foundation",
      "Tashbihi ni nini?",
      mcq(
        [
          "Kulinganisha kwa 'kama'",
          "Mada ya shairi",
          "Idadi ya silabi",
          "Mishororo",
        ],
        0,
      ),
      "Kulinganisha kwa 'kama'",
      ["Tashbihi hutumia 'kama' au 'sawa'.", "Idadi ya silabi ni mizani."],
    ),
    q1(
      "k6b-sanaa-04",
      "foundation",
      "Istiara ni nini?",
      mcq(
        [
          "Kulinganisha kwa 'kama'",
          "Kulinganisha kimoja na kingine bila 'kama'",
          "Mada",
          "Mizani",
        ],
        1,
      ),
      "Kulinganisha kimoja na kingine bila 'kama'",
      ["Istiara hulinganisha moja kwa moja.", "Tashbihi hutumia 'kama'."],
    ),
    q1(
      "k6b-sanaa-05",
      "foundation",
      "Ni ipi ni tofauti kati ya sanaa na maudhui?",
      mcq(
        [
          "Sanaa ni ufundi, maudhui ni mada",
          "Sanaa ni mada, maudhui ni ufundi",
          "Zote ni mada",
          "Zote ni ufundi",
        ],
        0,
      ),
      "Sanaa ni ufundi, maudhui ni mada",
      ["Sanaa ni ufundi wa lugha; maudhui ni mada.", "Hiyo ndiyo tofauti."],
    ),
    q1(
      "k6b-sanaa-06",
      "foundation",
      "Maudhui ya shairi yanaweza kuwa ya nini?",
      mcq(
        [
          "Upendo, amani, maisha",
          "Matukio, wahusika",
          "Mizani, vina",
          "Mishororo, vibeti",
        ],
        0,
      ),
      "Upendo, amani, maisha",
      ["Maudhui ni mada ya shairi.", "Matukio ni za riwaya."],
    ),
    q1(
      "k6b-sanaa-07",
      "foundation",
      "Tashbihi hutumia neno gani?",
      mcq(["lakini", "kama", "kwa sababu", "ili"], 1),
      "kama",
      ["Tashbihi hutumia 'kama' au 'sawa'.", "'Lakini' ni kiunganishi."],
    ),
    q1(
      "k6b-sanaa-08",
      "foundation",
      "Ni ipi ni sentensi sahihi kuhusu sanaa?",
      mcq(
        [
          "Sanaa ni mada ya shairi",
          "Sanaa ni ufundi wa lugha unaotumika na mshairi",
          "Sanaa ni mishororo",
          "Sanaa ni vina",
        ],
        1,
      ),
      "Sanaa ni ufundi wa lugha unaotumika na mshairi",
      ["Sanaa ni ufundi wa lugha.", "Husaidia kuonyesha uzuri."],
    ),
    q1(
      "k6b-sanaa-09",
      "foundation",
      "Istiara hutofautiana na tashbihi kwa nini?",
      mcq(
        [
          "Istiara hulinganisha moja kwa moja, tashbihi hutumia 'kama'",
          "Istiara hailinganisha kitu, tashbihi hulinganisha",
          "Istiara hutumia 'kama', tashbihi haifanyi hivyo",
          "Zote mbili hutumia 'kama'",
        ],
        0,
      ),
      "Istiara hulinganisha moja kwa moja, tashbihi hutumia 'kama'",
      [
        "Istiara hulinganisha moja kwa moja; tashbihi hutumia 'kama'.",
        "Hiyo ndiyo tofauti.",
      ],
    ),
    q1(
      "k6b-sanaa-10",
      "standard",
      "Kulingana na jedwali, kipengele gani ni ufundi wa lugha?",
      mcq(["Maudhui", "Sanaa", "Mizani", "Ubeti"], 1),
      "Sanaa",
      ["Sanaa ni ufundi wa lugha.", "Maudhui ni mada."],
      sanaaJedwali,
    ),
    q1(
      "k6b-sanaa-11",
      "standard",
      "Ni ipi ni mfululizo sahihi wa hatua za kufahamu shairi?",
      mcq(
        [
          "Soma, tambua sanaa, tambua maudhui, tolea maana",
          "Tambua maudhui, soma, tolea maana, tambua sanaa",
          "Tolea maana, soma, tambua sanaa, tambua maudhui",
          "Soma, tolea maana, tambua sanaa, tambua maudhui",
        ],
        0,
      ),
      "Soma, tambua sanaa, tambua maudhui, tolea maana",
      ["Hatua za kufahamu ni hizo.", "Maana hutolewa mwishoni."],
    ),
    q1(
      "k6b-sanaa-12",
      "standard",
      "Shairi 'Pendo la Mzazi' lina mishororo na vina; maudhui yake ni nini?",
      mcq(
        ["Ufundi wa lugha", "Upendo wa mzazi", "Idadi ya silabi", "Mishororo"],
        1,
      ),
      "Upendo wa mzazi",
      ["Maudhui ni mada ya shairi.", "Hapa ni upendo wa mzazi."],
    ),
    q1(
      "k6b-sanaa-13",
      "standard",
      "Ni ipi ni sentensi sahihi kuhusu tashbihi?",
      mcq(
        [
          "Tashbihi hutumia 'kama' kulinganisha vitu",
          "Tashbihi ni mada",
          "Tashbihi ni idadi ya silabi",
          "Tashbihi ni mishororo",
        ],
        0,
      ),
      "Tashbihi hutumia 'kama' kulinganisha vitu",
      ["Tashbihi hutumia 'kama' au 'sawa'.", "Hulinganisha vitu viwili."],
    ),
    q1(
      "k6b-sanaa-14",
      "standard",
      "Kwa nini sanaa ni muhimu katika shairi?",
      mcq(
        [
          "Ili kuongeza matukio",
          "Ili kuonyesha uzuri na maana",
          "Ili kuandika riwaya",
          "Ili kutengeneza mizani",
        ],
        1,
      ),
      "Ili kuonyesha uzuri na maana",
      ["Sanaa husaidia kuonyesha uzuri.", "Hufanya shairi liwe zuri."],
    ),
    q1(
      "k6b-sanaa-15",
      "standard",
      "Ni ipi ni sentensi sahihi kuhusu maudhui?",
      mcq(
        [
          "Maudhui ni ufundi wa lugha",
          "Maudhui ni mada au maana ya shairi",
          "Maudhui ni vina",
          "Maudhui ni ubeti",
        ],
        1,
      ),
      "Maudhui ni mada au maana ya shairi",
      ["Maudhui ni mada ya shairi.", "Hufanya msomaji afahamu."],
    ),
    bq({
      key: "k6b-sanaa-16",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya sanaa na maudhui kwa kutumia mifano.",
      answer: text([
        "sanaa ni ufundi",
        "maudhui ni mada",
        "tashbihi ni sanaa",
        "upendo ni maudhui",
      ]),
      finalAnswer: "Sanaa ni ufundi wa lugha; maudhui ni mada ya shairi.",
      steps: [
        [
          "Sanaa ni ufundi wa lugha; mfano: tashbihi na istiara.",
          "Sanaa husaidia kuonyesha uzuri.",
          "B1",
        ],
        [
          "Maudhui ni mada ya shairi; mfano: upendo, amani, maisha.",
          "Maudhui hufanya msomaji afahamu.",
          "B1",
        ],
        [
          "Sanaa na maudhui hufanya kazi pamoja.",
          "Sanaa hufanya uzuri; maudhui hufanya maana.",
          "A1",
        ],
      ],
      notes: ["Mfano halisi husaidia."],
    }),
    bq({
      key: "k6b-sanaa-17",
      difficulty: "standard",
      prompt: "Taja sanaa mbili za lugha zinazotumika katika mashairi.",
      answer: text([
        "tashbihi",
        "istiara",
        "tashbihi na istiara",
        "tashbihi, istiara",
      ]),
      finalAnswer: "Tashbihi na istiara",
      steps: [
        [
          "Tashbihi ni kulinganisha kwa 'kama'.",
          "Tashbihi ni sanaa ya lugha.",
          "B1",
        ],
        [
          "Istiara ni kulinganisha kimoja na kingine bila 'kama'.",
          "Istiara pia ni sanaa ya lugha.",
          "B1",
        ],
        [
          "Vina na mizani ni vipengele vya muundo, si sanaa.",
          "Vina na mizani ni za muundo wa shairi.",
          "A1",
        ],
      ],
      notes: ["Tashbihi na istiara ni mifano sahihi."],
    }),
    q1(
      "k6b-sanaa-18",
      "standard",
      "Soma kifungu. Ni sanaa gani iliyotumika katika mstari uliopigiwa mstari?",
      mcq(["Tashbihi", "Istiara", "Maudhui", "Ubeti"], 0),
      "Tashbihi",
      ["Mstari una 'kama' kulinganisha vitu.", "Hiyo ni tashbihi."],
      passage(
        "prose",
        [
          "Shairi la ‘Bustani’ lina mstari unaosema: ‘Maua ni kama nyota zinazoangaza.’ Hapa, ‘kama’ inatumika kulinganisha maua na nyota.",
        ],
        { title: "Shairi la Bustani" },
      ),
    ),
    q1(
      "k6b-sanaa-19",
      "advanced",
      "Ni ipi ni sentensi sahihi kabisa kuhusu sanaa na maudhui?",
      mcq(
        [
          "Sanaa ni ufundi wa lugha; maudhui ni mada ya shairi.",
          "Sanaa ni mada; maudhui ni ufundi.",
          "Sanaa na maudhui ni sawa.",
          "Maudhui ni mishororo.",
        ],
        0,
      ),
      "Sanaa ni ufundi wa lugha; maudhui ni mada ya shairi.",
      ["Sanaa ni ufundi; maudhui ni mada.", "Hiyo ndiyo tofauti."],
    ),
    q1(
      "k6b-sanaa-21",
      "advanced",
      "Ni ipi ni sentensi yenye kosa kuhusu sanaa na maudhui?",
      mcq(
        [
          "Sanaa ni ufundi wa lugha.",
          "Maudhui ni mada ya shairi.",
          "Tashbihi hutumia 'kama'.",
          "Maudhui ni ufundi wa lugha.",
        ],
        3,
      ),
      "Maudhui ni ufundi wa lugha.",
      ["Maudhui ni mada, si ufundi.", "Sanaa ndiyo ufundi."],
    ),
    q1(
      "k6b-sanaa-22",
      "advanced",
      "Kulingana na mchoro, hatua ya tatu ya kufahamu shairi ni ipi?",
      mcq(["Soma shairi", "Tambua sanaa", "Tambua maudhui", "Toa maana"], 2),
      "Tambua maudhui",
      ["Hatua ya tatu ni kutambua mada.", "Toa maana ni hatua ya mwisho."],
      sanaaHatua,
    ),
    bq({
      key: "k6b-sanaa-23",
      difficulty: "advanced",
      prompt: "Tambua sanaa na maudhui katika shairi ‘Mwanafunzi’.",
      answer: text(["tashbihi", "istiara", "masomo", "elimu"]),
      finalAnswer: "Sanaa ni tashbihi; maudhui ni masomo.",
      steps: [
        [
          "Tafuta tashbihi na istiara katika shairi.",
          "Sanaa ni ufundi wa lugha.",
          "M1",
        ],
        ["Tambua mada kuu ya shairi.", "Maudhui ni mada.", "B1"],
        [
          "Shairi ‘Mwanafunzi’ lina maudhui ya masomo na bidii.",
          "Maudhui ni mada ya shairi.",
          "A1",
        ],
      ],
      notes: ["Taja sanaa na maudhui kwa usahihi."],
    }),
    q1(
      "k6b-sanaa-24",
      "advanced",
      "Shairi 'Upendo' lina mstari 'Moyo ni kama moto'. Ni sanaa gani na maudhui gani?",
      mcq(
        [
          "Istiara, amani",
          "Tashbihi, upendo",
          "Maudhui, sanaa",
          "Vina, mizani",
        ],
        1,
      ),
      "Tashbihi, upendo",
      ["'Kama' inaonyesha tashbihi.", "Mada ya shairi ni upendo."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Msalaba                                                           */
/* ------------------------------------------------------------------ */

export const kiswahili6ExpandB: StrandSeed = {
  slug: "fasihi-ushairi",
  title: "Fasihi na Ushairi",
  subStrands: [
    {
      slug: "fasihi",
      title: "Tamthilia na Riwaya",
      description:
        "Tamthilia ni kazi ya fasihi inayochukuliwa igizoni; riwaya ni kazi ndefu ya hadithi.",
      concepts: [tamthilia, riwaya],
    },
    {
      slug: "ushairi",
      title: "Ushairi",
      description:
        "Mashairi huundwa na mishororo, vibeti, vina na mizani; sanaa na maudhui hufanya shairi kuwa na maana.",
      concepts: [mashairiMuundo, sanaaMaudhui],
    },
  ],
};
