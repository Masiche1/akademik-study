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

/* KICD Kiswahili Gredi ya 9, mkondo: Kuandika.
 * Vijimkondo: uandishi wa kiuamilifu; insha za kubuni. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja: barua ya kuomba kazi                            */
/* ------------------------------------------------------------------ */

const barua = (missing: boolean) =>
  passage(
    "letter",
    [
      "S.L.P. 245,\n20100 NAKURU.\n12 Novemba 2026",
      "Meneja wa Rasilimali Watu,\nDuka la Vitabu la Tumaini,\nS.L.P. 80,\n20100 NAKURU.",
      "Ndugu Meneja,",
      "YAH: KUOMBA KAZI YA MUUZAJI VITABU",
      "Nimerejelea tangazo lililotolewa katika gazeti la Taifa Leo la tarehe 8 Novemba 2026 kuhusu nafasi ya muuzaji vitabu katika duka lenu. Kwa heshima, ninaomba nafasi hiyo.",
      "Jina langu ni Achieng Otieno, nina umri wa miaka ishirini na mmoja. Nilihitimu masomo ya sekondari mwaka wa 2022 katika Shule ya Upili ya Kiptengwer na kupata alama ya B+ katika Kiswahili. Nina uzoefu wa kuhudumia wateja kwa miaka miwili nikiwa mhudumu katika maktaba ya kijiji chetu.",
      "Ninajitahidi kufanya kazi kwa bidii, uaminifu na uvumilivu. Ninaweza kuzungumza Kiswahili, Kiingereza na Kiluo.",
      missing
        ? "?"
        : "Nimeambatisha nakala za vyeti vyangu na jina la mdhamini. Natumaini ombi langu litapewa kipaumbele. Ninangojea kuitwa kwa mahojiano.",
      "Wako mwaminifu,\nAchieng Otieno.",
    ],
    { title: "Barua ya kuomba kazi", source: "Mfano wa barua rasmi" },
  );

const baruaFlow = (missing: boolean) =>
  flow(
    "Muundo wa barua ya kuomba kazi",
    [
      [
        "Anwani ya mwandishi na tarehe",
        "Andika anwani yako upande wa kulia juu, kisha tarehe chini yake.",
        "house",
      ],
      [
        "Anwani ya mwandikiwa",
        "Andika cheo na anwani ya anayepokea barua upande wa kushoto.",
        "people",
      ],
      [
        "Salamu",
        'Anza kwa "Ndugu Meneja," au "Bwana/Bibi" ikifuatwa na koma.',
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Kichwa cha barua",
            'Andika "YAH:" ikifuatwa na mada kwa herufi kubwa na kupigiwa mstari.',
            "search",
          ],
      [
        "Utangulizi na mwili",
        "Taja tangazo ulilolisoma, eleza elimu, uzoefu na sifa zako.",
        "layers",
      ],
      [
        "Hitimisho",
        "Onyesha matumaini na uwe tayari kuitwa kwa mahojiano.",
        "check",
      ],
      [
        "Kimalizio na sahihi",
        'Andika "Wako mwaminifu," kisha jina lako kamili.',
        "shield",
      ],
    ],
    { caption: "Barua rasmi hufuata mpangilio huu kila mara." },
  );

const baruaTable = (missing: boolean) =>
  table(
    ["Sehemu", "Mahali", "Mfano"],
    [
      ["Anwani ya mwandishi", "Kulia juu", "S.L.P. 245, 20100 NAKURU."],
      ["Tarehe", "Chini ya anwani", "12 Novemba 2026"],
      ["Anwani ya mwandikiwa", "Kushoto", "Meneja wa Rasilimali Watu"],
      ["Salamu", "Baada ya anwani", "Ndugu Meneja,"],
      [
        "Kichwa cha barua",
        "Katikati",
        missing ? "?" : "YAH: KUOMBA KAZI YA MUUZAJI VITABU",
      ],
      ["Kimalizio", "Mwisho wa barua", "Wako mwaminifu,"],
    ],
    "Sehemu za barua rasmi",
  );

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja: shajara                                         */
/* ------------------------------------------------------------------ */

const shajaraMfano = passage(
  "prose",
  [
    "Jumatatu, 2 Novemba 2026\nSaa tatu usiku, chumbani mwangu",
    "Mpenzi shajara,",
    "Leo ilikuwa siku ya furaha sana. Asubuhi, mwalimu wetu wa Kiswahili alitangaza kwamba mimi ndiye mshindi wa shindano la insha katika kaunti yetu. Nilishangaa sana, moyo wangu ukidunda kwa kasi!",
    "Mchana, rafiki yangu Wambui alinikumbatia na kunipongeza. Nilimpigia mama simu jioni naye alifurahi hadi akalia. Nimeamua kuendelea kusoma kwa bidii.",
    "Kesho nitamshukuru mwalimu wangu.",
    "Usiku mwema,\nNeema.",
  ],
  { title: "Ukurasa wa shajara ya Neema" },
);

const shajaraTable = (missing: boolean) =>
  table(
    ["Sehemu ya shajara", "Maelezo", "Mfano"],
    [
      ["Tarehe na siku", "Huandikwa juu", "Jumatatu, 2 Novemba 2026"],
      ["Salamu", "Humwita shajara kama rafiki", "Mpenzi shajara,"],
      [
        "Matukio",
        "Mambo yaliyotokea siku hiyo",
        "Mimi ndiye mshindi wa insha.",
      ],
      [
        "Hisia na mawazo",
        "Jinsi mwandishi alivyohisi",
        missing ? "?" : "Nilishangaa sana na nikafurahi.",
      ],
      [
        "Mpango wa kesho",
        "Matarajio ya siku inayofuata",
        "Kesho nitamshukuru mwalimu.",
      ],
      ["Kimalizio", "Jina la mwandishi", "Usiku mwema, Neema."],
    ],
    "Sehemu za shajara",
  );

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja: insha                                           */
/* ------------------------------------------------------------------ */

const methaliTable = (missing: boolean) =>
  table(
    ["Methali", "Maana", "Funzo"],
    [
      [
        "Haba na haba hujaza kibaba",
        "Vitu vidogo vinavyokusanywa hujaa kuwa vingi",
        "Akiba",
      ],
      [
        "Subira huvuta heri",
        "Uvumilivu huleta mafanikio",
        missing ? "?" : "Uvumilivu",
      ],
      [
        "Umoja ni nguvu, utengano ni udhaifu",
        "Watu wakishirikiana hupata nguvu",
        "Ushirikiano",
      ],
      [
        "Mgeni njoo, mwenyeji apone",
        "Wageni huleta baraka kwa wenyeji",
        "Ukarimu",
      ],
      [
        "Mchumia juani hulia kivulini",
        "Anayefanya kazi kwa bidii hufurahia baadaye",
        "Bidii",
      ],
    ],
    "Methali na funzo lake",
  );

const inshaMethali = passage(
  "prose",
  [
    "Methali: Haba na haba hujaza kibaba.",
    "Kijijini Kapsabet aliishi mvulana mmoja aitwaye Kiprono. Alikuwa na ndoto ya kununua baiskeli mpya ili apande kwenda shuleni. Hata hivyo, baba yake alikuwa mkulima mdogo asiyeweza kumnunulia.",
    'Kiprono alianza kuweka akiba ya shilingi tano kila siku aliyopewa kama pesa ya chai. Marafiki zake walimcheka wakisema, "Utapata nini kwa shilingi tano?" Yeye hakukata tamaa.',
    "Baada ya mwaka mmoja, alifungua sanduku lake na kukuta KSh 1,800. Alinunua baiskeli na kuipaka rangi ya samawati. Marafiki wake walistaajabu.",
    "Kwa kweli, haba na haba hujaza kibaba. Kuweka akiba kidogo kidogo huleta mafanikio makubwa.",
  ],
  { title: "Haba na haba", source: "Mfano wa insha ya methali" },
);

const inshaSehemuTable = (missing: boolean) =>
  table(
    ["Sehemu", "Kazi yake", "Maelezo"],
    [
      [
        "Utangulizi",
        "Kutaja methali na kuvutia msomaji",
        "Anza kwa kuonyesha mahali, wahusika na tatizo",
      ],
      [
        "Mwili",
        "Kusimulia kisa kinachoonyesha maana ya methali",
        "Kisa lazima kihusiane moja kwa moja na methali",
      ],
      [
        "Hitimisho",
        "Kuonyesha funzo",
        missing ? "?" : "Maliza kwa kurudia methali na funzo lake",
      ],
    ],
    "Muundo wa insha ya methali",
  );

const mazungumzoMfano = passage(
  "prose",
  [
    'Mvua ilikuwa inanyesha kwa nguvu tulipofika sokoni Gikomba. Mama alinishika mkono na kusema, "Baraka, usiniache hata kidogo!"',
    'Tuliposimama kwa muuza nguo, alimuuliza, "Shati hili ni bei gani?"',
    '"Ni shilingi mia nne tu, mama," muuzaji akajibu kwa tabasamu.',
    'Mama aling\'aka, "Mia nne! Hiyo ni ghali mno! Naomba unipunguzie."',
    "Mwishowe waliafikiana na tukaondoka tukiwa na furaha.",
  ],
  { title: "Sokoni Gikomba" },
);

const mazungumzoTable = (missing: boolean) =>
  table(
    ["Kanuni", "Mfano"],
    [
      [
        "Weka alama za nukuu kuzunguka maneno ya msemaji",
        '"Nimefika," alisema Neema.',
      ],
      [
        "Mwanzo wa maneno ya msemaji huanza kwa herufi kubwa",
        'Mama alisema, "Njoo hapa."',
      ],
      [
        "Tumia koma kabla ya nukuu",
        missing ? "?" : 'Baba aliuliza, "Uko wapi?"',
      ],
      ["Mzungumzaji mpya, aya mpya", "Kila msemaji huanza mstari mpya."],
    ],
    "Kanuni za mazungumzo katika insha",
  );

/* ------------------------------------------------------------------ */
/* 1. Barua ya kuomba kazi                                            */
/* ------------------------------------------------------------------ */

const baruaKazi = makeConcept({
  slug: "k9-barua-ya-kuomba-kazi",
  title: "Barua ya kuomba kazi",
  summary: "Andika barua rasmi ya kuomba kazi kwa muundo na lugha inayofaa.",
  lesson: {
    objectives: [
      "Kutambua sehemu za barua ya kuomba kazi",
      "Kupanga sehemu hizo kwa mpangilio sahihi",
      "Kuandika barua ya kuomba kazi kwa lugha ya heshima",
    ],
    explanation: [
      "Barua ya kuomba kazi ni barua rasmi inayoandikwa kwa mwajiri ili kuomba nafasi ya kazi iliyotangazwa. Lengo lake ni kumshawishi mwajiri kwamba wewe ndiye mtu anayefaa. Kwa hiyo lazima iwe na lugha ya heshima, ya wazi na isiyo na makosa ya kisarufi.",
      'Muundo wake una sehemu kuu saba. Kwanza ni anwani ya mwandishi upande wa kulia juu, kisha tarehe. Pili ni anwani ya mwandikiwa upande wa kushoto. Tatu ni salamu, kwa mfano "Ndugu Meneja,". Nne ni kichwa cha barua kinachoanzia na "YAH:" na kuandikwa kwa herufi kubwa. Tano ni mwili wa barua, sita ni hitimisho na saba ni kimalizio chenye sahihi na jina kamili.',
      "Katika mwili wa barua, aya ya kwanza hutaja tangazo ulilolisoma na nafasi unayoomba. Aya ya pili hutoa maelezo kukuhusu: jina, umri, elimu na uzoefu. Aya ya tatu huonyesha sifa na tabia zako njema, kama uaminifu na bidii. Hitimisho huonyesha kwamba umeambatisha vyeti na uko tayari kuhojiwa.",
      'Mwandishi hapaswi kutumia lugha ya mtaani au vifupisho vya ujumbe mfupi wa simu. Tumia maneno kama "ninaomba", "kwa heshima" na "wako mwaminifu". Soma barua yako tena kabla ya kuituma ili kuhakikisha hakuna makosa ya tahajia au alama za uandishi.',
    ],
    keyFacts: [
      {
        title: "Anwani",
        statement:
          "Anwani ya mwandishi iko kulia juu na ya mwandikiwa iko kushoto.",
      },
      {
        title: "Kichwa",
        statement: "Huanza na YAH: na huandikwa kwa herufi kubwa.",
      },
      {
        title: "Kimalizio",
        statement: "Wako mwaminifu, ikifuatwa na jina kamili la mwandishi.",
      },
    ],
    workedExample: {
      problem: "Ni kimalizio kipi kinafaa katika barua ya kuomba kazi?",
      diagram: baruaFlow(false),
      steps: [
        "Barua ya kuomba kazi ni barua rasmi.",
        'Barua rasmi humalizika kwa "Wako mwaminifu,".',
        "Kisha huandikwa jina kamili la mwandishi.",
      ],
      answer: "Wako mwaminifu, Achieng Otieno.",
    },
    commonMistakes: [
      'Kutumia salamu za kirafiki kama "Rafiki yangu mpendwa" katika barua rasmi',
      "Kusahau kichwa cha barua (YAH:)",
      "Kuandika anwani ya mwandikiwa upande wa kulia badala ya kushoto",
    ],
    realLifeLink:
      "Utakapomaliza masomo, utahitaji kuandika barua ya kuomba kazi, kazi ya kujitolea au nafasi ya masomo.",
    diagrams: [barua(false), baruaFlow(false), baruaTable(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua rasmi",
      statement:
        "Anwani, tarehe, anwani ya mwandikiwa, salamu, YAH, mwili, hitimisho na kimalizio.",
    },
    {
      kind: "convention",
      title: "Lugha",
      statement:
        "Tumia lugha ya heshima, sanifu na isiyo na vifupisho vya simu.",
    },
  ],
  questions: [
    vq({
      key: "kis9-kazi-1",
      difficulty: "foundation",
      prompt: "Soma barua. Achieng anaomba kazi gani?",
      diagram: barua(false),
      answer: mcq(["Muuzaji vitabu", "Mwalimu", "Daktari", "Mkulima"], 0),
      finalAnswer: "Muuzaji vitabu",
      steps: [
        s(
          "Kichwa cha barua kinasema KUOMBA KAZI YA MUUZAJI VITABU",
          "Hiyo ndiyo nafasi anayoomba.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kazi-2",
      difficulty: "foundation",
      prompt: "Barua ya kuomba kazi humalizika kwa maneno gani?",
      diagram: baruaTable(false),
      answer: mcq(
        ["Wako mwaminifu", "Wako mpenzi", "Nakupenda", "Kwaheri rafiki"],
        0,
      ),
      finalAnswer: "Wako mwaminifu",
      steps: [
        s(
          'Barua rasmi hutumia "Wako mwaminifu"',
          "Maneno mengine ni ya barua za kirafiki.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kazi-3",
      difficulty: "standard",
      prompt: "Mchoro unaonyesha muundo wa barua. Hatua inayokosekana ni ipi?",
      diagram: baruaFlow(true),
      answer: mcq(["Kichwa cha barua", "Methali", "Wimbo", "Shairi"], 0),
      finalAnswer: "Kichwa cha barua",
      steps: [
        s(
          "Baada ya salamu huja kichwa cha barua",
          "Kichwa huandikwa YAH: na mada.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kazi-4",
      difficulty: "standard",
      prompt: "Katika barua, aya ya mwisho inafanya nini?",
      diagram: barua(true),
      answer: mcq(
        [
          "Inaonyesha matumaini na utayari wa kuitwa kwa mahojiano",
          "Inaeleza tangazo la kazi",
          "Inaeleza jina na umri",
          "Inaomba msamaha",
        ],
        0,
      ),
      finalAnswer: "Inaonyesha matumaini na utayari wa kuitwa kwa mahojiano",
      steps: [
        s(
          "Hitimisho huonyesha matumaini",
          "Mwandishi huongeza kuwa ameambatisha vyeti.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kazi-5",
      difficulty: "standard",
      prompt: "Neno linalotumika kuanzia kichwa cha barua rasmi ni lipi?",
      diagram: baruaTable(true),
      answer: text(["YAH", "YAH:", "yah", "yah:"]),
      finalAnswer: "YAH:",
      steps: [
        s("Kichwa huanza na YAH:", "Hufuatwa na mada kwa herufi kubwa.", "B1"),
      ],
    }),
    vq({
      key: "kis9-kazi-6",
      difficulty: "advanced",
      prompt: "Kwa nini barua ya kuomba kazi haipaswi kutumia lugha ya mtaani?",
      diagram: barua(false),
      answer: mcq(
        [
          "Kwa sababu ni barua rasmi na mwajiri anatarajia heshima na lugha sanifu",
          "Kwa sababu lugha ya mtaani ni ngumu",
          "Kwa sababu barua inapaswa kuwa ndefu",
          "Kwa sababu mwajiri hapendi kusoma",
        ],
        0,
      ),
      finalAnswer:
        "Kwa sababu ni barua rasmi na mwajiri anatarajia heshima na lugha sanifu",
      steps: [
        s("Barua ya kuomba kazi ni rasmi", "Inahitaji heshima na uwazi.", "M1"),
        s(
          "Lugha sanifu inamshawishi mwajiri",
          "Inaonyesha mwandishi ana nidhamu.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Shajara                                                         */
/* ------------------------------------------------------------------ */

const shajara = makeConcept({
  slug: "k9-shajara",
  title: "Shajara",
  summary:
    "Andika shajara kwa mpangilio wa tarehe, matukio, hisia na mawazo ya mwandishi.",
  lesson: {
    objectives: [
      "Kueleza shajara ni nini na kazi yake",
      "Kutambua sehemu za ukurasa wa shajara",
      "Kuandika ukurasa wa shajara kwa mtindo wa nafsi ya kwanza",
    ],
    explanation: [
      "Shajara ni kitabu ambamo mtu huandika matukio ya kila siku, mawazo na hisia zake binafsi. Ni maandishi ya kibinafsi, kwa hivyo mwandishi huandika kwa uhuru zaidi kuliko katika barua rasmi. Shajara husaidia kukumbuka mambo yaliyopita, kupanga siku zijazo na kutuliza moyo.",
      'Ukurasa wa shajara huanza kwa tarehe na siku, kwa mfano "Jumatatu, 2 Novemba 2026". Mwandishi anaweza pia kuandika mahali na saa. Mara nyingi hutumia salamu kama "Mpenzi shajara," kana kwamba anamwandikia rafiki wa karibu.',
      "Sehemu ya kati ya ukurasa ina matukio ya siku hiyo yaliyopangwa kwa mfuatano wa wakati, kutoka asubuhi hadi usiku. Mwandishi hutumia nafsi ya kwanza (mimi, nilifanya, nilihisi) na wakati uliopita. Pia huelezea hisia zake: furaha, hofu, huzuni au fahari.",
      'Hitimisho la ukurasa linaweza kuwa mpango wa kesho au maazimio, kisha jina au kimalizio kifupi kama "Usiku mwema,". Shajara haihitaji kuwa ndefu, lakini lazima iwe wazi na yenye ukweli. Tofauti na insha, haina kichwa wala muundo wa aya kali.',
    ],
    keyFacts: [
      {
        title: "Shajara",
        statement:
          "Kitabu cha kibinafsi cha kuandika matukio, mawazo na hisia za kila siku.",
      },
      {
        title: "Mtindo",
        statement: "Nafsi ya kwanza na wakati uliopita: nilienda, nilifurahi.",
      },
      { title: "Tarehe", statement: "Kila ukurasa huanza kwa siku na tarehe." },
    ],
    workedExample: {
      problem:
        "Ni sehemu ipi ya ukurasa wa shajara inayoonyesha hisia za mwandishi?",
      diagram: shajaraTable(false),
      steps: [
        "Angalia jedwali la sehemu za shajara.",
        "Sehemu ya hisia na mawazo inaeleza jinsi mwandishi alivyohisi.",
        'Mfano: "Nilishangaa sana na nikafurahi."',
      ],
      answer: "Hisia na mawazo",
    },
    commonMistakes: [
      "Kusahau kuandika tarehe na siku",
      "Kutumia nafsi ya tatu badala ya ya kwanza: Neema alienda badala ya Nilienda",
      "Kuandika matukio bila hisia za mwandishi",
    ],
    realLifeLink:
      "Wanafunzi wengi huandika shajara kuhusu safari ya shule, siku ya michezo au matukio ya familia. Hukumbusha mambo mengi baadaye.",
    diagrams: [
      shajaraMfano,
      shajaraTable(false),
      img(
        LANG_IMG.library,
        "Wanafunzi wakisoma maktabani",
        "Wengi huandika shajara baada ya kusoma.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Mtindo wa shajara",
      statement:
        "Andika kwa nafsi ya kwanza, wakati uliopita, na uonyeshe hisia zako.",
    },
    {
      kind: "convention",
      title: "Kuanza ukurasa",
      statement: "Kila ukurasa huanza kwa siku na tarehe.",
    },
  ],
  questions: [
    vq({
      key: "kis9-shajara-1",
      difficulty: "foundation",
      prompt: "Ukurasa wa shajara huanza kwa nini?",
      diagram: shajaraTable(false),
      answer: mcq(
        [
          "Tarehe na siku",
          "Anwani ya mwandikiwa",
          "Methali",
          "Kichwa cha YAH:",
        ],
        0,
      ),
      finalAnswer: "Tarehe na siku",
      steps: [
        s(
          "Shajara huanza kwa siku na tarehe",
          "Hii husaidia kupanga matukio.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-shajara-2",
      difficulty: "foundation",
      prompt: "Shajara huandikwa kwa nafsi ipi?",
      answer: mcq(["Ya kwanza", "Ya pili", "Ya tatu", "Hakuna nafsi"], 0),
      finalAnswer: "Ya kwanza",
      steps: [
        s(
          "Mwandishi anaeleza mambo yake mwenyewe",
          "Hutumia mimi, nilifanya, nilihisi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-shajara-3",
      difficulty: "standard",
      prompt: "Soma shajara ya Neema. Kwa nini Neema alifurahi siku hiyo?",
      diagram: shajaraMfano,
      answer: mcq(
        [
          "Alishinda shindano la insha katika kaunti",
          "Alipewa zawadi ya simu",
          "Alienda safarini",
          "Alipata kazi",
        ],
        0,
      ),
      finalAnswer: "Alishinda shindano la insha katika kaunti",
      steps: [
        s(
          "Mwalimu alitangaza kuwa Neema ni mshindi",
          "Hiyo ndiyo sababu ya furaha yake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-shajara-4",
      difficulty: "standard",
      prompt:
        "Jedwali linaonyesha sehemu za shajara. Ni sentensi ipi kati ya hizi inaonyesha hisia?",
      diagram: shajaraTable(true),
      answer: mcq(
        [
          "Nilishangaa sana na nikafurahi.",
          "Jumatatu, 2 Novemba 2026",
          "Mpenzi shajara,",
          "Usiku mwema, Neema.",
        ],
        0,
      ),
      finalAnswer: "Nilishangaa sana na nikafurahi.",
      steps: [
        s(
          "Kushangaa na kufurahi ni hisia",
          "Zingine ni tarehe, salamu na kimalizio.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-shajara-5",
      difficulty: "standard",
      prompt: "Neema alipanga nini kufanya kesho?",
      diagram: shajaraMfano,
      answer: text([
        "kumshukuru mwalimu",
        "kumshukuru mwalimu wake",
        "atamshukuru mwalimu",
        "kumshukuru mwalimu wake wa kiswahili",
      ]),
      finalAnswer: "Kumshukuru mwalimu wake",
      steps: [
        s(
          "Alisema: Kesho nitamshukuru mwalimu wangu",
          "Hilo ni mpango wa siku inayofuata.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-shajara-6",
      difficulty: "advanced",
      prompt: "Ni kipi kinafanya shajara kuwa tofauti na insha ya kawaida?",
      diagram: shajaraMfano,
      answer: mcq(
        [
          "Ni ya kibinafsi, ina tarehe, nafsi ya kwanza na hisia za mwandishi",
          "Ina kichwa na aya nyingi",
          "Huandikwa kwa nafsi ya tatu",
          "Haina matukio",
        ],
        0,
      ),
      finalAnswer:
        "Ni ya kibinafsi, ina tarehe, nafsi ya kwanza na hisia za mwandishi",
      steps: [
        s(
          "Shajara huandikwa na mwandishi kuhusu maisha yake",
          "Hutumia nafsi ya kwanza.",
          "M1",
        ),
        s("Ina tarehe na hisia", "Insha ya kawaida haitegemei tarehe.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Insha ya methali                                                */
/* ------------------------------------------------------------------ */

const inshaYaMethali = makeConcept({
  slug: "k9-insha-ya-methali",
  title: "Insha ya methali",
  summary:
    "Andika insha ya methali kwa kusimulia kisa kinachoonyesha maana na funzo la methali.",
  lesson: {
    objectives: [
      "Kueleza maana na funzo la methali mbalimbali",
      "Kupanga insha ya methali katika utangulizi, mwili na hitimisho",
      "Kuandika kisa kinachofungamana na methali",
    ],
    explanation: [
      'Insha ya methali ni insha ambayo mwandishi hupewa methali na kutakiwa kuandika kisa kinachoonyesha maana yake. Kisa hicho lazima kioanishe wazi methali, vinginevyo insha haitakuwa na uhusiano na mada. Kwa mfano, methali "Haba na haba hujaza kibaba" inaweza kuwa insha kuhusu mtoto aliyeweka akiba.',
      'Hatua ya kwanza ni kuelewa maana ya methali. Jiulize: methali hii inafundisha nini? "Subira huvuta heri" inafundisha uvumilivu, "Umoja ni nguvu" ushirikiano na "Mchumia juani hulia kivulini" bidii. Hatua ya pili ni kubuni kisa chenye wahusika, mahali, tatizo na suluhisho linaloonyesha funzo.',
      "Insha ina sehemu tatu. Utangulizi hutambulisha wahusika na mahali. Mwili husimulia kisa kwa mpangilio, kuonyesha tatizo na jinsi lilivyotatuliwa kulingana na methali. Hitimisho hurudia methali na kutaja funzo. Mwalimu atatafuta uhusiano kati ya kisa na methali.",
      "Tumia lugha fasaha, sentensi zenye kueleweka na alama sahihi za uandishi. Epuka kuandika methali tu mwishoni bila kisa kuhusiana nayo. Insha nzuri huvutia msomaji kwa wahusika wa Kikenya, majina na mazingira halisi kama kijiji, soko na shule.",
    ],
    keyFacts: [
      {
        title: "Methali",
        statement: "Msemo mfupi wenye hekima unaofundisha maadili ya jamii.",
      },
      {
        title: "Muundo",
        statement: "Utangulizi, mwili (kisa) na hitimisho (funzo).",
      },
      {
        title: "Uhusiano",
        statement: "Kisa lazima kionyeshe maana ya methali waziwazi.",
      },
    ],
    workedExample: {
      problem: 'Ni funzo gani ambalo methali "Subira huvuta heri" inafundisha?',
      diagram: methaliTable(false),
      steps: [
        "Soma methali na maana yake: uvumilivu huleta mafanikio.",
        "Tafuta funzo kuu.",
        "Funzo ni uvumilivu.",
      ],
      answer: "Uvumilivu",
    },
    commonMistakes: [
      "Kuandika kisa kisichohusiana na methali",
      "Kusahau hitimisho linalotaja funzo",
      "Kuandika methali tu bila kuieleza kupitia kisa",
    ],
    realLifeLink:
      "Methali husemwa nyumbani na shuleni kila siku. Kuelewa maana yake hukusaidia kuzungumza na kuandika kwa busara.",
    diagrams: [methaliTable(false), inshaSehemuTable(false), inshaMethali],
  },
  principles: [
    {
      kind: "principle",
      title: "Uhusiano wa kisa na methali",
      statement: "Kisa chote kinapaswa kuonyesha maana ya methali.",
    },
    {
      kind: "convention",
      title: "Muundo",
      statement: "Insha ina utangulizi, mwili na hitimisho.",
    },
  ],
  questions: [
    vq({
      key: "kis9-methali-1",
      difficulty: "foundation",
      prompt: 'Methali "Umoja ni nguvu, utengano ni udhaifu" inafundisha nini?',
      diagram: methaliTable(false),
      answer: mcq(["Ushirikiano", "Uvivu", "Ubinafsi", "Uongo"], 0),
      finalAnswer: "Ushirikiano",
      steps: [
        s("Watu wakishirikiana wana nguvu", "Funzo ni ushirikiano.", "B1"),
      ],
    }),
    vq({
      key: "kis9-methali-2",
      difficulty: "foundation",
      prompt: "Insha ya methali ina sehemu ngapi kuu?",
      diagram: inshaSehemuTable(false),
      answer: mcq(["Tatu", "Mbili", "Tano", "Nane"], 0),
      finalAnswer: "Tatu",
      steps: [s("Utangulizi, mwili na hitimisho", "Ni sehemu tatu.", "B1")],
    }),
    vq({
      key: "kis9-methali-3",
      difficulty: "standard",
      prompt: 'Katika jedwali, funzo la "Subira huvuta heri" ni lipi?',
      diagram: methaliTable(true),
      answer: mcq(["Uvumilivu", "Akiba", "Ukarimu", "Bidii"], 0),
      finalAnswer: "Uvumilivu",
      steps: [s("Subira ni uvumilivu", "Uvumilivu huleta mafanikio.", "B1")],
    }),
    vq({
      key: "kis9-methali-4",
      difficulty: "standard",
      prompt: "Soma insha. Kiprono alinunua baiskeli kwa njia gani?",
      diagram: inshaMethali,
      answer: mcq(
        [
          "Kwa kuweka akiba ya shilingi tano kila siku",
          "Alipewa na babake",
          "Alishinda bahati nasibu",
          "Aliiba pesa",
        ],
        0,
      ),
      finalAnswer: "Kwa kuweka akiba ya shilingi tano kila siku",
      steps: [
        s(
          "Alihifadhi shilingi tano kila siku kwa mwaka mmoja",
          "Alipata KSh 1,800.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-methali-5",
      difficulty: "standard",
      prompt:
        "Sehemu ya mwisho ya insha ya methali inaitwa nini na inafanya nini?",
      diagram: inshaSehemuTable(true),
      answer: mcq(
        [
          "Hitimisho: hurudia methali na kutaja funzo",
          "Utangulizi: hutambulisha wahusika",
          "Mwili: husimulia kisa",
          "Kichwa: hutaja jina la insha",
        ],
        0,
      ),
      finalAnswer: "Hitimisho: hurudia methali na kutaja funzo",
      steps: [
        s("Mwisho wa insha ni hitimisho", "Hutaja funzo la methali.", "B1"),
      ],
    }),
    vq({
      key: "kis9-methali-6",
      difficulty: "advanced",
      prompt:
        'Mwanafunzi aliandika insha ya methali "Mchumia juani hulia kivulini" kuhusu mtoto aliyecheza siku zote. Je, insha hiyo inafaa?',
      diagram: methaliTable(false),
      answer: mcq(
        [
          "Hapana, kisa kinapaswa kuonyesha kwamba bidii ya sasa huleta furaha baadaye",
          "Ndiyo, kwa sababu kisa chochote kinafaa",
          "Ndiyo, kwa sababu insha ni ndefu",
          "Hapana, kwa sababu methali ni fupi",
        ],
        0,
      ),
      finalAnswer:
        "Hapana, kisa kinapaswa kuonyesha kwamba bidii ya sasa huleta furaha baadaye",
      steps: [
        s("Methali inafundisha bidii", "Mchumia juani ni mwenye bidii.", "M1"),
        s(
          "Kisa cha uvivu hakilingani na methali",
          "Kinapaswa kuonyesha bidii na matokeo yake.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Insha ya masimulizi yenye mazungumzo                            */
/* ------------------------------------------------------------------ */

const inshaMazungumzo = makeConcept({
  slug: "k9-insha-ya-masimulizi-yenye-mazungumzo",
  title: "Insha ya masimulizi yenye mazungumzo",
  summary:
    "Andika insha ya masimulizi inayotumia mazungumzo kwa kutumia alama za nukuu na vitenzi vya kusema.",
  lesson: {
    objectives: [
      "Kuandika mazungumzo ndani ya insha kwa alama sahihi",
      "Kutumia vitenzi mbalimbali vya kusema",
      "Kuunganisha masimulizi na mazungumzo kwa ufasaha",
    ],
    explanation: [
      "Insha ya masimulizi huelezea tukio kwa mfuatano. Inapoongezewa mazungumzo, wahusika huonekana halisi na msomaji huhisi kama yupo hapo. Hata hivyo, mazungumzo yanapaswa kuwa machache na yenye kuendeleza hadithi, si kujaza ukurasa.",
      'Maneno halisi ya mhusika huwekwa ndani ya alama za nukuu (" "). Kabla ya nukuu huja koma baada ya kitenzi cha kusema: Mama alisema, "Njoo hapa." Neno la kwanza ndani ya nukuu huanza kwa herufi kubwa. Kila mzungumzaji mpya huanza kwa aya mpya ili msomaji ajue nani anaongea.',
      'Epuka kutumia "alisema" kila wakati. Tumia vitenzi vingine kuonyesha hisia: aliuliza, alijibu, alipiga kelele, alinong\'ona, aling\'aka, alicheka. Kitenzi sahihi huonyesha jinsi mhusika alivyohisi. Kwa mfano, "Aling\'aka" huonyesha hasira.',
      'Tumia pia maelezo ya mandhari na hisia kati ya mazungumzo, kama vile "Mvua ilikuwa inanyesha kwa nguvu". Hii hufanya insha iwe hai. Hakikisha mazungumzo yanahusiana na kisa na si maneno ya kurudiwa tu.',
    ],
    keyFacts: [
      {
        title: "Alama za nukuu",
        statement: 'Maneno halisi ya msemaji huwekwa kati ya " ".',
      },
      {
        title: "Aya mpya",
        statement: "Kila mzungumzaji mpya huanza kwa aya mpya.",
      },
      {
        title: "Vitenzi vya kusema",
        statement: "aliuliza, alijibu, alinong'ona, aling'aka, alicheka",
      },
    ],
    workedExample: {
      problem: "Andika kwa usahihi: Mama alisema njoo hapa.",
      diagram: mazungumzoTable(false),
      steps: [
        'Weka koma baada ya "alisema".',
        "Weka maneno ya mama ndani ya alama za nukuu.",
        "Anza maneno ya mama kwa herufi kubwa na umalize kwa nukta ndani ya nukuu.",
      ],
      answer: 'Mama alisema, "Njoo hapa."',
    },
    commonMistakes: [
      "Kusahau alama za nukuu kuzunguka maneno halisi",
      "Kuendelea kwenye aya ileile wakati mzungumzaji anabadilika",
      'Kutumia "alisema" kila mara bila kubadilisha vitenzi',
    ],
    realLifeLink:
      "Unaposimulia rafiki kilichotokea sokoni au nyumbani, unataja maneno ya watu wengine. Katika insha, unayaandika kwa alama za nukuu.",
    diagrams: [
      mazungumzoMfano,
      mazungumzoTable(false),
      img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi nchini Kenya",
        "Soko ni mahali pazuri pa mazungumzo ya wauzaji na wanunuzi.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Alama za nukuu",
      statement:
        "Maneno ya msemaji huwekwa katika alama za nukuu, na kila msemaji mpya huanza aya mpya.",
    },
    {
      kind: "principle",
      title: "Mazungumzo yenye kusudi",
      statement:
        "Mazungumzo yanapaswa kuendeleza kisa na kuonyesha tabia za wahusika.",
    },
  ],
  questions: [
    vq({
      key: "kis9-mazungumzo-1",
      difficulty: "foundation",
      prompt: "Maneno halisi ya msemaji huwekwa katika alama gani?",
      diagram: mazungumzoTable(false),
      answer: mcq(
        ["Alama za nukuu", "Mabano", "Alama ya kuuliza tu", "Nukta mbili"],
        0,
      ),
      finalAnswer: "Alama za nukuu",
      steps: [
        s(
          'Maneno halisi huwekwa ndani ya " "',
          "Hii huonyesha anayeongea.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mazungumzo-2",
      difficulty: "foundation",
      prompt: "Mzungumzaji mpya anapoanza kuongea, mwandishi afanye nini?",
      diagram: mazungumzoTable(false),
      answer: mcq(
        [
          "Aanze aya mpya",
          "Aendelee kwenye aya ileile",
          "Aache mazungumzo",
          "Atumie herufi ndogo",
        ],
        0,
      ),
      finalAnswer: "Aanze aya mpya",
      steps: [
        s(
          "Kila msemaji ana aya yake",
          "Msomaji hutambua mzungumzaji kwa urahisi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mazungumzo-3",
      difficulty: "standard",
      prompt: "Ni sentensi ipi imeandikwa kwa usahihi?",
      diagram: mazungumzoTable(true),
      answer: mcq(
        [
          'Baba aliuliza, "Uko wapi?"',
          "Baba aliuliza Uko wapi?",
          'Baba aliuliza "uko wapi".',
          '"Baba aliuliza, Uko wapi?"',
        ],
        0,
      ),
      finalAnswer: 'Baba aliuliza, "Uko wapi?"',
      steps: [
        s(
          "Koma baada ya kitenzi cha kusema na nukuu kwa maneno halisi",
          "Swali linaishia na alama ya kuuliza ndani ya nukuu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mazungumzo-4",
      difficulty: "standard",
      prompt:
        "Soma kifungu. Kitenzi kipi kinaonyesha kwamba mama alikuwa na hasira?",
      diagram: mazungumzoMfano,
      answer: mcq(["aling'aka", "alishika", "alisimama", "akajibu"], 0),
      finalAnswer: "aling'aka",
      steps: [
        s(
          "Aling'aka ni kutoa sauti kwa hasira",
          "Mama alisema bei ni ghali mno.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mazungumzo-5",
      difficulty: "standard",
      prompt: "Panga maneno haya vizuri. Chagua sentensi sahihi.",
      diagram: sentenceSim(
        ["Mama", "aliuliza,", '"Shati', "hili", "ni", "bei", 'gani?"'],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          'Mama aliuliza, "Shati hili ni bei gani?"',
          "Shati hili ni bei gani? Mama aliuliza,",
          'Aliuliza Mama, "hili Shati ni bei gani?"',
          "Bei gani ni hili shati Mama aliuliza?",
        ],
        0,
      ),
      finalAnswer: 'Mama aliuliza, "Shati hili ni bei gani?"',
      steps: [
        s(
          "Mtenda, kitenzi cha kusema, kisha nukuu",
          "Mpangilio huu una alama sahihi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-mazungumzo-6",
      difficulty: "advanced",
      prompt:
        "Kwa nini mwandishi wa insha ya masimulizi anapaswa kubadilisha vitenzi vya kusema?",
      diagram: mazungumzoMfano,
      answer: mcq(
        [
          "Ili kuonyesha hisia za wahusika na kuifanya insha iwe hai",
          "Ili insha iwe fupi",
          "Ili kuepuka alama za nukuu",
          'Kwa sababu "alisema" ni kosa',
        ],
        0,
      ),
      finalAnswer: "Ili kuonyesha hisia za wahusika na kuifanya insha iwe hai",
      steps: [
        s(
          "Vitenzi tofauti huonyesha hisia",
          "Aling'aka, alinong'ona na alicheka huonyesha hali tofauti.",
          "M1",
        ),
        s("Insha hupendeza zaidi", "Msomaji huhisi kuwepo kwenye tukio.", "A1"),
      ],
    }),
  ],
});

export const kuandika9: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "uandishi-wa-kiuamilifu",
      title: "Uandishi wa kiuamilifu",
      description: "Barua ya kuomba kazi na shajara.",
      concepts: [baruaKazi, shajara],
    },
    {
      slug: "insha-za-kubuni",
      title: "Insha za kubuni",
      description: "Insha ya methali na insha ya masimulizi yenye mazungumzo.",
      concepts: [inshaYaMethali, inshaMazungumzo],
    },
  ],
};
