import type { StrandSeed } from "../../types.ts";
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

/* KICD Kiswahili Gredi 10, kipengele: Kuandika.
 * Vipengele vidogo: uandishi wa kiuamilifu; insha. */

/* ------------------------------------------------------------------ */
/* 1. Kumbukumbu za mkutano                                           */
/* ------------------------------------------------------------------ */

const kumbukumbuMfano = (swali: boolean) =>
  passage(
    "notice",
    [
      "KUMBUKUMBU ZA MKUTANO WA KLABU YA KISWAHILI ULIOFANYIKA KATIKA MAKTABA YA SHULE YA SEKONDARI YA MWANGAZA TAREHE 12/03/2026 SAA TATU ASUBUHI",
      "Walioudhuria: Atieno Odhiambo (Mwenyekiti), Juma Hassan (Katibu), Wanjiru Kamau, Otieno Were",
      "Waliotuma udhuru: Halima Mohamed",
      "Ajenda: 1. Kufungua mkutano 2. Kusoma kumbukumbu zilizopita 3. Mjadala wa siku ya Kiswahili 4. Mengineyo 5. Kufunga mkutano",
      swali
        ? "Kumb. 1/03/2026: [?]"
        : "Kumb. 1/03/2026: Mkutano ulifunguliwa saa tatu na dakika kumi na mwenyekiti kwa sala.",
      "Kumb. 2/03/2026: Kumbukumbu za mkutano uliopita zilisomwa na Juma Hassan, zikapitishwa baada ya Wanjiru Kamau kupendekeza na Otieno Were kuunga mkono.",
      "Kumb. 3/03/2026: Wanachama walijadili maandalizi ya Siku ya Kiswahili. Ilikubaliwa kuwa shindano la ushairi lifanyike tarehe 20/03/2026.",
      "Kumb. 4/03/2026: Mengineyo. Hakuna jambo lililotolewa.",
      "Kumb. 5/03/2026: Mwenyekiti alifunga mkutano saa nne na nusu asubuhi.",
      "Walithibitisha: Atieno Odhiambo (Mwenyekiti) ......... Tarehe ......... Juma Hassan (Katibu) ......... Tarehe .........",
    ],
    { title: "Mfano wa kumbukumbu" },
  );

const hatuaKumbukumbu = flow(
  "Mpangilio wa kumbukumbu za mkutano",
  [
    [
      "Kichwa",
      "Jina la mkutano, mahali, tarehe na saa vinaandikwa kwa herufi kubwa.",
      "check",
    ],
    [
      "Walioudhuria na waliotuma udhuru",
      "Orodha ya majina na vyeo, pamoja na wasiohudhuria waliotuma udhuru.",
      "people",
    ],
    [
      "Ajenda",
      "Orodha ya mambo yatakayojadiliwa, yakiwa na nambari.",
      "layers",
    ],
    [
      "Kumbukumbu zenyewe",
      "Kila ajenda hupewa nambari na maelezo mafupi kwa wakati uliopita.",
      "cog",
    ],
    [
      "Kufunga na kuthibitisha",
      "Saa ya kufunga, kisha sahihi na tarehe za mwenyekiti na katibu.",
      "timer",
    ],
  ],
  { caption: "Hatua tano za kuandika kumbukumbu." },
);

const kumbukumbu = makeConcept({
  slug: "k10-kumbukumbu",
  title: "Kumbukumbu za mkutano",
  summary:
    "Kumbukumbu ni rekodi rasmi ya yaliyojadiliwa na kuamuliwa katika mkutano. Jifunze muundo na lugha yake.",
  lesson: {
    objectives: [
      "Kueleza kumbukumbu za mkutano ni nini na kwa nini zinahitajika",
      "Kuandika kumbukumbu zenye muundo sahihi: kichwa, waliohudhuria, ajenda, kumbukumbu na kufunga",
      "Kutumia lugha rasmi, ya wakati uliopita na ya ufupi",
    ],
    explanation: [
      "Kumbukumbu za mkutano ni rekodi rasmi iliyoandikwa ya yaliyojadiliwa na kuamuliwa katika mkutano. Hutumika kama ushahidi wa baadaye na kuwakumbusha wanachama majukumu yao. Katibu wa mkutano ndiye huziandika kwa makini wakati wa mkutano.",
      "Muundo wa kumbukumbu una sehemu kuu: kichwa (jina la mkutano, mahali, tarehe na saa), walioudhuria na waliotuma udhuru, ajenda, kumbukumbu zenyewe zikiwa na nambari na hatimaye kufunga mkutano na sahihi. Kichwa huandikwa kwa herufi kubwa. Kila kumbukumbu hupewa nambari, kwa mfano Kumb. 3/03/2026.",
      "Lugha ya kumbukumbu ni rasmi na fupi. Hutumia wakati uliopita kwa sababu mambo yameshafanyika: “Mwenyekiti alifungua mkutano”, “Ilikubaliwa kuwa …”. Hutumia usemi wa taarifa, si usemi halisi, na hutumia nafsi ya tatu. Hakuna maoni binafsi ya mwandishi wala maneno yasiyo ya lazima.",
      "Mwisho wa kumbukumbu, mwenyekiti na katibu hutia sahihi na kuandika tarehe ili kuthibitisha kuwa kumbukumbu ni sahihi. Mkutano unaofuata, kumbukumbu hizi husomwa na kupitishwa kwa pendekezo la mwanachama mmoja na kuungwa mkono na mwingine.",
    ],
    keyFacts: [
      {
        title: "Kumbukumbu",
        statement:
          "Rekodi rasmi ya yaliyojadiliwa na kuamuliwa katika mkutano.",
      },
      {
        title: "Muundo",
        statement:
          "Kichwa, walioudhuria, ajenda, kumbukumbu zenye nambari, kufunga na sahihi.",
      },
      {
        title: "Lugha",
        statement: "Rasmi, fupi, wakati uliopita na usemi wa taarifa.",
      },
      {
        title: "Anayeandika",
        statement: "Katibu wa mkutano, na mwenyekiti huthibitisha.",
      },
    ],
    workedExample: {
      problem:
        "Andika kumbukumbu ya ajenda ya kufungua mkutano wa Klabu ya Kiswahili uliofunguliwa saa tatu na dakika kumi na mwenyekiti Atieno Odhiambo kwa sala.",
      diagram: hatuaKumbukumbu,
      steps: [
        "Anza na nambari ya kumbukumbu: Kumb. 1/03/2026.",
        "Tumia wakati uliopita na nafsi ya tatu: Mkutano ulifunguliwa …",
        "Taja saa na aliyefungua: saa tatu na dakika kumi na mwenyekiti.",
      ],
      answer:
        "Kumb. 1/03/2026: Mkutano ulifunguliwa saa tatu na dakika kumi na mwenyekiti kwa sala.",
    },
    commonMistakes: [
      "Kutumia wakati uliopo au usemi halisi, kwa mfano “Mwenyekiti anasema, ‘Karibuni’”",
      "Kusahau nambari za kumbukumbu au kuacha sahihi na tarehe mwishoni",
      "Kuandika maoni binafsi ya katibu badala ya kile kilichoamuliwa na mkutano",
    ],
    realLifeLink:
      "Katika klabu ya shule, bodi ya shule au chama cha wazazi, kumbukumbu husaidia kukumbuka maazimio na kuwajibisha viongozi.",
    diagrams: [
      kumbukumbuMfano(false),
      hatuaKumbukumbu,
      img(
        LANG_IMG.meeting,
        "Wanafunzi wa shule ya sekondari wakiwa katika mkutano rasmi",
        "Katibu huandika kumbukumbu wakati wa mkutano.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kumbukumbu",
      statement:
        "Kumbukumbu ni rekodi rasmi ya yaliyojadiliwa na kuamuliwa katika mkutano.",
    },
    {
      kind: "convention",
      title: "Lugha ya kumbukumbu",
      statement:
        "Kumbukumbu huandikwa kwa wakati uliopita, nafsi ya tatu na lugha rasmi na fupi.",
    },
  ],
  questions: [
    vq({
      key: "kis10-kumbukumbu-1",
      difficulty: "foundation",
      prompt: "Nani huandika kumbukumbu za mkutano?",
      answer: mcq(["Mwenyekiti", "Mweka hazina", "Katibu", "Mgeni rasmi"], 2),
      finalAnswer: "Katibu",
      steps: [
        s(
          "Katibu ndiye huandika yaliyojadiliwa",
          "Mwenyekiti huthibitisha kwa sahihi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kumbukumbu-2",
      difficulty: "foundation",
      prompt: "Kumbukumbu za mkutano huandikwa kwa wakati gani?",
      answer: mcq(["Uliopita", "Uliopo", "Ujao", "Wakati wowote"], 0),
      finalAnswer: "Uliopita",
      steps: [
        s("Mambo yameshafanyika", "Kwa hiyo hutumia wakati uliopita.", "B1"),
      ],
    }),
    vq({
      key: "kis10-kumbukumbu-3",
      difficulty: "standard",
      prompt:
        "Soma kumbukumbu. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: kumbukumbuMfano(true),
      answer: mcq(
        [
          "Mkutano ulifunguliwa saa tatu na dakika kumi na mwenyekiti kwa sala.",
          "Mwenyekiti anafungua mkutano.",
          "Mwenyekiti atafungua mkutano.",
          "Mwenyekiti alisema, “Tufungue mkutano.”",
        ],
        0,
      ),
      finalAnswer:
        "Mkutano ulifunguliwa saa tatu na dakika kumi na mwenyekiti kwa sala.",
      steps: [
        s(
          "Ajenda ya kwanza ni kufungua mkutano",
          "Huandikwa kwa wakati uliopita na nafsi ya tatu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kumbukumbu-4",
      difficulty: "standard",
      prompt:
        "Katika kumbukumbu, kwa nini jina la mkutano huandikwa kwa herufi kubwa?",
      answer: mcq(
        [
          "Ili lipendeze",
          "Ili litofautiane na ajenda",
          "Ili lionekane kama kichwa",
          "Ili liwe fupi",
        ],
        2,
      ),
      finalAnswer: "Ili lionekane kama kichwa",
      steps: [
        s(
          "Kichwa cha kumbukumbu hutambulisha mkutano",
          "Huandikwa kwa herufi kubwa ili kuonekana wazi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kumbukumbu-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi ya kumbukumbu iko katika lugha sahihi?",
      answer: mcq(
        [
          "Katibu alisema, “Tutaanza kujadili ada.”",
          "Wanachama wanajadili ada ya klabu sasa.",
          "Wanachama walijadili ada ya klabu na kukubaliana iwe shilingi hamsini.",
          "Nafikiri ada ni kubwa mno.",
        ],
        2,
      ),
      finalAnswer:
        "Wanachama walijadili ada ya klabu na kukubaliana iwe shilingi hamsini.",
      steps: [
        s(
          "Wakati uliopita, nafsi ya tatu na usemi wa taarifa",
          "Sentensi hii inaeleza lililoamuliwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kumbukumbu-6",
      difficulty: "advanced",
      prompt:
        "Andika kumbukumbu ya sentensi moja ya kufunga mkutano: mwenyekiti Atieno Odhiambo alifunga mkutano saa nne na nusu asubuhi (Kumb. 5/03/2026). Anza na “Mkutano”.",
      diagram: kumbukumbuMfano(false),
      answer: text([
        "Mkutano ulifungwa saa nne na nusu asubuhi na mwenyekiti",
        "Mkutano ulifungwa na mwenyekiti saa nne na nusu asubuhi",
        "Mkutano ulifungwa saa nne na nusu asubuhi na mwenyekiti Atieno Odhiambo",
        "Mkutano ulifungwa na mwenyekiti Atieno Odhiambo saa nne na nusu asubuhi",
      ]),
      finalAnswer: "Mkutano ulifungwa saa nne na nusu asubuhi na mwenyekiti",
      steps: [
        s("Tumia kauli ya kutendwa na wakati uliopita", "Ulifungwa.", "M1"),
        s(
          "Taja saa na aliyefunga",
          "Saa nne na nusu asubuhi na mwenyekiti.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ripoti                                                          */
/* ------------------------------------------------------------------ */

const ripotiMfano = (swali: boolean) =>
  passage(
    "notice",
    [
      "RIPOTI KUHUSU UTUNZAJI WA MAZINGIRA KATIKA SHULE YA SEKONDARI YA MWANGAZA",
      "Kwa: Mwalimu Mkuu",
      "Kutoka kwa: Katibu wa Klabu ya Mazingira",
      "Tarehe: 05/04/2026",
      "UTANGULIZI: Ripoti hii inaeleza kazi ya kupanda miti iliyofanywa shuleni kati ya tarehe 1 na 3 Aprili 2026.",
      "MAFANIKIO: Wanafunzi sitini walipanda miche mia mbili ya miti, na asilimia themanini ya miche hiyo imeota.",
      "CHANGAMOTO: Maji yalikuwa haba na wanafunzi wengine walichelewa kufika.",
      swali
        ? "[?]: Shule inunue matangi mawili ya maji na ratiba ya kumwagilia miche iandaliwe."
        : "MAPENDEKEZO: Shule inunue matangi mawili ya maji na ratiba ya kumwagilia miche iandaliwe.",
      "HITIMISHO: Kazi hii imeboresha mazingira ya shule na inapaswa kuendelezwa.",
      "Jina: Juma Hassan   Sahihi: .........   Cheo: Katibu",
    ],
    { title: "Mfano wa ripoti" },
  );

const mtiWaRipoti = net(
  "Kuchagua aina ya uandishi rasmi",
  [
    ["start", "Uandishi rasmi", 0.5, 0, "search"],
    ["d1", "Unaeleza yaliyotokea mkutanoni?", 0.5, 0.25, "search", "decision"],
    ["kumb", "Kumbukumbu", 0.12, 0.25, "check", "result"],
    [
      "d2",
      "Unaeleza uchunguzi au tukio kwa aliyekuagiza?",
      0.65,
      0.55,
      "search",
      "decision",
    ],
    ["ripoti", "Ripoti", 0.35, 0.55, "layers", "result"],
    ["nyingine", "Aina nyingine", 0.9, 0.85, "layers", "result"],
  ],
  [
    ["start", "d1"],
    ["d1", "kumb", "Ndiyo"],
    ["d1", "d2", "Hapana"],
    ["d2", "ripoti", "Ndiyo"],
    ["d2", "nyingine", "Hapana"],
  ],
  [
    [
      "Kumbukumbu",
      "Huandikwa na katibu wakati wa mkutano ili kuhifadhi maazimio.",
      "check",
    ],
    [
      "Ripoti",
      "Huandikwa baada ya uchunguzi, tukio au shughuli ili kuwajulisha wahusika.",
      "layers",
    ],
  ],
  {
    aspect: 0.8,
    caption:
      "Kumbukumbu na ripoti ni tofauti: ya kwanza ni ya mkutano, ya pili ni ya uchunguzi au tukio.",
  },
);

const ripoti = makeConcept({
  slug: "k10-ripoti",
  title: "Ripoti",
  summary:
    "Ripoti ni maelezo rasmi ya uchunguzi, tukio au shughuli kwa mtu au kikundi kilichoagiza. Jifunze muundo, lugha na mapendekezo.",
  lesson: {
    objectives: [
      "Kueleza ripoti ni nini na malengo yake",
      "Kuandika ripoti yenye kichwa, utangulizi, mwili, mapendekezo na hitimisho",
      "Kutofautisha ripoti na kumbukumbu",
    ],
    explanation: [
      "Ripoti ni maelezo rasmi yaliyoandikwa kuhusu uchunguzi, tukio au shughuli, yanayowasilishwa kwa mtu au kikundi kilichoagiza. Kwa mfano, katibu wa klabu anaweza kumwandikia mwalimu mkuu ripoti kuhusu shughuli ya kupanda miti. Lengo ni kutoa taarifa sahihi na kupendekeza hatua za kuchukuliwa.",
      "Muundo wa ripoti una: kichwa kinachotaja mada, anayeandikiwa (Kwa), anayeandika (Kutoka kwa) na tarehe, utangulizi unaoeleza lengo, mwili wenye mafanikio na changamoto, mapendekezo, hitimisho, na jina, sahihi na cheo cha mwandishi. Vichwa vidogo huandikwa kwa herufi kubwa ili kurahisisha usomaji.",
      "Lugha ya ripoti ni rasmi, sahihi na ya ufupi. Hutumia wakati uliopita kwa yaliyotokea na wakati ujao au hali ya amri kwa mapendekezo. Ripoti hutumia nafsi ya tatu na hutegemea ukweli, kama idadi na tarehe, si hisia. Mfano: “Wanafunzi sitini walipanda miche mia mbili.”",
      "Mapendekezo ni sehemu muhimu: yanaeleza hatua mahususi za kutatua changamoto. Mfano: “Shule inunue matangi mawili ya maji.” Ripoti isiyo na mapendekezo haitimizi lengo lake kikamilifu. Tofauti na kumbukumbu, ripoti haiandikwi wakati wa mkutano bali baada ya uchunguzi au tukio.",
    ],
    keyFacts: [
      {
        title: "Ripoti",
        statement:
          "Maelezo rasmi ya uchunguzi, tukio au shughuli kwa aliyeagiza.",
      },
      {
        title: "Muundo",
        statement:
          "Kichwa, Kwa, Kutoka kwa, tarehe, utangulizi, mwili, mapendekezo, hitimisho, sahihi.",
      },
      {
        title: "Lugha",
        statement: "Rasmi, sahihi, nafsi ya tatu, yenye ukweli na idadi.",
      },
      {
        title: "Mapendekezo",
        statement: "Hatua mahususi za kutatua changamoto zilizotajwa.",
      },
    ],
    workedExample: {
      problem:
        "Andika mapendekezo mawili ya ripoti kuhusu uchafu wa mazingira katika soko la Kibera.",
      steps: [
        "Tambua changamoto: taka hazizolewi mara kwa mara na hakuna vyoo vya kutosha.",
        "Pendekeza hatua mahususi kwa kila changamoto, kwa wakati ujao au hali ya amri.",
        "Weka mapendekezo kwa nambari na kwa herufi kubwa kama kichwa kidogo.",
      ],
      answer:
        "MAPENDEKEZO: 1. Baraza la mji lizoe taka kila siku. 2. Vyoo vya kisasa vijengwe sokoni.",
    },
    commonMistakes: [
      "Kuacha mapendekezo au kuyaandika bila hatua mahususi",
      "Kuchanganya ripoti na kumbukumbu: ripoti hutolewa kwa aliyeagiza baada ya shughuli",
      "Kutumia lugha ya mazungumzo au ya hisia badala ya lugha rasmi yenye ukweli",
    ],
    realLifeLink:
      "Klabu za shule, vyama vya kijamii na ofisi za serikali hutumia ripoti kutoa taarifa na kuamua hatua za kuchukua.",
    diagrams: [ripotiMfano(false), mtiWaRipoti],
  },
  principles: [
    {
      kind: "definition",
      title: "Ripoti",
      statement:
        "Ripoti ni maelezo rasmi ya uchunguzi, tukio au shughuli yanayowasilishwa kwa aliyeagiza.",
    },
    {
      kind: "convention",
      title: "Mapendekezo",
      statement: "Ripoti kamili ina mapendekezo mahususi na hitimisho.",
    },
  ],
  questions: [
    vq({
      key: "kis10-ripoti-1",
      difficulty: "foundation",
      prompt: "Ripoti huandikiwa nani?",
      answer: mcq(
        [
          "Rafiki wa karibu",
          "Aliyeagiza ripoti",
          "Kila mtu mtaani",
          "Mwandishi mwenyewe",
        ],
        1,
      ),
      finalAnswer: "Aliyeagiza ripoti",
      steps: [
        s(
          "Ripoti hutolewa kwa mhusika aliyeitisha",
          "Kwa mfano mwalimu mkuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ripoti-2",
      difficulty: "foundation",
      prompt: "Sehemu ipi ya ripoti hutoa hatua za kutatua changamoto?",
      answer: mcq(["Utangulizi", "Mapendekezo", "Kichwa", "Sahihi"], 1),
      finalAnswer: "Mapendekezo",
      steps: [
        s(
          "Mapendekezo hutaja hatua za kuchukuliwa",
          "Ni sehemu muhimu ya ripoti.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ripoti-3",
      difficulty: "standard",
      prompt:
        "Soma ripoti. Mahali palipoandikwa ? panapaswa kuandikwa kichwa kidogo gani?",
      diagram: ripotiMfano(true),
      answer: mcq(["UTANGULIZI", "MAFANIKIO", "MAPENDEKEZO", "HITIMISHO"], 2),
      finalAnswer: "MAPENDEKEZO",
      steps: [
        s(
          "Sentensi inapendekeza hatua za kuchukuliwa",
          "Kichwa kidogo ni MAPENDEKEZO.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ripoti-4",
      difficulty: "standard",
      prompt: "Tazama mti wa maamuzi. Ripoti na kumbukumbu hutofautianaje?",
      diagram: mtiWaRipoti,
      answer: mcq(
        [
          "Kumbukumbu ni ya mkutano; ripoti ni ya uchunguzi au tukio kwa aliyeagiza",
          "Hakuna tofauti",
          "Ripoti huandikwa mkutanoni; kumbukumbu huandikwa baadaye",
          "Kumbukumbu ina mapendekezo tu",
        ],
        0,
      ),
      finalAnswer:
        "Kumbukumbu ni ya mkutano; ripoti ni ya uchunguzi au tukio kwa aliyeagiza",
      steps: [
        s(
          "Kumbukumbu huhifadhi maazimio ya mkutano",
          "Ripoti huwajulisha wahusika kuhusu uchunguzi au tukio.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ripoti-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi inafaa katika ripoti rasmi?",
      answer: mcq(
        [
          "Wanafunzi sitini walipanda miche mia mbili ya miti.",
          "Ilikuwa raha sana, yaani kupanda miti!",
          "Mimi nilichoka sana jana.",
          "Haya jamani, tupande miti!",
        ],
        0,
      ),
      finalAnswer: "Wanafunzi sitini walipanda miche mia mbili ya miti.",
      steps: [
        s(
          "Sentensi hii ni rasmi na ina idadi",
          "Ripoti hutegemea ukweli na lugha rasmi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ripoti-6",
      difficulty: "advanced",
      prompt:
        "Andika neno moja linalokosekana: Ripoti hutiwa sahihi na mwandishi pamoja na jina na ___ chake.",
      answer: text(["cheo", "Cheo"]),
      finalAnswer: "cheo",
      steps: [
        s(
          "Mwisho wa ripoti huwa na jina na sahihi",
          "Hivyo mwandishi hutambulika.",
          "M1",
        ),
        s("Cheo huonyesha nafasi ya mwandishi", "Kwa mfano Katibu.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Insha ya mjadala                                                */
/* ------------------------------------------------------------------ */

const mjadalaJedwali = (swali: boolean) =>
  table(
    ["Sehemu", "Maelezo"],
    [
      [
        "Kichwa",
        "Hoja ya mjadala, kwa mfano “Simu za mkononi zipigwe marufuku shuleni.”",
      ],
      ["Utangulizi", "Eleza hoja na onyesha msimamo wako"],
      [swali ? "?" : "Hoja za kuunga mkono", "Hoja tatu au zaidi zenye mifano"],
      ["Hoja za kupinga", "Hoja za upande wa pili, zikijibiwa"],
      ["Hitimisho", "Rudia msimamo wako kwa muhtasari"],
    ],
    "Muundo wa insha ya mjadala",
  );

const hatuaMjadala = flow(
  "Hatua za kuandika insha ya mjadala",
  [
    [
      "Soma kichwa",
      "Elewa hoja na uamue kama utaunga mkono au kupinga.",
      "search",
    ],
    [
      "Orodhesha hoja",
      "Andika hoja tatu au nne zenye mifano ya Kenya.",
      "layers",
    ],
    [
      "Andika utangulizi",
      "Eleza mada na msimamo wako kwa sentensi mbili au tatu.",
      "check",
    ],
    [
      "Andika aya za hoja",
      "Kila aya ina hoja moja, ufafanuzi na mfano.",
      "cog",
    ],
    ["Hitimisha", "Rudia msimamo wako, bila kuleta hoja mpya.", "timer"],
  ],
  { caption: "Hatua tano za kuandika insha ya mjadala." },
);

const inshaMjadala = makeConcept({
  slug: "k10-insha-mjadala",
  title: "Insha ya mjadala",
  summary:
    "Insha ya mjadala hutoa hoja za kuunga mkono au kupinga mada, kwa mpangilio wa kimantiki. Jifunze muundo na mbinu za kushawishi.",
  lesson: {
    objectives: [
      "Kueleza insha ya mjadala ni nini",
      "Kuandika utangulizi, aya za hoja na hitimisho kwa mpangilio sahihi",
      "Kutumia viunganishi na mifano kuimarisha hoja",
    ],
    explanation: [
      "Insha ya mjadala ni insha ambayo mwandishi hutoa hoja za kuunga mkono au kupinga mada fulani. Mada huwa kauli yenye mjadala, kwa mfano “Simu za mkononi zipigwe marufuku shuleni.” Mwandishi huchagua msimamo mmoja na kuutetea kwa hoja za kimantiki.",
      "Muundo una utangulizi, aya za hoja na hitimisho. Utangulizi hueleza mada na kutaja msimamo. Kila aya ya hoja ina sentensi ya mada, ufafanuzi na mfano halisi, kwa mfano shuleni mwako au Kenya. Hitimisho hurudia msimamo kwa muhtasari bila kuleta hoja mpya.",
      "Lugha ya mjadala hutumia viunganishi vinavyoongoza mawazo: kwanza, pili, aidha, zaidi ya hayo, hata hivyo, kwa upande mwingine, kwa hiyo, hatimaye. Mwandishi mzuri hukubali hoja ya upande wa pili kisha kuipinga kwa ushahidi, jambo linaloonyesha uelewa wa kina.",
      "Mfano wa hoja: “Kwanza, simu hupunguza umakini darasani. Wanafunzi wanaotumia simu hukosa maelezo ya mwalimu na alama zao hushuka. Hata hivyo, wengine husema simu husaidia kutafuta maarifa, lakini maktaba ya shule hufanya kazi hiyo bila kuvuruga masomo.” Hoja ina madai, ufafanuzi na jibu kwa upande wa pili.",
    ],
    keyFacts: [
      {
        title: "Insha ya mjadala",
        statement: "Insha inayotoa hoja za kuunga mkono au kupinga mada.",
      },
      {
        title: "Muundo",
        statement:
          "Utangulizi, aya za hoja (kuunga mkono na kupinga), hitimisho.",
      },
      {
        title: "Aya ya hoja",
        statement: "Sentensi ya mada, ufafanuzi na mfano.",
      },
      { title: "Hitimisho", statement: "Hurudia msimamo bila hoja mpya." },
    ],
    workedExample: {
      problem:
        "Andika sentensi ya utangulizi ya insha ya mjadala yenye kichwa “Elimu ya bure ni muhimu kwa maendeleo ya Kenya”, ukiunga mkono.",
      diagram: hatuaMjadala,
      steps: [
        "Eleza mada: elimu ya bure inamsaidia kila mtoto kwenda shule.",
        "Onyesha msimamo wazi: ninaunga mkono kauli hii kwa sababu tatu.",
        "Tumia lugha rasmi na usiweke hoja kamili katika utangulizi.",
      ],
      answer:
        "Elimu ya bure huwawezesha watoto wa kila familia kwenda shule; kwa hiyo ninaunga mkono kwa dhati kauli kuwa ni muhimu kwa maendeleo ya Kenya.",
    },
    commonMistakes: [
      "Kuandika hoja bila mifano ya kweli, hivyo kuifanya dhaifu",
      "Kuacha msimamo bila kuutetea au kubadilisha msimamo katikati ya insha",
      "Kuleta hoja mpya katika hitimisho badala ya kurudia msimamo",
    ],
    realLifeLink:
      "Mijadala ya shule, mabunge ya vijana na vipindi vya redio hutumia stadi hizi za kutoa hoja kwa ushawishi.",
    diagrams: [
      mjadalaJedwali(false),
      hatuaMjadala,
      img(
        LANG_IMG.debate,
        "Wanafunzi wakijadiliana darasani",
        "Mjadala wa darasani unahitaji hoja zenye mantiki.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya mjadala",
      statement:
        "Insha ya mjadala ni insha inayotoa hoja za kuunga mkono au kupinga mada.",
    },
    {
      kind: "convention",
      title: "Hitimisho",
      statement:
        "Hitimisho hurudia msimamo wa mwandishi bila kuleta hoja mpya.",
    },
  ],
  questions: [
    vq({
      key: "kis10-mjadala-1",
      difficulty: "foundation",
      prompt: "Insha ya mjadala hutoa nini?",
      answer: mcq(
        [
          "Hadithi ya kubuni",
          "Hoja za kuunga mkono au kupinga mada",
          "Maelezo ya picha",
          "Orodha ya vitu",
        ],
        1,
      ),
      finalAnswer: "Hoja za kuunga mkono au kupinga mada",
      steps: [
        s(
          "Mjadala hujengwa kwa hoja",
          "Mwandishi huchagua msimamo mmoja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mjadala-2",
      difficulty: "foundation",
      prompt: "Sehemu ipi ya insha ya mjadala hurudia msimamo wa mwandishi?",
      answer: mcq(["Utangulizi", "Aya ya hoja", "Kichwa", "Hitimisho"], 3),
      finalAnswer: "Hitimisho",
      steps: [
        s(
          "Hitimisho hukamilisha insha",
          "Hurudia msimamo kwa muhtasari.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mjadala-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sehemu gani?",
      diagram: mjadalaJedwali(true),
      answer: mcq(["Hoja za kuunga mkono", "Anwani", "Sahihi", "Tarehe"], 0),
      finalAnswer: "Hoja za kuunga mkono",
      steps: [
        s(
          "Baada ya utangulizi huja hoja za msimamo",
          "Hoja za kuunga mkono huja kabla ya hoja za kupinga.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mjadala-4",
      difficulty: "standard",
      prompt:
        "Ni kiunganishi kipi kinafaa kuonyesha kupinga hoja ya upande wa pili?",
      answer: mcq(["Aidha", "Zaidi ya hayo", "Hata hivyo", "Kwanza"], 2),
      finalAnswer: "Hata hivyo",
      steps: [
        s(
          "Hata hivyo huonyesha mgongano wa mawazo",
          "Huanzisha jibu kwa hoja ya upande wa pili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mjadala-5",
      difficulty: "standard",
      prompt: "Soma aya. Aya hii inakosa nini ili iwe hoja kamili?",
      diagram: passage(
        "prose",
        [
          "Simu hupunguza umakini darasani. [Wanafunzi wanaotumia simu hukosa maelezo ya mwalimu.] Hata hivyo, wengine husema simu husaidia kutafuta maarifa.",
        ],
        { title: "Aya ya hoja" },
      ),
      answer: mcq(
        [
          "Sentensi ya mada",
          "Mfano halisi wa Kenya na jibu kwa upande wa pili",
          "Anwani",
          "Hitimisho",
        ],
        1,
      ),
      finalAnswer: "Mfano halisi wa Kenya na jibu kwa upande wa pili",
      steps: [
        s(
          "Aya ina madai na ufafanuzi, lakini haina mfano halisi",
          "Pia inahitaji kujibu hoja ya wanaopinga.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mjadala-6",
      difficulty: "advanced",
      prompt:
        "Ni sentensi ipi inafaa zaidi kuwa sentensi ya mada ya aya inayopinga marufuku ya simu shuleni?",
      answer: mcq(
        [
          "Simu ni mbaya.",
          "Simu zikitumiwa vizuri huwasaidia wanafunzi kupata maarifa ya ziada nje ya darasa.",
          "Mimi nina simu nyumbani.",
          "Shule yetu ina maktaba kubwa.",
        ],
        1,
      ),
      finalAnswer:
        "Simu zikitumiwa vizuri huwasaidia wanafunzi kupata maarifa ya ziada nje ya darasa.",
      steps: [
        s(
          "Sentensi ya mada hutaja hoja moja wazi",
          "Inapinga marufuku kwa sababu mahususi.",
          "M1",
        ),
        s(
          "Inaweza kufafanuliwa kwa mfano",
          "Inaelekeza msomaji kuhusu aya inayofuata.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Insha ya hotuba                                                 */
/* ------------------------------------------------------------------ */

const hotubaMfano = (swali: boolean) =>
  passage(
    "prose",
    [
      "Mheshimiwa Mgeni Rasmi, walimu wenzangu, wazazi na wanafunzi wenzangu, hamjambo?",
      "Ninayo furaha kubwa kusimama mbele yenu leo katika siku ya Wazazi ya Shule ya Sekondari ya Mwangaza.",
      "Mada yangu ni umuhimu wa kutunza mazingira ya shule yetu.",
      "Kwanza, miti inatupa hewa safi na kivuli. Pili, usafi huzuia magonjwa. Mwisho, mazingira mazuri hutuvutia kusoma kwa bidii.",
      swali
        ? "[?]"
        : "Kwa hiyo ninawaomba kila mmoja wetu apande mti mmoja kila muhula.",
      "Asanteni kwa kunisikiliza. Mungu awabariki.",
    ],
    { title: "Hotuba fupi ya mwanafunzi" },
  );

const hatuaHotuba = flow(
  "Muundo wa hotuba",
  [
    [
      "Salamu na utambulisho",
      "Waamkie wasikilizaji kwa vyeo vyao kwa mpangilio: mgeni rasmi, walimu, wazazi, wanafunzi.",
      "people",
    ],
    ["Utangulizi", "Eleza mada na sababu ya kuzungumza.", "check"],
    ["Mwili", "Toa hoja zako kwa mpangilio, kila moja ikiwa na mfano.", "cog"],
    [
      "Wito wa kuchukua hatua",
      "Waombe wasikilizaji kufanya jambo mahususi.",
      "zap",
    ],
    [
      "Hitimisho na shukrani",
      "Washukuru wasikilizaji na ufunge kwa heshima.",
      "timer",
    ],
  ],
  { caption: "Muundo wa hotuba kwa hatua tano." },
);

const inshaHotuba = makeConcept({
  slug: "k10-insha-hotuba",
  title: "Insha ya hotuba",
  summary:
    "Hotuba ni maneno yaliyotayarishwa kutolewa mbele ya hadhira. Jifunze muundo, lugha ya kushawishi na mbinu za kuvutia wasikilizaji.",
  lesson: {
    objectives: [
      "Kueleza hotuba ni nini na kutambua aina zake",
      "Kuandika hotuba yenye salamu, utangulizi, mwili, wito na hitimisho",
      "Kutumia mbinu za lugha za kuvutia hadhira",
    ],
    explanation: [
      "Hotuba ni maneno yaliyotayarishwa kutolewa kwa mdomo mbele ya hadhira kuhusu mada fulani. Katika mazingira ya Kenya, hotuba hutolewa katika siku za wazazi, mikutano ya vijiji, sherehe za kitaifa na harusi. Insha ya hotuba ni hotuba iliyoandikwa kwa mpangilio kamili.",
      "Muundo wa hotuba huanza na salamu zinazotaja wageni kwa vyeo vyao kwa mpangilio: “Mheshimiwa Mgeni Rasmi, walimu wenzangu, wazazi na wanafunzi wenzangu”. Kisha huja utangulizi wa mada, mwili wenye hoja kuu, wito wa kuchukua hatua na hitimisho lenye shukrani. Hotuba huanza na kuishia kwa heshima.",
      "Lugha ya hotuba inapaswa kuwa ya wazi, ya kushawishi na rahisi kusikilizwa. Hutumia sentensi fupi, maswali ya balagha, nafsi ya kwanza na ya pili (mimi, sisi, ninyi), methali na takriri (kurudia maneno). Mfano: “Tukitunza mazingira, mazingira yatatutunza.” Jambo kuu ni kuvutia wasikilizaji tangu mwanzo.",
      "Katika mtihani wa KCSE, hotuba huandikwa kwa mpangilio huo huo, na mwandishi hukumbuka kutaja wasikilizaji, mahali na tukio. Hotuba nzuri ina mwito mahususi unaowaelekeza wasikilizaji, kwa mfano “Tuanze leo kupanda miti.”",
    ],
    keyFacts: [
      {
        title: "Hotuba",
        statement: "Maneno yaliyotayarishwa kutolewa mbele ya hadhira.",
      },
      {
        title: "Muundo",
        statement:
          "Salamu, utangulizi, mwili, wito wa kuchukua hatua, hitimisho na shukrani.",
      },
      {
        title: "Salamu",
        statement: "Hutaja wageni kwa vyeo vyao, kuanzia mgeni rasmi.",
      },
      {
        title: "Mbinu za lugha",
        statement: "Maswali ya balagha, methali, takriri na sentensi fupi.",
      },
    ],
    workedExample: {
      problem:
        "Andika salamu za kuanzia hotuba ya Siku ya Wazazi shuleni, mgeni rasmi akiwa Mheshimiwa Kamau.",
      diagram: hatuaHotuba,
      steps: [
        "Anza na mgeni rasmi kwa heshima: Mheshimiwa Mgeni Rasmi.",
        "Taja walimu, wazazi na wanafunzi kwa mpangilio wa vyeo.",
        "Ongeza salamu ya hamjambo ili kuvutia hadhira.",
      ],
      answer:
        "Mheshimiwa Mgeni Rasmi, walimu wenzangu, wazazi na wanafunzi wenzangu, hamjambo?",
    },
    commonMistakes: [
      "Kuacha salamu au kuzitaja bila mpangilio wa vyeo",
      "Kuandika hotuba kama insha ya kawaida bila kuwahutubia wasikilizaji",
      "Kukosa wito wa kuchukua hatua, hivyo hotuba kuwa taarifa tu",
    ],
    realLifeLink:
      "Hotuba hutolewa katika siku za wazazi, mikutano ya baraza la wanafunzi na sherehe za Jamhuri; ujuzi huu hukujengea uongozi.",
    diagrams: [
      hotubaMfano(false),
      hatuaHotuba,
      img(
        LANG_IMG.storyteller,
        "Msimulizi akizungumza mbele ya watu",
        "Hotuba hutolewa mbele ya hadhira.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Hotuba",
      statement:
        "Hotuba ni maneno yaliyotayarishwa kutolewa kwa mdomo mbele ya hadhira.",
    },
    {
      kind: "convention",
      title: "Salamu",
      statement:
        "Salamu za hotuba huanza na mgeni rasmi na kuendelea kwa mpangilio wa vyeo.",
    },
  ],
  questions: [
    vq({
      key: "kis10-hotuba-1",
      difficulty: "foundation",
      prompt: "Hotuba huanza na nini?",
      answer: mcq(
        ["Shukrani", "Hitimisho", "Salamu kwa wasikilizaji", "Anwani ya posta"],
        2,
      ),
      finalAnswer: "Salamu kwa wasikilizaji",
      steps: [
        s(
          "Mzungumzaji huwaamkia wasikilizaji kwanza",
          "Salamu hutaja wageni kwa vyeo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hotuba-2",
      difficulty: "foundation",
      prompt: "Mbinu ipi ya lugha hutumia kuuliza swali bila kutarajia jibu?",
      answer: mcq(["Takriri", "Swali la balagha", "Methali", "Nahau"], 1),
      finalAnswer: "Swali la balagha",
      steps: [
        s(
          "Swali la balagha halitarajii jibu",
          "Linatumika kuvutia hadhira.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hotuba-3",
      difficulty: "standard",
      prompt:
        "Soma hotuba. Mahali palipoandikwa ? panapaswa kuandikwa sehemu gani ya hotuba?",
      diagram: hotubaMfano(true),
      answer: mcq(
        [
          "Salamu",
          "Wito wa kuchukua hatua, kwa mfano: Ninawaomba kila mmoja apande mti mmoja kila muhula.",
          "Anwani ya posta",
          "Sahihi ya katibu",
        ],
        1,
      ),
      finalAnswer:
        "Wito wa kuchukua hatua, kwa mfano: Ninawaomba kila mmoja apande mti mmoja kila muhula.",
      steps: [
        s(
          "Baada ya hoja huja wito",
          "Mzungumzaji huwaomba wasikilizaji kufanya jambo mahususi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hotuba-4",
      difficulty: "standard",
      prompt: "Ni mpangilio upi wa salamu za hotuba uko sahihi?",
      answer: mcq(
        [
          "Wanafunzi, wazazi, walimu, mgeni rasmi",
          "Mgeni rasmi, walimu, wazazi, wanafunzi",
          "Walimu, mgeni rasmi, wanafunzi, wazazi",
          "Wazazi, wanafunzi, mgeni rasmi, walimu",
        ],
        1,
      ),
      finalAnswer: "Mgeni rasmi, walimu, wazazi, wanafunzi",
      steps: [
        s(
          "Mgeni rasmi hutajwa kwanza kwa heshima",
          "Kisha wengine kwa mpangilio wa vyeo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hotuba-5",
      difficulty: "standard",
      prompt:
        "Katika hotuba, nafsi ipi hutumika zaidi kuwahusisha wasikilizaji?",
      answer: mcq(
        [
          "Nafsi ya kwanza na ya pili",
          "Nafsi ya tatu tu",
          "Usemi halisi tu",
          "Hakuna nafsi",
        ],
        0,
      ),
      finalAnswer: "Nafsi ya kwanza na ya pili",
      steps: [
        s(
          "Mzungumzaji huwahutubia wasikilizaji moja kwa moja",
          "Hutumia mimi, sisi na ninyi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hotuba-6",
      difficulty: "advanced",
      prompt:
        "Andika neno moja linalokosekana: Sehemu ya mwisho ya hotuba hufungwa kwa kuwa na hitimisho na ___ kwa wasikilizaji.",
      answer: text(["shukrani", "Shukrani", "asante", "Asante"]),
      finalAnswer: "shukrani",
      steps: [
        s(
          "Hotuba hufungwa kwa heshima",
          "Mzungumzaji huwashukuru wasikilizaji.",
          "M1",
        ),
        s(
          "Shukrani hutolewa mwishoni",
          "Kwa mfano “Asanteni kwa kunisikiliza.”",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kuandika10: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "uandishi-wa-kiuamilifu",
      title: "Uandishi wa kiuamilifu",
      description: "Kumbukumbu za mkutano na ripoti.",
      concepts: [kumbukumbu, ripoti],
    },
    {
      slug: "insha",
      title: "Insha",
      description: "Insha ya mjadala na insha ya hotuba.",
      concepts: [inshaMjadala, inshaHotuba],
    },
  ],
};
