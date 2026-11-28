import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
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

/* KICD Kiswahili Gredi ya 8, uwanja: Kuandika.
 * Vijisehemu: Uandishi wa kiuamilifu; Insha za kubuni. */

type Kiwango = "foundation" | "standard" | "advanced";

const swali = (
  key: string,
  difficulty: Kiwango,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  rule: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer,
    finalAnswer,
    steps:
      difficulty === "foundation"
        ? [s(finalAnswer, rule, "B1")]
        : difficulty === "standard"
          ? [
              s("Kumbuka kanuni inayohusika", rule, "M1"),
              s(finalAnswer, "Tumia kanuni hiyo kupata jibu sahihi.", "A1"),
            ]
          : [
              s("Chambua swali hatua kwa hatua", rule, "M1"),
              s(
                "Linganisha chaguo zote",
                "Chaguo zingine zina makosa ya muundo au ya maudhui.",
                "M1",
              ),
              s(finalAnswer, "Jibu hili pekee ndilo sahihi.", "A1"),
            ],
  });

const chagua = (
  key: string,
  difficulty: Kiwango,
  prompt: string,
  options: string[],
  correct: number,
  rule: string,
  diagram?: Diagram,
) =>
  swali(
    key,
    difficulty,
    prompt,
    mcq(options, correct),
    options[correct],
    rule,
    diagram,
  );

/* ------------------------------------------------------------------ */
/* 1. Barua rasmi                                                     */
/* ------------------------------------------------------------------ */

const baruaRasmi = (missing: boolean): Diagram =>
  passage(
    "letter",
    [
      "Shule ya Msingi ya Mwangaza,\nS.L.P. 120,\nNYERI.\n12 Machi 2026",
      "Mkuu wa Shule,\nShule ya Upili ya Wasichana ya Tumaini,\nS.L.P. 45,\nNYERI.",
      "Mpendwa Mkuu wa Shule,",
      missing ? "[?]" : "[YAH: OMBI LA KUTEMBELEA MAKTABA YA SHULE YENU]",
      "Ninakuandikia kuomba ruhusa ya wanafunzi 30 wa Gredi ya 8 kutembelea maktaba ya shule yenu tarehe 20 Machi 2026. Ziara hiyo itatusaidia kujifunza jinsi ya kutumia vitabu vya rejeleo.",
      "Tunatumaini ombi letu litakubaliwa. Asante kwa kuzingatia ombi hili.",
      "Wako mtiifu,\nGrace Wanjiku\nMwalimu wa Kiswahili",
    ],
    { title: "Mfano wa barua rasmi", source: "Mwandishi wa Shule" },
  );

const mpangilioBarua = (missing: boolean) =>
  flow(
    "Muundo wa barua rasmi",
    [
      [
        "Anwani ya mwandishi na tarehe",
        "Anwani ya mwandishi huandikwa upande wa kulia juu, ikifuatwa na tarehe.",
        "house",
      ],
      [
        "Anwani ya mwandikiwa",
        "Jina la cheo cha mpokeaji na anwani yake huandikwa upande wa kushoto chini ya tarehe.",
        "people",
      ],
      [
        "Salamu ya kuanzia",
        "Mfano: 'Mpendwa Mkuu wa Shule,' au 'Bwana/Bibi,'.",
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Kichwa cha barua (YAH:)",
            "Hueleza kwa ufupi kusudi la barua, kikiandikwa kwa herufi kubwa na kupigiwa mstari.",
            "search",
          ],
      [
        "Mwili wa barua",
        "Aya zinazoeleza kusudi, sababu na maelezo muhimu.",
        "box",
      ],
      [
        "Hitimisho na sahihi",
        "Maliza kwa 'Wako mtiifu,', saini, jina kamili na cheo.",
        "check",
      ],
    ],
    { caption: "Barua rasmi hufuata mpangilio huu kila wakati." },
  );

const baruaTofauti = table(
  ["Kipengele", "Barua ya kirafiki", "Barua rasmi"],
  [
    ["Lugha", "Ya kawaida na ya kirafiki", "Ya adabu na ya heshima"],
    ["Anwani ya mwandikiwa", "Haihitajiki", "Inahitajika"],
    ["Kichwa cha barua", "Hakuna", "Kipo (YAH:)"],
    ["Hitimisho", "Wako mpenzi", "Wako mtiifu"],
  ],
  "Barua ya kirafiki na barua rasmi",
);

const baruaRasmiConcept = makeConcept({
  slug: "k8-barua-rasmi",
  title: "Barua rasmi",
  summary:
    "Andika barua rasmi yenye muundo sahihi: anwani, salamu, kichwa, mwili na hitimisho, kwa lugha ya heshima.",
  lesson: {
    objectives: [
      "Kutaja sehemu za barua rasmi kwa mpangilio",
      "Kutofautisha barua rasmi na barua ya kirafiki",
      "Kuandika barua rasmi ya maombi kwa lugha ya heshima",
    ],
    explanation: [
      "Barua rasmi ni barua inayoandikwa kwa mtu au taasisi kwa madhumuni ya kikazi, kiofisi au kielimu. Mifano ni barua ya kuomba ruhusa, kuomba kazi, kulalamika au kutoa taarifa. Tofauti na barua ya kirafiki, barua rasmi hutumia lugha ya adabu na muundo maalum.",
      "Barua rasmi ina sehemu sita kuu. Kwanza, anwani ya mwandishi na tarehe upande wa kulia juu. Pili, anwani ya mwandikiwa upande wa kushoto. Tatu, salamu ya kuanzia kama 'Mpendwa Mkuu wa Shule,'. Nne, kichwa cha barua kinachoanza na 'YAH:' (yaani, kuhusu). Tano, mwili wa barua wenye aya zinazoeleza kusudi. Sita, hitimisho lenye 'Wako mtiifu,', saini na jina kamili.",
      "Katika mwili wa barua, aya ya kwanza hutaja kusudi la barua moja kwa moja, aya ya pili hutoa maelezo au sababu, na aya ya mwisho hushukuru na kutarajia jibu. Kwa mfano, mwalimu anayeomba ruhusa ya ziara ya maktaba atataja idadi ya wanafunzi, tarehe na faida ya ziara.",
      "Kumbuka kutumia sentensi kamili, kuepuka maneno ya mazungumzo na kuhakikisha tahajia, viakifishi na tarehe ni sahihi. Barua rasmi huonyesha heshima na nidhamu ya mwandishi.",
    ],
    keyFacts: [
      {
        title: "YAH:",
        statement:
          "Kichwa cha barua rasmi huanza na 'YAH:' na hupigiwa mstari.",
      },
      {
        title: "Hitimisho",
        statement:
          "Barua rasmi humalizika kwa 'Wako mtiifu,' pamoja na saini na jina.",
      },
      {
        title: "Lugha",
        statement: "Lugha ni ya heshima na isiyo na maneno ya mtaani.",
      },
    ],
    workedExample: {
      problem:
        "Taja kichwa kinachofaa cha barua ya kuomba ruhusa ya ziara ya maktaba.",
      diagram: baruaRasmi(false),
      steps: [
        "Kichwa huandikwa baada ya salamu ya kuanzia.",
        "Kichwa huanza na 'YAH:' kisha kusudi kwa ufupi.",
        "Huandikwa kwa herufi kubwa.",
      ],
      answer: "YAH: OMBI LA KUTEMBELEA MAKTABA YA SHULE YENU",
    },
    commonMistakes: [
      "Kusahau anwani ya mwandikiwa au kichwa cha barua (YAH:)",
      "Kutumia lugha ya mtaani kama 'mambo' na 'poa'",
      "Kuhitimisha kwa 'Wako mpenzi' badala ya 'Wako mtiifu'",
    ],
    realLifeLink:
      "Mwalimu huandika barua rasmi kuomba ruhusa ya ziara, na mzazi huandika barua kwa mkuu wa shule kuomba mwanawe asafiri. Muundo sahihi hufanya ombi lizingatiwe.",
    diagrams: [baruaRasmi(false), mpangilioBarua(false), baruaTofauti],
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua rasmi",
      statement:
        "Anwani, tarehe, anwani ya mwandikiwa, salamu, kichwa (YAH:), mwili, hitimisho na sahihi.",
    },
    {
      kind: "convention",
      title: "Lugha rasmi",
      statement: "Barua rasmi hutumia lugha ya heshima na sentensi kamili.",
    },
  ],
  questions: [
    swali(
      "kis8-barua-1",
      "foundation",
      "Barua rasmi huhitimishwa kwa maneno gani?",
      mcq(["Wako mpenzi", "Wako mtiifu", "Rafiki yako", "Kwaheri"], 1),
      "Wako mtiifu",
      "Barua rasmi hutumia hitimisho la heshima 'Wako mtiifu'.",
    ),
    swali(
      "kis8-barua-2",
      "foundation",
      "Kichwa cha barua rasmi huanza na kifupi kipi?",
      text(["yah", "yah:", "YAH", "YAH:"]),
      "YAH:",
      "YAH: humaanisha 'kuhusu'.",
    ),
    chagua(
      "kis8-barua-3",
      "standard",
      "Katika chati ya muundo wa barua rasmi, sehemu inayokosekana baada ya salamu ya kuanzia ni ipi?",
      ["Kichwa cha barua (YAH:)", "Mwili wa barua", "Tarehe", "Sahihi"],
      0,
      "Kichwa cha barua huandikwa baada ya salamu ya kuanzia.",
      mpangilioBarua(true),
    ),
    chagua(
      "kis8-barua-4",
      "standard",
      "Barua ya mfano ina sehemu moja iliyofichwa. Ni kichwa kipi kinafaa?",
      [
        "YAH: OMBI LA KUTEMBELEA MAKTABA YA SHULE YENU",
        "Habari za siku nyingi",
        "Ninakuomba uje kwangu",
        "MAMBO VIPI",
      ],
      0,
      "Kichwa kinaeleza kusudi la barua kwa ufupi na kuanza na YAH:.",
      baruaRasmi(true),
    ),
    chagua(
      "kis8-barua-5",
      "standard",
      "Jedwali linaonyesha tofauti kati ya barua za kirafiki na rasmi. Kipengele kipi ni cha barua rasmi pekee?",
      ["Salamu", "Kichwa cha barua (YAH:)", "Tarehe", "Jina la mwandishi"],
      1,
      "Barua ya kirafiki haina kichwa cha barua; barua rasmi ina.",
      baruaTofauti,
    ),
    chagua(
      "kis8-barua-6",
      "advanced",
      "Ni mwanzo upi wa barua rasmi unaofaa zaidi kwa mwalimu anayeomba ruhusa ya ziara?",
      [
        "Mambo vipi mkuu, naomba ruhusa tu.",
        "Ninakuandikia kuomba ruhusa ya wanafunzi 30 kutembelea maktaba tarehe 20 Machi.",
        "Hebu nipe ruhusa haraka.",
        "Sijui kama utakubali lakini tuache tu.",
      ],
      1,
      "Aya ya kwanza hutaja kusudi moja kwa moja kwa lugha ya heshima.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Tangazo na ilani                                                */
/* ------------------------------------------------------------------ */

const tangazo = (missing: boolean): Diagram =>
  passage(
    "notice",
    [
      "TANGAZO",
      "SHULE YA MSINGI YA MWANGAZA",
      "SIKU YA MICHEZO",
      missing ? "[?]" : "Tarehe: Ijumaa, 15 Machi 2026",
      "Saa: Saa tatu asubuhi",
      "Mahali: Uwanja wa shule",
      "Wanafunzi wote wanatakiwa kuvaa sare za michezo. Wazazi wote wanakaribishwa.",
      "Imetolewa na: Mwalimu wa Michezo",
    ],
    { title: "Tangazo la siku ya michezo" },
  );

const ilani = passage(
  "notice",
  [
    "ILANI",
    "USIVUKE RELI",
    "Treni inapita mara kwa mara.",
    "Hatari: Kuvuka reli ni kosa.",
  ],
  { title: "Ilani ya usalama" },
);

const tangazoIlaniTable = (missing: boolean) =>
  table(
    ["Kipengele", "Tangazo", "Ilani"],
    [
      [
        "Kusudi",
        "Kutoa habari ya tukio au huduma",
        missing ? "?" : "Kuonya au kukataza",
      ],
      ["Mfano", "Tangazo la mkutano wa wazazi", "Usivute sigara hapa"],
      ["Maelezo", "Tarehe, saa, mahali na mwandishi", "Ujumbe mfupi wa onyo"],
      ["Muundo", "Kichwa, maelezo, mtoaji", "Ujumbe mfupi bila maelezo marefu"],
    ],
    "Tangazo na ilani",
  );

const tangazoConcept = makeConcept({
  slug: "k8-tangazo-na-ilani",
  title: "Tangazo na ilani",
  summary:
    "Andika matangazo yenye vipengele vyote muhimu (nini, lini, wapi na nani) na ilani fupi za kuonya au kukataza.",
  lesson: {
    objectives: [
      "Kutofautisha tangazo na ilani",
      "Kutaja vipengele muhimu vya tangazo",
      "Kuandika tangazo na ilani fupi na wazi",
    ],
    explanation: [
      "Tangazo ni ujumbe unaotolewa kwa umma ili kutoa habari kuhusu tukio, huduma au bidhaa. Ilani ni ujumbe mfupi unaoonya, kukataza au kuelekeza. Matangazo huonekana kwenye mbao za shule, kanisani na kwenye redio, ilhali ilani huonekana barabarani na sehemu za hatari.",
      "Tangazo zuri lina kichwa, jina la tukio, tarehe, saa, mahali, walengwa na jina la mtoaji. Kwa mfano, tangazo la siku ya michezo litaonyesha kwamba tukio litafanyika Ijumaa, saa tatu asubuhi, uwanjani, na kwamba wanafunzi wote wanakaribishwa. Herufi kubwa hutumika kwa kichwa ili kuvutia macho.",
      "Ilani huwa fupi sana. 'USIVUKE RELI' au 'MBWA MKALI' ni ilani zinazoeleweka papo hapo. Ilani hutumia kauli ya amri au katazo, na wakati mwingine huonyesha sababu kwa ufupi, kwa mfano 'Hatari: Treni inapita'.",
      "Katika kuandika tangazo au ilani, tumia lugha rahisi, sentensi fupi na uhakikishe habari muhimu haikosekani. Ukikosa tarehe au mahali, msomaji hataweza kuhudhuria tukio.",
    ],
    keyFacts: [
      {
        title: "Tangazo",
        statement: "Hutoa habari ya tukio au huduma kwa umma.",
      },
      {
        title: "Ilani",
        statement: "Huonya, hukataza au huelekeza kwa ujumbe mfupi.",
      },
      {
        title: "Vipengele vya tangazo",
        statement: "Kichwa, tukio, tarehe, saa, mahali na mtoaji.",
      },
    ],
    workedExample: {
      problem: "Taja tarehe ya siku ya michezo kulingana na tangazo.",
      diagram: tangazo(false),
      steps: ["Soma tangazo kwa makini.", "Tafuta mstari wenye neno 'Tarehe'."],
      answer: "Ijumaa, 15 Machi 2026",
    },
    commonMistakes: [
      "Kuandika tangazo bila tarehe, saa au mahali",
      "Kuandika ilani ndefu isiyoeleweka haraka",
      "Kuchanganya tangazo na ilani",
    ],
    realLifeLink:
      "Ubaoni shuleni, mwalimu huweka tangazo la mkutano wa wazazi, na barabarani kuna ilani 'Pita Polepole' ili kuzuia ajali.",
    diagrams: [tangazo(false), ilani, tangazoIlaniTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Tangazo",
      statement: "Tangazo ni ujumbe wa umma unaotoa habari za tukio au huduma.",
    },
    {
      kind: "definition",
      title: "Ilani",
      statement: "Ilani ni ujumbe mfupi unaoonya, kukataza au kuelekeza.",
    },
  ],
  questions: [
    swali(
      "kis8-tang-1",
      "foundation",
      "Ujumbe mfupi unaosema 'MBWA MKALI' ni wa aina gani?",
      mcq(["Barua rasmi", "Ilani", "Insha", "Shairi"], 1),
      "Ilani",
      "Ilani huonya kwa ujumbe mfupi.",
    ),
    swali(
      "kis8-tang-2",
      "foundation",
      "Tangazo huonyesha nini kuhusu tukio? Taja kimoja kati ya hivi: tarehe, saa au mahali.",
      text(["tarehe", "saa", "mahali"]),
      "tarehe (au saa au mahali)",
      "Tangazo hutoa maelezo muhimu ya tukio.",
    ),
    chagua(
      "kis8-tang-3",
      "standard",
      "Tangazo hapo juu linaonyesha tukio gani?",
      [
        "Mkutano wa wazazi",
        "Siku ya michezo",
        "Mtihani wa kitaifa",
        "Safari ya kielimu",
      ],
      1,
      "Kichwa cha tangazo ni 'Siku ya Michezo'.",
      tangazo(false),
    ),
    chagua(
      "kis8-tang-4",
      "standard",
      "Tangazo lina pengo mahali pa tarehe. Ni kipengele kipi kimekosekana?",
      ["Mtoaji", "Tarehe", "Mahali", "Saa"],
      1,
      "Pengo limeachwa mahali pa 'Tarehe'.",
      tangazo(true),
    ),
    chagua(
      "kis8-tang-5",
      "standard",
      "Jedwali linalinganisha tangazo na ilani. Kusudi la ilani ni nini?",
      [
        "Kutoa habari za tukio",
        "Kuonya au kukataza",
        "Kusimulia hadithi",
        "Kuomba kazi",
      ],
      1,
      "Ilani huonya au hukataza.",
      tangazoIlaniTable(true),
    ),
    chagua(
      "kis8-tang-6",
      "advanced",
      "Ilani hii inaonyesha nini? Chagua kauli sahihi.",
      [
        "Inakataza kuvuka reli kwa sababu ya hatari",
        "Inatangaza safari ya treni",
        "Inaomba msaada",
        "Inaelezea historia ya reli",
      ],
      0,
      "Ilani inasema 'Usivuke reli' na kutaja hatari.",
      ilani,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Insha ya maelezo                                                */
/* ------------------------------------------------------------------ */

const hatuaInsha = (missing: boolean) =>
  flow(
    "Hatua za kuandika insha ya maelezo",
    [
      [
        "Chagua kitu cha kueleza",
        "Chagua mahali, mtu au kitu unachokijua vizuri, kama soko la kijiji.",
        "search",
      ],
      [
        "Tumia milango ya fahamu",
        "Orodhesha unachokiona, kukisikia, kukinusa, kukionja na kukigusa.",
        "eye",
      ],
      missing
        ? ["?"]
        : [
            "Panga aya",
            "Aya ya kwanza ni utangulizi, zinazofuata ni maelezo na ya mwisho ni hitimisho.",
            "layers",
          ],
      [
        "Andika kwa lugha ya picha",
        "Tumia vivumishi, vielezi na tamathali za semi kuchora picha akilini mwa msomaji.",
        "hand",
      ],
      [
        "Hakiki",
        "Soma upya, sahihisha tahajia na uhakikishe aya zinafuatana.",
        "check",
      ],
    ],
    {
      caption: "Insha ya maelezo humwezesha msomaji 'kuona' kile unachoeleza.",
    },
  );

const ishaMfano = passage(
  "prose",
  [
    "Soko la Gikomba huamka mapema kila asubuhi. Wauzaji huita wateja kwa sauti kubwa huku wakipanga [matunda mekundu] na [mboga mbichi] kwenye meza zao.",
    "Harufu ya mahindi yanayochomwa huchanganyika na harufu ya samaki wanaokaangwa. Watoto hukimbiakimbia kati ya wateja, nao akina mama hubeba vikapu vizito kwa subira.",
    "Jua linapopanda, soko hujaa kelele na rangi. Ni mahali ambapo kila mtu hupata kitu anachokitafuta.",
  ],
  { title: "Soko la Gikomba", source: "Mfano wa insha ya maelezo" },
);

const milangoJedwali = table(
  ["Mlango wa fahamu", "Mfano katika soko"],
  [
    ["Kuona", "Matunda mekundu na mboga mbichi"],
    ["Kusikia", "Wauzaji wakiita wateja"],
    ["Kunusa", "Harufu ya mahindi yanayochomwa"],
    ["Kuonja", "Ndizi tamu na maembe matamu"],
    ["Kugusa", "Matunda laini na mboga baridi"],
  ],
  "Kutumia milango ya fahamu",
);

const inshaMaelezo = makeConcept({
  slug: "k8-insha-ya-maelezo",
  title: "Insha ya maelezo",
  summary:
    "Eleza mahali, mtu au kitu kwa kutumia milango ya fahamu, lugha ya picha na aya zilizopangwa vizuri.",
  lesson: {
    objectives: [
      "Kueleza sifa za insha ya maelezo",
      "Kutumia milango ya fahamu kuelezea kwa ufasaha",
      "Kuandika insha ya maelezo yenye utangulizi, kiini na hitimisho",
    ],
    explanation: [
      "Insha ya maelezo ni insha inayochora picha ya mahali, mtu, kitu au tukio kwa maneno. Msomaji anapaswa kuhisi kama yupo mahali palipoelezwa. Mifano ya mada ni 'Soko la kijiji changu', 'Ziwa Victoria' au 'Mwalimu wangu wa Kiswahili'.",
      "Ili kuandika insha nzuri ya maelezo, tumia milango ya fahamu: kuona, kusikia, kunusa, kuonja na kugusa. Kwa mfano, badala ya kusema 'Soko lilikuwa na watu wengi', andika 'Wauzaji walipaza sauti, harufu ya mahindi ikichanganyika na kelele za wateja.' Maelezo kama haya humfanya msomaji ayaone.",
      "Insha ina aya tatu kuu. Utangulizi hutaja unachoeleza na kuvutia msomaji. Kiini kina aya moja au zaidi za maelezo, kila moja ikihusu jambo moja. Hitimisho hutoa maoni ya mwisho au hisia kuhusu ulichoeleza.",
      "Tumia vivumishi, vielezi na tamathali za semi, kama tashbihi ('uso wake ulingara kama jua'). Epuka kurudia maneno yaleyale. Hakikisha tahajia na viakifishi ni sahihi.",
    ],
    keyFacts: [
      {
        title: "Milango ya fahamu",
        statement: "Kuona, kusikia, kunusa, kuonja na kugusa.",
      },
      {
        title: "Muundo",
        statement: "Utangulizi, kiini (aya za maelezo) na hitimisho.",
      },
      {
        title: "Lugha ya picha",
        statement: "Vivumishi, vielezi na tashbihi hufanya maelezo yawe hai.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha sentensi 'Soko lilikuwa na kelele' ili itumie lugha ya picha.",
      diagram: milangoJedwali,
      steps: [
        "Chagua mlango wa fahamu: kusikia.",
        "Ongeza maelezo mahususi: nani alikuwa anapiga kelele na vipi.",
      ],
      answer:
        "Wauzaji walipaza sauti zao wakiita wateja, nao watoto wakacheka kwa kelele.",
    },
    commonMistakes: [
      "Kusimulia hadithi badala ya kuelezea",
      "Kutumia sentensi fupi zisizo na picha, kama 'Soko ni kubwa'",
      "Kuacha hitimisho au kuchanganya mawazo katika aya moja",
    ],
    realLifeLink:
      "Mwandishi wa habari huelezea tukio kwa wasikilizaji wa redio, naye mwongozaji wa watalii huelezea mbuga ya wanyama. Wote hutumia maelezo ya wazi.",
    diagrams: [
      img(
        LANG_IMG.market,
        "Soko la kijiji nchini Kenya lenye wauzaji na wanunuzi",
        "Soko ni mada nzuri ya insha ya maelezo.",
      ),
      hatuaInsha(false),
      milangoJedwali,
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Onyesha, usiseme",
      statement:
        "Tumia milango ya fahamu kuonyesha unachoeleza badala ya kukitaja tu.",
    },
    {
      kind: "convention",
      title: "Muundo wa insha",
      statement: "Insha ina utangulizi, kiini na hitimisho.",
    },
  ],
  questions: [
    swali(
      "kis8-maelezo-1",
      "foundation",
      "Ni milango mingapi ya fahamu inayotumika katika insha ya maelezo?",
      mcq(["Mitatu", "Minne", "Mitano", "Sita"], 2),
      "Mitano",
      "Kuona, kusikia, kunusa, kuonja na kugusa ni mitano.",
    ),
    swali(
      "kis8-maelezo-2",
      "foundation",
      "Taja mlango wa fahamu unaohusika na harufu.",
      text(["kunusa", "pua", "kuvuta harufu", "harufu"]),
      "kunusa",
      "Harufu hunusiwa kwa pua.",
    ),
    chagua(
      "kis8-maelezo-3",
      "standard",
      "Insha ya maelezo ya mfano ina aya ngapi?",
      ["Moja", "Mbili", "Tatu", "Nne"],
      2,
      "Insha imegawanyika katika utangulizi, kiini na hitimisho.",
      ishaMfano,
    ),
    chagua(
      "kis8-maelezo-4",
      "standard",
      "Chati inaonyesha hatua za kuandika insha ya maelezo. Hatua ipi inakosekana?",
      ["Panga aya", "Futa mada", "Andika hitimisho pekee", "Imba wimbo"],
      0,
      "Baada ya kutumia milango ya fahamu, tunapanga aya kabla ya kuandika kwa lugha ya picha.",
      hatuaInsha(true),
    ),
    chagua(
      "kis8-maelezo-5",
      "standard",
      "Katika insha ya mfano, kauli 'harufu ya mahindi yanayochomwa' inatumia mlango upi wa fahamu?",
      ["Kuona", "Kusikia", "Kunusa", "Kugusa"],
      2,
      "Harufu hunusiwa; kwa hivyo ni kunusa.",
      ishaMfano,
    ),
    chagua(
      "kis8-maelezo-6",
      "advanced",
      "Ni sentensi ipi inayoelezea soko kwa lugha ya picha kuliko zingine?",
      [
        "Soko lilikuwa kubwa.",
        "Soko lilikuwa na watu.",
        "Wauzaji walipaza sauti wakiita wateja huku harufu ya mahindi ikijaa hewani.",
        "Nilikwenda sokoni jana.",
      ],
      2,
      "Sentensi hii inatumia kusikia na kunusa kuchora picha.",
      milangoJedwali,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Insha ya mazungumzo (dayalojia)                                 */
/* ------------------------------------------------------------------ */

const dayalojia = (missing: boolean): Diagram =>
  passage(
    "dialogue",
    [
      "Juma: Habari za asubuhi, Neema?",
      missing ? "[?]" : "Neema: Nzuri, Juma. Je, umemaliza kazi ya Kiswahili?",
      "Juma: Bado kidogo. Ninahitaji kitabu cha rejeleo kutoka maktabani.",
      "Neema: Twende pamoja. Mimi pia nataka kuazima kitabu.",
      "Juma: Sawa. Tutakutana mlangoni baada ya kengele.",
    ],
    { title: "Mazungumzo ya wanafunzi" },
  );

const kanuniDayalojia = table(
  ["Kanuni", "Mfano"],
  [
    [
      "Andika jina la mzungumzaji kisha nukta mbili",
      "Juma: Habari za asubuhi?",
    ],
    ["Kila mzungumzaji aanze mstari mpya", "Neema: Nzuri, Juma."],
    ["Tumia viakifishi vya mazungumzo", "Je, umemaliza kazi?"],
    ["Mazungumzo yawe na mwanzo na mwisho", "Mwisho: Tutakutana mlangoni."],
  ],
  "Kanuni za kuandika dayalojia",
);

const mpangilioDayalojia = (missing: boolean) =>
  flow(
    "Hatua za kuandika dayalojia",
    [
      [
        "Chagua mada na wahusika",
        "Amua wazungumzaji ni nani na watazungumzia nini.",
        "people",
      ],
      [
        "Anza kwa salamu",
        "Wahusika wasalimiane kwa adabu kulingana na wakati na mahali.",
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Endeleza mazungumzo",
            "Kila mzungumzaji aulize au ajibu kwa zamu, bila kurukaruka mada.",
            "layers",
          ],
      [
        "Maliza kwa makubaliano",
        "Mazungumzo yamalizike kwa uamuzi au kuagana kwa heshima.",
        "check",
      ],
    ],
    {
      caption: "Dayalojia ni mazungumzo ya watu wawili au zaidi yaliyoandikwa.",
    },
  );

const insha = makeConcept({
  slug: "k8-insha-ya-mazungumzo",
  title: "Insha ya mazungumzo (dayalojia)",
  summary:
    "Andika mazungumzo kati ya wahusika kwa kutumia majina ya wazungumzaji, viakifishi sahihi na mpangilio wa zamu.",
  lesson: {
    objectives: [
      "Kueleza dayalojia ni nini",
      "Kutumia kanuni za kuandika mazungumzo",
      "Kuandika dayalojia fupi yenye mwanzo, kiini na mwisho",
    ],
    explanation: [
      "Dayalojia ni mazungumzo ya watu wawili au zaidi yaliyoandikwa kwenye karatasi. Hutumika katika tamthilia, hadithi na mijadala ya shule. Kuandika dayalojia kunamsaidia mwanafunzi kuwasiliana kwa ufasaha na kutumia lugha ya mazungumzo ipasavyo.",
      "Kila mzungumzaji huandikwa kwenye mstari mpya. Jina lake hufuatwa na nukta mbili, kisha maneno anayosema. Kwa mfano: 'Juma: Habari za asubuhi, Neema?' Hatuhitaji alama za nukuu (\" \") katika dayalojia ya aina hii. Kila mzungumzaji husema kwa zamu ili mazungumzo yaeleweke.",
      "Dayalojia nzuri ina mwanzo, kiini na mwisho. Mwanzo ni salamu na utambulisho wa mada. Kiini ni maswali na majibu yanayoendeleza mada. Mwisho ni makubaliano au kuagana. Kwa mfano, wanafunzi wawili wanaweza kupanga kwenda maktabani, kisha wakubaliane mahali pa kukutana.",
      "Tumia lugha inayofaa wahusika na hali. Wanafunzi wanaozungumza na mwalimu wanatumia heshima zaidi kuliko marafiki wawili. Viakifishi kama alama ya kuuliza (?) na alama ya mshangao (!) husaidia kuonyesha hisia.",
    ],
    keyFacts: [
      {
        title: "Jina na nukta mbili",
        statement:
          "Kila mstari huanza na jina la mzungumzaji kisha nukta mbili.",
      },
      {
        title: "Zamu",
        statement:
          "Wazungumzaji husema kwa zamu, kila mmoja kwenye mstari mpya.",
      },
      {
        title: "Muundo",
        statement:
          "Mwanzo (salamu), kiini (mada) na mwisho (makubaliano au kuagana).",
      },
    ],
    workedExample: {
      problem:
        "Andika mstari wa kwanza wa dayalojia ambapo Juma anamsalimia Neema asubuhi.",
      diagram: dayalojia(false),
      steps: [
        "Andika jina la mzungumzaji: Juma.",
        "Weka nukta mbili baada ya jina.",
        "Andika salamu inayofaa wakati: 'Habari za asubuhi, Neema?'",
      ],
      answer: "Juma: Habari za asubuhi, Neema?",
    },
    commonMistakes: [
      "Kusahau nukta mbili baada ya jina la mzungumzaji",
      "Kuandika wazungumzaji wawili katika mstari mmoja",
      "Kuandika mazungumzo bila mwisho au makubaliano",
    ],
    realLifeLink:
      "Maigizo ya shule, michezo ya redio na mijadala ya darasani hutumia dayalojia. Kuandika kwa usahihi huwasaidia wahusika kujua wanachopaswa kusema.",
    diagrams: [dayalojia(false), mpangilioDayalojia(false), kanuniDayalojia],
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa dayalojia",
      statement:
        "Jina la mzungumzaji, nukta mbili, kisha maneno anayosema kwenye mstari mpya.",
    },
  ],
  questions: [
    swali(
      "kis8-dayalojia-1",
      "foundation",
      "Baada ya jina la mzungumzaji katika dayalojia, tunaweka alama gani?",
      mcq(
        ["Nukta mbili (:)", "Koma (,)", "Nukta (.)", "Alama ya kuuliza (?)"],
        0,
      ),
      "Nukta mbili (:)",
      "Jina hufuatwa na nukta mbili.",
    ),
    swali(
      "kis8-dayalojia-2",
      "foundation",
      "Kila mzungumzaji huandikwa kwenye mstari wa aina gani?",
      text(["mpya", "mstari mpya", "wake", "tofauti"]),
      "mstari mpya",
      "Kila mzungumzaji huanza kwenye mstari mpya.",
    ),
    chagua(
      "kis8-dayalojia-3",
      "standard",
      "Katika dayalojia ya mfano, Juma anahitaji nini kutoka maktabani?",
      ["Daftari", "Kitabu cha rejeleo", "Kalamu", "Gazeti"],
      1,
      "Juma anasema anahitaji kitabu cha rejeleo.",
      dayalojia(false),
    ),
    chagua(
      "kis8-dayalojia-4",
      "standard",
      "Dayalojia ina pengo katika mstari wa pili. Ni jibu lipi linalofaa kwa Neema?",
      [
        "Nzuri, Juma. Je, umemaliza kazi ya Kiswahili?",
        "Nimeshiba.",
        "Mvua inanyesha.",
        "Sijui.",
      ],
      0,
      "Jibu linapaswa kuendana na salamu ya Juma na kuendeleza mada.",
      dayalojia(true),
    ),
    chagua(
      "kis8-dayalojia-5",
      "standard",
      "Chati inaonyesha hatua za kuandika dayalojia. Hatua ipi inakosekana kati ya salamu na makubaliano?",
      [
        "Endeleza mazungumzo",
        "Futa wahusika",
        "Andika wimbo",
        "Badilisha mada",
      ],
      0,
      "Baada ya salamu, mazungumzo huendelezwa kwa maswali na majibu.",
      mpangilioDayalojia(true),
    ),
    chagua(
      "kis8-dayalojia-6",
      "advanced",
      "Ni mstari upi umeandikwa kwa usahihi katika dayalojia?",
      [
        "Neema habari yako Juma",
        "Neema: Nzuri sana, Juma.",
        "Neema nzuri, Juma:",
        '"Nzuri" Neema.',
      ],
      1,
      "Jina, nukta mbili, kisha maneno ya mzungumzaji.",
      kanuniDayalojia,
    ),
  ],
});

/* ------------------------------------------------------------------ */

export const kuandika8: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "uandishi-wa-kiuamilifu",
      title: "Uandishi wa kiuamilifu",
      description: "Barua rasmi, matangazo na ilani.",
      concepts: [baruaRasmiConcept, tangazoConcept],
    },
    {
      slug: "insha-za-kubuni",
      title: "Insha za kubuni",
      description: "Insha ya maelezo na insha ya mazungumzo (dayalojia).",
      concepts: [inshaMaelezo, insha],
    },
  ],
};
