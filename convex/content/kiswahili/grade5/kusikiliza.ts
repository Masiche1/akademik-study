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

/* KICD Kiswahili Gredi 5, kipengele: Kusikiliza na Kuzungumza.
 * Vipengele vidogo: matamshi; mazungumzo. */

/* ------------------------------------------------------------------ */
/* 1. Vitanza ndimi                                                   */
/* ------------------------------------------------------------------ */

const vitanzaJedwali = (swali: boolean) =>
  table(
    ["Kitanza ndimi", "Sauti inayorudiwa"],
    [
      ["Chura alichota chai chungu.", "ch"],
      ["Mama Mwajuma alipika mchuzi mtamu.", swali ? "?" : "m"],
      ["Kaka Kamau aliokota kuku kumi.", "k"],
    ],
    "Vitanza ndimi vitatu",
  );

const mazoeziYaVitanza = flow(
  "Jinsi ya kufanya mazoezi ya kitanza ndimi",
  [
    [
      "Soma polepole",
      "Soma sentensi polepole huku ukitamka kila silabi waziwazi.",
      "eye",
    ],
    [
      "Sikiliza sauti",
      "Sikiliza sauti inayorudiwa na uhakikishe unaitamka vizuri.",
      "ear",
    ],
    [
      "Ongeza kasi",
      "Soma kwa kasi kidogo kidogo bila kukosea maneno.",
      "timer",
    ],
    [
      "Rudia mara tatu",
      "Rudia kitanza ndimi mara tatu mfululizo bila kukwama.",
      "check",
    ],
  ],
  { caption: "Anza polepole kisha uongeze kasi." },
);

const vitanzaNdimi = makeConcept({
  slug: "k5-vitanza-ndimi",
  title: "Vitanza ndimi",
  summary:
    "Vitanza ndimi ni sentensi fupi zenye sauti zinazofanana zinazotufanya tuwe mahiri katika kutamka maneno.",
  lesson: {
    objectives: [
      "Kueleza kitanza ndimi ni nini",
      "Kutambua sauti inayorudiwa katika kitanza ndimi",
      "Kusema vitanza ndimi kwa usahihi na kwa taratibu",
    ],
    explanation: [
      "Kitanza ndimi ni sentensi fupi yenye sauti zinazofanana zinazorudiwa mara nyingi. Ni vigumu kukisema haraka bila kukosea, na ndiyo sababu kinaitwa kitanza ndimi, yaani kinachoichanganya ulimi. Mfano ni: Chura alichota chai chungu.",
      "Vitanza ndimi hutusaidia kutamka sauti ngumu kwa usahihi, kama ch, m, k na sh. Pia hutufanya tuwe wasikilizaji wazuri, kwa sababu tunahitaji kusikiliza sauti inayorudiwa. Wanafunzi wengi hupenda kushindana kusema vitanza ndimi darasani.",
      "Ili kusema kitanza ndimi vizuri, anza polepole. Tamka kila silabi waziwazi, kisha ongeza kasi kidogo kidogo. Usiogope kukosea, kwa sababu kukosea ni sehemu ya mazoezi. Ukirudia mara nyingi utakisema kwa wepesi.",
      "Unaposikiliza mwenzako akisema kitanza ndimi, tazama kama anatamka sauti zote kwa usahihi. Mwambie vizuri pale alipokosea na mumsaidie kujaribu tena. Hivyo mnajifunza pamoja.",
    ],
    keyFacts: [
      {
        title: "Kitanza ndimi",
        statement:
          "Sentensi fupi yenye sauti zinazofanana zinazorudiwa, ngumu kusema haraka.",
      },
      {
        title: "Faida",
        statement: "Hutusaidia kutamka sauti ngumu na kuboresha usikivu.",
      },
      {
        title: "Mazoezi",
        statement: "Anza polepole, tamka kila silabi, kisha ongeza kasi.",
      },
    ],
    workedExample: {
      problem:
        "Panga maneno ili upate kitanza ndimi, kisha utaje sauti inayorudiwa.",
      diagram: sentenceSim(["Chura", "alichota", "chai", "chungu."], {
        hint: "Panga maneno kwa mpangilio sahihi.",
      }),
      steps: [
        "Maneno yakipangwa vizuri yanatoa: Chura alichota chai chungu.",
        "Maneno chura, alichota, chai na chungu yote yana sauti ch.",
        "Kwa hiyo sauti inayorudiwa ni ch.",
      ],
      answer: "Chura alichota chai chungu. Sauti inayorudiwa ni ch.",
    },
    commonMistakes: [
      "Kusema kitanza ndimi kwa haraka sana tangu mwanzo na kukosea maneno",
      "Kuruka silabi, kwa mfano kusema “alicota” badala ya “alichota”",
      "Kudhani vitanza ndimi ni vya kuchekesha tu na havina faida ya kujifunza",
    ],
    realLifeLink:
      "Mwalimu na mwanafunzi hutumia vitanza ndimi darasani na kwenye michezo ya shuleni ili kuboresha matamshi ya Kiswahili.",
    diagrams: [
      mazoeziYaVitanza,
      vitanzaJedwali(false),
      passage(
        "prose",
        [
          "Mama Mwajuma alipika mchuzi mtamu. Mchuzi wa Mama Mwajuma ulikuwa mtamu mno.",
        ],
        { title: "Kitanza ndimi cha sauti m" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kitanza ndimi",
      statement:
        "Kitanza ndimi ni sentensi fupi yenye sauti zinazofanana zinazorudiwa mara nyingi.",
    },
    {
      kind: "convention",
      title: "Mazoezi",
      statement:
        "Kitanza ndimi husemwa polepole kwanza, kisha kasi huongezwa taratibu.",
    },
  ],
  questions: [
    vq({
      key: "kis5-vitanza-1",
      difficulty: "foundation",
      prompt: "Kitanza ndimi ni nini?",
      answer: mcq(
        [
          "Wimbo mrefu wa harusi",
          "Sentensi ndefu yenye maana ya kina",
          "Sentensi fupi yenye sauti zinazofanana zinazorudiwa",
          "Hadithi ya wanyama",
        ],
        2,
      ),
      finalAnswer: "Sentensi fupi yenye sauti zinazofanana zinazorudiwa",
      steps: [
        s(
          "Kitanza ndimi kina sauti zinazorudiwa",
          "Ni sentensi fupi inayochanganya ulimi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vitanza-2",
      difficulty: "foundation",
      prompt:
        "Katika kitanza ndimi “Chura alichota chai chungu”, ni sauti ipi inarudiwa?",
      answer: mcq(["s", "ch", "k", "m"], 1),
      finalAnswer: "ch",
      steps: [
        s("Chura, alichota, chai, chungu", "Maneno yote manne yana ch.", "B1"),
      ],
    }),
    vq({
      key: "kis5-vitanza-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sauti gani?",
      diagram: vitanzaJedwali(true),
      answer: mcq(["k", "ch", "m", "p"], 2),
      finalAnswer: "m",
      steps: [
        s(
          "Mama, Mwajuma, mchuzi, mtamu",
          "Maneno haya yote yana sauti m.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vitanza-4",
      difficulty: "standard",
      prompt:
        "Unapoanza kufanya mazoezi ya kitanza ndimi, unapaswa kufanya nini kwanza?",
      diagram: mazoeziYaVitanza,
      answer: mcq(
        [
          "Kukisema kwa kasi kubwa sana",
          "Kukisoma kimya kimya bila kutamka",
          "Kukisema mara moja kisha kuacha",
          "Kukisoma polepole na kutamka kila silabi",
        ],
        3,
      ),
      finalAnswer: "Kukisoma polepole na kutamka kila silabi",
      steps: [
        s(
          "Hatua ya kwanza ni kusoma polepole",
          "Kasi huongezwa baadaye.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vitanza-5",
      difficulty: "standard",
      prompt:
        "Soma kisha ujibu: Kwa nini Wanjiru alianza kusema kitanza ndimi polepole?",
      diagram: passage(
        "dialogue",
        [
          "Mwalimu: Wanjiru, sema kitanza ndimi chako.",
          "Wanjiru: Kaka Kamau aliokota kuku kumi.",
          "Mwalimu: Umekisema vizuri. Kwa nini ulikisema polepole?",
          "Wanjiru: Ili nitamke kila silabi kwa usahihi, mwalimu.",
        ],
        { title: "Darasani" },
      ),
      answer: mcq(
        [
          "Alikuwa amechoka",
          "Ili atamke kila silabi kwa usahihi",
          "Hakujua maneno yake",
          "Alitaka kumaliza upesi",
        ],
        1,
      ),
      finalAnswer: "Ili atamke kila silabi kwa usahihi",
      steps: [
        s(
          "Wanjiru alisema alitaka kutamka silabi kwa usahihi",
          "Kasi huongezwa baada ya kutamka vizuri.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-vitanza-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi kati ya hizi ni kitanza ndimi kizuri?",
      answer: mcq(
        [
          "Mwalimu alikuja darasani asubuhi.",
          "Tulikwenda sokoni jana jioni.",
          "Kaka Kamau aliokota kuku kumi.",
          "Mvua ilinyesha usiku kucha.",
        ],
        2,
      ),
      finalAnswer: "Kaka Kamau aliokota kuku kumi.",
      steps: [
        s(
          "Kitanza ndimi hurudia sauti moja",
          "Sentensi ya tatu inarudia sauti k kwenye maneno mengi.",
          "M1",
        ),
        s(
          "Sentensi nyingine hazirudii sauti moja",
          "Kwa hiyo si vitanza ndimi.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Silabi na mkazo                                                 */
/* ------------------------------------------------------------------ */

const silabiJedwali = (swali: boolean) =>
  table(
    ["Neno", "Silabi", "Idadi", "Mkazo uko kwenye"],
    [
      ["kitabu", "ki-ta-bu", "3", "ta"],
      ["mwalimu", swali ? "?" : "mwa-li-mu", "3", "li"],
      ["shule", "shu-le", "2", "shu"],
      ["wanafunzi", "wa-na-fu-nzi", "4", "fu"],
    ],
    "Silabi na mkazo",
  );

const silabiMkazo = makeConcept({
  slug: "k5-silabi-mkazo",
  title: "Silabi na mkazo",
  summary:
    "Silabi ni sehemu za neno zinazotamkwa kwa pumzi moja. Mkazo ni nguvu ya sauti kwenye silabi fulani.",
  lesson: {
    objectives: [
      "Kueleza silabi ni nini na kuhesabu silabi za neno",
      "Kugawa maneno katika silabi",
      "Kutambua silabi yenye mkazo katika neno la Kiswahili",
    ],
    explanation: [
      "Silabi ni sehemu ya neno inayotamkwa kwa mpigo mmoja wa sauti. Katika Kiswahili, silabi nyingi huishia kwa irabu, yaani a, e, i, o au u. Silabi inaweza kuwa irabu peke yake, kama a, au konsonanti moja au zaidi pamoja na irabu, kama ki, ta na nzi.",
      "Ili kuhesabu silabi, tamka neno polepole huku ukipiga makofi kila unaposikia mpigo. Neno kitabu hugawanywa ki-ta-bu, kwa hiyo lina silabi tatu. Neno shule hugawanywa shu-le, kwa hiyo lina silabi mbili. Neno wanafunzi ni wa-na-fu-nzi, lenye silabi nne.",
      "Mkazo ni nguvu ya sauti tunayoweka kwenye silabi moja ya neno. Katika Kiswahili, mkazo karibu kila mara huangukia silabi ya pili kutoka mwisho. Katika kitabu, mkazo uko kwenye ta: ki-TA-bu. Katika mwalimu, mkazo uko kwenye li: mwa-LI-mu.",
      "Kutamka mkazo vizuri hufanya usemi wetu usikike wa kawaida na wa Kiswahili sanifu. Tumia jedwali hapa chini kuona silabi na mkazo wa maneno mbalimbali, kisha jaribu maneno mengine kama mapishi na kasuku.",
    ],
    keyFacts: [
      {
        title: "Silabi",
        statement:
          "Sehemu ya neno inayotamkwa kwa mpigo mmoja, mara nyingi huishia irabu.",
      },
      {
        title: "Kuhesabu silabi",
        statement: "Piga makofi kila mpigo: ki-ta-bu ni silabi 3.",
      },
      {
        title: "Mkazo",
        statement: "Huangukia silabi ya pili kutoka mwisho: ki-TA-bu.",
      },
    ],
    workedExample: {
      problem: "Gawa neno “kasuku” katika silabi na utaje silabi yenye mkazo.",
      diagram: silabiJedwali(false),
      steps: [
        "Tamka polepole na upige makofi: ka-su-ku. Kuna silabi tatu.",
        "Mkazo huangukia silabi ya pili kutoka mwisho.",
        "Kutoka mwisho: ku ni ya kwanza, su ni ya pili. Kwa hiyo mkazo uko kwenye su: ka-SU-ku.",
      ],
      answer: "ka-su-ku; silabi 3; mkazo uko kwenye su.",
    },
    commonMistakes: [
      "Kuhesabu herufi badala ya silabi, kwa mfano kusema shule ina silabi tano",
      "Kuweka mkazo kwenye silabi ya kwanza kama katika Kiingereza",
      "Kugawa silabi katikati ya konsonanti na irabu, kwa mfano kusema k-i-t-a-b-u",
    ],
    realLifeLink:
      "Unapoimba, kusoma shairi au kutamka majina ya mahali kama Kisumu na Nakuru, unahitaji kuweka mkazo mahali pake ili usikike vizuri.",
    diagrams: [
      silabiJedwali(false),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Soma kwa sauti na uhesabu silabi za maneno unayosoma.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Silabi",
      statement:
        "Silabi ni sehemu ya neno inayotamkwa kwa mpigo mmoja wa sauti.",
    },
    {
      kind: "convention",
      title: "Mkazo",
      statement:
        "Mkazo katika maneno ya Kiswahili huangukia silabi ya pili kutoka mwisho.",
    },
  ],
  questions: [
    vq({
      key: "kis5-silabi-1",
      difficulty: "foundation",
      prompt: "Neno “kitabu” lina silabi ngapi?",
      answer: mcq(["2", "3", "4", "6"], 1),
      finalAnswer: "3",
      steps: [s("Gawa neno: ki-ta-bu", "Kuna mipigo mitatu.", "B1")],
    }),
    vq({
      key: "kis5-silabi-2",
      difficulty: "foundation",
      prompt: "Mkazo katika neno la Kiswahili huangukia silabi ipi?",
      answer: mcq(
        [
          "Silabi ya kwanza",
          "Silabi ya mwisho",
          "Silabi ya pili kutoka mwisho",
          "Silabi yoyote",
        ],
        2,
      ),
      finalAnswer: "Silabi ya pili kutoka mwisho",
      steps: [
        s("Kanuni ya mkazo ni ya pili kutoka mwisho", "Mfano: ki-TA-bu.", "B1"),
      ],
    }),
    vq({
      key: "kis5-silabi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: silabiJedwali(true),
      answer: mcq(["mwa-li-mu", "mw-ali-mu", "m-wa-li-mu", "mwal-i-mu"], 0),
      finalAnswer: "mwa-li-mu",
      steps: [
        s("Mwalimu lina silabi tatu", "Mwa, li na mu ndizo silabi zake.", "B1"),
      ],
    }),
    vq({
      key: "kis5-silabi-4",
      difficulty: "standard",
      prompt:
        "Katika neno “wanafunzi” (wa-na-fu-nzi), mkazo uko kwenye silabi ipi?",
      diagram: silabiJedwali(false),
      answer: mcq(["wa", "na", "fu", "nzi"], 2),
      finalAnswer: "fu",
      steps: [
        s(
          "Silabi ya pili kutoka mwisho ni fu",
          "Kutoka mwisho: nzi, kisha fu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-silabi-5",
      difficulty: "standard",
      prompt:
        "Gawa neno “mapishi” katika silabi. Tumia kistari (-) kati ya silabi.",
      answer: text(["ma-pi-shi", "ma pi shi", "ma-pi-shi.", "ma - pi - shi"]),
      finalAnswer: "ma-pi-shi",
      steps: [s("Tamka polepole: ma, pi, shi", "Kuna silabi tatu.", "B1")],
    }),
    vq({
      key: "kis5-silabi-6",
      difficulty: "advanced",
      prompt:
        "Neno “wasichana” lina silabi ngapi na mkazo uko kwenye silabi ipi?",
      answer: mcq(
        [
          "Silabi 4; mkazo kwenye “na”",
          "Silabi 4; mkazo kwenye “cha”",
          "Silabi 3; mkazo kwenye “si”",
          "Silabi 5; mkazo kwenye “wa”",
        ],
        1,
      ),
      finalAnswer: "Silabi 4; mkazo kwenye “cha”",
      steps: [
        s("Gawa neno: wa-si-cha-na", "Kuna silabi nne.", "M1"),
        s(
          "Silabi ya pili kutoka mwisho ni cha",
          "Mkazo uko kwenye cha: wa-si-CHA-na.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Mazungumzo kwa simu                                             */
/* ------------------------------------------------------------------ */

const simuMazungumzo = passage(
  "dialogue",
  [
    "Baraka: Halo, habari za jioni?",
    "Mama Zawadi: Nzuri. Nani anaongea?",
    "Baraka: Ni mimi Baraka, mwanafunzi mwenzake Zawadi wa darasa la tano. Naweza kuongea na Zawadi?",
    "Mama Zawadi: Subiri kidogo, ninamwita.",
    "Zawadi: Halo Baraka, habari yako?",
    "Baraka: Nzuri. Nilitaka kukuuliza kuhusu kazi ya nyumbani. Asante, kwa heri.",
  ],
  { title: "Baraka anampigia Zawadi simu" },
);

const simuFlow = (swali: boolean) =>
  flow(
    "Hatua za mazungumzo kwa simu",
    [
      [
        "Toa salamu",
        "Anza kwa kusema halo na salamu kama habari za asubuhi.",
        "hand",
      ],
      ["Jitambulishe", "Sema jina lako na unamtafuta nani.", "people"],
      swali
        ? ["?"]
        : ["Eleza sababu", "Eleza kwa ufupi kwa nini unapiga simu.", "bulb"],
      ["Sikiliza", "Mwache mwenzako azungumze bila kumkatiza.", "ear"],
      [
        "Agana kwa heshima",
        "Shukuru na useme kwa heri kabla ya kukata simu.",
        "check",
      ],
    ],
    { caption: "Hatua tano za mazungumzo mazuri kwa simu." },
  );

const simu = makeConcept({
  slug: "k5-simu",
  title: "Mazungumzo kwa simu",
  summary:
    "Mazungumzo kwa simu yana adabu zake. Jifunze kupiga na kupokea simu kwa heshima na kwa Kiswahili sanifu.",
  lesson: {
    objectives: [
      "Kutaja hatua za mazungumzo kwa simu",
      "Kutumia maneno ya adabu wakati wa kupiga na kupokea simu",
      "Kuigiza mazungumzo mafupi kwa simu",
    ],
    explanation: [
      "Kuzungumza kwa simu hakufanani na kuzungumza uso kwa uso kwa sababu hatumwoni mtu. Tunategemea sauti peke yake, kwa hiyo tunapaswa kusema polepole, kwa sauti ya kutosha na kwa adabu. Tunatumia maneno kama halo, samahani na asante.",
      "Unapopiga simu, toa salamu kwanza, kisha ujitambulishe. Sema, kwa mfano: Halo, habari za jioni? Ni mimi Baraka. Naweza kuongea na Zawadi? Kisha eleza kwa ufupi sababu ya kupiga simu. Usiongee mambo mengi yasiyo na lazima.",
      "Unapopokea simu, sema halo na salamu, kisha uulize ni nani anapiga. Kama mtu anayetafutwa hayuko, sema: Subiri kidogo, ninamwita, au Hayupo, naweza kuchukua ujumbe? Ukigundua mpigaji amekosea nambari, sema: Samahani, umekosea nambari.",
      "Mwishoni mwa mazungumzo, shukuru na uage kwa heshima, kwa mfano: Asante, kwa heri. Usikate simu ghafla. Sikiliza kwa makini mwenzako akisema, usimkatize, na urudie jambo muhimu kama nambari au wakati wa mkutano ili kuhakikisha umeelewa.",
    ],
    keyFacts: [
      {
        title: "Mwanzo",
        statement: "Toa salamu na ujitambulishe: Halo, ni mimi Baraka.",
      },
      {
        title: "Maneno ya adabu",
        statement: "Samahani, tafadhali, asante na kwa heri.",
      },
      {
        title: "Usikivu",
        statement: "Sikiliza bila kukatiza na urudie jambo muhimu.",
      },
    ],
    workedExample: {
      problem: "Mpigaji amekosea nambari. Unamjibuje kwa adabu?",
      diagram: simuFlow(false),
      steps: [
        "Anza kwa salamu: Halo, habari yako?",
        "Eleza kwa heshima kwamba amekosea: Samahani, umekosea nambari.",
        "Agana kwa adabu: Hakuna shida, kwa heri.",
      ],
      answer: "Halo. Samahani, umekosea nambari. Kwa heri.",
    },
    commonMistakes: [
      "Kuanza mazungumzo bila salamu au bila kujitambulisha",
      "Kukata simu ghafla bila kuaga",
      "Kuzungumza kwa sauti ya juu sana au kumkatiza mwenzako",
    ],
    realLifeLink:
      "Unapompigia bibi, rafiki au mwalimu simu, kuwa na adabu kunaonyesha heshima yako na kunafanya mazungumzo yawe rahisi.",
    diagrams: [
      simuFlow(false),
      simuMazungumzo,
      table(
        ["Hali", "Maneno ya kusema"],
        [
          ["Kupokea simu", "Halo, habari za asubuhi?"],
          ["Kumtafuta mtu", "Naweza kuongea na Zawadi?"],
          ["Mtu hayupo", "Hayupo, naweza kuchukua ujumbe?"],
          ["Umekosea nambari", "Samahani, nimekosea nambari."],
          ["Kuaga", "Asante, kwa heri."],
        ],
        "Maneno ya adabu kwa simu",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Mwanzo wa simu",
      statement: "Mazungumzo ya simu huanza kwa salamu na kujitambulisha.",
    },
    {
      kind: "convention",
      title: "Mwisho wa simu",
      statement: "Mazungumzo huisha kwa shukrani na kuaga kwa heshima.",
    },
  ],
  questions: [
    vq({
      key: "kis5-simu-1",
      difficulty: "foundation",
      prompt: "Unapopokea simu, unapaswa kusema nini kwanza?",
      answer: mcq(
        [
          "Nipe pesa mara moja",
          "Halo, habari za asubuhi?",
          "Kwa heri",
          "Sitaki kuongea",
        ],
        1,
      ),
      finalAnswer: "Halo, habari za asubuhi?",
      steps: [
        s(
          "Mazungumzo huanza kwa salamu",
          "Halo na salamu ni adabu ya kuanza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-simu-2",
      difficulty: "foundation",
      prompt: "Umepigiwa simu na mtu aliyekosea nambari. Unamjibuje kwa adabu?",
      answer: mcq(
        [
          "Kata simu mara moja",
          "Mfokee kwa sauti kubwa",
          "Samahani, umekosea nambari",
          "Usijibu chochote",
        ],
        2,
      ),
      finalAnswer: "Samahani, umekosea nambari",
      steps: [
        s("Mwambie kwa heshima", "Neno samahani linaonyesha adabu.", "B1"),
      ],
    }),
    vq({
      key: "kis5-simu-3",
      difficulty: "standard",
      prompt: "Soma mazungumzo kisha ujibu: Baraka alitaka kuongea na nani?",
      diagram: simuMazungumzo,
      answer: mcq(["Mama Zawadi", "Mwalimu", "Baba yake", "Zawadi"], 3),
      finalAnswer: "Zawadi",
      steps: [
        s(
          "Baraka aliuliza: Naweza kuongea na Zawadi?",
          "Zawadi ndiye aliyetafutwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-simu-4",
      difficulty: "standard",
      prompt:
        "Mama Zawadi aliposema “Subiri kidogo, ninamwita”, alimaanisha nini?",
      diagram: simuMazungumzo,
      answer: mcq(
        [
          "Baraka akate simu",
          "Baraka asubiri kwa muda mfupi hadi Zawadi aje",
          "Zawadi hayupo kabisa",
          "Baraka apige tena kesho",
        ],
        1,
      ),
      finalAnswer: "Baraka asubiri kwa muda mfupi hadi Zawadi aje",
      steps: [
        s(
          "Subiri kidogo humaanisha kusubiri muda mfupi",
          "Mama Zawadi alikuwa anamwita Zawadi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-simu-5",
      difficulty: "standard",
      prompt: "Tazama mchoro. Hatua iliyoandikwa ? ni ipi?",
      diagram: simuFlow(true),
      answer: mcq(
        [
          "Kata simu",
          "Toa salamu tena",
          "Eleza sababu ya kupiga simu",
          "Omba pesa",
        ],
        2,
      ),
      finalAnswer: "Eleza sababu ya kupiga simu",
      steps: [
        s(
          "Baada ya kujitambulisha unaeleza sababu",
          "Kisha unamsikiliza mwenzako.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-simu-6",
      difficulty: "advanced",
      prompt:
        "Unampigia mwalimu wako simu ili kumwomba ruhusa ya kutohudhuria shule kesho. Ni mwanzo upi una adabu zaidi?",
      answer: mcq(
        [
          "Mwalimu, nipe ruhusa kesho.",
          "Halo mwalimu, habari za jioni? Ni mimi Juma wa darasa la tano. Naomba ruhusa tafadhali.",
          "Nani huyo? Nataka ruhusa.",
          "Kesho sitakuja shuleni, kwa heri.",
        ],
        1,
      ),
      finalAnswer:
        "Halo mwalimu, habari za jioni? Ni mimi Juma wa darasa la tano. Naomba ruhusa tafadhali.",
      steps: [
        s(
          "Una salamu na umejitambulisha",
          "Hizi ni hatua mbili za kwanza za simu.",
          "M1",
        ),
        s(
          "Umetumia neno tafadhali",
          "Neno la adabu linaonyesha heshima kwa mwalimu.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Kutoa na kufuata maelekezo                                      */
/* ------------------------------------------------------------------ */

const maelekezoJedwali = table(
  ["Neno au kifungu", "Maana"],
  [
    ["Nenda moja kwa moja", "Endelea mbele bila kugeuka"],
    ["Geuka kushoto", "Elekea upande wa kushoto"],
    ["Geuka kulia", "Elekea upande wa kulia"],
    ["Kando ya", "Karibu na, pembeni mwa"],
    ["Mbele ya", "Upande wa mbele wa kitu"],
    ["Baada ya", "Ukishapita kitu hicho"],
  ],
  "Maneno ya maelekezo",
);

const njiaYaMaktaba = passage(
  "prose",
  [
    "Toka lango la shule na uende moja kwa moja hadi barabara kuu. Geuka kulia. Utapita duka la Mzee Kimani. Endelea hadi ufike kwenye kanisa. Maktaba iko kando ya kanisa, upande wa kushoto.",
  ],
  { title: "Njia ya kwenda maktabani" },
);

const maelekezo = makeConcept({
  slug: "k5-maelekezo",
  title: "Kutoa na kufuata maelekezo",
  summary:
    "Maelekezo humwonyesha mtu njia au jinsi ya kufanya jambo. Jifunze maneno ya mwelekeo na jinsi ya kuyatoa kwa uwazi.",
  lesson: {
    objectives: [
      "Kutumia maneno ya mwelekeo kama kushoto, kulia na moja kwa moja",
      "Kutoa maelekezo ya njia kwa uwazi",
      "Kufuata maelekezo yaliyosikilizwa na kuyarudia",
    ],
    explanation: [
      "Maelekezo ni maneno yanayomwongoza mtu kufika mahali au kufanya jambo fulani. Tunatoa maelekezo kila siku, kwa mfano tunapomwonyesha mgeni njia ya kwenda sokoni au darasa la mwalimu mkuu. Maelekezo mazuri ni mafupi, wazi na yamepangwa kwa mpangilio.",
      "Maneno muhimu ya mwelekeo ni kushoto, kulia, moja kwa moja, mbele ya, nyuma ya, kando ya na baada ya. Tunatumia pia viunganishi vya mfuatano kama kwanza, kisha na mwishowe ili mtu ajue hatua ipi inafuata.",
      "Mfano wa maelekezo: Toka lango la shule na uende moja kwa moja hadi barabara kuu. Geuka kulia. Utapita duka la Mzee Kimani. Maktaba iko kando ya kanisa, upande wa kushoto. Kila sentensi inatoa hatua moja tu, hivyo ni rahisi kufuata.",
      "Unapofuata maelekezo, sikiliza kwa makini bila kukatiza. Kama hujaelewa, uliza kwa adabu: Naomba urudie, tafadhali. Baada ya kusikiliza, rudia maelekezo kwa maneno yako ili uhakikishe umeelewa kabla ya kuanza safari.",
    ],
    keyFacts: [
      {
        title: "Maneno ya mwelekeo",
        statement:
          "Kushoto, kulia, moja kwa moja, mbele ya, kando ya, baada ya.",
      },
      {
        title: "Maelekezo mazuri",
        statement: "Mafupi, wazi na yamepangwa hatua kwa hatua.",
      },
      {
        title: "Kufuata",
        statement: "Sikiliza, uliza ukikosa kuelewa na urudie maelekezo.",
      },
    ],
    workedExample: {
      problem:
        "Mgeni anauliza maktaba iko wapi. Mweleze kutoka lango la shule.",
      diagram: njiaYaMaktaba,
      steps: [
        "Hatua ya kwanza: nenda moja kwa moja hadi barabara kuu.",
        "Hatua ya pili: geuka kulia na upite duka la Mzee Kimani.",
        "Hatua ya mwisho: ukifika kanisani, maktaba iko kando yake upande wa kushoto.",
      ],
      answer:
        "Moja kwa moja hadi barabara kuu, geuka kulia, pita duka, maktaba iko kando ya kanisa upande wa kushoto.",
    },
    commonMistakes: [
      "Kuchanganya kushoto na kulia wakati wa kutoa maelekezo",
      "Kutoa hatua nyingi kwa sentensi moja ndefu bila mpangilio",
      "Kutoomba kurudiwa maelekezo yasiyoeleweka",
    ],
    realLifeLink:
      "Utahitaji maelekezo mazuri unapomwonyesha mgeni njia ya kwenda sokoni, kituo cha basi au hospitali ya karibu.",
    diagrams: [
      maelekezoJedwali,
      njiaYaMaktaba,
      img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi nchini Kenya",
        "Sokoni, watu hutumia maelekezo kupata maduka na vibanda.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Maelekezo wazi",
      statement:
        "Maelekezo hutolewa hatua kwa hatua kwa maneno ya mwelekeo yaliyo wazi.",
    },
    {
      kind: "convention",
      title: "Kuuliza",
      statement: "Mtu asiyeelewa maelekezo anapaswa kuomba yarudiwe kwa adabu.",
    },
  ],
  questions: [
    vq({
      key: "kis5-maelekezo-1",
      difficulty: "foundation",
      prompt: "Kinyume cha “kushoto” ni kipi?",
      answer: mcq(["mbele", "nyuma", "juu", "kulia"], 3),
      finalAnswer: "kulia",
      steps: [
        s(
          "Kushoto na kulia ni pande mbili tofauti",
          "Kinyume cha kushoto ni kulia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-maelekezo-2",
      difficulty: "foundation",
      prompt: "“Nenda moja kwa moja” inamaanisha nini?",
      answer: mcq(
        [
          "Rudi nyuma",
          "Endelea mbele bila kugeuka",
          "Simama hapo hapo",
          "Geuka upande wa kulia",
        ],
        1,
      ),
      finalAnswer: "Endelea mbele bila kugeuka",
      steps: [s("Moja kwa moja ni bila kupinda", "Unaendelea mbele tu.", "B1")],
    }),
    vq({
      key: "kis5-maelekezo-3",
      difficulty: "standard",
      prompt: "Soma maelekezo. Maktaba iko wapi?",
      diagram: njiaYaMaktaba,
      answer: mcq(
        [
          "Kando ya kanisa",
          "Ndani ya duka",
          "Kando ya lango la shule",
          "Mbele ya barabara kuu",
        ],
        0,
      ),
      finalAnswer: "Kando ya kanisa",
      steps: [
        s(
          "Maelekezo yanasema maktaba iko kando ya kanisa",
          "Ni upande wa kushoto.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-maelekezo-4",
      difficulty: "standard",
      prompt:
        "Baada ya kugeuka kulia barabarani, unapita nini kabla ya kufika kanisani?",
      diagram: njiaYaMaktaba,
      answer: mcq(
        ["Hospitali", "Duka la Mzee Kimani", "Uwanja wa mpira", "Soko kuu"],
        1,
      ),
      finalAnswer: "Duka la Mzee Kimani",
      steps: [
        s(
          "Aya inasema: Utapita duka la Mzee Kimani",
          "Duka hilo liko kabla ya kanisa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-maelekezo-5",
      difficulty: "standard",
      prompt: "Maneno yakipangwa vizuri, sentensi ya maelekezo ni ipi?",
      diagram: sentenceSim(["Geuka", "kushoto", "baada", "ya", "benki."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Benki baada ya geuka kushoto.",
          "Kushoto geuka ya baada benki.",
          "Geuka kushoto baada ya benki.",
          "Baada geuka ya kushoto benki.",
        ],
        2,
      ),
      finalAnswer: "Geuka kushoto baada ya benki.",
      steps: [
        s(
          "Kitenzi kinaanza, kisha upande, kisha mahali",
          "Geuka kushoto baada ya benki.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-maelekezo-6",
      difficulty: "advanced",
      prompt:
        "Mgeni anauliza ofisi ya mwalimu mkuu iko wapi. Ni maelekezo yapi yaliyo wazi zaidi?",
      answer: mcq(
        [
          "Iko huko tu, utaiona.",
          "Tafuta mwenyewe, ni karibu.",
          "Kwanza nenda moja kwa moja, kisha geuka kushoto. Ofisi iko kando ya darasa la nne.",
          "Ni kule, kule, karibu na kule.",
        ],
        2,
      ),
      finalAnswer:
        "Kwanza nenda moja kwa moja, kisha geuka kushoto. Ofisi iko kando ya darasa la nne.",
      steps: [
        s("Maelekezo yamepangwa kwa hatua", "Yametumia kwanza na kisha.", "M1"),
        s(
          "Yametaja upande na mahali halisi",
          "Kushoto na kando ya darasa la nne vinamwongoza mgeni.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusikiliza5: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "matamshi",
      title: "Matamshi",
      description: "Vitanza ndimi; silabi na mkazo katika maneno ya Kiswahili.",
      concepts: [vitanzaNdimi, silabiMkazo],
    },
    {
      slug: "mazungumzo",
      title: "Mazungumzo",
      description: "Mazungumzo kwa simu; kutoa na kufuata maelekezo.",
      concepts: [simu, maelekezo],
    },
  ],
};
