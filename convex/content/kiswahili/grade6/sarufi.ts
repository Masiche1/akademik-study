import type { StrandSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  kauliSim,
  makeConcept,
  mcq,
  net,
  ngeliSim,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 6, kipengele: Sarufi.
 * Vipengele vidogo: ngeli; vitenzi; maneno. */

type Diff = "foundation" | "standard" | "advanced";

/** Swali la kuchagua jibu. `why` ina hatua moja (alama 1) au mbili (M1 na A1). */
const mq = (
  key: string,
  difficulty: Diff,
  prompt: string,
  options: string[],
  correct: number,
  why: [string, string][],
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps: why.map(([a, b], i) =>
      s(a, b, why.length === 1 ? "B1" : i === 0 ? "M1" : "A1"),
    ),
  });

/** Swali la kuandika jibu fupi. */
const tq = (
  key: string,
  difficulty: Diff,
  prompt: string,
  accepted: string[],
  why: [string, string],
) =>
  vq({
    key,
    difficulty,
    prompt,
    answer: text(accepted),
    finalAnswer: accepted[0],
    steps: [s(why[0], why[1], "B1")],
  });

/* ------------------------------------------------------------------ */
/* 1. Ngeli ya I-ZI                                                   */
/* ------------------------------------------------------------------ */

const iziJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya umoja", "Sentensi ya wingi"],
    [
      [
        "nyumba",
        "nyumba",
        "Nyumba yangu nzuri imeanguka.",
        "Nyumba zangu nzuri zimeanguka.",
      ],
      ["meza", "meza", "Meza yetu imevunjika.", "Meza zetu zimevunjika."],
      [
        "kalamu",
        "kalamu",
        "Kalamu yangu imepotea.",
        swali ? "?" : "Kalamu zangu zimepotea.",
      ],
      [
        "barabara",
        "barabara",
        "Barabara ile ni ndefu.",
        "Barabara zile ni ndefu.",
      ],
    ],
    "Nomino za ngeli ya I-ZI",
  );

const ngeliIZi = makeConcept({
  slug: "k6-ngeli-i-zi",
  title: "Ngeli ya I-ZI",
  summary:
    "Ngeli ya I-ZI ina nomino nyingi za vitu na mahali, kama nyumba, meza na barabara. Jifunze upatanisho wake.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya I-ZI",
      "Kueleza kwamba nomino nyingi za I-ZI hazibadiliki katika wingi",
      "Kupatanisha nomino za I-ZI na vivumishi na vitenzi",
    ],
    explanation: [
      "Ngeli ya I-ZI ina nomino nyingi za vitu na mahali, kwa mfano nyumba, meza, kalamu, barabara, shule na simu. Nomino hizi nyingi huanza na n-, ny-, mb- au hazina kiambishi wazi. Nomino za wanyama kama ng'ombe na paka huwa katika ngeli ya A-WA, si I-ZI.",
      "Katika ngeli hii, umbo la nomino halibadiliki katika wingi. Tunasema nyumba moja na nyumba tatu. Tofauti inaonekana kwenye maneno yanayopatana nayo. Umoja hutumia i- kwenye kitenzi: Nyumba imeanguka. Wingi hutumia zi-: Nyumba zimeanguka.",
      "Upatanisho hufuata kanuni hii. Kimilikishi cha umoja ni yangu, yetu, yake na cha wingi ni zangu, zetu, zake. Kivumishi hubaki nzuri au ndefu. Mfano: Barabara yetu ndefu imejengwa. Barabara zetu ndefu zimejengwa.",
      "Tumia kichezeo cha ngeli kuona jinsi sentensi inavyobadilika. Ukibadilisha idadi kuwa wingi, angalia viambishi vya kitenzi na kimilikishi. Ndivyo unavyojua nomino ya I-ZI iko katika umoja au wingi.",
    ],
    keyFacts: [
      {
        title: "I-ZI",
        statement: "Nomino za vitu na mahali: nyumba, meza, shule, barabara.",
      },
      {
        title: "Umbo",
        statement:
          "Nomino nyingi hazibadiliki katika wingi: nyumba moja, nyumba tatu.",
      },
      {
        title: "Kitenzi",
        statement: "Umoja huanza na i-, wingi huanza na zi-.",
      },
      { title: "Kimilikishi", statement: "Umoja: yangu; wingi: zangu." },
    ],
    workedExample: {
      problem:
        "Andika sentensi hii katika wingi: “Meza yangu nzuri imevunjika.”",
      diagram: ngeliSim("I-ZI", "wingi", {
        nouns: { umoja: "meza", wingi: "meza" },
      }),
      steps: [
        "Meza iko katika ngeli ya I-ZI na umbo lake halibadiliki katika wingi.",
        "Kimilikishi cha umoja yangu hubadilika kuwa zangu.",
        "Kitenzi cha umoja imevunjika hubadilika kuwa zimevunjika.",
      ],
      answer: "Meza zangu nzuri zimevunjika.",
    },
    commonMistakes: [
      "Kusema “nyumba yangu zimeanguka” bila kubadilisha kimilikishi na kitenzi kwa pamoja",
      "Kuweka m- au ma- kwenye nomino za I-ZI, kwa mfano “manyumba”",
      "Kuweka wanyama kama ng'ombe katika I-ZI badala ya A-WA",
    ],
    realLifeLink:
      "Unaposema “Barabara za kijijini kwetu zimeharibika” au “Simu yangu imepotea”, unatumia ngeli ya I-ZI.",
    diagrams: [
      iziJedwali(false),
      ngeliSim("I-ZI", "umoja"),
      img(
        LANG_IMG.library,
        "Maktaba ya shule yenye meza na viti",
        "Meza, kalamu na shule ni nomino za I-ZI.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Umbo la I-ZI",
      statement: "Nomino nyingi za I-ZI zina umbo moja katika umoja na wingi.",
    },
    {
      kind: "convention",
      title: "Upatanisho wa I-ZI",
      statement:
        "Umoja hupatana na i- na yangu; wingi hupatana na zi- na zangu.",
    },
  ],
  questions: [
    mq(
      "kis6-izi-1",
      "foundation",
      "Ni nomino ipi iko katika ngeli ya I-ZI?",
      ["mtoto", "nyumba", "kitabu", "mti"],
      1,
      [
        [
          "Nyumba ni kitu",
          "Nyumba ni nomino ya I-ZI; mtoto ni A-WA, kitabu ni KI-VI, mti ni U-I.",
        ],
      ],
    ),
    tq(
      "kis6-izi-2",
      "foundation",
      "Andika wingi wa neno “shule”.",
      ["shule"],
      ["Nomino za I-ZI hazibadiliki", "Shule moja, shule nyingi."],
    ),
    mq(
      "kis6-izi-3",
      "standard",
      "Mchoro unaonyesha nomino ya I-ZI katika wingi. Kitenzi cha wingi huanza na kiambishi kipi?",
      ["i-", "zi-", "ya-", "vi-"],
      1,
      [["Wingi wa I-ZI hupatana na zi-", "Nyumba zimeanguka."]],
      ngeliSim("I-ZI", "wingi", { interactive: false, hideResult: true }),
    ),
    mq(
      "kis6-izi-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      [
        "Kalamu zangu imepotea.",
        "Kalamu yangu zimepotea.",
        "Kalamu zangu zimepotea.",
        "Kalamu zangu vimepotea.",
      ],
      2,
      [["Wingi hutumia zangu na zi-", "Kalamu zangu zimepotea."]],
      iziJedwali(true),
    ),
    mq(
      "kis6-izi-5",
      "standard",
      "Ni sentensi ipi ina upatanisho sahihi?",
      [
        "Meza yetu nzuri umevunjika.",
        "Meza yetu nzuri limevunjika.",
        "Meza yetu nzuri imevunjika.",
        "Meza yetu nzuri kimevunjika.",
      ],
      2,
      [["Meza ni umoja wa I-ZI", "Kitenzi huanza na i-: imevunjika."]],
    ),
    mq(
      "kis6-izi-6",
      "advanced",
      "Ni sentensi ipi ina upatanisho sahihi katika wingi?",
      [
        "Barabara zetu ndefu imejengwa upya.",
        "Barabara yetu ndefu zimejengwa upya.",
        "Barabara zetu ndefu zimejengwa upya.",
        "Barabara zetu refu vimejengwa upya.",
      ],
      2,
      [
        ["Kimilikishi cha wingi ni zetu", "Barabara zetu."],
        ["Kitenzi cha wingi huanza na zi-", "Zimejengwa upya."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ngeli ya U-ZI                                                   */
/* ------------------------------------------------------------------ */

const uziJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya wingi"],
    [
      ["ukuta", "kuta", "Kuta zetu zimepakwa rangi."],
      ["wimbo", "nyimbo", "Nyimbo zetu ni tamu."],
      ["ubao", swali ? "?" : "mbao", "Mbao zile zimeuzwa."],
      ["ulimi", "ndimi", "Ndimi zao ni ndefu."],
      ["uso", "nyuso", "Nyuso zao zimependeza."],
    ],
    "Nomino za ngeli ya U-ZI",
  );

const ngeliUZi = makeConcept({
  slug: "k6-ngeli-u-zi",
  title: "Ngeli ya U-ZI",
  summary:
    "Ngeli ya U-ZI ina nomino zinazoanza na u- katika umoja na kupoteza u- katika wingi. Jifunze jinsi zinavyopatana.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya U-ZI",
      "Kuunda wingi wa nomino za U-ZI",
      "Kupatanisha nomino za U-ZI na vimilikishi na vitenzi",
    ],
    explanation: [
      "Ngeli ya U-ZI ina nomino zinazoanza na u- katika umoja, kama ukuta, ubao, ulimi, uso na wimbo. Katika wingi, nomino hizi hupoteza u- ya mwanzo au hubadilika kidogo: kuta, mbao, ndimi, nyuso na nyimbo.",
      "Mfano wa mabadiliko: ukuta huwa kuta; ubao huwa mbao; ulimi huwa ndimi; uso huwa nyuso; wimbo huwa nyimbo. Kwa kawaida, ukijua umoja, huwezi kila mara kukisia wingi. Jifunze mifano hii kwa moyo.",
      "Upatanisho wa umoja hutumia u-: Ukuta wetu umepakwa rangi. Upatanisho wa wingi hutumia zi-: Kuta zetu zimepakwa rangi. Kimilikishi cha umoja ni wetu, chake ni wake; cha wingi ni zetu na zake.",
      "Usichanganye U-ZI na U-I. Katika U-I, wingi huanza na mi-, kwa mfano mti na miti. Katika U-ZI, wingi hautumii mi-: wimbo huwa nyimbo, si “mimbo”.",
    ],
    keyFacts: [
      {
        title: "U-ZI",
        statement: "Umoja huanza na u-: ukuta, wimbo, ubao, ulimi, uso.",
      },
      {
        title: "Wingi",
        statement:
          "Hupoteza u- au hubadilika: kuta, nyimbo, mbao, ndimi, nyuso.",
      },
      {
        title: "Kitenzi",
        statement: "Umoja huanza na u-, wingi huanza na zi-.",
      },
      {
        title: "Tofauti na U-I",
        statement: "U-I huunda wingi kwa mi-: mti, miti.",
      },
    ],
    workedExample: {
      problem: "Andika sentensi hii katika wingi: “Wimbo wangu mrefu umeisha.”",
      diagram: ngeliSim("U-ZI", "wingi", {
        nouns: { umoja: "wimbo", wingi: "nyimbo" },
      }),
      steps: [
        "Wimbo uko katika U-ZI. Wingi wake ni nyimbo.",
        "Kimilikishi cha wingi ni zangu, kivumishi cha wingi ni ndefu (mrefu huwa ndefu).",
        "Kitenzi cha wingi huanza na zi-: zimeisha.",
      ],
      answer: "Nyimbo zangu ndefu zimeisha.",
    },
    commonMistakes: [
      "Kusema “mimbo” kwa wingi wa wimbo badala ya nyimbo",
      "Kuchanganya U-ZI na U-I kwa sababu zote huanza na u- au m- katika umoja",
      "Kutumia kitenzi cha umoja na nomino ya wingi: “kuta umepakwa” badala ya “kuta zimepakwa”",
    ],
    realLifeLink:
      "Shuleni mnaimba nyimbo, mnapaka kuta na kuandika kwenye mbao. Maneno haya ni ya ngeli ya U-ZI.",
    diagrams: [
      uziJedwali(false),
      ngeliSim("U-ZI", "umoja"),
      ngeliSim("U-ZI", "wingi"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Wingi wa U-ZI",
      statement:
        "Nomino za U-ZI hupoteza u- katika wingi au hubadilika: ukuta - kuta.",
    },
    {
      kind: "convention",
      title: "Upatanisho wa U-ZI",
      statement: "Umoja hupatana na u-; wingi hupatana na zi-.",
    },
  ],
  questions: [
    tq(
      "kis6-uzi-1",
      "foundation",
      "Andika wingi wa neno “ukuta”.",
      ["kuta"],
      ["Ukuta hupoteza u- katika wingi", "Ukuta - kuta."],
    ),
    mq(
      "kis6-uzi-2",
      "foundation",
      "Ni nomino ipi iko katika ngeli ya U-ZI?",
      ["kiti", "wimbo", "mtoto", "tunda"],
      1,
      [
        [
          "Wimbo huanza na w- na wingi wake ni nyimbo",
          "Hupatana na u- na zi-.",
        ],
      ],
    ),
    mq(
      "kis6-uzi-3",
      "standard",
      "Mchoro unaonyesha nomino ya U-ZI katika umoja. Kitenzi cha umoja huanza na kiambishi kipi?",
      ["zi-", "u-", "i-", "li-"],
      1,
      [["Umoja wa U-ZI hupatana na u-", "Ukuta umeanguka."]],
      ngeliSim("U-ZI", "umoja", { interactive: false, hideResult: true }),
    ),
    mq(
      "kis6-uzi-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      ["mibao", "vibao", "mabao", "mbao"],
      3,
      [["Ubao hupoteza u- na kuwa mbao", "Mbao zile zimeuzwa."]],
      uziJedwali(true),
    ),
    mq(
      "kis6-uzi-5",
      "standard",
      "Ni sentensi ipi ina upatanisho sahihi?",
      [
        "Nyimbo zetu imeimbwa vizuri.",
        "Nyimbo yetu zimeimbwa vizuri.",
        "Nyimbo vyetu vimeimbwa vizuri.",
        "Nyimbo zetu zimeimbwa vizuri.",
      ],
      3,
      [
        [
          "Nyimbo ni wingi wa U-ZI",
          "Kimilikishi ni zetu na kitenzi huanza na zi-.",
        ],
      ],
    ),
    mq(
      "kis6-uzi-6",
      "advanced",
      "Badilisha kuwa wingi: “Wimbo wake mrefu umeisha.”",
      [
        "Nyimbo zake ndefu zimeisha.",
        "Nyimbo zao ndefu zimeisha.",
        "Nyimbo zao mrefu umeisha.",
        "Wimbo zao ndefu zimeisha.",
      ],
      0,
      [
        ["Wimbo huwa nyimbo, wake huwa zake", "Nyimbo zake."],
        ["Kivumishi na kitenzi hubadilika", "Ndefu zimeisha."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Hali timilifu: -me-                                             */
/* ------------------------------------------------------------------ */

const meJedwali = (swali: boolean) =>
  table(
    ["Nafsi", "Uthibitisho (-me-)", "Ukanushaji (-ja-)"],
    [
      ["Mimi", "Nimesoma", "Sijasoma"],
      ["Wewe", "Umesoma", "Hujasoma"],
      ["Yeye", "Amesoma", "Hajasoma"],
      ["Sisi", "Tumesoma", swali ? "?" : "Hatujasoma"],
      ["Ninyi", "Mmesoma", "Hamjasoma"],
      ["Wao", "Wamesoma", "Hawajasoma"],
    ],
    "Hali timilifu ya kitenzi “soma”",
  );

const meHatua = flow(
  "Kujenga kitenzi cha hali timilifu",
  [
    [
      "Kiambishi cha nafsi",
      "Huonyesha nani: ni- (mimi), u- (wewe), a- (yeye), tu-, m-, wa-.",
      "people",
    ],
    [
      "Kiambishi -me-",
      "Huonyesha kitendo kimekamilika na matokeo yake yanaonekana sasa.",
      "check",
    ],
    ["Mzizi", "Sehemu yenye maana ya kitenzi, kwa mfano -som-.", "cog"],
    ["Kiishio -a", "a + me + som + a = amesoma.", "bulb"],
  ],
  { caption: "Kitenzi cha hali timilifu kinajengwa kwa sehemu nne." },
);

const haliTimilifu = makeConcept({
  slug: "k6-wakati-me",
  title: "Hali timilifu: -me-",
  summary:
    "Kiambishi -me- huonyesha kitendo kilichokamilika. Jifunze kukitumia na kukanusha kwa -ja-.",
  lesson: {
    objectives: [
      "Kueleza maana ya hali timilifu",
      "Kuunda vitenzi vya hali timilifu kwa nafsi zote",
      "Kukanusha hali timilifu kwa kutumia -ja-",
    ],
    explanation: [
      "Hali timilifu huonyesha kitendo ambacho kimekamilika, na matokeo yake bado yanaonekana sasa. Kiambishi chake ni -me-. Mfano: Mama amepika chakula. Chakula kiko tayari sasa hivi.",
      "Kitenzi cha hali timilifu hujengwa hivi: kiambishi cha nafsi, kisha -me-, kisha mzizi, kisha -a. Mfano: wa + me + andik + a = wameandika. Nafsi hubadilika: nimesoma, umesoma, amesoma, tumesoma, mmesoma, wamesoma.",
      "Ukanushaji wa hali timilifu hutumia -ja-. Mfano: Hajasoma, hatujacheza, hawajafika. Kiishio hubaki -a. Kumbuka kwamba -ja- mara nyingi huleta maana ya “bado”: Sijala bado.",
      "Linganisha nyakati nyingine: -li- ni uliopita, -na- ni uliopo, -ta- ni ujao. Hali timilifu iko kati ya uliopita na sasa kwa sababu kitendo kimekwisha lakini athari yake inaendelea.",
    ],
    keyFacts: [
      {
        title: "-me-",
        statement: "Huonyesha kitendo kilichokamilika: amesoma, wamefika.",
      },
      { title: "Muundo", statement: "Nafsi + me + mzizi + a." },
      {
        title: "Ukanushaji",
        statement: "ha- na -ja-: hajasoma; si- na -ja-: sijasoma.",
      },
      { title: "Maana ya -ja-", statement: "Mara nyingi humaanisha “bado”." },
    ],
    workedExample: {
      problem: "Kanusha sentensi: “Wanafunzi wamemaliza kazi.”",
      diagram: meHatua,
      steps: [
        "Kitenzi wamemaliza kiko katika hali timilifu (-me-). Nafsi ni wao (wa-).",
        "Ukanushaji wa wao ni hawa-, na -me- hubadilika kuwa -ja-.",
        "Kitenzi kipya ni hawajamaliza.",
      ],
      answer: "Wanafunzi hawajamaliza kazi.",
    },
    commonMistakes: [
      "Kusema “hawamemaliza” kwa kuongeza ha- bila kubadilisha -me- kuwa -ja-",
      "Kuchanganya -me- na -li-: “amesoma jana” si kawaida kwa kuwa -me- huonyesha matokeo ya sasa",
      "Kusahau kubadilisha nafsi: si- kwa mimi, hu- kwa wewe, ha- kwa yeye",
    ],
    realLifeLink:
      "Mama akikuuliza “Umeosha mikono?”, unajibu “Nimeosha” au “Sijaosha”. Unatumia hali timilifu.",
    diagrams: [meHatua, meJedwali(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Hali timilifu",
      statement:
        "Kiambishi -me- huonyesha kitendo kilichokamilika ambacho matokeo yake yanaonekana sasa.",
    },
    {
      kind: "convention",
      title: "Ukanushaji wa -me-",
      statement: "Hali timilifu hukanushwa kwa -ja-: amesoma - hajasoma.",
    },
  ],
  questions: [
    mq(
      "kis6-me-1",
      "foundation",
      "Kiambishi cha hali timilifu ni kipi?",
      ["-ta-", "-li-", "-na-", "-me-"],
      3,
      [["Hali timilifu hutumia -me-", "Mfano: amefika."]],
    ),
    mq(
      "kis6-me-2",
      "foundation",
      "Ni kitenzi kipi kiko katika hali timilifu?",
      ["alicheza", "anacheza", "amecheza", "atacheza"],
      2,
      [["Amecheza lina -me-", "Huonyesha kitendo kimekamilika."]],
    ),
    mq(
      "kis6-me-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      ["Hatukucheza", "Hatujasoma", "Hatusomi", "Hatutasoma"],
      1,
      [
        [
          "Sisi ni tu-; ukanushaji wake ni hatu-",
          "Hali timilifu hukanushwa kwa -ja-: hatujasoma.",
        ],
      ],
      meJedwali(true),
    ),
    mq(
      "kis6-me-4",
      "standard",
      "Ukanushaji wa “Nimeandika” ni upi?",
      ["Sikuandika", "Siandiki", "Sijaandika", "Sitaandika"],
      2,
      [["Nimeandika ni nafsi ya kwanza umoja", "Si- na -ja-: sijaandika."]],
    ),
    mq(
      "kis6-me-5",
      "standard",
      "Soma kifungu. Ni kitenzi kipi kiko katika hali timilifu?",
      ["atakula", "tunacheza", "amepika", "chakula"],
      2,
      [["Amepika lina -me-", "Mama ameshamaliza kupika."]],
      passage(
        "prose",
        [
          "Mama amepika chakula kitamu. Baba atakula baadaye. Sisi tunacheza uwanjani.",
        ],
        { title: "Jioni nyumbani" },
      ),
    ),
    mq(
      "kis6-me-6",
      "advanced",
      "Kanusha sentensi: “Tumemaliza kazi na tumeondoka.”",
      [
        "Hatukumaliza kazi na hatukuondoka.",
        "Hatujamaliza kazi na hatujaondoka.",
        "Hatumalizi kazi na hatuondoki.",
        "Hatutamaliza kazi na hatutaondoka.",
      ],
      1,
      [
        ["Nafsi sisi hukanushwa kwa hatu-", "Hatu- na -ja-."],
        ["Vitenzi vyote viwili hukanushwa", "Hatujamaliza ... hatujaondoka."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Kauli ya kutendwa na kutendeka                                  */
/* ------------------------------------------------------------------ */

const kauliJedwali = (swali: boolean) =>
  table(
    ["Kitenzi", "Kutendwa", "Kutendeka"],
    [
      ["andika", "andikwa", "andikika"],
      ["soma", "somwa", "someka"],
      ["pika", "pikwa", swali ? "?" : "pikika"],
      ["vunja", "vunjwa", "vunjika"],
    ],
    "Kauli ya kutendwa na kutendeka",
  );

const kauliTendwaTendeka = makeConcept({
  slug: "k6-kauli-tendwa-tendeka",
  title: "Kauli ya kutendwa na kutendeka",
  summary:
    "Kutendwa huonyesha kiima kinapokea kitendo. Kutendeka huonyesha kitendo kinaweza kufanyika. Jifunze tofauti zake.",
  lesson: {
    objectives: [
      "Kuunda kauli ya kutendwa na kutendeka",
      "Kueleza tofauti ya maana kati ya kauli hizo mbili",
      "Kutumia vitenzi hivyo katika sentensi",
    ],
    explanation: [
      "Kauli ya kutendwa huundwa kwa kuongeza -w- kwenye mzizi wa kitenzi. Kiima hupokea kitendo, na mtendaji hutajwa baada ya “na”. Mfano: Mama anapika ugali. Ugali unapikwa na mama. Pika huwa pikwa.",
      "Kauli ya kutendeka huundwa kwa kuongeza -ik- au -ek- kwenye mzizi. Huonyesha kitendo kinaweza kufanyika au kimetokea chenyewe, bila kutaja aliyekifanya. Mfano: Kikombe kimevunjika. Hati hii inasomeka.",
      "Kanuni ya irabu ni ile ile ya kutendea. Mzizi wenye irabu e au o hupata -ek-: soma huwa someka, cheza huwa chezeka. Mizizi yenye a, i au u hupata -ik-: andika huwa andikika, vunja huwa vunjika, funga huwa fungika.",
      "Tofauti ya maana ni muhimu. “Kikombe kimevunjwa na Juma” hutaja aliyevunja. “Kikombe kimevunjika” hakitaji aliyevunja. Tumia kichezeo cha mnyambuliko kuona jinsi mzizi na kiambishi vinavyoungana.",
    ],
    keyFacts: [
      { title: "Kutendwa", statement: "Kiambishi -w-: pikwa, andikwa, somwa." },
      {
        title: "Kutendeka",
        statement: "Kiambishi -ik- au -ek-: pikika, andikika, someka.",
      },
      {
        title: "Upatanisho wa irabu",
        statement:
          "Mzizi wenye e au o hupata -ek-; wenye a, i au u hupata -ik-.",
      },
      {
        title: "Tofauti",
        statement: "Kutendwa hutaja mtendaji; kutendeka hakumtaji.",
      },
    ],
    workedExample: {
      problem:
        "Nyambua kitenzi “vunja” katika kauli ya kutendeka na uunde sentensi.",
      diagram: kauliSim("vunja", "tendeka"),
      steps: [
        "Mzizi wa vunja ni vunj-. Irabu ya mwisho ya mzizi ni u.",
        "Irabu u hupata -ik-, kwa hiyo vunj- + -ik- + -a = vunjika.",
        "Sentensi: Kikombe cha chai kimevunjika.",
      ],
      answer: "vunjika: Kikombe cha chai kimevunjika.",
    },
    commonMistakes: [
      "Kuchanganya kutendwa na kutendeka: “kimevunjwa” hutaja mtendaji, “kimevunjika” hakutaji",
      "Kutumia -ik- kwa mzizi wenye e au o, kwa mfano “somika” badala ya “someka”",
      "Kuongeza irabu kati ya mzizi na -w- katika kutendwa, kwa mfano “pikiwa” badala ya “pikwa”",
    ],
    realLifeLink:
      "Unaposema “Ugali umepikwa” au “Mlango haufungiki”, unatumia kauli hizi kila siku.",
    diagrams: [
      kauliJedwali(false),
      kauliSim("pika", "tendwa"),
      kauliSim("soma", "tendeka"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Kutendwa",
      statement: "Kutendwa huundwa kwa -w- baada ya mzizi: pika - pikwa.",
    },
    {
      kind: "convention",
      title: "Kutendeka",
      statement:
        "Kutendeka huundwa kwa -ik- au -ek- kulingana na irabu ya mzizi.",
    },
  ],
  questions: [
    mq(
      "kis6-tendwa-1",
      "foundation",
      "Kauli ya kutendwa ya kitenzi “andika” ni ipi?",
      ["andikia", "andikika", "andikana", "andikwa"],
      3,
      [["Kutendwa hutumia -w-", "andik- + -w- + -a = andikwa."]],
    ),
    mq(
      "kis6-tendwa-2",
      "foundation",
      "Kauli ya kutendeka ya kitenzi “vunja” ni ipi?",
      ["vunjwa", "vunjia", "vunjika", "vunjana"],
      2,
      [["Kutendeka hutumia -ik-", "vunj- + -ik- + -a = vunjika."]],
    ),
    mq(
      "kis6-tendwa-3",
      "standard",
      "Mchoro unaonyesha kitenzi “soma” katika kauli ya kutendeka. Kimeundwa kwa kiambishi kipi?",
      ["-w-", "-ek-", "-ik-", "-an-"],
      1,
      [["Mzizi som- una irabu o", "Irabu o hupata -ek-: someka."]],
      kauliSim("soma", "tendeka", { interactive: false, hideResult: true }),
    ),
    mq(
      "kis6-tendwa-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kitenzi gani?",
      ["pikwa", "pikea", "pikia", "pikika"],
      3,
      [["Mzizi pik- una irabu i", "Irabu i hupata -ik-: pikika."]],
      kauliJedwali(true),
    ),
    mq(
      "kis6-tendwa-5",
      "standard",
      "Ni sentensi ipi iko katika kauli ya kutendwa?",
      [
        "Mama anapika ugali.",
        "Ugali unapikwa na mama.",
        "Ugali unapikika.",
        "Mama anampikia mgeni.",
      ],
      1,
      [
        [
          "Pikwa lina -w- na mtendaji ametajwa",
          "Ugali unapokea kitendo cha kupikwa.",
        ],
      ],
    ),
    mq(
      "kis6-tendwa-6",
      "advanced",
      "Tofauti ya “Kikombe kimevunjwa na Juma” na “Kikombe kimevunjika” ni ipi?",
      [
        "Sentensi ya kwanza inaonyesha aliyevunja; ya pili haitaji aliyevunja.",
        "Sentensi ya kwanza inaonyesha kitendo kijacho; ya pili inaonyesha kilichopita.",
        "Sentensi zote mbili zinataja aliyevunja kikombe.",
        "Sentensi ya pili inataja Juma; ya kwanza haimtaji.",
      ],
      0,
      [
        ["Kimevunjwa lina -w- na “na Juma”", "Mtendaji ametajwa."],
        ["Kimevunjika lina -ik-", "Kitendo kimetokea bila kutaja mtendaji."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Vielezi vya namna, wakati na mahali                             */
/* ------------------------------------------------------------------ */

const vieleziJedwali = table(
  ["Aina ya kielezi", "Hujibu swali", "Mifano"],
  [
    ["Namna", "Kwa njia gani? Vipi?", "haraka, polepole, vizuri, kwa makini"],
    ["Wakati", "Lini?", "leo, jana, kesho, asubuhi, jioni, sasa"],
    ["Mahali", "Wapi?", "hapa, pale, nyumbani, shuleni, mbali, karibu"],
  ],
  "Aina tatu za vielezi",
);

const mtiWaVielezi = (swali: boolean) =>
  net(
    "Kutambua aina ya kielezi",
    [
      ["start", "Kielezi", 0.5, 0, "search"],
      ["d1", "Kinajibu swali “lini?”", 0.5, 0.25, "timer", "decision"],
      ["wakati", "Wakati", 0.12, 0.6, "timer", "result"],
      ["d2", "Kinajibu swali “wapi?”", 0.7, 0.6, "globe", "decision"],
      ["mahali", swali ? "?" : "Mahali", 0.45, 1, "house", "result"],
      ["namna", "Namna", 0.95, 1, "hand", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "wakati", "Ndiyo"],
      ["d1", "d2", "Hapana"],
      ["d2", "mahali", "Ndiyo"],
      ["d2", "namna", "Hapana"],
    ],
    swali
      ? []
      : [
          [
            "Uliza lini?",
            "Kama kielezi kinaeleza kitendo kilifanyika lini, ni kielezi cha wakati.",
            "timer",
          ],
          [
            "Uliza wapi?",
            "Kama kinaeleza kitendo kilifanyika wapi, ni kielezi cha mahali.",
            "house",
          ],
          [
            "Vinginevyo",
            "Kama kinaeleza jinsi kitendo kilivyofanyika, ni kielezi cha namna.",
            "hand",
          ],
        ],
    { aspect: 0.85, caption: "Mti wa maamuzi wa kutambua aina ya kielezi." },
  );

const vielezi = makeConcept({
  slug: "k6-vielezi",
  title: "Vielezi vya namna, wakati na mahali",
  summary:
    "Kielezi ni neno linaloeleza kitenzi. Jifunze vielezi vya namna, wakati na mahali.",
  lesson: {
    objectives: [
      "Kueleza kielezi ni nini",
      "Kutambua vielezi vya namna, wakati na mahali",
      "Kutumia vielezi hivyo katika sentensi",
    ],
    explanation: [
      "Kielezi ni neno linaloeleza kitenzi, yaani linaonyesha kitendo kilifanyika kwa njia gani, lini au wapi. Katika sentensi “Atieno alitembea polepole”, neno polepole ni kielezi kwa sababu linaeleza jinsi alivyotembea.",
      "Kielezi cha namna hujibu swali “kwa njia gani?”. Mifano ni haraka, polepole, vizuri, kwa makini na kwa furaha. Kielezi cha wakati hujibu swali “lini?”. Mifano ni leo, jana, kesho, asubuhi, jioni na sasa.",
      "Kielezi cha mahali hujibu swali “wapi?”. Mifano ni hapa, pale, mbali, karibu, nyumbani na shuleni. Mara nyingi nomino huchukua -ni mwishoni kuwa kielezi cha mahali: nyumba huwa nyumbani, shule huwa shuleni, soko huwa sokoni.",
      "Mti wa maamuzi hapa chini unakusaidia kutambua aina ya kielezi. Sentensi moja inaweza kuwa na vielezi vya aina zote tatu: “Jana, Juma alicheza vizuri uwanjani.” Jana ni wakati, vizuri ni namna, uwanjani ni mahali.",
    ],
    keyFacts: [
      { title: "Kielezi", statement: "Neno linaloeleza kitenzi." },
      {
        title: "Namna",
        statement: "Hujibu “vipi?”: haraka, polepole, vizuri.",
      },
      {
        title: "Wakati",
        statement: "Hujibu “lini?”: leo, jana, kesho, asubuhi.",
      },
      {
        title: "Mahali",
        statement: "Hujibu “wapi?”: hapa, pale, nyumbani, shuleni.",
      },
    ],
    workedExample: {
      problem:
        "Tambua vielezi na aina zake katika sentensi: “Jana, wanafunzi walicheza vizuri uwanjani.”",
      diagram: vieleziJedwali,
      steps: [
        "Jana hujibu “lini?”, kwa hiyo ni kielezi cha wakati.",
        "Vizuri hujibu “kwa njia gani?”, kwa hiyo ni kielezi cha namna.",
        "Uwanjani hujibu “wapi?”, kwa hiyo ni kielezi cha mahali.",
      ],
      answer: "Jana: wakati; vizuri: namna; uwanjani: mahali.",
    },
    commonMistakes: [
      "Kuchanganya kielezi na kivumishi: kivumishi huelezea nomino, kielezi huelezea kitenzi",
      "Kudhani nomino ya mahali kama “shule” ni kielezi bila -ni; ni “shuleni” ndicho kielezi",
      "Kusahau kwamba sentensi moja inaweza kuwa na vielezi vingi",
    ],
    realLifeLink:
      "Unapoeleza ulikokwenda, ulipofika na ulivyofika, unatumia vielezi: “Jana nilifika sokoni haraka.”",
    diagrams: [
      vieleziJedwali,
      mtiWaVielezi(false),
      img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi",
        "Sokoni watu hutembea haraka, huuza asubuhi na hununua karibu.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kielezi",
      statement:
        "Kielezi ni neno linaloeleza kitenzi kwa namna, wakati au mahali.",
    },
    {
      kind: "convention",
      title: "Kielezi cha mahali",
      statement:
        "Nomino nyingi huwa kielezi cha mahali kwa kuongeza -ni: shule - shuleni.",
    },
  ],
  questions: [
    mq(
      "kis6-kielezi-1",
      "foundation",
      "Ni kielezi cha namna kipi kati ya haya?",
      ["jana", "polepole", "nyumbani", "kesho"],
      1,
      [["Polepole hujibu “vipi?”", "Ni kielezi cha namna."]],
    ),
    mq(
      "kis6-kielezi-2",
      "foundation",
      "Katika sentensi “Juma analima shambani”, kielezi ni kipi?",
      ["Juma", "analima", "shambani", "Juma analima"],
      2,
      [["Shambani hujibu “wapi?”", "Ni kielezi cha mahali."]],
    ),
    mq(
      "kis6-kielezi-3",
      "standard",
      "Soma kifungu. Ni kielezi cha wakati kipi?",
      ["haraka", "sokoni", "asubuhi", "mboga"],
      2,
      [["Asubuhi hujibu “lini?”", "Ni kielezi cha wakati."]],
      passage(
        "prose",
        ["Asubuhi, Atieno alikwenda sokoni haraka. Alinunua mboga nyingi."],
        { title: "Safari ya sokoni" },
      ),
    ),
    mq(
      "kis6-kielezi-4",
      "standard",
      "Tazama mti wa maamuzi. Mahali palipoandikwa ? panapaswa kuandikwa aina gani ya kielezi?",
      ["Namna", "Wakati", "Mahali", "Idadi"],
      2,
      [["Swali ni “wapi?”", "Jibu la ndiyo hufikia kielezi cha mahali."]],
      mtiWaVielezi(true),
    ),
    mq(
      "kis6-kielezi-5",
      "standard",
      "Ni sentensi ipi ina kielezi cha namna?",
      [
        "Baba amefika jana.",
        "Mama anapika kwa makini.",
        "Tulikaa pale.",
        "Wanafunzi wengi walifika.",
      ],
      1,
      [
        [
          "Kwa makini hujibu “vipi?”",
          "Mama anapika kwa njia gani? Kwa makini.",
        ],
      ],
    ),
    mq(
      "kis6-kielezi-6",
      "advanced",
      "Ni sentensi ipi ina kielezi cha wakati, cha namna na cha mahali?",
      [
        "Mwalimu alitufundisha vizuri.",
        "Walimu walifika shuleni.",
        "Jana, mwalimu alitufundisha vizuri darasani.",
        "Mwalimu alitufundisha jana.",
      ],
      2,
      [
        ["Jana ni wakati na vizuri ni namna", "Vielezi viwili vimepatikana."],
        ["Darasani ni mahali", "Aina zote tatu zipo."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Vivumishi vionyeshi: huyu, hiki, hili                           */
/* ------------------------------------------------------------------ */

const vionyeshiJedwali = (swali: boolean) =>
  table(
    ["Ngeli", "Umoja", "Wingi", "Mfano"],
    [
      ["A-WA", "huyu", "hawa", "Mtoto huyu, watoto hawa"],
      ["KI-VI", "hiki", "hivi", "Kitabu hiki, vitabu hivi"],
      ["LI-YA", "hili", "haya", "Tunda hili, matunda haya"],
      ["U-I", "huu", "hii", "Mti huu, miti hii"],
      ["I-ZI", swali ? "?" : "hii", "hizi", "Nyumba hii, nyumba hizi"],
      ["U-ZI", "huu", "hizi", "Wimbo huu, nyimbo hizi"],
    ],
    "Vionyeshi vya karibu kwa kila ngeli",
  );

const vionyeshi = makeConcept({
  slug: "k6-vionyeshi",
  title: "Vivumishi vionyeshi: huyu, hiki, hili",
  summary:
    "Kivumishi kionyeshi huonyesha kitu kilicho karibu. Hubadilika kulingana na ngeli ya nomino.",
  lesson: {
    objectives: [
      "Kueleza kivumishi kionyeshi ni nini",
      "Kutaja vionyeshi vya karibu vya ngeli mbalimbali",
      "Kuchagua kionyeshi sahihi kulingana na ngeli na idadi",
    ],
    explanation: [
      "Kivumishi kionyeshi ni neno linaloonyesha nomino fulani. Vionyeshi vya karibu huonyesha kitu kilicho karibu na msemaji, kama huyu, hiki na hili. Husimama baada ya nomino: mtoto huyu, kitabu hiki, tunda hili.",
      "Kionyeshi hubadilika kulingana na ngeli na idadi ya nomino. A-WA: huyu (umoja), hawa (wingi). KI-VI: hiki, hivi. LI-YA: hili, haya. U-I: huu, hii. I-ZI: hii, hizi. U-ZI: huu, hizi. Jedwali hapa chini linaonyesha vionyeshi vyote.",
      "Mfano wa sentensi: Mwalimu huyu ni mkarimu. Walimu hawa ni wakarimu. Kiti hiki ni kizuri. Viti hivi ni vizuri. Nyumba hii ni nzuri. Nyumba hizi ni nzuri. Wimbo huu ni mrefu. Nyimbo hizi ni ndefu.",
      "Kumbuka kwamba huu na hii hutumika katika ngeli zaidi ya moja. Kwa hiyo, jua ngeli ya nomino kwanza. Mti huu (U-I) na wimbo huu (U-ZI) hutumia kionyeshi kimoja katika umoja, lakini wingi wao hutofautiana: miti hii, nyimbo hizi.",
    ],
    keyFacts: [
      { title: "A-WA", statement: "huyu (umoja), hawa (wingi)." },
      { title: "KI-VI", statement: "hiki (umoja), hivi (wingi)." },
      { title: "LI-YA", statement: "hili (umoja), haya (wingi)." },
      { title: "Nafasi", statement: "Kionyeshi husimama baada ya nomino." },
    ],
    workedExample: {
      problem:
        "Chagua kionyeshi sahihi: “Tunda ___ ni tamu.” Kisha andika wingi.",
      diagram: ngeliSim("LI-YA", "umoja"),
      steps: [
        "Tunda liko katika ngeli ya LI-YA.",
        "Kionyeshi cha umoja cha LI-YA ni hili.",
        "Wingi: matunda haya.",
      ],
      answer: "Tunda hili ni tamu. Matunda haya ni matamu.",
    },
    commonMistakes: [
      "Kusema “kitabu huu” badala ya “kitabu hiki”, yaani kutumia kionyeshi cha ngeli nyingine",
      "Kuweka kionyeshi kabla ya nomino, kwa mfano “hiki kitabu”",
      "Kuchanganya huu na hii bila kuzingatia ngeli na idadi",
    ],
    realLifeLink:
      "Unapomwonyesha rafiki yako kitu kilicho karibu nawe, unasema “Kalamu hii” au “Vitabu hivi”.",
    diagrams: [
      vionyeshiJedwali(false),
      ngeliSim("KI-VI", "umoja"),
      ngeliSim("LI-YA", "wingi"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kionyeshi",
      statement:
        "Kivumishi kionyeshi huonyesha nomino fulani na hupatana na ngeli yake.",
    },
    {
      kind: "convention",
      title: "Nafasi",
      statement: "Kivumishi kionyeshi cha karibu husimama baada ya nomino.",
    },
  ],
  questions: [
    mq(
      "kis6-vionyeshi-1",
      "foundation",
      "Kamilisha: “Kitabu ___ ni changu.”",
      ["huyu", "hiki", "hili", "huu"],
      1,
      [["Kitabu kiko katika KI-VI", "Kionyeshi cha umoja cha KI-VI ni hiki."]],
    ),
    mq(
      "kis6-vionyeshi-2",
      "foundation",
      "Kamilisha: “Watoto ___ wanacheza.”",
      ["huyu", "hizi", "hawa", "haya"],
      2,
      [["Watoto ni wingi wa A-WA", "Kionyeshi ni hawa."]],
    ),
    mq(
      "kis6-vionyeshi-3",
      "standard",
      "Mchoro unaonyesha nomino ya LI-YA katika wingi. Kionyeshi cha wingi ni kipi?",
      ["hili", "haya", "hizi", "hawa"],
      1,
      [["Wingi wa LI-YA hutumia haya", "Matunda haya ni mazuri."]],
      ngeliSim("LI-YA", "wingi", { interactive: false, hideResult: true }),
    ),
    mq(
      "kis6-vionyeshi-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kionyeshi gani?",
      ["huu", "hii", "hizi", "hiki"],
      1,
      [["Nyumba iko katika I-ZI", "Kionyeshi cha umoja cha I-ZI ni hii."]],
      vionyeshiJedwali(true),
    ),
    mq(
      "kis6-vionyeshi-5",
      "standard",
      "Ni sentensi ipi iko sahihi?",
      [
        "Nyumba huu ni nzuri.",
        "Nyumba hili ni nzuri.",
        "Nyumba hizi ni nzuri.",
        "Nyumba hawa ni nzuri.",
      ],
      2,
      [["Nyumba ni nomino ya I-ZI", "Wingi huchukua hizi."]],
    ),
    mq(
      "kis6-vionyeshi-6",
      "advanced",
      "Kamilisha: “___ wimbo ni mzuri, lakini ___ nyimbo ni ndefu.” (karibu)",
      ["Huu, hizi", "Hii, huu", "Hizi, huu", "Hili, haya"],
      0,
      [
        ["Wimbo ni umoja wa U-ZI", "Kionyeshi ni huu."],
        ["Nyimbo ni wingi wa U-ZI", "Kionyeshi ni hizi."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const sarufi6: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "ngeli",
      title: "Ngeli",
      description: "Ngeli ya I-ZI na ngeli ya U-ZI.",
      concepts: [ngeliIZi, ngeliUZi],
    },
    {
      slug: "vitenzi",
      title: "Vitenzi",
      description: "Hali timilifu ya -me- na kauli ya kutendwa na kutendeka.",
      concepts: [haliTimilifu, kauliTendwaTendeka],
    },
    {
      slug: "maneno",
      title: "Maneno",
      description: "Vielezi vya namna, wakati na mahali; vivumishi vionyeshi.",
      concepts: [vielezi, vionyeshi],
    },
  ],
};
