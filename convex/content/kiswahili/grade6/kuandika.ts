import type { StrandSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 6, kipengele: Kuandika.
 * Vipengele vidogo: uandishi wa kiuamilifu; insha. */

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
/* 1. Tangazo fupi                                                    */
/* ------------------------------------------------------------------ */

const tangazoMfano = passage(
  "notice",
  [
    "[SHULE YA MSINGI YA MWANGAZA]",
    "SIKU YA MICHEZO",
    "Tarehe: Ijumaa, 14 Machi",
    "Mahali: Uwanja wa shule",
    "Wakati: Saa tatu asubuhi hadi saa nane mchana",
    "Wote mnakaribishwa. Vaeni sare za michezo na mlete chupa ya maji.",
    "Mwalimu Mkuu",
  ],
  { title: "Tangazo la shule" },
);

const tangazoHatua = flow(
  "Kuandika tangazo",
  [
    [
      "Kichwa",
      "Andika kichwa kikubwa kinachosema tangazo linahusu nini, kwa mfano SIKU YA MICHEZO.",
      "eye",
    ],
    ["Taarifa muhimu", "Taja tarehe, mahali na wakati wa tukio.", "timer"],
    [
      "Maelezo mafupi",
      "Eleza nani anakaribishwa na nini wanapaswa kuleta.",
      "people",
    ],
    ["Mwandishi", "Weka jina au cheo cha anayetoa tangazo mwishoni.", "check"],
  ],
  { caption: "Tangazo hubaki fupi na wazi." },
);

const tangazo = makeConcept({
  slug: "k6-tangazo",
  title: "Tangazo fupi",
  summary:
    "Tangazo huwajulisha watu kuhusu tukio au huduma. Jifunze sehemu zake na jinsi ya kuliandika kwa ufupi.",
  lesson: {
    objectives: [
      "Kueleza kusudi la tangazo",
      "Kutaja sehemu muhimu za tangazo",
      "Kuandika tangazo fupi lenye taarifa kamili",
    ],
    explanation: [
      "Tangazo ni ujumbe mfupi unaowajulisha watu kuhusu tukio, huduma au jambo muhimu. Tunaona matangazo shuleni, sokoni, kanisani, msikitini na kwenye redio. Tangazo zuri husomwa haraka na kueleweka mara moja.",
      "Tangazo lina sehemu kuu nne. Kwanza ni kichwa, ambacho huandikwa kwa herufi kubwa. Pili ni taarifa muhimu: nini kitatokea, lini na wapi. Tatu ni maelezo mafupi, kama nani anakaribishwa au nini cha kuleta. Mwisho ni jina au cheo cha anayetoa tangazo.",
      "Lugha ya tangazo ni fupi na ya moja kwa moja. Tunaepuka maneno mengi yasiyo na lazima. Tunaweza kutumia orodha ya mistari mifupi badala ya aya ndefu. Tarehe, saa na mahali lazima viwe sahihi, la sivyo watu watachanganyikiwa.",
      "Mfano: tangazo la Siku ya Michezo lililoko kwenye mchoro hapa chini. Tazama jinsi kichwa kilivyo kikubwa na jinsi taarifa zilivyopangwa mstari kwa mstari. Mwandishi ni Mwalimu Mkuu.",
    ],
    keyFacts: [
      {
        title: "Kusudi",
        statement: "Kuwajulisha watu kuhusu tukio au huduma.",
      },
      {
        title: "Sehemu",
        statement: "Kichwa, taarifa muhimu, maelezo mafupi na mwandishi.",
      },
      {
        title: "Taarifa muhimu",
        statement: "Nini, lini na wapi lazima vitajwe.",
      },
      { title: "Lugha", statement: "Fupi, wazi na ya moja kwa moja." },
    ],
    workedExample: {
      problem: "Andika tangazo fupi la mkutano wa wazazi shuleni.",
      diagram: tangazoMfano,
      steps: [
        "Kichwa: MKUTANO WA WAZAZI.",
        "Taarifa: Jumamosi, saa nne asubuhi, ukumbi wa shule.",
        "Maelezo: Wazazi wote mnaombwa kufika kwa wakati.",
        "Mwandishi: Mwalimu Mkuu.",
      ],
      answer:
        "MKUTANO WA WAZAZI. Jumamosi, saa nne asubuhi, ukumbi wa shule. Wazazi wote mnaombwa kufika kwa wakati. Mwalimu Mkuu.",
    },
    commonMistakes: [
      "Kusahau tarehe, wakati au mahali",
      "Kuandika tangazo refu lenye maneno mengi yasiyo na lazima",
      "Kusahau kuweka jina au cheo cha anayetoa tangazo",
    ],
    realLifeLink:
      "Unaweza kuandika tangazo la mchezo wa mpira darasani, la kupotea kwa kalamu au la mauzo ya keki kwenye sherehe ya shule.",
    diagrams: [tangazoMfano, tangazoHatua],
  },
  principles: [
    {
      kind: "definition",
      title: "Tangazo",
      statement:
        "Tangazo ni ujumbe mfupi unaowajulisha watu kuhusu tukio au huduma.",
    },
    {
      kind: "convention",
      title: "Taarifa kamili",
      statement: "Tangazo zuri hutaja nini, lini, wapi na nani anatoa tangazo.",
    },
  ],
  questions: [
    mq(
      "kis6-tangazo-1",
      "foundation",
      "Kusudi la tangazo ni nini?",
      [
        "Kusimulia hadithi ndefu",
        "Kuwajulisha watu kuhusu jambo",
        "Kuuliza maswali magumu",
        "Kuimba wimbo",
      ],
      1,
      [
        [
          "Tangazo hujulisha watu",
          "Hutoa taarifa fupi kuhusu tukio au huduma.",
        ],
      ],
    ),
    tq(
      "kis6-tangazo-2",
      "foundation",
      "Tangazo huandikwa kwa lugha ya aina gani: ndefu au fupi?",
      ["fupi", "Fupi", "lugha fupi"],
      ["Tangazo ni ujumbe mfupi", "Lugha yake ni fupi na wazi."],
    ),
    mq(
      "kis6-tangazo-3",
      "standard",
      "Soma tangazo. Tukio litafanyika wapi?",
      ["Darasani", "Ukumbini", "Uwanja wa shule", "Sokoni"],
      2,
      [
        [
          "Tangazo linasema Mahali: Uwanja wa shule",
          "Hapo ndipo tukio litafanyika.",
        ],
      ],
      tangazoMfano,
    ),
    mq(
      "kis6-tangazo-4",
      "standard",
      "Kulingana na tangazo, wanafunzi wanapaswa kuleta nini?",
      ["Daftari na kalamu", "Chakula cha mchana", "Chupa ya maji", "Mpira"],
      2,
      [
        [
          "Tangazo linasema walete chupa ya maji",
          "Hii ni sehemu ya maelezo mafupi.",
        ],
      ],
      tangazoMfano,
    ),
    mq(
      "kis6-tangazo-5",
      "standard",
      "Ni sehemu ipi ya tangazo hukosekana katika tangazo hili? “KUUZA KEKI. Njooni wote.”",
      [
        "Kichwa",
        "Mahali, wakati na mwandishi",
        "Herufi kubwa",
        "Neno la kwanza",
      ],
      1,
      [
        [
          "Tangazo halitaji lini, wapi wala nani",
          "Taarifa muhimu na mwandishi hazipo.",
        ],
      ],
    ),
    mq(
      "kis6-tangazo-6",
      "advanced",
      "Ni tangazo lipi ni bora zaidi?",
      [
        "Kuna jambo shuleni, someni.",
        "SIKU YA USAFI. Jumatatu, saa mbili asubuhi, uwanja wa shule. Leteni ufagio. Mwalimu Mkuu.",
        "Siku moja tutafanya usafi kwa muda mrefu na kila mtu atashiriki.",
        "Usafi ni jambo zuri sana kwa afya ya binadamu.",
      ],
      1,
      [
        [
          "Tangazo bora lina kichwa na taarifa kamili",
          "Lina lini, wapi na nini cha kuleta.",
        ],
        ["Lina mwandishi", "Mwalimu Mkuu ametajwa."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Maelekezo na mapishi                                            */
/* ------------------------------------------------------------------ */

const mapishiJedwali = (swali: boolean) =>
  table(
    ["Sehemu", "Maelezo", "Mfano"],
    [
      [
        "Kichwa",
        "Jina la kitu kinachopikwa au kutengenezwa",
        "Jinsi ya kupika chapati",
      ],
      [
        "Mahitaji",
        "Orodha ya vitu vinavyohitajika",
        "unga, maji, chumvi, mafuta",
      ],
      [
        "Hatua",
        "Maagizo yaliyopangwa kwa mpangilio",
        swali ? "?" : "Changanya, kanda, kata, oka",
      ],
      ["Mwisho", "Matokeo au ushauri", "Kula chapati ikiwa moto"],
    ],
    "Sehemu za mapishi",
  );

const mapishiHatua = flow(
  "Kupika uji wa mtama",
  [
    ["Chemsha maji", "Chemsha vikombe vinne vya maji kwenye sufuria.", "flame"],
    [
      "Changanya unga",
      "Changanya unga wa mtama na maji baridi kidogo.",
      "beaker",
    ],
    [
      "Mimina na koroga",
      "Mimina mchanganyiko kwenye maji yanayochemka na koroga.",
      "cog",
    ],
    [
      "Acha uive",
      "Acha uji uive kwa dakika kumi kisha ongeza sukari.",
      "timer",
    ],
  ],
  { caption: "Hatua hufuata mpangilio ili mpishi asikosee." },
);

const maelekezoMapishi = makeConcept({
  slug: "k6-maelekezo-mapishi",
  title: "Kuandika maelekezo na mapishi",
  summary:
    "Maelekezo na mapishi huelezea hatua kwa mpangilio. Jifunze kuandika kichwa, mahitaji na hatua.",
  lesson: {
    objectives: [
      "Kutaja sehemu za mapishi au maelekezo",
      "Kutumia vitenzi vya amri na maneno ya mpangilio",
      "Kuandika mapishi rahisi kwa hatua",
    ],
    explanation: [
      "Mapishi ni maelekezo ya jinsi ya kupika chakula. Maelekezo ni maagizo ya jinsi ya kufanya kazi yoyote, kama kutengeneza kiti au kufika mahali. Aina zote mbili huandikwa kwa mpangilio ili msomaji asikosee.",
      "Maelekezo yana sehemu nne. Kwanza ni kichwa, kwa mfano “Jinsi ya kupika uji”. Pili ni mahitaji: orodha ya vitu vinavyohitajika. Tatu ni hatua, zilizopangwa kwa nambari. Mwisho ni matokeo au ushauri, kama “Kunywa uji ukiwa moto”.",
      "Lugha ya maelekezo hutumia vitenzi vya amri, kama chemsha, changanya, koroga na mimina. Pia hutumia maneno ya mpangilio: kwanza, kisha, halafu, baadaye na mwishowe. Sentensi ni fupi, na kila hatua inasema jambo moja tu.",
      "Mfano ni mapishi ya uji wa mtama kwenye mchoro hapa chini. Kila hatua inaanza na kitenzi cha amri. Mpangilio ukibadilika, uji hautakuwa mzuri. Kwa hiyo, mpangilio ni muhimu sana.",
    ],
    keyFacts: [
      { title: "Sehemu", statement: "Kichwa, mahitaji, hatua na matokeo." },
      {
        title: "Vitenzi vya amri",
        statement: "chemsha, changanya, koroga, mimina.",
      },
      {
        title: "Maneno ya mpangilio",
        statement: "kwanza, kisha, halafu, mwishowe.",
      },
      {
        title: "Hatua",
        statement: "Kila hatua husema jambo moja kwa sentensi fupi.",
      },
    ],
    workedExample: {
      problem: "Andika hatua tatu za kupika chai ya maziwa.",
      diagram: mapishiJedwali(false),
      steps: [
        "Kwanza, chemsha maji na majani ya chai.",
        "Kisha, ongeza maziwa na sukari.",
        "Mwishowe, mimina chai kwenye vikombe.",
      ],
      answer:
        "Kwanza, chemsha maji na majani ya chai. Kisha, ongeza maziwa na sukari. Mwishowe, mimina chai kwenye vikombe.",
    },
    commonMistakes: [
      "Kupanga hatua bila mpangilio sahihi",
      "Kusahau kutaja mahitaji kabla ya hatua",
      "Kuandika hatua ndefu zenye mambo mengi kwa pamoja",
    ],
    realLifeLink:
      "Unapomfundisha rafiki kupika chapati au kufika nyumbani kwako, unatoa maelekezo kwa hatua.",
    diagrams: [mapishiHatua, mapishiJedwali(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Mpangilio",
      statement: "Maelekezo huandikwa kwa hatua kwa mpangilio wa kufanywa.",
    },
    {
      kind: "convention",
      title: "Vitenzi vya amri",
      statement:
        "Kila hatua huanza na kitenzi cha amri, kama chemsha au koroga.",
    },
  ],
  questions: [
    mq(
      "kis6-mapishi-1",
      "foundation",
      "Ni neno lipi ni kitenzi cha amri?",
      ["chakula", "chemsha", "chungu", "chumvi"],
      1,
      [["Chemsha hutoa amri", "Ni kitendo cha kufanya."]],
    ),
    mq(
      "kis6-mapishi-2",
      "foundation",
      "Ni neno lipi la mpangilio linafaa kuanza maelekezo?",
      ["Mwishowe", "Kisha", "Kwanza", "Baadaye"],
      2,
      [["Kwanza huonyesha hatua ya kwanza", "Maelekezo huanza nalo."]],
    ),
    mq(
      "kis6-mapishi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      [
        "Changanya, kanda, kata, oka",
        "Unga na maji",
        "Jinsi ya kupika chapati",
        "Kula chapati ikiwa moto",
      ],
      0,
      [
        [
          "Sehemu ya hatua huonyesha vitendo kwa mpangilio",
          "Changanya, kanda, kata, oka.",
        ],
      ],
      mapishiJedwali(true),
    ),
    mq(
      "kis6-mapishi-4",
      "standard",
      "Mchoro unaonyesha hatua za kupika uji. Hatua ya kwanza ni ipi?",
      ["Acha uive", "Mimina na koroga", "Chemsha maji", "Ongeza sukari"],
      2,
      [["Hatua ya kwanza ni kuchemsha maji", "Zingine hufuata baadaye."]],
      mapishiHatua,
    ),
    mq(
      "kis6-mapishi-5",
      "standard",
      "Panga maneno kwa usahihi kupata hatua ya mapishi. Sentensi sahihi ni ipi?",
      [
        "Maji chemsha kwanza sufuria.",
        "Kwanza, chemsha maji kwenye sufuria.",
        "Kwenye chemsha kwanza maji sufuria.",
        "Sufuria kwanza maji chemsha.",
      ],
      1,
      [
        [
          "Mpangilio sahihi huanza na neno la mpangilio",
          "Kisha kitenzi cha amri na yambwa.",
        ],
      ],
      sentenceSim(["Kwanza,", "chemsha", "maji", "kwenye", "sufuria."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    mq(
      "kis6-mapishi-6",
      "advanced",
      "Ni mapishi yapi yameandikwa vizuri zaidi?",
      [
        "Uji ni chakula kizuri sana kinachopendwa na watu wengi.",
        "Kwanza, chemsha maji. Kisha, changanya unga na maji baridi. Mwishowe, mimina na koroga.",
        "Maji unga uji sukari sufuria.",
        "Mimi nilipika uji jana na nilipenda sana.",
      ],
      1,
      [
        ["Mapishi bora yana maneno ya mpangilio", "Kwanza, kisha, mwishowe."],
        ["Yana vitenzi vya amri", "Chemsha, changanya, mimina."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Insha ya maelezo                                                */
/* ------------------------------------------------------------------ */

const ishaMelezoMfano = passage(
  "prose",
  [
    "Soko la kijijini kwetu liko karibu na mto. Asubuhi, wauzaji hupanga [nyanya] nyekundu, [mboga] za kijani na matunda matamu juu ya meza za mbao.",
    "Harufu ya samaki wa kukaanga na mahindi ya kuchoma hujaa hewani. Sauti za wauzaji huita wateja kwa nguvu. Watoto hukimbia kati ya vikapu.",
  ],
  { title: "Soko letu" },
);

const ishaMelezoHatua = flow(
  "Kuandika insha ya maelezo",
  [
    [
      "Chagua kitu",
      "Chagua mtu, mahali au kitu cha kuelezea, kama soko au rafiki yako.",
      "search",
    ],
    [
      "Tumia milango ya fahamu",
      "Eleza unachokiona, kusikia, kunusa, kuonja na kugusa.",
      "eye",
    ],
    [
      "Panga aya",
      "Andika utangulizi, kisha aya za kuelezea, kisha hitimisho.",
      "layers",
    ],
    ["Soma tena", "Soma ulichoandika na urekebishe makosa.", "check"],
  ],
  { caption: "Hatua nne za kuandika insha ya maelezo." },
);

const ishaMaelezo = makeConcept({
  slug: "k6-insha-maelezo",
  title: "Insha ya maelezo",
  summary:
    "Insha ya maelezo huchora picha ya mtu, mahali au kitu kwa maneno. Jifunze kutumia milango ya fahamu.",
  lesson: {
    objectives: [
      "Kueleza insha ya maelezo ni nini",
      "Kutumia milango ya fahamu kuelezea kitu",
      "Kupanga insha ya maelezo kwa aya",
    ],
    explanation: [
      "Insha ya maelezo ni insha inayomchorea msomaji picha ya mtu, mahali au kitu kwa kutumia maneno. Msomaji anapaswa kuona, kusikia na hata kunusa kile unachoeleza. Mifano ya mada ni “Soko letu”, “Rafiki yangu” na “Shamba la babu”.",
      "Ili kuandika vizuri, tumia milango ya fahamu: kuona, kusikia, kunusa, kuonja na kugusa. Kwa mfano, unapoeleza soko, sema rangi za mboga, sauti za wauzaji na harufu ya samaki. Maelezo kama haya hufanya insha iwe hai.",
      "Insha ina sehemu tatu. Utangulizi hutaja unachokieleza kwa ufupi. Kiini kina aya mbili au tatu zinazoeleza kwa undani. Hitimisho huonyesha hisia zako kuhusu kitu hicho. Kila aya huzungumzia jambo moja.",
      "Tumia vivumishi na vielezi vizuri, kama “nyanya nyekundu” au “wanakimbia haraka”. Epuka kurudia neno moja mara nyingi. Soma insha yako tena ili kurekebisha makosa ya tahajia na uakifishaji.",
    ],
    keyFacts: [
      {
        title: "Insha ya maelezo",
        statement: "Humchorea msomaji picha ya mtu, mahali au kitu.",
      },
      {
        title: "Milango ya fahamu",
        statement: "Kuona, kusikia, kunusa, kuonja na kugusa.",
      },
      { title: "Muundo", statement: "Utangulizi, kiini na hitimisho." },
      {
        title: "Lugha",
        statement: "Vivumishi na vielezi vingi vinavyoeleza kwa picha.",
      },
    ],
    workedExample: {
      problem:
        "Andika sentensi mbili za kuelezea shamba la babu kwa kutumia milango ya fahamu.",
      diagram: ishaMelezoHatua,
      steps: [
        "Kuona: Shamba la babu lina mahindi marefu ya kijani.",
        "Kunusa na kusikia: Harufu ya udongo wa mvua hujaa hewani na ndege huimba juu ya miti.",
      ],
      answer:
        "Shamba la babu lina mahindi marefu ya kijani. Harufu ya udongo wa mvua hujaa hewani na ndege huimba juu ya miti.",
    },
    commonMistakes: [
      "Kusimulia matukio badala ya kuelezea sura na hali",
      "Kutumia maneno machache yasiyo na picha, kama “zuri” kila mahali",
      "Kuchanganya mambo mengi katika aya moja",
    ],
    realLifeLink:
      "Unaweza kumweleza rafiki mahali ulipoenda likizoni au mtu uliyemwona ili aweze kumwona akilini mwake.",
    diagrams: [
      ishaMelezoMfano,
      ishaMelezoHatua,
      img(
        LANG_IMG.market,
        "Soko lenye watu wengi",
        "Soko lenye rangi, sauti na harufu nyingi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya maelezo",
      statement:
        "Insha ya maelezo humchorea msomaji picha ya mtu, mahali au kitu kwa maneno.",
    },
    {
      kind: "convention",
      title: "Milango ya fahamu",
      statement:
        "Insha ya maelezo hutumia kuona, kusikia, kunusa, kuonja na kugusa.",
    },
  ],
  questions: [
    mq(
      "kis6-maelezo-1",
      "foundation",
      "Insha ya maelezo hufanya nini?",
      [
        "Husimulia matukio ya siku nyingi",
        "Humchorea msomaji picha ya kitu kwa maneno",
        "Hutoa amri",
        "Huomba msaada",
      ],
      1,
      [
        [
          "Insha ya maelezo huchora picha",
          "Hutumia maneno kuonyesha sura na hali.",
        ],
      ],
    ),
    mq(
      "kis6-maelezo-2",
      "foundation",
      "Ni mlango upi wa fahamu unahusu harufu?",
      ["Kuona", "Kusikia", "Kunusa", "Kugusa"],
      2,
      [["Harufu hunusiwa", "Mlango huo ni kunusa."]],
    ),
    mq(
      "kis6-maelezo-3",
      "standard",
      "Soma kifungu. Ni mlango upi wa fahamu unaotumika katika “nyanya nyekundu”?",
      ["Kuona", "Kuonja", "Kusikia", "Kugusa"],
      0,
      [["Rangi huonekana", "Mlango ni kuona."]],
      ishaMelezoMfano,
    ),
    mq(
      "kis6-maelezo-4",
      "standard",
      "Katika kifungu, “Sauti za wauzaji huita wateja kwa nguvu” inatumia mlango gani wa fahamu?",
      ["Kunusa", "Kusikia", "Kuona", "Kuonja"],
      1,
      [["Sauti husikika", "Mlango ni kusikia."]],
      ishaMelezoMfano,
    ),
    mq(
      "kis6-maelezo-5",
      "standard",
      "Ni sehemu ipi ya insha huonyesha hisia zako kuhusu kitu ulichokieleza?",
      ["Utangulizi", "Kiini", "Hitimisho", "Kichwa"],
      2,
      [["Hitimisho ndilo la mwisho", "Hapo ndipo tunaonyesha hisia."]],
      ishaMelezoHatua,
    ),
    mq(
      "kis6-maelezo-6",
      "advanced",
      "Ni sentensi ipi ni ya maelezo bora zaidi?",
      [
        "Soko ni zuri.",
        "Nilikwenda sokoni jana.",
        "Nyanya nyekundu zilipangwa juu ya meza na harufu ya samaki wa kukaanga ilijaa hewani.",
        "Soko liko mbali.",
      ],
      2,
      [
        ["Sentensi bora ina picha ya kuona", "Nyanya nyekundu huonekana."],
        ["Ina picha ya kunusa", "Harufu ya samaki."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Insha yenye mazungumzo                                          */
/* ------------------------------------------------------------------ */

const mazungumzoMfano = passage(
  "prose",
  [
    "Jioni moja, Wanjiru alirudi nyumbani akiwa na furaha. “Mama, nimepata alama kumi katika hesabu!” alisema kwa sauti ya juu.",
    "Mama alitabasamu. “Hongera, mwanangu,” alijibu. “Umefanya bidii.”",
    "Wanjiru aliuliza, “Je, ninaweza kucheza sasa?”",
    "“Ndiyo, lakini umalize kazi ya nyumbani kwanza,” mama alisema.",
  ],
  { title: "Habari njema" },
);

const mazungumzoDhana = table(
  ["Sheria", "Mfano"],
  [
    ["Alama za usemi huzunguka maneno ya msemaji", "“Mama, nimefika!”"],
    [
      "Mtu mpya anapozungumza, anza mstari mpya",
      "Mama: Karibu. / Wanjiru: Asante.",
    ],
    [
      "Koma au alama nyingine hukaa ndani ya alama za usemi",
      "“Njoo hapa,” alisema baba.",
    ],
    ["Eleza anayezungumza", "alisema Wanjiru, alijibu mama"],
  ],
  "Kuandika mazungumzo katika insha",
);

const ishaMazungumzo = makeConcept({
  slug: "k6-insha-mazungumzo",
  title: "Insha yenye mazungumzo",
  summary:
    "Mazungumzo hufanya hadithi iwe hai. Jifunze kutumia alama za usemi na kuonyesha msemaji.",
  lesson: {
    objectives: [
      "Kueleza kwa nini mazungumzo hutumika katika insha",
      "Kutumia alama za usemi na koma kwa usahihi",
      "Kuandika insha fupi yenye mazungumzo",
    ],
    explanation: [
      "Mazungumzo katika insha ni maneno ambayo wahusika wanasema wao wenyewe. Yanafanya hadithi iwe hai na yanamwonyesha msomaji tabia ya wahusika. Mfano, mtoto mwenye furaha huongea kwa sauti ya juu, na mama mpole huongea kwa upole.",
      "Maneno ya msemaji huandikwa ndani ya alama za usemi: “ ”. Baada ya maneno yake, tunaweka koma kabla ya kufunga alama za usemi, kisha tunataja msemaji. Mfano: “Nimefika,” alisema Wanjiru. Kama ni swali, tunatumia alama ya kuuliza: “Utacheza?” aliuliza mama.",
      "Msemaji mpya anapoanza kuzungumza, tunaanza mstari mpya. Hii humsaidia msomaji kujua nani anazungumza. Tunatumia vitenzi mbalimbali vya kusema, kama alisema, aliuliza, alijibu na alicheka, ili tusirudie neno moja tu.",
      "Mazungumzo yasiwe marefu mno. Yatumike kuonyesha jambo muhimu katika hadithi. Katikati ya mazungumzo, ongeza maelezo mafupi ya kitendo, kama “Mama alitabasamu”. Hii hufanya insha iwe na uwiano mzuri wa mazungumzo na masimulizi.",
    ],
    keyFacts: [
      {
        title: "Alama za usemi",
        statement: "“ ” huzunguka maneno ya msemaji.",
      },
      {
        title: "Koma",
        statement: "Huja kabla ya kufunga alama za usemi: “Njoo,” alisema.",
      },
      {
        title: "Mstari mpya",
        statement: "Kila msemaji mpya huanza mstari mpya.",
      },
      {
        title: "Vitenzi vya kusema",
        statement: "alisema, aliuliza, alijibu, alicheka.",
      },
    ],
    workedExample: {
      problem:
        "Andika mazungumzo mafupi kati ya Otieno na mwalimu kuhusu kitabu.",
      diagram: mazungumzoDhana,
      steps: [
        "Otieno anaongea kwanza: “Mwalimu, naweza kuazima kitabu?” aliuliza Otieno.",
        "Mwalimu anajibu kwa mstari mpya: “Ndiyo, kirudishe kesho,” alijibu mwalimu.",
      ],
      answer:
        "“Mwalimu, naweza kuazima kitabu?” aliuliza Otieno. “Ndiyo, kirudishe kesho,” alijibu mwalimu.",
    },
    commonMistakes: [
      "Kusahau alama za usemi karibu na maneno ya msemaji",
      "Kuandika wasemaji wawili katika mstari mmoja",
      "Kurudia “alisema” kila mara badala ya kutumia vitenzi tofauti",
    ],
    realLifeLink:
      "Katika hadithi za vitabu na magazeti, mazungumzo huwafanya wahusika waonekane halisi. Unaweza kuyatumia katika insha zako za shuleni.",
    diagrams: [
      mazungumzoMfano,
      mazungumzoDhana,
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Hadithi zenye mazungumzo huvutia wasomaji.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Alama za usemi",
      statement: "Maneno ya msemaji huandikwa ndani ya alama za usemi.",
    },
    {
      kind: "convention",
      title: "Msemaji mpya",
      statement: "Msemaji mpya anapoanza kuzungumza, mstari mpya huanza.",
    },
  ],
  questions: [
    mq(
      "kis6-mazungumzo-1",
      "foundation",
      "Maneno ya msemaji huandikwa ndani ya nini?",
      ["Mabano ( )", "Alama za usemi “ ”", "Mkato -", "Nukta tu"],
      1,
      [
        [
          "Usemi huandikwa kwa alama za usemi",
          "Alama hizo huzunguka maneno ya msemaji.",
        ],
      ],
    ),
    mq(
      "kis6-mazungumzo-2",
      "foundation",
      "Msemaji mpya anapoanza kuzungumza, tunafanya nini?",
      [
        "Tunaendelea mstari huohuo",
        "Tunaanza mstari mpya",
        "Tunaacha mazungumzo",
        "Tunafuta alama zote",
      ],
      1,
      [["Msemaji mpya huanza mstari mpya", "Hii humsaidia msomaji."]],
    ),
    mq(
      "kis6-mazungumzo-3",
      "standard",
      "Soma hadithi. Nani alipata alama kumi katika hesabu?",
      ["Mama", "Wanjiru", "Baba", "Mwalimu"],
      1,
      [
        [
          "Wanjiru alisema nimepata alama kumi",
          "Yeye ndiye aliyepata alama hizo.",
        ],
      ],
      mazungumzoMfano,
    ),
    mq(
      "kis6-mazungumzo-4",
      "standard",
      "Ni sentensi ipi imeandikwa kwa usahihi?",
      [
        "“Nimefika” alisema Juma.",
        "“Nimefika,” alisema Juma.",
        "Nimefika, alisema Juma.",
        "“Nimefika, alisema Juma”.",
      ],
      1,
      [["Koma hukaa ndani ya alama za usemi", "Kisha msemaji hutajwa."]],
    ),
    mq(
      "kis6-mazungumzo-5",
      "standard",
      "Katika hadithi ya Wanjiru, ni neno lipi linalotumika kuonyesha swali?",
      ["alisema", "alijibu", "aliuliza", "alitabasamu"],
      2,
      [
        [
          "Wanjiru aliuliza ninaweza kucheza?",
          "Kitenzi cha swali ni aliuliza.",
        ],
      ],
      mazungumzoMfano,
    ),
    mq(
      "kis6-mazungumzo-6",
      "advanced",
      "Ni maandishi yapi yameandikwa vizuri zaidi?",
      [
        "“Habari za asubuhi, mwalimu,” alisema Atieno. “Nzuri, karibu darasani,” alijibu mwalimu.",
        "Habari za asubuhi mwalimu alisema Atieno nzuri karibu darasani alijibu mwalimu.",
        "“Habari za asubuhi, mwalimu, alisema Atieno. Nzuri, karibu darasani, alijibu mwalimu.”",
        "Atieno alisema habari za asubuhi mwalimu. Mwalimu alijibu nzuri karibu.",
      ],
      0,
      [
        [
          "Alama za usemi na koma ziko sahihi",
          "Maneno ya wasemaji wawili yametengwa.",
        ],
        ["Wasemaji wametajwa kwa vitenzi tofauti", "alisema na alijibu."],
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kuandika6: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "uandishi-wa-kiuamilifu",
      title: "Uandishi wa kiuamilifu",
      description: "Tangazo fupi na kuandika maelekezo na mapishi.",
      concepts: [tangazo, maelekezoMapishi],
    },
    {
      slug: "insha",
      title: "Insha",
      description: "Insha ya maelezo na insha yenye mazungumzo.",
      concepts: [ishaMaelezo, ishaMazungumzo],
    },
  ],
};
