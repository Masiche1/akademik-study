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
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 8, mkondo: Kusoma.
 * Vijalizo: kusoma kwa ufahamu; kusoma kwa kina. */

/* ------------------------------------------------------------------ */
/* Vifungu na michoro ya pamoja                                       */
/* ------------------------------------------------------------------ */

const mazingiraPassage = passage(
  "prose",
  [
    "Shule ya Msingi ya Mwatate iko karibu na mto mdogo. Miaka mitatu iliyopita, mazingira ya shule yalikuwa chafu. Taka zilitapakaa uwanjani, na mifuko ya plastiki ilining'inia kwenye ua.",
    "Mwalimu Mkuu, Bi. Achieng, aliwaita wanafunzi wote kwenye mkutano. Aliwaeleza kuwa uchafu husababisha magonjwa kama kuhara na malaria. Aliwahimiza kila mmoja ashiriki katika usafi.",
    "Wanafunzi waliunda klabu ya mazingira. Walitenga mapipa matatu: moja la karatasi, moja la plastiki na moja la mabaki ya chakula. Mabaki ya chakula yalitumiwa kutengeneza mbolea ya bustani ya shule.",
    "Leo, shule hiyo ni [kielelezo] cha usafi katika wilaya nzima. Wanafunzi huugua mara chache, na bustani yao hutoa mboga za kutosha kwa chakula cha mchana. Wazazi nao wamejifunza kutunza mazingira ya nyumbani.",
  ],
  { title: "Mazingira Safi, Afya Bora", source: "Kifungu cha kubuni" },
);

const msamiatiTable = (missing: boolean) =>
  table(
    ["Neno", "Maana", "Kisawe"],
    [
      ["kuhimiza", "kushauri au kusisitiza mtu atende jambo", "kusihi"],
      ["kielelezo", "mfano mzuri wa kuigwa", missing ? "?" : "kigezo"],
      ["kutapakaa", "kusambaa ovyo mahali pengi", "kutawanyika"],
      ["bidii", "juhudi na kujituma katika kazi", "jitihada"],
      ["mkarimu", "mtu anayependa kutoa na kusaidia", "mkarimu"],
    ],
    "Msamiati kutoka kifungu",
  );

const ufupishoFlow = (missing: boolean) =>
  flow(
    "Hatua za kuandika ufupisho",
    [
      [
        "Soma kifungu",
        "Soma kifungu chote kwa makini angalau mara mbili ili kuelewa ujumbe wake.",
        "eye",
      ],
      [
        "Tafuta mawazo makuu",
        "Tia mstari chini ya sentensi muhimu zinazobeba kila wazo kuu.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Ondoa mifano na maelezo ya ziada",
            "Acha majina ya watu, mifano na maelezo yasiyo ya lazima.",
            "cross",
          ],
      [
        "Andika kwa maneno yako",
        "Unganisha mawazo makuu kwa sentensi fupi na wazi, bila kunakili kila neno.",
        "hand",
      ],
      [
        "Hakiki",
        "Hakikisha ufupisho una mawazo yote makuu, na hesabu maneno ikiwa idadi imetajwa.",
        "check",
      ],
    ],
    { caption: "Ufupisho huchukua mawazo makuu pekee." },
  );

const mbogaPassage = passage(
  "prose",
  [
    "Kilimo cha mboga kina faida nyingi kwa familia nyingi nchini Kenya. Kwanza, mboga kama sukuma wiki, mchicha na kabichi hutoa vitamini zinazolinda mwili dhidi ya magonjwa.",
    "Pili, mkulima huokoa pesa kwa sababu hanunui mboga sokoni. Kwa mfano, Mama Wambui hupanda sukuma wiki nyuma ya nyumba yake huko Nyeri.",
    "Tatu, mboga zinazobaki huuzwa na kuleta mapato ya kununua mahitaji mengine kama sabuni na mafuta.",
    "Hatimaye, kilimo hiki hakihitaji shamba kubwa. Hata kwenye magunia au makopo, mtu anaweza kupanda mboga.",
  ],
  { title: "Faida za Kilimo cha Mboga", source: "Kifungu cha kubuni" },
);

const wanjiruStory = passage(
  "prose",
  [
    "Jua lilichomoza kama moto mkali juu ya kijiji cha Kibwezi. Wanjiru, msichana mwenye bidii, aliamka mapema kama kuku.",
    "Mama yake alikuwa mgonjwa, na baba yake alikuwa amesafiri mjini kutafuta kazi. Wanjiru alijua kuwa kila kitu kilikuwa mikononi mwake.",
    "Alibeba mtungi na kutembea kilomita nyingi hadi mtoni. Miguu yake ilimuuma mno, lakini hakukata tamaa. 'Haba na haba hujaza kibaba,' alijisemea.",
    "Mtoni alikutana na Bw. Odhiambo, mzee mkarimu. 'Mwanangu, mbona unabeba mzigo mzito peke yako?' aliuliza.",
    "'Mama yangu ni mgonjwa, mzee. Sina budi kuchota maji mwenyewe,' Wanjiru alijibu. Mzee alimsaidia kubeba maji hadi nyumbani.",
    "Mama alipopona wiki iliyofuata, alimkumbatia Wanjiru na kusema, 'Wewe ni jua langu la asubuhi.'",
  ],
  { title: "Wanjiru na Mtungi", source: "Hadithi ya kubuni" },
);

const mbinuLughaTable = (missing: boolean) =>
  table(
    ["Mbinu ya lugha", "Maana", "Mfano"],
    [
      [
        "Tashbihi",
        "Ulinganisho unaotumia 'kama', 'mithili ya' au 'ja'",
        "Alikimbia kama upepo",
      ],
      [
        "Sitiari",
        "Ulinganisho wa moja kwa moja bila 'kama'",
        missing ? "?" : "Mwalimu ni taa ya jamii",
      ],
      [
        "Tashihisi",
        "Kupa kitu kisicho na uhai tabia za binadamu",
        "Jua lilitabasamu asubuhi",
      ],
      ["Methali", "Msemo wa hekima unaofundisha", "Haba na haba hujaza kibaba"],
      ["Chuku", "Kutia chumvi kwa makusudi", "Nimekusubiri miaka mia"],
    ],
    "Mbinu za lugha katika hadithi",
  );

const wahusikaTable = table(
  ["Mhusika", "Tabia", "Ushahidi"],
  [
    [
      "Wanjiru",
      "mwenye bidii na mvumilivu",
      "Alitembea kilomita nyingi bila kukata tamaa",
    ],
    ["Mama", "mgonjwa lakini mpenzi", "Alimkumbatia mwanawe alipopona"],
    ["Bw. Odhiambo", "mkarimu", "Alimsaidia Wanjiru kubeba maji"],
  ],
  "Wahusika katika 'Wanjiru na Mtungi'",
);

const shairiElimu = passage(
  "poem",
  [
    "Tuende wote shuleni,",
    "Tukachume elimuni,",
    "Ujuzi wa darasani,",
    "Utatufaa kazini.",
    "",
    "Kitabu rafiki mwema,",
    "Hutufundisha kusoma,",
    "Wasiosoma hukwama,",
    "Tusome tupate wema.",
  ],
  { title: "Elimu ni Hazina", source: "Shairi la kubuni" },
);

const ushairiTable = (missing: boolean) =>
  table(
    ["Istilahi", "Maana", "Mfano katika shairi"],
    [
      ["Ubeti", "Kikundi cha mishororo kinachojitegemea", "Shairi lina beti 2"],
      ["Mshororo", "Mstari mmoja wa shairi", "Tuende wote shuleni,"],
      [
        "Mizani",
        "Idadi ya silabi katika mshororo",
        missing ? "?" : "Mshororo una mizani 8",
      ],
      [
        "Vina",
        "Sauti zinazofanana mwishoni au katikati ya mishororo",
        "shuleni, elimuni, darasani, kazini (-ni)",
      ],
      ["Kituo", "Mshororo wa mwisho wa ubeti", "Utatufaa kazini."],
    ],
    "Istilahi za ushairi",
  );

/* ------------------------------------------------------------------ */
/* 1. Ufahamu na msamiati                                             */
/* ------------------------------------------------------------------ */

const ufahamu = makeConcept({
  slug: "k8-ufahamu-msamiati",
  title: "Ufahamu na msamiati",
  summary:
    "Soma kifungu kwa makini, jibu maswali ya ufahamu na ujue maana ya maneno mapya kutokana na muktadha.",
  lesson: {
    objectives: [
      "Kusoma kifungu na kutambua wazo kuu",
      "Kujibu maswali ya ufahamu kwa kutumia ushahidi kutoka kifungu",
      "Kubaini maana ya maneno mapya kwa muktadha na visawe",
    ],
    explanation: [
      "Kusoma kwa ufahamu ni kusoma kifungu kwa lengo la kuelewa maana yake. Msomaji makini husoma kwa utulivu, huzingatia kichwa cha kifungu, na hujiuliza: Nani? Nini? Wapi? Lini? Kwa nini? Majibu ya maswali haya hupatikana ndani ya kifungu chenyewe.",
      "Maswali ya ufahamu ni ya aina tatu. Kuna maswali ya moja kwa moja ambayo majibu yake yameandikwa wazi, kama vile 'Shule iko karibu na nini?'. Kuna maswali ya makisio, ambapo msomaji hutumia vidokezo kupata jibu lisilotajwa moja kwa moja. Na kuna maswali ya msamiati yanayohusu maana ya maneno.",
      "Ili kujua maana ya neno jipya, soma sentensi iliyolizunguka. Katika kifungu cha 'Mazingira Safi, Afya Bora', neno 'kielelezo' limetumika katika sentensi: 'Shule hiyo ni kielelezo cha usafi katika wilaya nzima.' Kwa kuwa shule ilibadilika na kuwa nzuri, tunakisia kuwa kielelezo ni mfano mzuri wa kuigwa.",
      "Pia tumia kamusi na visawe. Kisawe ni neno lenye maana inayokaribiana na neno lingine, kama 'kielelezo' na 'kigezo'. Unapojibu maswali, tumia sentensi kamili, na usinakili kifungu chote. Hakikisha tahajia na sarufi ni sahihi.",
    ],
    keyFacts: [
      {
        title: "Wazo kuu",
        statement: "Ni ujumbe mkuu unaoelezwa na kifungu kizima.",
      },
      {
        title: "Muktadha",
        statement: "Sentensi zinazolizunguka neno hutusaidia kujua maana yake.",
      },
      {
        title: "Kisawe",
        statement: "Neno lenye maana inayokaribiana na neno lingine.",
      },
      {
        title: "Majibu",
        statement: "Jibu litokane na kifungu, si maoni yako binafsi.",
      },
    ],
    workedExample: {
      problem: "Neno 'kielelezo' katika kifungu lina maana gani?",
      diagram: msamiatiTable(false),
      steps: [
        "Soma sentensi: 'Shule hiyo ni kielelezo cha usafi katika wilaya nzima.'",
        "Shule ilibadilika kuwa safi, kwa hiyo ni mfano mzuri.",
        "Jedwali linaonyesha kielelezo ni mfano mzuri wa kuigwa.",
      ],
      answer: "Mfano mzuri wa kuigwa",
    },
    commonMistakes: [
      "Kujibu kutokana na maoni yako badala ya kifungu",
      "Kunakili kifungu chote badala ya kuchagua sehemu inayojibu swali",
      "Kuchagua maana ya neno bila kusoma sentensi lilimo",
    ],
    realLifeLink:
      "Unaposoma gazeti, tangazo la afya au ujumbe wa shule, ufahamu na msamiati mzuri hukusaidia kuelewa haraka.",
    diagrams: [
      mazingiraPassage,
      msamiatiTable(false),
      img(
        LANG_IMG.library,
        "Wanafunzi wakisoma maktabani",
        "Soma kifungu kwa utulivu kabla ya kujibu maswali.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Muktadha",
      statement:
        "Maana ya neno jipya hupatikana kutokana na sentensi inayolizunguka.",
    },
    {
      kind: "definition",
      title: "Kisawe",
      statement: "Kisawe ni neno lenye maana inayokaribiana na neno lingine.",
    },
  ],
  questions: [
    vq({
      key: "kis8-ufahamu-1",
      difficulty: "foundation",
      prompt: "Soma kifungu. Shule ya Msingi ya Mwatate iko karibu na nini?",
      diagram: mazingiraPassage,
      answer: mcq(
        ["Soko kubwa", "Mto mdogo", "Msitu mnene", "Kituo cha polisi"],
        1,
      ),
      finalAnswer: "Mto mdogo",
      steps: [
        s(
          "Sentensi ya kwanza inasema shule iko karibu na mto mdogo",
          "Jibu limetajwa moja kwa moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufahamu-2",
      difficulty: "foundation",
      prompt: "Nani aliwaita wanafunzi wote kwenye mkutano?",
      diagram: mazingiraPassage,
      answer: mcq(
        ["Bi. Achieng", "Mama Wambui", "Mwalimu Njeri", "Bw. Odhiambo"],
        0,
      ),
      finalAnswer: "Bi. Achieng",
      steps: [
        s(
          "Mwalimu Mkuu Bi. Achieng aliwaita wanafunzi",
          "Imetajwa katika aya ya pili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufahamu-3",
      difficulty: "standard",
      prompt: "Mabaki ya chakula yalitumiwa kufanya nini?",
      diagram: mazingiraPassage,
      answer: mcq(
        [
          "Kulisha mifugo",
          "Kutengeneza mbolea ya bustani",
          "Kuchoma moto",
          "Kuuzwa sokoni",
        ],
        1,
      ),
      finalAnswer: "Kutengeneza mbolea ya bustani",
      steps: [
        s(
          "Aya ya tatu inasema mabaki ya chakula yalitumiwa kutengeneza mbolea ya bustani ya shule",
          "Ni jibu la moja kwa moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufahamu-4",
      difficulty: "standard",
      prompt:
        "Neno 'kielelezo' lililopigiwa mstari katika kifungu lina maana gani?",
      diagram: mazingiraPassage,
      answer: mcq(
        [
          "Uchafu mwingi",
          "Mfano mzuri wa kuigwa",
          "Ugonjwa hatari",
          "Pipa la taka",
        ],
        1,
      ),
      finalAnswer: "Mfano mzuri wa kuigwa",
      steps: [
        s(
          "Shule ilikuwa chafu, kisha ikawa safi",
          "Muktadha unaonyesha jambo jema.",
          "B1",
        ),
        s(
          "Kielelezo ni mfano mzuri wa kuigwa",
          "Maana hii inaingia katika sentensi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufahamu-5",
      difficulty: "standard",
      prompt: "Tazama jedwali la msamiati. Kisawe cha 'kielelezo' ni kipi?",
      diagram: msamiatiTable(true),
      answer: mcq(["kigezo", "kisima", "kitabu", "kikapu"], 0),
      finalAnswer: "kigezo",
      steps: [
        s(
          "Kisawe ni neno lenye maana inayokaribiana",
          "Kielelezo na kigezo yana maana ya mfano wa kuigwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufahamu-6",
      difficulty: "advanced",
      prompt:
        "Ni kauli ipi inaweza kukisiwa kutokana na kifungu, ingawa haijatajwa moja kwa moja?",
      diagram: mazingiraPassage,
      answer: mcq(
        [
          "Usafi wa mazingira ulipunguza magonjwa shuleni, na jamii ilijifunza kutoka kwa wanafunzi",
          "Wanafunzi wote walihamia shule nyingine",
          "Mto ulikauka kabisa",
          "Mwalimu Mkuu alihamishwa mjini",
        ],
        0,
      ),
      finalAnswer:
        "Usafi wa mazingira ulipunguza magonjwa shuleni, na jamii ilijifunza kutoka kwa wanafunzi",
      steps: [
        s(
          "Wanafunzi huugua mara chache na wazazi wamejifunza kutunza mazingira",
          "Hivi ni vidokezo vilivyomo kifungu.",
          "M1",
        ),
        s(
          "Makisio yanapatana na vidokezo hivi",
          "Chaguo zingine hazina ushahidi wowote.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ufupisho wa habari                                              */
/* ------------------------------------------------------------------ */

const ufupisho = makeConcept({
  slug: "k8-ufupisho",
  title: "Ufupisho wa habari",
  summary:
    "Ufupisho ni kuandika mawazo makuu ya kifungu kwa maneno machache. Jifunze hatua za kuandika ufupisho mzuri.",
  lesson: {
    objectives: [
      "Kueleza maana ya ufupisho",
      "Kutambua mawazo makuu na kuacha mifano na maelezo ya ziada",
      "Kuandika ufupisho mfupi, wazi na wenye mpangilio",
    ],
    explanation: [
      "Ufupisho ni kuandika kwa ufupi mawazo makuu ya kifungu bila kupoteza ujumbe wake. Ufupisho mzuri ni mfupi kuliko kifungu asilia, una mawazo makuu pekee, na umeandikwa kwa maneno ya msomaji mwenyewe kadiri iwezekanavyo.",
      "Kifungu kina mawazo makuu na mawazo madogo. Mawazo makuu hubeba ujumbe, na mara nyingi hupatikana mwanzoni mwa aya. Mawazo madogo ni mifano, majina ya watu, maelezo ya ziada na marudio. Katika kifungu cha 'Faida za Kilimo cha Mboga', Mama Wambui wa Nyeri ni mfano tu, kwa hiyo huachwa katika ufupisho.",
      "Kuna hatua kadhaa: kusoma kifungu, kutafuta mawazo makuu, kuondoa mifano na maelezo ya ziada, kuandika kwa maneno yako, na kuhakiki. Kifungu cha mboga kina mawazo manne makuu: mboga hulinda afya, huokoa pesa, huleta mapato na hazihitaji shamba kubwa.",
      "Ufupisho wa kifungu hicho unaweza kuwa: 'Kilimo cha mboga hulinda afya, huokoa pesa, huleta mapato na hakihitaji shamba kubwa.' Usiongeze maoni yako, na usibadilishe maana ya kifungu. Tumia viunganishi kama 'na' na 'pia' kuunganisha mawazo.",
    ],
    keyFacts: [
      {
        title: "Ufupisho",
        statement: "Mawazo makuu ya kifungu yaliyoandikwa kwa maneno machache.",
      },
      {
        title: "Kuacha",
        statement:
          "Mifano, majina ya watu, marudio na maelezo ya ziada huachwa.",
      },
      {
        title: "Usiongeze",
        statement: "Ufupisho hauna maoni mapya ya msomaji.",
      },
      {
        title: "Maneno yako",
        statement: "Eleza kwa maneno yako badala ya kunakili sentensi nzima.",
      },
    ],
    workedExample: {
      problem:
        "Ni sehemu ipi ya kifungu cha kilimo cha mboga inayopaswa kuachwa katika ufupisho?",
      diagram: mbogaPassage,
      steps: [
        "Tafuta mifano na majina ya watu katika kifungu.",
        "'Mama Wambui hupanda sukuma wiki huko Nyeri' ni mfano tu.",
        "Mfano huachwa kwa sababu si wazo kuu.",
      ],
      answer: "Mfano wa Mama Wambui wa Nyeri",
    },
    commonMistakes: [
      "Kunakili sentensi nzima za kifungu bila kufupisha",
      "Kuacha wazo kuu moja au zaidi",
      "Kuongeza maoni yasiyo katika kifungu",
    ],
    realLifeLink:
      "Unapomwambia mzazi kilichosemwa kwenye mkutano wa shule, au kuandika muhtasari wa somo, unafanya ufupisho.",
    diagrams: [ufupishoFlow(false), mbogaPassage],
  },
  principles: [
    {
      kind: "definition",
      title: "Ufupisho",
      statement:
        "Ufupisho ni mawazo makuu ya kifungu yaliyoandikwa kwa ufupi bila kupoteza maana.",
    },
    {
      kind: "convention",
      title: "Kuacha mifano",
      statement: "Katika ufupisho, mifano na maelezo ya ziada huachwa.",
    },
  ],
  questions: [
    vq({
      key: "kis8-ufupisho-1",
      difficulty: "foundation",
      prompt: "Ufupisho ni nini?",
      answer: mcq(
        [
          "Kunakili kifungu chote",
          "Kuandika mawazo makuu ya kifungu kwa maneno machache",
          "Kuongeza maoni yako kwenye kifungu",
          "Kusahihisha makosa ya tahajia",
        ],
        1,
      ),
      finalAnswer: "Kuandika mawazo makuu ya kifungu kwa maneno machache",
      steps: [
        s(
          "Ufupisho hubeba mawazo makuu pekee",
          "Ni mfupi kuliko kifungu asilia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufupisho-2",
      difficulty: "foundation",
      prompt:
        "Soma kifungu. Ni kipi kati ya vifuatavyo ni mfano tu ambao huachwa katika ufupisho?",
      diagram: mbogaPassage,
      answer: mcq(
        [
          "Mboga hutoa vitamini",
          "Mkulima huokoa pesa",
          "Mama Wambui hupanda sukuma wiki huko Nyeri",
          "Mboga hupandwa hata kwenye magunia",
        ],
        2,
      ),
      finalAnswer: "Mama Wambui hupanda sukuma wiki huko Nyeri",
      steps: [
        s("Majina ya watu na mifano huachwa", "Si wazo kuu la kifungu.", "B1"),
      ],
    }),
    vq({
      key: "kis8-ufupisho-3",
      difficulty: "standard",
      prompt: "Tazama chati ya hatua za ufupisho. Hatua inayokosekana ni ipi?",
      diagram: ufupishoFlow(true),
      answer: mcq(
        [
          "Ondoa mifano na maelezo ya ziada",
          "Ongeza mifano mipya",
          "Nakili kifungu chote",
          "Badilisha ujumbe wa kifungu",
        ],
        0,
      ),
      finalAnswer: "Ondoa mifano na maelezo ya ziada",
      steps: [
        s(
          "Baada ya kutafuta mawazo makuu, mifano huondolewa",
          "Hatua hii hutangulia kuandika kwa maneno yako.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufupisho-4",
      difficulty: "standard",
      prompt:
        "Kifungu cha faida za kilimo cha mboga kina mawazo makuu mangapi?",
      diagram: mbogaPassage,
      answer: mcq(["Mawili", "Matatu", "Manne", "Matano"], 2),
      finalAnswer: "Manne",
      steps: [
        s(
          "Hesabu faida: afya, kuokoa pesa, mapato, shamba dogo",
          "Kila aya ina wazo kuu moja.",
          "B1",
        ),
        s("Jumla ni manne", "Aya nne, mawazo makuu manne.", "B1"),
      ],
    }),
    vq({
      key: "kis8-ufupisho-5",
      difficulty: "standard",
      prompt: "Ni ufupisho upi bora wa kifungu cha kilimo cha mboga?",
      diagram: mbogaPassage,
      answer: mcq(
        [
          "Mama Wambui anapanda sukuma wiki Nyeri na anapata pesa.",
          "Kilimo cha mboga hulinda afya, huokoa pesa, huleta mapato na hakihitaji shamba kubwa.",
          "Mboga ni nzuri sana na kila mtu anapaswa kula kila siku.",
          "Sukuma wiki, mchicha na kabichi ni mboga.",
        ],
        1,
      ),
      finalAnswer:
        "Kilimo cha mboga hulinda afya, huokoa pesa, huleta mapato na hakihitaji shamba kubwa.",
      steps: [
        s(
          "Ufupisho bora una mawazo makuu yote manne",
          "Chaguo la pili pekee linayo yote.",
          "B1",
        ),
        s(
          "Hauna mfano wala maoni mapya",
          "Chaguo zingine huacha mawazo au kuongeza maoni.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ufupisho-6",
      difficulty: "advanced",
      prompt:
        "Ni sababu ipi inaonyesha kwa nini 'Mboga ni nzuri sana na kila mtu anapaswa kula kila siku' si ufupisho mzuri wa kifungu?",
      diagram: mbogaPassage,
      answer: mcq(
        [
          "Ni sentensi ndefu kupita kifungu",
          "Haina mawazo makuu ya kifungu na ina maoni yasiyomo kifungu",
          "Ina mfano wa Mama Wambui",
          "Imeandikwa kwa Kiingereza",
        ],
        1,
      ),
      finalAnswer:
        "Haina mawazo makuu ya kifungu na ina maoni yasiyomo kifungu",
      steps: [
        s(
          "Kifungu kinahusu faida za kilimo cha mboga",
          "Sentensi hii haitaji faida hizo.",
          "M1",
        ),
        s(
          "Kila mtu anapaswa kula kila siku ni maoni mapya",
          "Ufupisho hauongezi maoni.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Hadithi fupi                                                    */
/* ------------------------------------------------------------------ */

const hadithiFupi = makeConcept({
  slug: "k8-hadithi-fupi",
  title: "Hadithi fupi: wahusika na mbinu za lugha",
  summary:
    "Hadithi fupi ina wahusika, mandhari na ujumbe. Jifunze kuchambua wahusika na kutambua mbinu za lugha.",
  lesson: {
    objectives: [
      "Kutambua wahusika wakuu na wasaidizi katika hadithi fupi",
      "Kueleza tabia za wahusika kwa ushahidi kutoka hadithini",
      "Kutambua mbinu za lugha kama tashbihi, sitiari, tashihisi na methali",
    ],
    explanation: [
      "Hadithi fupi ni kisa kifupi cha kubuni kinachosimulia tukio moja kuu. Ina wahusika, mandhari, ploti na ujumbe. Wahusika ni watu au viumbe wanaotenda katika hadithi. Mhusika mkuu ndiye anayebeba hadithi nzima, na wahusika wasaidizi humsaidia au humpinga.",
      "Tabia ya mhusika hubainika kupitia matendo yake, maneno yake na jinsi wengine wanavyomwona. Katika 'Wanjiru na Mtungi', Wanjiru ni mwenye bidii kwa sababu aliamka mapema, na ni mvumilivu kwa sababu alitembea kilomita nyingi bila kukata tamaa. Bw. Odhiambo ni mkarimu kwa sababu alimsaidia kubeba maji.",
      "Waandishi hutumia mbinu za lugha kupamba hadithi. Tashbihi ni ulinganisho unaotumia 'kama', kwa mfano 'jua lilichomoza kama moto mkali'. Sitiari ni ulinganisho wa moja kwa moja, kwa mfano 'Wewe ni jua langu la asubuhi'. Tashihisi ni kupa kitu kisicho na uhai tabia za binadamu. Methali hufundisha, kama 'Haba na haba hujaza kibaba'.",
      "Baada ya kusoma, jiulize: Hadithi inafundisha nini? Katika hadithi hii, ujumbe ni kuwa bidii, uvumilivu na upendo kwa familia hutuletea mafanikio na msaada kutoka kwa wengine.",
    ],
    keyFacts: [
      {
        title: "Mhusika mkuu",
        statement: "Ndiye anayebeba hadithi, kama Wanjiru.",
      },
      {
        title: "Tashbihi",
        statement: "Ulinganisho wenye 'kama', 'mithili ya' au 'ja'.",
      },
      {
        title: "Sitiari",
        statement: "Ulinganisho wa moja kwa moja bila 'kama'.",
      },
      {
        title: "Ushahidi",
        statement: "Tabia ya mhusika hudhihirishwa na matendo na maneno yake.",
      },
    ],
    workedExample: {
      problem:
        "Mbinu gani ya lugha imetumika katika 'Wewe ni jua langu la asubuhi'?",
      diagram: mbinuLughaTable(false),
      steps: [
        "Mama analinganisha Wanjiru na jua bila kutumia 'kama'.",
        "Ulinganisho wa moja kwa moja ni sitiari.",
      ],
      answer: "Sitiari",
    },
    commonMistakes: [
      "Kuchanganya tashbihi na sitiari",
      "Kutaja tabia ya mhusika bila ushahidi kutoka hadithini",
      "Kufikiri mhusika mkuu ni yule aliyetajwa kwanza tu",
    ],
    realLifeLink:
      "Katika mazungumzo ya kila siku tunatumia tashbihi na sitiari, kwa mfano 'yeye ni simba wa shule' au 'mjanja kama mbweha'.",
    diagrams: [wanjiruStory, wahusikaTable, mbinuLughaTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Tashbihi",
      statement:
        "Tashbihi ni ulinganisho unaotumia kiunganishi kama 'kama' au 'mithili ya'.",
    },
    {
      kind: "definition",
      title: "Sitiari",
      statement: "Sitiari ni ulinganisho wa moja kwa moja usiotumia 'kama'.",
    },
  ],
  questions: [
    vq({
      key: "kis8-hadithi-1",
      difficulty: "foundation",
      prompt: "Soma hadithi. Mhusika mkuu ni nani?",
      diagram: wanjiruStory,
      answer: mcq(["Bw. Odhiambo", "Mama", "Wanjiru", "Baba"], 2),
      finalAnswer: "Wanjiru",
      steps: [
        s(
          "Hadithi inamhusu Wanjiru na matendo yake",
          "Ndiye anayebeba hadithi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-hadithi-2",
      difficulty: "foundation",
      prompt: "Wanjiru ni msichana wa tabia gani?",
      diagram: wanjiruStory,
      answer: mcq(["Mvivu", "Mwenye bidii", "Mwoga", "Mkorofi"], 1),
      finalAnswer: "Mwenye bidii",
      steps: [
        s(
          "Alikuwa msichana mwenye bidii aliyeamka mapema",
          "Hadithi inatamka hivyo moja kwa moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-hadithi-3",
      difficulty: "standard",
      prompt:
        "Katika 'aliamka mapema kama kuku', mbinu ya lugha iliyotumika ni ipi?",
      diagram: wanjiruStory,
      answer: mcq(["Sitiari", "Tashbihi", "Tashihisi", "Chuku"], 1),
      finalAnswer: "Tashbihi",
      steps: [
        s(
          "Neno 'kama' linalinganisha Wanjiru na kuku",
          "Ulinganisho wenye 'kama' ni tashbihi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-hadithi-4",
      difficulty: "standard",
      prompt: "Tazama jedwali la mbinu. Mfano wa sitiari ni upi?",
      diagram: mbinuLughaTable(true),
      answer: mcq(
        [
          "Alikimbia kama upepo",
          "Mwalimu ni taa ya jamii",
          "Nimekusubiri miaka mia",
          "Jua lilitabasamu asubuhi",
        ],
        1,
      ),
      finalAnswer: "Mwalimu ni taa ya jamii",
      steps: [
        s(
          "Sitiari ni ulinganisho wa moja kwa moja bila 'kama'",
          "'Mwalimu ni taa' halina 'kama'.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-hadithi-5",
      difficulty: "standard",
      prompt: "Bw. Odhiambo ni mhusika wa aina gani, kwa ushahidi upi?",
      diagram: wahusikaTable,
      answer: mcq(
        [
          "Mkarimu, kwa sababu alimsaidia Wanjiru kubeba maji",
          "Mchoyo, kwa sababu alikataa kusaidia",
          "Mwoga, kwa sababu alikimbia",
          "Mkorofi, kwa sababu alimfukuza Wanjiru",
        ],
        0,
      ),
      finalAnswer: "Mkarimu, kwa sababu alimsaidia Wanjiru kubeba maji",
      steps: [
        s(
          "Tabia hubainika kwa matendo",
          "Alimsaidia kubeba maji hadi nyumbani.",
          "B1",
        ),
        s(
          "Kusaidia bila malipo ni ukarimu",
          "Chaguo zingine hazina ushahidi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-hadithi-6",
      difficulty: "advanced",
      prompt: "Ujumbe mkuu wa hadithi 'Wanjiru na Mtungi' ni upi?",
      diagram: wanjiruStory,
      answer: mcq(
        [
          "Bidii, uvumilivu na upendo kwa familia huleta mafanikio na msaada",
          "Wazee hawapaswi kubeba maji",
          "Mto uko mbali sana na kijiji",
          "Wasichana hawapaswi kusafiri",
        ],
        0,
      ),
      finalAnswer:
        "Bidii, uvumilivu na upendo kwa familia huleta mafanikio na msaada",
      steps: [
        s(
          "Wanjiru alivumilia na kumjali mama yake",
          "Matendo haya yanaonyesha bidii na upendo.",
          "M1",
        ),
        s(
          "Alisaidiwa na mzee, na mama alipona",
          "Mwisho mwema unaonyesha funzo.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Ushairi                                                         */
/* ------------------------------------------------------------------ */

const ushairi = makeConcept({
  slug: "k8-ushairi",
  title: "Ushairi: ubeti, mshororo, vina na mizani",
  summary:
    "Shairi hujengwa kwa beti na mishororo yenye vina na mizani. Jifunze kuchambua muundo wa shairi.",
  lesson: {
    objectives: [
      "Kutaja sehemu za shairi: ubeti, mshororo, kituo",
      "Kuhesabu mizani na kutambua vina katika shairi",
      "Kueleza ujumbe wa shairi kwa maneno yako",
    ],
    explanation: [
      "Shairi ni utungo wa maneno yaliyopangwa kwa mpangilio maalumu wa mistari, mizani na vina. Hutumia lugha ya mkato na ya kisanaa kufikisha ujumbe. Mshairi huchagua maneno kwa uangalifu ili shairi liwe na mdundo mzuri wakati wa kulisoma kwa sauti.",
      "Shairi hugawanywa katika beti. Ubeti ni kikundi cha mishororo, yaani mistari, kinachojitegemea. Mshororo wa mwisho wa ubeti huitwa kituo. Shairi la 'Elimu ni Hazina' lina beti mbili, na kila ubeti una mishororo minne. Ubeti wenye mishororo minne huitwa tarbia.",
      "Mizani ni idadi ya silabi katika mshororo. Mshororo 'Tukachume elimuni' una silabi: tu-ka-chu-me-e-li-mu-ni, yaani mizani minane. Kila mshororo katika shairi hili una mizani minane, kwa hiyo shairi lina urari wa mizani.",
      "Vina ni sauti zinazofanana mwishoni mwa mishororo. Ubeti wa kwanza una vina vya '-ni': shuleni, elimuni, darasani, kazini. Ubeti wa pili una vina vya '-ma': mwema, kusoma, hukwama, wema. Ujumbe wa shairi hili ni kuwa elimu na vitabu hutuongoza kupata mafanikio na wema.",
    ],
    keyFacts: [
      {
        title: "Ubeti",
        statement: "Kikundi cha mishororo kinachojitegemea katika shairi.",
      },
      { title: "Mshororo", statement: "Mstari mmoja wa shairi." },
      { title: "Mizani", statement: "Idadi ya silabi katika mshororo." },
      {
        title: "Vina",
        statement: "Sauti zinazofanana mwishoni (au katikati) mwa mishororo.",
      },
    ],
    workedExample: {
      problem: "Hesabu mizani ya mshororo 'Hutufundisha kusoma'.",
      diagram: shairiElimu,
      steps: [
        "Gawa neno kwa silabi: hu-tu-fu-ndi-sha ku-so-ma.",
        "Hesabu: hu, tu, fu, ndi, sha, ku, so, ma.",
        "Jumla ni silabi 8.",
      ],
      answer: "Mizani 8",
    },
    commonMistakes: [
      "Kuhesabu maneno badala ya silabi",
      "Kuchanganya ubeti na mshororo",
      "Kutaja vina bila kuangalia mwisho wa mishororo yote",
    ],
    realLifeLink:
      "Nyimbo za kanisani, mashairi ya shule na hata nyimbo za kisasa hutumia vina na mizani kuleta mdundo mzuri.",
    diagrams: [shairiElimu, ushairiTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Mizani",
      statement: "Mizani ni idadi ya silabi katika mshororo wa shairi.",
    },
    {
      kind: "definition",
      title: "Vina",
      statement:
        "Vina ni sauti zinazofanana mwishoni au katikati mwa mishororo ya shairi.",
    },
  ],
  questions: [
    vq({
      key: "kis8-ushairi-1",
      difficulty: "foundation",
      prompt: "Mshororo ni nini katika shairi?",
      answer: mcq(
        [
          "Kichwa cha shairi",
          "Mstari mmoja wa shairi",
          "Mwandishi wa shairi",
          "Ujumbe wa shairi",
        ],
        1,
      ),
      finalAnswer: "Mstari mmoja wa shairi",
      steps: [
        s("Mshororo ni mstari wa shairi", "Beti hujengwa kwa mishororo.", "B1"),
      ],
    }),
    vq({
      key: "kis8-ushairi-2",
      difficulty: "foundation",
      prompt: "Shairi la 'Elimu ni Hazina' lina beti ngapi?",
      diagram: shairiElimu,
      answer: mcq(["Moja", "Mbili", "Tatu", "Nne"], 1),
      finalAnswer: "Mbili",
      steps: [
        s(
          "Kuna mstari tupu unaotenganisha makundi mawili",
          "Kila kundi ni ubeti.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ushairi-3",
      difficulty: "standard",
      prompt: "Mshororo 'Tukachume elimuni' una mizani mingapi?",
      diagram: shairiElimu,
      answer: mcq(["6", "7", "8", "9"], 2),
      finalAnswer: "8",
      steps: [
        s(
          "Gawa silabi: tu-ka-chu-me-e-li-mu-ni",
          "Hesabu silabi, si maneno.",
          "B1",
        ),
        s("Jumla ni 8", "Mizani ni 8.", "B1"),
      ],
    }),
    vq({
      key: "kis8-ushairi-4",
      difficulty: "standard",
      prompt: "Vina vya ubeti wa pili ni vipi?",
      diagram: shairiElimu,
      answer: mcq(["-ni", "-ma", "-ku", "-tu"], 1),
      finalAnswer: "-ma",
      steps: [
        s(
          "Mishororo ya ubeti wa pili huishia: mwema, kusoma, hukwama, wema",
          "Zote huishia kwa '-ma'.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ushairi-5",
      difficulty: "standard",
      prompt:
        "Kila ubeti wa shairi hili una mishororo minne. Ubeti wa aina hii huitwa nini?",
      diagram: ushairiTable(true),
      answer: mcq(["Tathlitha", "Tarbia", "Takhmisa", "Ukawafi"], 1),
      finalAnswer: "Tarbia",
      steps: [
        s(
          "Ubeti wenye mishororo minne ni tarbia",
          "Tathlitha ni mitatu, takhmisa ni mitano.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis8-ushairi-6",
      difficulty: "advanced",
      prompt: "Ni kauli ipi kuhusu shairi 'Elimu ni Hazina' ni sahihi?",
      diagram: shairiElimu,
      answer: mcq(
        [
          "Lina beti mbili, kila mshororo una mizani 8, na linahimiza kusoma ili kupata mafanikio na wema",
          "Lina beti tatu na mshororo wa kwanza una mizani 5",
          "Linahusu kilimo cha mboga",
          "Vina vyake ni '-ku' katika beti zote mbili",
        ],
        0,
      ),
      finalAnswer:
        "Lina beti mbili, kila mshororo una mizani 8, na linahimiza kusoma ili kupata mafanikio na wema",
      steps: [
        s(
          "Shairi lina beti mbili, kila mshororo mizani 8",
          "Hesabu muundo wake.",
          "M1",
        ),
        s(
          "Ujumbe ni kusoma ili kupata mafanikio na wema",
          "Mada ni elimu na vitabu.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kusoma8: StrandSeed = {
  slug: "kusoma",
  title: "Kusoma",
  subStrands: [
    {
      slug: "kusoma-kwa-ufahamu",
      title: "Kusoma kwa ufahamu",
      description: "Kuelewa vifungu, msamiati na ufupisho wa habari.",
      concepts: [ufahamu, ufupisho],
    },
    {
      slug: "kusoma-kwa-kina",
      title: "Kusoma kwa kina",
      description: "Hadithi fupi pamoja na ushairi wenye beti, vina na mizani.",
      concepts: [hadithiFupi, ushairi],
    },
  ],
};
