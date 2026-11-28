import type { StrandSeed } from "../../types.ts";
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

/* KICD Kiswahili Gredi 10, kipengele: Kusoma.
 * Vipengele vidogo: kusoma kwa ufahamu; kusoma kwa kina. Vifungu vyote ni asilia. */

/* ------------------------------------------------------------------ */
/* 1. Ufahamu: kutathmini hoja                                        */
/* ------------------------------------------------------------------ */

const kifunguSimu = passage(
  "prose",
  [
    "Katika miaka ya hivi karibuni, matumizi ya simu za mkononi miongoni mwa vijana wa shule za upili nchini yameongezeka kwa kasi. Wazazi wengi huwanunulia watoto wao simu kwa nia ya kuwawezesha kuwasiliana wanapokuwa safarini. Hata hivyo, uchunguzi uliofanywa katika shule moja ya kaunti ya Kakamega ulibaini kuwa wanafunzi wanaotumia simu zaidi ya saa tatu kila siku walipata alama za chini kuliko wenzao.",
    "Baadhi ya watu hudai kwamba simu ni kitu kibaya kabisa na kinapaswa kupigwa marufuku. Madai haya hayana msingi kamili. Simu hizohizo hutumiwa na wanafunzi wengine kusoma vitabu vya kielektroniki, kutafuta maana ya maneno na kujiunga na vikundi vya masomo. Tatizo si simu yenyewe, bali jinsi inavyotumiwa.",
    "Suluhisho la busara ni kuweka masharti. Shule zinaweza kuwaruhusu wanafunzi kutumia simu katika maktaba chini ya uangalizi, na wazazi wanaweza kuweka muda maalum wa matumizi nyumbani. Vijana wanapofundishwa kujidhibiti, [wanajifunza] stadi muhimu ya maisha.",
  ],
  { title: "Simu na masomo ya vijana" },
);

const ainaZaHojaJedwali = (swali: boolean) =>
  table(
    ["Kipengele", "Maana", "Mfano kutoka kifungu"],
    [
      [
        "Ukweli",
        "Jambo linalothibitishwa kwa ushahidi",
        "Wanafunzi wanaotumia simu zaidi ya saa tatu walipata alama za chini",
      ],
      [
        "Maoni",
        "Mtazamo wa mtu usioweza kupimwa moja kwa moja",
        "Suluhisho la busara ni kuweka masharti",
      ],
      [
        swali ? "?" : "Jumla ya haraka",
        "Dai la kupindukia lisilo na ushahidi wa kutosha",
        "Simu ni kitu kibaya kabisa",
      ],
      [
        "Hitimisho",
        "Uamuzi wa mwandishi unaotokana na hoja",
        "Tatizo si simu, bali jinsi inavyotumiwa",
      ],
    ],
    "Kutofautisha ukweli, maoni na hoja dhaifu",
  );

const hatuaZaTathmini = flow(
  "Hatua za kutathmini hoja katika kifungu",
  [
    [
      "Tambua mada na dai",
      "Soma kifungu chote na utaje msimamo mkuu wa mwandishi kwa sentensi moja.",
      "search",
    ],
    [
      "Tafuta ushahidi",
      "Weka alama ya takwimu, mifano na matukio yanayounga dai.",
      "scale",
    ],
    [
      "Tofautisha ukweli na maoni",
      "Ukweli unaweza kuthibitishwa; maoni huonyesha mtazamo wa mtu.",
      "check",
    ],
    [
      "Chunguza lugha na upendeleo",
      "Tazama maneno makali kama kabisa na daima yanayoonyesha upendeleo.",
      "warning",
    ],
    [
      "Toa uamuzi wako",
      "Eleza kama hoja ina nguvu au la na kwa sababu gani.",
      "bulb",
    ],
  ],
  { caption: "Hatua tano za kutathmini hoja." },
);

const ufahamuTathmini = makeConcept({
  slug: "k10-ufahamu-tathmini",
  title: "Ufahamu: kutathmini hoja",
  summary:
    "Kutathmini hoja ni kupima kama maelezo ya mwandishi yana ushahidi, ukweli na mantiki. Ni stadi muhimu ya ufahamu wa KCSE.",
  lesson: {
    objectives: [
      "Kutambua dai kuu na ushahidi katika kifungu",
      "Kutofautisha ukweli, maoni na jumla ya haraka",
      "Kutathmini nguvu ya hoja na kujibu maswali ya ufahamu kwa hoja",
    ],
    explanation: [
      "Ufahamu wa kifungu hauishii kwenye kuelewa maneno; unahusu pia kupima hoja za mwandishi. Mwandishi hutoa dai, kisha huunga mkono kwa ushahidi kama takwimu, mifano na maoni ya wataalamu. Msomaji makini hujiuliza: Mwandishi anasema nini? Anathibitishaje? Je, ushahidi unatosha?",
      "Ukweli ni jambo linaloweza kuthibitishwa, kwa mfano uchunguzi wa Kakamega ulioonyesha tofauti ya alama. Maoni ni mtazamo wa mtu, kama Suluhisho la busara ni kuweka masharti. Maoni si mabaya, lakini yanapaswa kuungwa mkono na sababu. Jumla ya haraka ni dai kubwa kupita ushahidi, kwa mfano Simu ni kitu kibaya kabisa, ambalo hupuuza matumizi mazuri ya simu.",
      "Mwandishi huweza kuwa na upendeleo, yaani kusimamia upande mmoja bila kuzingatia upande mwingine. Dalili za upendeleo ni maneno makali kama kabisa, daima, hakuna, kila mtu, na kuacha kutaja upande wa pili. Mwandishi mzuri hukiri pande zote, kama kifungu cha simu kinavyokubali kwamba simu zina faida na hasara.",
      "Katika mtihani, maswali ya kutathmini hutaka uonyeshe msimamo na kuuthibitisha kwa maneno ya kifungu. Unapojibu, anza na jibu la moja kwa moja, kisha toa ushahidi kutoka kifungu kwa maneno yako mwenyewe. Epuka kunakili sentensi nzima bila kuieleza.",
    ],
    keyFacts: [
      { title: "Dai", statement: "Msimamo mkuu wa mwandishi kuhusu mada." },
      {
        title: "Ukweli",
        statement: "Jambo linaloweza kuthibitishwa kwa ushahidi.",
      },
      {
        title: "Jumla ya haraka",
        statement:
          "Dai la kupindukia lisilo na ushahidi wa kutosha, mara nyingi lenye maneno kama kabisa na daima.",
      },
      {
        title: "Upendeleo",
        statement: "Kusimamia upande mmoja bila kuzingatia upande mwingine.",
      },
    ],
    workedExample: {
      problem:
        "Kwa kutumia kifungu cha simu na masomo, tathmini kama dai Simu ni kitu kibaya kabisa lina nguvu.",
      diagram: kifunguSimu,
      steps: [
        "Dai linatumia neno kabisa, ambalo ni dalili ya jumla ya haraka.",
        "Kifungu chenyewe kinaonyesha wanafunzi wengine hutumia simu kusoma na kutafuta maana ya maneno, kwa hiyo dai hilo halina msingi kamili.",
        "Mwandishi anahitimisha kwamba tatizo ni jinsi simu inavyotumiwa, si simu yenyewe.",
      ],
      answer:
        "Dai halina nguvu kwa sababu ni jumla ya haraka; kifungu kinaonyesha faida za simu na kwamba tatizo ni matumizi.",
    },
    commonMistakes: [
      "Kunakili sentensi za kifungu bila kujibu swali la tathmini kwa maneno yako",
      "Kuchukulia kila sentensi kuwa ukweli bila kutofautisha na maoni",
      "Kusahau kutoa ushahidi kutoka kifungu unaposema hoja ina nguvu au ni dhaifu",
    ],
    realLifeLink:
      "Unaposoma habari za gazeti, ujumbe wa mitandao au matangazo ya kisiasa, stadi ya kutathmini hoja hukusaidia kutofautisha ukweli na propaganda.",
    diagrams: [hatuaZaTathmini, ainaZaHojaJedwali(false), kifunguSimu],
  },
  principles: [
    {
      kind: "definition",
      title: "Hoja",
      statement: "Hoja ni dai linaloungwa mkono na ushahidi na sababu.",
    },
    {
      kind: "convention",
      title: "Kujibu ufahamu",
      statement:
        "Jibu la tathmini hutoa msimamo na kuuthibitisha kwa ushahidi wa kifungu kwa maneno yako mwenyewe.",
    },
  ],
  questions: [
    vq({
      key: "kis10-tathmini-1",
      difficulty: "foundation",
      prompt: "Ni ipi kati ya hizi ni ukweli unaoweza kuthibitishwa?",
      answer: mcq(
        [
          "Shule yetu ndiyo bora kuliko zote duniani.",
          "Wanafunzi 40 walifanya mtihani wa Kiswahili jana.",
          "Ugali ni chakula kitamu kuliko vyote.",
          "Masomo ya jioni ni mabaya.",
        ],
        1,
      ),
      finalAnswer: "Wanafunzi 40 walifanya mtihani wa Kiswahili jana.",
      steps: [
        s(
          "Idadi ya wanafunzi inaweza kuthibitishwa",
          "Mengine ni maoni.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tathmini-2",
      difficulty: "foundation",
      prompt:
        "Neno gani katika sentensi hii ni dalili ya jumla ya haraka: Wanafunzi wote wavivu daima?",
      answer: text(["daima", "wote", "wote na daima", "wote, daima"]),
      finalAnswer: "daima (na wote)",
      steps: [
        s(
          "Maneno wote na daima hayana ushahidi",
          "Ni dalili za dai la kupindukia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tathmini-3",
      difficulty: "standard",
      prompt:
        "Soma kifungu. Ni ushahidi upi mwandishi ametoa kuunga mkono dai kwamba matumizi mengi ya simu hudhuru masomo?",
      diagram: kifunguSimu,
      answer: mcq(
        [
          "Wazazi huwanunulia watoto simu.",
          "Wanafunzi wa Kakamega waliotumia simu zaidi ya saa tatu walipata alama za chini.",
          "Maktaba huwa na vitabu vingi.",
          "Simu zinaweza kupigwa marufuku.",
        ],
        1,
      ),
      finalAnswer:
        "Wanafunzi wa Kakamega waliotumia simu zaidi ya saa tatu walipata alama za chini.",
      steps: [
        s(
          "Uchunguzi wa Kakamega ni ushahidi wa takwimu",
          "Unaunga mkono dai kuhusu madhara ya simu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tathmini-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: ainaZaHojaJedwali(true),
      answer: mcq(["Ushahidi", "Jumla ya haraka", "Sababu", "Ukweli"], 1),
      finalAnswer: "Jumla ya haraka",
      steps: [
        s(
          "Maelezo ni dai la kupindukia lisilo na ushahidi wa kutosha",
          "Hiyo ni jumla ya haraka.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tathmini-5",
      difficulty: "standard",
      prompt:
        "Kwa mujibu wa kifungu, mwandishi anaonyesha msimamo upi kuhusu simu?",
      diagram: kifunguSimu,
      answer: mcq(
        [
          "Simu zipigwe marufuku kabisa.",
          "Simu hazina madhara yoyote.",
          "Simu zina faida na hasara, na matumizi yawekewe masharti.",
          "Wanafunzi wote wanunuliwe simu.",
        ],
        2,
      ),
      finalAnswer: "Simu zina faida na hasara, na matumizi yawekewe masharti.",
      steps: [
        s(
          "Mwandishi anakubali faida na hasara",
          "Anapendekeza masharti ya matumizi katika aya ya mwisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tathmini-6",
      difficulty: "advanced",
      prompt:
        "Mwandishi wa kifungu ana upendeleo? Chagua jibu lenye sababu sahihi.",
      diagram: kifunguSimu,
      answer: mcq(
        [
          "Ndiyo, kwa sababu anakataa simu kabisa.",
          "Hapana, kwa sababu anakubali faida na hasara za simu na anatoa suluhisho la usawa.",
          "Ndiyo, kwa sababu anataja Kakamega.",
          "Hapana, kwa sababu hajatoa dai lolote.",
        ],
        1,
      ),
      finalAnswer:
        "Hapana, kwa sababu anakubali faida na hasara za simu na anatoa suluhisho la usawa.",
      steps: [
        s(
          "Upendeleo humaanisha kusimamia upande mmoja pekee",
          "Mwandishi anazingatia pande zote mbili.",
          "M1",
        ),
        s("Anatoa suluhisho la masharti", "Hilo linaonyesha usawa.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ufupisho kwa mtindo wa KCSE                                     */
/* ------------------------------------------------------------------ */

const kifunguUfupisho = passage(
  "prose",
  [
    "Mto Nzoia umekuwa tegemeo la wakulima wa Busia kwa miaka mingi. Wakulima huchota maji yake kumwagilia mashamba ya mboga wakati wa kiangazi, na wavuvi hupata samaki wanaowauza sokoni. Hata hivyo, mto huu uko hatarini. Wafanyabiashara wa mchanga huchimba kingo zake bila utaratibu, na hivyo kusababisha mmomonyoko wa udongo.",
    "Zaidi ya hayo, wakazi wengine hutupa taka za plastiki mtoni, na maji yake yamekuwa machafu. Matokeo yake ni kwamba samaki wamepungua na magonjwa ya tumbo yameongezeka kijijini. Serikali ya kaunti imeanzisha mpango wa kupanda miti kando ya mto, na vijana wameunda kikundi cha kusafisha mto kila Jumamosi. Iwapo juhudi hizi zitaungwa mkono na wote, Mto Nzoia utaendelea kuwanufaisha wananchi.",
  ],
  { title: "Mto Nzoia" },
);

const hatuaZaUfupisho = flow(
  "Hatua za kuandika ufupisho",
  [
    [
      "Soma kifungu mara mbili",
      "Soma haraka kupata wazo kuu, kisha soma tena polepole ukitafuta hoja muhimu.",
      "eye",
    ],
    [
      "Pigia mstari hoja kuu",
      "Chagua hoja zinazojibu swali la ufupisho, ukiacha mifano na maelezo ya ziada.",
      "check",
    ],
    [
      "Orodhesha hoja kwa maneno yako",
      "Andika kila hoja kwa lugha yako, kwa ufupi, bila kunakili sentensi nzima.",
      "bulb",
    ],
    [
      "Unganisha kwa sentensi kamili",
      "Tumia viunganishi kama aidha, kwa hiyo na hata hivyo kuunda aya moja inayosomeka vizuri.",
      "layers",
    ],
    [
      "Hesabu maneno na hakiki",
      "Hakikisha uko ndani ya idadi ya maneno, na kwamba hakuna kosa la sarufi au tahajia.",
      "ruler",
    ],
  ],
  {
    caption:
      "Ufupisho hubaki na hoja kuu, huacha mifano, na hutumia maneno yako.",
  },
);

const ufupishoNini = (swali: boolean) =>
  table(
    ["Weka katika ufupisho", "Acha katika ufupisho"],
    [
      ["Hoja kuu na matokeo", "Mifano ya ziada na maelezo marefu"],
      ["Sababu muhimu", swali ? "?" : "Maneno ya mapambo na methali"],
      ["Hitimisho la mwandishi", "Nukuu za moja kwa moja zisizo za lazima"],
    ],
    "Cha kuweka na cha kuacha",
  );

const ufupisho = makeConcept({
  slug: "k10-ufupisho",
  title: "Ufupisho kwa mtindo wa KCSE",
  summary:
    "Ufupisho ni kuandika hoja kuu za kifungu kwa maneno machache bila kupoteza maana. Hutumia maneno yako mwenyewe na idadi maalum ya maneno.",
  lesson: {
    objectives: [
      "Kueleza ufupisho ni nini na kanuni zake",
      "Kuchagua hoja kuu na kuacha mifano na maelezo ya ziada",
      "Kuandika ufupisho katika aya moja yenye sentensi kamili na idadi sahihi ya maneno",
    ],
    explanation: [
      "Ufupisho ni muhtasari wa kifungu unaobeba hoja kuu tu, ukiwa mfupi kuliko kifungu cha awali. Katika KCSE, swali la ufupisho hutaka uandike hoja fulani, kwa mfano sababu za uchafuzi wa mto, kwa idadi ya maneno iliyoainishwa, kama maneno hamsini hadi sitini.",
      "Kanuni kuu ni tano. Kwanza, tumia maneno yako mwenyewe na usinakili sentensi. Pili, jumuisha hoja muhimu pekee na uache mifano, methali na maneno ya mapambo. Tatu, andika katika wakati ule ule wa kifungu, bila kuongeza maoni yako. Nne, andika katika aya moja yenye sentensi kamili. Tano, zingatia idadi ya maneno, kwani kupita au kupungua kunakosesha alama.",
      "Katika kifungu cha Mto Nzoia, swali laweza kuwa: Eleza matatizo yanayoukabili mto. Hoja ni uchimbaji holela wa mchanga unaosababisha mmomonyoko, na utupaji wa taka za plastiki unaochafua maji. Matokeo (samaki kupungua na magonjwa) ni hoja pia kama swali linataka athari. Mpango wa kupanda miti si jibu la swali hilo.",
      "Unapounganisha hoja, tumia viunganishi: aidha, zaidi ya hayo, kwa hiyo, hivyo. Hesabu maneno kwa kuhesabu kila neno linalojitegemea. Hakiki sarufi na tahajia mwishoni, kwani makosa hupunguza alama za lugha hata kama hoja ni sahihi.",
    ],
    keyFacts: [
      {
        title: "Ufupisho",
        statement:
          "Muhtasari wa hoja kuu za kifungu kwa maneno machache na kwa lugha yako.",
      },
      {
        title: "Cha kuacha",
        statement: "Mifano, methali, mapambo na nukuu zisizo za lazima.",
      },
      {
        title: "Muundo",
        statement: "Aya moja yenye sentensi kamili na viunganishi.",
      },
      {
        title: "Idadi ya maneno",
        statement: "Hakikisha uko ndani ya idadi iliyotolewa na swali.",
      },
    ],
    workedExample: {
      problem:
        "Kwa kutumia kifungu cha Mto Nzoia, andika kwa sentensi moja matatizo mawili yanayoukabili mto.",
      diagram: kifunguUfupisho,
      steps: [
        "Tafuta hoja zinazojibu swali: uchimbaji holela wa mchanga na utupaji wa taka za plastiki.",
        "Andika kila hoja kwa maneno yako: uchimbaji holela wa mchanga husababisha mmomonyoko; taka za plastiki huchafua maji.",
        "Unganisha hoja hizo mbili kwa kiunganishi kama aidha au na, kuunda sentensi moja kamili.",
      ],
      answer:
        "Mto Nzoia unakabiliwa na uchimbaji holela wa mchanga unaosababisha mmomonyoko, na utupaji wa taka za plastiki unaochafua maji.",
    },
    commonMistakes: [
      "Kunakili sentensi za kifungu kama zilivyo badala ya kutumia maneno yako",
      "Kuingiza mifano na mapambo yasiyo ya lazima",
      "Kupita idadi ya maneno inayotakiwa au kuandika kwa vipengele vya orodha badala ya aya",
    ],
    realLifeLink:
      "Kuandika muhtasari wa habari, ripoti fupi au maelezo ya darasa kwa rafiki aliyeumwa hutumia stadi ya ufupisho.",
    diagrams: [hatuaZaUfupisho, ufupishoNini(false), kifunguUfupisho],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufupisho",
      statement:
        "Ufupisho ni muhtasari wa hoja kuu za kifungu kwa maneno machache na kwa lugha ya mwandishi wa ufupisho.",
    },
    {
      kind: "convention",
      title: "Idadi ya maneno",
      statement:
        "Ufupisho huandikwa katika aya moja ndani ya idadi ya maneno iliyotolewa.",
    },
  ],
  questions: [
    vq({
      key: "kis10-ufupisho-1",
      difficulty: "foundation",
      prompt: "Ufupisho unapaswa kuandikwa kwa maneno ya nani?",
      answer: mcq(
        [
          "Ya mwandishi wa kifungu kikamilifu",
          "Ya msomaji mwenyewe",
          "Ya mwalimu",
          "Ya rafiki",
        ],
        1,
      ),
      finalAnswer: "Ya msomaji mwenyewe",
      steps: [
        s(
          "Kanuni ya kwanza ni kutumia maneno yako",
          "Usinakili sentensi za kifungu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ufupisho-2",
      difficulty: "foundation",
      prompt:
        "Katika ufupisho, tunapaswa kuacha nini: hoja kuu au mifano ya ziada?",
      answer: text([
        "mifano ya ziada",
        "mifano",
        "Mifano ya ziada",
        "mifano ya ziada.",
      ]),
      finalAnswer: "Mifano ya ziada",
      steps: [
        s("Ufupisho hubaki na hoja kuu", "Mifano ya ziada huachwa.", "B1"),
      ],
    }),
    vq({
      key: "kis10-ufupisho-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: ufupishoNini(true),
      answer: mcq(
        [
          "Hoja kuu",
          "Maneno ya mapambo na methali",
          "Matokeo ya hoja",
          "Sababu muhimu",
        ],
        1,
      ),
      finalAnswer: "Maneno ya mapambo na methali",
      steps: [
        s(
          "Safu ya pili ni ya mambo ya kuacha",
          "Mapambo na methali huachwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ufupisho-4",
      difficulty: "standard",
      prompt:
        "Soma kifungu cha Mto Nzoia. Ni jibu lipi linaeleza kwa usahihi sababu mbili za uchafuzi wa mto?",
      diagram: kifunguUfupisho,
      answer: mcq(
        [
          "Kupanda miti na kusafisha mto kila Jumamosi",
          "Utupaji wa taka za plastiki na uchimbaji holela wa mchanga",
          "Kuvua samaki na kumwagilia mashamba",
          "Mpango wa serikali ya kaunti",
        ],
        1,
      ),
      finalAnswer: "Utupaji wa taka za plastiki na uchimbaji holela wa mchanga",
      steps: [
        s(
          "Kifungu kinataja uchimbaji wa mchanga na taka za plastiki",
          "Hizo ndizo sababu za uchafuzi na uharibifu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ufupisho-5",
      difficulty: "standard",
      prompt:
        "Ni ufupisho upi bora zaidi wa aya ya kwanza ya kifungu cha Mto Nzoia?",
      diagram: kifunguUfupisho,
      answer: mcq(
        [
          "Mto Nzoia ni mto mkubwa sana ambao wakulima huchota maji yake na wavuvi hupata samaki, lakini wafanyabiashara wa mchanga huchimba kingo zake.",
          "Mto Nzoia huwanufaisha wakulima na wavuvi lakini uchimbaji holela wa mchanga unaharibu kingo zake.",
          "Wavuvi wa Busia wanauza samaki sokoni kila siku.",
          "Mto Nzoia upo Busia.",
        ],
        1,
      ),
      finalAnswer:
        "Mto Nzoia huwanufaisha wakulima na wavuvi lakini uchimbaji holela wa mchanga unaharibu kingo zake.",
      steps: [
        s(
          "Ufupisho bora ni mfupi, una hoja kuu mbili na umetumia maneno mapya",
          "Chaguo la pili linakidhi kanuni hizi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ufupisho-6",
      difficulty: "advanced",
      prompt:
        "Swali linasema: Eleza athari za uchafuzi wa Mto Nzoia. Ni hoja ipi sahihi kuijumuisha katika jibu?",
      diagram: kifunguUfupisho,
      answer: mcq(
        [
          "Samaki wamepungua na magonjwa ya tumbo yameongezeka.",
          "Kikundi cha vijana husafisha mto kila Jumamosi.",
          "Mto Nzoia uko Busia.",
          "Wakulima hutumia maji kwa mboga.",
        ],
        0,
      ),
      finalAnswer: "Samaki wamepungua na magonjwa ya tumbo yameongezeka.",
      steps: [
        s(
          "Swali linataka athari, si suluhisho",
          "Athari ni matokeo mabaya ya uchafuzi.",
          "M1",
        ),
        s(
          "Kifungu kinataja samaki kupungua na magonjwa",
          "Hizo ndizo athari.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Uchambuzi wa shairi: muundo na mtindo                           */
/* ------------------------------------------------------------------ */

const shairiLaMvua = passage(
  "poem",
  [
    "Mvua imeanza kunyesha, ee ardhi ya wazee,",
    "Mbegu zilizolala zaamka, zacheza kama vijana,",
    "Wakulima wameshika jembe, wanaimba nyimbo za furaha,",
    "Kiangazi kimepita, njaa imeondoka, mvua ni uhai wetu.",
    "",
    "Mto ulikuwa mchanga, sasa unajaa kwa kasi,",
    "Ng'ombe wanakunywa maji, wanashukuru Mungu,",
    "Mama anachota maji safi, mtoto anacheka kwa raha,",
    "Mvua ni zawadi kwetu, mvua ni uhai wetu.",
    "",
    "Tuvune maji ya paa, tuyatunze kwa busara,",
    "Siku za kiangazi zitakuja, tutashukuru mvua hii,",
    "Tupande miti kila mahali, mizizi ishike udongo,",
    "Mvua ni uhai wetu, tuilinde kwa bidii.",
  ],
  { title: "Mvua ni Uhai" },
);

const muundoJedwali = (swali: boolean) =>
  table(
    ["Kipengele", "Maana", "Mfano"],
    [
      [
        "Ubeti",
        "Kundi la mistari ya shairi",
        "Shairi la Mvua ni Uhai lina beti tatu",
      ],
      [
        "Mshororo",
        "Mstari mmoja wa shairi",
        "Mvua imeanza kunyesha, ee ardhi ya wazee",
      ],
      [
        swali ? "?" : "Mizani",
        "Idadi ya silabi katika mshororo",
        "Kuhesabu silabi za kila mshororo, kwa mfano ma-vu-no ni silabi tatu",
      ],
      [
        "Vina",
        "Sauti za mwisho zinazofanana katika mishororo",
        "Mishororo ya mwisho wa kila ubeti huishia kwa sauti -u, kama wetu",
      ],
      [
        "Kibwagizo",
        "Mstari unaorudiwa mwishoni mwa ubeti",
        "Mvua ni uhai wetu",
      ],
    ],
    "Muundo wa shairi",
  );

const mtindoJedwali = table(
  ["Mbinu ya mtindo", "Maana", "Mfano"],
  [
    [
      "Tashihisi",
      "Kupa kitu kisicho na uhai sifa za binadamu",
      "Mbegu zaamka, zacheza kama vijana",
    ],
    [
      "Tashbihi",
      "Kulinganisha vitu viwili kwa kutumia kama au mithili",
      "zacheza kama vijana",
    ],
    [
      "Takriri",
      "Kurudiarudia neno au kifungu",
      "Mvua ni uhai wetu (hurudiwa mwishoni mwa kila ubeti)",
    ],
    [
      "Ushauri wa moja kwa moja",
      "Mshairi anapowahimiza wasomaji moja kwa moja",
      "Tuvune maji ya paa, tuyatunze kwa busara",
    ],
    [
      "Taswira",
      "Picha ya akilini inayojengwa na maneno",
      "Wakulima wameshika jembe, wanaimba nyimbo",
    ],
  ],
  "Mbinu za mtindo katika ushairi",
);

const uchambuziShairi = makeConcept({
  slug: "k10-uchambuzi-shairi",
  title: "Uchambuzi wa shairi: muundo na mtindo",
  summary:
    "Uchambuzi wa shairi hujumuisha kueleza muundo (beti, mishororo, vina, mizani), mtindo (mbinu za lugha), maudhui na ujumbe.",
  lesson: {
    objectives: [
      "Kueleza muundo wa shairi: ubeti, mshororo, vina, mizani na kibwagizo",
      "Kutambua mbinu za mtindo kama tashihisi, tashbihi, takriri na taswira",
      "Kuchambua maudhui na ujumbe wa shairi kwa kutoa ushahidi",
    ],
    explanation: [
      "Shairi ni utungo wa kisanaa unaotumia lugha ya mkato na yenye mpangilio maalum. Muundo wa shairi hujumuisha ubeti (kundi la mishororo), mshororo (mstari mmoja), mizani (idadi ya silabi katika mshororo), vina (sauti za mwisho zinazofanana) na kibwagizo (mshororo unaorudiwa mwishoni mwa kila ubeti). Mashairi ya kimapokeo hufuata kanuni hizi kwa makini, ilhali ya kisasa huweza kuzivunja.",
      "Mtindo ni namna mshairi anavyotumia lugha kutoa ujumbe. Mbinu zake ni nyingi: tashihisi (kuvipa vitu visivyo na uhai sifa za binadamu, kama mbegu zinazoamka), tashbihi (ulinganisho kwa kutumia kama au mithili), sitiari (ulinganisho wa moja kwa moja), takriri (kurudiarudia neno), taswira (picha ya akilini) na ishara. Mbinu hizi hufanya shairi livutie na lieleweke kwa undani.",
      "Maudhui ni jambo ambalo shairi linazungumzia. Katika shairi la Mvua ni Uhai, maudhui ni umuhimu wa mvua kwa kilimo, mifugo na maisha ya watu, na haja ya kuhifadhi maji. Ujumbe ni funzo analotaka mshairi litufikie: tuhifadhi mvua na mazingira kwa sababu ni uhai wetu. Mshairi pia hutumia toni ya furaha na shukrani mwanzoni, kisha toni ya tahadhari na ushauri mwishoni.",
      "Unapochambua shairi katika mtihani, taja kipengele (kwa mfano mtindo), toa mfano kutoka kwenye shairi, kisha ueleze kinavyochangia ujumbe. Mfano: Mshairi ametumia tashihisi katika Mbegu zaamka, kuonyesha jinsi ardhi inavyofufuka baada ya mvua. Usitaje mbinu bila kutoa mfano na maelezo.",
    ],
    keyFacts: [
      {
        title: "Ubeti na mshororo",
        statement:
          "Ubeti ni kundi la mishororo; mshororo ni mstari mmoja wa shairi.",
      },
      {
        title: "Vina na mizani",
        statement:
          "Vina ni sauti za mwisho zinazofanana; mizani ni idadi ya silabi katika mshororo.",
      },
      {
        title: "Tashihisi",
        statement: "Kupa kitu kisicho na uhai sifa za binadamu.",
      },
      {
        title: "Maudhui na ujumbe",
        statement:
          "Maudhui ni mada ya shairi; ujumbe ni funzo analotaka mshairi litufikie.",
      },
    ],
    workedExample: {
      problem:
        "Katika shairi la Mvua ni Uhai, tambua mbinu ya mtindo iliyotumika katika mshororo Mbegu zilizolala zaamka, zacheza kama vijana.",
      diagram: shairiLaMvua,
      steps: [
        "Mbegu ni kitu kisicho na uhai kama binadamu, lakini zimepewa tabia ya kuamka na kucheza: hii ni tashihisi.",
        "Pia kuna neno kama linalolinganisha mbegu na vijana: hii ni tashbihi.",
        "Mbinu hizi zinaonyesha furaha na uhai unaoletwa na mvua.",
      ],
      answer:
        "Tashihisi (mbegu zinaamka na kucheza) na tashbihi (zacheza kama vijana); zinaonyesha uhai unaoletwa na mvua.",
    },
    commonMistakes: [
      "Kutaja mbinu ya mtindo bila kutoa mfano kutoka shairi",
      "Kuchanganya ubeti na mshororo",
      "Kuchanganya tashbihi (kama, mithili) na sitiari (ulinganisho wa moja kwa moja bila kama)",
    ],
    realLifeLink:
      "Nyimbo za redio, mashairi ya mashindano ya tamasha la muziki na ushairi wa jukwaani vinatumia muundo na mtindo huohuo kufikisha ujumbe.",
    diagrams: [shairiLaMvua, muundoJedwali(false), mtindoJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "Muundo wa shairi",
      statement:
        "Muundo wa shairi ni mpangilio wa beti, mishororo, vina, mizani na kibwagizo.",
    },
    {
      kind: "convention",
      title: "Kuchambua mbinu",
      statement:
        "Mbinu ya mtindo hutajwa pamoja na mfano kutoka shairi na kazi yake.",
    },
  ],
  questions: [
    vq({
      key: "kis10-shairi-1",
      difficulty: "foundation",
      prompt: "Kundi la mishororo katika shairi huitwaje?",
      answer: mcq(["Mshororo", "Vina", "Ubeti", "Mizani"], 2),
      finalAnswer: "Ubeti",
      steps: [
        s(
          "Mstari mmoja ni mshororo; kundi la mishororo ni ubeti",
          "Jibu ni ubeti.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-shairi-2",
      difficulty: "foundation",
      prompt: "Mbinu ya kupa kitu kisicho na uhai sifa za binadamu huitwaje?",
      answer: text(["tashihisi", "Tashihisi", "tashihisi."]),
      finalAnswer: "Tashihisi",
      steps: [
        s(
          "Kupa vitu visivyo na uhai tabia za binadamu ni tashihisi",
          "Mfano: mbegu zaamka.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-shairi-3",
      difficulty: "standard",
      prompt: "Soma shairi. Ni maudhui yapi makuu ya shairi la Mvua ni Uhai?",
      diagram: shairiLaMvua,
      answer: mcq(
        [
          "Madhara ya mafuriko",
          "Umuhimu wa mvua na haja ya kuhifadhi maji na mazingira",
          "Hadithi ya mkulima aliyepoteza shamba",
          "Mashindano ya kuogelea mtoni",
        ],
        1,
      ),
      finalAnswer: "Umuhimu wa mvua na haja ya kuhifadhi maji na mazingira",
      steps: [
        s(
          "Shairi linasifu mvua na kushauri kuvuna maji na kupanda miti",
          "Hiyo ni maudhui makuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-shairi-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      diagram: muundoJedwali(true),
      answer: mcq(["Kibwagizo", "Mizani", "Ubeti", "Taswira"], 1),
      finalAnswer: "Mizani",
      steps: [
        s(
          "Maelezo ni idadi ya silabi katika mshororo",
          "Hiyo ni mizani.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-shairi-5",
      difficulty: "standard",
      prompt: "Mshororo upi unaonyesha ushauri wa mshairi kwa wasomaji?",
      diagram: shairiLaMvua,
      answer: mcq(
        [
          "Mto ulikuwa mchanga, sasa unajaa kwa kasi",
          "Mvua imeanza kunyesha, ee ardhi ya wazee",
          "Tuvune maji ya paa, tuyatunze kwa busara",
          "Ng'ombe wanakunywa maji, wanashukuru Mungu",
        ],
        2,
      ),
      finalAnswer: "Tuvune maji ya paa, tuyatunze kwa busara",
      steps: [
        s(
          "Ushauri hutolewa kwa kitenzi cha amri au pendekezo",
          "Tuvune maji ya paa ni pendekezo kwa wote.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-shairi-6",
      difficulty: "advanced",
      prompt:
        "Kwa nini mshairi amerudia mshororo Mvua ni uhai wetu mwishoni mwa shairi? Chagua jibu lenye maelezo sahihi.",
      diagram: shairiLaMvua,
      answer: mcq(
        [
          "Ni takriri inayosisitiza ujumbe mkuu kwamba mvua ni uhai na inapaswa kulindwa.",
          "Ni makosa ya mshairi kwa kukosa maneno mengine.",
          "Ni mbinu ya kuongeza idadi ya beti tu.",
          "Ni kuonyesha kwamba mvua ni mbaya.",
        ],
        0,
      ),
      finalAnswer:
        "Ni takriri inayosisitiza ujumbe mkuu kwamba mvua ni uhai na inapaswa kulindwa.",
      steps: [
        s(
          "Kurudiarudia neno au kifungu ni takriri",
          "Mshairi ametumia takriri.",
          "M1",
        ),
        s(
          "Inasisitiza ujumbe mkuu",
          "Mvua ni uhai na inahitaji kulindwa.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Riwaya: maudhui, wahusika na mtindo                             */
/* ------------------------------------------------------------------ */

const kipandeRiwaya = passage(
  "prose",
  [
    "Alfajiri ile ilikuwa baridi, na ukungu ulikuwa umefunika kijiji cha Kamagambo. Mzee Odera alisimama mbele ya kibanda chake, mikono ikiwa mifukoni, macho yakitazama mashamba yaliyokauka. Mwanawe Atieno alitoka nje akiwa amebeba kikapu cha mahindi machache aliyoyahifadhi kwa ajili ya mbegu.",
    "“Baba, tutapanda nini msimu huu?” Atieno aliuliza kwa sauti ya chini.",
    "Mzee Odera alimtazama kwa muda mrefu. Moyoni mwake kulikuwa na vita: kuuza shamba kwa mfanyabiashara wa mjini na kupata pesa za ada, au kuliweka kwa ajili ya wajukuu wake. Hatimaye alisema, “Mtoto wangu, ardhi ni mama. Mama hauzwi.”",
    "Atieno alitabasamu kidogo. Alijua kwamba njia ya mbele ingekuwa ngumu, lakini alijua pia kwamba baba yake alikuwa na msimamo imara.",
  ],
  { title: "Kipande cha riwaya: Mbegu za Kamagambo (asilia)" },
);

const mhusikaJedwali = (swali: boolean) =>
  table(
    ["Mhusika", "Sifa", "Ushahidi katika kipande"],
    [
      [
        "Mzee Odera",
        "Mwenye msimamo na mpenda ardhi",
        "Ardhi ni mama. Mama hauzwi.",
      ],
      [
        "Atieno",
        swali ? "?" : "Mwenye bidii na mtiifu",
        "Alihifadhi mahindi kwa ajili ya mbegu",
      ],
      [
        "Mfanyabiashara wa mjini",
        "Mwenye tamaa ya ardhi",
        "Anataka kununua shamba",
      ],
    ],
    "Wahusika na sifa zao",
  );

const vipengeleVyaRiwaya = table(
  ["Kipengele", "Maana", "Mfano kutoka Mbegu za Kamagambo"],
  [
    ["Maudhui", "Mambo makuu yanayozungumzwa", "Umuhimu wa ardhi na umaskini"],
    ["Dhamira", "Lengo la mwandishi", "Kuhimiza kuithamini ardhi ya wazee"],
    [
      "Mandhari",
      "Mahali na wakati wa tukio",
      "Kijiji cha Kamagambo alfajiri ya baridi",
    ],
    [
      "Mtindo",
      "Namna mwandishi anavyotumia lugha",
      "Taswira ya ukungu na kauli ya kisitiari Ardhi ni mama",
    ],
    [
      "Wahusika",
      "Watu wanaoshiriki matukio",
      "Mzee Odera, Atieno, mfanyabiashara",
    ],
  ],
  "Vipengele vya kuchambua riwaya",
);

const riwaya = makeConcept({
  slug: "k10-riwaya",
  title: "Riwaya: maudhui, wahusika na mtindo",
  summary:
    "Riwaya ni kazi ndefu ya fasihi andishi yenye wahusika, matukio, mandhari na maudhui. Huchambuliwa kwa maudhui, wahusika na mtindo.",
  lesson: {
    objectives: [
      "Kueleza maudhui, dhamira na mandhari ya riwaya",
      "Kuchambua sifa za wahusika kwa ushahidi kutoka matini",
      "Kutambua mtindo wa mwandishi, kama taswira, sitiari na mazungumzo",
    ],
    explanation: [
      "Riwaya ni kazi ndefu ya fasihi andishi inayosimulia matukio ya kubuni au yaliyokaribia ukweli, ikiwa na wahusika, mandhari na mpangilio wa matukio. Hutofautiana na hadithi fupi kwa urefu na kina cha wahusika na migogoro. Vipengele vikuu vya kuchambua ni maudhui, dhamira, wahusika, mandhari na mtindo.",
      "Maudhui ni mambo yanayozungumziwa, kama umaskini, ardhi, elimu, ufisadi, au upendo. Dhamira ni lengo la mwandishi kuhusu mambo hayo, kwa mfano kuhimiza kuthamini ardhi. Wahusika ni watu wanaoshiriki katika matukio. Wahusika wakuu hubeba hadithi, na wasaidizi huunga mkono. Wahusika huwa na sifa zinazoonekana kutokana na wanachosema, wanachofanya na wanavyotendewa.",
      "Mandhari ni mahali na wakati wa matukio, kama kijiji cha Kamagambo alfajiri ya baridi. Mandhari huathiri hisia za msomaji na huweza kuonyesha maudhui: mashamba yaliyokauka huonyesha ugumu wa maisha. Mtindo ni namna mwandishi anavyotumia lugha, kama taswira, sitiari, tashbihi, mazungumzo, sauti ya msimulizi na mbinu rejeshi.",
      "Katika mtihani, uchambuzi wa mhusika huhitaji sifa moja, ushahidi kutoka matini na maelezo mafupi. Kwa mfano, Mzee Odera ni mwenye msimamo kwa sababu anakataa kuuza shamba licha ya shida, akisema Ardhi ni mama. Usitaje sifa bila ushahidi, kwani alama hutolewa kwa ushahidi huo.",
    ],
    keyFacts: [
      {
        title: "Maudhui",
        statement:
          "Mambo makuu yanayozungumzwa katika riwaya, kama ardhi, umaskini na elimu.",
      },
      {
        title: "Dhamira",
        statement: "Lengo la mwandishi kuhusu maudhui yake.",
      },
      {
        title: "Mandhari",
        statement: "Mahali na wakati wa matukio na athari yake kwa hisia.",
      },
      {
        title: "Mtindo",
        statement:
          "Namna ya kutumia lugha: taswira, sitiari, mazungumzo na sauti ya msimulizi.",
      },
    ],
    workedExample: {
      problem:
        "Eleza sifa moja ya Mzee Odera kwa kutumia ushahidi kutoka kipande cha riwaya.",
      diagram: mhusikaJedwali(false),
      steps: [
        "Chagua sifa: Mzee Odera ni mwenye msimamo imara.",
        "Ushahidi: Licha ya shida ya ada, anakataa kuuza shamba na kusema Ardhi ni mama. Mama hauzwi.",
        "Maelezo: hili linaonyesha anathamini ardhi kuliko pesa za haraka.",
      ],
      answer:
        "Mzee Odera ni mwenye msimamo imara; anakataa kuuza shamba licha ya shida na kusema Ardhi ni mama.",
    },
    commonMistakes: [
      "Kutaja sifa za mhusika bila ushahidi kutoka matini",
      "Kuchanganya maudhui (mada) na dhamira (lengo la mwandishi)",
      "Kusimulia hadithi nzima badala ya kuchambua kipengele kilichoulizwa",
    ],
    realLifeLink:
      "Unaposoma riwaya teule za shule kama vile Mbegu za Kamagambo ya mfano huu, uchambuzi wa wahusika na maudhui hukusaidia kuelewa maisha ya jamii yako.",
    diagrams: [
      kipandeRiwaya,
      vipengeleVyaRiwaya,
      mhusikaJedwali(false),
      img(
        LANG_IMG.library,
        "Maktaba ya shule yenye vitabu vingi",
        "Maktaba ni mahali pazuri pa kusoma na kuchambua riwaya.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement:
        "Riwaya ni kazi ndefu ya fasihi andishi inayosimulia matukio kwa kutumia wahusika, mandhari na mpangilio.",
    },
    {
      kind: "convention",
      title: "Kuchambua mhusika",
      statement: "Sifa ya mhusika hutajwa pamoja na ushahidi kutoka matini.",
    },
  ],
  questions: [
    vq({
      key: "kis10-riwaya-1",
      difficulty: "foundation",
      prompt: "Mahali na wakati wa matukio katika riwaya huitwaje?",
      answer: mcq(["Wahusika", "Mandhari", "Dhamira", "Mtindo"], 1),
      finalAnswer: "Mandhari",
      steps: [
        s(
          "Mahali na wakati wa tukio ni mandhari",
          "Mfano: kijiji cha Kamagambo alfajiri.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-riwaya-2",
      difficulty: "foundation",
      prompt: "Lengo la mwandishi kuhusu mambo anayozungumzia huitwaje?",
      answer: text(["dhamira", "Dhamira", "dhamira."]),
      finalAnswer: "Dhamira",
      steps: [
        s("Lengo la mwandishi ni dhamira", "Maudhui ni mada yenyewe.", "B1"),
      ],
    }),
    vq({
      key: "kis10-riwaya-3",
      difficulty: "standard",
      prompt: "Soma kipande. Maudhui makuu katika kipande ni yapi?",
      diagram: kipandeRiwaya,
      answer: mcq(
        [
          "Safari ya mjini",
          "Umuhimu wa ardhi na shida ya umaskini",
          "Mashindano ya michezo",
          "Sherehe ya harusi",
        ],
        1,
      ),
      finalAnswer: "Umuhimu wa ardhi na shida ya umaskini",
      steps: [
        s(
          "Mzee Odera anakataa kuuza shamba licha ya shida ya ada",
          "Hii inaonyesha maudhui ya ardhi na umaskini.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-riwaya-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sifa gani ya Atieno?",
      diagram: mhusikaJedwali(true),
      answer: mcq(
        ["Mwenye tamaa", "Mwenye bidii na mtiifu", "Mvivu", "Mwongo"],
        1,
      ),
      finalAnswer: "Mwenye bidii na mtiifu",
      steps: [
        s(
          "Ushahidi: alihifadhi mahindi kwa ajili ya mbegu na kumuuliza baba kwa heshima",
          "Hii ni bidii na utiifu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-riwaya-5",
      difficulty: "standard",
      prompt: "Kauli Ardhi ni mama ni mbinu ipi ya mtindo?",
      diagram: kipandeRiwaya,
      answer: mcq(["Tashbihi", "Sitiari", "Takriri", "Kinaya"], 1),
      finalAnswer: "Sitiari",
      steps: [
        s(
          "Ardhi inalinganishwa moja kwa moja na mama bila neno kama",
          "Huu ni ulinganisho wa moja kwa moja: sitiari.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-riwaya-6",
      difficulty: "advanced",
      prompt:
        "Ni jibu lipi linaeleza vizuri mandhari ya kipande na athari yake?",
      diagram: kipandeRiwaya,
      answer: mcq(
        [
          "Mandhari ni mji mkubwa wenye kelele inayoonyesha furaha.",
          "Mandhari ni kijiji chenye ukungu na mashamba yaliyokauka, inayoonyesha ugumu wa maisha.",
          "Mandhari ni shuleni inayoonyesha masomo.",
          "Mandhari ni sokoni inayoonyesha biashara.",
        ],
        1,
      ),
      finalAnswer:
        "Mandhari ni kijiji chenye ukungu na mashamba yaliyokauka, inayoonyesha ugumu wa maisha.",
      steps: [
        s(
          "Kipande kinataja kijiji cha Kamagambo, ukungu na mashamba yaliyokauka",
          "Hizo ni sifa za mandhari.",
          "M1",
        ),
        s(
          "Mashamba yaliyokauka huonyesha ugumu wa maisha",
          "Mandhari inaunga maudhui ya umaskini.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusoma10: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description:
        "Kutathmini hoja katika vifungu; ufupisho kwa mtindo wa KCSE.",
      concepts: [ufahamuTathmini, ufupisho],
    },
    {
      slug: "kusoma-kwa-kina",
      title: "Kusoma kwa kina",
      description:
        "Uchambuzi wa shairi kwa muundo na mtindo; uchambuzi wa riwaya.",
      concepts: [uchambuziShairi, riwaya],
    },
  ],
};
