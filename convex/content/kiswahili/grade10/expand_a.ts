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

/* KICD Kiswahili Gredi 10 — expansion strand.
 * Inashughulikia mada MPYA zisizojitokeza kwenye nyuzi nne zilizopo:
 * uchambuzi wa tamthilia, uchambuzi wa hadithi, barua rasmi na za
 * kiofisi, na alama za uakifishaji na umbo la herufi.
 * Funguo za maswali zinaanza na "k10a-" ili ziwe za kipekee kabisa. */

/* ------------------------------------------------------------------ */
/* Sehemu za pamoja                                                   */
/* ------------------------------------------------------------------ */

const muundoTamthilia = flow(
  "Mpangilio wa matukio katika tamthilia",
  [
    [
      "Utangulizi",
      "Mhusika anatarajiwa, mandhari huanzishwa na mtiririko wa matukio huanza.",
      "people",
    ],
    [
      "Msukumo wa ploti",
      "Matukio yanaunda mgogoro unaosukuma hadithi mbele.",
      "cog",
    ],
    [
      "Kilele cha ploti",
      "Mgogoro unaelekea kileleni; wahusika hukabiliana na matatizo makubwa.",
      "warning",
    ],
    [
      "Kusuluhishwa",
      "Matatizo husuluhishwa na hitimisho hutolewa kwa hadhira.",
      "check",
    ],
  ],
  { caption: "Tamthilia huendelea kwa mpangilio huu." },
);

const tamthiliaVsRiwaya = table(
  ["Kipengele", "Tamthilia", "Riwaya"],
  [
    ["Njia ya kutolea", "Uigizaji mbele ya hadhira", "Kusomwa kimya"],
    ["Lugha", "Mazungumzo na vitendo", "Maelezo na mazungumzo"],
    ["Urefu", "Muda mfupi wa tamthilia", "Kazi ndefu"],
    ["Vipengele", "Matukio, wahusika, mandhari", "Sura, ploti, mandhari"],
  ],
  "Tofauti kati ya tamthilia na riwaya",
);

const hadithiMfano = passage(
  "prose",
  [
    "Alikuwa na wakati wa zamani kijiji kilichokuwa kando ya mto. Kijiji hicho kilikuwa na wakazi wachache lakini wenye amani. Kila jioni, kijana mjomba wa kijiji huweza kusimulia hadithi kwa wajukuu akiwatia kando hadithi za zamani.",
    "Siku moja, kijana yule alisimulia hadithi ya tembo aliyekuwa amekutana naye msituni. Alieleza kuwa tembo alikuwa ameumia mguu wake. Baada ya kusikia hadithi hiyo, mzee mlemavu aliamua kwenda msituni kuangalia tembo. Alipofika, alikuta tembo amelala chini mguuni. Alimsaidia tembo kupumzika na kumtoa mguuni. Tembo akamshukuru kwa heshima na kumwambia kuwa atalirejea pale pale akipata nafaka.",
    "Baada ya siku chache, tembo hakurudi kwa sababu ya ukame uliozuka. Mzee alilalamika lakini akajua kuwa amefanya mema hata bila malipo. Hadithi hiyo ilihimiza watu wa kijiji kujali wanyama na kuondoa ugomvi kati yao.",
  ],
  { title: "Hadithi ya tembo na mzee", caption: "Kifungu kifupi cha uchambuzi." },
);

const muundoHadithi = flow(
  "Muundo wa hadithi",
  [
    ["Utangulizi", "Kuanzisha mandhari, wakati na wahusika", "people"],
    ["Matukio", "Mfululizo wa mambo yanayotokea", "layers"],
    ["Kilele", "Tukio kuu au shindanio la mawazo", "warning"],
    ["Hitimisho", "Ufunguo wa matukio na maadili", "check"],
  ],
  { caption: "Hadithi huwa na mpangilio huu." },
);

const baruaRasmiMfano = passage(
  "letter",
  [
    "Anwani: Mkurugenzi, Chuo Kikuu cha Nairobi",
    "P.O. Box 12345, Nairobi",
    "Tarehe: 12 Machi 2026",
    "Kuhusu: Kuomba kujiandikisha chuo kikuu",
    "Ndugu Mkurugenzi",
    "Nimerejea baada ya kuhitimu kidato cha pili mwaka 2025. Nimekamilisha masomo yangu ya sekondari na nimependa kujiandikisha chuo kikuu cha Nairobi kwa shahada ya Sanaa ya Lugha.",
    "Nimeambatanisha vyeti vyangu na hati ya kusajiliwa kwa mtihani. Nadhani kozi hii itanikusaidia kufikia malengo yangu ya kufundisha Kiswahili sanifu.",
    "Nakutakia mafanikio katika kazi zako.",
    "Yako kwa heshima,",
    "Amina Otieno",
    "S.L. 456789",
  ],
  { title: "Mfano wa barua rasmi ya maombi" },
);

const alamaJedwali = table(
  ["Alama", "Jina", "Kazi"],
  [
    [".", "Nukta", "Mwisho wa sentensi kamili"],
    [",", "Koma", "Kupumzisha au kutenganisha"],
    ["?", "Swali", "Mwishoni mwa swali"],
    ["!", "Mshangao", "Mwishoni mwa mshangao"],
    [":", "Nukta mawili", "Orodha au maelezo yanayofuata"],
    [";", "Nukta wakuu", "Kutenganisha sentensi zinazofungamana"],
    ["\" \"", "Alama za nukuu", "Maneno yaliyosemwa"],
    ["'", "Alama ya herufi", "Ufupisho au umiliki"],
  ],
  "Alama kuu za uakifishaji",
);

/* ------------------------------------------------------------------ */
/* 1. Tamthilia                                                       */
/* ------------------------------------------------------------------ */

const tamthilia = makeConcept({
  slug: "k10a-tamthilia",
  title: "Uchambuzi wa tamthilia",
  summary:
    "Tamthilia ni kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira. Jifunze vipengele vyake na jinsi vya kuvichambua.",
  lesson: {
    objectives: [
      "Kueleza maana ya tamthilia na vipengele vyake",
      "Kutofautisha tamthilia na riwaya",
      "Kuchambua tamthilia kwa ploti, wahusika, mandhari, mtindo na dhamira",
    ],
    explanation: [
      "Tamthilia ni kazi ya sanaa ya lugha inayosimuliwa kwa uigizaji mbele ya hadhira. Hutengenezwa kwa mazungumzo na vitendo vya wahusika. Tofauti na riwaya inayosomwa kimya, tamthilia huonekana na kusikika, kwa hiyo hutumia sauti, ishara za mwili na mandhari halisi au za kubuni.",
      "Vipengele vikuu vya tamthilia ni ploti (mpangilio wa matukio unaosukuma hadithi), wahusika (watu wanaosimuliwa), mandhari (mahali na wakati), mtindo (lugha na mbinu za uandishi) na dhamira (ujumbe au lengo la mwandishi). Tamthilia hugawanywa katika matukio, na kila tukio lina sehemu zake za mazungumzo na vitendo.",
      "Mazungumzo ya wahusika huwekwa kati ya mistari katika maandishi ya tamthilia, na maelezo ya mandhari au ishara za mwili huwekwa ndani ya mabano. Ploti ya tamthilia huendelea kwa mpangilio: utangulizi, msukumo wa ploti, kilele na kusuluhishwa. Kilele ndicho mahali ambapo mgogoro hukamilika.",
      "Kuchambua tamthilia kunamaanisha kutathmini vipengele hivi na kuhusisha na ujumbe. Mhusika moi humuongoza ploti, hunyanyasa au kumsaidia mhusika mwingine, na tabia zake huonekana kupitia maneno na matendo yake. Mandhari husaidia kufahamu matukio kwa wakati na mahali.",
    ],
    keyFacts: [
      {
        title: "Tamthilia",
        statement:
          "Kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira.",
      },
      {
        title: "Ploti",
        statement:
          "Mpangilio wa matukio unaosukuma hadithi na kuleta mwelekeo.",
      },
      {
        title: "Wahusika",
        statement: "Watu wanaosimuliwa katika tamthilia na kuendesha matukio.",
      },
      {
        title: "Dhamira",
        statement: "Ujumbe au lengo la mwandishi unaodhihirika kupitia matukio.",
      },
    ],
    workedExample: {
      problem:
        "Changanua vipengele vya tamthilia: 'Darasani wakati wa mapumziko, wanafunzi wanacheka na kucheza. Mwalimu anaingia na Analilia. Wanafunzi hukaa kimya.' Tamthilia ina matukio gani?",
      diagram: muundoTamthilia,
      steps: [
        "Tamthilia ina matukio ya wanafunzi kufurahia, mwalimu kuingia na nidhamu kuingia",
        "Wahusika ni mwalimu na wanafunzi; mhusika wa pili ni mamlaka",
        "Mandhari ni darasani wakati wa mapumziko; mtindo ni mazungumzo mafupi",
        "Dhamira ni heshima kwa mamlaka na nidhamu",
      ],
      answer:
        "Tamthilia ina matukio ya furaha, msukumo wa nidhamu, wahusika wa mwalimu na wanafunzi, na dhamira ya heshima.",
    },
    commonMistakes: [
      "Kuchanganya tamthilia na riwaya kwa sababu zote ni fasihi andishi",
      "Kusimulia hadithi nzima badala ya kuchambua vipengele vilivyoulizwa",
      "Kutozingatia vitendo na ishara za mwili za wahusika",
      "Kusahau kuhusisha vipengele na dhamira ya tamthilia",
    ],
    realLifeLink:
      "Tamthilia za shule, tamthilia za televisheni na tamthilia za stegeni hufundisha maadili na kukabiliana na matatizo ya jamii.",
    diagrams: [tamthiliaVsRiwaya, muundoTamthilia],
  },
  principles: [
    {
      kind: "definition",
      title: "Tamthilia",
      statement:
        "Tamthilia ni kazi ya fasihi inayosimuliwa kwa uigizaji mbele ya hadhira.",
    },
    {
      kind: "convention",
      title: "Uchambuzi wa tamthilia",
      statement:
        "Uchambuzi unahusu vipengele kama ploti, wahusika, mandhari, mtindo na dhamira.",
    },
  ],
  questions: [
    q1(
      "k10a-tamthilia-01",
      "foundation",
      "Tamthilia ni kazi gani ya fasihi?",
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
      "k10a-tamthilia-02",
      "foundation",
      "Vipengele vikuu vya tamthilia ni:",
      text([
        "ploti, wahusika, mandhari, mtindo na dhamira",
        "wahusika, ploti, mandhari na mtindo",
        "matukio, wahusika, mandhari na dhamira",
      ]),
      "ploti, wahusika, mandhari, mtindo na dhamira",
      ["Tamthilia ina vipengele hivi vitano."],
    ),
    q1(
      "k10a-tamthilia-03",
      "foundation",
      "Nani huitwa mhusika katika tamthilia?",
      text([
        "mtu anayeshiriki katika matukio",
        "mtu anayesimuliwa",
        "mtu anayesimulia hadithi",
      ]),
      "mtu anayeshiriki katika matukio",
      ["Mhusika ni mhusika wa tamthilia."],
    ),
    q1(
      "k10a-tamthilia-04",
      "foundation",
      "Mandhari ya tamthilia huelezea nini?",
      mcq(
        [
          "Mahali na wakati",
          "Wahusika na matukio",
          "Dhamira na ujumbe",
          "Lugha na sauti",
        ],
        0,
      ),
      "Mahali na wakati",
      ["Mandhari ni mahali na wakati ya matukio."],
    ),
    q1(
      "k10a-tamthilia-05",
      "foundation",
      "Matukio ni nini katika tamthilia?",
      mcq(
        [
          "Maneno ya wahusika",
          "Sehemu au vipindi vya tamthilia vinavyoendelea kwa mpangilio",
          "Majina ya wahusika",
          "Maelezo ya mandhari",
        ],
        1,
      ),
      "Sehemu au vipindi vya tamthilia vinavyoendelea kwa mpangilio",
      ["Tamthilia hugawanywa katika matukio."],
    ),
    bq({
      key: "k10a-tamthilia-06",
      difficulty: "foundation",
      prompt: "Taja vipengele viwili vya tamthilia.",
      answer: text(["wahusika", "ploti", "mandhari", "mtindo", "dhamira"]),
      finalAnswer: "Wahusika na ploti (au mandhari, mtindo, dhamira)",
      steps: [
        ["Wahusika, ploti, mandhari, mtindo na dhamira ni vipengele", "Tambua vipengele vya tamthilia", "B1"],
        ["Jibu lolote mawili sahihi", "Toa vipengele viwili", "A1"],
      ],
      notes: ["Kubaliana na vipengele vitano vilivyopo."],
    }),
    q1(
      "k10a-tamthilia-07",
      "foundation",
      "Dhamira ya tamthilia ni nini?",
      text(["ujumbe au lengo la mwandishi", "jumla ya wahusika", "mpangilio wa matukio"]),
      "ujumbe au lengo la mwandishi",
      ["Dhamira ni ujumbe unaotokana na tamthilia."],
    ),
    q1(
      "k10a-tamthilia-08",
      "foundation",
      "Tofauti kuu kati ya tamthilia na riwaya ni:",
      mcq(
        [
          "Tamthilia ni ndefu zaidi ya riwaya",
          "Tamthilia huigizwa mbele ya hadhira ilhali riwaya husomwa kimya",
          "Riwaya haina wahusika",
          "Tamthilia haina ploti",
        ],
        1,
      ),
      "Tamthilia huigizwa mbele ya hadhira ilhali riwaya husomwa kimya",
      ["Tamthilia ni ya uigizaji; riwaya ni ya kusomwa."],
    ),
    bq({
      key: "k10a-tamthilia-09",
      difficulty: "foundation",
      prompt: "Tofautisha tamthilia na riwaya kwa sifa moja.",
      answer: text([
        "tamthilia huigizwa; riwaya husomwa",
        "tamthilia ni ya uigizaji; riwaya ni ya kusomwa",
      ]),
      finalAnswer: "Tamthilia huigizwa mbele ya hadhira; riwaya husomwa kimya.",
      steps: [
        ["Tamthilia huigizwa; riwaya husomwa", "Eleza tofauti kuu", "A1"],
        ["Tofauti ni njia ya kutolea hadithi", "Toa sababu", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-10",
      "foundation",
      "Mtindo wa tamthilia unahusu nini?",
      text(["lugha na mbinu za uandishi", "sauti na kitendo pekee", "watu wanaohudhuria"]),
      "lugha na mbinu za uandishi",
      ["Mtindo ni lugha na mbinu za uandishi."],
    ),
    bq({
      key: "k10a-tamthilia-11",
      difficulty: "foundation",
      prompt: "Eleza maana ya ploti katika tamthilia.",
      answer: text([
        "mpangilio wa matukio",
        "mfululizo wa matukio",
        "mpangilio wa matukio unaosukuma hadithi",
      ]),
      finalAnswer: "Ploti ni mpangilio wa matukio unaosukuma hadithi.",
      steps: [
        ["Ploti ni mpangilio wa matukio", "Eleza maana ya ploti", "B1"],
        ["Ploti husukuma hadithi", "Ongeza maelezo", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-12",
      "foundation",
      "Wahusika wa tamthilia huwasiliana kwa njia gani?",
      mcq(
        [
          "Kwa barua",
          "Kwa mazungumzo na vitendo",
          "Kwa picha",
          "Kwa nyimbo",
        ],
        1,
      ),
      "Kwa mazungumzo na vitendo",
      ["Wahusika huwasiliana kwa mazungumzo na vitendo."],
    ),
    bq({
      key: "k10a-tamthilia-13",
      difficulty: "standard",
      prompt: "Taja na eleza vipengele vitatu vya tamthilia.",
      answer: text([
        "ploti, wahusika, mandhari",
        "ploti, wahusika, mtindo",
        "wahusika, mandhari, dhamira",
        "ploti, mandhari, dhamira",
      ]),
      finalAnswer: "Ploti, wahusika na mandhari (kivumishi kingine pia sahihi)",
      steps: [
        ["Ploti ni mpangilio wa matukio", "Taja ploti", "A1"],
        ["Wahusika ni watu wanaosimuliwa", "Taja wahusika", "A1"],
        ["Mandhari ni mahali na wakati", "Taja mandhari", "A1"],
      ],
      notes: ["Vipengele vingine ni mtindo na dhamira."],
    }),
    bq({
      key: "k10a-tamthilia-14",
      difficulty: "standard",
      prompt: "Kwa nini tamthilia hutoa fursa ya kujifunza maadili?",
      answer: text([
        "kwa sababu huonyesha matendo na matokeo yake",
        "kwa sababu wahusika huonyesha tabia na matokeo",
      ]),
      finalAnswer: "Kwa sababu huonyesha matendo ya wahusika na matokeo yake.",
      steps: [
        ["Tamthilia huonyesha matendo ya wahusika", "Tambua lengo la tamthilia", "B1"],
        ["Matokeo ya matendo hufundisha maadili", "Eleza mchango", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-15",
      "standard",
      "Kwa kupitia kipande hiki cha tamthilia, nani ndiye anayeanzisha mazungumzo? 'Mzee Juma: Ndugu Watoto, tufanye kazi kwa bidii. Kijana: Asante, Mzee.'",
      text(["Mzee Juma", "mzee", "Mzee"]),
      "Mzee Juma",
      ["Mzee Juma ndiye anayezungumza kwanza."],
      passage(
        "dialogue",
        [
          "Mzee Juma: Ndugu Watoto, tufanye kazi kwa bidii.",
          "Kijana: Asante, Mzee.",
        ],
        { title: "Mazungumzo mafupi" },
      ),
    ),
    bq({
      key: "k10a-tamthilia-16",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya hadhira ya tamthilia na msomaji wa riwaya.",
      answer: text([
        "hadhira huona na kusikia; msomaji husoma kimya",
        "hadhira ya tamthilia inahudhuria; msomaji wa riwaya anasoma",
      ]),
      finalAnswer: "Hadhira huona na kusikia tamthilia; msomaji anasoma riwaya kimya.",
      steps: [
        ["Hadhira huona na kusikia", "Tambua hadhira", "B1"],
        ["Msomaji anasoma kimya", "Tambua msomaji", "B1"],
        ["Tofauti ni njia ya kupokea hadithi", "Toa tofauti", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-17",
      "standard",
      "Sehemu ya tamthilia inayohusu mpangilio wa matukio huitwa:",
      mcq(["Mandhari", "Ploti", "Mtindo", "Dhamira"], 1),
      "Ploti",
      ["Ploti ni mpangilio wa matukio."],
    ),
    bq({
      key: "k10a-tamthilia-18",
      difficulty: "standard",
      prompt: "Eleza jinsi vitendo na ishara za mwili hutumika katika tamthilia.",
      answer: text([
        "kuonyesha hisia na tabia",
        "kufafanua hali ya wahusika",
        "kuonyesha hisia na kufafanua tabia",
      ]),
      finalAnswer: "Vitendo na ishara za mwili huonyesha hisia na tabia za wahusika.",
      steps: [
        ["Vitendo na ishara huonyesha hisia", "Tambua kazi ya vitendo", "B1"],
        ["Hufafanua tabia ya mhusika", "Ongeza ufafanuzi", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-19",
      "standard",
      "Mazungumzo ya wahusika katika tamthilia huwekwa vipi kwenye maandishi?",
      text([
        "kati ya mistari",
        "kwa mistari mipya",
        "kila mhusika katika mstari wake",
        "kati ya alama za nukuu",
      ]),
      "kati ya mistari",
      ["Kila mhusika huzungumza kwenye mstari wake."],
    ),
    bq({
      key: "k10a-tamthilia-20",
      difficulty: "standard",
      prompt: "Taja sifa mbili za tamthilia.",
      answer: text(["huigizwa", "ina wahusika", "ina mazungumzo", "ina matukio"]),
      finalAnswer: "Huigizwa na ina mazungumzo (au matukio na wahusika)",
      steps: [
        ["Tamthilia huigizwa", "Sifa ya kwanza", "A1"],
        ["Ina mazungumzo na matukio", "Sifa ya pili", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-21",
      "standard",
      "Ujumbe wa tamthilia hupatikana vipi?",
      mcq(
        [
          "Katika kichwa tu",
          "Kwa kuchambua vipengele vyake",
          "Katika jina la tamthilia",
          "Katika hadhira",
        ],
        1,
      ),
      "Kwa kuchambua vipengele vyake",
      ["Ujumbe huonekana kupitia ploti, wahusika na dhamira."],
    ),
    bq({
      key: "k10a-tamthilia-22",
      difficulty: "standard",
      prompt:
        "Changanua tamthilia fupi: 'Ndugu Jamal, fanya kazi kwa bidii.' Bosi anasema, kisha wafanyakazi huanza kufanya kazi. Tamthilia ina dhamira gani?",
      answer: text(["heshima kwa mamlaka", "kazi kwa bidii", "nidhamu"]),
      finalAnswer: "Dhamira ni heshima kwa mamlaka na kufanya kazi kwa bidii.",
      steps: [
        ["Bosi anatoa amri ya kufanya kazi kwa bidii", "Tambua matukio", "B1"],
        ["Wafanyakazi huanza kufanya kazi", "Elewa matokeo", "M1"],
        ["Dhamira ni bidii na heshima", "Toa dhamira", "A1"],
      ],
    }),
    bq({
      key: "k10a-tamthilia-23",
      difficulty: "advanced",
      prompt:
        "Tofautisha mtindo wa riwaya na mtindo wa tamthilia kwa vipengele vitatu.",
      answer: text([
        "riwaya ina maelezo marefu; tamthilia ina mazungumzo na vitendo",
        "riwaya husomwa; tamthilia huigizwa",
        "riwaya ina sura; tamthilia ina matukio",
      ]),
      finalAnswer:
        "Riwaya hutumia maelezo marefu na kusomwa; tamthilia hutumia mazungumzo na vitendo na huigizwa.",
      steps: [
        ["Riwaya hutumia maelezo marefu", "Eleza mtindo wa riwaya", "A1"],
        ["Tamthilia hutumia mazungumzo na vitendo", "Eleza mtindo wa tamthilia", "A1"],
        ["Riwaya husomwa; tamthilia huigizwa", "Toa tofauti ya njia", "A1"],
      ],
    }),
    bq({
      key: "k10a-tamthilia-24",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa wahusika katika kuleta ujumbe wa tamthilia.",
      answer: text([
        "wahusika huendesha ploti na kuonyesha dhamira",
        "wahusika huonyesha tabia na matokeo ya matendo",
      ]),
      finalAnswer: "Wahusika huendesha ploti na kuonyesha dhamira kupitia tabia na matendo yao.",
      steps: [
        ["Wahusika huendesha ploti", "Tambua jukumu la wahusika", "B1"],
        ["Wahusika huonyesha dhamira", "Toa mchango wa tabia", "M1"],
        ["Matendo yao hufundisha hadhira", "Tathmini mchango", "A1"],
      ],
    }),
    q1(
      "k10a-tamthilia-25",
      "advanced",
      "Mhusika anayesimuliwa kufanya matendo mabaya katika tamthilia huitwa:",
      mcq(
        ["Mhusika mzuri",
          "Mhusika mbaya",
          "Mhusika wa pili",
          "Mhusika wa nyumbani"],
        1,
      ),
      "Mhusika mbaya",
      ["Mhusika mbaya hufanya matendo mabaya."],
    ),
    bq({
      key: "k10a-tamthilia-26",
      difficulty: "advanced",
      prompt: "Eleza jinsi tamthilia husaidia kukamilisha maadili ya jamii.",
      answer: text([
        "kwa kuonyesha matendo na matokeo yake",
        "kwa kufundisha kupitia wahusika",
      ]),
      finalAnswer: "Tamthilia husaidia kwa kuonyesha matendo na matokeo yake kwa hadhira.",
      steps: [
        ["Tamthilia huonyesha matendo", "Tambua njia ya kufundisha", "B1"],
        ["Matokeo ya matendo hufundisha", "Eleza mchango", "M1"],
        ["Hadhira hujifunza maadili", "Toa hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-tamthilia-27",
      difficulty: "advanced",
      prompt:
        "Changanua tamthilia: 'Ndugu Jamal, fanya kazi kwa bidii.' Bosi anasema, kisha wafanyakazi huanza kufanya kazi. Eleza ploti na dhamira.",
      answer: text(["ploti ni amri ya bosi", "dhamira ni bidii"]),
      finalAnswer: "Ploti ni amri ya bosi na matokeo yake; dhamira ni bidii.",
      steps: [
        ["Bosi anatoa amri", "Tambua ploti", "B1"],
        ["Wafanyakazi huanza kufanya kazi", "Elewa matokeo", "M1"],
        ["Dhamira ni bidii na heshima", "Toa dhamira", "A1"],
      ],
    }),
    bq({
      key: "k10a-tamthilia-28",
      difficulty: "advanced",
      prompt:
        "Kwa nini uchambuzi wa tamthilia unahitaji uelewa wa mandhari na vitendo badala ya maneno pekee?",
      answer: text([
        "kwa sababu tamthilia ni ya uigizaji",
        "kwa sababu vitendo na mandhari huonyesha dhamira",
      ]),
      finalAnswer: "Kwa sababu tamthilia ni ya uigizaji na vitendo na mandhari huonyesha dhamira.",
      steps: [
        ["Tamthilia ni ya uigizaji", "Tambua sifa ya tamthilia", "B1"],
        ["Vitendo na mandhari huonyesha dhamira", "Eleza", "M1"],
        ["Maneno pekee hayatoshi", "Toa hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-tamthilia-29",
      difficulty: "advanced",
      prompt: "Tathmini hoja: Tamthilia ni nyenzo bora zaidi ya kufundisha maadili kuliko riwaya.",
      answer: text([
        "tamthilia huonyesha matendo na matokeo yake",
        "riwaya pia hufundisha maadili",
      ]),
      finalAnswer: "Tamthilia ni bora zaidi kwa sababu huonyesha matendo na matokeo yake mbele ya hadhira.",
      steps: [
        ["Tamthilia huonyesha matendo", "Tambua ubora wa tamthilia", "B1"],
        ["Riwaya pia hufundisha", "Toa upande wa pili", "M1"],
        ["Tamthilia ina faida ya uigizaji", "Tathmini", "A1"],
      ],
    }),
    bq({
      key: "k10a-tamthilia-30",
      difficulty: "advanced",
      prompt: "Tamthilia huakisi utamaduni wa jamii kwa njia gani?",
      answer: text([
        "kwa kuonyesha tabia na maadili ya jamii",
        "kwa kuonyesha desturi na mila",
      ]),
      finalAnswer: "Tamthilia huakisi utamaduni kwa kuonyesha tabia na maadili ya jamii.",
      steps: [
        ["Tamthilia huonyesha tabia", "Tambua sifa ya utamaduni", "B1"],
        ["Tabia na maadili huakisi utamaduni", "Toa uhusiano", "M1"],
        ["Tamthilia ni kioo cha jamii", "Hitimisho", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Hadithi                                                        */
/* ------------------------------------------------------------------ */

const hadithi = makeConcept({
  slug: "k10a-hadithi",
  title: "Uchambuzi wa hadithi",
  summary:
    "Hadithi ni simulizi ya matukio yanayofundisha. Jifunze vipengele vyake na jinsi vya kuvichambua.",
  lesson: {
    objectives: [
      "Kueleza maana ya hadithi na vipengele vyake",
      "Kuchambua hadithi kwa msimulizi, hadhira, ploti, wahusika na maadili",
      "Kueleza mchango wa hadithi katika jamii",
    ],
    explanation: [
      "Hadithi ni simulizi ya matukio yanayotokea kwa wakati fulani, na inayolenga kufundisha au kufurahisha. Hadithi inaweza kuwa fupi au ndefu, na hupatikana katika fasihi simulizi na fasihi andishi. Vipengele vyake ni msimulizi, hadhira, ploti, wahusika, mandhari, maadili na mtindo.",
      "Msimulizi ni mtu anayesimulia hadithi. Hadhira ni watu wanaosikiliza au kusoma hadithi. Ploti ni mpangilio wa matukio unaosukuma hadithi. Wahusika ni watu wanaoshiriki katika matukio. Mandhari ni mahali na wakati. Maadili ni funzo au ujumbe unaotokana na hadithi.",
      "Hadithi huwa na muundo: utangulizi (kuanzisha mandhari na wahusika), matukio (mfululizo wa mambo yanayotokea), kilele (tukio kuu au shindanio) na hitimisho (ufunguo wa matukio na maadili). Mtindo wa hadithi ni lugha na mbinu za msimulizi.",
      "Kuchambua hadithi kunamaanisha kutathmini vipengele hivi na kuhusisha na maadili. Msimulizi hutumia sauti, ishara za mwili na mdomo kutangaza hadithi. Hadhira huona hadithi na kujifunza. Hadithi husaidia kukamilisha utamaduni, maadili na falsafa. Inafundisha kwa njia ya simulizi.",
    ],
    keyFacts: [
      {
        title: "Hadithi",
        statement: "Simulizi ya matukio yanayofundisha na kufurahisha.",
      },
      {
        title: "Msimulizi",
        statement: "Mtu anayesimulia hadithi kwa hadhira.",
      },
      {
        title: "Hadhira",
        statement: "Watu wanaosikiliza au kusoma hadithi.",
      },
      {
        title: "Maadili",
        statement: "Funzo au ujumbe unaotokana na hadithi.",
      },
    ],
    workedExample: {
      problem:
        "Changanua hadithi: 'Alikuwa na wakati wa zamani kijiji kilichokuwa na mzee mlemavu. Mzee alisaidia tembo aliyeumia. Tembo akamshukuru na kumlipa kwa nafaka.'",
      diagram: muundoHadithi,
      steps: [
        "Msimulizi ni msimulizi wa hadithi; hadhira ni wanakijiji",
        "Wahusika ni mzee mlemavu na tembo",
        "Mandhari ni kijiji zamani; ploti ni msaada na malipo",
        "Maadili ni heshima na ukarimu",
      ],
      answer:
        "Hadithi ina msimulizi, hadhira, ploti ya msaada, wahusika wa mzee na tembo, na maadili ya heshima.",
    },
    commonMistakes: [
      "Kuchanganya hadithi na riwaya kwa sababu zote ni hadithi",
      "Kusimulia hadithi nzima badala ya kuchambua vipengele",
      "Kushindwa kutofautisha msimulizi na hadhira",
      "Kusahau kuhusisha hadithi na maadili",
    ],
    realLifeLink:
      "Hadithi hutumika shuleni, majumbani na kwenye mitandao ya kijamii kufundisha na kufurahisha.",
    diagrams: [hadithiMfano, muundoHadithi],
  },
  principles: [
    {
      kind: "definition",
      title: "Hadithi",
      statement: "Hadithi ni simulizi ya matukio yanayofundisha na kufurahisha.",
    },
    {
      kind: "convention",
      title: "Uchambuzi wa hadithi",
      statement:
        "Uchambuzi unahusu msimulizi, hadhira, ploti, wahusika, mandhari na maadili.",
    },
  ],
  questions: [
    q1(
      "k10a-hadithi-01",
      "foundation",
      "Hadithi ni nini?",
      mcq(
        [
          "Simulizi ya matukio yanayofundisha",
          "Kazi ya uigizaji",
          "Barua ya kikazi",
          "Mashairi ya kienyeji",
        ],
        0,
      ),
      "Simulizi ya matukio yanayofundisha",
      ["Hadithi ni simulizi ya matukio."],
    ),
    q1(
      "k10a-hadithi-02",
      "foundation",
      "Msimulizi ni nani?",
      text(["mtu anayesimulia hadithi", "mtu anayesikiliza", "mtu anayesoma"]),
      "mtu anayesimulia hadithi",
      ["Msimulizi ni msimulizi wa hadithi."],
    ),
    q1(
      "k10a-hadithi-03",
      "foundation",
      "Hadhira ni nani?",
      text(["watu wanaosikiliza", "mtu anayesimulia", "mtu anayesoma"]),
      "watu wanaosikiliza",
      ["Hadhira ni watu wanaosikiliza hadithi."],
    ),
    q1(
      "k10a-hadithi-04",
      "foundation",
      "Mandhari ya hadithi huelezea nini?",
      mcq(["Wahusika", "Mahali na wakati", "Msimulizi", "Maadili"], 1),
      "Mahali na wakati",
      ["Mandhari ni mahali na wakati."],
    ),
    bq({
      key: "k10a-hadithi-05",
      difficulty: "foundation",
      prompt: "Taja vipengele viwili vya hadithi.",
      answer: text(["msimulizi", "hadhira", "ploti", "wahusika", "mandhari"]),
      finalAnswer: "Msimulizi na hadhira (au ploti, wahusika, mandhari)",
      steps: [
        ["Msimulizi, hadhira, ploti, wahusika, mandhari", "Tambua vipengele", "B1"],
        ["Jibu lolote mawili sahihi", "Toa vipengele viwili", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-06",
      "foundation",
      "Ploti ya hadithi ni nini?",
      mcq(
        [
          "Mfululizo wa matukio",
          "Jina la hadithi",
          "Msimulizi",
          "Hadhira",
        ],
        0,
      ),
      "Mfululizo wa matukio",
      ["Ploti ni mfululizo wa matukio."],
    ),
    bq({
      key: "k10a-hadithi-07",
      difficulty: "foundation",
      prompt: "Eleza maana ya maadili katika hadithi.",
      answer: text(["funzo", "ujumbe", "mafundisho"]),
      finalAnswer: "Maadili ni funzo au ujumbe unaotokana na hadithi.",
      steps: [
        ["Maadili ni funzo", "Eleza maana", "B1"],
        ["Funzo hutokana na hadithi", "Ongeza maelezo", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-08",
      "foundation",
      "Wahusika wa hadithi ni nani?",
      text(["watu wanaoshiriki katika matukio", "mtu anayesimulia", "watu wanaosikiliza"]),
      "watu wanaoshiriki katika matukio",
      ["Wahusika ni watu wanaoshiriki."],
    ),
    q1(
      "k10a-hadithi-09",
      "foundation",
      "Hadithi hupatikana katika:",
      mcq(
        ["Fasihi simulizi na fasihi andishi",
          "Barua rasmi tu",
          "Ripoti tu",
          "Insha tu"],
        0,
      ),
      "Fasihi simulizi na fasihi andishi",
      ["Hadithi ipo katika fasihi simulizi na andishi."],
    ),
    bq({
      key: "k10a-hadithi-10",
      difficulty: "foundation",
      prompt: "Tofautisha msimulizi na hadhira.",
      answer: text(["msimulizi hu simuliza; hadhira husikiliza"]),
      finalAnswer: "Msimulizi hu simuliza hadithi; hadhira husikiliza.",
      steps: [
        ["Msimulizi hu simuliza", "Eleza msimulizi", "A1"],
        ["Hadhira husikiliza", "Eleza hadhira", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-11",
      "foundation",
      "Mtindo wa hadithi ni nini?",
      text(["lugha na mbinu za msimulizi", "sauti tu", "watu tu"]),
      "lugha na mbinu za msimulizi",
      ["Mtindo ni lugha na mbinu za msimulizi."],
    ),
    bq({
      key: "k10a-hadithi-12",
      difficulty: "foundation",
      prompt: "Eleza maana ya ploti katika hadithi.",
      answer: text(["mfululizo wa matukio", "mpangilio wa matukio"]),
      finalAnswer: "Ploti ni mfululizo wa matukio yanayofundisha.",
      steps: [
        ["Ploti ni mfululizo wa matukio", "Eleza ploti", "B1"],
        ["Matukio hufundisha", "Ongeza lengo", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-13",
      difficulty: "standard",
      prompt: "Taja na eleza vipengele vitatu vya hadithi.",
      answer: text([
        "msimulizi, hadhira, ploti",
        "msimulizi, hadhira, wahusika",
        "ploti, wahusika, mandhari",
        "msimulizi, ploti, maadili",
      ]),
      finalAnswer: "Msimulizi, hadhira na ploti (au wahusika, mandhari, maadili)",
      steps: [
        ["Msimulizi ni msimulizi", "Taja msimulizi", "A1"],
        ["Hadhira ni wasikilizaji", "Taja hadhira", "A1"],
        ["Ploti ni mfululizo wa matukio", "Taja ploti", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-14",
      difficulty: "standard",
      prompt: "Kwa nini hadithi husaidia kukamilisha utamaduni?",
      answer: text([
        "kwa kuhifadhi historia na mila",
        "kwa kufundisha maadili ya jamii",
      ]),
      finalAnswer: "Hadithi husaidia kwa kuhifadhi historia na mila na kufundisha maadili.",
      steps: [
        ["Hadithi huhifadhi historia", "Tambua sifa ya utamaduni", "B1"],
        ["Hadithi hufundisha maadili", "Toa mchango", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-15",
      "standard",
      "Kwa kupitia hadithi, nani ndiye anayeanza hadithi? 'Alikuwa na wakati wa zamani kijiji kilichokuwa na mzee mlemavu.'",
      text(["msimulizi", "mzee", "kijana"]),
      "msimulizi",
      ["Msimulizi huanza hadithi."],
      hadithiMfano,
    ),
    bq({
      key: "k10a-hadithi-16",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya hadithi na riwaya.",
      answer: text([
        "hadithi ni fupi; riwaya ni ndefu",
        "hadithi ina matukio machache; riwaya ina matukio mengi",
      ]),
      finalAnswer: "Hadithi ni fupi na ina matukio machache; riwaya ni ndefu na ina matukio mengi.",
      steps: [
        ["Hadithi ni fupi", "Eleza hadithi", "A1"],
        ["Riwaya ni ndefu", "Eleza riwaya", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-17",
      "standard",
      "Sehemu ya hadithi inayohusu mfululizo wa matukio huitwa:",
      mcq(["Msimulizi", "Ploti", "Hadhira", "Mandhari"], 1),
      "Ploti",
      ["Ploti ni mfululizo wa matukio."],
    ),
    bq({
      key: "k10a-hadithi-18",
      difficulty: "standard",
      prompt: "Eleza mchango wa msimulizi katika hadithi.",
      answer: text([
        "hutoa hadithi kwa hadhira",
        "hutumia sauti na ishara za mwili",
      ]),
      finalAnswer: "Msimulizi hutoa hadithi kwa hadhira kwa sauti na ishara za mwili.",
      steps: [
        ["Msimulizi hutoa hadithi", "Tambua jukumu", "B1"],
        ["Hutumia sauti na ishara", "Ongeza mbinu", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-19",
      "standard",
      "Maadili ya hadithi hupatikana vipi?",
      mcq(
        [
          "Katika hadithi",
          "Katika jina la hadithi",
          "Katika msimulizi tu",
          "Katika hadhira tu",
        ],
        0,
      ),
      "Katika hadithi",
      ["Maadili huonekana katika hadithi."],
    ),
    bq({
      key: "k10a-hadithi-20",
      difficulty: "standard",
      prompt: "Taja sifa mbili za hadithi.",
      answer: text(["hu na msimulizi", "hu na hadhira", "hu na ploti", "hu na maadili"]),
      finalAnswer: "Hu na msimulizi na hadhira (au ploti na maadili)",
      steps: [
        ["Hu na msimulizi", "Sifa ya kwanza", "A1"],
        ["Hu na hadhira na ploti", "Sifa ya pili", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-21",
      "standard",
      "Hadithi hutumiwa kwa lengo gani katika jamii?",
      mcq(
        [
          "Kufundisha na kufurahisha",
          "Kushtaki tu",
          "Kutoa amri",
          "Kuficha ukweli",
        ],
        0,
      ),
      "Kufundisha na kufurahisha",
      ["Hadithi hufundisha na kufurahisha."],
    ),
    bq({
      key: "k10a-hadithi-22",
      difficulty: "standard",
      prompt:
        "Changanua hadithi: 'Mzee alisaidia tembo aliyeumia. Tembo akamshukuru na kumlipa kwa nafaka.' Eleza maadili.",
      answer: text(["heshima", "ukarimu", "ushirikiano"]),
      finalAnswer: "Maadili ni heshima, ukarimu na ushirikiano.",
      steps: [
        ["Mzee alisaidia tembo", "Tambua kitendo chema", "B1"],
        ["Tembo alishukuru", "Tambua matokeo", "M1"],
        ["Maadili ni ukarimu", "Toa maadili", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-23",
      difficulty: "advanced",
      prompt:
        "Tofautisha mtindo wa hadithi na mtindo wa tamthilia kwa vipengele vitatu.",
      answer: text([
        "hadithi hutumia simulizi; tamthilia hutumia uigizaji",
        "hadithi huenda kwa mdomo; tamthilia kwa maandishi",
        "hadithi hufundisha; tamthilia huonyesha",
      ]),
      finalAnswer:
        "Hadithi hutumia simulizi na huenda kwa mdomo; tamthilia hutumia uigizaji na huonekana.",
      steps: [
        ["Hadithi hutumia simulizi", "Eleza mtindo wa hadithi", "A1"],
        ["Tamthilia hutumia uigizaji", "Eleza mtindo wa tamthilia", "A1"],
        ["Hadithi huenda kwa mdomo; tamthilia kwa maandishi", "Toa tofauti", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-24",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa hadithi katika jamii.",
      answer: text([
        "hufundisha maadili",
        "huhifadhi utamaduni",
        "hufurahisha",
      ]),
      finalAnswer: "Hadithi hufundisha maadili, huhifadhi utamaduni na kufurahisha.",
      steps: [
        ["Hufundisha maadili", "Mchango wa kwanza", "A1"],
        ["Huhifadhi utamaduni", "Mchango wa pili", "A1"],
        ["Hufurahisha hadhira", "Mchango wa tatu", "A1"],
      ],
    }),
    q1(
      "k10a-hadithi-25",
      "advanced",
      "Mhusika wa hadithi anaweza kuwa:",
      mcq(
        ["Mtu, mnyama au kitu",
          "Mtu pekee",
          "Mnyama pekee",
          "Kitu pekee"],
        0,
      ),
      "Mtu, mnyama au kitu",
      ["Wahusika wa hadithi wanaweza kuwa tofauti."],
    ),
    bq({
      key: "k10a-hadithi-26",
      difficulty: "advanced",
      prompt: "Eleza jinsi hadithi husaidia kukamilisha maadili ya jamii.",
      answer: text([
        "kwa kufundisha kupitia simulizi",
        "kwa kuonyesha matendo na matokeo yake",
      ]),
      finalAnswer: "Hadithi husaidia kwa kufundisha kupitia simulizi na kuonyesha matendo na matokeo yake.",
      steps: [
        ["Hadithi hufundisha", "Tambua njia", "B1"],
        ["Simulizi hufikisha funzo", "Eleza mchango", "M1"],
        ["Hadhira hujifunza", "Hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-27",
      difficulty: "advanced",
      prompt:
        "Changanua hadithi: 'Alikuwa na wakati wa zamani kijiji kilichokuwa na mzee mlemavu.' Eleza msimulizi, hadhira na mandhari.",
      answer: text(["msimulizi hutoa hadithi", "hadhira husikiliza", "mandhari ni kijiji"]),
      finalAnswer: "Msimulizi hutoa hadithi; hadhira husikiliza; mandhari ni kijiji.",
      steps: [
        ["Msimulizi hutoa hadithi", "Tambua msimulizi", "A1"],
        ["Hadhira husikiliza", "Tambua hadhira", "A1"],
        ["Mandhari ni kijiji", "Tambua mandhari", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-28",
      difficulty: "advanced",
      prompt:
        "Kwa nini uchambuzi wa hadithi unahitaji uelewa wa msimulizi na hadhira?",
      answer: text([
        "kwa sababu hadithi ni simulizi",
        "kwa sababu msimulizi na hadhira ni muhimu",
      ]),
      finalAnswer: "Kwa sababu hadithi ni simulizi na msimulizi na hadhira ni muhimu.",
      steps: [
        ["Hadithi ni simulizi", "Tambua sifa", "B1"],
        ["Msimulizi na hadhira ni muhimu", "Eleza", "M1"],
        ["Uelewa ni lazima", "Hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-29",
      difficulty: "advanced",
      prompt: "Tathmini hoja: Hadithi ni njia bora ya kufundisha maadili kuliko barua.",
      answer: text([
        "hadithi hufundisha kwa simulizi",
        "barua hufundisha kwa maandishi",
      ]),
      finalAnswer: "Hadithi ni bora kwa sababu hufundisha kwa simulizi na hadhira husikiliza.",
      steps: [
        ["Hadithi hufundisha kwa simulizi", "Tambua ubora", "B1"],
        ["Barua hufundisha kwa maandishi", "Toa upande wa pili", "M1"],
        ["Hadithi ina faida ya hadhira", "Tathmini", "A1"],
      ],
    }),
    bq({
      key: "k10a-hadithi-30",
      difficulty: "advanced",
      prompt: "Hadithi huakisi utamaduni wa jamii kwa njia gani?",
      answer: text([
        "kwa kuhifadhi historia na mila",
        "kwa kuonyesha tabia za jamii",
      ]),
      finalAnswer: "Hadithi huakisi utamaduni kwa kuhifadhi historia na mila na kuonyesha tabia za jamii.",
      steps: [
        ["Hadithi huhifadhi historia", "Tambua sifa", "B1"],
        ["Hadithi huonyesha tabia", "Toa uhusiano", "M1"],
        ["Hadithi ni kioo cha jamii", "Hitimisho", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Barua rasmi                                                      */
/* ------------------------------------------------------------------ */

const baruaRasmi = makeConcept({
  slug: "k10a-barua-rasmi",
  title: "Barua rasmi na za kiofisi",
  summary:
    "Barua rasmi ni barua ya kikazi au kiofisi. Jifunze muundo wake na aina zake.",
  lesson: {
    objectives: [
      "Kueleza barua rasmi ni nini na aina zake",
      "Kujua muundo wa barua rasmi",
      "Kuweka tofauti kati ya barua rasmi na ya kirafiki",
      "Kuandika barua rasmi kwa muundo sahihi",
    ],
    explanation: [
      "Barua rasmi ni barua ya kikazi au kiofisi inayotumwa kwa mtu au taasisi rasmi. Hutumika kwa maombi, malalamiko, shukrani, mwaliko au taarifa. Aina zake ni barua ya kuomba kazi, barua ya maombi (kuomba msaada, ruhusa au msamaha), barua ya malalamiko na barua ya shukrani.",
      "Muundo wa barua rasmi ni: kichwa cha barua (anwani ya mtumaji na tarehe), anwani ya mpokeaji, mstari wa 'Kuhusu' (somo la barua), salamu ('Ndugu' au 'Mheshimiwa'), utangulizi, mwili (maelezo ya ombi au taarifa), hitimisho ('Yako kwa heshima') na saini na wadhifa.",
      "Lugha ya barua rasmi ni heshima na usahihi. Tunatumia 'Ndugu' kwa mtu anayejulikana, na 'Mheshimiwa' kwa mtu wa hadhi kubwa. Tunawaomba kwa upole: 'Ninakuomba', 'Ninapenda', 'Nawasilisha'. Tunamaliza kwa 'Yako kwa heshima' na saini.",
      "Tofauti na barua ya kirafiki, barua rasmi haina maneno ya kirafiki, haina ufupi wa maneno ya mtaani, na haina salamu za kirafiki. Inatumia lugha sanifu na mpangilio rasmi.",
    ],
    keyFacts: [
      {
        title: "Barua rasmi",
        statement: "Barua ya kikazi au kiofisi inayotumiwa kwa maombi, malalamiko au taarifa.",
      },
      {
        title: "Muundo",
        statement: "Kichwa, anwani ya mpokeaji, 'Kuhusu', salamu, mwili, hitimisho, saini.",
      },
      {
        title: "Salamu",
        statement: "'Ndugu' au 'Mheshimiwa' kulingana na hadhi.",
      },
      {
        title: "Hitimisho",
        statement: "'Yako kwa heshima' na saini na wadhifa.",
      },
    ],
    workedExample: {
      problem:
        "Andika barua rasmi ya maombi ya kuomba msamaha kwa kuchelewa kufika shuleni.",
      diagram: baruaRasmiMfano,
      steps: [
        "Anwani: Jina na anwani ya mtumaji",
        "Tarehe: Tarehe ya kuandika",
        "Kuhusu: Kuomba msamaha",
        "Ndugu Mwalimu",
        "Mwili: Maelezo ya sababu",
        "Yako kwa heshima, Jina",
      ],
      answer:
        "Barua rasmi yenye anwani, tarehe, 'Kuhusu', salamu, mwili na hitimisho.",
    },
    commonMistakes: [
      "Kuandika barua rasmi bila 'Kuhusu'",
      "Kushindwa kutumia salamu sahihi ('Ndugu' vs 'Mheshimiwa')",
      "Kuweka maneno ya kirafiki kwenye barua rasmi",
      "Kusahau saini na wadhifa mwishoni",
    ],
    realLifeLink:
      "Unapoomba kazi, kuomba msaada au kuwasilisha malalamiko kwa taasisi, unatumia barua rasmi.",
    diagrams: [baruaRasmiMfano, table(["Sehemu","Maana","Mfano"],[["Kichwa","Anwani na tarehe","Amina, Nairobi, 12 Machi"],["Kuhusu","Somo la barua","Kuomba msamaha"],["Salamu","Ndugu/Mheshimiwa","Ndugu Mwalimu"],["Hitimisho","Yako kwa heshima","Yako kwa heshima, Amina"]],"Muundo wa barua rasmi")],
  },
  principles: [
    {
      kind: "definition",
      title: "Barua rasmi",
      statement: "Barua rasmi ni barua ya kikazi au kiofisi.",
    },
    {
      kind: "convention",
      title: "Muundo wa barua rasmi",
      statement:
        "Barua rasmi ina kichwa, anwani, 'Kuhusu', salamu, mwili, hitimisho na saini.",
    },
  ],
  questions: [
    q1(
      "k10a-barua-rasmi-01",
      "foundation",
      "Barua rasmi ni nini?",
      mcq(
        [
          "Barua ya kirafiki",
          "Barua ya kikazi au kiofisi",
          "Barua ya shauri",
          "Barua ya faragha",
        ],
        1,
      ),
      "Barua ya kikazi au kiofisi",
      ["Barua rasmi ni ya kikazi."],
    ),
    q1(
      "k10a-barua-rasmi-02",
      "foundation",
      "Aina gani ya barua rasmi hutumika kuomba msaada?",
      mcq(
        ["Barua ya malalamiko",
          "Barua ya maombi",
          "Barua ya shukrani",
          "Barua ya mwaliko"],
        1,
      ),
      "Barua ya maombi",
      ["Barua ya maombi hutumika kuomba msaada."],
    ),
    bq({
      key: "k10a-barua-rasmi-03",
      difficulty: "foundation",
      prompt: "Taja sehemu mbili za barua rasmi.",
      answer: text(["kichwa", "anwani", "Kuhusu", "salamu", "mwili", "hitimisho"]),
      finalAnswer: "Kichwa na anwani (au 'Kuhusu', salamu, mwili, hitimisho)",
      steps: [
        ["Kichwa, anwani, Kuhusu, salamu, mwili, hitimisho", "Tambua sehemu", "B1"],
        ["Jibu lolote mawili sahihi", "Toa sehemu mbili", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-04",
      "foundation",
      "Salamu gani hutumika katika barua rasmi kwa mtu wa kawaida?",
      mcq(["Ndugu", "Wewe", "Kaka", "Rafiki yangu"], 0),
      "Ndugu",
      ["'Ndugu' hutumika kwa mtu wa kawaida."],
    ),
    q1(
      "k10a-barua-rasmi-05",
      "foundation",
      "Salamu gani hutumika kwa mtu wa hadhi kubwa?",
      mcq(["Ndugu", "Mheshimiwa", "Kaka", "Wewe"], 1),
      "Mheshimiwa",
      ["'Mheshimiwa' hutumika kwa mtu wa hadhi."],
    ),
    bq({
      key: "k10a-barua-rasmi-06",
      difficulty: "foundation",
      prompt: "Eleza hitimisho cha barua rasmi.",
      answer: text(["Yako kwa heshima", "kwa heshima"]),
      finalAnswer: "'Yako kwa heshima' na saini na wadhifa.",
      steps: [
        ["Yako kwa heshima", "Hitimisho sahihi", "B1"],
        ["Saini na wadhifa", "Ongeza saini", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-07",
      "foundation",
      "Mstari unaoonyesha somo la barua rasmi huitwa:",
      mcq(["Kichwa", "Kuhusu", "Salamu", "Hitimisho"], 1),
      "Kuhusu",
      ["'Kuhusu' huonyesha somo la barua."],
    ),
    q1(
      "k10a-barua-rasmi-08",
      "foundation",
      "Barua rasmi hutumia lugha:",
      mcq(
        ["ya kirafiki",
          "ya heshima na usahihi",
          "ya mtaani",
          "ya ufupi"],
        1,
      ),
      "ya heshima na usahihi",
      ["Barua rasmi hutumia lugha ya heshima."],
    ),
    bq({
      key: "k10a-barua-rasmi-09",
      difficulty: "foundation",
      prompt: "Tofautisha barua rasmi na ya kirafiki kwa sifa moja.",
      answer: text(["rasmi hutumia heshima; kirafiki hutumia kirafiki"]),
      finalAnswer: "Barua rasmi hutumia lugha ya heshima; ya kirafiki hutumia lugha ya kirafiki.",
      steps: [
        ["Barua rasmi hutumia heshima", "Eleza rasmi", "A1"],
        ["Ya kirafiki hutumia kirafiki", "Eleza kirafiki", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-10",
      "foundation",
      "Barua ya malalamiko hutumika kwa:",
      mcq(
        ["Kuomba msaada",
          "Kutoa malalamiko",
          "Kutoa shukrani",
          "Kuwapa mwaliko"],
        1,
      ),
      "Kutoa malalamiko",
      ["Barua ya malalamiko hutumika kutoa malalamiko."],
    ),
    bq({
      key: "k10a-barua-rasmi-11",
      difficulty: "foundation",
      prompt: "Eleza muundo wa barua rasmi kwa ufupi.",
      answer: text([
        "kichwa, anwani, Kuhusu, salamu, mwili, hitimisho",
        "anwani, tarehe, Kuhusu, salamu, mwili, hitimisho",
      ]),
      finalAnswer: "Kichwa, anwani, 'Kuhusu', salamu, mwili, hitimisho, saini.",
      steps: [
        ["Kichwa na anwani", "Sehemu za kwanza", "B1"],
        ["Kuhusu, salamu, mwili, hitimisho", "Sehemu za pili", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-12",
      "foundation",
      "Saini ya barua rasmi huwekwa:",
      mcq(
        ["Mwanzoni mwa barua",
          "Mwishoni mwa barua",
          "Katikati ya barua",
          "Hakuna mahali"],
        1,
      ),
      "Mwishoni mwa barua",
      ["Saini huwekwa mwishoni."],
    ),
    bq({
      key: "k10a-barua-rasmi-13",
      difficulty: "standard",
      prompt: "Taja na eleza sehemu tatu za barua rasmi.",
      answer: text([
        "kichwa, anwani, Kuhusu",
        "salamu, mwili, hitimisho",
        "kichwa, salamu, hitimisho",
      ]),
      finalAnswer: "Kichwa, anwani na 'Kuhusu' (au salamu, mwili, hitimisho)",
      steps: [
        ["Kichwa na anwani", "Sehemu za kwanza", "A1"],
        ["Kuhusu na salamu", "Sehemu za pili", "A1"],
        ["Mwili na hitimisho", "Sehemu za tatu", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-14",
      difficulty: "standard",
      prompt: "Kwa nini barua rasmi haina maneno ya kirafiki?",
      answer: text([
        "kwa sababu ni ya kikazi",
        "kwa sababu inahitaji heshima",
      ]),
      finalAnswer: "Kwa sababu barua rasmi ni ya kikazi na inahitaji heshima.",
      steps: [
        ["Barua rasmi ni ya kikazi", "Tambua lengo", "B1"],
        ["Inahitaji heshima", "Toa sababu", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-15",
      "standard",
      "Kwa kupitia barua rasmi, nani ndiye anayetumwa barua? 'Anwani: Mkurugenzi, Chuo Kikuu.'",
      text(["Mkurugenzi", "Chuo Kikuu", "Amina"]),
      "Mkurugenzi",
      ["Anwani inaonyesha mpokeaji."],
      baruaRasmiMfano,
    ),
    bq({
      key: "k10a-barua-rasmi-16",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya barua ya maombi na barua ya malalamiko.",
      answer: text([
        "maombi huomba msaada; malalamiko hutoa malalamiko",
        "maombi ni ya kuomba; malalamiko ni ya kulalamika",
      ]),
      finalAnswer: "Barua ya maombi huomba msaada; barua ya malalamiko hutoa malalamiko.",
      steps: [
        ["Maombi huomba msaada", "Eleza maombi", "A1"],
        ["Malalamiko hutoa malalamiko", "Eleza malalamiko", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-17",
      "standard",
      "Lugha gani hutumika kuomba katika barua rasmi?",
      mcq(
        ["Ninakuomba",
          "Ninataka",
          "Ninahitaji",
          "Ninahitaji sana"],
        0,
      ),
      "Ninakuomba",
      ["'Ninakuomba' hutumika kwa upole."],
    ),
    bq({
      key: "k10a-barua-rasmi-18",
      difficulty: "standard",
      prompt: "Eleza mchango wa 'Kuhusu' katika barua rasmi.",
      answer: text([
        "huonyesha somo la barua",
        "huweka mpangilio",
      ]),
      finalAnswer: "'Kuhusu' huonyesha somo la barua na kuweka mpangilio.",
      steps: [
        ["Kuhusu huonyesha somo", "Tambua kazi", "B1"],
        ["Huweka mpangilio", "Ongeza maelezo", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-19",
      "standard",
      "Barua rasmi huanza na:",
      mcq(
        ["Salamu",
          "Kichwa na anwani",
          "Hitimisho",
          "Saini"],
        1,
      ),
      "Kichwa na anwani",
      ["Barua rasmi huanza na kichwa na anwani."],
    ),
    bq({
      key: "k10a-barua-rasmi-20",
      difficulty: "standard",
      prompt: "Taja sifa mbili za barua rasmi.",
      answer: text(["hutumia heshima", "ina muundo rasmi", "ina anwani", "ina saini"]),
      finalAnswer: "Hutumia heshima na ina muundo rasmi",
      steps: [
        ["Hutumia heshima", "Sifa ya kwanza", "A1"],
        ["Ina muundo rasmi", "Sifa ya pili", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-21",
      "standard",
      "Barua ya shukrani hutumika kwa:",
      mcq(
        ["Kuomba msaada",
          "Kutoa shukrani",
          "Kutoa malalamiko",
          "Kuwapa mwaliko"],
        1,
      ),
      "Kutoa shukrani",
      ["Barua ya shukrani hutumika kutoa shukrani."],
    ),
    bq({
      key: "k10a-barua-rasmi-22",
      difficulty: "standard",
      prompt:
        "Andika barua rasmi ya maombi ya kuomba msamaha kwa kuchelewa kufika shuleni.",
      answer: text(["barua ya maombi", "barua rasmi"]),
      finalAnswer: "Barua rasmi ya maombi yenye anwani, tarehe, 'Kuhusu', salamu, mwili na hitimisho.",
      steps: [
        ["Andika anwani na tarehe", "Sehemu za kwanza", "B1"],
        ["Andika 'Kuhusu' na salamu", "Sehemu za pili", "M1"],
        ["Andika mwili na hitimisho", "Sehemu za tatu", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-23",
      difficulty: "advanced",
      prompt:
        "Tofautisha mtindo wa barua rasmi na mtindo wa barua ya kirafiki kwa vipengele vitatu.",
      answer: text([
        "rasmi hutumia heshima; kirafiki hutumia kirafiki",
        "rasmi ina muundo; kirafiki haina",
        "rasmi ina saini; kirafiki haina",
      ]),
      finalAnswer:
        "Barua rasmi hutumia heshima na muundo rasmi; ya kirafiki hutumia lugha ya kirafiki bila muundo rasmi.",
      steps: [
        ["Barua rasmi hutumia heshima", "Eleza rasmi", "A1"],
        ["Ya kirafiki hutumia kirafiki", "Eleza kirafiki", "A1"],
        ["Rasmi ina muundo; kirafiki haina", "Toa tofauti", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-24",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa barua rasmi katika jamii.",
      answer: text([
        "huwasilisha maombi na malalamiko",
        "hufundisha lugha ya heshima",
        "hudumisha mawasiliano rasmi",
      ]),
      finalAnswer: "Barua rasmi huwasilisha maombi na malalamiko, hufundisha heshima na kudumisha mawasiliano rasmi.",
      steps: [
        ["Huwasilisha maombi", "Mchango wa kwanza", "A1"],
        ["Hufundisha heshima", "Mchango wa pili", "A1"],
        ["Hudumisha mawasiliano rasmi", "Mchango wa tatu", "A1"],
      ],
    }),
    q1(
      "k10a-barua-rasmi-25",
      "advanced",
      "Barua rasmi hutumiwa kwa:",
      mcq(
        ["Kikazi na kiofisi",
          "Kirafiki tu",
          "Shuleni tu",
          "Nyumbani tu"],
        0,
      ),
      "Kikazi na kiofisi",
      ["Barua rasmi ni ya kikazi na kiofisi."],
    ),
    bq({
      key: "k10a-barua-rasmi-26",
      difficulty: "advanced",
      prompt: "Eleza jinsi barua rasmi husaidia katika mawasiliano rasmi.",
      answer: text([
        "kwa kuwasilisha maombi na malalamiko",
        "kwa kudumisha heshima",
      ]),
      finalAnswer: "Barua rasmi husaidia kwa kuwasilisha maombi na malalamiko na kudumisha heshima.",
      steps: [
        ["Huwasilisha maombi", "Tambua mchango", "B1"],
        ["Hudumisha heshima", "Eleza", "M1"],
        ["Hitimisho", "Toa hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-27",
      difficulty: "advanced",
      prompt:
        "Andika barua rasmi ya kuomba kazi kwa taasisi ya serikali.",
      answer: text(["barua ya kuomba kazi", "barua rasmi"]),
      finalAnswer: "Barua rasmi ya kuomba kazi yenye anwani, tarehe, 'Kuhusu', salamu, mwili na hitimisho.",
      steps: [
        ["Andika anwani na tarehe", "Sehemu za kwanza", "B1"],
        ["Andika 'Kuhusu' na salamu", "Sehemu za pili", "M1"],
        ["Andika mwili na hitimisho", "Sehemu za tatu", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-28",
      difficulty: "standard",
      prompt:
        "Kwa nini barua rasmi inahitaji 'Kuhusu'?",
      answer: text([
        "kwa sababu huonyesha somo",
        "kwa sababu huweka mpangilio",
      ]),
      finalAnswer: "Kwa sababu 'Kuhusu' huonyesha somo na kuweka mpangilio.",
      steps: [
        ["Kuhusu huonyesha somo", "Tambua kazi", "B1"],
        ["Huweka mpangilio", "Toa sababu", "M1"],
        ["Hitimisho", "Hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-29",
      difficulty: "advanced",
      prompt: "Tathmini hoja: Barua rasmi ni njia bora ya mawasiliano ya kikazi.",
      answer: text([
        "barua rasmi ni ya kikazi",
        "barua rasmi huwasilisha maombi",
      ]),
      finalAnswer: "Barua rasmi ni bora kwa sababu ni ya kikazi na huwasilisha maombi na malalamiko.",
      steps: [
        ["Barua rasmi ni ya kikazi", "Tambua ubora", "B1"],
        ["Huwasilisha maombi", "Toa sababu", "M1"],
        ["Hitimisho", "Tathmini", "A1"],
      ],
    }),
    bq({
      key: "k10a-barua-rasmi-30",
      difficulty: "standard",
      prompt: "Barua rasmi huakisi utamaduni wa jamii kwa njia gani?",
      answer: text([
        "kwa kuonyesha heshima",
        "kwa kuonyesha desturi za kikazi",
      ]),
      finalAnswer: "Barua rasmi huakisi utamaduni kwa kuonyesha heshima na desturi za kikazi.",
      steps: [
        ["Barua rasmi huonyesha heshima", "Tambua sifa", "B1"],
        ["Heshima ni utamaduni", "Toa uhusiano", "M1"],
        ["Hitimisho", "Hitimisho", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Alama za uakifishaji                                            */
/* ------------------------------------------------------------------ */

const alamaUakifishaji = makeConcept({
  slug: "k10a-alama-uakifishaji",
  title: "Alama za uakifishaji na umbo la herufi",
  summary:
    "Alama za uakifishaji ni nukta, koma, swali, mshangao na zingine. Jifunze kazi na matumizi yake.",
  lesson: {
    objectives: [
      "Kueleza alama kuu za uakifishaji na kazi zake",
      "Kuweka alama sahihi katika sentensi",
      "Kueleza umbo la herufi",
      "Kuchanganya sentensi kwa alama sahihi",
    ],
    explanation: [
      "Alama za uakifishaji ni alama zinazowekwa kwenye sentensi ili kuonyesha pauza, maelezo, swali au mshangao. Alama kuu ni nukta (.), koma (,), swali (?), mshangao (!), nukta mawili (:), nukta wakuu (;), alama za nukuu (\"\") na alama ya herufi (').",
      "Nukta huwekwa mwishoni mwa sentensi kamili. Koma huwekwa kupumzisha au kutenganisha. Swali huwekwa mwishoni mwa swali. Mshangao huwekwa mwishoni mwa mshangao. Nukta mawili huwekwa kabla ya orodha au maelezo yanayofuata. Nukta wakuu hutenganisha sentensi zinazofungamana.",
      "Alama za nukuu huwekwa kuzunguka maneno yaliyosemwa na mtu. Alama ya herufi hutumika kuonyesha ufupisho au umiliki, kwa mfano 'can't' na 'children's'. Herufi kubwa huwekwa mwanzoni mwa sentensi na majina ya pekee kama watu, maeneo na miezi.",
      "Alama za uakifishaji hubadilisha maana ya sentensi. 'Ninaenda nyumbani' na 'Ninaenda, nyumbani' ni tofauti. Alama sahihi hufanya sentensi isomeke vizuri na kuepuka utata.",
    ],
    keyFacts: [
      {
        title: "Nukta",
        statement: "Mwishoni mwa sentensi kamili.",
      },
      {
        title: "Koma",
        statement: "Kupumzisha au kutenganisha.",
      },
      {
        title: "Swali",
        statement: "Mwishoni mwa swali.",
      },
      {
        title: "Nukta mawili",
        statement: "Kabla ya orodha au maelezo yanayofuata.",
      },
    ],
    workedExample: {
      problem: "Weka alama sahihi: 'Ndugu Jamal fanya kazi kwa bidii'",
      steps: [
        "Sentensi ni amri, kwa hiyo hitimisho ni nukta",
        "Ndugu Jamal ni mhusika, kwa hiyo herufi kubwa",
        "Sentensi sahihi: Ndugu Jamal, fanya kazi kwa bidii.",
      ],
      answer: "Ndugu Jamal, fanya kazi kwa bidii.",
    },
    commonMistakes: [
      "Kusahau kuweka nukta mwishoni mwa sentensi",
      "Kuchanganya nukta mawili na nukta wakuu",
      "Kushindwa kutumia alama za nukuu kwa maneno yaliyosemwa",
      "Kusahau herufi kubwa mwanzoni mwa sentensi",
    ],
    realLifeLink:
      "Alama za uakifishaji hutumika katika barua, ripoti, insha na maandishi yote ya Kiswahili.",
    diagrams: [alamaJedwali],
  },
  principles: [
    {
      kind: "definition",
      title: "Alama za uakifishaji",
      statement: "Alama za uakifishaji ni nukta, koma, swali, mshangao na zingine.",
    },
    {
      kind: "convention",
      title: "Matumizi ya alama",
      statement: "Alama huwekwa kulingana na aina ya sentensi na maana.",
    },
  ],
  questions: [
    q1(
      "k10a-alama-uakifishaji-01",
      "foundation",
      "Alama gani huwekwa mwishoni mwa sentensi kamili?",
      mcq(["Koma", "Nukta", "Swali", "Mshangao"], 1),
      "Nukta",
      ["Nukta huwekwa mwishoni mwa sentensi kamili."],
    ),
    q1(
      "k10a-alama-uakifishaji-02",
      "foundation",
      "Alama gani huwekwa mwishoni mwa swali?",
      mcq(["Nukta", "Koma", "Swali", "Mshangao"], 2),
      "Swali",
      ["Swali huwekwa mwishoni mwa swali."],
    ),
    q1(
      "k10a-alama-uakifishaji-03",
      "foundation",
      "Alama gani huwekwa mwishoni mwa mshangao?",
      mcq(["Nukta", "Koma", "Swali", "Mshangao"], 3),
      "Mshangao",
      ["Mshangao huwekwa mwishoni mwa mshangao."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-04",
      difficulty: "foundation",
      prompt: "Taja alama mbili za uakifishaji.",
      answer: text(["nukta", "koma", "swali", "mshangao", "nukta mawili"]),
      finalAnswer: "Nukta na koma (au swali, mshangao, nukta mawili)",
      steps: [
        ["Nukta, koma, swali, mshangao, nukta mawili", "Tambua alama", "B1"],
        ["Jibu lolote mawili sahihi", "Toa alama mbili", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-05",
      "foundation",
      "Koma hutumika:",
      mcq(
        ["Mwisho wa sentensi",
          "Kupumzisha au kutenganisha",
          "Mwishoni mwa swali",
          "Kabla ya orodha"],
        1,
      ),
      "Kupumzisha au kutenganisha",
      ["Koma huwekwa kupumzisha."],
    ),
    q1(
      "k10a-alama-uakifishaji-06",
      "foundation",
      "Nukta mawili hutumika:",
      mcq(
        ["Mwisho wa sentensi",
          "Kabla ya orodha au maelezo yanayofuata",
          "Mwishoni mwa swali",
          "Katikati ya sentensi"],
        1,
      ),
      "Kabla ya orodha au maelezo yanayofuata",
      ["Nukta mawili huwekwa kabla ya orodha."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-07",
      difficulty: "foundation",
      prompt: "Eleza kazi ya nukta katika sentensi.",
      answer: text(["mwisho wa sentensi", "kuonyesha mwisho"]),
      finalAnswer: "Nukta huwekwa mwishoni mwa sentensi kamili.",
      steps: [
        ["Nukta ni mwisho", "Tambua nukta", "B1"],
        ["Huwekwa mwishoni", "Toa kazi", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-08",
      "foundation",
      "Herufi kubwa huwekwa:",
      mcq(
        ["Mwanzoni mwa sentensi na majina ya pekee",
          "Mwishoni mwa sentensi",
          "Katikati ya sentensi",
          "Kila mahali"],
        0,
      ),
      "Mwanzoni mwa sentensi na majina ya pekee",
      ["Herufi kubwa huwekwa mwanzoni."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-09",
      difficulty: "foundation",
      prompt: "Eleza kazi ya alama za nukuu.",
      answer: text(["maneno yaliyosemwa", "maneno ya mtu"]),
      finalAnswer: "Alama za nukuu huwekwa kuzunguka maneno yaliyosemwa.",
      steps: [
        ["Alama za nukuu ni maneno", "Tambua alama", "B1"],
        ["Huwekwa kuzunguka maneno", "Toa kazi", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-10",
      "foundation",
      "Alama gani huwekwa kwa maneno yaliyofupishwa?",
      mcq(["Nukta", "Koma", "Alama ya herufi", "Nukta mawili"], 2),
      "Alama ya herufi",
      ["Alama ya herufi hutumika kwa ufupisho."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-11",
      difficulty: "foundation",
      prompt: "Eleza tofauti kati ya nukta na koma.",
      answer: text(["nukta ni mwisho; koma ni kupumzisha"]),
      finalAnswer: "Nukta ni mwisho wa sentensi; koma ni kupumzisha au kutenganisha.",
      steps: [
        ["Nukta ni mwisho", "Eleza nukta", "A1"],
        ["Koma ni kupumzisha", "Eleza koma", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-12",
      "foundation",
      "Swali huwekwa mwishoni mwa:",
      mcq(["Taarifa", "Swali", "Amri", "Mshangao"], 1),
      "Swali",
      ["Swali huwekwa mwishoni mwa swali."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-13",
      difficulty: "standard",
      prompt: "Taja na eleza alama tatu za uakifishaji.",
      answer: text([
        "nukta, koma, swali",
        "nukta, mshangao, nukta mawili",
        "koma, swali, nukta wakuu",
      ]),
      finalAnswer: "Nukta, koma na swali (au nukta mawili, nukta wakuu, nukuu)",
      steps: [
        ["Nukta ni mwisho", "Alama ya kwanza", "A1"],
        ["Koma ni kupumzisha", "Alama ya pili", "A1"],
        ["Swali ni swali", "Alama ya tatu", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-14",
      difficulty: "standard",
      prompt: "Eleza jukumu la nukta wakuu.",
      answer: text(["kutenganisha sentensi zinazofungamana", "kupumzisha"]),
      finalAnswer: "Nukta wakuu hutenganisha sentensi zinazofungamana.",
      steps: [
        ["Nukta wakuu ni sentensi", "Tambua alama", "B1"],
        ["Hutenganisha sentensi", "Toa kazi", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-15",
      "standard",
      "Sentensi 'Ninaenda nyumbani' inahitaji alama gani mwishoni?",
      mcq(["Koma", "Nukta", "Swali", "Mshangao"], 1),
      "Nukta",
      ["Sentensi kamili inahitaji nukta."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-16",
      difficulty: "standard",
      prompt: "Eleza tofauti kati ya nukta mawili na nukta wakuu.",
      answer: text(["mawili ni orodha; wakuu ni sentensi zinazofungamana"]),
      finalAnswer: "Nukta mawili ni orodha; nukta wakuu ni sentensi zinazofungamana.",
      steps: [
        ["Nukta mawili ni orodha", "Eleza mawili", "A1"],
        ["Nukta wakuu ni sentensi", "Eleza wakuu", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-17",
      "standard",
      "Alama gani huwekwa kwa maneno yaliyosemwa na mtu?",
      mcq(["Koma", "Nukuu", "Swali", "Mshangao"], 1),
      "Nukuu",
      ["Alama za nukuu huwekwa kwa maneno."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-18",
      difficulty: "standard",
      prompt: "Eleza jinsi alama za uakifishaji hubadilisha maana.",
      answer: text(["hubadilisha pauza", "hubadilisha mtiririko"]),
      finalAnswer: "Alama hubadilisha pauza na mtiririko wa sentensi.",
      steps: [
        ["Alama hubadilisha pauza", "Tambua kazi", "B1"],
        ["Hubadilisha mtiririko", "Toa mchango", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-19",
      "standard",
      "Herufi kubwa huwekwa kwapi?",
      mcq(
        ["Mwanzoni mwa sentensi",
          "Mwishoni mwa sentensi",
          "Katikati ya sentensi",
          "Kila mahali"],
        0,
      ),
      "Mwanzoni mwa sentensi",
      ["Herufi kubwa huwekwa mwanzoni."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-20",
      difficulty: "standard",
      prompt: "Taja sifa mbili za alama za uakifishaji.",
      answer: text(["huonyesha pauza", "hubadilisha maana", "huweka mpangilio", "hufundisha"]),
      finalAnswer: "Huonyesha pauza na hubadilisha maana",
      steps: [
        ["Huonyesha pauza", "Sifa ya kwanza", "A1"],
        ["Hubadilisha maana", "Sifa ya pili", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-21",
      "standard",
      "Alama gani hutumika kwa ufupisho?",
      mcq(["Nukta", "Koma", "Alama ya herufi", "Nukta mawili"], 2),
      "Alama ya herufi",
      ["Alama ya herufi hutumika kwa ufupisho."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-22",
      difficulty: "standard",
      prompt: "Andika sentensi: 'Ndugu Jamal fanya kazi kwa bidii' kwa alama sahihi.",
      answer: text(["Ndugu Jamal, fanya kazi kwa bidii."]),
      finalAnswer: "Ndugu Jamal, fanya kazi kwa bidii.",
      steps: [
        ["Ndugu Jamal ni mhusika", "Herufi kubwa", "B1"],
        ["Koma baada ya Jamal", "Koma", "M1"],
        ["Nukta mwishoni", "Nukta", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-23",
      difficulty: "advanced",
      prompt:
        "Tofautisha mtindo wa nukta na mtindo wa nukta mawili kwa vipengele vitatu.",
      answer: text([
        "nukta ni mwisho; nukta mawili ni orodha",
        "nukta ni sentensi; nukta mawili ni maelezo",
        "nukta ni kamili; nukta mawili ni yafuatayo",
      ]),
      finalAnswer:
        "Nukta ni mwisho wa sentensi; nukta mawili ni orodha au maelezo yanayofuata.",
      steps: [
        ["Nukta ni mwisho", "Eleza nukta", "A1"],
        ["Nukta mawili ni orodha", "Eleza nukta mawili", "A1"],
        ["Nukta wakuu ni sentensi", "Eleza nukta wakuu", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-24",
      difficulty: "advanced",
      prompt: "Tathmini mchango wa alama za uakifishaji katika maandishi.",
      answer: text([
        "huweka mpangilio",
        "hubadilisha maana",
        "hufundisha kusoma",
      ]),
      finalAnswer: "Alama za uakifishaji huweka mpangilio, hubadilisha maana na kufundisha kusoma.",
      steps: [
        ["Huweka mpangilio", "Mchango wa kwanza", "A1"],
        ["Hubadilisha maana", "Mchango wa pili", "A1"],
        ["Hufundisha kusoma", "Mchango wa tatu", "A1"],
      ],
    }),
    q1(
      "k10a-alama-uakifishaji-25",
      "advanced",
      "Alama gani hutumika kwa orodha?",
      mcq(["Nukta", "Koma", "Nukta mawili", "Swali"], 2),
      "Nukta mawili",
      ["Nukta mawili hutumika kwa orodha."],
    ),
    bq({
      key: "k10a-alama-uakifishaji-26",
      difficulty: "advanced",
      prompt: "Eleza jinsi alama za uakifishaji husaidia katika barua rasmi.",
      answer: text([
        "kwa kuweka mpangilio",
        "kwa kuonyesha heshima",
      ]),
      finalAnswer: "Alama za uakifishaji husaidia kwa kuweka mpangilio na kuonyesha heshima.",
      steps: [
        ["Huweka mpangilio", "Tambua mchango", "B1"],
        ["Huonyesha heshima", "Eleza", "M1"],
        ["Hitimisho", "Hitimisho", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-27",
      difficulty: "advanced",
      prompt:
        "Andika sentensi: 'Je, una kitabu?' kwa alama sahihi.",
      answer: text(["Je, una kitabu?"]),
      finalAnswer: "Je, una kitabu?",
      steps: [
        ["Je ni swali", "Alama ya swali", "B1"],
        ["Koma baada ya Je", "Koma", "M1"],
        ["Swali mwishoni", "Alama ya swali", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-28",
      difficulty: "standard",
      prompt:
        "Kwa nini alama za uakifishaji ni muhimu katika maandishi?",
      answer: text([
        "kwa sababu huweka mpangilio",
        "kwa sababu hubadilisha maana",
        "kwa sababu hufundisha kusoma",
      ]),
      finalAnswer: "Alama ni muhimu kwa sababu huweka mpangilio, hubadilisha maana na hufundisha kusoma.",
      steps: [
        ["Huweka mpangilio", "Sababu ya kwanza", "A1"],
        ["Hubadilisha maana", "Sababu ya pili", "A1"],
        ["Hufundisha kusoma", "Sababu ya tatu", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-29",
      difficulty: "advanced",
      prompt: "Tathmini hoja: Alama za uakifishaji ni muhimu katika barua rasmi.",
      answer: text([
        "alama huweka mpangilio",
        "alama huonyesha heshima",
      ]),
      finalAnswer: "Alama ni muhimu kwa sababu huweka mpangilio na kuonyesha heshima.",
      steps: [
        ["Alama huweka mpangilio", "Tambua ubora", "B1"],
        ["Alama huonyesha heshima", "Toa sababu", "M1"],
        ["Hitimisho", "Tathmini", "A1"],
      ],
    }),
    bq({
      key: "k10a-alama-uakifishaji-30",
      difficulty: "standard",
      prompt: "Alama za uakifishaji huakisi utamaduni wa jamii kwa njia gani?",
      answer: text([
        "kwa kuonyesha heshima",
        "kwa kuonyesha desturi za maandishi",
      ]),
      finalAnswer: "Alama huakisi utamaduni kwa kuonyesha heshima na desturi za maandishi.",
      steps: [
        ["Alama huonyesha heshima", "Tambua sifa", "B1"],
        ["Heshima ni utamaduni", "Toa uhusiano", "M1"],
        ["Hitimisho", "Hitimisho", "A1"],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kiswahili10ExpandA: StrandSeed = {
  slug: "fasihi-na-matumizi",
  title: "Fasihi na Matumizi ya Lugha",
  subStrands: [
    {
      slug: "fasihi-andishi",
      title: "Fasihi andishi",
      description:
        "Uchambuzi wa tamthilia na hadithi; vipengele vyake na mchango wake.",
      concepts: [tamthilia, hadithi],
    },
    {
      slug: "lugha-na-maandishi",
      title: "Lugha na maandishi",
      description:
        "Barua rasmi na za kiofisi; alama za uakifishaji na umbo la herufi.",
      concepts: [baruaRasmi, alamaUakifishaji],
    },
  ],
};
