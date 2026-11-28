import {
  bq,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  ngeliSim,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 4 — expansion strand A.
 * Covers NEW topics not in the existing strands:
 * ngeli ya LI-YA, ngeli ya U-I na I-ZI, viunganishi, na
 * vivumishi vya mahali.
 * Question keys are prefixed "k4a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const ngeliJedwali = table(
  ["Ngeli", "Umoja", "Wingi", "Mfano"],
  [
    ["LI-YA", "li-", "ya-", "Tunda limeiva. Matunda yameiva."],
    ["U-I", "u-", "i-", "Mti umeanguka. Miti imeanguka."],
    ["I-ZI", "i-", "zi-", "Nyumba imeanguka. Nyumba zimeanguka."],
  ],
  "Ngeli za LI-YA, U-I na I-ZI",
);

const mahaliJedwali = table(
  ["Kivumishi", "Maana", "Mfano"],
  [
    ["karibu", "Neno liko karibu", "Duka la karibu lina mpira."],
    ["mbali", "Neno liko mbali", "Shule yetu iko mbali na soko."],
    ["mbele", "Neno liko mbele", "Nyumba yetu iko mbele ya barabara."],
    ["nyuma", "Neno liko nyuma", "Shamba liko nyuma ya nyumba."],
    ["hapa", "Mahali tunapo", "Hapa kuna mtoto mdogo."],
    ["huko", "Mahali mulepo", "Huko kuna msitu mkubwa."],
  ],
  "Vivumishi vya mahali",
);

const viunganishiJedwali = table(
  ["Kiunganishi", "Kazi", "Mfano"],
  [
    ["na", "Kuunganisha vitu sawasawa", "Amina na Baraka wanacheza."],
    ["au", "Kuchagua", "Unataka chai au kahawa?"],
    ["lakini", "Kunyunyiza", "Nilitaka kuja lakini mvua ilinyesha."],
    ["wala", "Kukanusha", "Hajasoma wala hajafanya kazi."],
    ["pia", "Kuongeza", "Yeye pia anapenda kusoma."],
  ],
  "Viunganishi vya sentensi",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Ngeli za Nomino                                        */
/* ------------------------------------------------------------------ */

const ngeliLiYa = makeConcept({
  slug: "ngeli-li-ya",
  title: "Ngeli ya LI-YA",
  summary:
    "Ngeli ya LI-YA ina nomino za vitu vingi. Jifunze umoja na wingi wake na jinsi maneno yanavyopatana nayo.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya LI-YA",
      "Kuandika umoja na wingi wa nomino za LI-YA",
      "Kupatanisha nomino za LI-YA na vitenzi, vimilikishi na vivumishi",
    ],
    explanation: [
      "Ngeli ni kundi la nomino zinazopata viambishi vinavyofanana katika sentensi. Ngeli ya LI-YA ina nomino nyingi za vitu tunavyotumia kila siku, kama tunda, embe, jicho, jiwe, yai na darasa.",
      "Wingi wa nomino za LI-YA huanza kwa kawaida na ma-. Tunda huwa matunda, embe huwa maembe, yai huwa mayai na darasa huwa madarasa. Lakini nomino zingine hubadilika kabisa: jicho huwa macho, jiwe huwa mawe na ua huwa maua. Lazima uzikariri nomino hizi.",
      "Nomino za LI-YA hupatana na li- katika umoja na ya- katika wingi kwenye kitenzi. Tunasema “Tunda langu zuri limeiva” katika umoja na “Matunda yangu mazuri yameiva” katika wingi. Angalia vimilikishi pia: langu hubadilika kuwa yangu.",
      "Unapozungumza sokoni au nyumbani kuhusu matunda, machungwa, mayai na machungwa, unatumia LI-YA. Tumia kichezo cha ngeli hapa chini kuona sentensi ikibadilika kutoka umoja hadi wingi.",
    ],
    keyFacts: [
      {
        title: "Umoja",
        statement: "Hupatana na li-: Tunda limeiva, jicho limezama.",
      },
      {
        title: "Wingi",
        statement: "Hupatana na ya-: Matunda yameiva, macho yamefunguka.",
      },
      {
        title: "Wingi wa kawaida",
        statement: "Nomino nyingi huanza na ma-: tunda, matunda.",
      },
      {
        title: "Wingi wa kipekee",
        statement: "jicho, macho; jiwe, mawe; yai, mayai.",
      },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Tunda langu zuri limeiva.”",
      diagram: ngeliSim("LI-YA", "umoja"),
      steps: [
        "Tunda iko katika LI-YA. Wingi wake ni matunda.",
        "Kimilikishi cha wingi ni yangu, kivumishi ni mazuri na kitenzi huanza na ya-.",
      ],
      answer: "Matunda yangu mazuri yameiva.",
    },
    commonMistakes: [
      "Kuandika “majicho” badala ya “macho”",
      "Kusema “Matunda yangu limeiva” badala ya “yameiva”",
      "Kuchanganya LI-YA na A-WA, kwa mfano “jicho ameingia”",
    ],
    realLifeLink:
      "Sokoni unaposema “Maembe haya ni matamu” au “Mayai yote yamevunjika”, unatumia ngeli ya LI-YA.",
    diagrams: [
      ngeliJedwali,
      ngeliSim("LI-YA", "umoja"),
      ngeliSim("LI-YA", "wingi"),
      img(
        LANG_IMG.market,
        "Soko lenye matunda na mayai",
        "Matunda, maembe na mayai sokoni ni nomino za LI-YA.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "LI-YA",
      statement:
        "Ngeli ya LI-YA ina nomino zinazopatana na li- katika umoja na ya- katika wingi.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kitenzi cha umoja huanza na li-: limeiva. Kitenzi cha wingi huanza na ya-: yameiva.",
    },
  ],
  questions: [
    q1(
      "k4a-liya-01",
      "foundation",
      "Nomino “tunda” iko katika ngeli gani?",
      mcq(["KI-VI", "LI-YA", "A-WA", "U-I"], 1),
      "LI-YA",
      ["Tunda ni nomino ya LI-YA; wingi wake ni matunda."],
    ),
    q1(
      "k4a-liya-02",
      "foundation",
      "Wingi wa “embe” ni upi?",
      mcq(["vembe", "maembe", "yembe", "membembe"], 1),
      "maembe",
      ["Embe ni LI-YA; wingi wake huanza na ma-."],
    ),
    q1(
      "k4a-liya-03",
      "foundation",
      "Wingi wa “jicho” ni upi?",
      mcq(["majicho", "macho", "vicho", "yicho"], 1),
      "macho",
      ["Jicho hubadilika kuwa macho; ni wingi wa kipekee wa LI-YA."],
      ngeliSim("LI-YA", "wingi", {
        nouns: { umoja: "jicho", wingi: "macho" },
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k4a-liya-04",
      "foundation",
      "Wingi wa “yai” ni upi?",
      mcq(["vayi", "mayai", "miayi", "yayai"], 1),
      "mayai",
      ["Yai ni LI-YA; wingi wake ni mayai."],
    ),
    q1(
      "k4a-liya-05",
      "standard",
      "Ni nomino ipi iko katika ngeli ya LI-YA?",
      mcq(["mtoto", "kitabu", "jiwe", "mti"], 2),
      "jiwe",
      ["Jiwe ni LI-YA; ni nomino ya kitu na wingi wake ni mawe."],
    ),
    q1(
      "k4a-liya-06",
      "standard",
      "Wingi wa “darasa” ni upi?",
      mcq(["vidarasa", "madarasa", "nidarasa", "darasa"], 1),
      "madarasa",
      ["Darasa ni LI-YA; wingi wake ni madarasa."],
    ),
    q1(
      "k4a-liya-07",
      "foundation",
      "Kamilisha: “Tunda ___ limeiva.” (changu)",
      mcq(["changu", "langu", "yangu", "yake"], 1),
      "langu",
      ["Tunda ni LI-YA umoja; kimilikishi chake ni langu."],
    ),
    q1(
      "k4a-liya-08",
      "foundation",
      "Kamilisha: “Matunda ___ yameiva.” (changu)",
      mcq(["langu", "yangu", "zangu", "yake"], 1),
      "yangu",
      ["Matunda ni wingi wa LI-YA; kimilikishi chake ni yangu."],
    ),
    q1(
      "k4a-liya-09",
      "standard",
      "Kamilisha: “Tunda ___ limeanguka chini.” (-zuri)",
      mcq(["zuri", "mazuri", "kizuri", "vizuri"], 0),
      "zuri",
      ["Umoja wa LI-YA hutumia kivumishi kisichobadilika kwa -zuri."],
    ),
    q1(
      "k4a-liya-10",
      "standard",
      "Kamilisha: “Matunda ___ yameanguka chini.” (-zuri)",
      mcq(["zuri", "mazuri", "vizuri", "wazuri"], 1),
      "mazuri",
      ["Wingi wa LI-YA hutumia ma-: mazuri."],
    ),
    q1(
      "k4a-liya-11",
      "standard",
      "Ni sentensi ipi iko sahihi?",
      mcq(
        [
          "Matunda yangu yameiva vizuri.",
          "Matunda yangu limeiva vizuri.",
          "Matunda langu yameiva vizuri.",
          "Matunda yangu imeiva vizuri.",
        ],
        0,
      ),
      "Matunda yangu yameiva vizuri.",
      ["Wingi wa LI-YA hupatana na ya-: yameiva."],
      sentenceSim(["Matunda", "yangu", "yameiva", "vizuri."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k4a-liya-12",
      "standard",
      "Ni sentensi ipi inatumia upatanisho sahihi wa LI-YA?",
      mcq(
        [
          "Jicho langu limefunguka.",
          "Jicho langu yamefunguka.",
          "Jicho langu imefunguka.",
          "Jicho langu zimefunguka.",
        ],
        0,
      ),
      "Jicho langu limefunguka.",
      ["Jicho ni LI-YA umoja; kitenzi huanza na li-: limefunguka."],
    ),
    bq({
      key: "k4a-liya-13",
      difficulty: "standard",
      prompt: "Andika kwa wingi: “Jiwe zuri limeanguka.”",
      answer: text(["Mawe mazuri yameanguka", "mawe mazuri yameanguka."]),
      finalAnswer: "Mawe mazuri yameanguka.",
      steps: [
        [
          "Jiwe ni LI-YA; wingi wake ni mawe.",
          "Nomino hubadilika na kivumishi hubadilika kuwa mazuri.",
          "M1",
        ],
        [
          "Mawe mazuri yameanguka.",
          "Kitenzi cha wingi wa LI-YA huanza na ya-: yameanguka.",
          "A1",
        ],
      ],
      notes: ["Jiwe ni nomino ya LI-YA yenye wingi wa kipekee: mawe."],
    }),
    q1(
      "k4a-liya-14",
      "standard",
      "Mchoro unaonyesha nomino ya wingi ya LI-YA. Kitenzi chake huanza na kiambishi kipi?",
      mcq(["li-", "ya-", "vi-", "wa-"], 1),
      "ya-",
      ["Wingi wa LI-YA hupatana na ya-."],
      ngeliSim("LI-YA", "wingi", {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k4a-liya-15",
      "standard",
      "Tazama jedwali la ngeli. Kwa LI-YA, kitenzi cha umoja huanza na kiambishi kipi?",
      mcq(["li-", "ya-", "i-", "zi-"], 0),
      "li-",
      ["Umoja wa LI-YA hupatana na li-."],
      ngeliJedwali,
    ),
    q1(
      "k4a-liya-16",
      "advanced",
      "Soma kifungu. Kifungu kinaeleza nini kuhusu nomino za LI-YA?",
      mcq(
        [
          "Matunda ni nomino za KI-VI",
          "Matunda ni nomino za LI-YA",
          "Matunda ni nomino za A-WA",
          "Matunda ni nomino za U-I",
        ],
        1,
      ),
      "Matunda ni nomino za LI-YA",
      [
        "Tunda na mayai ziko katika LI-YA; wingi wao ni matunda na mayai.",
        "Nomino za LI-YA hupatana na ya- katika wingi.",
      ],
      passage(
        "prose",
        [
          "Neema alinunua matunda sokoni. Alinunua matunda matamu na mayai matatu.",
          "Alivyofika nyumbani, alifungua sanduku na akaanza kula matunda.",
        ],
        { title: "Matunda ya Neema" },
      ),
    ),
    q1(
      "k4a-liya-17",
      "advanced",
      "Ni sentensi ipi iko sahihi kabisa?",
      mcq(
        [
          "Yai zangu mazuri yamevunjika.",
          "Yai langu zuri limevunjika.",
          "Yai zangu mazuri limevunjika.",
          "Yai langu mazuri yamevunjika.",
        ],
        1,
      ),
      "Yai langu zuri limevunjika.",
      [
        "Yai ni LI-YA umoja: kimilikishi langu, kivumishi zuri, kitenzi limevunjika.",
      ],
    ),
    q1(
      "k4a-liya-18",
      "advanced",
      "Andika kwa umoja: “Mawe mazuri yameanguka.”",
      mcq(
        [
          "Jiwe zuri limeanguka.",
          "Jiwe zuri yameanguka.",
          "Jiwe zuri imeanguka.",
          "Jiwe zuri zimeanguka.",
        ],
        0,
      ),
      "Jiwe zuri limeanguka.",
      ["Wingi wa jiwe ni mawe; umoja wake ni jiwe na kivumishi chake ni zuri."],
    ),
    bq({
      key: "k4a-liya-19",
      difficulty: "standard",
      prompt:
        "Tunga sentensi ya LI-YA kwa kutumia neno “darasa” na kivumishi “-kubwa”.",
      answer: text([
        "Darasa langu kubwa linafunzi wengi",
        "Darasa zuri kubwa linafunzi",
        "Darasa langu kubwa ni safi",
      ]),
      finalAnswer: "Darasa langu kubwa linafunzi wengi.",
      steps: [
        [
          "Darasa ni LI-YA; kimilikishi cha umoja ni langu.",
          "Kivumishi cha LI-YA umoja ni kubwa.",
          "M1",
        ],
        [
          "Darasa langu kubwa linafunzi wengi.",
          "Sentensi inatumia upatanisho sahihi wa LI-YA.",
          "A1",
        ],
      ],
      notes: [
        "Kubali sentensi nyingine sahihi zinazotumia darasa na kivumishi.",
      ],
    }),
    q1(
      "k4a-liya-20",
      "foundation",
      "Kamilisha: “___ yameiva vizuri.” (matunda)",
      mcq(["Yameiva", "Limeiva", "Imeiva", "Vimeiva"], 0),
      "Yameiva",
      ["Matunda ni wingi wa LI-YA; kitenzi huanza na ya-."],
    ),
    q1(
      "k4a-liya-21",
      "foundation",
      "Wingi wa “ua” ni upi?",
      mcq(["maua", "yua", "vua", "aua"], 0),
      "maua",
      ["Ua ni LI-YA; wingi wake ni maua."],
    ),
    q1(
      "k4a-liya-22",
      "foundation",
      "Ni sentensi ipi inatumia wingi sahihi wa LI-YA?",
      mcq(
        [
          "Mawe mazuri yameanguka.",
          "Mato mazuri yameanguka.",
          "Miji mazuri yameanguka.",
          "Viwe mazuri vimeanguka.",
        ],
        0,
      ),
      "Mawe mazuri yameanguka.",
      ["Jiwe ni LI-YA; wingi wake ni mawe na kivumishi ni mazuri."],
    ),
    q1(
      "k4a-liya-23",
      "foundation",
      "Kamilisha: “Macho ___ mazuri yamefunguka.” (mimi)",
      mcq(["yangu", "langu", "zangu", "yake"], 0),
      "yangu",
      ["Macho ni wingi wa LI-YA; kimilikishi cha mimi ni yangu."],
    ),
    q1(
      "k4a-liya-24",
      "advanced",
      "Soma sentensi: “Tunda langu zuri limeiva.” Ni kibadilisho gani cha sentensi hiyo ni sahihi kwa wingi?",
      mcq(
        [
          "Matunda yangu mazuri limeiva.",
          "Matunda langu mazuri yameiva.",
          "Matunda yangu mazuri yameiva.",
          "Matunda yangu mazuri imeiva.",
        ],
        2,
      ),
      "Matunda yangu mazuri yameiva.",
      ["Wingi wa LI-YA: kimilikishi yangu, kivumishi mazuri, kitenzi yameiva."],
      passage(
        "prose",
        [
          "Tunda langu zuri limeiva. Nilikila sokoni na kumnunua kwa shilingi kumi.",
          "Nilipofika nyumbani, nilikula tunda hilo mara moja.",
        ],
        { title: "Tunda la Neema" },
      ),
    ),
    q1(
      "k4a-liya-25",
      "standard",
      "Ni sentensi ipi inatumia nomino ya LI-YA kwa usahihi?",
      mcq(
        [
          "Yai zangu zuri limevunjika.",
          "Yai langu mazuri limevunjika.",
          "Yai langu zuri yamevunjika.",
          "Yai langu zuri limevunjika.",
        ],
        3,
      ),
      "Yai langu zuri limevunjika.",
      [
        "Yai ni LI-YA umoja; kimilikishi langu, kivumishi zuri, kitenzi limevunjika.",
      ],
    ),
    bq({
      key: "k4a-liya-26",
      difficulty: "advanced",
      prompt: "Badilisha sentensi kuwa wingi: “Darasa zuri ni kubwa.”",
      answer: text([
        "Madarasa mazuri ni makubwa",
        "madarasa mazuri ni makubwa.",
      ]),
      finalAnswer: "Madarasa mazuri ni makubwa.",
      steps: [
        [
          "Darasa ni LI-YA; wingi wake ni madarasa.",
          "Kivumishi hubadilika kuwa mazuri na kivumishi kikubwa kuwa makubwa.",
          "M1",
        ],
        [
          "Madarasa mazuri ni makubwa.",
          "Sentensi inatumia upatanisho sahihi wa wingi wa LI-YA.",
          "A1",
        ],
      ],
      notes: [
        "Kivumishi -kubwa hubadilika kuwa -makubwa katika wingi wa LI-YA.",
      ],
    }),
    q1(
      "k4a-liya-27",
      "standard",
      "Kamilisha: “___ zangu ni mazuri.” (matunda)",
      mcq(["Yangu", "Langu", "Zangu", "Vangu"], 0),
      "Yangu",
      ["Matunda ni wingi wa LI-YA; kimilikishi cha mimi ni yangu."],
    ),
    q1(
      "k4a-liya-28",
      "advanced",
      "Ni sentensi ipi ina makosa?",
      mcq(
        [
          "Matunda yangu mazuri yameiva.",
          "Matunda yangu mazuri limeiva.",
          "Yai langu zuri limevunjika.",
          "Jicho langu limefunguka.",
        ],
        1,
      ),
      "Matunda yangu mazuri limeiva.",
      ["Wingi wa LI-YA hutumia ya-: yameiva, si limeiva."],
    ),
    q1(
      "k4a-liya-29",
      "foundation",
      "Wingi wa “jiwe” ni upi?",
      mcq(["majiwe", "mawe", "viwe", "miwe"], 1),
      "mawe",
      ["Jiwe ni LI-YA; wingi wake ni mawe."],
    ),
    q1(
      "k4a-liya-30",
      "foundation",
      "Ni nomino ipi haiko katika ngeli ya LI-YA?",
      mcq(["tunda", "jicho", "yai", "mtoto"], 3),
      "mtoto",
      ["Mtoto ni A-WA; si LI-YA."],
    ),
  ],
});

const ngeliUzi = makeConcept({
  slug: "ngeli-u-i-izi",
  title: "Ngeli ya U-I na I-ZI",
  summary:
    "Ngeli ya U-I ina nomino kama mti na mlima. Ngeli ya I-ZI ina nomino kama nyumba na meza. Jifunze zote mbili.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya U-I",
      "Kutambua nomino za ngeli ya I-ZI",
      "Kuandika umoja na wingi wa nomino za U-I na I-ZI",
      "Kupatanisha nomino za U-I na I-ZI na maneno mengine",
    ],
    explanation: [
      "Ngeli ya U-I ina nomino za vitu na sehemu za mwili kama mti, mlima, mto, mkono, mguu na mlango. Nomino hizi huanza na m- katika umoja na mi- katika wingi: mti huwa miti, mlima huwa milima na mto huwa mito.",
      "Kitenzi cha U-I huanza na u- katika umoja na i- katika wingi. Tunasema “Mti umeanguka” lakini “Miti imeanguka”. Kimilikishi pia hubadilika: “Mti wangu” lakini “Miti yangu”.",
      "Ngeli ya I-ZI ina nomino nyingi za vitu na mahali kama nyumba, meza, kalamu, barabara, shule na simu. Nomino hizi hazibadiliki katika umoja na wingi: nyumba moja, nyumba tatu. Lakini maneno yanayofuatana nayo hubadilika.",
      "Kitenzi cha I-ZI huanza na i- katika umoja na zi- katika wingi. Tunasema “Nyumba imeanguka” lakini “Nyumba zimeanguka”. Kimilikishi cha I-ZI ni yangu katika umoja na zangu katika wingi: “Nyumba yangu” na “Nyumba zangu”.",
      "Usichanganye U-I na A-WA. Mtoto na mwalimu ni watu na wanyama, kwa hiyo ni A-WA hata zikianza na m-. Mti na mlima si viumbe hai, kwa hiyo ni U-I.",
    ],
    keyFacts: [
      {
        title: "U-I",
        statement:
          "Nomino: mti, mlima, mto, mkono, mguu. Wingi: miti, milima, mito.",
      },
      {
        title: "U-I kitenzi",
        statement: "Umoja u-: umeanguka. Wingi i-: imeanguka.",
      },
      {
        title: "I-ZI",
        statement: "Nomino: nyumba, meza, kalamu, barabara, shule, simu.",
      },
      {
        title: "I-ZI kitenzi",
        statement: "Umoja i-: imeanguka. Wingi zi-: zimeanguka.",
      },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Mti wangu mrefu umeanguka.”",
      diagram: ngeliSim("U-I", "umoja"),
      steps: [
        "Mti ni U-I; wingi wake ni miti.",
        "Kimilikishi hubadilika kuwa yangu, kivumishi kuwa mirefu na kitenzi kuwa imeanguka.",
      ],
      answer: "Miti yangu mirefu imeanguka.",
    },
    commonMistakes: [
      "Kuandika “watoto wanacheza” kwa nomino ya U-I",
      "Kusema “nyumba zangu imeanguka” badala ya “zimeanguka”",
      "Kuchanganya U-I na A-WA, kwa mfano “mtoto ni U-I”",
      "Kuweka “manyumba” badala ya “nyumba”",
    ],
    realLifeLink:
      "Unapozungumza kuhusu miti shuleni, mito na milima ya Kenya, unatumia U-I. Unapozungumza kuhusu nyumba, meza na barabara, unatumia I-ZI.",
    diagrams: [
      ngeliJedwali,
      ngeliSim("U-I", "umoja"),
      ngeliSim("U-I", "wingi"),
      ngeliSim("I-ZI", "umoja"),
      img(
        LANG_IMG.readingTree,
        "Miti mikubwa shuleni",
        "Mti ni U-I; wingi wake ni miti.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "U-I",
      statement:
        "Ngeli ya U-I ina nomino zisizo viumbe hai zinazopatana na u- katika umoja na i- katika wingi.",
    },
    {
      kind: "convention",
      title: "I-ZI",
      statement:
        "Ngeli ya I-ZI ina nomino zinazobaki sawa katika umoja na wingi; hutumia i- na zi- kwenye kitenzi.",
    },
  ],
  questions: [
    q1(
      "k4a-uizi-01",
      "foundation",
      "Nomino “mti” iko katika ngeli gani?",
      mcq(["A-WA", "KI-VI", "U-I", "LI-YA"], 2),
      "U-I",
      ["Mti ni U-I; wingi wake ni miti."],
    ),
    q1(
      "k4a-uizi-02",
      "foundation",
      "Wingi wa “mlima” ni upi?",
      mcq(["vilima", "milima", "yalima", "mlima"], 1),
      "milima",
      ["Mlima ni U-I; m- hubadilika kuwa mi-."],
    ),
    q1(
      "k4a-uizi-03",
      "foundation",
      "Wingi wa “mto” ni upi?",
      mcq(["mito", "vito", "yto", "mto"], 0),
      "mito",
      ["Mto ni U-I; wingi wake ni mito."],
    ),
    q1(
      "k4a-uizi-04",
      "standard",
      "Ni nomino ipi iko katika ngeli ya U-I?",
      mcq(["mtoto", "kitabu", "mlango", "nyumba"], 2),
      "mlango",
      ["Mlango ni U-I; mtoto ni A-WA, kitabu ni KI-VI, nyumba ni I-ZI."],
    ),
    q1(
      "k4a-uizi-05",
      "standard",
      "Nomino “nyumba” iko katika ngeli gani?",
      mcq(["KI-VI", "U-I", "LI-YA", "I-ZI"], 3),
      "I-ZI",
      ["Nyumba ni I-ZI; umoja na wingi hubaki nyumba."],
    ),
    q1(
      "k4a-uizi-06",
      "standard",
      "Wingi wa “nyumba” ni upi?",
      mcq(["nyumba", "manyumba", "minyumba", "vinyumba"], 0),
      "nyumba",
      ["Nyumba ni I-ZI; haibadiliki katika wingi."],
    ),
    q1(
      "k4a-uizi-07",
      "foundation",
      "Kamilisha: “Mti ___ umeanguka.” (mimi)",
      mcq(["wangu", "yangu", "zangu", "wake"], 0),
      "wangu",
      ["Mti ni U-I umoja; kimilikishi chake ni wangu."],
    ),
    q1(
      "k4a-uizi-08",
      "standard",
      "Kamilisha: “Miti ___ imeanguka.” (mimi)",
      mcq(["wangu", "yangu", "zangu", "wake"], 1),
      "yangu",
      ["Miti ni wingi wa U-I; kimilikishi chake ni yangu."],
    ),
    q1(
      "k4a-uizi-09",
      "foundation",
      "Kamilisha: “Nyumba ___ imeanguka.” (mimi)",
      mcq(["yangu", "zangu", "wangu", "langu"], 0),
      "yangu",
      ["Nyumba ni I-ZI umoja; kimilikishi chake ni yangu."],
    ),
    q1(
      "k4a-uizi-10",
      "standard",
      "Kamilisha: “Nyumba ___ zimeanguka.” (mimi)",
      mcq(["yangu", "zangu", "wangu", "langu"], 1),
      "zangu",
      [
        "Nyumba ni I-ZI; katika wingi kimilikishi ni zangu na kitenzi huanza na zi-.",
      ],
    ),
    q1(
      "k4a-uizi-11",
      "standard",
      "Ni sentensi ipi iko sahihi?",
      mcq(
        [
          "Mto wangu umejaa maji.",
          "Mto wangu imejaa maji.",
          "Mto wangu zimejaa maji.",
          "Mto wangu yamejaa maji.",
        ],
        0,
      ),
      "Mto wangu umejaa maji.",
      ["Mto ni U-I umoja; kitenzi huanza na u-: umejaa."],
    ),
    q1(
      "k4a-uizi-12",
      "standard",
      "Ni sentensi ipi inatumia upatanisho sahihi wa I-ZI?",
      mcq(
        [
          "Nyumba yangu zimeanguka.",
          "Nyumba zangu imeanguka.",
          "Nyumba zangu zimeanguka.",
          "Nyumba zangu vimeanguka.",
        ],
        2,
      ),
      "Nyumba zangu zimeanguka.",
      ["I-ZI wingi hutumia zangu na kitenzi huanza na zi-."],
      sentenceSim(["Nyumba", "zangu", "zimeanguka."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    bq({
      key: "k4a-uizi-13",
      difficulty: "standard",
      prompt: "Andika kwa wingi: “Mlima mrefu umevunjika.”",
      answer: text(["Milima mirefu imevunjika"]),
      finalAnswer: "Milima mirefu imevunjika.",
      steps: [
        [
          "Mlima ni U-I; wingi wake ni milima.",
          "Kivumishi cha U-I hubadilika kuwa mirefu.",
          "M1",
        ],
        [
          "Milima mirefu imevunjika.",
          "Wingi wa U-I hupatana na i- kwenye kitenzi.",
          "A1",
        ],
      ],
    }),
    q1(
      "k4a-uizi-14",
      "standard",
      "Mchoro unaonyesha nomino ya wingi ya U-I. Kitenzi chake huanza na kiambishi kipi?",
      mcq(["u-", "i-", "ya-", "zi-"], 1),
      "i-",
      ["Wingi wa U-I hupatana na i-."],
      ngeliSim("U-I", "wingi", {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k4a-uizi-15",
      "standard",
      "Tazama jedwali la ngeli. Kwa I-ZI, kitenzi cha wingi huanza na kiambishi kipi?",
      mcq(["i-", "zi-", "ya-", "li-"], 1),
      "zi-",
      ["Wingi wa I-ZI hupatana na zi-."],
      ngeliJedwali,
    ),
    q1(
      "k4a-uizi-16",
      "foundation",
      "Kamilisha: “Mguu ___ umepasuka.” (mimi)",
      mcq(["wangu", "yangu", "zangu", "wake"], 0),
      "wangu",
      ["Mguu ni U-I umoja; kimilikishi chake ni wangu."],
    ),
    q1(
      "k4a-uizi-17",
      "standard",
      "Kamilisha: “Miguu ___ imepunguka.” (mimi)",
      mcq(["wangu", "yangu", "zangu", "wake"], 1),
      "yangu",
      ["Miguu ni wingi wa U-I; kimilikishi chake ni yangu."],
    ),
    q1(
      "k4a-uizi-18",
      "advanced",
      "Soma kifungu. Kifungu kinaeleza nini kuhusu nomino za I-ZI?",
      mcq(
        [
          "Nomino hazibadiliki katika umoja na wingi",
          "Nomino hubadilika kutoka m- hadi mi-",
          "Nomino hubadilika kutoka ki- hadi vi-",
          "Nomino hubadilika kutoka li- hadi ya-",
        ],
        0,
      ),
      "Nomino hazibadiliki katika umoja na wingi",
      [
        "Nyumba, meza, kalamu, barabara na shule ni I-ZI.",
        "I-ZI hutumia i- na zi- kwenye kitenzi.",
      ],
      passage(
        "prose",
        [
          "Nyumba yetu iko mbele ya barabara. Meza zetu ni nzuri na kalamu zetu ni nyingi.",
          "Barabara yetu ni ndefu na shule yetu ni kubwa.",
        ],
        { title: "Nyumba yetu" },
      ),
    ),
    q1(
      "k4a-uizi-19",
      "advanced",
      "Ni sentensi ipi iko sahihi kabisa?",
      mcq(
        [
          "Mlango wangu umevunjika.",
          "Mlango wangu imevunjika.",
          "Mlango wangu zimevunjika.",
          "Mlango wangu yamevunjika.",
        ],
        0,
      ),
      "Mlango wangu umevunjika.",
      ["Mlango ni U-I umoja; kitenzi huanza na u-: umevunjika."],
    ),
    q1(
      "k4a-uizi-20",
      "advanced",
      "Andika kwa umoja: “Milima mirefu imevunjika.”",
      mcq(
        [
          "Mlima mrefu umevunjika.",
          "Mlima mrefu imevunjika.",
          "Mlima mrefu zimevunjika.",
          "Mlima mrefu yamevunjika.",
        ],
        0,
      ),
      "Mlima mrefu umevunjika.",
      [
        "Wingi wa mlima ni milima; umoja wake ni mlima na kivumishi chake ni mrefu.",
      ],
    ),
    bq({
      key: "k4a-uizi-21",
      difficulty: "advanced",
      prompt: "Badilisha sentensi kuwa wingi: “Nyumba yangu nzuri imevunjika.”",
      answer: text(["Nyumba zangu nzuri zimevunjika"]),
      finalAnswer: "Nyumba zangu nzuri zimevunjika.",
      steps: [
        [
          "Nyumba ni I-ZI; umbo lake halibadiliki katika wingi.",
          "Kimilikishi hubadilika kuwa zangu.",
          "M1",
        ],
        [
          "Nyumba zangu nzuri zimevunjika.",
          "Kitenzi cha I-ZI wingi huanza na zi-: zimevunjika.",
          "A1",
        ],
      ],
    }),
    q1(
      "k4a-uizi-22",
      "standard",
      "Kamilisha: “Nyumba ___ ni nzuri.” (wingi, mimi)",
      mcq(["yangu", "zangu", "wangu", "langu"], 1),
      "zangu",
      ["Nyumba ni I-ZI; katika wingi kimilikishi cha mimi ni zangu."],
    ),
    q1(
      "k4a-uizi-23",
      "standard",
      "Ni nomino ipi haiko katika ngeli ya I-ZI?",
      mcq(["nyumba", "meza", "kalamu", "mti"], 3),
      "mti",
      ["Mti ni U-I; si I-ZI."],
    ),
    q1(
      "k4a-uizi-24",
      "advanced",
      "Soma sentensi: “Barabara yetu ndefu imejengwa.” Ni kibadilisho gani cha sentensi hiyo ni sahihi kwa wingi?",
      mcq(
        [
          "Barabara zetu ndefu imejengwa.",
          "Barabara zetu ndefu zimejengwa.",
          "Barabara yetu ndefu zimejengwa.",
          "Barabara zetu ndefu vimejengwa.",
        ],
        1,
      ),
      "Barabara zetu ndefu zimejengwa.",
      ["I-ZI wingi: zetu na kitenzi huanza na zi-."],
      passage(
        "prose",
        [
          "Barabara yetu ndefu imejengwa. Shule yetu iko karibu na barabara hiyo.",
          "Wanafunzi wetu hupenda kusoma kwenye maktaba yetu.",
        ],
        { title: "Barabara yetu" },
      ),
    ),
    q1(
      "k4a-uizi-25",
      "foundation",
      "Wingi wa “mlango” ni upi?",
      mcq(["milango", "vilango", "nalango", "mlango"], 0),
      "milango",
      ["Mlango ni U-I; m- hubadilika kuwa mi-."],
    ),
    q1(
      "k4a-uizi-26",
      "foundation",
      "Ni nomino ipi iko katika ngeli ya I-ZI?",
      mcq(["mti", "kitabu", "kalamu", "mtoto"], 2),
      "kalamu",
      ["Kalamu ni I-ZI; mti ni U-I, kitabu ni KI-VI, mtoto ni A-WA."],
    ),
    q1(
      "k4a-uizi-27",
      "standard",
      "Kamilisha: “Mito ___ imejaa.” (mimi)",
      mcq(["wangu", "yangu", "zangu", "wake"], 1),
      "yangu",
      ["Mito ni wingi wa U-I; kimilikishi chake ni yangu."],
    ),
    q1(
      "k4a-uizi-28",
      "advanced",
      "Ni sentensi ipi ina makosa?",
      mcq(
        [
          "Nyumba zangu nzuri zimeanguka.",
          "Nyumba zangu nzuri imeanguka.",
          "Mti wangu mrefu umeanguka.",
          "Miti yangu mirefu imeanguka.",
        ],
        1,
      ),
      "Nyumba zangu nzuri imeanguka.",
      ["I-ZI wingi hutumia zi-: zimeanguka, si imeanguka."],
    ),
    q1(
      "k4a-uizi-29",
      "foundation",
      "Kamilisha: “Meza ___ ni nzuri.” (mimi)",
      mcq(["yangu", "zangu", "wangu", "langu"], 0),
      "yangu",
      ["Meza ni I-ZI umoja; kimilikishi chake ni yangu."],
    ),
    q1(
      "k4a-uizi-30",
      "foundation",
      "Kamilisha: “Miti ___ ni mirefu.” (mimi)",
      mcq(["wangu", "yangu", "zangu", "wake"], 1),
      "yangu",
      ["Miti ni wingi wa U-I; kimilikishi chake ni yangu."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Viunganishi na Vivumishi vya Mahali                    */
/* ------------------------------------------------------------------ */

const viunganishi = makeConcept({
  slug: "viunganishi",
  title: "Viunganishi",
  summary:
    "Viunganishi ni maneno yanayounganisha sentensi au sehemu za sentensi. Jifunze na, au, lakini, wala na pia.",
  lesson: {
    objectives: [
      "Kueleza kiunganishi ni nini",
      "Kutumia viunganishi na, au, lakini, wala na pia",
      "Kuchagua kiunganishi sahihi katika sentensi",
      "Kuandika sentensi zenye viunganishi",
    ],
    explanation: [
      "Kiunganishi ni neno linalounganisha maneno mawili au sentensi mbili. Kama tunavyosema “na” kuunganisha vitu sawasawa, “au” kuchagua, “lakini” kunyunyiza na “wala” kukanusha.",
      "Kiunganishi “na” huunganisha vitu ambavyo ni sawa: “Amina na Baraka wanacheza mpira.” Kiunganishi “au” hutoa chaguo: “Unataka chai au kahawa?” Kiunganishi “lakini” huonyesha tofauti: “Nilitaka kuja lakini mvua ilinyesha.”",
      "Kiunganishi “wala” hutumika katika sentensi hasi kuunganisha vitu: “Hajasoma wala hajafanya kazi.” Kiunganishi “pia” huongeza: “Yeye pia anapenda kusoma.”",
      "Viunganishi husaidia sentensi kuwa ndefu na zenye maana. Tunasema “Nilinunua mkate na maziwa” badala ya “Nilinunua mkate. Nilinunua maziwa.” Hivyo tunafanya sentensi kuwa rahisi kusoma.",
    ],
    keyFacts: [
      { title: "na", statement: "Kuunganisha vitu sawasawa." },
      { title: "au", statement: "Kuchagua kati ya vitu viwili." },
      { title: "lakini", statement: "Kunyunyiza au kutofautisha." },
      { title: "wala", statement: "Kukanusha vitu viwili." },
      { title: "pia", statement: "Kuongeza kitu." },
    ],
    workedExample: {
      problem: "Kamilisha: “Amina ___ Baraka wanacheza mpira.”",
      diagram: viunganishiJedwali,
      steps: [
        "Amina na Baraka ni watu wawili wanaofanya kitu kimoja.",
        "Tunatumia “na” kuunganisha vitu sawasawa.",
      ],
      answer: "Amina na Baraka wanacheza mpira.",
    },
    commonMistakes: [
      "Kuchanganya “na” na “au”; “na” ni kuunganisha, “au” ni kuchagua",
      "Kutumia “lakini” mahali “wala” inafaa, kwa mfano “Hajasoma lakini hajafanya kazi”",
      "Kusahau kuweka nafasi kabla na baada ya kiunganishi",
    ],
    realLifeLink:
      "Unapozungumza na marafiki, unaposema “Nimekununulia mkate na maziwa” au “Unataka chai au kahawa?” unatumia viunganishi.",
    diagrams: [
      viunganishiJedwali,
      img(
        LANG_IMG.meeting,
        "Wanafunzi wakizungumza",
        "Viunganishi husaidia kuunganisha sentensi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kiunganishi",
      statement: "Kiunganishi ni neno linalounganisha maneno au sentensi.",
    },
    {
      kind: "convention",
      title: "Matumizi",
      statement:
        "na huunganisha, au huchagua, lakini hunyunyiza, wala hukataa, pia huongeza.",
    },
  ],
  questions: [
    q1(
      "k4a-viu-01",
      "foundation",
      "Kiunganishi ni nini?",
      mcq(
        [
          "Neno linalounganisha sentensi",
          "Neno la kitendo",
          "Neno la mahali",
          "Neno la wakati",
        ],
        0,
      ),
      "Neno linalounganisha sentensi",
      ["Kiunganishi ni neno linalounganisha maneno au sentensi."],
    ),
    q1(
      "k4a-viu-02",
      "foundation",
      "Kamilisha: “Amina ___ Baraka wanacheza mpira.”",
      mcq(["na", "au", "lakini", "wala"], 0),
      "na",
      ["Na huunganisha vitu sawasawa."],
      viunganishiJedwali,
    ),
    q1(
      "k4a-viu-03",
      "foundation",
      "Kamilisha: “Unataka chai ___ kahawa?”",
      mcq(["na", "au", "lakini", "wala"], 1),
      "au",
      ["Au hutoa chaguo kati ya vitu viwili."],
    ),
    q1(
      "k4a-viu-04",
      "foundation",
      "Kamilisha: “Nilitaka kuja ___ mvua ilinyesha.”",
      mcq(["na", "au", "lakini", "wala"], 2),
      "lakini",
      ["Lakini hunyunyiza au kutofautisha."],
    ),
    q1(
      "k4a-viu-05",
      "standard",
      "Kamilisha: “Hajasoma ___ hajafanya kazi.”",
      mcq(["na", "au", "lakini", "wala"], 3),
      "wala",
      ["Wala hutumika katika sentensi hasi kuunganisha vitu."],
    ),
    q1(
      "k4a-viu-06",
      "foundation",
      "Kamilisha: “Yeye ___ anapenda kusoma.”",
      mcq(["na", "au", "lakini", "pia"], 3),
      "pia",
      ["Pia huongeza kitu."],
    ),
    q1(
      "k4a-viu-07",
      "standard",
      "Ni sentensi ipi inatumia kiunganishi “na” kwa usahihi?",
      mcq(
        [
          "Amina na Baraka wanacheza.",
          "Amina au Baraka wanacheza.",
          "Amina lakini Baraka wanacheza.",
          "Amina wala Baraka wanacheza.",
        ],
        0,
      ),
      "Amina na Baraka wanacheza.",
      ["Na huunganisha watu wawili wanaofanya kitu kimoja."],
    ),
    q1(
      "k4a-viu-08",
      "standard",
      "Ni sentensi ipi inatumia kiunganishi “au” kwa usahihi?",
      mcq(
        [
          "Unataka chai na kahawa?",
          "Unataka chai au kahawa?",
          "Unataka chai lakini kahawa?",
          "Unataka chai wala kahawa?",
        ],
        1,
      ),
      "Unataka chai au kahawa?",
      ["Au hutoa chaguo kati ya chai na kahawa."],
    ),
    q1(
      "k4a-viu-09",
      "standard",
      "Ni sentensi ipi inatumia kiunganishi “lakini” kwa usahihi?",
      mcq(
        [
          "Nilitaka kuja lakini mvua ilinyesha.",
          "Nilitaka kuja na mvua ilinyesha.",
          "Nilitaka kuja au mvua ilinyesha.",
          "Nilitaka kuja wala mvua ilinyesha.",
        ],
        0,
      ),
      "Nilitaka kuja lakini mvua ilinyesha.",
      ["Lakini hunyunyiza nia ya kuja na matokeo ya mvua."],
    ),
    q1(
      "k4a-viu-10",
      "standard",
      "Ni sentensi ipi inatumia kiunganishi “wala” kwa usahihi?",
      mcq(
        [
          "Hajasoma wala hajafanya kazi.",
          "Hajasoma na hajafanya kazi.",
          "Hajasoma au hajafanya kazi.",
          "Hajasoma lakini hajafanya kazi.",
        ],
        0,
      ),
      "Hajasoma wala hajafanya kazi.",
      ["Wala hutumika katika sentensi hasi kuunganisha vitu viwili."],
    ),
    q1(
      "k4a-viu-11",
      "foundation",
      "Kamilisha: “Nilinunua mkate ___ maziwa.”",
      mcq(["na", "au", "lakini", "wala"], 0),
      "na",
      ["Na huunganisha vitu ambavyo ni sawa."],
    ),
    q1(
      "k4a-viu-12",
      "foundation",
      "Kamilisha: “Unataka penseli ___ kalamu?”",
      mcq(["na", "au", "lakini", "wala"], 1),
      "au",
      ["Au hutoa chaguo kati ya penseli na kalamu."],
    ),
    bq({
      key: "k4a-viu-13",
      difficulty: "standard",
      prompt: "Tunga sentensi moja kwa kutumia viunganishi “na” na “pia”.",
      answer: text([
        "Amina na Baraka wanacheza na yeye pia anapenda",
        "Wanafunzi na walimu wanapenda na somo pia ni zuri",
      ]),
      finalAnswer: "Amina na Baraka wanacheza na yeye pia anapenda.",
      steps: [
        [
          "Tumia “na” kuunganisha vitu sawasawa.",
          "Tumia “pia” kuongeza kitu.",
          "M1",
        ],
        [
          "Sentensi inatumia viunganishi kwa usahihi.",
          "Sentensi inakuwa ndefu na yenye maana.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi zinazotumia na na pia."],
    }),
    q1(
      "k4a-viu-14",
      "standard",
      "Ni sentensi ipi ina kiunganishi kinachofaa?",
      mcq(
        [
          "Amina na Baraka wanacheza na wanapenda.",
          "Amina au Baraka wanacheza au wanapenda.",
          "Amina lakini Baraka wanacheza lakini wanapenda.",
          "Amina wala Baraka wanacheza wala wanapenda.",
        ],
        0,
      ),
      "Amina na Baraka wanacheza na wanapenda.",
      ["Na ni kiunganishi sahihi kwa kuunganisha vitu sawasawa."],
    ),
    q1(
      "k4a-viu-15",
      "standard",
      "Kamilisha: “Siamini ___ sitaki.”",
      mcq(["na", "au", "lakini", "wala"], 3),
      "wala",
      ["Wala hutumika katika sentensi hasi."],
    ),
    q1(
      "k4a-viu-16",
      "advanced",
      "Soma sentensi: “Amina na Baraka wanacheza mpira lakini wanakosa muda.” Ni kiunganishi gani kilichotumika?",
      mcq(["na", "au", "lakini", "wala"], 2),
      "lakini",
      ["Lakini hunyunyiza sentensi na kuonyesha tofauti."],
      passage(
        "prose",
        [
          "Amina na Baraka wanacheza mpira kila jumatatu. Lakini mara nyingi wanakosa muda kwa sababu ya masomo.",
          "Hata hivyo, wanapenda sana mchezo huo.",
        ],
        { title: "Mchezo wa Amina na Baraka" },
      ),
    ),
    q1(
      "k4a-viu-17",
      "advanced",
      "Ni sentensi ipi inatumia viunganishi viwili kwa usahihi?",
      mcq(
        [
          "Amina na Baraka wanacheza na wanapenda.",
          "Amina au Baraka wanacheza lakini wanapenda.",
          "Amina wala Baraka wanacheza wala wanapenda.",
          "Amina lakini Baraka wanacheza lakini wanapenda.",
        ],
        0,
      ),
      "Amina na Baraka wanacheza na wanapenda.",
      ["Na ni kiunganishi sahihi kwa kuunganisha vitu sawasawa."],
    ),
    q1(
      "k4a-viu-18",
      "advanced",
      "Kamilisha: “Nilinunua mkate, maziwa, ___ sukari.”",
      mcq(["na", "au", "lakini", "wala"], 0),
      "na",
      ["Na huunganisha vitu ambavyo ni sawa."],
    ),
    q1(
      "k4a-viu-19",
      "foundation",
      "Ni sentensi ipi inatumia kiunganishi “pia” kwa usahihi?",
      mcq(
        [
          "Yeye pia anapenda kusoma.",
          "Yeye na anapenda kusoma.",
          "Yeye au anapenda kusoma.",
          "Yeye lakini anapenda kusoma.",
        ],
        0,
      ),
      "Yeye pia anapenda kusoma.",
      ["Pia huongeza kitu."],
    ),
    q1(
      "k4a-viu-20",
      "standard",
      "Kamilisha: “Mimi ___ wewe tunapenda mpira.”",
      mcq(["na", "au", "lakini", "wala"], 0),
      "na",
      ["Na huunganisha watu wawili."],
    ),
    q1(
      "k4a-viu-21",
      "advanced",
      "Soma sentensi: “Nilitaka kuja lakini mvua ilinyesha.” Kiunganishi “lakini” linaonyesha nini?",
      mcq(
        [
          "Kuunganisha vitu sawasawa",
          "Kunyunyiza au kutofautisha",
          "Kuchagua kati ya vitu",
          "Kuongeza kitu",
        ],
        1,
      ),
      "Kunyunyiza au kutofautisha",
      ["Lakini hunyunyiza na kuonyesha tofauti."],
      passage(
        "prose",
        [
          "Nilitaka kuja lakini mvua ilinyesha. Kwa hiyo nilibaki nyumbani na kusoma kitabu.",
          "Nilikuwa na furaha kwa sababu nilipata kitabu kipya.",
        ],
        { title: "Siku ya mvua" },
      ),
    ),
    bq({
      key: "k4a-viu-22",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja kwa kutumia viunganishi “lakini” na “pia”.",
      answer: text([
        "Nilitaka kuja lakini mvua ilinyesha na mimi pia nilibaki",
        "Amina anapenda mpira lakini hana muda na yeye pia anasikitika",
      ]),
      finalAnswer: "Nilitaka kuja lakini mvua ilinyesha na mimi pia nilibaki.",
      steps: [
        ["Tumia “lakini” kunyunyiza.", "Tumia “pia” kuongeza.", "M1"],
        [
          "Sentensi inatumia viunganishi kwa usahihi.",
          "Sentensi inakuwa ndefu na yenye maana.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi zinazotumia lakini na pia."],
    }),
    q1(
      "k4a-viu-23",
      "foundation",
      "Kiunganishi “lakini” hutumika kwa nini?",
      mcq(["Kunyunyiza", "Kuchagua", "Kuunganisha", "Kuongeza"], 0),
      "Kunyunyiza",
      ["Lakini hunyunyiza au kutofautisha."],
    ),
    q1(
      "k4a-viu-24",
      "foundation",
      "Andika kiunganishi kinachotumika kuchagua kati ya vitu viwili.",
      text(["au"]),
      "au",
      ["Au ni kiunganishi cha kuchagua."],
    ),
    q1(
      "k4a-viu-25",
      "advanced",
      "Ni sentensi ipi inatumia viunganishi “lakini” na “pia” kwa usahihi?",
      mcq(
        [
          "Nilitaka kuja lakini mvua ilinyesha na mimi pia nilibaki.",
          "Nilitaka kuja na mvua ilinyesha.",
          "Nilitaka kuja au mvua ilinyesha.",
          "Nilitaka kuja wala mvua ilinyesha.",
        ],
        0,
      ),
      "Nilitaka kuja lakini mvua ilinyesha na mimi pia nilibaki.",
      [
        "Lakini hunyunyiza na pia huongeza; sentensi hiyo inatumia viunganishi viwili kwa usahihi.",
      ],
    ),
    q1(
      "k4a-viu-26",
      "foundation",
      "Kiunganishi “na” hutumika kwa nini?",
      mcq(["Kuchagua", "Kuunganisha", "Kunyunyiza", "Kuongeza"], 1),
      "Kuunganisha",
      ["Na huunganisha vitu sawasawa."],
    ),
    q1(
      "k4a-viu-27",
      "foundation",
      "Kiunganishi “au” hutumika kwa nini?",
      mcq(["Kuchagua", "Kuunganisha", "Kunyunyiza", "Kukanusha"], 0),
      "Kuchagua",
      ["Au hutoa chaguo."],
    ),
    q1(
      "k4a-viu-28",
      "foundation",
      "Andika sentensi moja kwa kutumia kiunganishi “na”.",
      text([
        "Amina na Baraka wanacheza",
        "Mimi na wewe tunasoma",
        "Wanafunzi na walimu wanapenda somo",
      ]),
      "Amina na Baraka wanacheza.",
      ["Na huunganisha vitu sawasawa."],
    ),
    q1(
      "k4a-viu-29",
      "advanced",
      "Soma sentensi: “Amina na Baraka wanacheza mpira.” Ni kiunganishi gani kilichotumika?",
      mcq(["na", "au", "lakini", "wala"], 0),
      "na",
      ["Na huunganisha Amina na Baraka."],
      passage(
        "prose",
        [
          "Amina na Baraka wanacheza mpira kila jumatatu. Wanapenda sana mchezo huo.",
          "Wanafunzi wengine pia wanapenda mpira.",
        ],
        { title: "Mchezo wa Amina na Baraka" },
      ),
    ),
    q1(
      "k4a-viu-30",
      "standard",
      "Ni sentensi ipi inatumia kiunganishi “na” mara mbili?",
      mcq(
        [
          "Mimi na wewe tunasoma na tunapenda.",
          "Mimi na wewe tunasoma.",
          "Mimi au wewe tunasoma.",
          "Mimi lakini wewe tunasoma.",
        ],
        0,
      ),
      "Mimi na wewe tunasoma na tunapenda.",
      ["Sentensi hiyo inatumia ‘na’ mara mbili kuunganisha vitu."],
    ),
  ],
});

const mahali = makeConcept({
  slug: "vivumishi-mahali",
  title: "Vivumishi vya Mahali",
  summary:
    "Vivumishi vya mahali huelezea mahali au mahali pa kitu. Jifunze karibu, mbali, mbele, nyuma, hapa, huko, pale, juu na chini.",
  lesson: {
    objectives: [
      "Kueleza kivumishi cha mahali ni nini",
      "Kutumia vivumishi vya mahali katika sentensi",
      "Kuchagua kivumishi cha mahali kinachofaa",
      "Kuandika sentensi zenye vivumishi vya mahali",
    ],
    explanation: [
      "Kivumishi cha mahali ni neno linaloelezea mahali au mahali pa kitu. Vivumishi hivi ni karibu, mbali, mbele, nyuma, juu, chini, hapa, huko na pale. Tunasema “Nyumba yetu iko mbele ya barabara” au “Shamba liko nyuma ya nyumba”.",
      "Kivumishi vya mahali hufanya sentensi kuwa wazi. Tunasema “Duka la karibu lina mpira” badala ya “Duka lina mpira.” Hivyo msomaji anajua mahali pa duka na anaweza kuupata kwa urahisi.",
      "Tumia “karibu” kwa vitu vinavyoko karibu, “mbali” kwa vitu vinavyoko mbali, “mbele” kwa vitu vinavyoko mbele, “nyuma” kwa vitu vinavyoko nyuma, “hapa” kwa mahali tunapo, “huko” kwa mahali mulepo na “pale” kwa mahali pasipo karibu.",
      "Unaposema “Nilinunua kitabu karibu na nyumba” au “Shule iko mbali na soko”, unatumia vivumishi vya mahali. Hivyo unawaambia wengine mahali pa vitu na kurahisisha mawasiliano.",
    ],
    keyFacts: [
      { title: "karibu", statement: "Neno liko karibu." },
      { title: "mbali", statement: "Neno liko mbali." },
      { title: "mbele", statement: "Neno liko mbele." },
      { title: "nyuma", statement: "Neno liko nyuma." },
      { title: "hapa", statement: "Mahali tunapo." },
      { title: "huko", statement: "Mahali mulepo." },
      { title: "pale", statement: "Mahali pasipo karibu." },
      { title: "juu na chini", statement: "Mahali juu au chini." },
    ],
    workedExample: {
      problem: "Kamilisha: “Shule yetu iko ___ na soko.” (mbali)",
      diagram: mahaliJedwali,
      steps: [
        "Shule na soko ni vitu viwili tofauti.",
        "Tunatumia “mbali” kuonyesha kuwa viko mbali.",
      ],
      answer: "Shule yetu iko mbali na soko.",
    },
    commonMistakes: [
      "Kuchanganya “karibu” na “mbali”; karibu ni karibu, mbali ni mbali",
      "Kuchanganya “hapa” na “huko”; hapa ni mahali tunapo, huko ni mahali mulepo",
      "Kutumia kivumishi cha mahali mahali kinachostahili kivumishi cha sifa",
    ],
    realLifeLink:
      "Unaposema “Duka la karibu lina mboga” au “Nyumba yetu iko mbele ya barabara”, unatumia vivumishi vya mahali.",
    diagrams: [
      mahaliJedwali,
      img(
        LANG_IMG.readingTree,
        "Mti mkubwa shuleni",
        "Vivumishi vya mahali husaidia kuelezea mahali.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kivumishi cha mahali",
      statement: "Kivumishi cha mahali huelezea mahali au mahali pa kitu.",
    },
    {
      kind: "convention",
      title: "Matumizi",
      statement: "karibu, mbali, mbele, nyuma, hapa, huko, pale, juu, chini.",
    },
  ],
  questions: [
    q1(
      "k4a-mah-01",
      "foundation",
      "Kivumishi cha mahali ni nini?",
      mcq(
        [
          "Neno linaloelezea mahali",
          "Neno la kitendo",
          "Neno la wakati",
          "Neno la sifa",
        ],
        0,
      ),
      "Neno linaloelezea mahali",
      ["Kivumishi cha mahali huelezea mahali au mahali pa kitu."],
    ),
    q1(
      "k4a-mah-02",
      "foundation",
      "Soma sentensi: “Duka la karibu lina mpira.” Ni kivumishi cha mahali kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 0),
      "karibu",
      ["Karibu inaonyesha kuwa duka liko karibu."],
      mahaliJedwali,
    ),
    q1(
      "k4a-mah-03",
      "foundation",
      "Soma sentensi: “Mti huo uko mbali na nyumba.” Ni kivumishi cha mahali kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 1),
      "mbali",
      ["Mbali inaonyesha kuwa mti uko mbali na nyumba."],
    ),
    q1(
      "k4a-mah-04",
      "foundation",
      "Soma sentensi: “Duka liko mbele ya soko.” Ni kivumishi cha mahali kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 2),
      "mbele",
      ["Mbele inaonyesha kuwa duka liko mbele ya soko."],
    ),
    q1(
      "k4a-mah-05",
      "foundation",
      "Soma sentensi: “Shamba liko nyuma ya mto.” Ni kivumishi cha mahali kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 3),
      "nyuma",
      ["Nyuma inaonyesha kuwa shamba liko nyuma ya mto."],
    ),
    q1(
      "k4a-mah-06",
      "standard",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘mahali tunapo’: “Ninaishi ___ kijijini.”",
      mcq(["Hapa", "Huko", "Pale", "Juu"], 0),
      "Hapa",
      ["Hapa ni mahali tunapo, kwa hiyo inatumika kuonyesha mahali tunapo."],
    ),
    q1(
      "k4a-mah-07",
      "foundation",
      "Ni sentensi ipi inatumia kivumishi cha mahali “karibu” kwa usahihi?",
      mcq(
        [
          "Duka la karibu lina mpira.",
          "Duka la mbali lina mpira.",
          "Duka la mbele lina mpira.",
          "Duka la nyuma lina mpira.",
        ],
        0,
      ),
      "Duka la karibu lina mpira.",
      ["Karibu inaonyesha kuwa duka liko karibu."],
    ),
    q1(
      "k4a-mah-08",
      "foundation",
      "Ni sentensi ipi inatumia kivumishi cha mahali “mbali” kwa usahihi?",
      mcq(
        [
          "Shule yetu iko mbali na soko.",
          "Shule yetu iko karibu na soko.",
          "Shule yetu iko mbele na soko.",
          "Shule yetu iko nyuma na soko.",
        ],
        0,
      ),
      "Shule yetu iko mbali na soko.",
      ["Mbali inaonyesha kuwa shule na soko viko mbali."],
    ),
    q1(
      "k4a-mah-09",
      "foundation",
      "Ni sentensi ipi inatumia kivumishi cha mahali “mbele” kwa usahihi?",
      mcq(
        [
          "Nyumba yetu iko mbele ya barabara.",
          "Nyumba yetu iko nyuma ya barabara.",
          "Nyumba yetu iko karibu ya barabara.",
          "Nyumba yetu iko mbali na barabara.",
        ],
        0,
      ),
      "Nyumba yetu iko mbele ya barabara.",
      ["Mbele inaonyesha kuwa nyumba iko mbele ya barabara."],
    ),
    q1(
      "k4a-mah-10",
      "foundation",
      "Ni sentensi ipi inatumia kivumishi cha mahali “nyuma” kwa usahihi?",
      mcq(
        [
          "Shamba liko nyuma ya nyumba.",
          "Shamba liko mbele ya nyumba.",
          "Shamba liko karibu na nyumba.",
          "Shamba liko mbali na nyumba.",
        ],
        0,
      ),
      "Shamba liko nyuma ya nyumba.",
      ["Nyuma inaonyesha kuwa shamba liko nyuma ya nyumba."],
    ),
    q1(
      "k4a-mah-11",
      "standard",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘mahali mulepo’: “___ kuna msitu mkubwa.”",
      mcq(["Hapa", "Huko", "Pale", "Juu"], 1),
      "Huko",
      ["Huko ni mahali mulepo."],
    ),
    q1(
      "k4a-mah-12",
      "standard",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘mahali pasipo karibu’: “___ kuna kilima kikubwa.”",
      mcq(["Hapa", "Huko", "Pale", "Juu"], 2),
      "Pale",
      ["Pale ni mahali pasipo karibu."],
    ),
    bq({
      key: "k4a-mah-13",
      difficulty: "standard",
      prompt: "Tunga sentensi moja kwa kutumia kivumishi cha mahali “karibu”.",
      answer: text([
        "Duka la karibu lina mboga",
        "Nyumba yetu iko karibu na shule",
        "Mti wa karibu ni mkubwa",
      ]),
      finalAnswer: "Duka la karibu lina mboga.",
      steps: [
        [
          "Tumia “karibu” kuonyesha mahali.",
          "Sentensi inapaswa kuwa na maana.",
          "M1",
        ],
        [
          "Sentensi inatumia kivumishi cha mahali kwa usahihi.",
          "Sentensi inakuwa wazi na yenye maana.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi zinazotumia karibu."],
    }),
    q1(
      "k4a-mah-14",
      "standard",
      "Ni sentensi ipi inatumia kivumishi cha mahali “hapa” kwa usahihi?",
      mcq(
        [
          "Hapa kuna mtoto mdogo.",
          "Huko kuna mtoto mdogo.",
          "Pale kuna mtoto mdogo.",
          "Juu kuna mtoto mdogo.",
        ],
        0,
      ),
      "Hapa kuna mtoto mdogo.",
      ["Hapa ni mahali tunapo."],
    ),
    q1(
      "k4a-mah-15",
      "standard",
      "Soma sentensi: “Nilinunua kitabu karibu na nyumba.” Ni kivumishi cha mahali kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 0),
      "karibu",
      ["Karibu inaonyesha kuwa kitabu kilinunuliwa karibu na nyumba."],
    ),
    q1(
      "k4a-mah-16",
      "advanced",
      "Soma sentensi: “Nyumba yetu iko mbele ya barabara.” Ni kivumishi cha mahali gani kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 2),
      "mbele",
      ["Mbele inaonyesha kuwa nyumba iko mbele ya barabara."],
      passage(
        "prose",
        [
          "Nyumba yetu iko mbele ya barabara. Shamba liko nyuma ya nyumba.",
          "Duka la karibu lina mboga na matunda.",
        ],
        { title: "Nyumba yetu" },
      ),
    ),
    q1(
      "k4a-mah-17",
      "advanced",
      "Ni sentensi ipi inatumia vivumishi vya mahali “mbele” na “nyuma” kwa usahihi?",
      mcq(
        [
          "Nyumba yetu iko mbele na shamba liko nyuma.",
          "Nyumba yetu iko mbele na shamba liko mbele.",
          "Nyumba yetu iko nyuma na shamba liko mbele.",
          "Nyumba yetu iko nyuma na shamba liko nyuma.",
        ],
        0,
      ),
      "Nyumba yetu iko mbele na shamba liko nyuma.",
      [
        "Sentensi hiyo hutumia ‘mbele’ na ‘nyuma’ kwa usahihi.",
        "Mbele na nyuma ni vivumishi vya mahali.",
      ],
    ),
    q1(
      "k4a-mah-18",
      "advanced",
      "Ni sentensi ipi inatumia kivumishi cha mahali “chini” kwa usahihi?",
      mcq(
        [
          "Gari liko chini ya mti.",
          "Gari liko juu ya mti.",
          "Gari liko mbele ya mti.",
          "Gari liko nyuma ya mti.",
        ],
        0,
      ),
      "Gari liko chini ya mti.",
      ["Chini inaonyesha kuwa gari liko chini ya mti."],
    ),
    q1(
      "k4a-mah-19",
      "standard",
      "Ni sentensi ipi inatumia kivumishi cha mahali “pale” kwa usahihi?",
      mcq(
        [
          "Pale kuna soko kubwa.",
          "Hapa kuna soko kubwa.",
          "Huko kuna soko kubwa.",
          "Juu kuna soko kubwa.",
        ],
        0,
      ),
      "Pale kuna soko kubwa.",
      ["Pale ni mahali pasipo karibu."],
    ),
    q1(
      "k4a-mah-20",
      "standard",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘neno liko karibu’: “Shule iko ___ na soko.”",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 0),
      "karibu",
      ["Karibu inaonyesha kuwa shule iko karibu na soko."],
    ),
    bq({
      key: "k4a-mah-21",
      difficulty: "advanced",
      prompt:
        "Tunga sentensi moja kwa kutumia vivumishi vya mahali “mbele” na “nyuma”.",
      answer: text([
        "Nyumba yetu iko mbele ya barabara na shamba liko nyuma",
        "Duka liko mbele na shule iko nyuma",
      ]),
      finalAnswer: "Nyumba yetu iko mbele ya barabara na shamba liko nyuma.",
      steps: [
        [
          "Tumia “mbele” na “nyuma” kuonyesha mahali.",
          "Sentensi inapaswa kuwa na maana.",
          "M1",
        ],
        [
          "Sentensi inatumia vivumishi vya mahali kwa usahihi.",
          "Sentensi inakuwa wazi na yenye maana.",
          "A1",
        ],
      ],
      notes: ["Kubali sentensi nyingine sahihi zinazotumia mbele na nyuma."],
    }),
    q1(
      "k4a-mah-22",
      "foundation",
      "Ni sentensi ipi inatumia kivumishi cha mahali “huko” kwa usahihi?",
      mcq(
        [
          "Huko kuna msitu mkubwa.",
          "Hapa kuna msitu mkubwa.",
          "Pale kuna msitu mkubwa.",
          "Juu kuna msitu mkubwa.",
        ],
        0,
      ),
      "Huko kuna msitu mkubwa.",
      ["Huko ni mahali mulepo."],
    ),
    q1(
      "k4a-mah-23",
      "standard",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘mahali pa karibu’: “Duka ___ lina mboga.”",
      mcq(["la karibu", "la mbali", "la mbele", "la nyuma"], 0),
      "la karibu",
      ["Karibu inaonyesha kuwa duka liko karibu."],
    ),
    q1(
      "k4a-mah-24",
      "advanced",
      "Ni kivumishi gani cha mahali kinachokinzana na “karibu”?",
      mcq(["mbali", "mbele", "nyuma", "juu"], 0),
      "mbali",
      ["Mbali ni kinyume cha karibu."],
    ),
    q1(
      "k4a-mah-25",
      "foundation",
      "Kivumishi cha mahali “karibu” ina maana gani?",
      mcq(
        [
          "Neno liko karibu",
          "Neno liko mbali",
          "Neno liko mbele",
          "Neno liko nyuma",
        ],
        0,
      ),
      "Neno liko karibu",
      ["Karibu inaonyesha kuwa neno liko karibu."],
    ),
    q1(
      "k4a-mah-26",
      "foundation",
      "Kivumishi cha mahali “mbali” ina maana gani?",
      mcq(
        [
          "Neno liko karibu",
          "Neno liko mbali",
          "Neno liko mbele",
          "Neno liko nyuma",
        ],
        1,
      ),
      "Neno liko mbali",
      ["Mbali inaonyesha kuwa neno liko mbali."],
    ),
    q1(
      "k4a-mah-27",
      "standard",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘neno liko mbali’: “Mti uko ___ na shamba.”",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 1),
      "mbali",
      ["Mbali inaonyesha kuwa mti uko mbali na shamba."],
    ),
    q1(
      "k4a-mah-28",
      "advanced",
      "Soma sentensi: “Duka la karibu lina mboga.” Ni kivumishi cha mahali gani kilichotumika?",
      mcq(["karibu", "mbali", "mbele", "nyuma"], 0),
      "karibu",
      ["Karibu inaonyesha kuwa duka liko karibu."],
      passage(
        "prose",
        [
          "Duka la karibu lina mboga. Shule yetu iko mbali na soko.",
          "Nyumba yetu iko mbele ya barabara.",
        ],
        { title: "Duka la karibu" },
      ),
    ),
    q1(
      "k4a-mah-29",
      "standard",
      "Ni sentensi ipi inatumia kivumishi cha mahali “juu” kwa usahihi?",
      mcq(
        [
          "Kitabu kiko juu ya meza.",
          "Kitabu kiko chini ya meza.",
          "Kitabu kiko mbele ya meza.",
          "Kitabu kiko nyuma ya meza.",
        ],
        0,
      ),
      "Kitabu kiko juu ya meza.",
      ["Juu inaonyesha kuwa kitabu kiko juu ya meza."],
    ),
    q1(
      "k4a-mah-30",
      "foundation",
      "Kamilisha kwa kivumishi cha mahali kinachomanisha ‘mahali juu’: “Kitabu kiko ___ ya meza.”",
      mcq(["juu", "chini", "mbele", "nyuma"], 0),
      "juu",
      ["Juu inaonyesha kuwa kitabu kiko juu ya meza."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili4ExpandA: StrandSeed = {
  slug: "sarufi-ya-ziada",
  title: "Sarufi ya Ziada",
  subStrands: [
    {
      slug: "ngeli-za-nomino",
      title: "Ngeli za Nomino",
      description: "Ngeli ya LI-YA, U-I na I-ZI.",
      concepts: [ngeliLiYa, ngeliUzi],
    },
    {
      slug: "viunganishi-na-mahali",
      title: "Viunganishi na Vivumishi vya Mahali",
      description: "Viunganishi na vivumishi vya mahali.",
      concepts: [viunganishi, mahali],
    },
  ],
};
