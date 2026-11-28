import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 6, kipengele: Kusoma.
 * Vipengele vidogo: kusoma kwa ufahamu; kusoma kwa mapana. */

type Difficulty = QuestionSeed["difficulty"];

/** Swali la kuchagua jibu: alama 1, au alama 2 (njia na jibu) likiwa gumu. */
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
            s("Tumia kanuni kwa kila sehemu ya swali", reason, "M1"),
            s(options[correct], "Hili ndilo chaguo pekee linalofaa.", "A1"),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Swali la jibu fupi: orodhesha tahajia zote zinazokubalika. */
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
/* 1. Makisio                                                         */
/* ------------------------------------------------------------------ */

const kifunguMakisio = passage(
  "prose",
  [
    "Asubuhi hiyo, Neema aliamka mapema na kuvaa koti zito. Alichukua mwavuli wake na kuufunga kwenye begi. Mama yake alimwekea chai ya moto. Njiani, majani ya miti yalitikisika kwa upepo mkali na anga lilikuwa limefunikwa na mawingu meusi.",
  ],
  { title: "Asubuhi ya Neema" },
);

const hatuaZaMakisio = flow(
  "Jinsi ya kufanya makisio",
  [
    ["Soma kwa makini", "Soma kifungu chote na uangalie vidokezo.", "eye"],
    [
      "Tafuta vidokezo",
      "Chagua maneno au matukio yanayoonyesha jambo fulani.",
      "search",
    ],
    [
      "Unganisha na unachojua",
      "Tumia maarifa yako kuhusu maisha ya kawaida.",
      "bulb",
    ],
    [
      "Toa makisio",
      "Sema kisio lako na utaje kidokezo kilichokusaidia.",
      "check",
    ],
  ],
  { caption: "Hatua nne za kufanya makisio." },
);

const makisio = makeConcept({
  slug: "k6-makisio",
  title: "Kusoma kwa makini: makisio",
  summary:
    "Makisio ni kufikiria jambo ambalo halijasemwa wazi kwa kutumia vidokezo vilivyomo katika kifungu.",
  lesson: {
    objectives: [
      "Kueleza makisio ni nini",
      "Kutafuta vidokezo katika kifungu",
      "Kutoa makisio sahihi kwa kutumia ushahidi",
    ],
    explanation: [
      "Makisio ni kufikiria jambo ambalo mwandishi hajalisema wazi. Hatuoni jibu moja kwa moja katika kifungu, lakini tunalipata kwa kutumia vidokezo. Msomaji makini hufikiria kuhusu kile kinachosemwa na kisichosemwa.",
      "Vidokezo ni maneno au matukio yanayotupa dalili. Katika kifungu cha Neema, anavaa koti zito, anabeba mwavuli na anga limefunikwa na mawingu meusi. Ingawa mwandishi hajasema, tunakisia kwamba kuna mvua au baridi.",
      "Kufanya makisio, tunaunganisha vidokezo na tunachojua kuhusu maisha. Tunajua kwamba mawingu meusi na mwavuli huonyesha mvua. Kisha tunatoa kisio letu na kutaja kidokezo. Kisio zuri lina ushahidi.",
      "Tahadhari: makisio yasitoke bila ushahidi. Ikiwa hakuna kidokezo, huwezi kusema kwa hakika. Kila wakati jiulize, Ni neno gani katika kifungu limenifanya nifikirie hivi?",
    ],
    keyFacts: [
      {
        title: "Makisio",
        statement: "Kufikiria jambo lisilosemwa wazi kwa kutumia vidokezo.",
      },
      {
        title: "Kidokezo",
        statement: "Neno au tukio linalotupa dalili ya jambo.",
      },
      {
        title: "Ushahidi",
        statement: "Kisio zuri hutaja kidokezo kilicholisababisha.",
      },
    ],
    workedExample: {
      problem: "Soma kifungu cha Neema. Hali ya hewa ilikuwaje?",
      diagram: kifunguMakisio,
      steps: [
        "Vidokezo: koti zito, mwavuli, upepo mkali na mawingu meusi.",
        "Tunajua kwamba mawingu meusi na mwavuli huonyesha mvua inaweza kunyesha.",
      ],
      answer: "Hali ya hewa ilikuwa ya baridi na mvua ilikuwa inakaribia.",
    },
    commonMistakes: [
      "Kutoa jibu bila kutaja kidokezo kutoka kifungu",
      "Kutafuta jibu lililoandikwa moja kwa moja badala ya kufikiria",
      "Kutumia mawazo yasiyo na uhusiano na kifungu",
    ],
    realLifeLink:
      "Unapoona mawingu meusi na kuchukua mwavuli, au unaposikia harufu ya chakula na kujua mama anapika, unafanya makisio.",
    diagrams: [kifunguMakisio, hatuaZaMakisio],
  },
  principles: [
    {
      kind: "definition",
      title: "Makisio",
      statement:
        "Makisio ni kufikiria jambo lisilosemwa wazi kwa kutumia vidokezo.",
    },
    {
      kind: "convention",
      title: "Ushahidi",
      statement: "Kisio linapaswa kuwa na kidokezo kutoka kifungu.",
    },
  ],
  questions: [
    mc(
      "kis6-makisio-1",
      "foundation",
      "Makisio ni nini?",
      [
        "Kunakili kifungu",
        "Kufikiria jambo lisilosemwa wazi kwa kutumia vidokezo",
        "Kuhesabu maneno",
        "Kuimba shairi",
      ],
      1,
      "Makisio hutumia vidokezo.",
    ),
    mc(
      "kis6-makisio-2",
      "foundation",
      "Katika kifungu cha Neema, kitu gani kinaonyesha mvua inaweza kunyesha?",
      ["Chai ya moto", "Mawingu meusi", "Mama yake", "Begi"],
      1,
      "Mawingu meusi huonyesha mvua.",
      kifunguMakisio,
    ),
    mc(
      "kis6-makisio-3",
      "standard",
      "Kwa nini Neema alichukua mwavuli?",
      [
        "Alitaka kuucheza",
        "Alisahau nyumbani",
        "Alifikiri mvua ingenyesha",
        "Alipewa zawadi",
      ],
      2,
      "Mawingu meusi yalimfanya afikirie mvua.",
      kifunguMakisio,
    ),
    mc(
      "kis6-makisio-4",
      "standard",
      "Soma kifungu. Tunaweza kukisia nini kuhusu Juma?",
      [
        "Alikuwa na furaha sana",
        "Alikuwa amechoka na ana njaa",
        "Alikuwa amelala",
        "Alikuwa anacheza mpira",
      ],
      1,
      "Alirudi jioni, alikaa chini na akaomba chakula.",
      passage(
        "prose",
        [
          "Juma alirudi nyumbani jioni, jasho likimtiririka. Alitupa jembe kando na kukaa chini ya mti. Alimwomba mama maji na chakula haraka. Mikono yake ilikuwa na michubuko.",
        ],
        { title: "Juma shambani" },
      ),
    ),
    mc(
      "kis6-makisio-5",
      "standard",
      "Ni hatua ipi ya kwanza ya kufanya makisio kulingana na mchoro?",
      [
        "Toa makisio",
        "Soma kwa makini",
        "Unganisha na unachojua",
        "Imba wimbo",
      ],
      1,
      "Mchoro unaanza na kusoma kwa makini.",
      hatuaZaMakisio,
    ),
    mc(
      "kis6-makisio-6",
      "advanced",
      "Soma kifungu. Kisio lipi lina ushahidi bora zaidi?",
      [
        "Wanjiru anaogopa mbwa kwa sababu alirudi nyuma na kupiga kelele alipomwona",
        "Wanjiru anapenda mbwa kwa sababu anakula chakula",
        "Wanjiru ni mwalimu kwa sababu anatembea",
        "Wanjiru yuko Mombasa kwa sababu kuna mti",
      ],
      0,
      "Kitendo cha kurudi nyuma na kupiga kelele ni kidokezo cha hofu.",
      passage(
        "prose",
        [
          "Wanjiru alifika kwenye lango la jirani. Mbwa mkubwa alibweka kwa sauti kubwa. Wanjiru alirudi nyuma haraka, akapiga kelele na kumkimbilia mama yake.",
        ],
        { title: "Langoni" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Kunukuu hoja na ufupisho                                        */
/* ------------------------------------------------------------------ */

const kifunguUfupisho = passage(
  "prose",
  [
    "Shule yetu ina bustani ndogo ya mboga. Kila Jumatano, wanafunzi wa darasa la sita hupalilia na kumwagilia mboga. Mboga hizo hutumika kupika chakula cha mchana. Bustani hii imetusaidia kujifunza kilimo na kupunguza gharama ya chakula shuleni.",
  ],
  { title: "Bustani ya shule" },
);

const hatuaUfupisho = flow(
  "Hatua za kuandika ufupisho",
  [
    ["Soma kifungu chote", "Soma mara mbili ili kuelewa wazo kuu.", "eye"],
    [
      "Pigia mstari hoja kuu",
      "Chagua maneno muhimu na uache mifano mirefu.",
      "search",
    ],
    [
      "Andika hoja kwa mpangilio",
      "Andika orodha fupi ya hoja kwa maneno yako.",
      "ruler",
    ],
    [
      "Unganisha kuwa sentensi",
      "Tumia sentensi fupi bila kunakili kila neno.",
      "check",
    ],
  ],
  { caption: "Hatua nne za ufupisho." },
);

const ufupisho = makeConcept({
  slug: "k6-ufupisho",
  title: "Kunukuu hoja na ufupisho",
  summary:
    "Kunukuu hoja ni kuchagua mawazo makuu kutoka kifungu. Ufupisho ni kuandika mawazo hayo kwa maneno machache.",
  lesson: {
    objectives: [
      "Kutambua hoja kuu katika kifungu",
      "Kunukuu hoja kwa mpangilio",
      "Kuandika ufupisho wa sentensi mbili au tatu",
    ],
    explanation: [
      "Hoja ni wazo muhimu linalotolewa katika kifungu. Kunukuu hoja ni kuchukua mawazo hayo muhimu na kuyaandika kwa ufupi. Hatuandiki kila kitu, bali yale yenye umuhimu mkubwa tu.",
      "Ufupisho ni muhtasari wa kifungu kwa maneno machache. Ufupisho mzuri una mawazo makuu tu, hauna mifano mirefu na umeandikwa kwa maneno ya msomaji. Mara nyingi huwa theluthi moja au chini ya kifungu cha awali.",
      "Katika kifungu cha bustani ya shule, hoja ni hizi: shule ina bustani ya mboga, wanafunzi huitunza kila Jumatano, mboga hutumika kupika chakula na bustani imesaidia kujifunza kilimo. Tukiziunganisha tunapata ufupisho.",
      "Ili kuandika ufupisho, soma kifungu mara mbili, pigia mstari hoja kuu, ziandike kwa mpangilio na uziunganishe kuwa sentensi fupi. Usiongeze maoni yako mwenyewe.",
    ],
    keyFacts: [
      { title: "Hoja", statement: "Wazo muhimu katika kifungu." },
      {
        title: "Ufupisho",
        statement: "Muhtasari wa kifungu kwa maneno machache.",
      },
      {
        title: "Kanuni",
        statement: "Usiongeze maoni yako wala mifano mirefu.",
      },
    ],
    workedExample: {
      problem:
        "Andika ufupisho wa kifungu cha bustani ya shule kwa sentensi moja.",
      diagram: hatuaUfupisho,
      steps: [
        "Hoja: bustani ya mboga, utunzaji kila Jumatano, chakula cha mchana na kujifunza kilimo.",
        "Unganisha hoja hizi kuwa sentensi moja fupi.",
      ],
      answer:
        "Wanafunzi hutunza bustani ya shule na mboga hutumika kupika chakula na kujifunza kilimo.",
    },
    commonMistakes: [
      "Kunakili kifungu chote badala ya kuchagua hoja kuu",
      "Kuongeza maoni yako binafsi katika ufupisho",
      "Kuacha hoja muhimu na kuandika mifano midogo",
    ],
    realLifeLink:
      "Unapomwambia mzazi kwa ufupi kilichofundishwa shuleni, au unapoandika madokezo, unafanya ufupisho.",
    diagrams: [kifunguUfupisho, hatuaUfupisho],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufupisho",
      statement:
        "Ufupisho ni muhtasari wa kifungu kwa maneno machache bila kupoteza hoja kuu.",
    },
    {
      kind: "convention",
      title: "Hoja",
      statement:
        "Ufupisho huwa na hoja kuu tu, bila mifano mirefu wala maoni ya msomaji.",
    },
  ],
  questions: [
    mc(
      "kis6-ufupisho-1",
      "foundation",
      "Ufupisho ni nini?",
      [
        "Kuandika kifungu kirefu zaidi",
        "Kuandika muhtasari wa kifungu kwa maneno machache",
        "Kuchora picha",
        "Kuimba shairi",
      ],
      1,
      "Ufupisho ni muhtasari.",
    ),
    mc(
      "kis6-ufupisho-2",
      "foundation",
      "Katika kifungu cha bustani, mboga hutumika kufanya nini?",
      [
        "Kuuzwa sokoni",
        "Kupikwa chakula cha mchana",
        "Kupewa wazee",
        "Kupandwa tena",
      ],
      1,
      "Kifungu kinasema mboga hutumika kupika chakula cha mchana.",
      kifunguUfupisho,
    ),
    tx(
      "kis6-ufupisho-3",
      "standard",
      "Kulingana na kifungu cha bustani, wanafunzi huitunza bustani siku gani ya wiki?",
      ["Jumatano", "jumatano", "siku ya Jumatano", "Kila Jumatano"],
      "Jumatano",
      "Kifungu kinasema kila Jumatano.",
      kifunguUfupisho,
    ),
    mc(
      "kis6-ufupisho-4",
      "standard",
      "Ni hoja ipi si hoja kuu ya kifungu cha bustani?",
      [
        "Shule ina bustani ya mboga",
        "Mboga hutumika kupika chakula",
        "Mwalimu alinunua kiatu kipya",
        "Bustani imesaidia kujifunza kilimo",
      ],
      2,
      "Kiatu kipya hakijatajwa katika kifungu.",
      kifunguUfupisho,
    ),
    mc(
      "kis6-ufupisho-5",
      "standard",
      "Kulingana na mchoro, hatua ya tatu ya ufupisho ni ipi?",
      [
        "Soma kifungu chote",
        "Pigia mstari hoja kuu",
        "Andika hoja kwa mpangilio",
        "Unganisha kuwa sentensi",
      ],
      2,
      "Hatua ya tatu ni kuandika hoja kwa mpangilio.",
      hatuaUfupisho,
    ),
    mc(
      "kis6-ufupisho-6",
      "advanced",
      "Ni ufupisho upi ni bora zaidi wa kifungu cha bustani?",
      [
        "Wanafunzi hutunza bustani ya shule kila Jumatano na mboga hutumika kupika chakula na kujifunza kilimo.",
        "Bustani ni nzuri sana na mimi napenda mboga zote duniani.",
        "Shule ina bustani ndogo ya mboga. Kila Jumatano, wanafunzi wa darasa la sita hupalilia na kumwagilia mboga zote.",
        "Wanafunzi hupenda kucheza mpira.",
      ],
      0,
      "Ufupisho bora una hoja kuu kwa maneno machache.",
      kifunguUfupisho,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Wahusika na mandhari                                            */
/* ------------------------------------------------------------------ */

const kifunguHadithi = passage(
  "prose",
  [
    "Kijiji cha Kandara kilikuwa chini ya mlima mrefu wenye misitu minene. Asubuhi moja, Mzee Kiprono alimwita mjukuu wake Chebet. Chebet alikuwa msichana mwenye bidii na mpole. Mzee Kiprono alikuwa mkarimu na mwenye hekima. Alimpa Chebet mbegu na kumwambia, Panda hizi kwenye shamba letu karibu na mto.",
  ],
  { title: "Chebet na mbegu" },
);

const wahusikaJedwali = (swali: boolean) =>
  table(
    ["Mhusika", "Sifa", "Ushahidi katika hadithi"],
    [
      ["Chebet", "Mwenye bidii na mpole", "Anapokea mbegu na kwenda kuzipanda"],
      [
        "Mzee Kiprono",
        swali ? "?" : "Mkarimu na mwenye hekima",
        "Anampa mjukuu mbegu na kumshauri",
      ],
    ],
    "Wahusika wa hadithi",
  );

const wahusikaMandhari = makeConcept({
  slug: "k6-wahusika-mandhari",
  title: "Wahusika na mandhari",
  summary:
    "Wahusika ni watu au wanyama katika hadithi. Mandhari ni mahali na wakati ambapo hadithi inatokea.",
  lesson: {
    objectives: [
      "Kutambua wahusika wakuu na sifa zao",
      "Kueleza mandhari ya hadithi",
      "Kutoa ushahidi wa sifa za mhusika kutoka hadithi",
    ],
    explanation: [
      "Wahusika ni watu, wanyama au viumbe wanaoshiriki katika hadithi. Mhusika mkuu ndiye anayeongoza matukio ya hadithi. Katika hadithi ya Chebet na mbegu, wahusika ni Chebet na Mzee Kiprono.",
      "Tunatambua sifa za mhusika kwa mambo yanayosemwa kumhusu, anayoyafanya na anayoyasema. Chebet anapokea mbegu na kuenda kuzipanda, kwa hiyo ni mwenye bidii. Mzee Kiprono anatoa mbegu na kutoa ushauri, kwa hiyo ni mkarimu na mwenye hekima.",
      "Mandhari ni mahali na wakati ambapo hadithi inatokea. Katika hadithi hii, mandhari ni kijiji cha Kandara chini ya mlima, asubuhi moja, na shamba karibu na mto. Mandhari husaidia msomaji kuona hadithi akilini.",
      "Tunapoeleza mhusika au mandhari, tunatoa ushahidi kutoka hadithi. Usiseme tu Chebet ni mwenye bidii; sema pia ni kwa nini, kwa mfano kwa sababu anakwenda kupanda mbegu.",
    ],
    keyFacts: [
      {
        title: "Mhusika",
        statement: "Mtu au mnyama anayeshiriki katika hadithi.",
      },
      { title: "Mandhari", statement: "Mahali na wakati hadithi inapotokea." },
      {
        title: "Ushahidi",
        statement: "Tunatambua sifa za mhusika kwa matendo na maneno yake.",
      },
    ],
    workedExample: {
      problem: "Taja sifa moja ya Chebet na ushahidi wake.",
      diagram: wahusikaJedwali(false),
      steps: [
        "Tazama anachofanya Chebet: anapokea mbegu na kwenda kuzipanda shambani.",
        "Kitendo hicho kinaonyesha bidii.",
      ],
      answer:
        "Chebet ni mwenye bidii kwa sababu anakwenda kupanda mbegu shambani.",
    },
    commonMistakes: [
      "Kutaja sifa bila ushahidi kutoka hadithi",
      "Kuchanganya mandhari na wahusika",
      "Kusahau kutaja wakati, kwa mfano asubuhi, kama sehemu ya mandhari",
    ],
    realLifeLink:
      "Unapomwelezea rafiki hadithi uliyoisoma, unataja wahusika, mahali na wakati.",
    diagrams: [
      kifunguHadithi,
      wahusikaJedwali(false),
      img(
        LANG_IMG.savanna,
        "Mandhari ya nyika na miti",
        "Mandhari huonyesha mahali hadithi inapotokea.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mhusika",
      statement: "Mhusika ni mtu au mnyama anayeshiriki katika hadithi.",
    },
    {
      kind: "definition",
      title: "Mandhari",
      statement: "Mandhari ni mahali na wakati ambapo hadithi inatokea.",
    },
  ],
  questions: [
    mc(
      "kis6-wahusika-1",
      "foundation",
      "Mandhari ya hadithi ni nini?",
      [
        "Jina la mwandishi",
        "Mahali na wakati hadithi inapotokea",
        "Funzo la hadithi",
        "Idadi ya kurasa",
      ],
      1,
      "Mandhari ni mahali na wakati.",
    ),
    mc(
      "kis6-wahusika-2",
      "foundation",
      "Katika hadithi ya Chebet, mhusika mwenye hekima ni nani?",
      ["Mzee Kiprono", "Chebet", "Mto", "Mlima"],
      0,
      "Mzee Kiprono anatoa ushauri.",
      kifunguHadithi,
    ),
    mc(
      "kis6-wahusika-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sifa gani?",
      ["Mvivu", "Mkarimu na mwenye hekima", "Mwoga", "Mkorofi"],
      1,
      "Mzee Kiprono anatoa mbegu na ushauri.",
      wahusikaJedwali(true),
    ),
    mc(
      "kis6-wahusika-4",
      "standard",
      "Kijiji cha Kandara kiko wapi?",
      [
        "Karibu na bahari",
        "Jangwani",
        "Chini ya mlima mrefu wenye misitu",
        "Mjini Nairobi",
      ],
      2,
      "Hadithi inasema kiko chini ya mlima.",
      kifunguHadithi,
    ),
    mc(
      "kis6-wahusika-5",
      "standard",
      "Soma kifungu. Sifa ya Atieno ni ipi?",
      ["Mkarimu", "Mvivu", "Mwoga", "Mkorofi"],
      0,
      "Atieno aligawana mkate wake na rafiki asiye na chakula.",
      passage(
        "prose",
        [
          "Wakati wa mapumziko, Atieno aliona rafiki yake Ali ameketi peke yake bila chakula. Atieno alivunja mkate wake nusu na kumpa Ali. Alitabasamu na kusema, Karibu, tule pamoja.",
        ],
        { title: "Mapumziko" },
      ),
    ),
    mc(
      "kis6-wahusika-6",
      "advanced",
      "Ni maelezo yapi yana sifa na ushahidi sahihi kuhusu Chebet?",
      [
        "Chebet ni mvivu kwa sababu alipewa mbegu",
        "Chebet ni mwenye bidii kwa sababu alikwenda kupanda mbegu shambani karibu na mto",
        "Chebet ni mkarimu kwa sababu anaishi kijijini",
        "Chebet ni mzee kwa sababu ana mjukuu",
      ],
      1,
      "Sifa lazima iungwe mkono na tendo la mhusika.",
      kifunguHadithi,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Tashbihi na sitiari                                             */
/* ------------------------------------------------------------------ */

const tashbihiUamuzi = net(
  "Ni tashbihi au sitiari?",
  [
    ["start", "Soma sentensi ya ulinganisho", 0.5, 0, "eye"],
    [
      "d1",
      "Ina neno la kulinganisha kama vile, mfano wa, kama?",
      0.5,
      0.35,
      "search",
      "decision",
    ],
    ["tashbihi", "Tashbihi", 0.15, 0.8, "check", "result"],
    ["sitiari", "Sitiari", 0.85, 0.8, "bulb", "result"],
  ],
  [
    ["start", "d1"],
    ["d1", "tashbihi", "Ndiyo"],
    ["d1", "sitiari", "Hapana"],
  ],
  [
    ["Soma", "Soma sentensi inayolinganisha vitu viwili.", "eye"],
    ["Tafuta kiunganishi", "Tafuta kama, mfano wa au kama vile.", "search"],
    ["Tashbihi", "Ikiwa ipo, ni tashbihi.", "check"],
    [
      "Sitiari",
      "Ikiwa haipo na kitu kimoja kinaitwa kingine, ni sitiari.",
      "bulb",
    ],
  ],
);

const tashbihiJedwali = (swali: boolean) =>
  table(
    ["Tamathali", "Mfano", "Maana"],
    [
      ["Tashbihi", "Ana mbio kama duma", "Anakimbia kwa kasi"],
      ["Tashbihi", "Uso wake ni kama mwezi", "Uso wake ni mzuri na wa kung'aa"],
      [
        "Sitiari",
        "Mama ni jua langu",
        swali ? "?" : "Mama ananipa joto na furaha",
      ],
      ["Sitiari", "Yeye ni simba", "Yeye ni jasiri sana"],
    ],
    "Tashbihi na sitiari",
  );

const tashbihiSitiari = makeConcept({
  slug: "k6-tashbihi-sitiari",
  title: "Tashbihi na sitiari",
  summary:
    "Tashbihi na sitiari ni njia za kulinganisha vitu viwili ili kufanya lugha iwe ya kuvutia.",
  lesson: {
    objectives: [
      "Kueleza tashbihi na sitiari ni nini",
      "Kutofautisha tashbihi na sitiari",
      "Kutunga mifano yako ya tashbihi na sitiari",
    ],
    explanation: [
      "Tashbihi ni ulinganisho wa vitu viwili kwa kutumia neno la kulinganisha kama vile, kama, mfano wa au sawa na. Kwa mfano, Ana mbio kama duma. Hapa mtu analinganishwa na duma kwa kasi yake.",
      "Sitiari ni ulinganisho ambao hautumii neno la kulinganisha. Kitu kimoja kinaitwa kitu kingine moja kwa moja. Kwa mfano, Yeye ni simba. Maana yake ni kwamba yeye ni jasiri sana kama simba.",
      "Tofauti kuu ni neno la kulinganisha. Tashbihi ina kama au mfano wa, lakini sitiari haina. Uso wake ni kama mwezi ni tashbihi, lakini Mama ni jua langu ni sitiari.",
      "Tashbihi na sitiari hupatikana katika mashairi, hadithi na hotuba. Hufanya lugha iwe ya kuvutia na huwasaidia wasomaji kuona picha akilini. Ili kutunga yako, fikiria sifa ya kitu kisha utafute kitu kingine chenye sifa hiyo.",
    ],
    keyFacts: [
      {
        title: "Tashbihi",
        statement: "Ulinganisho wenye neno kama, kama vile au mfano wa.",
      },
      {
        title: "Sitiari",
        statement: "Ulinganisho usio na neno la kulinganisha: Yeye ni simba.",
      },
      {
        title: "Kusudi",
        statement: "Hufanya lugha iwe ya kuvutia na kutoa picha akilini.",
      },
    ],
    workedExample: {
      problem: "Tambua tamathali katika sentensi: “Mama ni jua langu.”",
      diagram: tashbihiUamuzi,
      steps: [
        "Sentensi inalinganisha mama na jua.",
        "Haina neno kama, kama vile wala mfano wa.",
        "Kwa hiyo ni sitiari.",
      ],
      answer: "Sitiari",
    },
    commonMistakes: [
      "Kuita sitiari tashbihi au kinyume chake bila kuangalia neno la kulinganisha",
      "Kuelewa sitiari kwa maana ya wazi, kwa mfano kudhani mtu ni simba kweli",
      "Kusahau kueleza sifa inayolinganishwa",
    ],
    realLifeLink:
      "Katika nyimbo, mashairi na hotuba, tunasikia maneno kama Ana nguvu kama ndovu. Haya ni matumizi ya tashbihi.",
    diagrams: [tashbihiJedwali(false), tashbihiUamuzi],
  },
  principles: [
    {
      kind: "definition",
      title: "Tashbihi",
      statement:
        "Tashbihi ni ulinganisho wa vitu viwili kwa kutumia neno kama, kama vile au mfano wa.",
    },
    {
      kind: "definition",
      title: "Sitiari",
      statement: "Sitiari ni ulinganisho usiotumia neno la kulinganisha.",
    },
  ],
  questions: [
    mc(
      "kis6-tashbihi-1",
      "foundation",
      "Ni sentensi ipi ni tashbihi?",
      [
        "Yeye ni simba",
        "Ana mbio kama duma",
        "Mama ni jua langu",
        "Mwalimu ni mwanga",
      ],
      1,
      "Ina neno kama.",
    ),
    mc(
      "kis6-tashbihi-2",
      "foundation",
      "Ni sentensi ipi ni sitiari?",
      [
        "Ana nguvu kama ndovu",
        "Uso wake ni kama mwezi",
        "Baba ni mlima wangu",
        "Anaimba kama ndege",
      ],
      2,
      "Baba ni mlima wangu haina neno la kulinganisha.",
    ),
    mc(
      "kis6-tashbihi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa maana gani?",
      [
        "Mama ni mkali",
        "Mama ananipa joto na furaha",
        "Mama anaishi jua",
        "Mama hapendi jua",
      ],
      1,
      "Jua huleta joto na mwanga, hivyo mama ni chanzo cha furaha.",
      tashbihiJedwali(true),
    ),
    tx(
      "kis6-tashbihi-4",
      "standard",
      "Katika sentensi “Mwalimu wetu ni nyota ya shule”, tamathali ya usemi ni ipi? Andika tashbihi au sitiari.",
      ["sitiari", "Sitiari"],
      "sitiari",
      "Hakuna kama wala mfano wa, kwa hiyo ni sitiari.",
    ),
    mc(
      "kis6-tashbihi-5",
      "standard",
      "Soma shairi. Mstari wa pili una tamathali gani?",
      ["Sitiari", "Methali", "Kitendawili", "Tashbihi"],
      3,
      "Mstari wa pili una neno kama.",
      passage(
        "poem",
        [
          "Mvua ni baraka kwetu,",
          "Inanyesha kama mto,",
          "Mashamba yote yanafurahi,",
          "Mkulima ni mwenye shukrani.",
        ],
        { title: "Mvua" },
      ),
    ),
    mc(
      "kis6-tashbihi-6",
      "advanced",
      "Ni jozi ipi ina tashbihi na sitiari kwa mpangilio huo?",
      [
        "Yeye ni simba; ana mbio kama duma",
        "Ana mbio kama duma; yeye ni simba",
        "Ana mbio kama duma; uso wake ni kama mwezi",
        "Yeye ni simba; baba ni mlima",
      ],
      1,
      "Ya kwanza ina kama, ya pili haina neno la kulinganisha.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusoma6: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description: "Makisio kutoka vidokezo; kunukuu hoja na ufupisho.",
      concepts: [makisio, ufupisho],
    },
    {
      slug: "kusoma-kwa-mapana",
      title: "Kusoma kwa mapana",
      description: "Wahusika na mandhari; tashbihi na sitiari.",
      concepts: [wahusikaMandhari, tashbihiSitiari],
    },
  ],
};
