import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 11 — expansion strand.
 * Inashughulikia mada MPYA zisizojitokeza kwenye nyuzi zilizopo:
 * riwaya na tamthilia (uchambuzi wa kina), ngeli za nomino,
 * kauli za vitenzi (mnyambuliko), tanzu za fasihi simulizi za jadi
 * na utamaduni, na mawasiliano ya kisasa (lugha ya mitandao).
 * Funguo za maswali zinaanza na "k11a-" ili ziwe za kipekee kabisa. */

/* ------------------------------------------------------------------ */
/* Sehemu za pamoja                                                   */
/* ------------------------------------------------------------------ */

const muundoRiwaya = flow(
  "Muundo wa ploti katika riwaya",
  [
    ["Utangulizi", "Kufungua matukio na kuanzisha wahusika na mandhari", "people"],
    ["Msukumo", "Matukio yanaunda mgogoro unaosukuma hadithi mbele", "cog"],
    ["Kilele", "Mgogoro unaelekea kileleni; wahusika hukabiliana na tatizo kuu", "warning"],
    ["Kusuluhishwa", "Matatizo husuluhishwa na hitimisho hutolewa", "check"],
  ],
  { caption: "Ploti ya riwaya huendelea kwa mpangilio huu." },
);

const vipengeleRiwaya = table(
  ["Kipengele", "Maana", "Mfano"],
  [
    ["Ploti", "Mpangilio wa matukio", "Mfululizo wa matukio ya mhusika"],
    ["Wahusika", "Watu wanaotenda matukio", "Mhusika mkuu, wasaidizi"],
    ["Mandhari", "Mahali na wakati", "Nairobi, msimu wa joto"],
    ["Dhamira", "Ujumbe kuu wa mwandishi", "Thamani ya bidii"],
    ["Mtindo", "Lugha na mbinu za uandishi", "Lugha ya kishairi au ya kawaida"],
  ],
  "Vipengele vya riwaya",
);

const muundoTamthilia = flow(
  "Mpangilio wa matukio katika tamthilia",
  [
    ["Utangulizi", "Mandhari huanzishwa na wahusika huonekana", "people"],
    ["Msukumo", "Matukio yanaendelea na mgogoro huonekana", "cog"],
    ["Kilele", "Mgogoro unaelekea kileleni", "warning"],
    ["Kusuluhishwa", "Matatizo husuluhishwa", "check"],
  ],
  { caption: "Tamthilia huendelea kwa matukio haya." },
);

const ngeliTable = table(
  ["Ngeli", "Kiambishi umoja", "Kiambishi wingi", "Mfano"],
  [
    ["A/WA", "m-/wa-", "mtoto / watoto", "mtoto, mke, kiongozi"],
    ["M/MI", "m-/mi-", "mti / miti", "mti, mkate, mwezi"],
    ["KI/VI", "ki-/vi-", "kiti / viti", "kiti, kitabu, mlima"],
    ["JI/MA", "ji-/ma-", "jicho / macho", "jicho, ua, jiwe"],
    ["U (ubu-)", "u-/ubu-", "uzuri, urembo", "uzuri, urembo, ujana"],
  ],
  "Ngeli kuu za nomino",
);

const kauliTable = table(
  ["Kauli", "Kiambishi", "Mfano", "Maana"],
  [
    ["Kutenda", "mzizi tu", "soma", "Kitenzi cha msingi"],
    ["Kutendwa", "-w-", "somwa", "Kitendo kinamfikia mtendwa"],
    ["Kutendea", "-ia / -ea", "somea", "Kufanya kwa niaba ya mtu"],
    ["Kutendewa", "-iw- / -ew-", "somewa", "Kufanyiwa"],
    ["Kutendeka", "-ik- / -ek-", "someka", "Uwezekano au kutokea chenyewe"],
    ["Kutendesha", "-ish- / -esh-", "somesha", "Kusababisha kitendo"],
    ["Kutendana", "-ana", "somana", "Kufanyiana"],
    ["Kutendua", "mabadiliko", "fungua", "Kinyume cha kitendo"],
  ],
  "Kauli za vitenzi",
);

const tanzuTable = table(
  ["Tanzu", "Maelezo", "Mfano"],
  [
    ["Ngano", "Hadithi ya kufundisha", "Ngano ya Sungura na Mbwa"],
    ["Vitendawili", "Fumbo linalohitaji akilia", "Nitakachokupa nikikuchukua utanikimbiza"],
    ["Nyimbo za jadi", "Nyimbo za heshima, kazi na mapumziko", "Wimbo wa kupuliza filimbi"],
    ["Tamthilia za jadi", "Maigizo ya jadi", "Tamthilia ya ngoma na mcheko"],
    ["Mila na desturi", "Mila za jamii", "Sherehe za mavuno"],
  ],
  "Tanzu za fasihi simulizi za jadi",
);

const mtandaoTable = table(
  ["Dhana", "Maana", "Mfano"],
  [
    ["Mitandao ya kijamii", "Jukwaa la mawasiliano mtandaoni", "WhatsApp, Facebook, TikTok"],
    ["Netspeak", "Lugha fupi ya mtandaoni", "u, :-), lol"],
    ["Mchanganyiko wa lugha", "Kutumia lugha mbili", "Kiswahili na Kiingereza"],
    ["Uraia wa kidijitali", "Haki na wajibu mtandaoni", "Heshima kwa wengine"],
  ],
  "Mawasiliano ya kisasa",
);

const kifunguRiwaya = passage(
  "prose",
  [
    "Jana asubuhi, Amani aliamka mapema na kuanza safari yake ya kutoka Nairobi kwenda Mombasa kwa basi. Alikuwa na mkoba wake pekee na azimio la kupata kazi ya uhandisi. Alipofika Mombasa, hakuweza kupata kazi kwa sababu ya ujuzi mdogo wa Kiingereza. Akajifunza Kimarekani kwa bidii, akafanya kazi ya mchana na kusoma usiku.",
    "Baada ya miaka miwili, Amani alipata kazi ya uhandisi katika kampuni kubwa. Alirudi kijijini kwake akimlipa shule za ndugu zake na kujenga nyumba ya usanifu mzuri. Hadithi yake ilihimiza vijana wengi kujiamini na kuendelea kujifunza.",
  ],
  { title: "Hadithi fupi ya riwaya", caption: "Tumia ufahamu wa kifungu." },
);

const mazungumzoTamthilia = passage(
  "dialogue",
  [
    "Bosi: Ndugu wafanyakazi, tuko hapa kufungua mkutano wa leo.",
    "Katibu: Asante, Bosi. Tuna pointi tatu za kujadili.",
    "Bosi: Kwanza ni budgeti ya mwezi huu; pili ni ratiba mpya; tatu ni usafi wa ofisi.",
    "Mwakilishi: Tunapendekeza kupunguza matumizi ya karatasi.",
    "Bosi: Ndio, kwa sababu utsaidia mazingira.",
  ],
  { title: "Mazungumzo ya tamthilia mfupi" },
);

/* ------------------------------------------------------------------ */
/* 1. Fasihi za Kifani                                              */
/* ------------------------------------------------------------------ */

const riwaya = makeConcept({
  slug: "k11a-riwaya",
  title: "Riwaya na vipengele vyake",
  summary:
    "Riwaya ni kazi ndefu ya fasihi simulizi. Jifunze vipengele vyake — ploti, wahusika, mandhari, dhamira na mtindo — na jinsi ya kuchambua riwaya.",
  lesson: {
    objectives: [
      "Kueleza maana ya riwaya na vipengele vyake",
      "Kutofautisha riwaya na tamthilia na hadithi fupi",
      "Kuchambua riwaya kwa ploti, wahusika, mandhari, dhamira na mtindo",
    ],
    explanation: [
      "Riwaya ni kazi ndefu ya fasihi simulizi inayosomwa kimya. Haihusiki kama tamthilia inayohudhurwa na hadhira; ni hadithi ndefu yenye wahusika, matukio na mandhari za kubuni au za kweli. Riwaya hutumia lugha ya riwaya — maelezo ya kina, mazungumzo ya wahusika na maoni ya mwandishi.",
      "Vipengele vikuu vya riwaya ni ploti (mpangilio wa matukio unaosukuma hadithi), wahusika (watu wanaotenda matukio), mandhari (mahali na wakati), dhamira (ujumbe kuu wa mwandishi), na mtindo (lugha na mbinu za uandishi). Riwaya hufuata muundo wa ploti: utangulizi, msukumo, kilele na kusuluhishwa.",
      "Wahusika wa riwaya hugawanywa: mhusika mkuu (anayebeba mzigo wa ploti), wasaidizi (wanaomsaidia mhusika mkuu), na mhusika mbaya (anayesababisha matatazo). Kila mhusika ana tabia na lengo lake; uchambuzi mzuri hutambua tabia hizi kupitia maneno na matendo yake.",
      "Riwaya za Kiswahili maarufu ni Adili na Nafsini na Utengano za Shaaban Robert, Kiu ya Euphrase Kezilahabi, Mfuasi ya Charles Mangua na riwaya za Grace Ogot. Riwaya hizi huzungumzia matatizo ya jamii kama ukoloni, uhuru na malezi.",
    ],
    keyFacts: [
      {
        title: "Riwaya",
        statement: "Kazi ndefu ya fasihi simulizi inayosomwa kimya.",
      },
      {
        title: "Ploti",
        statement: "Mpangilio wa matukio unaosukuma hadithi na kuleta mwelekeo.",
      },
      {
        title: "Wahusika",
        statement: "Watu wanaotenda matukio — mhusika mkuu, wasaidizi na mbaya.",
      },
      {
        title: "Dhamira",
        statement: "Ujumbe kuu unaodhihirika kupitia matukio na wahusika.",
      },
    ],
    workedExample: {
      problem:
        "Changanua vipengele vya riwaya fupi: 'Jana asubuhi, Amani aliamka mapema na kuanza safari yake ya kutoka Nairobi kwenda Mombasa kwa basi.' Riwaya ina vipengele gani?",
      diagram: muundoRiwaya,
      steps: [
        "Mhusika: Amani — anatenda safari.",
        "Mandhari: Nairobi na Mombasa, asubuhi.",
        "Matukio: kuamka na kusafiri kwa basi.",
        "Mtindo: maelezo mafupi ya matukio.",
      ],
      answer:
        "Riwaya ina mhusika Amani, mandhari ya safari na ploti inayosukuma safari ya mhusika.",
    },
    commonMistakes: [
      "Kuchanganya riwaya na tamthilia — riwaya husomwa, tamthilia huigizwa",
      "Kusimulia hadithi nzima badala ya kuchambua vipengele vilivyoulizwa",
      "Kutozingatia dhamira ya mwandishi",
      "Kushauri vipengele visivyoeleweka",
    ],
    realLifeLink:
      "Riwaya za Kenyan kama Adili na Nafsini na Kiu hufundisha maadili na kukabiliana na matatizo ya jamii.",
    diagrams: [muundoRiwaya, vipengeleRiwaya],
  },
  principles: [
    {
      kind: "definition",
      title: "Riwaya",
      statement: "Riwaya ni kazi ndefu ya fasihi simulizi inayosomwa kimya.",
    },
    {
      kind: "convention",
      title: "Vipengele",
      statement:
        "Uchambuzi wa riwaya unahusu ploti, wahusika, mandhari, dhamira na mtindo.",
    },
    {
      kind: "principle",
      title: "Muundo wa ploti",
      statement: "Riwaya hufuata utangulizi, msukumo, kilele na kusuluhishwa.",
    },
  ],
  questions: [
    q1(
      "k11a-riwaya-01",
      "foundation",
      "Riwaya ni:",
      mcq(
        [
          "Kazi fupi ya hadithi",
          "Kazi ndefu ya fasihi simulizi inayosomwa kimya",
          "Barua ya kiofisi",
          "Shairi la kusimulia hadithi",
        ],
        1,
      ),
      "Kazi ndefu ya fasihi simulizi inayosomwa kimya",
      ["Riwaya ni ndefu na husomwa, si kuigizwa."],
    ),
    q1(
      "k11a-riwaya-02",
      "foundation",
      "Vipengele vitano vya riwaya ni:",
      text([
        "ploti, wahusika, mandhari, dhamira na mtindo",
        "ploti, wahusika, mandhari na mtindo",
        "matukio, wahusika, mandhari na dhamira",
      ]),
      "ploti, wahusika, mandhari, dhamira na mtindo",
      ["Riwaya ina vipengele hivi vitano."],
    ),
    q1(
      "k11a-riwaya-03",
      "foundation",
      "Ploti katika riwaya ni:",
      mcq(
        [
          "Jina la riwaya",
          "Mpangilio wa matukio unaosukuma hadithi",
          "Lugha ya mwandishi",
          "Mahali pa matukio",
        ],
        1,
      ),
      "Mpangilio wa matukio unaosukuma hadithi",
      ["Ploti ni mpangilio wa matukio."],
    ),
    q1(
      "k11a-riwaya-04",
      "foundation",
      "Mandhari ya riwaya huelezea:",
      mcq(
        [
          "Wahusika na matukio",
          "Mahali na wakati",
          "Dhamira na ujumbe",
          "Lugha na sauti",
        ],
        1,
      ),
      "Mahali na wakati",
      ["Mandhari ni mahali na wakati ya matukio."],
    ),
    q1(
      "k11a-riwaya-05",
      "foundation",
      "Dhamira ya riwaya ni:",
      text([
        "ujumbe kuu wa mwandishi",
        "mpangilio wa matukio",
        "jumla ya wahusika",
      ]),
      "ujumbe kuu wa mwandishi",
      ["Dhamira ni ujumbe unaotokana na riwaya."],
    ),
    q1(
      "k11a-riwaya-06",
      "foundation",
      "Mtindo wa riwaya unahusu:",
      mcq(
        [
          "Watu wanaohudhuria",
          "Lugha na mbinu za uandishi",
          "Sauti na kitendo",
          "Mwaka wa kuchapishwa",
        ],
        1,
      ),
      "Lugha na mbinu za uandishi",
      ["Mtindo ni lugha na mbinu za uandishi."],
    ),
    q1(
      "k11a-riwaya-07",
      "foundation",
      "Tofauti kuu kati ya riwaya na tamthilia ni:",
      mcq(
        [
          "Riwaya ni fupi zaidi",
          "Riwaya husomwa kimya; tamthilia huigizwa",
          "Tamthilia haina ploti",
          "Riwaya ni ya ushairi",
        ],
        1,
      ),
      "Riwaya husomwa kimya; tamthilia huigizwa",
      ["Riwaya ni ya kusomwa; tamthilia ni ya kuigizwa."],
    ),
    q1(
      "k11a-riwaya-08",
      "foundation",
      "Mhusika anayebeba mzigo mkuu wa ploti huitwa:",
      mcq(
        ["Mhusika mdogo", "Mhusika mkuu", "Mhusika mbaya", "Msimu"],
        1,
      ),
      "Mhusika mkuu",
      ["Mhusika mkuu ndiye anayesukuma ploti."],
    ),
    q1(
      "k11a-riwaya-09",
      "foundation",
      "Matukio katika riwaya ni:",
      text([
        "mfululizo wa mambo yanayotokea kwa mpangilio",
        "maelezo ya wahusika",
        "majina ya mahali",
      ]),
      "mfululizo wa mambo yanayotokea kwa mpangilio",
      ["Matukio ni mfululizo wa mambo yanayotokea."],
    ),
    q1(
      "k11a-riwaya-10",
      "foundation",
      "Riwaya maarufu ya Shaaban Robert ni:",
      text([
        "Adili na Nafsini",
        "Utengano",
        "Adili na Nafsini au Utengano",
      ]),
      "Adili na Nafsini",
      ["Adili na Nafsini ni riwaya maarufu ya Shaaban Robert."],
    ),
    bq({
      key: "k11a-riwaya-11",
      difficulty: "standard",
      prompt: "Taja vipengele vitatu vya riwaya.",
      answer: text([
        "ploti, wahusika, mandhari",
        "ploti, wahusika, mtindo",
        "wahusika, mandhari, dhamira",
        "ploti, mandhari, dhamira",
      ]),
      finalAnswer: "Ploti, wahusika na mandhari (au vipengele vingine)",
      steps: [
        ["Ploti ni mpangilio wa matukio", "Taja ploti", "A1"],
        ["Wahusika ni watu wanaotenda", "Taja wahusika", "A1"],
        ["Mandhari ni mahali na wakati", "Taja mandhari", "A1"],
      ],
      notes: ["Vipengele vingine ni dhamira na mtindo."],
    }),
    q1(
      "k11a-riwaya-12",
      "standard",
      "Kwa mujibu wa kifungu, mhusika mkuu ni:",
      text(["Amani", "amani", "Amani wa Mombasa"]),
      "Amani",
      ["Mhusika mkuu ni Amani, anayesimuliwa kufanya safari."],
      kifunguRiwaya,
    ),
    bq({
      key: "k11a-riwaya-13",
      difficulty: "standard",
      prompt: "Eleza dhima ya ploti katika riwaya.",
      answer: text([
        "hufunga matukio kwa mpangilio unaosukuma hadithi",
        "hufanya matukio yaendelee na kuleta mwelekeo",
      ]),
      finalAnswer:
        "Ploti hufunga matukio kwa mpangilio unaosukuma hadithi mbele.",
      steps: [
        ["Ploti ni mpangilio wa matukio", "Tambua maana", "B1"],
        ["Inasukuma hadithi", "Eleza athari", "A1"],
      ],
    }),
    bq({
      key: "k11a-riwaya-14",
      difficulty: "standard",
      prompt: "Linganisha riwaya na tamthilia kwa sifa mbili.",
      answer: text([
        "riwaya husomwa; tamthilia huigizwa",
        "riwaya ni ndefu; tamthilia ni ya muda mfupi",
      ]),
      finalAnswer:
        "Riwaya husomwa kimya; tamthilia huigizwa mbele ya hadhira.",
      steps: [
        ["Riwaya husomwa; tamthilia huigizwa", "Tofauti ya njia", "A1"],
        ["Riwaya ni ndefu; tamthilia ni ya muda mfupi", "Tofauti ya urefu", "A1"],
      ],
    }),

    q1(
      "k11a-riwaya-16",
      "standard",
      "Kilele cha ploti katika riwaya ni:",
      mcq(
        [
          "Mwanzoni mwa riwaya",
          "Mahali mgogoro unaelekea kileleni na wahusika hukabiliana na tatizo kuu",
          "Mwishoni kabisa",
          "Kati ya riwaya bila kusudi",
        ],
        1,
      ),
      "Mahali mgogoro unaelekea kileleni",
      ["Kilele ni sehemu ya juu ya ploti."],
    ),
    bq({
      key: "k11a-riwaya-17",
      difficulty: "standard",
      prompt: "Alama gani za uchambuzi wa riwaya?",
      answer: text([
        "ploti, wahusika, mandhari, dhamira na mtindo",
        "vipengele vitano vya riwaya",
      ]),
      finalAnswer:
        "Ploti, wahusika, mandhari, dhamira na mtindo",
      steps: [
        ["Ploti", "Alama ya kwanza", "A1"],
        ["Wahusika na mandhari", "Alama za pili", "A1"],
        ["Dhamira na mtindo", "Alama za tatu", "A1"],
      ],
    }),


    bq({
      key: "k11a-riwaya-20",
      difficulty: "standard",
      prompt: "Eleza hatua tatu za kuchambua riwaya.",
      answer: text([
        "soma; tambua vipengele; husisha na dhamira",
        "soma, changua ploti, eleza dhamira",
      ]),
      finalAnswer:
        "Soma, tambua vipengele (ploti, wahusika, mandhari) na husisha na dhamira.",
      steps: [
        ["Soma riwaya", "Hatua ya kwanza", "B1"],
        ["Tambua vipengele", "Hatua ya pili", "M1"],
        ["Husisha na dhamira", "Hatua ya tatu", "A1"],
      ],
    }),
    q1(
      "k11a-riwaya-21",
      "standard",
      "Mandhari ya kifungu 'Amani aliamka mapema na kuanza safari kutoka Nairobi kwenda Mombasa' ni:",
      mcq(
        ["Nairobi na Mombasa", "Dar es Salaam", "Kampala", "Nakuru"],
        0,
      ),
      "Nairobi na Mombasa",
      ["Mandhari inataja mahali pa matukio."],
      kifunguRiwaya,
    ),
    bq({
      key: "k11a-riwaya-22",
      difficulty: "standard",
      prompt: "Tofautisha ploti na matukio katika riwaya.",
      answer: text([
        "ploti ni mpangilio; matukio ni mambo yanayotokea",
        "ploti huunganisha matukio",
      ]),
      finalAnswer:
        "Ploti ni mpangilio wa matukio; matukio ni mambo yanayotokea.",
      steps: [
        ["Ploti ni mpangilio", "Eleza ploti", "B1"],
        ["Matukio ni mambo", "Eleza matukio", "A1"],
      ],
    }),
    q1(
      "k11a-riwaya-23",
      "standard",
      "Ujumbe wa riwaya hupatikana vipi?",
      mcq(
        ["Katika kichwa tu", "Kwa kuchambua vipengele vyake", "Katika jina", "Katika hadhira"],
        1,
      ),
      "Kwa kuchambua vipengele vyake",
      ["Dhamira huonekana kupitia vipengele."],
    ),

    bq({
      key: "k11a-riwaya-25",
      difficulty: "advanced",
      prompt:
        "Linganisha riwaya ya Shaaban Robert na riwaya ya Euphrase Kezilahabi kwa mada.",
      answer: text([
        "Shaaban Robert: utamaduni na uhuru; Kezilahabi: utawala mbaya na mateso",
        "riwaya zote huzungumzia uhuru na maadili",
      ]),
      finalAnswer:
        "Shaaban Robert huzungumzia utamaduni na uhuru; Kezilahabi huzungumzia utawala mbaya.",
      steps: [
        ["Shaaban Robert: utamaduni", "Tambua mada", "M1"],
        ["Kezilahabi: utawala", "Tambua mada", "A1"],
      ],
    }),
    bq({
      key: "k11a-riwaya-26",
      difficulty: "advanced",
      prompt:
        "Changanua riwaya fupi: 'Mwanafunzi alifanya bidii masomoni na akafaulu mtihani.' Tambua vipengele na dhamira.",
      answer: text([
        "mhusika: mwanafunzi; matukio: kusoma na kufaulu; dhamira: bidii huleta mafanikio",
        "mhusika, matukio, dhamira ya bidii",
      ]),
      finalAnswer:
        "Mhusika mwanafunzi, matukio ya kusoma na kufaulu, dhamira ya bidii.",
      steps: [
        ["Mhusika", "Mwanafunzi", "B1"],
        ["Matukio", "Kusoma na kufaulu", "M1"],
        ["Dhamira", "Bidii huleta mafanikio", "A1"],
      ],
    }),
    q1(
      "k11a-riwaya-27",
      "advanced",
      "Kwa nini mtindo ni muhimu katika uchambuzi wa riwaya?",
      text([
        "huonyesha jinsi mwandishi alivyotumia lugha na kuathiri hisia za msomaji",
        "mtindo huonyesha ujuzi wa mwandishi",
      ]),
      "huonyesha jinsi mwandishi alivyotumia lugha",
      ["Mtindo huathiri hisia na ufahamu wa msomaji."],
    ),
    bq({
      key: "k11a-riwaya-28",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa wahusika katika kuleta dhamira ya riwaya.",
      answer: text([
        "wahusika huendesha ploti na kuonyesha dhamira kupitia tabia na matendo",
        "wahusika huonyesha tabia na matokeo ya matendo",
      ]),
      finalAnswer:
        "Wahusika huendesha ploti na kuonyesha dhamira kupitia tabia na matendo yao.",
      steps: [
        ["Wahusika huendesha ploti", "Tambua jukumu", "B1"],
        ["Wahusika huonyesha dhamira", "Toa mchango", "M1"],
        ["Matendo yao hufundisha", "Tathmini", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

const tamthilia = makeConcept({
  slug: "k11a-tamthilia",
  title: "Tamthilia na vipengele vyake",
  summary:
    "Tamthilia ni kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira. Jifunze vipengele vyake, muundo wa matukio na tamthilia za jadi na za Kiswahili.",
  lesson: {
    objectives: [
      "Kueleza maana ya tamthilia na vipengele vyake",
      "Kutofautisha tamthilia na riwaya",
      "Chambua tamthilia kwa matukio, wahusika, mandhari na dhamira",
    ],
    explanation: [
      "Tamthilia ni kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira. Hutumia mazungumzo ya wahusika, vitendo, ishara za mwili na mandhari halisi au za kubuni. Tofauti na riwaya inayosomwa kimya, tamthilia huonekana na kusikika.",
      "Vipengele vya tamthilia ni matukio (vipindi vinavyoendelea kwa mpangilio), wahusika (watu wanaosimuliwa), mandhari (mahali na wakati), mazungumzo (maneno ya wahusika), vitendo (vitendo vya wahusika) na mtindo (lugha na mbinu za uigizaji).",
      "Tamthilia huendelea kwa mpangilio: utangulizi (kuanzisha matukio), msukumo (mgogoro), kilele (tatizo kuu) na kusuluhishwa (hitimisho). Matukio hubeba ploti nzima; kila tukio lina sehemu zake za mazungumzo na vitendo.",
      "Tamthilia za jadi za Wakenya ni za kitamaduni na hufundisha maadili; tamthilia za Kiswahili za kisasa ni kama Nguzo Mama ya Penina Muhando na Kinjeketile ya Ebrahim Hussein. Tamthilia hutoa fursa ya kujifunza maadili, kusuluhisha migogoro na kufurahia sanaa.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement: "Kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira.",
      },
      {
        title: "Matukio",
        statement: "Vipindi vya tamthilia vinavyoendelea kwa mpangilio.",
      },
      {
        title: "Mazungumzo",
        statement: "Maneno ya wahusika yanayoendeleza hadithi.",
      },
      {
        title: "Tamthilia za jadi",
        statement: "Maigizo ya kitamaduni yanayofundisha maadili.",
      },
    ],
    workedExample: {
      problem:
        "Changanua tamthilia fupi: 'Bosi: Ndugu wafanyakazi, tuko hapa kufungua mkutano wa leo. Katibu: Asante, Bosi. Tuna(pointi) tatu za kujadili.' Tamthilia ina vipengele gani?",
      diagram: muundoTamthilia,
      steps: [
        "Wahusika: Bosi na Katibu.",
        "Mazungumzo: mazungumzo kati ya wahusika.",
        "Mandhari: ofisi, wakati wa mkutano.",
        "Dhamira: ushirikiano na nidhamu.",
      ],
      answer:
        "Tamthilia ina wahusika Bosi na Katibu, mazungumzo ya mkutano na dhamira ya ushirikiano.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na riwaya — tamthilia huigizwa, riwaya husomwa",
      "Kusimulia hadithi nzima badala ya kuchambua vipengele",
      "Kutozingatia mazungumzo na vitendo vya wahusika",
      "Kusahau tamthilia za jadi na za Kiswahili",
    ],
    realLifeLink:
      "Tamthilia za shule na tamthilia za jadi hufundisha maadili, ushirikiano na kukabiliana na matatizo ya jamii.",
    diagrams: [muundoTamthilia, tanzuTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement: "Tamthilia ni kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira.",
    },
    {
      kind: "convention",
      title: "Vipengele",
      statement:
        "Uchambuzi wa tamthilia unahusu matukio, wahusika, mandhari, mazungumzo na vitendo.",
    },
    {
      kind: "principle",
      title: "Muundo wa matukio",
      statement: "Tamthilia hufuata utangulizi, msukumo, kilele na kusuluhishwa.",
    },
  ],
  questions: [
    q1(
      "k11a-tamthilia-01",
      "foundation",
      "Tamthilia ni:",
      mcq(
        [
          "Kazi inayosomwa kimya",
          "Kazi inayosimuliwa kwa uigizaji mbele ya hadhira",
          "Kazi ya kuandika barua",
          "Kazi ya kutunga mashairi",
        ],
        1,
      ),
      "Kazi inayosimuliwa kwa uigizaji mbele ya hadhira",
      ["Tamthilia huonekana na kusikika mbele ya hadhira."],
    ),
    q1(
      "k11a-tamthilia-02",
      "foundation",
      "Vipengele vya tamthilia ni:",
      text([
        "matukio, wahusika, mandhari, mazungumzo na vitendo",
        "matukio, wahusika, mandhari na mtindo",
        "wahusika, mandhari, dhamira na mtindo",
      ]),
      "matukio, wahusika, mandhari, mazungumzo na vitendo",
      ["Tamthilia ina vipengele hivi vitano."],
    ),
    q1(
      "k11a-tamthilia-03",
      "foundation",
      "Matukio katika tamthilia ni:",
      mcq(
        [
          "Maneno ya wahusika",
          "Vipindi vya tamthilia vinavyoendelea kwa mpangilio",
          "Majina ya wahusika",
          "Maelezo ya mandhari",
        ],
        1,
      ),
      "Vipindi vya tamthilia vinavyoendelea kwa mpangilio",
      ["Tamthilia hugawanywa katika matukio."],
    ),
    q1(
      "k11a-tamthilia-04",
      "foundation",
      "Wasimulizi ni:",
      text([
        "watu wanaosimulia hadithi",
        "watu wanaosimuliwa",
        "watu wanaohudhuria",
      ]),
      "watu wanaosimuliwa",
      ["Wasimulizi ni wahusika wanaoigiza."],
    ),
    q1(
      "k11a-tamthilia-05",
      "foundation",
      "Mazungumzo katika tamthilia ni:",
      mcq(
        [
          "Maelezo ya mwandishi",
          "Maneno ya wahusika yanayoendeleza hadithi",
          "Jina la tamthilia",
          "Sauti za ngoma",
        ],
        1,
      ),
      "Maneno ya wahusika yanayoendeleza hadithi",
      ["Mazungumzo ni maneno ya wahusika."],
    ),
    q1(
      "k11a-tamthilia-06",
      "foundation",
      "Tamthilia huigizwa:",
      mcq(
        ["Nyumbani tu", "Mbele ya hadhira", "Shuleni kwa mtihani", "Bweni"],
        1,
      ),
      "Mbele ya hadhira",
      ["Tamthilia huonekana na kusikika."],
    ),
    q1(
      "k11a-tamthilia-07",
      "foundation",
      "Mandhari ya tamthilia huelezea:",
      mcq(
        ["Wahusika na matukio", "Mahali na wakati", "Dhamira", "Lugha"],
        1,
      ),
      "Mahali na wakati",
      ["Mandhari ni mahali na wakati."],
    ),
    q1(
      "k11a-tamthilia-08",
      "foundation",
      "Tamthilia maarufu ya Kiswahili ni:",
      text(["Nguzo Mama", "Kinjeketile", "Nguzo Mama au Kinjeketile"]),
      "Nguzo Mama",
      ["Nguzo Mama ni tamthilia maarufu ya Kiswahili."],
    ),
    q1(
      "k11a-tamthilia-09",
      "foundation",
      "Tamthilia za jadi ni:",
      mcq(
        ["Tamthilia za Kiswahili tu", "Maigizo ya kitamaduni", "Riwaya", "Shairi"],
        1,
      ),
      "Maigizo ya kitamaduni",
      ["Tamthilia za jadi ni za kitamaduni."],
    ),
    q1(
      "k11a-tamthilia-10",
      "foundation",
      "Vitendo katika tamthilia ni:",
      text([
        "matendo ya wahusika",
        "maneno ya wahusika",
        "maelezo ya mwandishi",
      ]),
      "matendo ya wahusika",
      ["Vitendo ni matendo ya wahusika."],
    ),
    bq({
      key: "k11a-tamthilia-11",
      difficulty: "standard",
      prompt: "Taja vipengele vitatu vya tamthilia.",
      answer: text([
        "matukio, wahusika, mandhari",
        "matukio, wahusika, mazungumzo",
        "wahusika, mandhari, vitendo",
      ]),
      finalAnswer: "Matukio, wahusika na mandhari (au vipengele vingine)",
      steps: [
        ["Matukio", "Vipindi vya tamthilia", "A1"],
        ["Wahusika", "Watu wanaosimuliwa", "A1"],
        ["Mandhari", "Mahali na wakati", "A1"],
      ],
    }),
    q1(
      "k11a-tamthilia-12",
      "standard",
      "Nani anasema 'Ndugu wafanyakazi, tuko hapa kufungua mkutano wa leo' katika mazungumzo?",
      text(["Bosi", "bosi", "Bosi wa ofisi"]),
      "Bosi",
      ["Bosi ndiye anayezungumza kwanza."],
      mazungumzoTamthilia,
    ),
    bq({
      key: "k11a-tamthilia-13",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya mazungumzo na vitendo katika tamthilia.",
      answer: text([
        "mazungumzo ni maneno; vitendo ni matendo ya wahusika",
        "mazungumzo ni maneno ya wahusika; vitendo ni matendo yao",
      ]),
      finalAnswer:
        "Mazungumzo ni maneno ya wahusika; vitendo ni matendo yao.",
      steps: [
        ["Mazungumzo ni maneno", "Eleza mazungumzo", "B1"],
        ["Vitendo ni matendo", "Eleza vitendo", "A1"],
      ],
    }),
    bq({
      key: "k11a-tamthilia-14",
      difficulty: "standard",
      prompt: "Linganisha tamthilia na riwaya kwa vipengele viwili.",
      answer: text([
        "tamthilia huigizwa; riwaya husomwa",
        "tamthilia ni ya muda mfupi; riwaya ni ndefu",
      ]),
      finalAnswer:
        "Tamthilia huigizwa mbele ya hadhira; riwaya husomwa kimya.",
      steps: [
        ["Tamthilia huigizwa", "Tofauti ya njia", "A1"],
        ["Tamthilia ni ya muda mfupi", "Tofauti ya urefu", "A1"],
      ],
    }),
    q1(
      "k11a-tamthilia-15",
      "standard",
      "Mpangilio wa matukio katika tamthilia ni:",
      mcq(
        [
          "Kilele, utangulizi, kusuluhishwa",
          "Utangulizi, msukumo, kilele, kusuluhishwa",
          "Utangulizi, kilele, msukumo, hitimisho",
          "Matukio bila mpangilio",
        ],
        1,
      ),
      "Utangulizi, msukumo, kilele, kusuluhishwa",
      ["Tamthilia hufuata mpangilio huu."],
    ),
    bq({
      key: "k11a-tamthilia-16",
      difficulty: "standard",
      prompt: "Eleza faida mbili za tamthilia.",
      answer: text([
        "hufundisha maadili na burudisha; husaidia kusuluhisha migogoro",
        "hufundisha na burudisha",
      ]),
      finalAnswer:
        "Tamthilia hufundisha maadili na burudisha; husaidia kusuluhisha migogoro.",
      steps: [
        ["Hufundisha maadili", "Faida ya kwanza", "B1"],
        ["Burudisha", "Faida ya pili", "A1"],
      ],
    }),

    bq({
      key: "k11a-tamthilia-18",
      difficulty: "standard",
      prompt: "Taja vipengele viwili vya tamthilia za jadi.",
      answer: text([
        "ngoma na nyimbo",
        "vitendo na maadili",
      ]),
      finalAnswer: "Ngoma na nyimbo (au vitendo na maadili)",
      steps: [
        ["Ngoma", "Sanaa ya jadi", "A1"],
        ["Nyimbo", "Sanaa ya jadi", "A1"],
      ],
      notes: ["Tamthilia za jadi hutumia ngoma, nyimbo na vitendo."],
    }),

    bq({
      key: "k11a-tamthilia-20",
      difficulty: "standard",
      prompt: "Eleza jukumu la mandhari katika tamthilia.",
      answer: text([
        "huweka matukio katika mahali na wakati",
        "huonyesha mahali na wakati ya matukio",
      ]),
      finalAnswer: "Mandhari huweka matukio katika mahali na wakati.",
      steps: [
        ["Mandhari ni mahali na wakati", "Tambua maana", "B1"],
        ["Huweka matukio", "Eleza jukumu", "A1"],
      ],
    }),

    bq({
      key: "k11a-tamthilia-22",
      difficulty: "standard",
      prompt: "Tofautisha tamthilia ya jadi na tamthilia ya Kiswahili.",
      answer: text([
        "jadi ni ya kitamaduni; Kiswahili ni ya kisasa",
        "jadi hutumia ngoma na nyimbo; Kiswahili hutumia lugha ya kisasa",
      ]),
      finalAnswer:
        "Tamthilia ya jadi ni ya kitamaduni; tamthilia ya Kiswahili ni ya kisasa.",
      steps: [
        ["Jadi ni ya kitamaduni", "Tambua", "M1"],
        ["Kiswahili ni ya kisasa", "Tambua", "A1"],
      ],
    }),

    bq({
      key: "k11a-tamthilia-24",
      difficulty: "advanced",
      prompt:
        "Changanua tamthilia fupi: 'Mzee: Ndugu jamhuri, tuko hapa kukabiliana na ukame.' Kijana: 'Asante, Mzee. Tusaidiane.' Tambua vipengele na dhamira.",
      answer: text([
        "mhusika: mzee na kijana; matukio: kukabiliana na ukame; dhamira: ushirikiano",
        "wahusika, matukio, dhamira ya ushirikiano",
      ]),
      finalAnswer:
        "Wahusika Mzee na Kijana, matukio ya kukabiliana na ukame, dhamira ya ushirikiano.",
      steps: [
        ["Wahusika", "Mzee na Kijana", "B1"],
        ["Matukio", "Kukabiliana na ukame", "M1"],
        ["Dhamira", "Ushirikiano", "A1"],
      ],
    }),
    q1(
      "k11a-tamthilia-25",
      "advanced",
      "Kwa nini tamthilia ni muhimu katika malezi ya jamii?",
      text([
        "hufundisha maadili na kukabiliana na matatizo",
        "hufundisha na burudisha",
      ]),
      "hufundisha maadili na kukabiliana na matatizo",
      ["Tamthilia hufundisha maadili ya jamii."],
    ),
    bq({
      key: "k11a-tamthilia-26",
      difficulty: "advanced",
      prompt:
        "Linganisha tamthilia ya jadi na tamthilia ya Kiswahili kwa vipengele vitatu.",
      answer: text([
        "jadi hutumia ngoma; Kiswahili hutumia lugha; jadi ni ya kitamaduni; Kiswahili ni ya kisasa",
        "jaditumia ngoma na nyimbo; Kiswahili hutumia lugha ya kisasa",
      ]),
      finalAnswer:
        "Jadi hutumia ngoma na nyimbo na ni ya kitamaduni; Kiswahili hutumia lugha ya kisasa.",
      steps: [
        ["Jadi: ngoma na nyimbo", "Tambua", "M1"],
        ["Kiswahili: lugha ya kisasa", "Tambua", "A1"],
        ["Jadi ni ya kitamaduni", "Toa tofauti", "A1"],
      ],
    }),
    q1(
      "k11a-tamthilia-27",
      "advanced",
      "Tamthilia hutumia njia gani ya kutolea hadithi?",
      mcq(
        [
          "Kusomwa kimya",
          "Uigizaji mbele ya hadhira",
          "Kusikilizwa tu",
          "Kuandikwa tu",
        ],
        1,
      ),
      "Uigizaji mbele ya hadhira",
      ["Tamthilia huigizwa."],
    ),
    bq({
      key: "k11a-tamthilia-28",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa tamthilia katika kueneza tamaduni.",
      answer: text([
        "tamthilia hupitisha tamaduni na maadili kwa vizazi",
        "tamthilia hupitisha tamaduni",
      ]),
      finalAnswer:
        "Tamthilia hupitisha tamaduni na maadili kwa vizazi.",
      steps: [
        ["Tamthilia hupitisha tamaduni", "Tambua mchango", "B1"],
        ["Kwa vizazi", "Ongeza", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Sarufi                                                           */
/* ------------------------------------------------------------------ */

const ngeli = makeConcept({
  slug: "k11a-ngeli",
  title: "Ngeli za nomino",
  summary:
    "Ngeli ni makundi ya nomino yanayoendana na viambishi. Jifunze ngeli kuu za Kiswahili na upatanisho wa viambishi vya nomino.",
  lesson: {
    objectives: [
      "Kueleza maana ya ngeli za nomino",
      "Tambua ngeli kuu za Kiswahili",
      "Tumia viambishi sahihi vya nomino katika sentensi",
    ],
    explanation: [
      "Ngeli ni makundi ya nomino yanayoendana na viambishi vya nomino na vivumishi. Kila ngeli ina kiambishi cha umoja na wingi kinachobadilika kulingana na nomino. Ngeli husaidia kujua jinsi ya kutunga sentensi na kupatanisha vivumishi.",
      "Ngeli kuu za Kiswahili ni: A/WA (mtoto/watoto), M/MI (mti/miti), KI/VI (kiti/viti), JI/MA (jicho/macho) na U (ubu-: uzuri, urembo). Kila ngeli ina sifa yake ya viambishi vinavyobadilika.",
      "Nomino za A/WA ni watu (mtoto/watoto, mke/wake); M/MI ni vitu (mti/miti, mkate/mikate); KI/VI ni vitu vidogo (kiti/viti, kitabu/vitabu); JI/MA ni vitu (jicho/macho, ua/maua); U ni dhana (uzuri, urembo). Viambishi vya nomino hubadilika kulingana na ngeli.",
      "Upatanisho wa ngeli ni muhimu katika sentensi. Vivumishi na viunganishi lazima vipatane na ngeli ya nomino. Kwa mfano, 'mtoto huyu' (A/WA) na 'kiti hiki' (KI/VI). Kosa la upatanisho hufanya sentensi isielewe.",
    ],
    keyFacts: [
      {
        title: "Ngeli",
        statement: "Makundi ya nomino yanayoendana na viambishi.",
      },
      {
        title: "A/WA",
        statement: "Watu — mtoto/watoto, mke/wake.",
      },
      {
        title: "M/MI",
        statement: "Vitu — mti/miti, mkate/mikate.",
      },
      {
        title: "KI/VI",
        statement: "Vitu vidogo — kiti/viti, kitabu/vitabu.",
      },
      {
        title: "JI/MA",
        statement: "Vitu — jicho/macho, ua/maua.",
      },
      {
        title: "U (ubu-)",
        statement: "Dhana — uzuri, urembo, ujana.",
      },
    ],
    workedExample: {
      problem:
        "Tambua ngeli ya nomino 'kiti' na 'viti'.",
      diagram: ngeliTable,
      steps: [
        "Kiti ni KI/VI — kiambishi cha umoja ni ki-, cha wingi ni vi-.",
        "Viti ni wingi wa kiti.",
        "Ngeli ni KI/VI.",
      ],
      answer: "KI/VI — kiti (umoja), viti (wingi)",
    },
    commonMistakes: [
      "Kuchanganya ngeli za KI/VI na JI/MA",
      "Kutotambua ngeli ya nomino kwa usahihi",
      "Kusahau kupatanisha viambishi vya nomino",
      "Kuchanganya ngeli za watu na vitu",
    ],
    realLifeLink:
      "Ngeli za nomino hutumika katika mazungumzo ya kila siku na maandishi ya Kiswahili.",
    diagrams: [ngeliTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngeli",
      statement: "Ngeli ni makundi ya nomino yanayoendana na viambishi.",
    },
    {
      kind: "convention",
      title: "Viambishi",
      statement: "Kila ngeli ina viambishi vya umoja na wingi.",
    },
    {
      kind: "principle",
      title: "Upatanisho",
      statement: "Viambishi vya nomino lazima vipatane na ngeli.",
    },
  ],
  questions: [
    q1(
      "k11a-ngeli-01",
      "foundation",
      "Ngeli ni:",
      mcq(
        [
          "Makundi ya vitenzi",
          "Makundi ya nomino yanayoendana na viambishi",
          "Aina za sentensi",
          "Aina za ushairi",
        ],
        1,
      ),
      "Makundi ya nomino yanayoendana na viambishi",
      ["Ngeli ni makundi ya nomino."],
    ),
    q1(
      "k11a-ngeli-02",
      "foundation",
      "Ngeli ya 'kiti' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 2),
      "KI/VI",
      ["Kiti ni KI/VI."],
    ),
    q1(
      "k11a-ngeli-03",
      "foundation",
      "Ngeli ya 'mtoto' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 0),
      "A/WA",
      ["Mtoto ni A/WA."],
    ),
    q1(
      "k11a-ngeli-04",
      "foundation",
      "Ngeli ya 'jicho' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 3),
      "JI/MA",
      ["Jicho ni JI/MA."],
    ),
    q1(
      "k11a-ngeli-05",
      "foundation",
      "Ngeli ya 'uzuri' ni:",
      mcq(
        ["A/WA", "M/MI", "KI/VI", "U (ubu-)"],
        3,
      ),
      "U (ubu-)",
      ["Uzuri ni U (ubu-)."],
    ),
    q1(
      "k11a-ngeli-06",
      "foundation",
      "Wingi wa 'kiti' ni:",
      mcq(["viti", "mavito", "vitabu", "makiti"], 0),
      "viti",
      ["Viti ni wingi wa kiti."],
    ),
    q1(
      "k11a-ngeli-07",
      "foundation",
      "Wingi wa 'mti' ni:",
      mcq(["miti", "viti", "mavito", "nyati"], 0),
      "miti",
      ["Miti ni wingi wa mti."],
    ),
    q1(
      "k11a-ngeli-08",
      "foundation",
      "Ngeli ya 'mkate' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 1),
      "M/MI",
      ["Mkate ni M/MI."],
    ),
    q1(
      "k11a-ngeli-09",
      "foundation",
      "Ngeli ya 'jino' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 3),
      "JI/MA",
      ["Jino ni JI/MA."],
    ),
    bq({
      key: "k11a-ngeli-10",
      difficulty: "standard",
      prompt: "Taja ngeli nne kuu za Kiswahili.",
      answer: text([
        "A/WA, M/MI, KI/VI, JI/MA",
        "A/WA, M/MI, KI/VI na JI/MA",
      ]),
      finalAnswer: "A/WA, M/MI, KI/VI na JI/MA",
      steps: [
        ["A/WA", "Ngeli ya watu", "A1"],
        ["M/MI", "Ngeli ya vitu", "A1"],
        ["KI/VI na JI/MA", "Ngeli za vitu", "A1"],
      ],
    }),
    q1(
      "k11a-ngeli-11",
      "standard",
      "Ngeli ya 'kitabu' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 2),
      "KI/VI",
      ["Kitabu ni KI/VI."],
    ),
    q1(
      "k11a-ngeli-12",
      "standard",
      "Ngeli ya 'mwezi' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 1),
      "M/MI",
      ["Mwezi ni M/MI."],
    ),
    bq({
      key: "k11a-ngeli-13",
      difficulty: "standard",
      prompt: "Chagua kiambishi sahihi: '___ kitabu ___' (hiki/hile).",
      answer: text(["hiki", "kile", "hiki kitabu"]),
      finalAnswer: "hiki",
      steps: [
        ["Kitabu ni KI/VI", "Tambua ngeli", "M1"],
        ["Kiambishi sahihi ni hiki", "Chagua", "A1"],
      ],
    }),
    q1(
      "k11a-ngeli-14",
      "standard",
      "Ngeli ya 'ua' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 3),
      "JI/MA",
      ["Ua ni JI/MA."],
    ),
    bq({
      key: "k11a-ngeli-15",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya ngeli ya KI/VI na JI/MA.",
      answer: text([
        "KI/VI ni vitu vidogo; JI/MA ni vitu mengine",
        "KI/VI ni vitu vidogo (kiti/viti); JI/MA ni vitu (jicho/macho)",
      ]),
      finalAnswer:
        "KI/VI ni vitu vidogo; JI/MA ni vitu mengine (jicho/macho).",
      steps: [
        ["KI/VI ni vitu vidogo", "Eleza", "B1"],
        ["JI/MA ni vitu mengine", "Eleza", "A1"],
      ],
    }),

    bq({
      key: "k11a-ngeli-17",
      difficulty: "standard",
      prompt: "Taja ngeli ya 'mke' na 'wake'.",
      answer: text(["A/WA", "a/wa", "A/WA (watu)"]),
      finalAnswer: "A/WA",
      steps: [
        ["Mke ni mtu", "Tambua", "B1"],
        ["Ngeli ni A/WA", "Chagua", "A1"],
      ],
    }),
    q1(
      "k11a-ngeli-18",
      "standard",
      "Ngeli ya 'jiwe' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 3),
      "JI/MA",
      ["Jiwe ni JI/MA."],
    ),
    bq({
      key: "k11a-ngeli-19",
      difficulty: "standard",
      prompt: "Chagua sentensi sahihi: '___kitabu kimepotea.'",
      answer: mcq(["Hili", "Yule", "Hii", "Hule"], 0),
      finalAnswer: "Hili",
      steps: [
        ["Kitabu ni KI/VI", "Tambua ngeli", "M1"],
        ["Hili ni sahihi", "Chagua", "A1"],
      ],
    }),

    bq({
      key: "k11a-ngeli-21",
      difficulty: "standard",
      prompt: "Eleza dhima ya ngeli katika sentensi.",
      answer: text([
        "husaidia kupatanisha viambishi vya nomino na vivumishi",
        "husaidia kuunda sentensi sahihi",
      ]),
      finalAnswer:
        "Ngeli husaidia kupatanisha viambishi vya nomino na vivumishi.",
      steps: [
        ["Ngeli ni makundi ya nomino", "Tambua", "B1"],
        ["Husaidia upatanisho", "Eleza dhima", "A1"],
      ],
    }),

    bq({
      key: "k11a-ngeli-23",
      difficulty: "advanced",
      prompt:
        "Changanua sentensi: 'Watoto hawa ni wadogo.' Tambua makosa na urekebishe.",
      answer: text([
        "watoto ni A/WA; hawa ni sahihi; wadogo ni sahihi",
        "sentensi ni sahihi",
      ]),
      finalAnswer: "Sentensi ni sahihi — Watoto (A/WA) hawa ni wadogo.",
      steps: [
        ["Watoto ni A/WA", "Tambua ngeli", "M1"],
        ["Hawa na wadogo ni sahihi", "Thibitisha", "A1"],
      ],
      notes: ["Watoto ni A/WA; hawa ni kiambishi sahihi."],
    }),
    q1(
      "k11a-ngeli-24",
      "advanced",
      "Ngeli ya 'mwezi' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "JI/MA"], 1),
      "M/MI",
      ["Mwezi ni M/MI."],
    ),
    bq({
      key: "k11a-ngeli-25",
      difficulty: "advanced",
      prompt:
        "Tathmini sentensi: 'Kitabu hiki ni kizuri.' Eleza ipasavyo au kwa nini ni sahihi.",
      answer: text([
        "kitabu ni KI/VI; hiki na kizuri ni sahihi",
        "sentensi ni sahihi",
      ]),
      finalAnswer: "Sentensi ni sahihi — kitabu (KI/VI) hiki ni kizuri.",
      steps: [
        ["Kitabu ni KI/VI", "Tambua ngeli", "M1"],
        ["Hiki na kizuri ni sahihi", "Thibitisha", "A1"],
      ],
    }),
    q1(
      "k11a-ngeli-26",
      "advanced",
      "Ngeli ya 'ujana' ni:",
      mcq(["A/WA", "M/MI", "KI/VI", "U (ubu-)"], 3),
      "U (ubu-)",
      ["Ujana ni U (ubu-)."],
    ),
    bq({
      key: "k11a-ngeli-27",
      difficulty: "advanced",
      prompt:
        "Linganisha ngeli za KI/VI na JI/MA kwa sifa mbili.",
      answer: text([
        "KI/VI ni vitu vidogo; JI/MA ni vitu mengine",
        "KI/VI ni vitu vidogo; JI/MA ni vitu",
      ]),
      finalAnswer:
        "KI/VI ni vitu vidogo; JI/MA ni vitu mengine.",
      steps: [
        ["KI/VI ni vitu vidogo", "Eleza", "M1"],
        ["JI/MA ni vitu mengine", "Eleza", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

const kauli = makeConcept({
  slug: "k11a-kauli",
  title: "Kauli za vitenzi",
  summary:
    "Kauli ni namna ya kubadilisha kitenzi ili kuonyesha uhusiano kati ya kitendo na mtenda au mtendwa. Jifunze kauli kuu za Kiswahili.",
  lesson: {
    objectives: [
      "Kueleza maana ya kauli za vitenzi",
      "Tambua kauli kuu za Kiswahili",
      "Tumia kauli sahihi katika sentensi",
    ],
    explanation: [
      "Kauli ni namna ya kubadilisha kitenzi ili kuonyesha uhusiano kati ya kitendo na mtenda au mtendwa. Mnyambuliko wa vitenzi hutokea unapoongeza kiambishi tamati kwenye mzizi wa kitenzi ili kubadili kauli na maana ya kitendo.",
      "Kauli kuu za Kiswahili ni: kutenda (kitenzi cha msingi), kutendwa (-w-), kutendea (-ia/-ea), kutendewa (-iw-/-ew-), kutendeka (-ik-/-ek-), kutendesha (-ish-/-esh-), kutendana (-ana) na kutendua (kinyume). Kila kauli ina kiambishi wake na maana yake.",
      "Kutendwa (-w-) huonyesha mtendwa anatajwa: 'Kitabu kimesomwa na mwanafunzi.' Kutendea (-ia/-ea) huonyesha kitendo kwa ajili ya mtu: 'Mama anampikia mtoto chakula.' Kutendeka (-ik-/-ek-) huonyesha uwezekano: 'Mlango huu unafungika.' Kutendesha (-ish-/-esh-) husababisha kitendo: 'Mwalimu anawasomesha wanafunzi.' Kutendana (-ana) huonyesha kitendo cha pamoja: 'Watoto wanachezeana.'",
      "Kanuni ya vokali ni muhimu: ikiwa vokali ya mwisho kabla ya kiishio ni a, i, u, tumia -ia, -ika, -isha; ikiwa ni e, o, tumia -ea, -eka, -esha. Kwa mfano, soma - somea, someka, somesha; pika - pikia, pikika.",
    ],
    keyFacts: [
      {
        title: "Kauli",
        statement: "Namna ya kubadilisha kitenzi ili kuonyesha uhusiano.",
      },
      {
        title: "Kutendwa",
        statement: "-w-; kitendo kinamfikia mtendwa.",
      },
      {
        title: "Kutendea",
        statement: "-ia/-ea; kitendo kwa ajili ya mtu.",
      },
      {
        title: "Kutendeka",
        statement: "-ik-/-ek-; uwezekano au kutokea chenyewe.",
      },
      {
        title: "Kutendesha",
        statement: "-ish-/-esh-; kusababisha kitendo.",
      },
      {
        title: "Kutendana",
        statement: "-ana; kitendo cha pamoja.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha kitenzi 'soma' kuwa kauli ya kutendwa.",
      diagram: kauliTable,
      steps: [
        "Kitenzi asili ni 'soma'.",
        "Kauli ya kutendwa ni -w-: somwa.",
        "Sentensi: 'Kitabu kimesomwa na mwanafunzi.'",
      ],
      answer: "somwa — Kitabu kimesomwa na mwanafunzi.",
    },
    commonMistakes: [
      "Kuchanganya kutendea na kutendeka",
      "Kusahau kanuni ya vokali (-ia/-ika/-isha vs -ea/-eka/-esha)",
      "Kuchanganya kauli za kutendwa na kutendewa",
      "Kutoshindwa kutambua kitenzi cha msingi",
    ],
    realLifeLink:
      "Kauli za vitenzi hutumika katika mazungumzo ya kila siku na maandishi ya Kiswahili.",
    diagrams: [kauliTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Kauli",
      statement: "Kauli ni namna ya kubadilisha kitenzi.",
    },
    {
      kind: "convention",
      title: "Kiambishi",
      statement: "Kila kauli ina kiambishi chake (k.m. -w-, -ia, -ik-).",
    },
    {
      kind: "principle",
      title: "Kanuni ya vokali",
      statement: "a, i, u → -ia/-ika/-isha; e, o → -ea/-eka/-esha.",
    },
  ],
  questions: [
    q1(
      "k11a-kauli-01",
      "foundation",
      "Kauli ni:",
      mcq(
        [
          "Namna ya kubadilisha kitenzi",
          "Aina ya nomino",
          "Aina ya sentensi",
          "Aina ya ushairi",
        ],
        0,
      ),
      "Namna ya kubadilisha kitenzi",
      ["Kauli ni mbalimbali za vitenzi."],
    ),
    q1(
      "k11a-kauli-02",
      "foundation",
      "Kauli ya kutendwa hutumia kiambishi:",
      mcq(["-ia/-ea", "-w-", "-ik-/-ek-", "-ish-/-esh-"], 1),
      "-w-",
      ["Kutendwa hutumia -w-."],
    ),
    q1(
      "k11a-kauli-03",
      "foundation",
      "Kauli ya kutendea hutumia kiambishi:",
      mcq(["-ia/-ea", "-w-", "-ik-/-ek-", "-ana"], 0),
      "-ia/-ea",
      ["Kutendea hutumia -ia/-ea."],
    ),
    q1(
      "k11a-kauli-04",
      "foundation",
      "Kauli ya kutendeka hutumia kiambishi:",
      mcq(["-ia/-ea", "-w-", "-ik-/-ek-", "-ish-/-esh-"], 2),
      "-ik-/-ek-",
      ["Kutendeka hutumia -ik-/-ek-."],
    ),
    q1(
      "k11a-kauli-05",
      "foundation",
      "Kauli ya kutendesha hutumia kiambishi:",
      mcq(["-ia/-ea", "-w-", "-ik-/-ek-", "-ish-/-esh-"], 3),
      "-ish-/-esh-",
      ["Kutendesha hutumia -ish-/-esh-."],
    ),
    q1(
      "k11a-kauli-06",
      "foundation",
      "Kauli ya kutendana hutumia kiambishi:",
      mcq(["-ana", "-w-", "-ia/-ea", "-ik-/-ek-"], 0),
      "-ana",
      ["Kutendana hutumia -ana."],
    ),
    q1(
      "k11a-kauli-07",
      "foundation",
      "Kitenzi asili ya 'andikwa' ni:",
      mcq(["andika", "andikwa", "andikia", "andikisha"], 0),
      "andika",
      ["Andikwa ni kauli ya kutendwa ya andika."],
    ),
    q1(
      "k11a-kauli-08",
      "foundation",
      "'Fungua' ni kauli ya:",
      mcq(["kutenda", "kutendua", "kutendwa", "kutendea"], 1),
      "kutendua",
      ["Fungua ni kinyume cha funga."],
    ),
    q1(
      "k11a-kauli-09",
      "foundation",
      "Kauli ya kutendwa inaonyesha:",
      mcq(
        [
          "Kitendo kinamfikia mtendwa",
          "Kitendo kwa niaba ya mtu",
          "Uwezekano",
          "Kitendo cha pamoja",
        ],
        0,
      ),
      "Kitendo kinamfikia mtendwa",
      ["Kutendwa ni -w-."],
    ),
    bq({
      key: "k11a-kauli-10",
      difficulty: "standard",
      prompt: "Taja kauli nne kuu za vitenzi.",
      answer: text([
        "kutenda, kutendwa, kutendea, kutendeka",
        "kutenda, kutendwa, kutendea na kutendeka",
      ]),
      finalAnswer: "Kutenda, kutendwa, kutendea na kutendeka",
      steps: [
        ["Kutenda", "Kauli ya msingi", "A1"],
        ["Kutendwa", "Kauli ya -w-", "A1"],
        ["Kutendea na kutendeka", "Kauli nyingine", "A1"],
      ],
    }),
    q1(
      "k11a-kauli-11",
      "standard",
      "'Kitabu kimesomwa na mwanafunzi' ni kauli ya:",
      mcq(["kutenda", "kutendwa", "kutendea", "kutendeka"], 1),
      "kutendwa",
      ["Kimesomwa ni -w-."],
    ),
    bq({
      key: "k11a-kauli-12",
      difficulty: "standard",
      prompt: "Badilisha kitenzi 'pika' kuwa kauli ya kutendea.",
      answer: text(["pikia", "pikia (k.m. anampikia mtoto)"]),
      finalAnswer: "pikia",
      steps: [
        ["Pika ni kitenzi asili", "Tambua", "B1"],
        ["Kauli ya kutendea ni -ia: pikia", "Badilisha", "A1"],
      ],
    }),
    q1(
      "k11a-kauli-13",
      "standard",
      "'Mlango huu unafungika' ni kauli ya:",
      mcq(["kutenda", "kutendwa", "kutendea", "kutendeka"], 3),
      "kutendeka",
      ["Fungika ni -ika (kutendeka)."],
    ),
    bq({
      key: "k11a-kauli-14",
      difficulty: "standard",
      prompt: "Eleza kanuni ya vokali katika mnyambuliko wa vitenzi.",
      answer: text([
        "a, i, u → -ia/-ika/-isha; e, o → -ea/-eka/-esha",
        "a,i,u kwa -ia/-ika/-isha; e,o kwa -ea/-eka/-esha",
      ]),
      finalAnswer:
        "a, i, u → -ia/-ika/-isha; e, o → -ea/-eka/-esha",
      steps: [
        ["a, i, u", "Vokali za kwanza", "B1"],
        ["e, o", "Vokali za pili", "A1"],
      ],
    }),
    q1(
      "k11a-kauli-15",
      "standard",
      "'Mwalimu anawasomesha wanafunzi' ni kauli ya:",
      mcq(["kutenda", "kutendwa", "kutendea", "kutendesha"], 3),
      "kutendesha",
      ["Somesha ni -isha (kutendesha)."],
    ),
    bq({
      key: "k11a-kauli-16",
      difficulty: "standard",
      prompt: "Tofautisha kauli ya kutendea na kutendeka.",
      answer: text([
        "kutendea ni -ia/-ea (kwa niaba); kutendeka ni -ik-/-ek- (uwezekano)",
        "kutendea ni kwa niaba; kutendeka ni uwezekano",
      ]),
      finalAnswer:
        "Kutendea ni -ia/-ea (kwa niaba); kutendeka ni -ik-/-ek- (uwezekano).",
      steps: [
        ["Kutendea ni -ia/-ea", "Eleza", "M1"],
        ["Kutendeka ni -ik-/-ek-", "Eleza", "A1"],
      ],
    }),
    q1(
      "k11a-kauli-17",
      "standard",
      "'Watoto wanachezeana' ni kauli ya:",
      mcq(["kutenda", "kutendwa", "kutendea", "kutendana"], 3),
      "kutendana",
      ["Chezeana ni -ana (kutendana)."],
    ),


    bq({
      key: "k11a-kauli-20",
      difficulty: "standard",
      prompt: "Eleza maana ya kauli ya kutendesha.",
      answer: text([
        "kusababisha kitendo",
        "husababisha mtu atende kitendo",
      ]),
      finalAnswer: "Kutendesha husababisha mtu atende kitendo.",
      steps: [
        ["Kutendesha ni -ish-/-esh-", "Tambua", "B1"],
        ["Husababisha kitendo", "Eleza maana", "A1"],
      ],
    }),

    q1(
      "k11a-kauli-23",
      "standard",
      "Kauli ya kutendewa hutumia kiambishi:",
      mcq(["-iw-/-ew-", "-w-", "-ia/-ea", "-ik-/-ek-"], 0),
      "-iw-/-ew-",
      ["Kutendewa hutumia -iw-/-ew-."],
    ),
    bq({
      key: "k11a-kauli-24",
      difficulty: "advanced",
      prompt:
        "Badilisha kitenzi 'andik' (andika) kuwa kauli za kutendwa, kutendea na kutendesha.",
      answer: text([
        "andikwa, andikia, andikisha",
        "andikwa, andikia, andikisha (mfano)",
      ]),
      finalAnswer: "andikwa, andikia, andikisha",
      steps: [
        ["Kutendwa: andikwa", "-w-", "A1"],
        ["Kutendea: andikia", "-ia", "A1"],
        ["Kutendesha: andikisha", "-isha", "A1"],
      ],
    }),
    q1(
      "k11a-kauli-25",
      "advanced",
      "'Mlango huu haufungiki' ni kauli ya:",
      mcq(["kutenda", "kutendwa", "kutendea", "kutendeka"], 3),
      "kutendeka",
      ["Fungiki ni -ika (kutendeka)."],
    ),
    bq({
      key: "k11a-kauli-26",
      difficulty: "advanced",
      prompt:
        "Changanua sentensi: 'Kitabu kimeandikwa na mwalimu.' Tambua kauli na mtendwa.",
      answer: text([
        "kauli ya kutendwa; mtendwa ni kitabu",
        "kutendwa; kitabu",
      ]),
      finalAnswer: "Kauli ya kutendwa; mtendwa ni kitabu.",
      steps: [
        ["Kimeandikwa ni -w-", "Tambua kauli", "M1"],
        ["Kitabu ni mtendwa", "Tambua mtendwa", "A1"],
      ],
    }),
    q1(
      "k11a-kauli-27",
      "advanced",
      "'Anamsomea mtoto' ni kauli ya:",
      mcq(["kutenda", "kutendwa", "kutendea", "kutendeka"], 2),
      "kutendea",
      ["Somea ni -ea (kutendea)."],
    ),
    bq({
      key: "k11a-kauli-28",
      difficulty: "advanced",
      prompt:
        "Linganisha kauli ya kutendwa na kutendesha kwa sifa mbili.",
      answer: text([
        "kutendwa ni -w- (mtendwa); kutendesha ni -ish-/-esh- (kusababisha)",
        "kutendwa ni -w-; kutendesha ni -ish-/-esh-",
      ]),
      finalAnswer:
        "Kutendwa ni -w-; kutendesha ni -ish-/-esh-.",
      steps: [
        ["Kutendwa ni -w-", "Eleza", "M1"],
        ["Kutendesha ni -ish-/-esh-", "Eleza", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Utamaduni na Mawasiliano                                        */
/* ------------------------------------------------------------------ */

const utamaduni = makeConcept({
  slug: "k11a-utamaduni",
  title: "Utamaduni na fasihi ya jadi",
  summary:
    "Fasihi simulizi za jadi ni ngano, vitendawili, nyimbo na tamthilia za jadi. Jifunze tanzu hizi na mchango wakeo katika jamii.",
  lesson: {
    objectives: [
      "Kueleza maana ya tanzu za fasihi simulizi za jadi",
      "Tambua ngano, vitendawili, nyimbo na tamthilia za jadi",
      "Eleza mchango wa tanzu hizi katika jamii",
    ],
    explanation: [
      "Fasihi simulizi za jadi ni tanzu za fasihi zinazopitishwa kwa mdomo kutoka kizazi hadi kizazi. Hizi ni ngano, vitendawili, nyimbo, tamthilia za jadi, mila na desturi. Hizi hupitisha maadili, historia na utamaduni wa jamii.",
      "Ngano ni hadithi ya kufundisha inayosimuliwa kwa mdomo. Vitendawili ni mafumbo yanayohitaji akilia na ucheshi. Nyimbo za jadi ni nyimbo za heshima, kazi na mapumziko. Tamthilia za jadi ni maigizo ya kitamaduni yanayofundisha maadili.",
      "Tanzu hizi zinafaida: hupitisha historia, maadili na utamaduni; hufundisha watoto tabia njema; husaidia kukumbuka na kukubaliana; na hupendeza hadhira. Ngano hufundisha maadili; vitendawili hufunza fikra; nyimbo hupendeza na kufundisha; tamthilia za jadi hufundisha historia.",
      "Utamaduni ni njia za maisha za jamii — mila, desturi, lugha, sanaa na maadili. Fasihi ya jadi ni sehemu muhimu ya utamaduni; bila fasihi, utamaduni ungepotea. Kwa hiyo, kulinda fasihi ya jadi ni kulinda utamaduni wa jamii.",
    ],
    keyFacts: [
      {
        title: "Ngano",
        statement: "Hadithi ya kufundisha inayosimuliwa kwa mdomo.",
      },
      {
        title: "Vitendawili",
        statement: "Mafumbo yanayohitaji akilia.",
      },
      {
        title: "Nyimbo za jadi",
        statement: "Nyimbo za heshima, kazi na mapumziko.",
      },
      {
        title: "Tamthilia za jadi",
        statement: "Maigizo ya kitamaduni yanayofundisha maadili.",
      },
      {
        title: "Utamaduni",
        statement: "Njia za maisha za jamii — mila, desturi, lugha, sanaa.",
      },
    ],
    workedExample: {
      problem:
        "Tambua tanzu: 'Nitakachokupa nikikuchukua utanikimbiza.'",
      diagram: tanzuTable,
      steps: [
        "Hii ni fumbo linalohitaji akilia.",
        "Tanzu ni vitendawili.",
      ],
      answer: "Vitendawili",
    },
    commonMistakes: [
      "Kuchanganya ngano na hadithi ya kawaida",
      "Kutoelewa vitendawili ni mafumbo",
      "Kusahau mchango wa tanzu za jadi",
      "Kuchanganya nyimbo za jadi na nyimbo za kisasa",
    ],
    realLifeLink:
      "Ngano, vitendawili na nyimbo za jadi hutumika katika sherehe, malezi na utamaduni wa jamii.",
    diagrams: [tanzuTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngano",
      statement: "Ngano ni hadithi ya kufundisha inayosimuliwa kwa mdomo.",
    },
    {
      kind: "definition",
      title: "Vitendawili",
      statement: "Vitendawili ni mafumbo yanayohitaji akilia.",
    },
    {
      kind: "principle",
      title: "Utamaduni",
      statement: "Fasihi ya jadi ni sehemu ya utamaduni wa jamii.",
    },
  ],
  questions: [
    q1(
      "k11a-utamaduni-01",
      "foundation",
      "Ngano ni:",
      mcq(
        [
          "Hadithi ya kufundisha",
          "Fumbo",
          "Wimbo",
          "Tamthilia",
        ],
        0,
      ),
      "Hadithi ya kufundisha",
      ["Ngano ni hadithi ya kufundisha."],
    ),
    q1(
      "k11a-utamaduni-02",
      "foundation",
      "Vitendawili ni:",
      mcq(
        ["Hadithi", "Mafumbo yanayohitaji akilia", "Wimbo", "Tamthilia"],
        1,
      ),
      "Mafumbo yanayohitaji akilia",
      ["Vitendawili ni mafumbo."],
    ),
    q1(
      "k11a-utamaduni-03",
      "foundation",
      "Nyimbo za jadi ni:",
      mcq(
        [
          "Nyimbo za heshima, kazi na mapumziko",
          "Nyimbo za kisasa",
          "Shairi",
          "Tamthilia",
        ],
        0,
      ),
      "Nyimbo za heshima, kazi na mapumziko",
      ["Nyimbo za jadi ni za kitamaduni."],
    ),
    q1(
      "k11a-utamaduni-04",
      "foundation",
      "Tamthilia za jadi ni:",
      mcq(
        [
          "Maigizo ya kitamaduni",
          "Riwaya",
          "Shairi",
          "Barua",
        ],
        0,
      ),
      "Maigizo ya kitamaduni",
      ["Tamthilia za jadi ni maigizo ya kitamaduni."],
    ),
    q1(
      "k11a-utamaduni-05",
      "foundation",
      "Fasihi simulizi za jadi hupitishwa kwa:",
      mcq(["Mdomo", "Maandishi", "Kivuli", "Picha"], 0),
      "Mdomo",
      ["Fasihi simulizi hupitishwa kwa mdomo."],
    ),
    q1(
      "k11a-utamaduni-06",
      "foundation",
      "Utamaduni ni:",
      mcq(
        [
          "Njia za maisha za jamii",
          "Lugha tu",
          "Sanaa tu",
          "Historia tu",
        ],
        0,
      ),
      "Njia za maisha za jamii",
      ["Utamaduni ni njia za maisha za jamii."],
    ),
    q1(
      "k11a-utamaduni-07",
      "foundation",
      "Mila ni:",
      mcq(
        ["Maadili ya jamii", "Historia", "Sanaa", "Lugha"],
        0,
      ),
      "Maadili ya jamii",
      ["Mila ni maadili ya jamii."],
    ),
    q1(
      "k11a-utamaduni-08",
      "foundation",
      "Ngano hufundisha:",
      mcq(
        ["Maadili", "Uchoraji", "Muziki", "Michezo"],
        0,
      ),
      "Maadili",
      ["Ngano hufundisha maadili."],
    ),
    q1(
      "k11a-utamaduni-09",
      "foundation",
      "Vitendawili hufunza:",
      mcq(
        ["Fikra", "Maadili", "Historia", "Sanaa"],
        0,
      ),
      "Fikra",
      ["Vitendawili hufunza fikra."],
    ),
    bq({
      key: "k11a-utamaduni-10",
      difficulty: "standard",
      prompt: "Taja tanzu nne za fasihi simulizi za jadi.",
      answer: text([
        "ngano, vitendawili, nyimbo, tamthilia",
        "ngano, vitendawili, nyimbo na tamthilia",
      ]),
      finalAnswer: "Ngano, vitendawili, nyimbo na tamthilia",
      steps: [
        ["Ngano", "Hadithi ya kufundisha", "A1"],
        ["Vitendawili", "Mafumbo", "A1"],
        ["Nyimbo na tamthilia", "Sanaa za jadi", "A1"],
      ],
    }),
    q1(
      "k11a-utamaduni-11",
      "standard",
      "Tofauti kati ya ngano na hadithi ya kawaida ni:",
      mcq(
        [
          "Ngano ni ya kufundisha; hadithi ya kawaida si",
          "Ngano ni fupi; hadithi ni ndefu",
          "Ngano ni ya kisasa; hadithi ni ya zamani",
          "Hakuna tofauti",
        ],
        0,
      ),
      "Ngano ni ya kufundisha; hadithi ya kawaida si",
      ["Ngano hufundisha maadili."],
    ),
    bq({
      key: "k11a-utamaduni-12",
      difficulty: "standard",
      prompt: "Eleza faida mbili za fasihi simulizi za jadi.",
      answer: text([
        "hupitisha historia na maadili; hufundisha watoto",
        "hupitisha utamaduni na hufundisha",
      ]),
      finalAnswer:
        "Fasihi simulizi hupitisha historia, maadili na utamaduni; hufundisha watoto.",
      steps: [
        ["Hupitisha historia na maadili", "Faida ya kwanza", "B1"],
        ["Hufundisha watoto", "Faida ya pili", "A1"],
      ],
    }),
    q1(
      "k11a-utamaduni-13",
      "standard",
      "Nyimbo za jadi hutumiwa katika:",
      mcq(
        ["Heshima, kazi na mapumziko", "Shule tu", "Ofisi", "Miguu"],
        0,
      ),
      "Heshima, kazi na mapumziko",
      ["Nyimbo za jadi ni za heshima, kazi na mapumziko."],
    ),
    bq({
      key: "k11a-utamaduni-14",
      "difficulty": "standard",
      prompt: "Tambua tanzu: 'Nitakachokupa nikikuchukua utanikimbiza.'",
      answer: text(["vitendawili", "fumbo"]),
      finalAnswer: "Vitendawili",
      steps: [
        ["Hii ni fumbo", "Tambua", "B1"],
        ["Tanzu ni vitendawili", "Chagua", "A1"],
      ],
    }),

    bq({
      key: "k11a-utamaduni-16",
      difficulty: "standard",
      prompt: "Eleza mchango wa ngano katika jamii.",
      answer: text([
        "hufundisha maadili na tabia njema",
        "hufundisha maadili",
      ]),
      finalAnswer: "Ngano hufundisha maadili na tabia njema.",
      steps: [
        ["Ngano ni hadithi ya kufundisha", "Tambua", "B1"],
        ["Hufundisha maadili", "Eleza mchango", "A1"],
      ],
    }),
    q1(
      "k11a-utamaduni-17",
      "standard",
      "Fasihi simulizi za jadi ni:",
      mcq(
        [
          "Tanzu za fasihi zinazopitishwa kwa mdomo",
          "Maandishi ya kisasa",
          "Shairi la kisasa",
          "Barua",
        ],
        0,
      ),
      "Tanzu za fasihi zinazopitishwa kwa mdomo",
      ["Fasihi simulizi hupitishwa kwa mdomo."],
    ),
    bq({
      key: "k11a-utamaduni-18",
      difficulty: "standard",
      prompt: "Tofautisha ngano na vitendawili.",
      answer: text([
        "ngano ni hadithi; vitendawili ni mafumbo",
        "ngano ni hadithi ya kufundisha; vitendawili ni mafumbo",
      ]),
      finalAnswer:
        "Ngano ni hadithi ya kufundisha; vitendawili ni mafumbo yanayohitaji akilia.",
      steps: [
        ["Ngano ni hadithi", "Eleza", "B1"],
        ["Vitendawili ni mafumbo", "Eleza", "A1"],
      ],
    }),

    bq({
      key: "k11a-utamaduni-20",
      difficulty: "standard",
      prompt: "Eleza dhima ya tamthilia za jadi.",
      answer: text([
        "hufundisha historia na maadili",
        "hufundisha historia",
      ]),
      finalAnswer: "Tamthilia za jadi hufundisha historia na maadili.",
      steps: [
        ["Tamthilia za jadi ni maigizo", "Tambua", "B1"],
        ["Hufundisha historia na maadili", "Eleza dhima", "A1"],
      ],
    }),
    q1(
      "k11a-utamaduni-21",
      "standard",
      "Utamaduni ni:",
      mcq(
        ["Lugha tu", "Njia za maisha za jamii", "Sanaa tu", "Historia tu"],
        1,
      ),
      "Njia za maisha za jamii",
      ["Utamaduni ni njia za maisha za jamii."],
    ),


    bq({
      key: "k11a-utamaduni-24",
      difficulty: "advanced",
      prompt:
        "Changanua faida ya ngano: 'Ngano ya Sungura na Mbwa.' Ngano hufundisha nini?",
      answer: text([
        "maadili na tabia njema",
        "maadili",
      ]),
      finalAnswer: "Ngano hufundisha maadili na tabia njema.",
      steps: [
        ["Ngano ni hadithi ya kufundisha", "Tambua", "B1"],
        ["Hufundisha maadili", "Eleza", "A1"],
      ],
    }),
    q1(
      "k11a-utamaduni-25",
      "advanced",
      "Kwa nini ni muhimu kulinda fasihi ya jadi?",
      text([
        "kwa sababu ni sehemu ya utamaduni na hupitisha historia",
        "kwa sababu ni sehemu ya utamaduni",
      ]),
      "kwa sababu ni sehemu ya utamaduni",
      ["Fasihi ya jadi ni sehemu ya utamaduni."],
    ),
    bq({
      key: "k11a-utamaduni-26",
      difficulty: "advanced",
      prompt:
        "Linganisha ngano na tamthilia za jadi kwa vipengele viwili.",
      answer: text([
        "ngano ni hadithi; tamthilia ni maigizo",
        "ngano ni hadithi ya kufundisha; tamthilia ni maigizo ya kitamaduni",
      ]),
      finalAnswer:
        "Ngano ni hadithi ya kufundisha; tamthilia ni maigizo ya kitamaduni.",
      steps: [
        ["Ngano ni hadithi", "Eleza", "M1"],
        ["Tamthilia ni maigizo", "Eleza", "A1"],
      ],
    }),
    q1(
      "k11a-utamaduni-27",
      "advanced",
      "Vitendawili husaidia:",
      mcq(
        [
          "Kufikiri na kufurahi",
          "Kusoma",
          "Kuandika",
          "Kucheza",
        ],
        0,
      ),
      "Kufikiri na kufurahi",
      ["Vitendawili hufunza fikra na hufurahisha."],
    ),
    bq({
      key: "k11a-utamaduni-28",
      difficulty: "advanced",
      prompt:
        "Tathmini mchango wa fasihi ya jadi katika malezi ya jamii.",
      answer: text([
        "fasihi ya jadi hufundisha maadili na tabia njema",
        "fasihi ya jadi hufundisha",
      ]),
      finalAnswer:
        "Fasihi ya jadi hufundisha maadili na tabia njema kwa vizazi.",
      steps: [
        ["Fasihi ya jadi ni ya kufundisha", "Tambua", "B1"],
        ["Hufundisha maadili", "Eleza", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

const kisasa = makeConcept({
  slug: "k11a-kisasa",
  title: "Mawasiliano ya kisasa",
  summary:
    "Mawasiliano ya kisasa hutumia mitandao ya kijamii, simu na wavuti. Jifunze lugha ya mitandaoni, faida na changamoto za mawasiliano ya kidijitali.",
  lesson: {
    objectives: [
      "Kueleza maana ya mawasiliano ya kisasa",
      "Tambua lugha ya mitandaoni na alama za mkato",
      "Eleza faida na changamoto za mawasiliano ya kidijitali",
    ],
    explanation: [
      "Mawasiliano ya kisasa hutumia teknolojia — simu, wavuti na mitandao ya kijamii — kuwasiliana na watu. Mitandao ya kijamii ni WhatsApp, Facebook, TikTok na Instagram; hutumika kwa mawasiliano ya haraka na shirikiano.",
      "Lugha ya mitandaoni (netspeak) hutumia maneno mafupi na alama za mkato kama u, :-), @ na &. Mchanganyiko wa lugha (code-switching) hutokea unapochanganya Kiswahili na Kiingereza. Hizi ni za kawaida mtandaoni lakini si za rasmi.",
      "Faida za mawasiliano ya kisasa ni: haraka, rahisi, ya kufikia watu wengi, na ya kushiriki taarifa. Changamoto ni: utapeli, uzembe, uraia wa kidijitali mbaya, na kutenganishwa na ukweli.",
      "Uraia wa kidijitali ni haki na wajibu mtandaoni — heshima kwa wengine, usalama wa taarifa binafsi, na kuepuka utapeli. Lugha ya mtandaoni inapaswa kuwa na heshima hata katika mitandao ya kijamii.",
    ],
    keyFacts: [
      {
        title: "Mitandao ya kijamii",
        statement: "Jukwaa la mawasiliano mtandaoni — WhatsApp, Facebook.",
      },
      {
        title: "Netspeak",
        statement: "Lugha fupi ya mtandaoni — maneno mafupi na alama.",
      },
      {
        title: "Mchanganyiko wa lugha",
        statement: "Kutumia lugha mbili — Kiswahili na Kiingereza.",
      },
      {
        title: "Uraia wa kidijitali",
        statement: "Haki na wajibu mtandaoni.",
      },
    ],
    workedExample: {
      problem:
        "Tambua lugha: 'u ok? :-)'",
      diagram: mtandaoTable,
      steps: [
        "Hii ni netspeak — maneno mafupi na alama.",
        "'u' ni ufupisho wa 'wewe'; ':-)' ni tabasamu.",
      ],
      answer: "Netspeak",
    },
    commonMistakes: [
      "Kuchanganya netspeak na lugha rasmi",
      "Kusahau heshima mtandaoni",
      "Kutotambua changamoto za mitandao",
      "Kuchanganya mchanganyiko wa lugha na makosa",
    ],
    realLifeLink:
      "Mitandao ya kijamii hutumika kwa kazi, elimu na mawasiliano ya kila siku.",
    diagrams: [mtandaoTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Mawasiliano ya kisasa",
      statement: "Mawasiliano yanayotumia teknolojia — simu, wavuti, mitandao.",
    },
    {
      kind: "definition",
      title: "Netspeak",
      statement: "Lugha fupi ya mtandaoni yenye maneno mafupi na alama.",
    },
    {
      kind: "principle",
      title: "Uraia wa kidijitali",
      statement: "Heshima na usalama mtandaoni ni lazima.",
    },
  ],
  questions: [
    q1(
      "k11a-kisasa-01",
      "foundation",
      "Mawasiliano ya kisasa hutumia:",
      mcq(
        ["Simu, wavuti na mitandao", "Barua", "Simu pekee", "Nyumbani"],
        0,
      ),
      "Simu, wavuti na mitandao",
      ["Mawasiliano ya kisasa hutumia teknolojia."],
    ),
    q1(
      "k11a-kisasa-02",
      "foundation",
      "Mitandao ya kijamii ni:",
      mcq(
        [
          "WhatsApp, Facebook, TikTok",
          "Barua, simu, wavuti",
          "Shule, ofisi, nyumbani",
          "Simu, barua, mitandao",
        ],
        0,
      ),
      "WhatsApp, Facebook, TikTok",
      ["Mitandao ya kijamii ni jukwaa la mawasiliano."],
    ),
    q1(
      "k11a-kisasa-03",
      "foundation",
      "Netspeak ni:",
      mcq(
        [
          "Lugha rasmi",
          "Lugha fupi ya mtandaoni",
          "Lugha ya kisasa",
          "Lugha ya zamani",
        ],
        1,
      ),
      "Lugha fupi ya mtandaoni",
      ["Netspeak ni lugha ya mtandaoni."],
    ),
    q1(
      "k11a-kisasa-04",
      "foundation",
      "Mchanganyiko wa lugha ni:",
      mcq(
        [
          "Kutumia lugha mbili",
          "Lugha moja",
          "Lugha ya zamani",
          "Lugha ya kisasa",
        ],
        0,
      ),
      "Kutumia lugha mbili",
      ["Mchanganyiko ni kutumia lugha mbili."],
    ),
    q1(
      "k11a-kisasa-05",
      "foundation",
      "Uraia wa kidijitali ni:",
      mcq(
        [
          "Haki na wajibu mtandaoni",
          "Simu",
          "Wavuti",
          "Mitandao",
        ],
        0,
      ),
      "Haki na wajibu mtandaoni",
      ["Uraia wa kidijitali ni haki na wajibu mtandaoni."],
    ),
    q1(
      "k11a-kisasa-06",
      "foundation",
      "Alama ya mkato mtandaoni ni:",
      mcq(["u", "@", "&", ":-)"], 0),
      "u",
      ["'u' ni ufupisho wa 'wewe'."],
    ),
    q1(
      "k11a-kisasa-07",
      "foundation",
      "Faida ya mawasiliano ya kisasa ni:",
      mcq(
        [
          "Haraka na rahisi",
          "Polepole",
          "Gumu",
          "Ghali",
        ],
        0,
      ),
      "Haraka na rahisi",
      ["Mawasiliano ya kisasa ni ya haraka."],
    ),
    q1(
      "k11a-kisasa-08",
      "foundation",
      "Changamoto ya mawasiliano ya kisasa ni:",
      mcq(
        [
          "Utapeli na uzembe",
          "Haraka",
          "Rahisi",
          "Bure",
        ],
        0,
      ),
      "Utapeli na uzembe",
      ["Utapeli ni changamoto ya mtandaoni."],
    ),
    q1(
      "k11a-kisasa-09",
      "foundation",
      "Mawasiliano ya kisasa hutumiwa kwa:",
      mcq(
        ["Kazi, elimu na mawasiliano", "Shuleni tu", "Ofisini tu", "Nyumbani tu"],
        0,
      ),
      "Kazi, elimu na mawasiliano",
      ["Mawasiliano ya kisasa hutumiwa kwa kazi na elimu."],
    ),
    bq({
      key: "k11a-kisasa-10",
      difficulty: "standard",
      prompt: "Taja mitandao mitatu ya kijamii.",
      answer: text([
        "WhatsApp, Facebook, TikTok",
        "WhatsApp, Facebook na TikTok",
        "Instagram, TikTok, WhatsApp",
      ]),
      finalAnswer: "WhatsApp, Facebook na TikTok",
      steps: [
        ["WhatsApp", "Mtandao", "A1"],
        ["Facebook", "Mtandao", "A1"],
        ["TikTok", "Mtandao", "A1"],
      ],
    }),

    bq({
      key: "k11a-kisasa-12",
      difficulty: "standard",
      prompt: "Eleza faida mbili za mawasiliano ya kisasa.",
      answer: text([
        "haraka na rahisi; kufikia watu wengi",
        "haraka na rahisi",
      ]),
      finalAnswer:
        "Mawasiliano ya kisasa ni ya haraka, rahisi na kufikia watu wengi.",
      steps: [
        ["Haraka na rahisi", "Faida", "B1"],
        ["Kufikia watu wengi", "Faida", "A1"],
      ],
    }),
    q1(
      "k11a-kisasa-13",
      "standard",
      "Mchanganyiko wa lugha hutokea unapochanganya:",
      mcq(
        ["Lugha mbili", "Lugha moja", "Lugha ya zamani", "Lugha ya kisasa"],
        0,
      ),
      "Lugha mbili",
      ["Mchanganyiko ni kutumia lugha mbili."],
    ),
    bq({
      key: "k11a-kisasa-14",
      difficulty: "standard",
      prompt: "Eleza changamoto mbili za mawasiliano ya kisasa.",
      answer: text([
        "utapeli na uzembe",
        "utapeli na kutenganishwa na ukweli",
      ]),
      finalAnswer:
        "Changamoto ni utapeli, uzembe na kutenganishwa na ukweli.",
      steps: [
        ["Utapeli", "Changamoto", "B1"],
        ["Uzembe", "Changamoto", "A1"],
      ],
    }),

    bq({
      key: "k11a-kisasa-16",
      difficulty: "standard",
      prompt: "Tofautisha netspeak na lugha rasmi.",
      answer: text([
        "netspeak ni fupi ya mtandaoni; lugha rasmi ni ya heshima",
        "netspeak ni ya mtandaoni; rasmi ni ya heshima",
      ]),
      finalAnswer:
        "Netspeak ni fupi ya mtandaoni; lugha rasmi ni ya heshima.",
      steps: [
        ["Netspeak ni ya mtandaoni", "Eleza", "B1"],
        ["Rasmi ni ya heshima", "Eleza", "A1"],
      ],
    }),

    bq({
      key: "k11a-kisasa-18",
      difficulty: "standard",
      prompt: "Tambua lugha: 'u ok? :-)'",
      answer: text(["netspeak", "lugha ya mtandaoni"]),
      finalAnswer: "Netspeak",
      steps: [
        ["Hii ni netspeak", "Tambua", "B1"],
        ["Maneno mafupi na alama", "Eleza", "A1"],
      ],
    }),

    bq({
      key: "k11a-kisasa-20",
      difficulty: "standard",
      prompt: "Eleza jukumu la uraia wa kidijitali.",
      answer: text([
        "heshima kwa wengine na usalama wa taarifa",
        "heshima na usalama",
      ]),
      finalAnswer:
        "Uraia wa kidijitali ni heshima kwa wengine na usalama wa taarifa.",
      steps: [
        ["Heshima kwa wengine", "Jukumu", "B1"],
        ["Usalama wa taarifa", "Jukumu", "A1"],
      ],
    }),
    q1(
      "k11a-kisasa-21",
      "standard",
      "Changamoto ya mawasiliano ya kisasa ni:",
      mcq(
        [
          "Utapeli na uzembe",
          "Haraka",
          "Rahisi",
          "Bure",
        ],
        0,
      ),
      "Utapeli na uzembe",
      ["Utapeli ni changamoto."],
    ),
    bq({
      key: "k11a-kisasa-22",
      difficulty: "standard",
      prompt: "Tambua mifano ya netspeak.",
      answer: text(["u, :-), lol, brb"]),
      finalAnswer: "u, :-), lol, brb",
      steps: [
        ["u", "Mfano wa netspeak", "A1"],
        [":-), lol", "Mifano mingine", "A1"],
      ],
      notes: ["Netspeak hutumia maneno mafupi na alama."],
    }),
    q1(
      "k11a-kisasa-23",
      "standard",
      "Mawasiliano ya kisasa hutumiwa kwa:",
      mcq(
        ["Kazi, elimu na mawasiliano", "Shuleni tu", "Ofisini tu", "Nyumbani tu"],
        0,
      ),
      "Kazi, elimu na mawasiliano",
      ["Mawasiliano ya kisasa hutumiwa kwa kazi na elimu."],
    ),
    bq({
      key: "k11a-kisasa-24",
      difficulty: "advanced",
      prompt:
        "Changanua faida na changamoto za mawasiliano ya kisasa.",
      answer: text([
        "faida: haraka na rahisi; changamoto: utapeli na uzembe",
        "faida: haraka; changamoto: utapeli",
      ]),
      finalAnswer:
        "Faida ni haraka na rahisi; changamoto ni utapeli na uzembe.",
      steps: [
        ["Faida: haraka", "Tambua", "M1"],
        ["Changamoto: utapeli", "Tambua", "A1"],
      ],
    }),
    q1(
      "k11a-kisasa-25",
      "advanced",
      "Kwa nini ni muhimu kuwa na heshima mtandaoni?",
      text([
        "kwa sababu heshima ni uraia wa kidijitali",
        "kwa sababu ni wajibu",
      ]),
      "kwa sababu heshima ni uraia wa kidijitali",
      ["Heshima ni uraia wa kidijitali."],
    ),
    bq({
      key: "k11a-kisasa-26",
      difficulty: "advanced",
      prompt:
        "Linganisha netspeak na lugha rasmi kwa sifa mbili.",
      answer: text([
        "netspeak ni ya mtandaoni; rasmi ni ya heshima",
        "netspeak ni fupi; rasmi ni kamili",
      ]),
      finalAnswer:
        "Netspeak ni ya mtandaoni na fupi; lugha rasmi ni ya heshima na kamili.",
      steps: [
        ["Netspeak ni ya mtandaoni", "Eleza", "M1"],
        ["Rasmi ni ya heshima", "Eleza", "A1"],
      ],
    }),
    q1(
      "k11a-kisasa-27",
      "advanced",
      "Mawasiliano ya kisasa yanafanya nini kwa elimu?",
      mcq(
        [
          "Hufanikisha elimu",
          "Hulema",
          "Huzuia",
          "Haitoi",
        ],
        0,
      ),
      "Hufanikisha elimu",
      ["Mawasiliano ya kisasa husaidia elimu."],
    ),
    bq({
      key: "k11a-kisasa-28",
      difficulty: "advanced",
      prompt:
        "Tathmini mchango wa mitandao ya kijamii katika jamii.",
      answer: text([
        "mitandao husaidia mawasiliano na shirika; pia yana changamoto",
        "mitandao husaidia mawasiliano",
      ]),
      finalAnswer:
        "Mitandao ya kijamii husaidia mawasiliano na shirika lakini yana changamoto.",
      steps: [
        ["Mitandao husaidia mawasiliano", "Mchango", "B1"],
        ["Yana changamoto", "Ongeza", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kiswahili11ExpandA: StrandSeed = {
  slug: "fasihi-sarufi-utamaduni",
  title: "Fasihi, Sarufi na Utamaduni",
  subStrands: [
    {
      slug: "fasihi-kifani",
      title: "Fasihi za Kifani",
      description:
        "Uchambuzi wa riwaya na tamthilia; vipengele vyake na mchango wake.",
      concepts: [riwaya, tamthilia],
    },
    {
      slug: "sarufi-nyongeza",
      title: "Sarufi — Ngeli na Kauli",
      description:
        "Ngeli za nomino na kauli za vitenzi; upatanisho wa viambishi.",
      concepts: [ngeli, kauli],
    },
    {
      slug: "utamaduni-na-mawasiliano",
      title: "Utamaduni na Mawasiliano ya Kisasa",
      description:
        "Fasihi simulizi za jadi na mawasiliano ya kidijitali.",
      concepts: [utamaduni, kisasa],
    },
  ],
};
