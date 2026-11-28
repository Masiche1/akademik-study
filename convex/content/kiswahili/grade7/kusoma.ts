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

/* KICD Kiswahili Gredi ya 7, mkondo: Kusoma.
 * Vijimkondo: kusoma kwa ufahamu; kusoma kwa kina (novela). */

/* ------------------------------------------------------------------ */
/* Vifungu vya pamoja                                                 */
/* ------------------------------------------------------------------ */

const ufahamuLamu = passage(
  "prose",
  [
    "Kisiwa cha Lamu kiko pwani ya Kenya, katika Bahari Hindi. Ni mojawapo ya miji ya zamani zaidi ya Waswahili, na watu huja kutoka sehemu nyingi duniani kuiona.",
    "Barabara za mji wa Lamu ni nyembamba sana, na hakuna magari. Watu hutembea kwa miguu au hutumia punda kubeba mizigo. Wavuvi huondoka alfajiri kwa majahazi yao ili kuvua samaki, na wakirudi adhuhuri huuza samaki sokoni.",
    'Mzee Bakari ni nahodha wa jahazi hilo. Amevua samaki kwa miaka thelathini. Anasema, "Bahari ni shule yangu. Imenifundisha subira na ujasiri." Mjukuu wake Amina humsaidia kusuka nyavu kila Jumamosi.',
    "Wageni wengi hufurahia vyakula vya Lamu, kama pweza wa nazi na wali wa nazi. Pia hupenda kuona majumba ya kale yaliyojengwa kwa mawe ya matumbawe. Serikali na wakazi wanatunza mji huu ili vizazi vijavyo viufurahie.",
  ],
  { title: "Mji wa Lamu" },
);

const ufupishoMaktaba = passage(
  "prose",
  [
    "Maktaba ni mahali muhimu sana shuleni na katika jamii. Katika maktaba, wanafunzi hupata vitabu vya hadithi, vya sayansi na vya historia. Wanaweza kusoma kwa utulivu bila kusumbuliwa na kelele.",
    "Mwanafunzi anayesoma vitabu vingi hupanua msamiati wake. Pia huboresha uandishi na uzungumzaji wake. Zaidi ya hayo, usomaji hukuza fikra na kumwezesha mtu kujifunza kuhusu tamaduni mbalimbali.",
    "Ili maktaba idumu, kila mtumiaji anapaswa kufuata sheria. Asipige kelele, asichane kurasa na arudishe kitabu kwa wakati. Mtu anayetunza vitabu huwapa wengine nafasi ya kusoma pia.",
  ],
  { title: "Faida za maktaba" },
);

const vidokezoTable = (missing: boolean) =>
  table(
    ["Aya", "Wazo kuu", "Maelezo ya ziada"],
    [
      [
        "Aya ya 1",
        "Maktaba ni mahali muhimu",
        "Ina vitabu vya aina nyingi na utulivu",
      ],
      [
        "Aya ya 2",
        "Kusoma kuna faida nyingi",
        missing ? "?" : "Huongeza msamiati, huboresha uandishi na hukuza fikra",
      ],
      [
        "Aya ya 3",
        "Sheria za maktaba",
        "Kutopiga kelele, kutochana kurasa, kurudisha vitabu kwa wakati",
      ],
    ],
    "Mawazo makuu ya kila aya",
  );

const ufupishoFlow = (missing: boolean) =>
  flow(
    "Hatua za kuandika ufupisho",
    [
      [
        "Soma kifungu chote",
        "Soma kifungu chote kwa makini ili kuelewa ujumbe wake wote.",
        "eye",
      ],
      [
        "Tafuta wazo kuu la kila aya",
        "Mara nyingi wazo kuu liko katika sentensi ya kwanza ya aya. Lipigie mstari au liandike pembeni.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Ondoa mifano na maelezo ya ziada",
            "Acha mifano, nukuu na marudio. Chukua mawazo muhimu pekee.",
            "cross",
          ],
      [
        "Andika kwa maneno yako mwenyewe",
        "Unganisha mawazo makuu kwa sentensi fupi kwa maneno yako mwenyewe, bila kunakili sana.",
        "hand",
      ],
      [
        "Hakiki idadi ya maneno na usahihi",
        "Hesabu maneno, soma tena na usahihishe makosa ya tahajia na sarufi.",
        "check",
      ],
    ],
    {
      caption:
        "Ufupisho mzuri una mawazo makuu pekee na ni mfupi kuliko kifungu cha asili.",
    },
  );

const novelaExcerpt = passage(
  "prose",
  [
    "Kijiji cha Mwambao kilikuwa kimya jioni hiyo. Wimbi dogo lilipiga ufuoni polepole huku jua likizama nyuma ya mnazi mrefu.",
    "Juma, kijana wa miaka kumi na mitatu, aliketi kando ya jahazi la babake na kutazama bahari. Babake alikuwa amehitaji msaada wa kulifunga jahazi hilo, lakini Juma alikuwa amechelewa kutoka shuleni. Moyo wake ulikuwa mzito kwa majuto.",
    '"Baba, nisamehe," alisema Juma kwa sauti ya chini. "Nilikawia kwa sababu nilikuwa maktabani nikisoma."',
    'Mzee Hamisi alitabasamu. "Mwanangu, kusoma ni kuzuri. Lakini kumbuka, kazi ya nyumbani na ya shule vyote vina wakati wake. Nitakufundisha kuvua, nawe uendelee kusoma. Elimu na kazi huenda pamoja."',
    "Juma alishika kamba na kusaidia kulifunga jahazi. Kwa mara ya kwanza, alihisi kuwa mwanawe mwenye fahari.",
  ],
  { title: "Sehemu ya novela: Jahazi la Baba", source: "Maandishi ya mfano" },
);

const wahusikaTable = (missing: boolean) =>
  table(
    ["Mhusika", "Sifa", "Ushahidi katika kifungu"],
    [
      [
        "Juma",
        "Mtiifu na mwenye bidii ya masomo",
        "Anaomba msamaha na husoma maktabani",
      ],
      [
        "Mzee Hamisi",
        missing ? "?" : "Mwenye hekima na mpole",
        "Anamshauri mwanawe kwa upole",
      ],
      ["Mwandishi", "Msimulizi", "Anasimulia matukio ya kijiji cha Mwambao"],
    ],
    "Wahusika na sifa zao",
  );

const plotiFlow = (missing: boolean) =>
  flow(
    "Ploti ya hadithi",
    [
      [
        "Mwanzo (utangulizi)",
        "Wahusika, mahali na wakati huelezwa. Mfano: Juma na babake katika kijiji cha Mwambao.",
        "house",
      ],
      [
        "Mgogoro unajitokeza",
        "Tatizo linaanza. Mfano: Juma anachelewa kumsaidia babake.",
        "warning",
      ],
      [
        "Kukua kwa mgogoro",
        "Matukio yanazidi kuwa magumu na mvutano unaongezeka.",
        "timer",
      ],
      missing
        ? ["?"]
        : [
            "Kilele",
            "Hapa ndipo mvutano unapofikia upeo wake na uamuzi mkuu hufanywa.",
            "zap",
          ],
      [
        "Mwisho (suluhisho)",
        "Tatizo hutatuliwa na hadithi humalizika. Mfano: Juma anasaidia na kupatana na babake.",
        "check",
      ],
    ],
    { caption: "Ploti ni mfuatano wa matukio katika hadithi." },
  );

const mandhariTable = table(
  ["Mandhari", "Maelezo", "Athari kwa hadithi"],
  [
    [
      "Mahali",
      "Kijiji cha Mwambao kando ya bahari",
      "Huonyesha maisha ya wavuvi",
    ],
    ["Wakati", "Jioni, jua likizama", "Huleta hali ya utulivu na majuto"],
    [
      "Hali ya jamii",
      "Wavuvi na wanafunzi wanaoishi pamoja",
      "Huonyesha umuhimu wa kazi na elimu",
    ],
  ],
  "Mandhari ya hadithi",
);

const maudhuiTable = (missing: boolean) =>
  table(
    ["Maudhui", "Mfano katika hadithi", "Funzo"],
    [
      ["Elimu", "Juma anasoma maktabani", "Elimu ni muhimu"],
      ["Kazi", "Anasaidia kufunga jahazi", "Kazi huleta heshima"],
      ["Msamaha", "Baba anamsamehe Juma", "Msamaha huimarisha uhusiano"],
      [
        "Malezi",
        missing ? "?" : "Baba anamshauri mwanawe kwa upole",
        "Wazazi walee watoto kwa busara",
      ],
    ],
    "Maudhui na mafunzo",
  );

const dhamiraNet = net(
  "Kutambua maudhui na dhamira",
  [
    ["a", "Soma hadithi yote", 0.5, 0, "eye"],
    [
      "b",
      "Tafuta mambo makuu yanayozungumziwa",
      0.5,
      0.33,
      "search",
      "process",
    ],
    ["c", "Je, ni mada pana (kama elimu)?", 0.5, 0.66, "layers", "decision"],
    ["d", "Maudhui", 0.2, 1, "box", "result"],
    [
      "e",
      "Dhamira ni ujumbe wa mwandishi kuhusu mada hiyo",
      0.8,
      1,
      "bulb",
      "result",
    ],
  ],
  [
    ["a", "b"],
    ["b", "c"],
    ["c", "d", "Ndiyo"],
    ["c", "e", "Ujumbe"],
  ],
  [
    [
      "Soma hadithi yote",
      "Soma mwanzo hadi mwisho ili kuelewa matukio.",
      "eye",
    ],
    [
      "Tafuta mambo makuu",
      "Angalia mambo yanayojirudia, kama elimu, kazi au msamaha.",
      "search",
    ],
    [
      "Maudhui",
      "Maudhui ni mambo yanayozungumziwa katika kazi ya fasihi.",
      "box",
    ],
    [
      "Dhamira",
      "Dhamira ni ujumbe mkuu ambao mwandishi anataka wasomaji wapate.",
      "bulb",
    ],
  ],
  { aspect: 0.9 },
);

/* ------------------------------------------------------------------ */
/* 1. Kusoma kwa ufahamu                                              */
/* ------------------------------------------------------------------ */

const kusomaUfahamu = makeConcept({
  slug: "k7-kusoma-kwa-ufahamu",
  title: "Kusoma kwa ufahamu",
  summary:
    "Soma kifungu kwa makini, tambua wazo kuu na ujibu maswali kwa usahihi.",
  lesson: {
    objectives: [
      "Kusoma kifungu na kuelewa ujumbe wake",
      "Kutambua wazo kuu na maelezo ya kuunga mkono",
      "Kujibu maswali ya ufahamu kwa kutumia kifungu",
    ],
    explanation: [
      "Kusoma kwa ufahamu ni kusoma kifungu na kuelewa kinachosemwa ndani yake. Si kusoma maneno tu, bali kuelewa mawazo ya mwandishi. Hatua ya kwanza ni kusoma kifungu chote kwa makini, kisha kusoma tena kwa kupigia mstari maneno na mawazo muhimu.",
      "Kila aya ina wazo kuu moja. Mara nyingi wazo hilo hupatikana katika sentensi ya kwanza. Sentensi nyingine za aya hutoa maelezo ya kuunga mkono wazo hilo, kama mifano au sababu. Katika kifungu cha Lamu, aya ya kwanza inatueleza mahali kisiwa kilipo.",
      "Maswali ya ufahamu huuliza mambo mbalimbali: maelezo ya moja kwa moja yaliyomo kwenye kifungu, maana ya maneno, na maoni au makisio. Soma swali kwa makini kabla ya kujibu, kisha rudi kwenye kifungu kutafuta jibu. Jibu liwe kamili, sentensi sahihi na bila makosa ya tahajia.",
      'Unaposoma, jaribu kuelewa maana ya maneno mapya kutokana na muktadha, yaani maneno yanayoyazunguka. Kwa mfano, katika sentensi "Nahodha wa jahazi hilo ni Mzee Bakari", unaweza kukisia kuwa nahodha ni kiongozi wa jahazi.',
    ],
    keyFacts: [
      {
        title: "Wazo kuu",
        statement: "Mara nyingi liko katika sentensi ya kwanza ya aya.",
      },
      {
        title: "Muktadha",
        statement:
          "Maana ya neno jipya hupatikana kutokana na maneno yanayolizunguka.",
      },
      {
        title: "Jibu kamili",
        statement: "Jibu litokane na kifungu na liandikwe kwa sentensi sahihi.",
      },
    ],
    workedExample: {
      problem:
        "Kulingana na kifungu cha Lamu, wavuvi huondoka lini kwenda kuvua?",
      diagram: ufahamuLamu,
      steps: [
        "Tafuta aya inayozungumzia wavuvi: aya ya pili.",
        'Aya inasema: "Wavuvi huondoka alfajiri kwa majahazi yao."',
      ],
      answer: "Wavuvi huondoka alfajiri.",
    },
    commonMistakes: [
      "Kujibu bila kurudi kwenye kifungu",
      "Kunakili sentensi nzima bila kuhakikisha inajibu swali",
      "Kuchanganya wazo kuu na mifano ya ziada",
    ],
    realLifeLink:
      "Kusoma kwa ufahamu hukusaidia kuelewa maelekezo ya dawa, matangazo, barua na habari za gazeti, na pia kufaulu mitihani.",
    diagrams: [
      ufahamuLamu,
      img(
        LANG_IMG.dhow,
        "Jahazi baharini Lamu",
        "Majahazi ni vyombo vya jadi vya wavuvi wa pwani.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Kusoma na kujibu",
      statement:
        "Jibu la swali la ufahamu hutoka kwenye kifungu, si kwenye makisio ya bure.",
    },
  ],
  questions: [
    vq({
      key: "kis7-ufahamu-1",
      difficulty: "foundation",
      prompt: "Soma kifungu. Kisiwa cha Lamu kiko katika bahari gani?",
      diagram: ufahamuLamu,
      answer: mcq(
        [
          "Bahari Hindi",
          "Bahari ya Atlantiki",
          "Ziwa Victoria",
          "Bahari Nyekundu",
        ],
        0,
      ),
      finalAnswer: "Bahari Hindi",
      steps: [
        s(
          "Aya ya kwanza inasema Lamu iko Bahari Hindi",
          "Jibu liko moja kwa moja kwenye kifungu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufahamu-2",
      difficulty: "foundation",
      prompt:
        "Soma kifungu. Mzee Bakari amevua samaki kwa miaka mingapi? Andika nambari kwa maneno.",
      diagram: ufahamuLamu,
      answer: text(["thelathini", "miaka thelathini", "30", "Thelathini."]),
      finalAnswer: "Thelathini",
      steps: [
        s(
          "Kifungu kinasema amevua kwa miaka thelathini",
          "Hili ni jibu la moja kwa moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufahamu-3",
      difficulty: "standard",
      prompt: "Soma kifungu. Wazo kuu la aya ya pili ni lipi?",
      diagram: ufahamuLamu,
      answer: mcq(
        [
          "Kutembea kwa miguu na kuvua samaki ni sehemu ya maisha ya Lamu",
          "Lamu ina magari mengi",
          "Samaki ni ghali",
          "Punda ni wanyama wakali",
        ],
        0,
      ),
      finalAnswer:
        "Kutembea kwa miguu na kuvua samaki ni sehemu ya maisha ya Lamu",
      steps: [
        s(
          "Aya inaeleza barabara nyembamba, punda na uvuvi",
          "Mawazo yote yanaelezea maisha ya kila siku ya Lamu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufahamu-4",
      difficulty: "standard",
      prompt: 'Soma kifungu. Neno "nahodha" lina maana gani katika kifungu?',
      diagram: ufahamuLamu,
      answer: mcq(
        [
          "Mnunuzi wa samaki",
          "Kiongozi wa jahazi",
          "Mpishi wa pweza",
          "Mtalii",
        ],
        1,
      ),
      finalAnswer: "Kiongozi wa jahazi",
      steps: [
        s(
          "Mzee Bakari ni nahodha wa jahazi",
          "Muktadha unaonyesha kuwa anaongoza chombo hicho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufahamu-5",
      difficulty: "standard",
      prompt:
        "Soma kifungu. Kwa nini wageni huja Lamu? Chagua sababu iliyotajwa kwenye kifungu.",
      diagram: ufahamuLamu,
      answer: mcq(
        [
          "Kuona majumba ya kale na kula vyakula vya Lamu",
          "Kununua magari",
          "Kusoma maktabani",
          "Kuchimba madini",
        ],
        0,
      ),
      finalAnswer: "Kuona majumba ya kale na kula vyakula vya Lamu",
      steps: [
        s(
          "Aya ya mwisho inataja vyakula na majumba ya kale",
          "Hizo ndizo sababu zilizotajwa.",
          "B1",
        ),
        s(
          "Sababu nyingine hazimo kwenye kifungu",
          "Jibu lazima litokane na kifungu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufahamu-6",
      difficulty: "advanced",
      prompt:
        'Soma kifungu. Mzee Bakari anaposema "Bahari ni shule yangu", ana maana gani?',
      diagram: ufahamuLamu,
      answer: mcq(
        [
          "Anasomea baharini darasani",
          "Maisha baharini yamemfundisha maadili kama subira na ujasiri",
          "Bahari ina shule ya samaki",
          "Hapendi shule",
        ],
        1,
      ),
      finalAnswer:
        "Maisha baharini yamemfundisha maadili kama subira na ujasiri",
      steps: [
        s(
          'Anatumia "shule" kama mfano wa mahali pa kujifunza',
          "Si shule halisi bali kiwakilishi cha mafunzo.",
          "M1",
        ),
        s(
          "Anataja subira na ujasiri alivyofundishwa",
          "Kifungu kinaeleza maana hiyo moja kwa moja.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ufupisho                                                        */
/* ------------------------------------------------------------------ */

const ufupisho = makeConcept({
  slug: "k7-ufupisho",
  title: "Ufupisho",
  summary:
    "Fupisha kifungu kwa kuchagua mawazo makuu na kuyaandika kwa maneno machache.",
  lesson: {
    objectives: [
      "Kueleza maana ya ufupisho",
      "Kutambua mawazo makuu ya kila aya",
      "Kufuata hatua za kuandika ufupisho",
    ],
    explanation: [
      "Ufupisho ni kuandika upya kifungu kwa maneno machache huku ukihifadhi mawazo makuu. Ufupisho mzuri hauna mifano, marudio wala maelezo yasiyo ya lazima. Ni mfupi kuliko kifungu cha asili, lakini unaeleweka peke yake.",
      "Hatua ya kwanza ni kusoma kifungu chote ili kuelewa ujumbe. Hatua ya pili ni kutafuta wazo kuu la kila aya. Kisha unaondoa mifano na maelezo ya ziada, na unaandika mawazo makuu kwa sentensi zako mwenyewe. Mwishowe unahakiki idadi ya maneno na kusahihisha makosa.",
      "Katika kifungu cha maktaba, aya ya kwanza inasema maktaba ni mahali muhimu. Aya ya pili inaeleza faida za kusoma, na ya tatu inataja sheria za maktaba. Mawazo haya matatu ndiyo msingi wa ufupisho.",
      "Ufupisho unapaswa kuandikwa katika wakati uleule wa kifungu, kwa mtindo wa kusimulia na bila kuongeza maoni yako binafsi. Mara nyingi mtihani hutaja idadi ya maneno, kwa mfano maneno hamsini; usizidishe.",
    ],
    keyFacts: [
      {
        title: "Ufupisho",
        statement:
          "Kuandika upya kifungu kwa maneno machache huku mawazo makuu yakihifadhiwa.",
      },
      {
        title: "Usijumuishe",
        statement: "Mifano, marudio na maoni yako binafsi.",
      },
      {
        title: "Idadi ya maneno",
        statement: "Fuata idadi ya maneno iliyotolewa; usizidishe.",
      },
    ],
    workedExample: {
      problem: 'Andika wazo kuu la aya ya pili ya kifungu "Faida za maktaba".',
      diagram: ufupishoMaktaba,
      steps: [
        "Soma aya ya pili kwa makini.",
        "Sentensi ya kwanza inasema mwanafunzi anayesoma vitabu vingi hupanua msamiati wake.",
        "Sentensi nyingine zinaongeza faida za usomaji.",
      ],
      answer:
        "Kusoma vitabu vingi kuna faida nyingi, kama kuongeza msamiati na kukuza fikra.",
    },
    commonMistakes: [
      "Kunakili sentensi nzima kutoka kwenye kifungu",
      "Kujumuisha mifano na maelezo yasiyo muhimu",
      "Kuzidisha idadi ya maneno iliyotolewa",
    ],
    realLifeLink:
      "Unapomwambia rafiki hadithi ya filamu kwa maneno machache, au unapoandika vidokezo darasani, unafanya ufupisho.",
    diagrams: [
      ufupishoFlow(false),
      vidokezoTable(false),
      img(
        LANG_IMG.library,
        "Wanafunzi wakisoma maktabani",
        "Maktaba ni mahali pa kusoma kwa utulivu.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufupisho",
      statement:
        "Ufupisho ni muhtasari wa kifungu unaobeba mawazo makuu pekee.",
    },
    {
      kind: "principle",
      title: "Mpangilio",
      statement:
        "Soma, tafuta wazo kuu, ondoa mifano, andika kwa maneno yako, hakiki.",
    },
  ],
  questions: [
    vq({
      key: "kis7-ufupisho-1",
      difficulty: "foundation",
      prompt: "Ufupisho ni nini?",
      answer: mcq(
        [
          "Kunakili kifungu chote",
          "Kuandika kifungu kwa maneno machache huku mawazo makuu yakihifadhiwa",
          "Kuongeza mifano zaidi",
          "Kuandika maoni yako",
        ],
        1,
      ),
      finalAnswer:
        "Kuandika kifungu kwa maneno machache huku mawazo makuu yakihifadhiwa",
      steps: [
        s(
          "Ufupisho huhifadhi mawazo makuu pekee",
          "Haubebi mifano wala marudio.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufupisho-2",
      difficulty: "foundation",
      prompt:
        "Mara nyingi wazo kuu la aya hupatikana katika sentensi ipi? Andika neno moja.",
      answer: text(["ya kwanza", "kwanza", "sentensi ya kwanza", "Ya kwanza."]),
      finalAnswer: "Ya kwanza",
      steps: [
        s(
          "Mara nyingi wazo kuu liko katika sentensi ya kwanza",
          "Sentensi nyingine hulifafanua.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufupisho-3",
      difficulty: "standard",
      prompt:
        "Tazama mchoro. Ni hatua ipi inakosekana kabla ya kuandika kwa maneno yako mwenyewe?",
      diagram: ufupishoFlow(true),
      answer: mcq(
        [
          "Ondoa mifano na maelezo ya ziada",
          "Nakili kifungu chote",
          "Ongeza hadithi mpya",
          "Andika kichwa kirefu",
        ],
        0,
      ),
      finalAnswer: "Ondoa mifano na maelezo ya ziada",
      steps: [
        s(
          "Baada ya kutafuta wazo kuu huondolewa mifano",
          "Kisha mawazo huandikwa kwa maneno yako.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufupisho-4",
      difficulty: "standard",
      prompt: "Soma kifungu. Ni wazo kuu lipi la aya ya tatu?",
      diagram: ufupishoMaktaba,
      answer: mcq(
        [
          "Sheria za kutumia maktaba",
          "Aina za vitabu",
          "Faida za kusoma",
          "Historia ya maktaba",
        ],
        0,
      ),
      finalAnswer: "Sheria za kutumia maktaba",
      steps: [
        s(
          "Aya ya tatu inataja kutopiga kelele, kutochana kurasa na kurudisha vitabu",
          "Hizo ni sheria za maktaba.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufupisho-5",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Maelezo ya ziada ya aya ya 2 yanayokosekana ni yapi?",
      diagram: vidokezoTable(true),
      answer: mcq(
        [
          "Huongeza msamiati, huboresha uandishi na hukuza fikra",
          "Hakuna kelele maktabani",
          "Vitabu vya hadithi pekee",
          "Kurudisha vitabu kwa wakati",
        ],
        0,
      ),
      finalAnswer: "Huongeza msamiati, huboresha uandishi na hukuza fikra",
      steps: [
        s(
          "Aya ya pili inaeleza faida za kusoma",
          "Faida hizo ndizo maelezo ya ziada ya wazo kuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ufupisho-6",
      difficulty: "advanced",
      prompt: "Soma kifungu. Ni ufupisho upi bora zaidi wa kifungu hiki?",
      diagram: ufupishoMaktaba,
      answer: mcq(
        [
          "Maktaba ina vitabu vingi. Vitabu vya sayansi ni vizuri sana.",
          "Maktaba ni mahali muhimu penye vitabu; kusoma kuna faida kama kupanua msamiati na kukuza fikra; hivyo watumiaji wafuate sheria na watunze vitabu.",
          "Mwanafunzi hupenda maktaba kwa sababu ni nzuri na tulivu sana.",
          "Kelele maktabani ni mbaya na hairuhusiwi kamwe kwa mtu yeyote.",
        ],
        1,
      ),
      finalAnswer:
        "Maktaba ni mahali muhimu penye vitabu; kusoma kuna faida kama kupanua msamiati na kukuza fikra; hivyo watumiaji wafuate sheria na watunze vitabu.",
      steps: [
        s(
          "Ufupisho bora hubeba mawazo makuu ya aya zote tatu",
          "Muhimu, faida na sheria.",
          "M1",
        ),
        s(
          "Chaguo lingine hubeba wazo moja au maoni binafsi",
          "Hazikidhi vigezo vya ufupisho.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Wahusika, mandhari na ploti                                     */
/* ------------------------------------------------------------------ */

const wahusikaMandhariPloti = makeConcept({
  slug: "k7-wahusika-mandhari-ploti",
  title: "Wahusika, mandhari na ploti",
  summary:
    "Tambua wahusika na sifa zao, mandhari ya hadithi na mpangilio wa matukio (ploti) katika novela.",
  lesson: {
    objectives: [
      "Kutambua wahusika na sifa zao",
      "Kueleza mandhari ya hadithi",
      "Kupanga matukio ya hadithi kulingana na ploti",
    ],
    explanation: [
      'Novela ni hadithi ndefu kuliko hadithi fupi lakini fupi kuliko riwaya. Ina wahusika, mandhari na ploti. Tutatumia sehemu ya novela ya mfano, "Jahazi la Baba", kujifunza dhana hizi.',
      "Wahusika ni watu au viumbe wanaotenda matukio katika hadithi. Tunatambua sifa zao kupitia matendo, maneno na mawazo yao. Juma ni mtiifu kwa sababu anaomba msamaha kwa babake, na Mzee Hamisi ni mwenye hekima kwa sababu anamshauri mwanawe kwa upole.",
      "Mandhari ni mahali na wakati ambapo matukio ya hadithi hutokea, pamoja na hali ya jamii. Katika kifungu, mandhari ni kijiji cha Mwambao ufuoni mwa bahari, jioni jua likizama. Mandhari huathiri hali ya hadithi na hisia za wasomaji.",
      "Ploti ni mfuatano wa matukio katika hadithi. Huanza na mwanzo, mgogoro hujitokeza na kukua, hufika kilele, kisha mwisho wenye suluhisho. Kujua ploti hukusaidia kuelewa jinsi hadithi ilivyojengwa.",
    ],
    keyFacts: [
      {
        title: "Wahusika",
        statement: "Watu au viumbe wanaotenda matukio katika hadithi.",
      },
      {
        title: "Mandhari",
        statement: "Mahali, wakati na hali ya jamii ya hadithi.",
      },
      {
        title: "Ploti",
        statement: "Mfuatano wa matukio: mwanzo, mgogoro, kilele, mwisho.",
      },
    ],
    workedExample: {
      problem: "Juma ana sifa gani kulingana na kifungu?",
      diagram: novelaExcerpt,
      steps: [
        "Juma anaomba msamaha kwa babake kwa kuchelewa.",
        "Anaendelea kusoma na pia kumsaidia babake.",
      ],
      answer: "Juma ni mtiifu, mwenye bidii na mwenye heshima kwa wazazi.",
    },
    commonMistakes: [
      "Kuchanganya wahusika na mandhari",
      "Kutaja sifa bila ushahidi kutoka kwa hadithi",
      "Kupanga ploti isiyofuata mfuatano wa matukio",
    ],
    realLifeLink:
      "Unapomsimulia rafiki hadithi ya filamu, unataja wahusika, mahali ilipotokea na matukio kwa mpangilio, yaani wahusika, mandhari na ploti.",
    diagrams: [novelaExcerpt, wahusikaTable(false), plotiFlow(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Ploti",
      statement: "Ploti ni mfuatano wa matukio katika hadithi.",
    },
    {
      kind: "definition",
      title: "Mandhari",
      statement: "Mandhari ni mahali na wakati ambapo hadithi hutokea.",
    },
  ],
  questions: [
    vq({
      key: "kis7-ploti-1",
      difficulty: "foundation",
      prompt: "Mfuatano wa matukio katika hadithi huitwaje?",
      answer: mcq(["Ploti", "Mandhari", "Wahusika", "Methali"], 0),
      finalAnswer: "Ploti",
      steps: [
        s(
          "Mfuatano wa matukio ni ploti",
          "Huanza mwanzo na kuishia mwisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ploti-2",
      difficulty: "foundation",
      prompt: "Soma sehemu ya novela. Jina la baba yake Juma ni nani?",
      diagram: novelaExcerpt,
      answer: text(["Hamisi", "Mzee Hamisi", "mzee hamisi"]),
      finalAnswer: "Mzee Hamisi",
      steps: [
        s(
          "Kifungu kinamtaja Mzee Hamisi kama babake",
          "Jina linatajwa moja kwa moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ploti-3",
      difficulty: "standard",
      prompt: "Soma sehemu ya novela. Mandhari ya matukio ni yapi?",
      diagram: novelaExcerpt,
      answer: mcq(
        [
          "Kijiji cha Mwambao ufuoni mwa bahari jioni",
          "Jiji la Nairobi asubuhi",
          "Shule ya bweni usiku",
          "Msituni mchana",
        ],
        0,
      ),
      finalAnswer: "Kijiji cha Mwambao ufuoni mwa bahari jioni",
      steps: [
        s(
          "Kifungu kinaanza kwa kuelezea kijiji cha Mwambao",
          "Pia kinataja jioni na jua likizama.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ploti-4",
      difficulty: "standard",
      prompt: "Tazama jedwali. Mzee Hamisi ana sifa gani?",
      diagram: wahusikaTable(true),
      answer: mcq(
        [
          "Mkali na mkorofi",
          "Mwenye hekima na mpole",
          "Mvivu na mzembe",
          "Mwoga",
        ],
        1,
      ),
      finalAnswer: "Mwenye hekima na mpole",
      steps: [
        s(
          "Anamshauri mwanawe kwa upole",
          "Sifa hizo zinaonyeshwa na matendo yake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ploti-5",
      difficulty: "standard",
      prompt:
        "Tazama mchoro wa ploti. Ni hatua ipi inakosekana kati ya kukua kwa mgogoro na mwisho?",
      diagram: plotiFlow(true),
      answer: mcq(["Kilele", "Mwanzo", "Salamu", "Methali"], 0),
      finalAnswer: "Kilele",
      steps: [
        s(
          "Mvutano hufikia upeo kabla ya mwisho",
          "Hatua hiyo huitwa kilele.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ploti-6",
      difficulty: "advanced",
      prompt:
        "Soma sehemu ya novela. Mgogoro wa Juma ni upi, na unatatuliwaje?",
      diagram: novelaExcerpt,
      answer: mcq(
        [
          "Anachelewa kumsaidia babake; anaomba msamaha na kusaidia kufunga jahazi",
          "Anapoteza jahazi; anapata jipya",
          "Anagombana na rafiki; wanapatana",
          "Anashindwa mtihani; anarudia darasa",
        ],
        0,
      ),
      finalAnswer:
        "Anachelewa kumsaidia babake; anaomba msamaha na kusaidia kufunga jahazi",
      steps: [
        s(
          "Mgogoro ni Juma kuchelewa kutoka maktabani",
          "Alikuwa amehitajika na babake.",
          "M1",
        ),
        s(
          "Suluhisho ni msamaha na msaada",
          "Babake anamsamehe, naye anasaidia kufunga jahazi.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Maudhui na dhamira                                              */
/* ------------------------------------------------------------------ */

const maudhuiDhamira = makeConcept({
  slug: "k7-maudhui-dhamira",
  title: "Maudhui na dhamira",
  summary:
    "Tofautisha maudhui na dhamira katika novela na utaje mafunzo ya hadithi.",
  lesson: {
    objectives: [
      "Kutofautisha maudhui na dhamira",
      "Kutambua maudhui katika hadithi",
      "Kueleza mafunzo yanayotokana na hadithi",
    ],
    explanation: [
      'Maudhui ni mambo yanayozungumziwa katika kazi ya fasihi. Kwa mfano, hadithi inaweza kuzungumzia elimu, kazi, msamaha au malezi. Katika "Jahazi la Baba" tunaona maudhui ya elimu, kazi, msamaha na malezi.',
      'Dhamira ni ujumbe mkuu ambao mwandishi anataka wasomaji wapate. Mwandishi wa "Jahazi la Baba" anataka kufundisha kuwa elimu na kazi vinaweza kwenda pamoja, na kuwa msamaha huimarisha uhusiano wa wazazi na watoto.',
      "Ili kutambua maudhui, tazama mada zinazojirudia, matendo ya wahusika na mazungumzo yao. Kisha uliza: mwandishi anataka tujifunze nini kuhusu mada hiyo? Jibu ndilo dhamira.",
      "Mafunzo ni mambo tunayojifunza kutokana na hadithi. Mwanafunzi anaweza kujifunza kuomba msamaha anapokosea, kuwa na bidii shuleni na nyumbani, na kuwaheshimu wazazi.",
    ],
    keyFacts: [
      { title: "Maudhui", statement: "Mambo yanayozungumziwa katika hadithi." },
      { title: "Dhamira", statement: "Ujumbe mkuu wa mwandishi kwa wasomaji." },
      {
        title: "Mafunzo",
        statement: "Mambo tunayojifunza kutoka kwa hadithi.",
      },
    ],
    workedExample: {
      problem: 'Taja maudhui mawili ya "Jahazi la Baba".',
      diagram: maudhuiTable(false),
      steps: [
        "Tazama mambo yanayojirudia katika kifungu: kusoma, kazi, msamaha.",
        "Chagua mawili: elimu na msamaha.",
      ],
      answer: "Elimu na msamaha.",
    },
    commonMistakes: [
      "Kuchanganya maudhui na dhamira",
      "Kutaja maudhui bila mfano kutoka kwenye hadithi",
      "Kutoa dhamira isiyo na uhusiano na hadithi",
    ],
    realLifeLink:
      "Unapotazama filamu au kusoma hadithi, unaweza kujiuliza inazungumzia nini na ujumbe wake ni upi; hayo ndiyo maudhui na dhamira.",
    diagrams: [maudhuiTable(false), dhamiraNet],
  },
  principles: [
    {
      kind: "definition",
      title: "Dhamira",
      statement: "Dhamira ni ujumbe mkuu wa mwandishi kwa wasomaji.",
    },
    {
      kind: "definition",
      title: "Maudhui",
      statement: "Maudhui ni mambo yanayozungumziwa katika kazi ya fasihi.",
    },
  ],
  questions: [
    vq({
      key: "kis7-maudhui-1",
      difficulty: "foundation",
      prompt: "Ujumbe mkuu ambao mwandishi anataka wasomaji wapate huitwaje?",
      answer: mcq(["Dhamira", "Mandhari", "Ploti", "Wahusika"], 0),
      finalAnswer: "Dhamira",
      steps: [
        s(
          "Ujumbe mkuu wa mwandishi ni dhamira",
          "Wasomaji hujifunza kutoka kwake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maudhui-2",
      difficulty: "foundation",
      prompt: "Mambo yanayozungumziwa katika hadithi huitwaje?",
      answer: mcq(["Maudhui", "Ploti", "Vina", "Mizani"], 0),
      finalAnswer: "Maudhui",
      steps: [
        s(
          "Mada zinazozungumziwa ni maudhui",
          "Mfano: elimu, kazi, msamaha.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maudhui-3",
      difficulty: "standard",
      prompt:
        "Soma sehemu ya novela. Ni maudhui yapi yanajitokeza wakati Mzee Hamisi anamsamehe Juma?",
      diagram: novelaExcerpt,
      answer: mcq(["Msamaha", "Ukame", "Biashara", "Vita"], 0),
      finalAnswer: "Msamaha",
      steps: [
        s(
          "Mzee Hamisi anatabasamu na kumshauri Juma badala ya kumwadhibu",
          "Hilo linaonyesha msamaha.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maudhui-4",
      difficulty: "standard",
      prompt: "Tazama jedwali. Funzo la maudhui ya elimu ni lipi?",
      diagram: maudhuiTable(false),
      answer: mcq(
        ["Elimu ni muhimu", "Elimu haifai", "Elimu ni ghali", "Elimu ni ngumu"],
        0,
      ),
      finalAnswer: "Elimu ni muhimu",
      steps: [
        s(
          "Jedwali linaonyesha kuwa Juma anasoma maktabani",
          "Funzo ni kuwa elimu ni muhimu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maudhui-5",
      difficulty: "standard",
      prompt: "Tazama jedwali. Mfano wa maudhui ya malezi unaokosekana ni upi?",
      diagram: maudhuiTable(true),
      answer: mcq(
        [
          "Baba anamshauri mwanawe kwa upole",
          "Juma anaogelea baharini",
          "Samaki wanauzwa sokoni",
          "Jua linazama",
        ],
        0,
      ),
      finalAnswer: "Baba anamshauri mwanawe kwa upole",
      steps: [
        s(
          "Malezi ni wazazi kuwafundisha watoto maadili",
          "Mzee Hamisi anamshauri Juma kwa upole.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-maudhui-6",
      difficulty: "advanced",
      prompt: "Soma sehemu ya novela. Dhamira kuu ya mwandishi ni ipi?",
      diagram: novelaExcerpt,
      answer: mcq(
        [
          "Elimu na kazi vinaweza kwenda pamoja, na msamaha huimarisha uhusiano wa familia",
          "Uvuvi ni kazi ngumu isiyofaa",
          "Wanafunzi wasiende maktabani",
          "Watoto wasiwasaidie wazazi",
        ],
        0,
      ),
      finalAnswer:
        "Elimu na kazi vinaweza kwenda pamoja, na msamaha huimarisha uhusiano wa familia",
      steps: [
        s(
          "Babake anasema elimu na kazi huenda pamoja",
          "Hilo ni ujumbe wa moja kwa moja.",
          "M1",
        ),
        s(
          "Msamaha unamaliza mgogoro wa baba na mwanawe",
          "Hilo linaonyesha dhamira ya pili.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kusoma7: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description:
        "Kusoma vifungu kwa ufahamu na kuandika ufupisho wa mawazo makuu.",
      concepts: [kusomaUfahamu, ufupisho],
    },
    {
      slug: "kusoma-kwa-kina-novela",
      title: "Kusoma kwa kina: novela",
      description:
        "Wahusika, mandhari, ploti, maudhui na dhamira katika novela.",
      concepts: [wahusikaMandhariPloti, maudhuiDhamira],
    },
  ],
};
