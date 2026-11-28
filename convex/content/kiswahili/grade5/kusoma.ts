import type { StrandSeed } from "../../types.ts";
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

/* KICD Kiswahili Gredi 5, kipengele: Kusoma.
 * Vipengele vidogo: kusoma kwa ufahamu; kusoma kwa mapana. */

/* ------------------------------------------------------------------ */
/* 1. Wazo kuu katika kifungu                                         */
/* ------------------------------------------------------------------ */

const kifunguMiti = passage(
  "prose",
  [
    "Shule yetu ya Mwangaza ina mradi wa kupanda miti. Kila mwanafunzi hupanda mche mmoja kila mwaka na kuutunza. Miti hutupa kivuli tunapocheza wakati wa mapumziko. Pia hutupa matunda kama maembe na hewa safi ya kupumua. Wanafunzi wanaotunza miti yao hujifunza kuwa na uwajibikaji. Mradi huu umeifanya shule yetu kuwa nzuri na yenye afya.",
  ],
  { title: "Mradi wa miti shuleni" },
);

const hatuaWazoKuu = (swali: boolean) =>
  flow(
    "Jinsi ya kupata wazo kuu",
    [
      [
        "Soma kifungu chote",
        "Soma kifungu kizima polepole ili ujue kinaeleza nini.",
        "eye",
      ],
      [
        "Tafuta mada",
        "Jiulize: kifungu hiki kinazungumzia nini zaidi?",
        "search",
      ],
      swali
        ? ["?"]
        : [
            "Tazama maelezo",
            "Angalia sentensi zinazotoa mifano na sababu zinazoiunga mkono mada.",
            "layers",
          ],
      [
        "Andika wazo kuu",
        "Andika wazo kuu kwa sentensi moja kwa maneno yako mwenyewe.",
        "check",
      ],
    ],
    { caption: "Hatua nne za kupata wazo kuu." },
  );

const wazoKuu = makeConcept({
  slug: "k5-wazo-kuu",
  title: "Wazo kuu katika kifungu",
  summary:
    "Wazo kuu ni jambo muhimu zaidi ambalo kifungu kinaeleza. Jifunze kulitambua na kulitofautisha na maelezo madogo.",
  lesson: {
    objectives: [
      "Kueleza wazo kuu ni nini",
      "Kutambua wazo kuu katika aya au kifungu kifupi",
      "Kutofautisha wazo kuu na maelezo ya kuliunga mkono",
    ],
    explanation: [
      "Wazo kuu ni jambo muhimu zaidi ambalo mwandishi anataka tulielewe katika kifungu. Ni kama kichwa cha habari kinachofunika kifungu chote. Kila kifungu kizuri kina wazo kuu moja, na sentensi nyingine hulieleza zaidi.",
      "Maelezo ya kuunga mkono ni mifano, sababu na ukweli unaosaidia kuelewa wazo kuu. Kwa mfano, katika kifungu cha mradi wa miti shuleni, wazo kuu ni kwamba kupanda miti shuleni kuna faida nyingi. Kivuli, matunda na hewa safi ni maelezo yanayoliunga mkono.",
      "Mara nyingi wazo kuu hupatikana katika sentensi ya kwanza au ya mwisho ya aya. Lakini wakati mwingine halitajwi moja kwa moja, na hapo inabidi ulikusanye kutoka kwenye maelezo yote. Jiulize: Kifungu hiki kinazungumzia nini zaidi?",
      "Usichague jambo dogo lililotajwa mara moja tu kuwa wazo kuu. Wazo kuu lazima liweze kufunika maelezo mengi ya kifungu. Likiwa jibu zuri, maelezo mengine yote yatakuwa na uhusiano nalo.",
    ],
    keyFacts: [
      {
        title: "Wazo kuu",
        statement: "Jambo muhimu zaidi ambalo kifungu kinaeleza.",
      },
      {
        title: "Maelezo ya kuunga mkono",
        statement: "Mifano na sababu zinazolieleza wazo kuu.",
      },
      {
        title: "Mahali pa kulipata",
        statement: "Mara nyingi katika sentensi ya kwanza au ya mwisho ya aya.",
      },
    ],
    workedExample: {
      problem: "Soma kifungu cha mradi wa miti na ueleze wazo kuu.",
      diagram: kifunguMiti,
      steps: [
        "Kifungu kinazungumzia mradi wa kupanda miti shuleni.",
        "Kivuli, matunda, hewa safi na uwajibikaji ni faida zilizotajwa, yaani maelezo ya kuunga mkono.",
        "Wazo kuu linafunika yote: mradi wa kupanda miti shuleni una faida nyingi.",
      ],
      answer: "Mradi wa kupanda miti shuleni una faida nyingi.",
    },
    commonMistakes: [
      "Kuchagua sentensi moja ya mfano kuwa wazo kuu",
      "Kunakili sentensi ya kwanza bila kujiuliza kama inafunika kifungu chote",
      "Kuchanganya wazo kuu na kichwa cha habari pekee",
    ],
    realLifeLink:
      "Unapoambiwa habari ndefu au unaposoma gazeti la watoto, kutambua wazo kuu hukusaidia kukumbuka jambo muhimu bila kukariri kila neno.",
    diagrams: [
      hatuaWazoKuu(false),
      kifunguMiti,
      table(
        ["Sehemu ya kifungu", "Mfano kutoka kifungu cha miti"],
        [
          ["Wazo kuu", "Mradi wa kupanda miti una faida nyingi"],
          ["Maelezo 1", "Miti hutupa kivuli"],
          ["Maelezo 2", "Miti hutupa matunda na hewa safi"],
          ["Maelezo 3", "Wanafunzi hujifunza uwajibikaji"],
        ],
        "Wazo kuu na maelezo yake",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Wazo kuu",
      statement: "Wazo kuu ni jambo muhimu zaidi linaloelezwa katika kifungu.",
    },
    {
      kind: "convention",
      title: "Kulitambua",
      statement:
        "Wazo kuu hufunika maelezo mengi ya kifungu, si jambo dogo moja.",
    },
  ],
  questions: [
    vq({
      key: "kis5-wazokuu-1",
      difficulty: "foundation",
      prompt: "Wazo kuu la kifungu ni nini?",
      answer: mcq(
        [
          "Jambo dogo lililotajwa mara moja",
          "Jina la mwandishi",
          "Jambo muhimu zaidi linaloelezwa katika kifungu",
          "Neno gumu katika kifungu",
        ],
        2,
      ),
      finalAnswer: "Jambo muhimu zaidi linaloelezwa katika kifungu",
      steps: [
        s(
          "Wazo kuu ni jambo kuu la kifungu chote",
          "Maelezo mengine hulieleza zaidi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-wazokuu-2",
      difficulty: "foundation",
      prompt: "Maelezo ya kuunga mkono hufanya nini katika kifungu?",
      answer: mcq(
        [
          "Hulieleza wazo kuu kwa mifano na sababu",
          "Hubadilisha mada",
          "Hufuta wazo kuu",
          "Hayana kazi yoyote",
        ],
        0,
      ),
      finalAnswer: "Hulieleza wazo kuu kwa mifano na sababu",
      steps: [
        s(
          "Maelezo hutoa mifano na sababu",
          "Yanasaidia kuelewa wazo kuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-wazokuu-3",
      difficulty: "standard",
      prompt: "Soma kifungu. Wazo kuu ni lipi?",
      diagram: kifunguMiti,
      answer: mcq(
        [
          "Wanafunzi hucheza wakati wa mapumziko",
          "Mradi wa kupanda miti shuleni una faida nyingi",
          "Maembe ni matamu sana",
          "Mwangaza ni shule kubwa",
        ],
        1,
      ),
      finalAnswer: "Mradi wa kupanda miti shuleni una faida nyingi",
      steps: [
        s(
          "Kifungu kinataja faida mbalimbali za miti",
          "Kivuli, matunda, hewa safi na uwajibikaji vyote vinaunga mkono wazo hili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-wazokuu-4",
      difficulty: "standard",
      prompt:
        "Ni jambo lipi katika kifungu cha miti ni maelezo ya kuunga mkono, si wazo kuu?",
      diagram: kifunguMiti,
      answer: mcq(
        [
          "Mradi wa miti una faida nyingi",
          "Miti hutupa kivuli",
          "Kifungu kinahusu miti",
          "Shule inapanda miti",
        ],
        1,
      ),
      finalAnswer: "Miti hutupa kivuli",
      steps: [
        s(
          "Kivuli ni mfano mmoja wa faida",
          "Ni maelezo yanayounga mkono wazo kuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-wazokuu-5",
      difficulty: "standard",
      prompt: "Tazama mchoro wa hatua. Hatua iliyoandikwa ? ni ipi?",
      diagram: hatuaWazoKuu(true),
      answer: mcq(
        [
          "Kata kifungu vipande",
          "Tazama maelezo yanayoiunga mkono mada",
          "Soma sentensi moja tu",
          "Acha kusoma",
        ],
        1,
      ),
      finalAnswer: "Tazama maelezo yanayoiunga mkono mada",
      steps: [
        s(
          "Baada ya kupata mada, unaangalia maelezo",
          "Kisha unaandika wazo kuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-wazokuu-6",
      difficulty: "advanced",
      prompt: "Soma kifungu kisha uchague wazo kuu sahihi.",
      diagram: passage(
        "prose",
        [
          "Kila jioni, Mzee Otieno huwafundisha watoto wa kijiji ufugaji wa kuku. Huwaonyesha jinsi ya kuwalisha na kuwapa maji safi. Pia huwafundisha kuwatunza kuku wanapougua. Watoto wengi sasa wana mabanda yao ya kuku na huuza mayai sokoni. Mzee Otieno anasema watoto wakijifunza kazi mapema, watakuwa na maisha bora.",
        ],
        { title: "Mwalimu wa kuku" },
      ),
      answer: mcq(
        [
          "Mzee Otieno huuza mayai sokoni",
          "Kuku hupewa maji safi",
          "Mzee Otieno huwafundisha watoto wa kijiji ufugaji wa kuku kwa manufaa yao",
          "Watoto wanapenda sokoni",
        ],
        2,
      ),
      finalAnswer:
        "Mzee Otieno huwafundisha watoto wa kijiji ufugaji wa kuku kwa manufaa yao",
      steps: [
        s(
          "Kifungu kinahusu Mzee Otieno kufundisha ufugaji",
          "Hii ndiyo mada kuu.",
          "M1",
        ),
        s(
          "Kuwalisha kuku na kuuza mayai ni maelezo madogo",
          "Wazo kuu linafunika kifungu chote.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Mfuatano wa matukio                                             */
/* ------------------------------------------------------------------ */

const sikuYaMichezo = passage(
  "prose",
  [
    "Asubuhi, Amina aliamka mapema na kuvaa sare ya michezo. Kisha alikula uji na kukimbia shuleni. Walipofika uwanjani, walimu waliwapanga wanafunzi kwa makundi. Baada ya hapo, mbio za mita mia zilianza. Amina alimaliza wa kwanza na akapewa kikombe. Mwishowe, wanafunzi wote waliimba na kurudi nyumbani wakiwa na furaha.",
  ],
  { title: "Siku ya michezo" },
);

const matukioFlow = (swali: boolean) =>
  flow(
    "Matukio ya siku ya michezo",
    [
      ["Amina aliamka na kuvaa sare", "Tukio la kwanza asubuhi.", "sun"],
      ["Alikula uji", "Alipata nguvu kabla ya kwenda shuleni.", "box"],
      [
        "Walipangwa makundi",
        "Walimu waliwapanga wanafunzi uwanjani.",
        "people",
      ],
      swali
        ? ["?"]
        : [
            "Mbio zilianza",
            "Mbio za mita mia zilianza na Amina akashinda.",
            "timer",
          ],
      ["Waliimba na kurudi nyumbani", "Hili ni tukio la mwisho.", "house"],
    ],
    { caption: "Matukio yamepangwa kwa mfuatano wake." },
  );

const mfuatano = makeConcept({
  slug: "k5-mfuatano",
  title: "Mfuatano wa matukio",
  summary:
    "Mfuatano ni mpangilio wa matukio kama yalivyotokea. Jifunze kutumia viunganishi vya mfuatano na kupanga matukio vizuri.",
  lesson: {
    objectives: [
      "Kueleza mfuatano wa matukio ni nini",
      "Kutumia maneno kama kwanza, kisha, baadaye na mwishowe",
      "Kupanga matukio ya kifungu kwa mpangilio sahihi",
    ],
    explanation: [
      "Mfuatano wa matukio ni mpangilio wa mambo kama yalivyotokea, kuanzia tukio la kwanza hadi la mwisho. Hadithi nyingi, maelezo ya siku na hata mapishi hufuata mfuatano. Tukijua mfuatano, tunaelewa kilichotokea kwanza na kilichofuata.",
      "Waandishi hutumia maneno maalum kuonyesha mfuatano. Maneno haya ni kwanza, kisha, baadaye, baada ya hapo, halafu na mwishowe. Katika kifungu cha siku ya michezo, Amina kwanza aliamka, kisha alikula uji, baadaye walipangwa makundi, na mwishowe waliimba.",
      "Ili kupanga matukio, soma kifungu kizima kwanza. Kisha andika matukio makuu kwa mpangilio wake. Kuwa makini na maneno ya wakati kama asubuhi, mchana na jioni, kwa sababu pia yanakusaidia kujua kilichotangulia.",
      "Kumbuka kwamba mpangilio wa sentensi katika kifungu si kila mara ndio mpangilio wa matukio. Wakati mwingine mwandishi hurudi nyuma kueleza jambo la awali. Tumia viunganishi vya mfuatano kutambua mpangilio sahihi.",
    ],
    keyFacts: [
      {
        title: "Mfuatano",
        statement: "Mpangilio wa matukio kama yalivyotokea.",
      },
      {
        title: "Viunganishi",
        statement: "Kwanza, kisha, baadaye, halafu, mwishowe.",
      },
      {
        title: "Vidokezo vya wakati",
        statement: "Asubuhi, mchana, jioni na usiku husaidia kupanga matukio.",
      },
    ],
    workedExample: {
      problem:
        "Panga maneno ili upate sentensi inayoonyesha tukio la pili katika hadithi ya Amina.",
      diagram: sentenceSim(["Kisha", "Amina", "alikula", "uji."], {
        hint: "Anza na kiunganishi cha mfuatano.",
      }),
      steps: [
        "Tukio la kwanza ni Amina kuamka na kuvaa sare.",
        "Kiunganishi kisha huonyesha kinachofuata.",
        "Sentensi ni: Kisha Amina alikula uji.",
      ],
      answer: "Kisha Amina alikula uji.",
    },
    commonMistakes: [
      "Kupanga matukio kwa jinsi yalivyotajwa tu bila kuangalia viunganishi",
      "Kuacha tukio muhimu la kati",
      "Kuchanganya tukio la mwisho na la kwanza",
    ],
    realLifeLink:
      "Unapoeleza ulivyotumia siku yako kwa mama au mwalimu, au unapofuata mapishi ya chai, unatumia mfuatano wa matukio.",
    diagrams: [
      matukioFlow(false),
      sikuYaMichezo,
      table(
        ["Kiunganishi", "Kinaonyesha"],
        [
          ["Kwanza", "Tukio la mwanzo"],
          ["Kisha", "Tukio linalofuata"],
          ["Baadaye", "Tukio la baada ya muda"],
          ["Mwishowe", "Tukio la mwisho"],
        ],
        "Viunganishi vya mfuatano",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mfuatano",
      statement:
        "Mfuatano ni mpangilio wa matukio kama yalivyotokea kwa wakati.",
    },
    {
      kind: "convention",
      title: "Viunganishi",
      statement:
        "Kwanza, kisha, baadaye na mwishowe huonyesha mpangilio wa matukio.",
    },
  ],
  questions: [
    vq({
      key: "kis5-mfuatano-1",
      difficulty: "foundation",
      prompt: "Ni neno lipi linaonyesha tukio la mwisho?",
      answer: mcq(["Kwanza", "Kisha", "Baadaye", "Mwishowe"], 3),
      finalAnswer: "Mwishowe",
      steps: [
        s(
          "Mwishowe huonyesha tukio la kufunga",
          "Ni la mwisho katika mfuatano.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-mfuatano-2",
      difficulty: "foundation",
      prompt: "Mfuatano wa matukio ni nini?",
      answer: mcq(
        [
          "Mpangilio wa matukio kama yalivyotokea",
          "Jina la mhusika mkuu",
          "Mahali pa tukio",
          "Funzo la hadithi",
        ],
        0,
      ),
      finalAnswer: "Mpangilio wa matukio kama yalivyotokea",
      steps: [
        s(
          "Mfuatano ni mpangilio wa wakati",
          "Tukio la kwanza hadi la mwisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-mfuatano-3",
      difficulty: "standard",
      prompt: "Soma kifungu. Amina alifanya nini kabla ya kwenda shuleni?",
      diagram: sikuYaMichezo,
      answer: mcq(
        ["Aliimba nyimbo", "Alipewa kikombe", "Alikula uji", "Alikimbia mbio"],
        2,
      ),
      finalAnswer: "Alikula uji",
      steps: [
        s(
          "Kifungu kinasema: Kisha alikula uji na kukimbia shuleni",
          "Kula uji kilitangulia kwenda shuleni.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-mfuatano-4",
      difficulty: "standard",
      prompt: "Tazama mchoro wa matukio. Tukio lililoandikwa ? ni lipi?",
      diagram: matukioFlow(true),
      answer: mcq(
        ["Mbio zilianza", "Amina aliamka", "Walirudi nyumbani", "Alikula uji"],
        0,
      ),
      finalAnswer: "Mbio zilianza",
      steps: [
        s(
          "Baada ya kupangwa makundi, mbio zilianza",
          "Kifungu kinasema: Baada ya hapo, mbio zilianza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-mfuatano-5",
      difficulty: "standard",
      prompt:
        "Maneno yakipangwa vizuri, sentensi ya kuonyesha tukio la mwisho ni ipi?",
      diagram: sentenceSim(["Mwishowe", "wanafunzi", "walirudi", "nyumbani."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Walirudi mwishowe wanafunzi nyumbani.",
          "Wanafunzi nyumbani mwishowe walirudi.",
          "Nyumbani walirudi wanafunzi mwishowe.",
          "Mwishowe wanafunzi walirudi nyumbani.",
        ],
        3,
      ),
      finalAnswer: "Mwishowe wanafunzi walirudi nyumbani.",
      steps: [
        s(
          "Kiunganishi huanza sentensi",
          "Kisha kiima, kitenzi na mahali.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-mfuatano-6",
      difficulty: "advanced",
      prompt:
        "Soma kisha upange matukio: 1) Mama alichemsha maji. 2) Aliweka majani ya chai. 3) Alimimina chai kikombeni. Kifungu kinasema: Kwanza Mama alichemsha maji. Kisha aliweka majani ya chai. Mwishowe alimimina chai kikombeni. Tukio la pili ni lipi?",
      answer: mcq(
        [
          "Alimimina chai kikombeni",
          "Aliweka majani ya chai",
          "Alichemsha maji",
          "Alikunywa chai",
        ],
        1,
      ),
      finalAnswer: "Aliweka majani ya chai",
      steps: [
        s(
          "Kwanza ni kuchemsha maji, mwishowe ni kumimina",
          "Tukio la kati linaunganishwa na kisha.",
          "M1",
        ),
        s("Kisha aliweka majani ya chai", "Hili ndilo tukio la pili.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Hadithi za wanyama na mafunzo yake                              */
/* ------------------------------------------------------------------ */

const kibokoNaChura = passage(
  "prose",
  [
    "Kiboko alikuwa akijisifu kila siku. “Mimi ni mkubwa kuliko wanyama wote wa mtoni,” alisema. Alipomwona Chura mdogo, alimcheka na kumwambia, “Wewe huna maana yoyote.” Chura alinyamaza kimya.",
    "Kiangazi kilipofika, mto ulikauka. Kiboko alitafuta maji kila mahali bila kuyapata. Chura alijua mahali palipokuwa na bwawa dogo chini ya mwamba. Alimwongoza Kiboko hadi huko. Kiboko alikunywa maji na kuona aibu kubwa. Tangu siku hiyo, hakumdharau mtu yeyote.",
  ],
  { title: "Kiboko na Chura" },
);

const hadithiJedwali = (swali: boolean) =>
  table(
    ["Mhusika", "Tabia", "Ushahidi katika hadithi"],
    [
      ["Kiboko", "Mwenye majivuno", "Alijisifu na kumcheka Chura"],
      [
        "Chura",
        swali ? "?" : "Mvumilivu na mwenye busara",
        "Alinyamaza, kisha akamwongoza Kiboko hadi bwawani",
      ],
    ],
    "Tabia za wahusika",
  );

const hadithiZaWanyama = makeConcept({
  slug: "k5-hadithi-za-wanyama",
  title: "Hadithi za wanyama na mafunzo yake",
  summary:
    "Hadithi za wanyama hutumia wanyama wenye tabia za binadamu kufundisha maadili. Jifunze kutambua funzo la hadithi.",
  lesson: {
    objectives: [
      "Kueleza hadithi za wanyama ni nini",
      "Kutambua wahusika na tabia zao",
      "Kueleza funzo la hadithi kwa maneno yako mwenyewe",
    ],
    explanation: [
      "Hadithi za wanyama ni hadithi ambamo wanyama huongea na kutenda kama binadamu. Hutumiwa kufundisha maadili kwa njia ya kuvutia. Nyani, sungura, fisi na kiboko ni wanyama wanaotumiwa mara nyingi katika hadithi hizi.",
      "Kila mnyama huwakilisha tabia fulani. Kiboko katika hadithi yetu anawakilisha mtu mwenye majivuno, yaani anayejisifu na kuwadharau wengine. Chura anawakilisha mtu mnyenyekevu, mvumilivu na mwenye busara. Tabia za wahusika hutuonyesha ujumbe wa hadithi.",
      "Funzo ni ujumbe au mafunzo ambayo hadithi inatupa. Katika hadithi ya Kiboko na Chura, funzo ni kwamba hatupaswi kumdharau mtu kwa udogo wake, kwa sababu kila mtu ana uwezo wake na anaweza kutusaidia siku moja. Pia tunajifunza kwamba kujisifu huleta aibu.",
      "Ili kupata funzo, jiulize: Mhusika mkuu alifanya nini? Kitu gani kilimtokea baadaye? Na tunajifunza nini kutokana na hilo? Funzo huandikwa kwa sentensi fupi, kwa mfano: Usimdharau mtu kwa udogo wake.",
    ],
    keyFacts: [
      {
        title: "Hadithi ya wanyama",
        statement: "Hadithi ambamo wanyama huongea na kutenda kama binadamu.",
      },
      {
        title: "Tabia",
        statement:
          "Kila mnyama huwakilisha tabia ya binadamu, kama majivuno au busara.",
      },
      {
        title: "Funzo",
        statement: "Ujumbe ambao hadithi inatufundisha kuhusu maisha.",
      },
    ],
    workedExample: {
      problem: "Eleza funzo la hadithi ya Kiboko na Chura.",
      diagram: kibokoNaChura,
      steps: [
        "Kiboko alijisifu na kumdharau Chura kwa udogo wake.",
        "Mto ulipokauka, Chura ndiye aliyemwokoa Kiboko kwa kumwonyesha bwawa.",
        "Kwa hiyo hatupaswi kumdharau mtu yeyote, kwa sababu kila mtu anaweza kutusaidia.",
      ],
      answer: "Usimdharau mtu kwa udogo wake.",
    },
    commonMistakes: [
      "Kuchukulia hadithi kama habari ya kweli kuhusu wanyama pekee",
      "Kuandika matukio yote badala ya funzo moja fupi",
      "Kuchanganya tabia ya mhusika na jina lake",
    ],
    realLifeLink:
      "Bibi na babu husimulia hadithi za wanyama jioni ili kutufundisha heshima, uaminifu na bidii. Funzo la hadithi hutusaidia kuishi vizuri na wengine.",
    diagrams: [
      kibokoNaChura,
      hadithiJedwali(false),
      img(
        LANG_IMG.familyStory,
        "Bibi akisimulia hadithi kwa familia usiku",
        "Hadithi za wanyama husimuliwa jioni nyumbani.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Funzo",
      statement:
        "Funzo ni ujumbe ambao hadithi inatufundisha kuhusu maadili na maisha.",
    },
    {
      kind: "convention",
      title: "Wanyama wahusika",
      statement: "Wanyama katika hadithi huwakilisha tabia za binadamu.",
    },
  ],
  questions: [
    vq({
      key: "kis5-hadithi-1",
      difficulty: "foundation",
      prompt: "Katika hadithi za wanyama, wanyama hufanya nini?",
      answer: mcq(
        [
          "Huongea na kutenda kama binadamu",
          "Hulala tu",
          "Hawaongei kamwe",
          "Huandika vitabu pekee",
        ],
        0,
      ),
      finalAnswer: "Huongea na kutenda kama binadamu",
      steps: [
        s(
          "Wanyama wanapewa tabia za binadamu",
          "Hufanya hadithi ifundishe maadili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-hadithi-2",
      difficulty: "foundation",
      prompt: "Funzo la hadithi ni nini?",
      answer: mcq(
        [
          "Jina la mnyama",
          "Mahali hadithi ilipotokea",
          "Ujumbe ambao hadithi inafundisha",
          "Idadi ya wahusika",
        ],
        2,
      ),
      finalAnswer: "Ujumbe ambao hadithi inafundisha",
      steps: [
        s(
          "Funzo ni mafunzo kutoka hadithini",
          "Hutupa mwongozo wa tabia njema.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-hadithi-3",
      difficulty: "standard",
      prompt: "Soma hadithi. Kiboko alimwambia nini Chura alipomwona?",
      diagram: kibokoNaChura,
      answer: mcq(
        [
          "Njoo tucheze pamoja",
          "Wewe huna maana yoyote",
          "Nisaidie kupata maji",
          "Karibu kwangu",
        ],
        1,
      ),
      finalAnswer: "Wewe huna maana yoyote",
      steps: [
        s(
          "Hadithi inasema Kiboko alimcheka na kumwambia maneno hayo",
          "Hii inaonyesha majivuno yake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-hadithi-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa tabia gani ya Chura?",
      diagram: hadithiJedwali(true),
      answer: mcq(
        [
          "Mwenye majivuno",
          "Mvivu",
          "Mvumilivu na mwenye busara",
          "Mwenye tamaa",
        ],
        2,
      ),
      finalAnswer: "Mvumilivu na mwenye busara",
      steps: [
        s(
          "Chura alinyamaza na baadaye akamsaidia Kiboko",
          "Hizi ni tabia za uvumilivu na busara.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-hadithi-5",
      difficulty: "standard",
      prompt:
        "Andika funzo kuu la hadithi ya Kiboko na Chura kwa maneno machache.",
      diagram: kibokoNaChura,
      answer: text([
        "usimdharau mtu kwa udogo wake",
        "usimdharau mtu",
        "kutomdharau mtu",
        "kutomdharau mtu kwa udogo wake",
        "hatupaswi kumdharau mtu",
        "tusimdharau mtu",
        "tusimdharau mtu kwa udogo wake",
      ]),
      finalAnswer: "Usimdharau mtu kwa udogo wake",
      steps: [
        s(
          "Kiboko alimdharau Chura kisha akaokolewa naye",
          "Funzo ni kutomdharau mtu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-hadithi-6",
      difficulty: "advanced",
      prompt:
        "Soma hadithi fupi. Ni funzo lipi linafaa zaidi? Nyani alichuma maembe mengi sana kutoka mti wa Mzee Odhiambo. Alishindwa kuyabeba yote na mengi yakaoza chini ya mti.",
      answer: mcq(
        [
          "Maembe ni matamu",
          "Tamaa mbaya huleta hasara",
          "Mzee Odhiambo ni mkarimu",
          "Nyani hupenda kupanda miti",
        ],
        1,
      ),
      finalAnswer: "Tamaa mbaya huleta hasara",
      steps: [
        s("Nyani alichukua zaidi ya uwezo wake", "Hii ni tamaa.", "M1"),
        s(
          "Matokeo yake ni maembe kuoza",
          "Ndiyo hasara, kwa hiyo funzo ni tamaa mbaya huleta hasara.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Mashairi: vina na mapigo                                        */
/* ------------------------------------------------------------------ */

const shairiKijijini = passage(
  "poem",
  [
    "Kijijini kuna raha",
    "Wanafunzi wana raha",
    "",
    "Mapema tuko shuleni",
    "Jioni tuko nyumbani",
  ],
  { title: "Kijijini kwetu" },
);

const vinaJedwali = (swali: boolean) =>
  table(
    ["Mstari", "Mapigo", "Neno la mwisho", "Kina"],
    [
      ["Kijijini kuna raha", "8", "raha", "ha"],
      ["Wanafunzi wana raha", "8", "raha", "ha"],
      ["Mapema tuko shuleni", "8", "shuleni", swali ? "?" : "ni"],
      ["Jioni tuko nyumbani", "8", "nyumbani", "ni"],
    ],
    "Vina na mapigo katika shairi",
  );

const vina = makeConcept({
  slug: "k5-vina",
  title: "Mashairi: vina na mapigo",
  summary:
    "Shairi lina mistari, beti, vina na mapigo. Jifunze kutambua sehemu hizi katika shairi fupi.",
  lesson: {
    objectives: [
      "Kutaja sehemu za shairi: mstari, ubeti, vina na mapigo",
      "Kutambua vina vya mwisho katika shairi",
      "Kuhesabu mapigo (silabi) katika mstari wa shairi",
    ],
    explanation: [
      "Shairi ni maandishi yenye mpangilio maalum wa maneno unaoleta mdundo na ujumbe. Shairi lina mistari, na mistari hupangwa katika vikundi viitwavyo beti, yaani ubeti mmoja au beti nyingi. Shairi letu la Kijijini kwetu lina beti mbili, kila ubeti una mistari miwili.",
      "Vina ni sauti zinazofanana mwishoni mwa mistari. Katika ubeti wa kwanza wa shairi letu, mistari yote miwili huisha kwa neno raha, kwa hiyo kina chake ni -ha. Katika ubeti wa pili, mistari huisha kwa shuleni na nyumbani, kwa hiyo kina ni -ni. Vina hufanya shairi lipendeze likisomwa kwa sauti.",
      "Mapigo ni idadi ya silabi katika mstari. Mstari Kijijini kuna raha una silabi nane: ki-ji-ji-ni ku-na ra-ha. Washairi hupenda kuweka idadi sawa ya mapigo katika kila mstari ili shairi liwe na mdundo mzuri unaoimbika.",
      "Unaposoma shairi, soma kwa sauti na usikilize vina. Hesabu silabi za kila mstari kwa kupiga makofi. Pia jiulize shairi linaeleza nini. Hilo ndilo ujumbe wake. Shairi hili linaeleza furaha ya maisha ya kijijini na shuleni.",
    ],
    keyFacts: [
      { title: "Ubeti", statement: "Kikundi cha mistari katika shairi." },
      {
        title: "Vina",
        statement:
          "Sauti zinazofanana mwishoni mwa mistari, kama raha na raha.",
      },
      { title: "Mapigo", statement: "Idadi ya silabi katika mstari mmoja." },
    ],
    workedExample: {
      problem: "Taja kina na mapigo ya mstari “Jioni tuko nyumbani”.",
      diagram: shairiKijijini,
      steps: [
        "Neno la mwisho ni nyumbani, linaishia kwa silabi ni, kwa hiyo kina ni -ni.",
        "Gawanya silabi: ji-o-ni tu-ko nyu-mba-ni.",
        "Hesabu: 3 + 2 + 3 = silabi 8.",
      ],
      answer: "Kina ni -ni; mapigo ni 8.",
    },
    commonMistakes: [
      "Kuchanganya vina na mapigo",
      "Kuhesabu herufi badala ya silabi wakati wa kuhesabu mapigo",
      "Kusahau kwamba vina viko mwishoni mwa mstari tu",
    ],
    realLifeLink:
      "Nyimbo za shule, nyimbo za kitamaduni na mashairi ya kuimba kwenye mashindano ya muziki hutumia vina na mapigo kuleta mdundo.",
    diagrams: [
      shairiKijijini,
      vinaJedwali(false),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Soma shairi kwa sauti na usikilize vina.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Vina",
      statement: "Vina ni sauti zinazofanana mwishoni mwa mistari ya shairi.",
    },
    {
      kind: "definition",
      title: "Mapigo",
      statement: "Mapigo ni idadi ya silabi katika mstari wa shairi.",
    },
  ],
  questions: [
    vq({
      key: "kis5-vina-1",
      difficulty: "foundation",
      prompt: "Kikundi cha mistari katika shairi kinaitwaje?",
      answer: mcq(["Kina", "Ubeti", "Kichwa", "Mapigo"], 1),
      finalAnswer: "Ubeti",
      steps: [
        s("Mistari hupangwa katika vikundi", "Kikundi kimoja ni ubeti.", "B1"),
      ],
    }),
    vq({
      key: "kis5-vina-2",
      difficulty: "foundation",
      prompt: "Vina ni nini?",
      answer: mcq(
        [
          "Idadi ya silabi katika mstari",
          "Jina la mshairi",
          "Sauti zinazofanana mwishoni mwa mistari",
          "Kichwa cha shairi",
        ],
        2,
      ),
      finalAnswer: "Sauti zinazofanana mwishoni mwa mistari",
      steps: [s("Vina viko mwishoni mwa mistari", "Hufanana kwa sauti.", "B1")],
    }),
    vq({
      key: "kis5-vina-3",
      difficulty: "standard",
      prompt: "Soma shairi. Ubeti wa kwanza unaisha kwa kina kipi?",
      diagram: shairiKijijini,
      answer: text(["ha", "-ha", "kina ha", "kina cha ha", "kina -ha"]),
      finalAnswer: "-ha",
      steps: [
        s(
          "Mistari miwili inaisha kwa raha",
          "Silabi ya mwisho ni ha, kwa hiyo kina ni -ha.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vina-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kina gani?",
      diagram: vinaJedwali(true),
      answer: mcq(["ha", "ra", "ni", "shu"], 2),
      finalAnswer: "ni",
      steps: [
        s("Shuleni huisha kwa ni", "Hiki ndicho kina cha mstari huo.", "B1"),
      ],
    }),
    vq({
      key: "kis5-vina-5",
      difficulty: "standard",
      prompt:
        "Mstari “Wanafunzi wana raha” una mapigo mangapi? Gawa: wa-na-fu-nzi wa-na ra-ha.",
      diagram: vinaJedwali(false),
      answer: mcq(["6", "7", "9", "8"], 3),
      finalAnswer: "8",
      steps: [s("Silabi 4 + 2 + 2", "Jumla ni mapigo 8.", "B1")],
    }),
    vq({
      key: "kis5-vina-6",
      difficulty: "advanced",
      prompt: "Ni jozi ipi ya mistari ina vina vinavyofanana?",
      diagram: shairiKijijini,
      answer: mcq(
        [
          "Kijijini kuna raha / Jioni tuko nyumbani",
          "Mapema tuko shuleni / Jioni tuko nyumbani",
          "Wanafunzi wana raha / Mapema tuko shuleni",
          "Kijijini kuna raha / Mapema tuko shuleni",
        ],
        1,
      ),
      finalAnswer: "Mapema tuko shuleni / Jioni tuko nyumbani",
      steps: [
        s(
          "Mistari ya ubeti wa pili inaisha kwa shuleni na nyumbani",
          "Yote mawili yanaishia -ni.",
          "M1",
        ),
        s(
          "Mistari mingine inaishia -ha au -ni tofauti",
          "Jozi sahihi ni ya ubeti wa pili.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusoma5: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description: "Wazo kuu katika kifungu na mfuatano wa matukio.",
      concepts: [wazoKuu, mfuatano],
    },
    {
      slug: "kusoma-kwa-mapana",
      title: "Kusoma kwa mapana",
      description:
        "Hadithi za wanyama na mafunzo yake; mashairi: vina na mapigo.",
      concepts: [hadithiZaWanyama, vina],
    },
  ],
};
