import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 4, kipengele: Kusoma.
 * Vipengele vidogo: kusoma kwa ufahamu; kusoma kwa mapana. */

type Difficulty = QuestionSeed["difficulty"];

/** Swali la kuchagua jibu: alama 1, au alama 2 (njia na jibu) likiwa la juu. */
const mc = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  correct: number,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps:
      difficulty === "advanced"
        ? [
            s("Tumia kanuni kwa kila sehemu", reason, "M1"),
            s(options[correct], "Hili ndilo jibu pekee linalofaa.", "A1"),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Swali la jibu fupi: orodhesha tahajia na njia zote zinazokubalika. */
const tx = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  accepted: string[],
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: text(accepted),
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
  });

/* ------------------------------------------------------------------ */
/* 1. Ufahamu wa hadithi fupi                                         */
/* ------------------------------------------------------------------ */

const hadithiYaNeema = passage(
  "prose",
  [
    "Wikendi iliyopita, Neema alienda kumtembelea babu yake kijijini [Kakamega]. Walipanda basi asubuhi na mapema.",
    "Babu alimkaribisha kwa furaha. Walichuma mahindi na maharagwe shambani. Neema alimsaidia bibi kupika chakula cha mchana.",
    "Jioni, babu alimsimulia hadithi chini ya mti. Neema alirudi nyumbani akiwa amechoka lakini amefurahi sana.",
  ],
  { title: "Safari ya shambani" },
);

const maswaliMatano = table(
  ["Swali", "Linauliza nini", "Mfano katika hadithi"],
  [
    ["Nani?", "Mhusika", "Neema, babu na bibi"],
    ["Nini?", "Tukio au kitu", "Kuchuma mahindi na maharagwe"],
    ["Wapi?", "Mahali", "Kijijini Kakamega"],
    ["Lini?", "Wakati", "Wikendi iliyopita; jioni"],
  ],
  "Maswali ya kuuliza unaposoma",
);

const hatuaZaKusoma = flow(
  "Hatua za kusoma kwa ufahamu",
  [
    ["Soma kifungu", "Soma hadithi yote polepole mara ya kwanza.", "eye"],
    ["Soma maswali", "Soma kila swali ili ujue unatafuta nini.", "search"],
    ["Rudia kifungu", "Tafuta jibu katika kifungu na uweke alama.", "ruler"],
    [
      "Jibu kwa sentensi kamili",
      "Andika jibu kwa maneno yako, kisha ulikague.",
      "check",
    ],
  ],
  { caption: "Hatua nne za kujibu maswali ya ufahamu." },
);

const ufahamu = makeConcept({
  slug: "k4-ufahamu",
  title: "Ufahamu wa hadithi fupi",
  summary:
    "Kusoma kwa ufahamu ni kusoma na kuelewa. Jifunze kupata taarifa, kujibu maswali na kuchagua kichwa cha hadithi.",
  lesson: {
    objectives: [
      "Kusoma hadithi fupi kwa makini na kuielewa",
      "Kujibu maswali ya nani, nini, wapi na lini",
      "Kueleza wazo kuu na kuchagua kichwa kinachofaa",
    ],
    explanation: [
      "Kusoma kwa ufahamu ni kusoma maneno na kuelewa yanamaanisha nini. Si kusoma kwa sauti tu. Baada ya kusoma hadithi, unapaswa kuweza kueleza ilikuwa kuhusu nani, ilitokea wapi na ilitokea lini.",
      "Hadithi nyingi huwa na wahusika, mahali, wakati na matukio. Katika hadithi ya Neema, wahusika ni Neema, babu na bibi. Mahali ni kijijini Kakamega. Matukio ni kupanda basi, kuchuma mahindi, kupika na kusikiliza hadithi.",
      "Ili kujibu maswali vizuri, soma kifungu mara mbili. Kisha soma swali na urudi kwenye kifungu kutafuta jibu. Jibu liko ndani ya kifungu, si kwenye mawazo yako tu. Andika jibu kwa sentensi kamili.",
      "Wazo kuu ni jambo muhimu zaidi katika hadithi. Kichwa kizuri cha hadithi hueleza wazo kuu kwa maneno machache. Kwa mfano, kichwa cha hadithi ya Neema kinaweza kuwa “Safari ya shambani”.",
    ],
    keyFacts: [
      { title: "Ufahamu", statement: "Kusoma na kuelewa kinachosemwa." },
      { title: "Maswali muhimu", statement: "Nani? Nini? Wapi? Lini?" },
      { title: "Jibu", statement: "Hupatikana ndani ya kifungu." },
      { title: "Wazo kuu", statement: "Jambo muhimu zaidi katika hadithi." },
    ],
    workedExample: {
      problem: "Soma hadithi ya Neema. Neema alikwenda wapi wikendi iliyopita?",
      diagram: hadithiYaNeema,
      steps: [
        "Swali linauliza mahali, kwa hiyo tafuta neno linalotaja mahali.",
        "Sentensi ya kwanza inasema: Neema alienda kumtembelea babu yake kijijini Kakamega.",
      ],
      answer: "Neema alienda kijijini Kakamega.",
    },
    commonMistakes: [
      "Kujibu bila kurudi kwenye kifungu kutafuta jibu",
      "Kuandika jibu lisilo na uhusiano na swali lililoulizwa",
      "Kuchagua kichwa cha hadithi kinachotaja sehemu ndogo tu ya hadithi",
    ],
    realLifeLink:
      "Unaposoma barua, tangazo au kitabu cha hadithi, unahitaji ufahamu ili kujua kinachosemwa na kukieleza kwa wengine.",
    diagrams: [
      hatuaZaKusoma,
      maswaliMatano,
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma kitabu chini ya mti",
        "Soma polepole na ujiulize maswali.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Ufahamu",
      statement:
        "Jibu la swali la ufahamu hupatikana ndani ya kifungu kilichosomwa.",
    },
    {
      kind: "definition",
      title: "Wazo kuu",
      statement:
        "Wazo kuu ni jambo muhimu zaidi linalozungumziwa katika kifungu.",
    },
  ],
  questions: [
    mc(
      "kis4-ufahamu-1",
      "foundation",
      "Soma hadithi. Neema alienda kumtembelea nani?",
      ["Mwalimu wake", "Rafiki yake", "Babu yake", "Mama yake"],
      2,
      "Hadithi inasema alienda kumtembelea babu yake.",
      hadithiYaNeema,
    ),
    mc(
      "kis4-ufahamu-2",
      "foundation",
      "Neema na babu walisafiri kwa kutumia nini?",
      ["Baiskeli", "Basi", "Treni", "Gari la babu"],
      1,
      "Hadithi inasema walipanda basi asubuhi na mapema.",
      hadithiYaNeema,
    ),
    tx(
      "kis4-ufahamu-3",
      "standard",
      "Neema na babu walichuma mazao gani mawili shambani? Taja moja.",
      ["mahindi", "maharagwe", "mahindi na maharagwe", "maharagwe na mahindi"],
      "mahindi na maharagwe",
      "Walichuma mahindi na maharagwe.",
      hadithiYaNeema,
    ),
    mc(
      "kis4-ufahamu-4",
      "standard",
      "Babu alimsimulia Neema hadithi wakati gani?",
      ["Asubuhi", "Jioni", "Usiku wa manane", "Mchana"],
      1,
      "Hadithi inasema jioni babu alimsimulia hadithi.",
      hadithiYaNeema,
    ),
    mc(
      "kis4-ufahamu-5",
      "standard",
      "Ni kichwa kipi kinafaa zaidi kwa hadithi hii?",
      ["Mvua kubwa", "Safari ya shambani", "Siku ya sokoni", "Mchezo wa mpira"],
      1,
      "Hadithi inahusu safari ya Neema shambani kwa babu yake.",
      hadithiYaNeema,
    ),
    mc(
      "kis4-ufahamu-6",
      "advanced",
      "Kwa nini Neema alirudi nyumbani akiwa amechoka lakini amefurahi?",
      [
        "Alifanya kazi shambani na alifurahia kuwa na babu na bibi",
        "Alipigwa na babu yake",
        "Alikosa chakula cha mchana",
        "Hakupenda safari ya basi",
      ],
      0,
      "Alichuma mazao, alimsaidia bibi kupika na alisikiliza hadithi; kazi ilimchosha lakini alifurahi.",
      hadithiYaNeema,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Visawe na vinyume                                               */
/* ------------------------------------------------------------------ */

const visaweJedwali = table(
  ["Neno", "Kisawe (maana sawa)"],
  [
    ["furaha", "raha"],
    ["haraka", "upesi"],
    ["ugonjwa", "maradhi"],
    ["rafiki", "sahibu"],
    ["shule", "skuli"],
  ],
  "Visawe",
);

const vinyumeJedwali = (swali: boolean) =>
  table(
    ["Neno", "Kinyume chake"],
    [
      ["kubwa", "ndogo"],
      ["juu", "chini"],
      ["safi", "chafu"],
      ["mchana", swali ? "?" : "usiku"],
      ["mrefu", "mfupi"],
      ["furaha", "huzuni"],
    ],
    "Vinyume",
  );

const visawe = makeConcept({
  slug: "k4-visawe-vinyume",
  title: "Msamiati: visawe na vinyume",
  summary:
    "Visawe ni maneno yenye maana sawa. Vinyume ni maneno yenye maana kinyume. Jifunze kuvitumia ili kuongeza msamiati wako.",
  lesson: {
    objectives: [
      "Kueleza visawe na vinyume ni nini",
      "Kutaja kisawe na kinyume cha maneno rahisi",
      "Kutumia visawe na vinyume katika sentensi",
    ],
    explanation: [
      "Visawe ni maneno mawili au zaidi yenye maana sawa au karibu sawa. Kwa mfano, furaha na raha ni visawe. Haraka na upesi pia ni visawe. Kuvijua hukusaidia kuepuka kurudia neno moja mara nyingi katika insha.",
      "Vinyume ni maneno yenye maana kinyume. Kubwa ni kinyume cha ndogo. Juu ni kinyume cha chini. Mchana ni kinyume cha usiku. Furaha ni kinyume cha huzuni. Vinyume hutusaidia kulinganisha vitu.",
      "Tunapoona neno asilolijua, tunaweza kulielewa kwa kutazama maneno yaliyo karibu nalo. Tukisoma “Mama alikuwa na furaha, yaani raha tele”, tunaelewa kwamba raha ina maana sawa na furaha.",
      "Tumia visawe na vinyume katika sentensi. Mfano: “Kaka yangu ni mrefu lakini mimi ni mfupi.” Hapa mrefu na mfupi ni vinyume. Mfano mwingine: “Tafadhali njoo haraka, yaani upesi.”",
    ],
    keyFacts: [
      {
        title: "Visawe",
        statement: "Maneno yenye maana sawa: furaha na raha.",
      },
      {
        title: "Vinyume",
        statement: "Maneno yenye maana kinyume: kubwa na ndogo.",
      },
      { title: "Faida", statement: "Huongeza msamiati na huboresha uandishi." },
    ],
    workedExample: {
      problem: "Taja kisawe cha “haraka” na kinyume cha “safi”.",
      diagram: vinyumeJedwali(false),
      steps: [
        "Neno lenye maana sawa na haraka ni upesi.",
        "Neno lenye maana kinyume cha safi ni chafu.",
      ],
      answer: "Kisawe cha haraka ni upesi; kinyume cha safi ni chafu.",
    },
    commonMistakes: [
      "Kuchanganya kisawe na kinyume, kwa mfano kudhani furaha na huzuni ni visawe",
      "Kutumia neno lisilo na maana sawa kabisa kama kisawe",
      "Kusahau kwamba neno moja linaweza kuwa na kinyume zaidi ya kimoja",
    ],
    realLifeLink:
      "Unapoeleza hisia zako au kuandika insha, kuwa na maneno mengi mbadala hukufanya uzungumze na kuandika kwa ufasaha.",
    diagrams: [visaweJedwali, vinyumeJedwali(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Visawe",
      statement: "Visawe ni maneno yenye maana sawa au karibu sawa.",
    },
    {
      kind: "definition",
      title: "Vinyume",
      statement: "Vinyume ni maneno yenye maana kinyume.",
    },
  ],
  questions: [
    mc(
      "kis4-visawe-1",
      "foundation",
      "Kinyume cha neno “kubwa” ni kipi?",
      ["refu", "pana", "ndogo", "nene"],
      2,
      "Kubwa ni kinyume cha ndogo.",
    ),
    mc(
      "kis4-visawe-2",
      "foundation",
      "Kisawe cha neno “furaha” ni kipi?",
      ["huzuni", "hasira", "njaa", "raha"],
      3,
      "Furaha na raha zina maana sawa.",
    ),
    tx(
      "kis4-visawe-3",
      "standard",
      "Tazama jedwali. Kinyume cha “mchana” kilichoandikwa ? ni nini?",
      ["usiku", "Usiku"],
      "usiku",
      "Mchana ni kinyume cha usiku.",
      vinyumeJedwali(true),
    ),
    tx(
      "kis4-visawe-4",
      "standard",
      "Andika kinyume cha neno “safi”.",
      ["chafu"],
      "chafu",
      "Safi ni kinyume cha chafu.",
    ),
    mc(
      "kis4-visawe-5",
      "standard",
      "Soma sentensi. Kisawe cha neno lililowekwa alama ni kipi?",
      ["polepole", "upesi", "jioni", "kesho"],
      1,
      "Haraka ina maana sawa na upesi.",
      passage(
        "prose",
        [
          "Mama alirudi nyumbani kwa [haraka] kwa sababu alitaka kuwahi chakula cha jioni.",
        ],
        { title: "Mama anarudi" },
      ),
    ),
    mc(
      "kis4-visawe-6",
      "advanced",
      "Ni jozi ipi ya maneno ni vinyume?",
      [
        "furaha na raha",
        "ugonjwa na maradhi",
        "mrefu na mfupi",
        "rafiki na sahibu",
      ],
      2,
      "Mrefu na mfupi zina maana kinyume; jozi nyingine ni visawe.",
      visaweJedwali,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Alfabeti na kamusi                                              */
/* ------------------------------------------------------------------ */

const kamusiUkurasa = passage(
  "notice",
  [
    "daftari: kitabu cha kuandikia",
    "dawa: kitu cha kutibu ugonjwa",
    "dirisha: tundu ukutani la kuingiza hewa na mwanga",
    "dubu: mnyama mkubwa mwenye manyoya mengi",
  ],
  {
    title: "Ukurasa wa kamusi (herufi D)",
    caption: "Maneno yamepangwa kwa mpangilio wa alfabeti.",
  },
);

const hatuaZaKamusi = flow(
  "Kutafuta neno kamusini",
  [
    [
      "Tazama herufi ya kwanza",
      "Tafuta sehemu ya kamusi yenye herufi ya kwanza ya neno, kwa mfano herufi s kwa neno samaki.",
      "search",
    ],
    [
      "Tazama herufi ya pili",
      "Kama maneno yanaanza kwa herufi moja, tazama herufi ya pili, kisha ya tatu.",
      "eye",
    ],
    [
      "Soma maana",
      "Ukilipata neno, soma maana yake na mfano wa matumizi.",
      "check",
    ],
  ],
  { caption: "Hatua tatu za kutumia kamusi." },
);

const alfabeti = makeConcept({
  slug: "k4-alfabeti-kamusi",
  title: "Mpangilio wa alfabeti na kamusi",
  summary:
    "Kamusi hupanga maneno kwa mpangilio wa alfabeti. Jifunze kupanga maneno na kutafuta maana ya neno.",
  lesson: {
    objectives: [
      "Kupanga maneno kwa mpangilio wa alfabeti",
      "Kutumia herufi ya kwanza na ya pili kupanga maneno",
      "Kutafuta neno katika kamusi",
    ],
    explanation: [
      "Alfabeti ni herufi zote za lugha zilizopangwa kwa mpangilio maalum: a, b, c, d, e, f, na kuendelea hadi z. Mpangilio huu unatumika kupanga majina darasani, maneno katika kamusi na vitabu vya maktaba.",
      "Ili kupanga maneno kwa alfabeti, tazama herufi ya kwanza ya kila neno. Kwa mfano, katika maneno papai, embe, ndizi na chungwa, mpangilio ni chungwa (c), embe (e), ndizi (n) na papai (p).",
      "Maneno yakianza kwa herufi moja, tazama herufi ya pili. Maneno sabuni, safari na samaki yote yanaanza kwa s-a. Tazama herufi ya tatu: b, f na m. Kwa hiyo mpangilio ni sabuni, safari, samaki.",
      "Kamusi ni kitabu chenye maneno yaliyopangwa kwa alfabeti pamoja na maana zake. Ukitaka kujua maana ya neno, tafuta herufi yake ya kwanza kisha ufuate mpangilio huohuo hadi ulipate.",
    ],
    keyFacts: [
      { title: "Alfabeti", statement: "Herufi zilizopangwa kutoka a hadi z." },
      {
        title: "Herufi ya kwanza",
        statement: "Tazama kwanza herufi ya kwanza ya kila neno.",
      },
      {
        title: "Herufi sawa",
        statement:
          "Maneno yakianza kwa herufi moja, tazama herufi ya pili, kisha ya tatu.",
      },
      {
        title: "Kamusi",
        statement:
          "Kitabu chenye maneno yaliyopangwa kwa alfabeti na maana zake.",
      },
    ],
    workedExample: {
      problem:
        "Panga maneno haya kwa mpangilio wa alfabeti: samaki, sabuni, safari.",
      diagram: hatuaZaKamusi,
      steps: [
        "Maneno yote yanaanza kwa s, kwa hiyo tazama herufi ya pili: yote ni a.",
        "Tazama herufi ya tatu: sabuni (b), safari (f), samaki (m).",
        "Panga kwa b, f, m.",
      ],
      answer: "sabuni, safari, samaki.",
    },
    commonMistakes: [
      "Kutazama herufi ya mwisho badala ya ya kwanza",
      "Kusimama kwenye herufi ya kwanza wakati maneno yanaanza kwa herufi moja",
      "Kusahau mpangilio wa herufi za alfabeti, hasa katikati ya alfabeti",
    ],
    realLifeLink:
      "Mwalimu anapopanga majina ya wanafunzi, na maktaba inapopanga vitabu, hutumia mpangilio wa alfabeti.",
    diagrams: [
      hatuaZaKamusi,
      kamusiUkurasa,
      img(
        LANG_IMG.library,
        "Maktaba yenye vitabu na kamusi",
        "Vitabu na kamusi hupangwa kwa mpangilio.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Mpangilio",
      statement:
        "Maneno hupangwa kwa herufi ya kwanza; zikifanana, hutazamwa herufi ya pili, kisha ya tatu.",
    },
    {
      kind: "definition",
      title: "Kamusi",
      statement:
        "Kamusi ni kitabu chenye maneno yaliyopangwa kwa alfabeti na maana zake.",
    },
  ],
  questions: [
    mc(
      "kis4-alfabeti-1",
      "foundation",
      "Herufi ya kwanza ya alfabeti ni ipi?",
      ["b", "z", "a", "m"],
      2,
      "Alfabeti huanza na herufi a.",
    ),
    mc(
      "kis4-alfabeti-2",
      "foundation",
      "Neno lipi huja kwanza kwa mpangilio wa alfabeti: mama, baba, dada, kaka?",
      ["mama", "dada", "kaka", "baba"],
      3,
      "B huja kabla ya d, k na m.",
    ),
    mc(
      "kis4-alfabeti-3",
      "standard",
      "Ni mpangilio upi wa alfabeti ulio sahihi?",
      [
        "papai, embe, ndizi, chungwa",
        "embe, chungwa, ndizi, papai",
        "chungwa, embe, ndizi, papai",
        "ndizi, papai, embe, chungwa",
      ],
      2,
      "Herufi za kwanza ni c, e, n, p kwa mpangilio huo.",
    ),
    tx(
      "kis4-alfabeti-4",
      "standard",
      "Neno lipi huja kwanza kwa mpangilio wa alfabeti: samaki, sabuni, safari?",
      ["sabuni"],
      "sabuni",
      "Herufi ya tatu b huja kabla ya f na m.",
    ),
    mc(
      "kis4-alfabeti-5",
      "standard",
      "Tazama ukurasa wa kamusi. Neno “debe” lingeandikwa wapi?",
      [
        "Kabla ya daftari",
        "Kati ya daftari na dawa",
        "Kati ya dawa na dirisha",
        "Baada ya dubu",
      ],
      2,
      "De- huja baada ya da- na kabla ya di-.",
      kamusiUkurasa,
    ),
    mc(
      "kis4-alfabeti-6",
      "advanced",
      "Maneno haya yamepangwa kwa alfabeti: taa, tembo, tufaha, tunda. Neno la pili ni lipi?",
      ["taa", "tembo", "tufaha", "tunda"],
      1,
      "Herufi za pili ni a, e, u, u; kwa hiyo taa kwanza, kisha tembo.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Mashairi mepesi na nyimbo                                       */
/* ------------------------------------------------------------------ */

const shairiAsubuhi = passage(
  "poem",
  [
    "Jua limechomoza, asubuhi njema,",
    "Ndege wanaimba, wimbo wa heshima,",
    "Wanafunzi wanakwenda, shuleni kwa hima,",
    "Tuamke mapema, tupate elimu njema.",
    "",
    "Darasani tunakaa, kwa nidhamu ndani,",
    "Mwalimu anafundisha, tunamsikiliza makini,",
    "Tunaandika na kusoma, kila siku shuleni,",
    "Elimu ni mwanga wetu, tuipende maishani.",
  ],
  { title: "Asubuhi ya shule" },
);

const sehemuZaShairi = table(
  ["Sehemu", "Maana", "Katika shairi letu"],
  [
    ["Kichwa", "Jina la shairi", "Asubuhi ya shule"],
    ["Ubeti", "Kikundi cha mistari", "Beti mbili"],
    ["Mstari", "Safu moja ya shairi", "Mistari minne katika kila ubeti"],
    [
      "Vina",
      "Sauti zinazofanana mwishoni mwa mistari",
      "-ma katika ubeti wa kwanza; -ni katika wa pili",
    ],
  ],
  "Sehemu za shairi",
);

const mashairi = makeConcept({
  slug: "k4-mashairi-mepesi",
  title: "Mashairi mepesi na nyimbo",
  summary:
    "Shairi hupangwa kwa beti na mistari, na mara nyingi huwa na vina. Jifunze kusoma shairi, kutambua vina na kueleza ujumbe wake.",
  lesson: {
    objectives: [
      "Kutaja sehemu za shairi: kichwa, ubeti na mstari",
      "Kutambua vina vya mwisho katika shairi jepesi",
      "Kueleza ujumbe wa shairi",
    ],
    explanation: [
      "Shairi ni maneno yaliyopangwa kwa mtindo maalum, mara nyingi kwa mistari mifupi na sauti zinazofanana. Shairi lina kichwa, beti na mistari. Ubeti ni kikundi cha mistari kadhaa. Mstari ni safu moja ya shairi.",
      "Vina ni sauti zinazofanana mwishoni mwa mistari. Katika ubeti wa kwanza wa shairi “Asubuhi ya shule”, mistari yote inaishia kwa -ma: njema, heshima, hima, njema. Katika ubeti wa pili mistari inaishia kwa -ni: ndani, makini, shuleni, maishani.",
      "Ili kuelewa shairi, kisome mara mbili au tatu, polepole. Tafuta maana ya maneno magumu. Kisha jiulize shairi linazungumzia nini na linatufundisha nini. Shairi letu linatufundisha kupenda shule na elimu.",
      "Nyimbo ni mashairi yanayoimbwa. Watoto huimba nyimbo darasani na nyumbani. Unaposoma shairi kwa sauti, tumia sauti ya kupendeza na fuata mapigo ya mistari ili ipendeze kusikiliza.",
    ],
    keyFacts: [
      { title: "Ubeti", statement: "Kikundi cha mistari katika shairi." },
      { title: "Mstari", statement: "Safu moja ya shairi." },
      { title: "Vina", statement: "Sauti zinazofanana mwishoni mwa mistari." },
      { title: "Wimbo", statement: "Shairi linaloimbwa." },
    ],
    workedExample: {
      problem:
        "Soma ubeti wa kwanza wa shairi. Taja neno linalopatana vina na “njema”.",
      diagram: shairiAsubuhi,
      steps: [
        "Tazama sauti ya mwisho ya njema: ni -ma.",
        "Tafuta neno jingine linaloishia kwa -ma katika ubeti: heshima.",
      ],
      answer: "heshima (pia hima).",
    },
    commonMistakes: [
      "Kuchanganya ubeti na mstari",
      "Kutazama sauti ya mwanzo badala ya ya mwisho wa mstari kutafuta vina",
      "Kusoma shairi haraka bila kuelewa ujumbe wake",
    ],
    realLifeLink:
      "Nyimbo za shuleni, za kanisani na za sherehe zote ni mashairi. Kuelewa shairi hukusaidia kuimba kwa ufahamu.",
    diagrams: [shairiAsubuhi, sehemuZaShairi],
  },
  principles: [
    {
      kind: "definition",
      title: "Vina",
      statement: "Vina ni sauti zinazofanana mwishoni mwa mistari ya shairi.",
    },
    {
      kind: "definition",
      title: "Ubeti",
      statement: "Ubeti ni kikundi cha mistari katika shairi.",
    },
  ],
  questions: [
    mc(
      "kis4-mashairi-1",
      "foundation",
      "Ubeti ni nini katika shairi?",
      [
        "Jina la shairi",
        "Neno moja",
        "Kikundi cha mistari",
        "Mwandishi wa shairi",
      ],
      2,
      "Ubeti ni kikundi cha mistari.",
    ),
    mc(
      "kis4-mashairi-2",
      "foundation",
      "Shairi la “Asubuhi ya shule” lina beti ngapi?",
      ["Moja", "Mbili", "Tatu", "Nne"],
      1,
      "Lina beti mbili zilizotenganishwa.",
    ),
    mc(
      "kis4-mashairi-3",
      "standard",
      "Soma shairi. Ndege wanafanya nini asubuhi?",
      ["Wanalala", "Wanapika", "Wanaimba", "Wanaandika"],
      2,
      "Mstari wa pili unasema ndege wanaimba.",
      shairiAsubuhi,
    ),
    tx(
      "kis4-mashairi-4",
      "standard",
      "Taja neno moja linalopatana vina na “njema” katika ubeti wa kwanza.",
      ["heshima", "hima"],
      "heshima",
      "Heshima na hima huishia kwa -ma kama njema.",
      shairiAsubuhi,
    ),
    mc(
      "kis4-mashairi-5",
      "standard",
      "Ujumbe mkuu wa shairi hili ni upi?",
      [
        "Elimu ni muhimu na tuipende",
        "Ndege ni wazuri",
        "Tusiende shuleni",
        "Jua ni kali",
      ],
      0,
      "Shairi linatufundisha kupenda shule na elimu.",
      shairiAsubuhi,
    ),
    mc(
      "kis4-mashairi-6",
      "advanced",
      "Mistari ya ubeti wa pili inaishia kwa sauti gani?",
      ["-ma", "-ni", "-ko", "-wa"],
      1,
      "Ndani, makini, shuleni na maishani vyote vinaishia kwa -ni.",
      shairiAsubuhi,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusoma4: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description: "Ufahamu wa hadithi fupi; msamiati wa visawe na vinyume.",
      concepts: [ufahamu, visawe],
    },
    {
      slug: "kusoma-kwa-mapana",
      title: "Kusoma kwa mapana",
      description:
        "Mpangilio wa alfabeti na kamusi; mashairi mepesi na nyimbo.",
      concepts: [alfabeti, mashairi],
    },
  ],
};
