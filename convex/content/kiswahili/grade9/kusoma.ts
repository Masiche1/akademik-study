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

/* KICD Kiswahili Gredi ya 9, mkondo: Kusoma.
 * Vijimkondo: kusoma kwa ufahamu; kusoma kwa kina. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const jahaziPassage = passage(
  "prose",
  [
    "Kila asubuhi, mawimbi ya Bahari Hindi yanapogonga ufuo wa Lamu, sauti ya nyundo husikika karibu na bandari. Ni sauti ya Fundi Bakari Shee, anayetengeneza jahazi, chombo cha baharini kinachotumia tanga, kama mababu zake walivyofanya kwa karne nyingi.",
    'Bakari huchagua mbao ngumu kwa uangalifu mkubwa. Aliipapasa mbao ya jahazi mpya kama mzazi anayemshika mwanawe mchanga. "Jahazi si mashua tu," alisema, "ni historia yetu." Jahazi moja huchukua miezi kadhaa kukamilika.',
    "Hata hivyo, ufundi huu unaelekea [kudorora]. Vijana wengi huhamia mijini kutafuta kazi za ofisini, na mashua za injini za kisasa zimeanza kuchukua nafasi ya jahazi. Mafundi wazee wanazidi kupungua, na hakuna anayerithi ujuzi wao.",
    "Ni jambo la kusikitisha mno kuona urithi huu ukififia. Serikali na wadau wa utalii wanapaswa kuwasaidia mafundi kwa mafunzo na mikopo ili vijana wapate sababu ya kubaki. Tusipochukua hatua sasa, vizazi vijavyo vitaona jahazi kwenye picha tu.",
  ],
  { title: "Jahazi za Lamu: Urithi Unaofifia", source: "Makala ya gazeti" },
);

const makisioTable = (missing: boolean) =>
  table(
    ["Kauli katika makala", "Makisio yanayofaa"],
    [
      [
        "Bakari aliipapasa mbao kama mzazi anayemshika mwanawe",
        missing ? "?" : "Anaipenda kazi yake na anaithamini sana",
      ],
      [
        "Vijana huhamia mijini kutafuta kazi za ofisini",
        "Vijana wengi hawaoni ufundi huu kuwa na mapato mazuri",
      ],
      [
        "Hakuna anayerithi ujuzi wa mafundi wazee",
        "Ujuzi huu unaweza kutoweka bila mafunzo kwa vijana",
      ],
    ],
    "Makisio kutoka kwa maneno ya mwandishi",
  );

const msimamoTable = table(
  ["Dalili", "Maana kuhusu msimamo wa mwandishi"],
  [
    [
      'Maneno ya hisia kama "la kusikitisha mno"',
      "Anaonyesha huzuni na kujali",
    ],
    [
      'Maneno ya amri kama "wanapaswa kuwasaidia"',
      "Anapendekeza hatua zichukuliwe",
    ],
    ['Onyo: "Tusipochukua hatua sasa..."', "Anaona jambo hili ni la dharura"],
  ],
  "Jinsi ya kutambua msimamo wa mwandishi",
);

const maktabaPassage = passage(
  "prose",
  [
    "Maktaba ni hazina ya maarifa. Katika maktaba ya shule au ya kijiji, mwanafunzi hupata vitabu vya hadithi, sayansi na historia bila kulipa pesa nyingi.",
    "Kwanza, kusoma vitabu huongeza msamiati. Mwanafunzi anayesoma kila siku hukutana na maneno mapya na kujifunza jinsi yanavyotumika. Matokeo yake, huandika insha bora na kuzungumza kwa ufasaha.",
    "Pili, kusoma hupanua ufahamu wa dunia. Kupitia vitabu, mwanafunzi wa Turkana anaweza kujua maisha ya watu wa Pwani bila kusafiri. Vilevile, hujifunza kuhusu nchi nyingine na tamaduni zao.",
    "Tatu, maktaba hutoa mahali tulivu pa kujisomea. Nyumbani kuna kelele nyingi, lakini maktabani kuna utulivu unaomsaidia mwanafunzi kuzingatia.",
    "Kwa hivyo, kila mwanafunzi anapaswa kujiunga na maktaba na kusoma mara kwa mara.",
  ],
  { title: "Faida za Kusoma Maktabani" },
);

const ufupishoFlow = (missing: boolean) =>
  flow(
    "Hatua za ufupisho",
    [
      [
        "Soma makala yote",
        "Soma makala mara mbili ili uelewe mada na ujumbe mkuu.",
        "eye",
      ],
      [
        "Tambua mawazo makuu",
        "Pigia mstari wazo kuu la kila aya na uache mifano na maelezo ya ziada.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Andika kwa maneno yako",
            "Unganisha mawazo makuu kwa sentensi zako mwenyewe bila kunakili moja kwa moja.",
            "hand",
          ],
      [
        "Hakiki urefu na sarufi",
        "Hakikisha ufupisho ni mfupi, wenye mantiki na hauna makosa ya tahajia.",
        "check",
      ],
    ],
    { caption: "Ufupisho mzuri hubeba mawazo makuu pekee." },
  );

const ufupishoTable = table(
  ["Weka kwenye ufupisho", "Acha kwenye ufupisho"],
  [
    ["Mawazo makuu ya kila aya", "Mifano ya kina"],
    ["Hoja muhimu za mwandishi", "Maelezo ya ziada na marudio"],
    ["Hitimisho la makala", "Nukuu ndefu na methali za mapambo"],
  ],
  "Nini cha kuweka na nini cha kuacha",
);

const ainaTable = (missing: boolean) =>
  table(
    ["Aina ya shairi", "Idadi ya mishororo katika ubeti"],
    [
      ["Tathnia", "Miwili"],
      ["Tathlitha", missing ? "?" : "Mitatu"],
      ["Tarbia", "Minne"],
      ["Takhmisa", "Mitano"],
      ["Sabilia", "Sita"],
    ],
    "Aina za mashairi kwa idadi ya mishororo",
  );

const bahariTable = (missing: boolean) =>
  table(
    ["Bahari", "Sifa kuu"],
    [
      ["Mathnawi", "Kila mshororo una vipande viwili: ukwapi na utao"],
      [
        "Ukawafi",
        "Kila mshororo una vipande vitatu: ukwapi, utao na mwandamizi",
      ],
      [
        "Mtiririko",
        missing
          ? "?"
          : "Vina hurudiwa kwa mpangilio uleule kutoka ubeti hadi ubeti",
      ],
      [
        "Pindu",
        "Neno la mwisho la mshororo hutumiwa kuanzia mshororo unaofuata",
      ],
      ["Sakarani", "Mchanganyiko wa sifa za bahari zaidi ya moja"],
    ],
    "Bahari za ushairi",
  );

const shuleShairi = passage(
  "poem",
  [
    "Naamka alfajiri, shuleni nataka kwenda,",
    "Mkoba wangu mgongoni, kwa bidii najipinda,",
    "Elimu ni mali yangu, sitaiacha kuipenda,",
    "Kesho nitakuwa bora, mbali nitaenda.",
    "",
    "Mwalimu hunifundisha, kusoma na kuhesabu vema,",
    "Rafiki zangu darasani, tunashirikiana kwa uzima,",
    "Tunasaidiana kazini, tukiishi kwa heshima na wema,",
    "Shule ni nyumba ya pili, tunaipenda kwa moyo mzima.",
    "",
    "Nchi yangu Kenya, nakupenda sana moyoni,",
    "Vijana tutakujenga, tukiwa shuleni na mashambani,",
    "Tutakulinda usiku na mchana, tukifanya kazi bila ubishani,",
    "Mungu ibariki Kenya, na itulie kwa amani.",
  ],
  { title: "Elimu ni Mali", source: "Shairi la wanafunzi" },
);

const tamthiliaPassage = passage(
  "dialogue",
  [
    "Zawadi: (Akiingia mbio, anahema) Baba! Matokeo yametoka! Nimepata alama ya juu zaidi shuleni!",
    "Mzee Salim: (Akiweka chini kikombe cha chai, kimya kitambo) Hongera, binti yangu. Lakini keti. Kuna jambo nilitaka kukuambia.",
    "Mama Zawadi: (Kwa wasiwasi, akimtazama mumewe) Salim, tulikubaliana kulizungumza tukiwa pamoja.",
    "Mzee Salim: Bw. Kombo amependekeza Zawadi aache shule amsaidie dukani. Ada imekuwa ngumu na mavuno yalikuwa hafifu.",
    'Zawadi: (Machozi yakimlenga) Baba, ndoto yangu ni kuwa daktari! Wewe mwenyewe ulisema, "Elimu ni mwanga."',
    "Mama Zawadi: (Akimshika bega) Salim, mwanga ukizimwa, giza huingia. Samaki mkunje angali mbichi.",
    "Mzee Salim: (Kimya kirefu, kisha anainua kichwa) Mmesema kweli. Nitawauza mbuzi wawili ili ada ilipwe. Zawadi, endelea na masomo.",
    "Zawadi: (Akimkumbatia baba) Asante, baba! Sitakuangusha!",
  ],
  { title: "Mwanga wa Zawadi", source: "Kipande cha tamthilia ya wanafunzi" },
);

const wahusikaTable = (missing: boolean) =>
  table(
    ["Mhusika", "Sifa", "Ushahidi"],
    [
      [
        "Zawadi",
        "Mwenye bidii na ndoto",
        "Alipata alama ya juu na anataka kuwa daktari",
      ],
      [
        "Mzee Salim",
        "Mpenda familia, anayekubali ushauri",
        "Alikubali kuuza mbuzi wawili ili ada ilipwe",
      ],
      [
        "Mama Zawadi",
        missing ? "?" : "Mwenye busara na mtetezi wa elimu",
        "Alitumia methali kumshawishi mumewe",
      ],
    ],
    "Wahusika na sifa zao",
  );

const mbinuTamthiliaTable = table(
  ["Mbinu", "Maana", "Mfano katika kipande"],
  [
    ["Methali", "Msemo mfupi wenye hekima", "Samaki mkunje angali mbichi"],
    ["Istiari", 'Kulinganisha vitu bila neno "kama"', "Elimu ni mwanga"],
    [
      "Taharuki",
      "Hali ya kusubiri kwa hamu kujua kitakachotokea",
      "Kimya kirefu cha Mzee Salim",
    ],
    [
      "Maelekezo ya jukwaani",
      "Maneno ya mabano yanayoonyesha vitendo na hisia",
      "(Machozi yakimlenga)",
    ],
  ],
  "Mbinu za uandishi katika tamthilia",
);

/* ------------------------------------------------------------------ */
/* 1. Ufahamu wa kina: makisio na msimamo wa mwandishi                */
/* ------------------------------------------------------------------ */

const ufahamuKina = makeConcept({
  slug: "k9-ufahamu-makisio-msimamo",
  title: "Ufahamu wa kina: makisio na msimamo wa mwandishi",
  summary:
    "Soma makala kwa makini, toa makisio kutokana na maneno ya mwandishi na utambue msimamo wake.",
  lesson: {
    objectives: [
      "Kujibu maswali ya ufahamu kwa kutumia habari iliyo katika makala",
      "Kutoa makisio kutokana na vidokezo vilivyomo katika makala",
      "Kutambua msimamo wa mwandishi na ujumbe wake mkuu",
    ],
    explanation: [
      "Ufahamu wa kina ni kusoma makala na kuelewa si maneno tu, bali pia yale yanayomaanishwa. Msomaji mwerevu huzingatia kichwa, aya, maneno ya hisia na mifano ya mwandishi. Maswali ya ufahamu hupima kama umeelewa habari zilizotajwa wazi na zile zilizofichika.",
      "Makisio ni hitimisho tunalolifikia kwa kutumia vidokezo vilivyomo katika makala pamoja na maarifa yetu. Katika makala ya jahazi za Lamu, mwandishi anasema Bakari aliipapasa mbao kama mzazi anayemshika mwanawe mchanga. Kutokana na hilo tunakisia kwamba Bakari anaipenda kazi yake. Mwandishi hajasema hivyo wazi, lakini vidokezo vinatuongoza.",
      'Msimamo wa mwandishi ni mtazamo wake kuhusu mada. Tunaugundua kwa kutazama maneno ya hisia, maneno ya mapendekezo na maonyo. Mwandishi wa makala ya jahazi anasema "ni jambo la kusikitisha mno" na "wanapaswa kuwasaidia mafundi", hivyo ni wazi kwamba anaunga mkono kulinda ufundi wa jahazi.',
      'Unapojibu maswali ya ufahamu, soma swali kwanza, rudi kwenye makala, tafuta aya husika, kisha ujibu kwa sentensi kamili kwa maneno yako. Maana ya neno lisilojulikana hupatikana kwa kuangalia maneno yanayolizunguka. Kwa mfano, "kudorora" katika makala ya jahazi linamaanisha kupungua au kuzorota.',
    ],
    keyFacts: [
      {
        title: "Makisio",
        statement:
          "Hitimisho linalotokana na vidokezo vya makala, si habari iliyosemwa wazi.",
      },
      {
        title: "Msimamo",
        statement:
          "Mtazamo wa mwandishi, unaotambulika kwa maneno ya hisia, mapendekezo na maonyo.",
      },
      {
        title: "Msamiati",
        statement:
          "Maana ya neno hupatikana kutokana na maneno yanayolizunguka.",
      },
    ],
    workedExample: {
      problem:
        "Mwandishi anasema Bakari aliipapasa mbao kama mzazi anayemshika mwanawe mchanga. Tunakisia nini kuhusu Bakari?",
      diagram: makisioTable(false),
      steps: [
        "Mzazi humshika mwanawe mchanga kwa upole na upendo.",
        "Bakari alishika mbao kwa namna hiyo.",
        "Kwa hivyo anaipenda kazi yake na anaithamini.",
      ],
      answer: "Anaipenda kazi yake na anaithamini sana.",
    },
    commonMistakes: [
      "Kutoa jibu bila kurejea kwenye makala",
      "Kuchanganya makisio na habari iliyosemwa wazi",
      "Kudhani msimamo wa mwandishi ni wa msomaji badala ya kuutafuta kwenye maneno yake",
    ],
    realLifeLink:
      "Unapofuatilia habari kwenye gazeti au redio, kutambua msimamo wa mwandishi hukusaidia kuamua unachoamini.",
    diagrams: [
      jahaziPassage,
      makisioTable(false),
      msimamoTable,
      img(
        LANG_IMG.dhow,
        "Jahazi katika pwani ya Lamu",
        "Jahazi ni chombo cha baharini kinachotumia tanga.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Makisio",
      statement:
        "Makisio ni hitimisho linalofikiwa kwa kutumia vidokezo vya makala pamoja na maarifa ya msomaji.",
    },
    {
      kind: "principle",
      title: "Msimamo wa mwandishi",
      statement:
        "Msimamo wa mwandishi hutambuliwa kupitia maneno ya hisia, mapendekezo na maonyo.",
    },
  ],
  questions: [
    vq({
      key: "kis9-ufahamu-1",
      difficulty: "foundation",
      prompt: "Kwa mujibu wa makala, jahazi ni nini?",
      diagram: jahaziPassage,
      answer: mcq(
        [
          "Ndege ya abiria",
          "Chombo cha baharini kinachotumia tanga",
          "Gari la kubeba mizigo",
          "Nyumba ya wavuvi",
        ],
        1,
      ),
      finalAnswer: "Chombo cha baharini kinachotumia tanga",
      steps: [
        s(
          "Aya ya kwanza inaeleza jahazi",
          "Inasema ni chombo cha baharini kinachotumia tanga.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufahamu-2",
      difficulty: "foundation",
      prompt: "Makisio ni nini?",
      answer: mcq(
        [
          "Hitimisho linalotokana na vidokezo vya makala",
          "Kunakili makala neno kwa neno",
          "Kichwa cha makala",
          "Jina la mwandishi",
        ],
        0,
      ),
      finalAnswer: "Hitimisho linalotokana na vidokezo vya makala",
      steps: [
        s(
          "Makisio hutokana na vidokezo",
          "Msomaji hutumia vidokezo na maarifa yake kufikia hitimisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufahamu-3",
      difficulty: "standard",
      prompt:
        "Kwa nini ufundi wa kutengeneza jahazi unaelekea kudorora, kwa mujibu wa makala?",
      diagram: jahaziPassage,
      answer: mcq(
        [
          "Mbao zimekwisha",
          "Vijana huhamia mijini na mashua za injini zinachukua nafasi ya jahazi",
          "Bahari imekauka",
          "Serikali imepiga marufuku jahazi",
        ],
        1,
      ),
      finalAnswer:
        "Vijana huhamia mijini na mashua za injini zinachukua nafasi ya jahazi",
      steps: [
        s(
          "Aya ya tatu inatoa sababu",
          "Inataja vijana kuhamia mijini na mashua za kisasa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufahamu-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Ni makisio gani yanayofaa kuhusu Bakari anaposhika mbao kama mzazi anayemshika mwanawe?",
      diagram: makisioTable(true),
      answer: mcq(
        [
          "Anaichukia kazi yake",
          "Anaipenda kazi yake na anaithamini sana",
          "Anataka kuhamia mjini",
          "Hajui kazi yake",
        ],
        1,
      ),
      finalAnswer: "Anaipenda kazi yake na anaithamini sana",
      steps: [
        s(
          "Mzazi humshika mtoto kwa upendo",
          "Ulinganisho huu unaonyesha Bakari anaipenda kazi yake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufahamu-5",
      difficulty: "standard",
      prompt: "Msimamo wa mwandishi kuhusu ufundi wa jahazi ni upi?",
      diagram: jahaziPassage,
      answer: mcq(
        [
          "Anaupinga na anataka uachwe",
          "Haujali kabisa",
          "Anauunga mkono na anataka ulindwe",
          "Anataka mashua za injini tu",
        ],
        2,
      ),
      finalAnswer: "Anauunga mkono na anataka ulindwe",
      steps: [
        s(
          "Mwandishi anatumia maneno ya huzuni na mapendekezo",
          'Ametaja "la kusikitisha mno" na kupendekeza mafunzo na mikopo.',
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufahamu-6",
      difficulty: "advanced",
      prompt:
        'Neno "kudorora" katika makala lina maana gani, na ni kidokezo kipi kinasaidia kulielewa?',
      diagram: jahaziPassage,
      answer: mcq(
        [
          "Kupungua; kidokezo ni vijana kuhamia mijini na mafundi kupungua",
          "Kukua; kidokezo ni mafundi kuongezeka",
          "Kuanza; kidokezo ni jahazi mpya",
          "Kuisha; kidokezo ni bahari kukauka",
        ],
        0,
      ),
      finalAnswer:
        "Kupungua; kidokezo ni vijana kuhamia mijini na mafundi kupungua",
      steps: [
        s(
          "Sentensi zinazofuata zinaeleza upungufu wa mafundi",
          "Hii inaonyesha ufundi unazorota.",
          "M1",
        ),
        s(
          "Maana ni kupungua au kuzorota",
          "Vidokezo vya vijana kuhamia mijini vinaunga mkono maana hii.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ufupisho wa makala                                              */
/* ------------------------------------------------------------------ */

const ufupisho = makeConcept({
  slug: "k9-ufupisho-wa-makala",
  title: "Ufupisho wa makala",
  summary:
    "Fupisha makala kwa kutambua mawazo makuu na kuyaandika kwa maneno yako mwenyewe.",
  lesson: {
    objectives: [
      "Kueleza maana na lengo la ufupisho",
      "Kutambua mawazo makuu ya kila aya",
      "Kuandika ufupisho mfupi wenye mantiki kwa maneno yako mwenyewe",
    ],
    explanation: [
      "Ufupisho ni kuandika upya makala kwa ufupi huku ukibakiza mawazo makuu pekee. Ufupisho mzuri huonyesha kwamba umeielewa makala. Katika mtihani wa Kiswahili, urefu wa ufupisho mara nyingi huwa takriban theluthi moja ya makala asilia, isipokuwa pale swali linaposema vinginevyo.",
      "Hatua ya kwanza ni kuisoma makala yote mara mbili. Kisha tambua wazo kuu la kila aya, ambalo mara nyingi huwa katika sentensi ya kwanza au ya mwisho ya aya. Katika makala ya maktaba, mawazo makuu ni kuongeza msamiati, kupanua ufahamu wa dunia na kutoa mahali tulivu pa kujisomea.",
      'Unapoandika ufupisho, tumia maneno yako mwenyewe na uunganishe mawazo kwa viunganishi kama "pia", "vilevile" na "kwa hivyo". Usinakili sentensi nzima kutoka kwenye makala. Acha mifano ya kina, marudio, nukuu na maelezo ya ziada. Dumisha wakati na nafsi ileile iliyotumika kwenye makala.',
      "Mwishowe, hakiki kazi yako. Hesabu maneno kama idadi imetajwa, angalia tahajia na hakikisha mawazo yanafuatana kimantiki. Ufupisho unapaswa kueleweka hata kwa mtu ambaye hajasoma makala asilia.",
    ],
    keyFacts: [
      {
        title: "Ufupisho",
        statement:
          "Makala fupi yenye mawazo makuu pekee, yaliyoandikwa kwa maneno yako.",
      },
      {
        title: "Cha kuacha",
        statement: "Mifano ya kina, marudio, nukuu na maelezo ya ziada.",
      },
      {
        title: "Urefu",
        statement: "Mara nyingi takriban theluthi moja ya makala asilia.",
      },
    ],
    workedExample: {
      problem:
        'Taja wazo kuu la aya ya pili ya makala ya maktaba ("Kwanza, kusoma vitabu huongeza msamiati...").',
      diagram: maktabaPassage,
      steps: [
        "Sentensi ya kwanza ya aya inaeleza jambo kuu: kusoma huongeza msamiati.",
        "Sentensi zinazofuata ni maelezo ya ziada.",
      ],
      answer: "Kusoma vitabu huongeza msamiati.",
    },
    commonMistakes: [
      "Kunakili sentensi nzima kutoka kwenye makala",
      "Kujumuisha mifano ya kina badala ya mawazo makuu",
      "Kubadilisha wakati au nafsi ya makala",
    ],
    realLifeLink:
      "Unapomweleza rafiki kwa ufupi ulichosoma kwenye gazeti au kuandika muhtasari wa somo, unafanya ufupisho.",
    diagrams: [
      ufupishoFlow(false),
      ufupishoTable,
      img(
        LANG_IMG.library,
        "Wanafunzi wakisoma maktabani",
        "Maktaba ni mahali tulivu pa kujisomea.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Mawazo makuu",
      statement:
        "Ufupisho hubeba mawazo makuu pekee na huacha mifano na maelezo ya ziada.",
    },
    {
      kind: "convention",
      title: "Maneno yako mwenyewe",
      statement:
        "Andika ufupisho kwa maneno yako mwenyewe bila kunakili sentensi za makala.",
    },
  ],
  questions: [
    vq({
      key: "kis9-ufupisho-1",
      difficulty: "foundation",
      prompt: "Ufupisho ni nini?",
      answer: mcq(
        [
          "Kuandika upya makala kwa ufupi ukibakiza mawazo makuu",
          "Kunakili makala yote",
          "Kuongeza maelezo mengi",
          "Kuandika barua",
        ],
        0,
      ),
      finalAnswer: "Kuandika upya makala kwa ufupi ukibakiza mawazo makuu",
      steps: [
        s("Ufupisho hubakiza mawazo makuu", "Huacha maelezo ya ziada.", "B1"),
      ],
    }),
    vq({
      key: "kis9-ufupisho-2",
      difficulty: "foundation",
      prompt:
        "Chagua sentensi iliyopangwa vizuri kutoka kwa maneno yaliyo kwenye kadi.",
      diagram: sentenceSim(
        ["Kusoma", "maktabani", "huongeza", "msamiati", "na", "ufahamu."],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Kusoma maktabani huongeza msamiati na ufahamu.",
          "Huongeza kusoma msamiati maktabani na ufahamu.",
          "Msamiati kusoma huongeza na maktabani ufahamu.",
          "Na ufahamu huongeza kusoma maktabani msamiati.",
        ],
        0,
      ),
      finalAnswer: "Kusoma maktabani huongeza msamiati na ufahamu.",
      steps: [
        s(
          "Mpangilio sahihi una kiima, kitenzi kisha yambwa",
          "Kusoma maktabani (kiima) huongeza (kitenzi) msamiati na ufahamu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufupisho-3",
      difficulty: "standard",
      prompt: 'Soma makala. Wazo kuu la aya ya tatu ("Pili, ...") ni lipi?',
      diagram: maktabaPassage,
      answer: mcq(
        [
          "Kusoma hupanua ufahamu wa dunia",
          "Maktaba ina kelele nyingi",
          "Turkana ni mbali sana",
          "Vitabu ni ghali",
        ],
        0,
      ),
      finalAnswer: "Kusoma hupanua ufahamu wa dunia",
      steps: [
        s(
          "Sentensi ya kwanza ya aya ina wazo kuu",
          "Inasema kusoma hupanua ufahamu wa dunia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufupisho-4",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha hatua za ufupisho. Hatua inayokosekana ni ipi?",
      diagram: ufupishoFlow(true),
      answer: mcq(
        [
          "Nakili makala yote",
          "Andika kwa maneno yako",
          "Ongeza mifano mingi",
          "Acha kusoma",
        ],
        1,
      ),
      finalAnswer: "Andika kwa maneno yako",
      steps: [
        s(
          "Baada ya kutambua mawazo makuu, tunayaandika kwa maneno yetu",
          "Hatua hii huja kabla ya kuhakiki.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufupisho-5",
      difficulty: "standard",
      prompt: "Ni ufupisho upi bora wa makala ya maktaba?",
      diagram: maktabaPassage,
      answer: mcq(
        [
          "Maktaba ni hazina ya maarifa. Katika maktaba ya shule mwanafunzi hupata vitabu vya hadithi, sayansi na historia.",
          "Kusoma maktabani huongeza msamiati, hupanua ufahamu wa dunia na hutoa utulivu, hivyo kila mwanafunzi ajiunge na maktaba.",
          "Mwanafunzi wa Turkana anaweza kujua maisha ya Pwani bila kusafiri.",
          "Nyumbani kuna kelele nyingi lakini maktabani kuna utulivu.",
        ],
        1,
      ),
      finalAnswer:
        "Kusoma maktabani huongeza msamiati, hupanua ufahamu wa dunia na hutoa utulivu, hivyo kila mwanafunzi ajiunge na maktaba.",
      steps: [
        s(
          "Ufupisho bora hukusanya mawazo makuu yote",
          "Chaguo hili lina faida tatu na hitimisho la makala.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ufupisho-6",
      difficulty: "advanced",
      prompt:
        "Tazama jedwali. Katika kufupisha makala ya maktaba, ni habari ipi inafaa kuachwa?",
      diagram: ufupishoTable,
      answer: mcq(
        [
          "Kusoma huongeza msamiati",
          "Mfano wa mwanafunzi wa Turkana kujua maisha ya watu wa Pwani",
          "Maktaba hutoa utulivu",
          "Kila mwanafunzi ajiunge na maktaba",
        ],
        1,
      ),
      finalAnswer:
        "Mfano wa mwanafunzi wa Turkana kujua maisha ya watu wa Pwani",
      steps: [
        s(
          "Mifano ya kina huachwa kwenye ufupisho",
          "Jedwali linasema mifano ya kina inaachwa.",
          "M1",
        ),
        s(
          "Mfano wa Turkana ni maelezo ya kuunga wazo la ufahamu wa dunia",
          "Wazo lenyewe ndilo linalobaki.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Ushairi: aina za mashairi na bahari                             */
/* ------------------------------------------------------------------ */

const ushairi = makeConcept({
  slug: "k9-ushairi-aina-bahari",
  title: "Ushairi: aina za mashairi na bahari",
  summary:
    "Tambua aina za mashairi kwa idadi ya mishororo na bahari za ushairi kwa muundo wa vipande na vina.",
  lesson: {
    objectives: [
      "Kutaja sehemu za shairi: ubeti, mshororo, vina na mizani",
      "Kutambua aina ya shairi kutokana na idadi ya mishororo katika ubeti",
      "Kueleza bahari za ushairi: mathnawi, ukawafi, mtiririko, pindu na sakarani",
    ],
    explanation: [
      "Ushairi ni sanaa ya lugha inayotumia maneno machache kuwasilisha hisia na mawazo kwa mpangilio maalumu. Shairi limegawanywa katika beti, na kila ubeti una mishororo, yaani mistari. Vina ni sauti zinazofanana mwishoni au katikati ya mishororo. Mizani ni idadi ya silabi katika mshororo.",
      'Mashairi huainishwa kwa idadi ya mishororo katika ubeti. Ubeti wa mishororo miwili ni tathnia, mitatu ni tathlitha, minne ni tarbia, mitano ni takhmisa na sita ni sabilia. Katika shairi la "Elimu ni Mali", kila ubeti una mishororo minne, kwa hivyo ni tarbia.',
      "Bahari ni mitindo ya kupanga vipande na vina katika shairi. Mathnawi ina vipande viwili katika kila mshororo, ukwapi na utao. Ukawafi ina vipande vitatu, ukwapi, utao na mwandamizi. Mtiririko ni shairi ambalo vina hurudiwa kwa mpangilio uleule kutoka ubeti hadi ubeti. Pindu hutumia neno la mwisho la mshororo kuanzia mshororo unaofuata. Sakarani huchanganya sifa za bahari mbili au zaidi.",
      "Unapochanganua shairi, anza kwa kuhesabu beti na mishororo, kisha utafute vina vya mwisho na vya kati. Baada ya hapo tambua ujumbe wa shairi, yaani dhamira. Kumbuka kwamba vitabu vingine hutofautiana kidogo katika kufafanua bahari, kwa hivyo fuata istilahi anazotumia mwalimu wako.",
    ],
    keyFacts: [
      {
        title: "Ubeti na mshororo",
        statement:
          "Ubeti ni kundi la mishororo; mshororo ni mstari mmoja wa shairi.",
      },
      {
        title: "Aina",
        statement: "Tathnia 2, tathlitha 3, tarbia 4, takhmisa 5, sabilia 6.",
      },
      {
        title: "Bahari",
        statement: "Mathnawi, ukawafi, mtiririko, pindu na sakarani.",
      },
    ],
    workedExample: {
      problem:
        'Shairi "Elimu ni Mali" lina mishororo minne katika kila ubeti. Ni aina gani ya shairi?',
      diagram: ainaTable(false),
      steps: [
        "Hesabu mishororo katika ubeti mmoja: ni minne.",
        "Tazama jedwali: mishororo minne ni tarbia.",
      ],
      answer: "Ni tarbia.",
    },
    commonMistakes: [
      "Kuchanganya ubeti na mshororo",
      "Kuhesabu mishororo ya shairi zima badala ya ubeti mmoja wakati wa kutaja aina",
      "Kusahau kuwa vina vinaweza kubadilika kutoka ubeti mmoja hadi mwingine",
    ],
    realLifeLink:
      "Nyimbo za kwaya, mashairi ya Siku ya Mashujaa na mashindano ya tamasha za muziki na drama hutumia ushairi.",
    diagrams: [shuleShairi, ainaTable(false), bahariTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Ubeti na mshororo",
      statement:
        "Ubeti ni kikundi cha mishororo; mshororo ni mstari mmoja wa shairi.",
    },
    {
      kind: "convention",
      title: "Aina za mashairi",
      statement:
        "Aina ya shairi huamuliwa na idadi ya mishororo katika ubeti: 2 tathnia, 3 tathlitha, 4 tarbia, 5 takhmisa, 6 sabilia.",
    },
  ],
  questions: [
    vq({
      key: "kis9-ushairi-1",
      difficulty: "foundation",
      prompt: "Kila mstari wa shairi huitwaje? Andika neno moja.",
      answer: text(["mshororo", "Mshororo.", "mstari"]),
      finalAnswer: "Mshororo",
      steps: [
        s(
          "Mstari mmoja wa shairi ni mshororo",
          "Kikundi cha mishororo ni ubeti.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ushairi-2",
      difficulty: "foundation",
      prompt: "Vina ni nini?",
      answer: mcq(
        [
          "Sauti zinazofanana mwishoni au katikati ya mishororo",
          "Idadi ya beti",
          "Jina la mshairi",
          "Kichwa cha shairi",
        ],
        0,
      ),
      finalAnswer: "Sauti zinazofanana mwishoni au katikati ya mishororo",
      steps: [
        s(
          "Vina ni sauti zinazofanana",
          "Hupatikana mwishoni au katikati ya mishororo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ushairi-3",
      difficulty: "standard",
      prompt:
        "Soma shairi. Kila ubeti una mishororo minne. Shairi hili ni la aina gani?",
      diagram: shuleShairi,
      answer: mcq(["Tathnia", "Tathlitha", "Tarbia", "Takhmisa"], 2),
      finalAnswer: "Tarbia",
      steps: [
        s(
          "Mishororo minne katika ubeti ni tarbia",
          "Hesabu mishororo ya ubeti mmoja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ushairi-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Ubeti wenye mishororo mitatu huitwaje? Chagua jina linalokosekana.",
      diagram: ainaTable(true),
      answer: mcq(["Tathnia", "Tathlitha", "Takhmisa", "Sabilia"], 1),
      finalAnswer: "Tathlitha",
      steps: [
        s(
          "Mishororo mitatu ni tathlitha",
          "Tathnia ni miwili na tarbia ni minne.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ushairi-5",
      difficulty: "standard",
      prompt: "Soma shairi. Kina cha mwisho katika ubeti wa kwanza ni kipi?",
      diagram: shuleShairi,
      answer: mcq(["-ma", "-ni", "-nda", "-la"], 2),
      finalAnswer: "-nda",
      steps: [
        s(
          'Mishororo ya ubeti wa kwanza inaishia "kwenda", "najipinda", "kuipenda", "nitaenda"',
          "Zote zinaishia na -nda.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-ushairi-6",
      difficulty: "advanced",
      prompt:
        'Tazama jedwali la bahari. Katika shairi la "Elimu ni Mali", vina vya mwisho hubadilika kila ubeti (-nda, -ma, -ni). Je, shairi hili lina jumla ya mishororo mingapi, na ujumbe wake mkuu ni upi?',
      diagram: bahariTable(false),
      answer: mcq(
        [
          "Mishororo 12; elimu na upendo kwa nchi ni muhimu",
          "Mishororo 14; kilimo ni muhimu",
          "Mishororo 12; usafiri ni mgumu",
          "Mishororo 8; michezo ni muhimu",
        ],
        0,
      ),
      finalAnswer: "Mishororo 12; elimu na upendo kwa nchi ni muhimu",
      steps: [
        s(
          "Beti tatu, kila ubeti una mishororo minne, 3 x 4 = 12",
          "Jumla ni mishororo 12.",
          "M1",
        ),
        s(
          "Shairi linasifu elimu, shule na nchi ya Kenya",
          "Ujumbe ni umuhimu wa elimu na upendo kwa nchi.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Tamthilia                                                       */
/* ------------------------------------------------------------------ */

const tamthilia = makeConcept({
  slug: "k9-tamthilia-wahusika-maudhui-mbinu",
  title: "Tamthilia: wahusika, maudhui na mbinu",
  summary:
    "Changanua wahusika, maudhui na mbinu za uandishi katika kipande cha tamthilia.",
  lesson: {
    objectives: [
      "Kutambua wahusika wa tamthilia na kueleza sifa zao",
      "Kueleza maudhui yanayojitokeza katika tamthilia",
      "Kutambua mbinu za uandishi kama methali, istiari na taharuki",
    ],
    explanation: [
      "Tamthilia ni kazi ya fasihi iliyoandikwa kwa mtindo wa mazungumzo ili iigizwe jukwaani. Haina msimulizi; wahusika wenyewe ndio wanaosimulia kwa maneno na vitendo vyao. Maelekezo ya jukwaani ndani ya mabano hutuonyesha jinsi wahusika wanavyotenda na kuhisi.",
      'Wahusika ni watu au viumbe wanaoigiza katika tamthilia. Tunatambua sifa zao kupitia maneno yao, matendo yao na yale wanayosemwa na wengine. Katika kipande cha "Mwanga wa Zawadi", Zawadi ni mwenye bidii na ndoto, Mzee Salim ni mzazi anayekubali ushauri, na Mama Zawadi ni mwenye busara anayetetea elimu.',
      "Maudhui ni mawazo makuu ambayo mwandishi anataka kuwasilisha. Kipande hiki kinaonyesha umuhimu wa elimu, nafasi ya mtoto wa kike katika masomo, ushirikiano katika familia na dhiki za kiuchumi. Dhamira ni lengo la mwandishi, kwa mfano kuhimiza wazazi kuwekeza katika elimu ya watoto wao.",
      'Mbinu ni njia za kisanaa anazotumia mwandishi kuwasilisha ujumbe. Methali "Samaki mkunje angali mbichi" inasisitiza kuwa elimu hupewa mtoto angali mdogo. Istiari "Elimu ni mwanga" hulinganisha elimu na mwanga bila kutumia "kama". Kimya kirefu cha Mzee Salim huleta taharuki, yaani hali ya kusubiri kwa hamu kujua kitakachotokea.',
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement:
          "Kazi ya fasihi iliyoandikwa kwa mazungumzo ili iigizwe jukwaani.",
      },
      {
        title: "Maudhui",
        statement: "Mawazo makuu ya mwandishi, kama umuhimu wa elimu.",
      },
      {
        title: "Mbinu",
        statement: "Methali, istiari, taharuki na maelekezo ya jukwaani.",
      },
    ],
    workedExample: {
      problem:
        'Katika kipande, Zawadi anamkumbusha baba yake "Elimu ni mwanga." Ni mbinu gani ya lugha?',
      diagram: mbinuTamthiliaTable,
      steps: [
        "Elimu inalinganishwa na mwanga.",
        'Hakuna neno "kama" katika ulinganisho huo.',
      ],
      answer: "Ni istiari.",
    },
    commonMistakes: [
      "Kuchanganya mhusika na mwandishi",
      "Kutaja sifa za mhusika bila ushahidi kutoka kwenye kipande",
      "Kuchanganya maudhui na muhtasari wa hadithi",
    ],
    realLifeLink:
      "Tamthilia huigizwa katika tamasha za drama za shule na kwenye runinga, na hutufundisha kuhusu changamoto za jamii.",
    diagrams: [tamthiliaPassage, wahusikaTable(false), mbinuTamthiliaTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Maudhui",
      statement:
        "Maudhui ni mawazo makuu ambayo mwandishi anataka kuwasilisha katika kazi yake.",
    },
    {
      kind: "definition",
      title: "Istiari",
      statement:
        'Istiari ni kulinganisha vitu viwili bila kutumia "kama"; kwa mfano "Elimu ni mwanga".',
    },
  ],
  questions: [
    vq({
      key: "kis9-tamthilia-1",
      difficulty: "foundation",
      prompt: "Tamthilia ni nini?",
      answer: mcq(
        [
          "Kazi ya fasihi iliyoandikwa kwa mazungumzo ili iigizwe jukwaani",
          "Barua ya kirafiki",
          "Wimbo wa harusi",
          "Ripoti ya habari",
        ],
        0,
      ),
      finalAnswer:
        "Kazi ya fasihi iliyoandikwa kwa mazungumzo ili iigizwe jukwaani",
      steps: [
        s(
          "Tamthilia imeandikwa kwa mazungumzo",
          "Huigizwa na wahusika jukwaani.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-tamthilia-2",
      difficulty: "foundation",
      prompt: "Soma kipande. Zawadi anataka kuwa nani siku za usoni?",
      diagram: tamthiliaPassage,
      answer: mcq(["Mwalimu", "Daktari", "Mwanahabari", "Mkulima"], 1),
      finalAnswer: "Daktari",
      steps: [
        s(
          "Zawadi anasema ndoto yake ni kuwa daktari",
          "Hili limetajwa wazi kwenye kipande.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-tamthilia-3",
      difficulty: "standard",
      prompt: "Ni maudhui yapi yanayojitokeza zaidi katika kipande hiki?",
      diagram: tamthiliaPassage,
      answer: mcq(
        [
          "Umuhimu wa elimu kwa mtoto",
          "Umuhimu wa kuvua samaki",
          "Hatari ya kusafiri",
          "Faida ya biashara ya dukani",
        ],
        0,
      ),
      finalAnswer: "Umuhimu wa elimu kwa mtoto",
      steps: [
        s(
          "Wahusika wanajadili ada na ndoto ya Zawadi ya kusoma",
          "Mama na Zawadi wanatetea elimu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-tamthilia-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mama Zawadi ana sifa gani? Chagua sifa inayokosekana.",
      diagram: wahusikaTable(true),
      answer: mcq(
        [
          "Mvivu na mkali",
          "Mwenye busara na mtetezi wa elimu",
          "Mwoga na kimya",
          "Mdanganyifu",
        ],
        1,
      ),
      finalAnswer: "Mwenye busara na mtetezi wa elimu",
      steps: [
        s(
          "Anatumia methali na hoja kumshawishi mumewe",
          "Hii inaonyesha busara yake na kuunga mkono elimu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-tamthilia-5",
      difficulty: "standard",
      prompt: '"Samaki mkunje angali mbichi" ni mbinu gani ya lugha?',
      diagram: mbinuTamthiliaTable,
      answer: mcq(["Methali", "Istiari", "Tashbihi", "Kitanza ndimi"], 0),
      finalAnswer: "Methali",
      steps: [s("Ni msemo mfupi wenye hekima", "Hiyo ndiyo methali.", "B1")],
    }),
    vq({
      key: "kis9-tamthilia-6",
      difficulty: "advanced",
      prompt:
        "Kwa nini Mzee Salim anabadilisha uamuzi wake mwishoni mwa kipande, na hii inaonyesha sifa gani kwake?",
      diagram: tamthiliaPassage,
      answer: mcq(
        [
          "Anaogopa polisi; ni mwoga",
          "Mke na binti yake wanamshawishi kwa hoja za elimu; ni mwenye kukubali ushauri",
          "Anataka pesa zaidi; ni mchoyo",
          "Bw. Kombo amemlazimisha; ni mnyonge",
        ],
        1,
      ),
      finalAnswer:
        "Mke na binti yake wanamshawishi kwa hoja za elimu; ni mwenye kukubali ushauri",
      steps: [
        s(
          "Zawadi na Mama Zawadi wanatoa hoja kuhusu elimu",
          'Mzee Salim anasema "Mmesema kweli".',
          "M1",
        ),
        s(
          "Anakubali kuuza mbuzi wawili ili ada ilipwe",
          "Hii inaonyesha anakubali ushauri na anajali familia yake.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kusoma9: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description: "Makisio, msimamo wa mwandishi na ufupisho wa makala.",
      concepts: [ufahamuKina, ufupisho],
    },
    {
      slug: "kusoma-kwa-kina",
      title: "Kusoma kwa kina",
      description:
        "Aina na bahari za mashairi, na wahusika, maudhui na mbinu katika tamthilia.",
      concepts: [ushairi, tamthilia],
    },
  ],
};
