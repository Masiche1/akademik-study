import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  img,
  kauliSim,
  makeConcept,
  mcq,
  net,
  ngeliSim,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi ya 9, mkondo: Sarufi.
 * Vijimkondo: ngeli; vitenzi; sentensi. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja: ngeli                                           */
/* ------------------------------------------------------------------ */

const uziNounsTable = (missing: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya wingi"],
    [
      ["ukuta", "kuta", "Kuta zangu nzuri zimeanguka."],
      ["ubao", "mbao", "Mbao zangu nzuri zimeanguka."],
      ["uso", "nyuso", "Nyuso zao nzuri zimeonekana."],
      ["wimbo", "nyimbo", "Nyimbo zetu nzuri zimeimbwa."],
      ["ulimi", "ndimi", missing ? "?" : "Ndimi zao ndefu zimeonekana."],
    ],
    "Nomino za ngeli ya U-ZI",
  );

const uziAgreementTable = (missing: boolean) =>
  table(
    ["Kiambishi cha upatanisho", "Umoja (U-)", "Wingi (ZI-)"],
    [
      ["Nomino", "ukuta", "kuta"],
      ["Kivumishi (-zuri)", "mzuri", missing ? "?" : "nzuri"],
      ["Kimilikishi (-angu)", "wangu", "zangu"],
      ["Kionyeshi", "huu", "hizi"],
      ["Kiambishi cha kitenzi", "u- (umeanguka)", "zi- (zimeanguka)"],
    ],
    "Upatanisho wa U-ZI: Ukuta mzuri umeanguka. Kuta nzuri zimeanguka.",
  );

const yaYaTable = (missing: boolean) =>
  table(
    ["Nomino", "Sentensi"],
    [
      ["maji", "Maji yangu mazuri yamemwagika."],
      ["mafuta", "Mafuta yangu mazuri yamemwagika."],
      ["maziwa", missing ? "?" : "Maziwa yangu mazuri yamemwagika."],
      ["mate", "Mate yake mengi yamedondoka."],
      ["marashi", "Marashi yake mazuri yamemwagika."],
    ],
    "Nomino za ngeli ya YA-YA",
  );

const kuTable = (missing: boolean) =>
  table(
    ["Sehemu ya sentensi", "Mfano"],
    [
      ["Nomino (kitenzi-jina)", "kusoma, kuimba, kucheza, kulima"],
      ["Kivumishi", "Kusoma kuzuri kunasaidia."],
      ["Kimilikishi", "Kusoma kwangu kumeniletea mafanikio."],
      ["Kiambishi cha kitenzi", missing ? "?" : "ku- (kunasaidia, kumeisha)"],
      ["Kionyeshi", "huku, huko, kule"],
    ],
    "Ngeli ya KU",
  );

const mahaliTable = (missing: boolean) =>
  table(
    ["Ngeli", "Maana", "Kiambishi", "Mfano"],
    [
      ["PA", "Mahali maalum au karibu", "pa-", "Pale darasani pamefagiliwa."],
      [
        "KU",
        "Mahali pasipo bayana au mbali",
        "ku-",
        "Huko kijijini kwetu kuna amani.",
      ],
      [
        "MU",
        "Ndani ya mahali",
        missing ? "?" : "m-",
        "Humu chumbani mwangu mna kitanda kipya.",
      ],
    ],
    "Ngeli ya mahali: PA-KU-MU",
  );

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja: vitenzi                                         */
/* ------------------------------------------------------------------ */

const kauliTable = (missing: boolean) =>
  table(
    ["Kauli", "Kiambishi", "Mfano", "Maana"],
    [
      [
        "Kutendana",
        "-an-",
        "pigana",
        "Watu wawili au zaidi wanatendeana kitendo.",
      ],
      [
        "Kutendeana",
        "-i-/-e- + -an-",
        "andikiana",
        "Kila mmoja anamtendea mwenzake kitendo.",
      ],
      [
        "Kutendesha",
        "-ish-/-esh-",
        missing ? "?" : "somesha",
        "Kusababisha mtu mwingine atende.",
      ],
    ],
    "Kauli tatu za mnyambuliko",
  );

const harmonyTable = table(
  ["Irabu ya mwisho katika mzizi", "Kiambishi", "Mifano"],
  [
    [
      "a, i, u",
      "-i- (pikisha, pikiana)",
      "pika - pikisha, funga - fungisha, lima - limisha",
    ],
    [
      "e, o",
      "-e- (somesha, someana)",
      "soma - somesha, cheza - chezesha, penda - pendeana",
    ],
  ],
  "Upatanisho wa irabu",
);

const masharitiTable = (missing: boolean) =>
  table(
    ["Kiambishi", "Hali", "Mfano"],
    [
      [
        "-nge-",
        "Sharti lisilotimia sasa au baadaye",
        "Ningekuwa na pesa, ningenunua baiskeli.",
      ],
      [
        "-ngali-",
        "Sharti lisilotimia zamani",
        "Ningalijua, ningalikuja mapema.",
      ],
      [
        "-ki-",
        missing ? "?" : "Sharti linalowezekana kutimia",
        "Ukisoma kwa bidii, utafaulu.",
      ],
    ],
    "Hali ya masharti",
  );

const sherehe = passage(
  "dialogue",
  [
    "Neema: Baraka, kwa nini hukuja kwenye sherehe jana?",
    "Baraka: Ningalijua kwamba umenialika, ningalikuja. Kadi yako haikunifikia.",
    "Neema: Pole! Ukipata kadi nyingine, utakuja kesho?",
    "Baraka: Nikipata, nitakuja. Ningekuwa na simu, ningekupigia.",
  ],
  { title: "Kadi ya mwaliko" },
);

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja: sentensi                                        */
/* ------------------------------------------------------------------ */

const sentensiTree = (missing: boolean) =>
  net(
    "Kutambua aina ya sentensi",
    [
      ["start", "Soma sentensi", 0.5, 0, "eye"],
      ["q1", "Ina kishazi kimoja tu?", 0.45, 0.33, "search", "decision"],
      ["sahili", missing ? "?" : "Sahili", 0.12, 0.7, "check", "result"],
      ["q2", "Vishazi vyote ni huru?", 0.8, 0.5, "search", "decision"],
      ["ambatano", "Ambatano", 0.55, 1, "layers", "result"],
      ["changamano", "Changamano", 0.95, 1, "cog", "result"],
    ],
    [
      ["start", "q1"],
      ["q1", "sahili", "Ndiyo"],
      ["q1", "q2", "Hapana"],
      ["q2", "ambatano", "Ndiyo"],
      ["q2", "changamano", "Hapana"],
    ],
    missing
      ? []
      : [
          [
            "Soma sentensi",
            "Tafuta vitenzi na vishazi vilivyomo katika sentensi.",
            "eye",
          ],
          [
            "Kishazi kimoja",
            'Sentensi yenye kishazi huru kimoja tu ni sahili, kwa mfano "Wanafunzi wanasoma."',
            "check",
          ],
          [
            "Vishazi huru viwili au zaidi",
            "Sentensi yenye vishazi huru vilivyounganishwa kwa na, lakini, au, ila ni ambatano.",
            "layers",
          ],
          [
            "Kishazi tegemezi",
            'Sentensi yenye kishazi huru na kishazi tegemezi ni changamano, kwa mfano "Mtoto aliyefika ni mgeni."',
            "cog",
          ],
        ],
    {
      aspect: 0.8,
      caption: "Mchoro wa maamuzi wa kutambua sahili, ambatano na changamano.",
    },
  );

const sentensiTable = (missing: boolean) =>
  table(
    ["Aina", "Vishazi", "Mfano"],
    [
      ["Sahili", "Kishazi huru kimoja", "Wanafunzi wanacheza uwanjani."],
      [
        "Ambatano",
        "Vishazi huru viwili au zaidi",
        "Baba analima na mama anapika.",
      ],
      [
        "Changamano",
        missing ? "?" : "Kishazi huru na kishazi tegemezi",
        "Mwalimu aliyetufundisha ni mkarimu.",
      ],
    ],
    "Aina tatu za sentensi",
  );

const ambaTable = (missing: boolean) =>
  table(
    ["Ngeli", "Umoja", "Wingi"],
    [
      ["A-WA", "ambaye", "ambao"],
      ["KI-VI", missing ? "?" : "ambacho", "ambavyo"],
      ["LI-YA", "ambalo", "ambayo"],
      ["U-I", "ambao", "ambayo"],
      ["I-ZI", "ambayo", "ambazo"],
      ["U-ZI", "ambao", "ambazo"],
      ["PA / KU / MU", "ambapo / ambako / ambamo", "-"],
    ],
    "Kirejeshi cha amba-",
  );

const rejeshiOTable = table(
  ["Ngeli", "Wakati uliopo (-na-)", "Wakati uliopita (-li-)"],
  [
    ["A-WA umoja", "anayesoma", "aliyesoma"],
    ["A-WA wingi", "wanaosoma", "waliosoma"],
    ["KI-VI umoja", "kinachoanguka", "kilichoanguka"],
    ["KI-VI wingi", "vinavyoanguka", "vilivyoanguka"],
    ["LI-YA umoja", "linaloanguka", "lililoanguka"],
    ["LI-YA wingi", "yanayoanguka", "yaliyoanguka"],
    ["U-I umoja", "unaoanguka", "ulioanguka"],
    [
      "I-ZI umoja / wingi",
      "inayoanguka / zinazoanguka",
      "iliyoanguka / zilizoanguka",
    ],
  ],
  "Kirejeshi cha -o- katika kitenzi",
);

const bustaniPassage = passage(
  "prose",
  [
    "Shule yetu ina bustani [ambayo] huhudumiwa na wanafunzi wote. Wanafunzi [wanaopanda] miti hupewa zawadi kila muhula.",
    "Mti [uliopandwa] mwaka jana umekua mrefu. Walimu [ambao] wanatusimamia hufurahi sana wanapotuona tukifanya kazi.",
  ],
  {
    title: "Bustani ya shule yetu",
    caption: "Maneno yaliyowekwa kwenye mabano ni virejeshi.",
  },
);

/* ------------------------------------------------------------------ */
/* 1. Ngeli ya U-ZI na YA-YA                                          */
/* ------------------------------------------------------------------ */

const uziYaYa = makeConcept({
  slug: "k9-ngeli-u-zi-ya-ya",
  title: "Ngeli ya U-ZI na YA-YA",
  summary:
    "Tambua nomino za ngeli ya U-ZI na YA-YA na utumie viambishi vya upatanisho kwa usahihi.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya U-ZI na YA-YA",
      "Kuandika wingi wa nomino za ngeli ya U-ZI",
      "Kutumia upatanisho wa kisarufi katika sentensi za ngeli hizi",
    ],
    explanation: [
      "Ngeli ni makundi ya nomino yanayopangwa kulingana na viambishi vya upatanisho vinavyotumika pamoja nazo katika sentensi. Katika ngeli ya U-ZI, nomino za umoja huanza kwa u- au w- na nomino za wingi hupoteza u- hiyo. Mifano ni ukuta - kuta, ubao - mbao, uso - nyuso, wimbo - nyimbo na ulimi - ndimi.",
      "Upatanisho wa U-ZI ni kama ifuatavyo. Umoja: Ukuta wangu mzuri umeanguka. Wingi: Kuta zangu nzuri zimeanguka. Angalia kwamba kiambishi cha kitenzi ni u- katika umoja na zi- katika wingi. Kivumishi hubadilika kutoka mzuri hadi nzuri, na kimilikishi kutoka wangu hadi zangu. Usichanganye na ngeli ya U-I, ambayo wingi wake hutumia i-, kwa mfano mti mzuri umeanguka na miti mizuri imeanguka.",
      "Ngeli ya YA-YA ina nomino zinazotumia viambishi vya ya- katika umoja na wingi. Nomino hizi nyingi huanza kwa ma- na ni vitu ambavyo hatuvihesabu moja moja, kama vile maji, mafuta, maziwa, mate na marashi. Mfano: Maji yangu mazuri yamemwagika. Maziwa yale mazuri yamemwagika.",
      'Kwa kuwa nomino za YA-YA hazina umoja wala wingi tofauti, umbo la nomino halibadiliki. Mama Wanjiru anapomwaga maziwa jikoni husema, "Maziwa yamemwagika!" Hata akimwaga lita nyingi ataendelea kusema yamemwagika. Jambo la kukumbuka ni kutumia viambishi sahihi vya ya- kwenye kivumishi, kimilikishi na kitenzi.',
    ],
    keyFacts: [
      {
        title: "U-ZI",
        statement:
          "Umoja: u- (ukuta mzuri umeanguka). Wingi: zi- (kuta nzuri zimeanguka).",
      },
      {
        title: "Wingi wa U-ZI",
        statement:
          "Nomino nyingi hupoteza u- katika wingi: ukuta - kuta; zingine hubadilika: ulimi - ndimi, uso - nyuso.",
      },
      {
        title: "YA-YA",
        statement:
          "Nomino kama maji na mafuta hutumia viambishi vya ya- katika sentensi: Maji mazuri yamemwagika.",
      },
    ],
    workedExample: {
      problem: 'Andika sentensi "Ubao wangu mzuri umeanguka" katika wingi.',
      diagram: uziAgreementTable(false),
      steps: [
        "Tambua ngeli: ubao ni nomino ya U-ZI. Wingi wake ni mbao.",
        "Badilisha kimilikishi: wangu kuwa zangu.",
        "Badilisha kivumishi: mzuri kuwa nzuri.",
        "Badilisha kitenzi: umeanguka kuwa zimeanguka.",
      ],
      answer: "Mbao zangu nzuri zimeanguka.",
    },
    commonMistakes: [
      "Kuandika wingi wa ukuta kuwa mikuta (huo ni mtindo wa U-I)",
      "Kutumia kiambishi cha u- katika kitenzi cha wingi: kuta umeanguka badala ya kuta zimeanguka",
      "Kutumia viambishi vya li- kwa nomino za YA-YA: maji limemwagika badala ya maji yamemwagika",
    ],
    realLifeLink:
      "Unapoimba nyimbo shuleni, kutandaza mbao za kujengea au kumwaga maziwa ya kunywa, unatumia nomino za ngeli hizi kila siku.",
    diagrams: [
      ngeliSim("U-ZI", "umoja"),
      ngeliSim("YA-YA", "wingi", {
        nouns: { umoja: "mafuta", wingi: "mafuta" },
      }),
      img(
        LANG_IMG.dhow,
        "Jahazi likisafiri baharini Lamu",
        "Maji ya bahari ni mengi: maji yanatumika kwa upatanisho wa YA-YA.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Upatanisho wa U-ZI",
      statement:
        "Umoja hutumia u-, wingi hutumia zi-: ukuta mzuri umeanguka; kuta nzuri zimeanguka.",
    },
    {
      kind: "convention",
      title: "Upatanisho wa YA-YA",
      statement:
        "Nomino za YA-YA hutumia ya- katika kivumishi, kimilikishi na kitenzi: maji yangu mazuri yamemwagika.",
    },
  ],
  questions: [
    vq({
      key: "kis9-uzi-1",
      difficulty: "foundation",
      prompt: 'Angalia ubao wa ngeli. Wingi wa "ukuta" ni upi?',
      diagram: ngeliSim("U-ZI", "umoja", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["kuta", "mikuta", "nkuta", "makuta"], 0),
      finalAnswer: "kuta",
      steps: [
        s(
          "Ukuta ni nomino ya U-ZI",
          "Nomino za U-ZI hupoteza u- katika wingi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-uzi-2",
      difficulty: "foundation",
      prompt: "Ni nomino ipi kati ya hizi iko katika ngeli ya YA-YA?",
      diagram: ngeliSim("YA-YA", "umoja", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["maji", "mti", "kiti", "mtoto"], 0),
      finalAnswer: "maji",
      steps: [
        s(
          "Maji hutumia viambishi vya ya-",
          "Mti ni U-I, kiti ni KI-VI na mtoto ni A-WA.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-uzi-3",
      difficulty: "standard",
      prompt:
        'Ubao wa ngeli unaonyesha wingi wa "ubao". Ni sentensi ipi sahihi ya wingi?',
      diagram: ngeliSim("U-ZI", "wingi", {
        nouns: { umoja: "ubao", wingi: "mbao" },
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Mbao zangu nzuri zimeanguka.",
          "Mbao wangu mzuri umeanguka.",
          "Mbao yangu nzuri imeanguka.",
          "Mbao langu zuri limeanguka.",
        ],
        0,
      ),
      finalAnswer: "Mbao zangu nzuri zimeanguka.",
      steps: [
        s(
          "Wingi wa U-ZI hutumia zangu, nzuri na zi-",
          "Kila neno linapatana na mbao.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-uzi-4",
      difficulty: "standard",
      prompt:
        "Katika jedwali, neno linalokosekana ni kivumishi cha wingi cha -zuri katika U-ZI. Ni lipi?",
      diagram: uziAgreementTable(true),
      answer: mcq(["nzuri", "mzuri", "zuri", "mazuri"], 0),
      finalAnswer: "nzuri",
      steps: [
        s(
          "Kuta nzuri zimeanguka",
          "Wingi wa U-ZI hutumia n- kabla ya -zuri.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-uzi-5",
      difficulty: "standard",
      prompt:
        "Kamilisha sentensi kwa kutumia ubao: Mafuta ___ mazuri yamemwagika.",
      diagram: ngeliSim("YA-YA", "wingi", {
        nouns: { umoja: "mafuta", wingi: "mafuta" },
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["yangu", "wangu", "zangu", "langu"], 0),
      finalAnswer: "yangu",
      steps: [
        s(
          "Mafuta ni nomino ya YA-YA",
          "Kimilikishi cha ngeli hii ni yangu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-uzi-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi inaonyesha ngeli ya U-ZI katika wingi?",
      diagram: uziNounsTable(false),
      answer: mcq(
        [
          "Nyimbo zetu nzuri zimeimbwa.",
          "Miti yetu mizuri imeanguka.",
          "Mafuta yetu mazuri yamemwagika.",
          "Vitabu vyetu vizuri vimepotea.",
        ],
        0,
      ),
      finalAnswer: "Nyimbo zetu nzuri zimeimbwa.",
      steps: [
        s(
          "Nyimbo ni wingi wa wimbo (U-ZI)",
          "Viambishi ni zi-, zetu na nzuri.",
          "M1",
        ),
        s(
          "Miti ni U-I, mafuta ni YA-YA, vitabu ni KI-VI",
          "Kwa hiyo si U-ZI.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ngeli ya KU na PA-KU-MU                                         */
/* ------------------------------------------------------------------ */

const kuPaKuMu = makeConcept({
  slug: "k9-ngeli-ku-pa-ku-mu",
  title: "Ngeli ya KU na PA-KU-MU",
  summary:
    "Jifunze ngeli ya KU inayotumiwa na vitenzi-jina na ngeli ya mahali PA-KU-MU.",
  lesson: {
    objectives: [
      "Kutambua nomino zinazotumia ngeli ya KU",
      "Kueleza matumizi ya PA, KU na MU katika kutaja mahali",
      "Kutumia viambishi pa-, ku- na m- katika sentensi",
    ],
    explanation: [
      "Ngeli ya KU hutumiwa na vitenzi-jina, yaani vitenzi vilivyotumiwa kama nomino. Mifano ni kusoma, kuimba, kulima na kucheza. Vitenzi-jina hivi hutumia kiambishi cha ku- katika upatanisho. Mfano: Kusoma kwangu kunanifurahisha. Kuimba kwake kunapendeza. Ngeli hii haina wingi.",
      "Ngeli ya mahali ni PA-KU-MU. Nomino za mahali kama shuleni, nyumbani na sokoni huchukua viambishi vya mahali. PA hutaja mahali maalum au karibu: Pale darasani pamefagiliwa. KU hutaja mahali pasipo bayana au mbali: Huko kijijini kwetu kuna amani. MU hutaja ndani ya mahali: Humu chumbani mwangu mna kitanda kipya.",
      'Viambishi vya upatanisho ni pa- kwa PA, ku- kwa KU na m- kwa MU. Kwa mfano, "Mle ndani mna giza" hutumia m- kwa sababu inataja ndani ya chumba. Vilevile, kimilikishi hubadilika: pangu, kwangu na mwangu.',
      'Fikiria Wanjiru anayeishi Nyeri. Anapozungumzia nyumbani kwao anasema, "Kwetu kuna baridi." Anapoingia darasani na kuona vitabu anasema, "Humu mna vitabu vingi." Sentensi hizi ni mfano wa ngeli ya mahali katika maisha ya kila siku.',
    ],
    keyFacts: [
      {
        title: "KU",
        statement:
          "Hutumiwa na vitenzi-jina: kusoma kunasaidia; ngeli hii haina wingi.",
      },
      {
        title: "PA",
        statement:
          "Mahali maalum au karibu: pale pamefagiliwa; kiambishi ni pa-.",
      },
      {
        title: "KU na MU",
        statement:
          "KU: mahali pasipo bayana au mbali (huko kuna amani). MU: ndani ya mahali (humu mna joto).",
      },
    ],
    workedExample: {
      problem: "Kamilisha: Humu darasani ___ wanafunzi wengi.",
      diagram: mahaliTable(false),
      steps: [
        'Neno "humu" linaonyesha ndani ya mahali, kwa hiyo ni ngeli ya MU.',
        "Kiambishi cha MU ni m-.",
        'Kitenzi cha kuwepo kinakuwa "mna".',
      ],
      answer: "mna",
    },
    commonMistakes: [
      "Kutumia kiambishi cha ngeli nyingine: Kusoma inanifurahisha badala ya kusoma kunanifurahisha",
      "Kuchanganya PA, KU na MU: Humu chumbani kuna joto badala ya mna joto",
      "Kujaribu kuandika wingi wa vitenzi-jina vya KU",
    ],
    realLifeLink:
      'Unaposema "Huku kuna baridi" au "Kusoma kunasaidia", unatumia ngeli hizi bila hata kujua.',
    diagrams: [kuTable(false), mahaliTable(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Ngeli ya KU",
      statement: "Vitenzi-jina hupatana na ku-: kusoma kwangu kunasaidia.",
    },
    {
      kind: "convention",
      title: "Ngeli ya mahali",
      statement: "PA hutumia pa-, KU hutumia ku- na MU hutumia m-.",
    },
  ],
  questions: [
    vq({
      key: "kis9-kumu-1",
      difficulty: "foundation",
      prompt:
        'Neno "kusoma" katika sentensi "Kusoma kunasaidia" liko katika ngeli gani?',
      diagram: kuTable(false),
      answer: mcq(["KU", "LI-YA", "KI-VI", "U-I"], 0),
      finalAnswer: "KU",
      steps: [
        s(
          "Kusoma ni kitenzi-jina",
          "Kinatumia kiambishi cha ku- katika upatanisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kumu-2",
      difficulty: "foundation",
      prompt: "Ngeli ya PA-KU-MU hutumiwa kutaja nini?",
      answer: mcq(["Mahali", "Wanyama", "Watu", "Vyombo"], 0),
      finalAnswer: "Mahali",
      steps: [
        s("PA-KU-MU ni ngeli ya mahali", "Pa-, ku- na m- hutaja mahali.", "B1"),
      ],
    }),
    vq({
      key: "kis9-kumu-3",
      difficulty: "standard",
      prompt: "Kamilisha: Mle ndani ya chumba ___ giza.",
      diagram: mahaliTable(true),
      answer: mcq(["mna", "una", "ina", "ana"], 0),
      finalAnswer: "mna",
      steps: [
        s(
          "Mle inaonyesha ndani ya mahali (MU)",
          "Kiambishi ni m-, kwa hiyo mna.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kumu-4",
      difficulty: "standard",
      prompt: "Ni sentensi ipi ina upatanisho sahihi wa ngeli ya KU?",
      diagram: kuTable(true),
      answer: mcq(
        [
          "Kusoma kwake kunapendeza.",
          "Kusoma yake inapendeza.",
          "Kusoma wake unapendeza.",
          "Kusoma zake zinapendeza.",
        ],
        0,
      ),
      finalAnswer: "Kusoma kwake kunapendeza.",
      steps: [
        s(
          "Kimilikishi ni kwake na kitenzi kinaanza kwa ku-",
          "Hivyo upatanisho ni wa KU.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kumu-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi ina kiambishi cha ngeli ya PA?",
      diagram: mahaliTable(false),
      answer: mcq(
        [
          "Pale kijijini pametulia.",
          "Pale kijijini ametulia.",
          "Pale kijijini yametulia.",
          "Pale kijijini limetulia.",
        ],
        0,
      ),
      finalAnswer: "Pale kijijini pametulia.",
      steps: [
        s(
          "Pale inataja mahali maalum",
          "Kitenzi kinapaswa kuanza kwa pa-: pametulia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kumu-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi ambayo ngeli yake ni tofauti na nyingine tatu?",
      diagram: mahaliTable(false),
      answer: mcq(
        [
          "Pale shuleni pamefagiliwa.",
          "Huko kwetu kuna amani.",
          "Humu mna joto.",
          "Mtoto amefika.",
        ],
        3,
      ),
      finalAnswer: "Mtoto amefika.",
      steps: [
        s(
          "Sentensi tatu zinataja mahali: pale, huko, humu",
          "Hizi ni PA, KU na MU.",
          "M1",
        ),
        s("Mtoto ni nomino ya A-WA", "Si nomino ya mahali.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Mnyambuliko: kutendana, kutendeana na kutendesha                */
/* ------------------------------------------------------------------ */

const mnyambuliko = makeConcept({
  slug: "k9-mnyambuliko-tendana-tendeana-tendesha",
  title: "Mnyambuliko: kutendana, kutendeana na kutendesha",
  summary:
    "Nyambua vitenzi katika kauli ya kutendana, kutendeana na kutendesha kwa kufuata upatanisho wa irabu.",
  lesson: {
    objectives: [
      "Kueleza maana ya kauli ya kutendana, kutendeana na kutendesha",
      "Kunyambua vitenzi sahihi kwa kufuata upatanisho wa irabu",
      "Kutumia vitenzi vilivyonyambuliwa katika sentensi",
    ],
    explanation: [
      "Mnyambuliko ni kuongeza viambishi katika mzizi wa kitenzi ili kupata kitenzi chenye maana mpya. Kwa mfano, mzizi -pig- ukiongezewa -an- unakuwa pigana. Kauli ya kutendana huonyesha kwamba watu wawili au zaidi wanatendeana kitendo kimoja. Mfano: Marafiki hao wanapendana sana.",
      "Kauli ya kutendeana huonyesha kwamba kila mmoja anamtendea mwenzake kitendo kwa niaba yake au kwa ajili yake. Hutokana na kutendea (-i- au -e-) na kutendana (-an-). Mfano: andika - andikiana. Dada na kaka waliandikiana barua wakiwa shuleni. Maana yake ni kwamba kila mmoja alimwandikia mwenzake.",
      "Kauli ya kutendesha huonyesha kusababisha mtu mwingine atende kitendo. Kiambishi chake ni -ish- au -esh-. Mfano: soma - somesha. Mwalimu Otieno huwasomesha wanafunzi wa gredi ya tisa. Maana yake ni kwamba huwafanya wasome, yaani huwafundisha.",
      "Upatanisho wa irabu: ikiwa irabu ya mwisho katika mzizi ni a, i au u, tunatumia -i- (pikisha, pikiana). Ikiwa ni e au o, tunatumia -e- (somesha, someana). Kauli ya kutendana (-an-) haibadiliki kwa upatanisho wa irabu: pigana, somana, chezana.",
    ],
    keyFacts: [
      {
        title: "Kutendana",
        statement:
          "-an-: kitendo kinafanywa kwa pamoja na pande mbili au zaidi (pigana, somana).",
      },
      {
        title: "Kutendeana",
        statement:
          "-i-/-e- na -an-: kila mmoja anamtendea mwenzake (andikiana, pikiana).",
      },
      {
        title: "Kutendesha",
        statement:
          "-ish-/-esh-: kusababisha mtu atende (pikisha, somesha, chezesha).",
      },
    ],
    workedExample: {
      problem: 'Nyambua kitenzi "soma" katika kauli ya kutendesha.',
      diagram: kauliTable(false),
      steps: [
        "Ondoa -a ya mwisho: som-.",
        "Irabu ya mwisho ya mzizi ni o, kwa hiyo tunatumia -esh-.",
        "Ongeza -a ya mwisho: som + esh + a.",
      ],
      answer: "somesha",
    },
    commonMistakes: [
      "Kutumia -ish- badala ya -esh- baada ya e au o: kusomisha badala ya kusomesha",
      "Kuchanganya kutendana na kutendeana",
      "Kusahau kuondoa -a ya mwisho kabla ya kuongeza kiambishi",
    ],
    realLifeLink:
      'Unapowaambia marafiki "Tusaidiane" au kusema mama anapikisha uji, unatumia kauli hizi.',
    diagrams: [
      kauliSim("piga", "tendana"),
      kauliSim("andika", "tendeana"),
      kauliSim("soma", "tendesha"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Upatanisho wa irabu",
      statement:
        "Baada ya a, i, u tumia -i-; baada ya e, o tumia -e-: pikisha, somesha.",
    },
    {
      kind: "definition",
      title: "Kauli ya kutendana",
      statement:
        "Huonyesha kitendo kinachofanywa na pande mbili au zaidi kwa wao kwa wao.",
    },
  ],
  questions: [
    vq({
      key: "kis9-kauli-1",
      difficulty: "foundation",
      prompt: 'Kitenzi "piga" katika kauli ya kutendana ni kipi?',
      diagram: kauliSim("piga", "tendana", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["pigana", "pigia", "pigisha", "pigwa"], 0),
      finalAnswer: "pigana",
      steps: [
        s("Mzizi pig- + -an- + -a", "Kauli ya kutendana hutumia -an-.", "B1"),
      ],
    }),
    vq({
      key: "kis9-kauli-2",
      difficulty: "foundation",
      prompt: 'Neno "somesha" lina maana gani?',
      diagram: kauliSim("soma", "tendesha", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        ["Kusababisha mtu asome", "Kusomea mtu", "Kusomana", "Kusomwa"],
        0,
      ),
      finalAnswer: "Kusababisha mtu asome",
      steps: [
        s(
          "-esh- ni kiambishi cha kutendesha",
          "Hufanya mtu mwingine atende kitendo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kauli-3",
      difficulty: "standard",
      prompt: 'Andika kitenzi "cheza" katika kauli ya kutendesha.',
      diagram: kauliSim("cheza", "tendesha", {
        interactive: false,
        hideResult: true,
      }),
      answer: text(["chezesha", "kuchezesha"]),
      finalAnswer: "chezesha",
      steps: [
        s(
          "Irabu ya mwisho ya chez- ni e",
          "Tunatumia -esh-: chez + esh + a.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kauli-4",
      difficulty: "standard",
      prompt: 'Andika kitenzi "andika" katika kauli ya kutendeana.',
      diagram: kauliSim("andika", "tendeana", {
        interactive: false,
        hideResult: true,
      }),
      answer: text(["andikiana", "kuandikiana"]),
      finalAnswer: "andikiana",
      steps: [
        s(
          "Irabu ya mwisho ya andik- ni i",
          "Tunatumia -i- na -an-: andik + i + an + a.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kauli-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi inatumia kauli ya kutendana?",
      diagram: kauliTable(false),
      answer: mcq(
        [
          "Marafiki hao wanapendana sana.",
          "Mama alimpikia mtoto.",
          "Mwalimu aliwasomesha.",
          "Kitabu kimesomwa.",
        ],
        0,
      ),
      finalAnswer: "Marafiki hao wanapendana sana.",
      steps: [
        s(
          "Wanapendana: kila mmoja anampenda mwenzake",
          "Kiambishi -an- kinaonyesha kutendana.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-kauli-6",
      difficulty: "advanced",
      prompt: 'Sentensi "Dada na kaka walipikiana chai" ina maana gani?',
      diagram: kauliSim("pika", "tendeana", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Kila mmoja alimpikia mwenzake chai",
          "Waliwasababisha wengine kupika chai",
          "Chai ilipikwa na mtu mmoja",
          "Walipigana kwa sababu ya chai",
        ],
        0,
      ),
      finalAnswer: "Kila mmoja alimpikia mwenzake chai",
      steps: [
        s(
          "Pikiana = pik + i + an + a",
          "-i- ni kutendea na -an- ni kutendana.",
          "M1",
        ),
        s(
          "Kutendeana humaanisha kila mmoja anamtendea mwenzake",
          "Kwa hiyo kila mmoja alimpikia mwenzake.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Hali ya masharti                                                */
/* ------------------------------------------------------------------ */

const masharti = makeConcept({
  slug: "k9-hali-ya-masharti",
  title: "Hali ya masharti: -nge-, -ngali- na -ki-",
  summary:
    "Tumia viambishi -nge-, -ngali- na -ki- kuonyesha masharti yanayowezekana na yasiyotimia.",
  lesson: {
    objectives: [
      "Kutambua viambishi -nge-, -ngali- na -ki- vya hali ya masharti",
      "Kutofautisha sharti linalowezekana na lisilotimia",
      "Kutunga sentensi sahihi za masharti",
    ],
    explanation: [
      "Hali ya masharti huonyesha kwamba jambo moja litatendeka au lingetendeka ikiwa sharti fulani litatimia. Viambishi vikuu ni -nge-, -ngali- na -ki-. Kila kimoja kina maana yake.",
      "Kiambishi -nge- huonyesha sharti ambalo halijatimia, kwa sasa au baadaye. Mfano: Ningekuwa na pesa, ningenunua baiskeli. Maana yake ni kwamba sina pesa kwa sasa. Vilevile: Wangejua, wangekuja.",
      "Kiambishi -ngali- huonyesha sharti ambalo halikutimia zamani. Mfano: Ningalijua, ningalikuja mapema. Maana yake ni kwamba sikujua, kwa hiyo sikuja mapema. Kiambishi -nge- na -ngali- hutumika kwa mpangilio sawa katika sehemu mbili za sentensi.",
      "Kiambishi -ki- huonyesha sharti linaloweza kutimia. Mfano: Ukisoma kwa bidii, utafaulu. Hapa kufaulu kunawezekana. Kiambishi -ki- pia hutumika kuonyesha kitendo kinachofanyika wakati huohuo, kwa mfano Alikuja akiimba.",
    ],
    keyFacts: [
      {
        title: "-nge-",
        statement:
          "Sharti lisilotimia sasa au baadaye: Ningekuwa tajiri, ningenunua gari.",
      },
      {
        title: "-ngali-",
        statement: "Sharti lisilotimia zamani: Ningalijua, ningalikuja.",
      },
      { title: "-ki-", statement: "Sharti linalowezekana: Ukisoma, utafaulu." },
    ],
    workedExample: {
      problem: "Kamilisha: Ningekuwa na nauli, ___ Mombasa.",
      diagram: masharitiTable(false),
      steps: [
        "Sehemu ya kwanza inatumia -nge-: ningekuwa.",
        "Sehemu ya pili lazima itumie -nge- pia.",
        "Kitenzi ni safiri: ni + nge + safiri.",
      ],
      answer: "ningesafiri",
    },
    commonMistakes: [
      "Kuchanganya -nge- na -ngali-",
      "Kutumia wakati wa -li- katika sehemu ya pili: Ningekuwa na pesa, nilinunua",
      "Kutumia -ki- kwa sharti lisilotimia",
    ],
    realLifeLink:
      'Unapojitakia, "Ningekuwa na simu, ningepiga" au kumhimiza rafiki, "Ukijibidiisha, utafaulu", unatumia hali ya masharti.',
    diagrams: [masharitiTable(false), sherehe],
  },
  principles: [
    {
      kind: "convention",
      title: "Masharti yasiyotimia",
      statement:
        "-nge- hutumika kwa sasa au baadaye; -ngali- hutumika kwa zamani.",
    },
    {
      kind: "convention",
      title: "Sharti linalowezekana",
      statement:
        "-ki- huonyesha jambo linaloweza kutimia ikiwa sharti litatimizwa.",
    },
  ],
  questions: [
    vq({
      key: "kis9-masharti-1",
      difficulty: "foundation",
      prompt: "Kiambishi cha sharti linalowezekana kutimia ni kipi?",
      diagram: masharitiTable(true),
      answer: mcq(["-ki-", "-nge-", "-li-", "-ta-"], 0),
      finalAnswer: "-ki-",
      steps: [
        s(
          "Ukisoma, utafaulu",
          "-ki- huonyesha sharti linaloweza kutimia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-masharti-2",
      difficulty: "foundation",
      prompt: "Kamilisha: Ningekuwa na nauli, ___ Mombasa.",
      answer: mcq(["ningesafiri", "nilisafiri", "nitasafiri", "ninasafiri"], 0),
      finalAnswer: "ningesafiri",
      steps: [
        s(
          "Sehemu ya kwanza ina -nge-",
          "Sehemu ya pili pia hutumia -nge-: ningesafiri.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-masharti-3",
      difficulty: "standard",
      prompt: "Ni sentensi ipi inaonyesha sharti lisilotimia la zamani?",
      diagram: masharitiTable(false),
      answer: mcq(
        [
          "Ningalijua, ningalikuja mapema.",
          "Ukija, nitafurahi.",
          "Ningekuwa tajiri, ningenunua gari.",
          "Akisoma, atafaulu.",
        ],
        0,
      ),
      finalAnswer: "Ningalijua, ningalikuja mapema.",
      steps: [
        s(
          "Kiambishi -ngali- kinatumika kwa zamani",
          "Sharti halikutimia: sikujua na sikuja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-masharti-4",
      difficulty: "standard",
      prompt: "Kamilisha: Ukisoma kwa bidii, ___ mtihani.",
      answer: mcq(["utafaulu", "ungefaulu", "ulifaulu", "ungalifaulu"], 0),
      finalAnswer: "utafaulu",
      steps: [
        s(
          "Sharti ni linalowezekana (-ki-)",
          "Matokeo yanatumia wakati ujao: utafaulu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-masharti-5",
      difficulty: "standard",
      prompt: "Soma mazungumzo. Kwa nini Baraka hakuhudhuria sherehe?",
      diagram: sherehe,
      answer: mcq(
        [
          "Hakujua amealikwa kwa sababu kadi haikumfikia",
          "Alikuwa mgonjwa",
          "Hakutaka kwenda",
          "Alikuwa safarini",
        ],
        0,
      ),
      finalAnswer: "Hakujua amealikwa kwa sababu kadi haikumfikia",
      steps: [
        s(
          "Baraka anasema: Ningalijua ningalikuja",
          "Hii inamaanisha hakujua, na kadi haikumfikia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-masharti-6",
      difficulty: "advanced",
      prompt:
        'Baraka anasema: "Ningekuwa na simu, ningekupigia." Hii ina maana gani?',
      diagram: sherehe,
      answer: mcq(
        [
          "Hana simu kwa sasa, kwa hiyo hawezi kupiga",
          "Alikuwa na simu lakini hakupiga",
          "Atapiga kesho kwa hakika",
          "Amepiga simu mara nyingi",
        ],
        0,
      ),
      finalAnswer: "Hana simu kwa sasa, kwa hiyo hawezi kupiga",
      steps: [
        s(
          "Kiambishi -nge- kinaonyesha sharti lisilotimia",
          "Sharti ni kuwa na simu, na halijatimia.",
          "M1",
        ),
        s(
          "Matokeo hayawezi kutokea",
          "Hawezi kupiga kwa sababu hana simu.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Aina za sentensi                                                */
/* ------------------------------------------------------------------ */

const ainaZaSentensi = makeConcept({
  slug: "k9-aina-za-sentensi",
  title: "Aina za sentensi: sahili, ambatano na changamano",
  summary:
    "Tofautisha sentensi sahili, ambatano na changamano kwa kutumia vishazi huru na tegemezi.",
  lesson: {
    objectives: [
      "Kutofautisha kishazi huru na kishazi tegemezi",
      "Kutambua sentensi sahili, ambatano na changamano",
      "Kutunga sentensi za kila aina",
    ],
    explanation: [
      'Kishazi ni kipande cha sentensi chenye kitenzi. Kishazi huru kinajitosheleza kimaana peke yake, kwa mfano "Wanafunzi wanasoma." Kishazi tegemezi hakijitoshelezi na kinahitaji kishazi kingine, kwa mfano "ambaye anasoma" au "kwa sababu mvua inanyesha".',
      "Sentensi sahili ina kishazi huru kimoja tu. Mfano: Wanafunzi wanacheza uwanjani. Sentensi ambatano ina vishazi huru viwili au zaidi vilivyounganishwa kwa viunganishi kama na, lakini, au, ila na kisha. Mfano: Baba analima na mama anapika.",
      'Sentensi changamano ina kishazi huru kimoja na kishazi tegemezi kimoja au zaidi. Vishazi tegemezi huanzishwa na maneno kama ambaye, kwa sababu, ingawa, ikiwa au kiambishi cha -o-. Mfano: Mwalimu aliyetufundisha ni mkarimu. Hapa "aliyetufundisha" ni kishazi tegemezi.',
      "Ili kutambua aina ya sentensi, tumia mchoro wa maamuzi. Kwanza uliza kama kuna kishazi kimoja tu. Ikiwa ndiyo, ni sahili. Ikiwa hapana, uliza kama vishazi vyote ni huru. Ikiwa ndiyo, ni ambatano; ikiwa hapana, ni changamano.",
    ],
    keyFacts: [
      {
        title: "Sahili",
        statement: "Kishazi huru kimoja: Wanafunzi wanasoma.",
      },
      {
        title: "Ambatano",
        statement:
          "Vishazi huru viwili au zaidi: Baba analima na mama anapika.",
      },
      {
        title: "Changamano",
        statement:
          "Kishazi huru na kishazi tegemezi: Mtoto aliyefika ni mgeni.",
      },
    ],
    workedExample: {
      problem:
        'Tambua aina ya sentensi: "Ingawa mvua ilinyesha, tulienda shuleni."',
      diagram: sentensiTree(false),
      steps: [
        'Sentensi ina vishazi viwili: "Ingawa mvua ilinyesha" na "tulienda shuleni".',
        'Kishazi cha kwanza kinaanzishwa na "ingawa", kwa hiyo ni tegemezi.',
        "Sentensi ina kishazi huru na kishazi tegemezi.",
      ],
      answer: "Sentensi changamano.",
    },
    commonMistakes: [
      "Kudhani sentensi yoyote yenye maneno mengi ni ambatano",
      "Kuchanganya kishazi tegemezi na kishazi huru",
      'Kudhani kwamba kiunganishi "na" kila mara huunda sentensi ambatano',
    ],
    realLifeLink:
      "Unapoandika insha au kumweleza mwalimu jambo, unatumia sentensi za aina hizi kuunganisha mawazo yako.",
    diagrams: [
      sentensiTree(false),
      sentensiTable(false),
      sentenceSim(
        ["Wanafunzi", "wa", "gredi", "ya", "tisa", "wanasoma", "Kiswahili."],
        { hint: "Sentensi sahili" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kishazi huru",
      statement: "Kishazi kinachojitosheleza kimaana peke yake.",
    },
    {
      kind: "definition",
      title: "Sentensi changamano",
      statement: "Sentensi yenye kishazi huru na kishazi tegemezi.",
    },
  ],
  questions: [
    vq({
      key: "kis9-sentensi-1",
      difficulty: "foundation",
      prompt:
        "Kwa mujibu wa mchoro, sentensi yenye kishazi kimoja tu ni ya aina gani?",
      diagram: sentensiTree(true),
      answer: mcq(["Sahili", "Ambatano", "Changamano", "Tegemezi"], 0),
      finalAnswer: "Sahili",
      steps: [
        s(
          'Jibu la "Ndiyo" kwa swali la kwanza',
          "Linaelekeza kwenye sentensi sahili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-sentensi-2",
      difficulty: "foundation",
      prompt: "Kishazi huru ni kipi?",
      answer: mcq(
        [
          "Kishazi kinachojitosheleza kimaana peke yake",
          "Kishazi kisichokuwa na kitenzi",
          "Kishazi kinachohitaji kishazi kingine",
          "Neno moja lisilo na maana",
        ],
        0,
      ),
      finalAnswer: "Kishazi kinachojitosheleza kimaana peke yake",
      steps: [
        s(
          "Kishazi huru kina maana kamili",
          "Kishazi tegemezi ndicho kinachohitaji kishazi kingine.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-sentensi-3",
      difficulty: "standard",
      prompt: '"Baba analima na mama anapika." Hii ni sentensi ya aina gani?',
      diagram: sentensiTable(false),
      answer: mcq(["Ambatano", "Sahili", "Changamano", "Tegemezi"], 0),
      finalAnswer: "Ambatano",
      steps: [
        s(
          'Vishazi "baba analima" na "mama anapika" vyote ni huru',
          'Vimeunganishwa kwa "na".',
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-sentensi-4",
      difficulty: "standard",
      prompt: "Ni sentensi ipi kati ya hizi ni changamano?",
      diagram: sentensiTree(false),
      answer: mcq(
        [
          "Mtoto aliyefika jana ni mgeni wetu.",
          "Mtoto amefika.",
          "Mtoto amefika na mama ameondoka.",
          "Wanafunzi wanasoma.",
        ],
        0,
      ),
      finalAnswer: "Mtoto aliyefika jana ni mgeni wetu.",
      steps: [
        s(
          '"aliyefika jana" ni kishazi tegemezi',
          "Sentensi ina kishazi huru na kishazi tegemezi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-sentensi-5",
      difficulty: "standard",
      prompt:
        "Maneno ya sentensi yamechanganywa kwenye vipande. Chagua mpangilio sahihi wa sentensi changamano.",
      diagram: sentenceSim(
        ["Mwalimu", "aliyetufundisha", "Kiswahili", "ni", "mkarimu."],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Mwalimu aliyetufundisha Kiswahili ni mkarimu.",
          "Aliyetufundisha mwalimu Kiswahili mkarimu ni.",
          "Mwalimu ni aliyetufundisha mkarimu Kiswahili.",
          "Kiswahili mwalimu ni aliyetufundisha mkarimu.",
        ],
        0,
      ),
      finalAnswer: "Mwalimu aliyetufundisha Kiswahili ni mkarimu.",
      steps: [
        s(
          "Mtenda hutangulia, kisha kishazi tegemezi, kisha kiarifu",
          "Mpangilio huu ndio wenye maana kamili.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-sentensi-6",
      difficulty: "advanced",
      prompt:
        '"Ingawa mvua ilinyesha, tulienda shuleni." Ni sentensi ya aina gani na kwa nini?',
      diagram: sentensiTree(false),
      answer: mcq(
        [
          "Changamano, kwa sababu ina kishazi tegemezi (ingawa mvua ilinyesha)",
          "Ambatano, kwa sababu ina vishazi viwili",
          "Sahili, kwa sababu ni fupi",
          'Ambatano, kwa sababu ina neno "ingawa"',
        ],
        0,
      ),
      finalAnswer:
        "Changamano, kwa sababu ina kishazi tegemezi (ingawa mvua ilinyesha)",
      steps: [
        s(
          '"Ingawa mvua ilinyesha" hakijitoshelezi',
          "Ni kishazi tegemezi.",
          "M1",
        ),
        s(
          'Kishazi huru "tulienda shuleni" kimeunganishwa nacho',
          "Kwa hiyo ni changamano.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Virejeshi: amba- na -o-                                         */
/* ------------------------------------------------------------------ */

const virejeshi = makeConcept({
  slug: "k9-virejeshi-amba-na-o",
  title: "Virejeshi: amba- na -o-",
  summary:
    "Tumia kirejeshi cha amba- na kirejeshi cha -o- kurejelea nomino iliyotajwa katika sentensi.",
  lesson: {
    objectives: [
      "Kueleza kazi ya virejeshi katika sentensi",
      "Kutumia kirejeshi cha amba- kulingana na ngeli",
      "Kutumia kirejeshi cha -o- katika kitenzi",
    ],
    explanation: [
      "Kirejeshi ni neno au kiambishi kinachorejelea nomino iliyotajwa awali. Katika Kiswahili kuna aina mbili kuu: kirejeshi cha amba- na kirejeshi cha -o-. Vyote huunda vishazi tegemezi.",
      "Kirejeshi cha amba- huandikwa kama neno tofauti kabla ya kitenzi. Hubadilika kulingana na ngeli: ambaye (A-WA umoja), ambao (A-WA wingi), ambacho (KI-VI umoja), ambavyo (KI-VI wingi), ambalo (LI-YA umoja), ambayo (LI-YA wingi, I-ZI umoja, U-I wingi) na ambazo (I-ZI wingi). Mfano: Mwalimu ambaye anatufundisha ni mkarimu.",
      "Kirejeshi cha -o- ni kiambishi ndani ya kitenzi. Huja baada ya kiambishi cha wakati: a-na-ye-soma, a-li-ye-soma. Mfano: Mwalimu anayetufundisha ni mkarimu. Katika A-WA umoja kinakuwa -ye-, na katika ngeli nyingine ni -o- pamoja na kiambishi cha ngeli, kwa mfano kinachoanguka, vilivyoanguka.",
      'Kirejeshi cha amba- na cha -o- vina kazi sawa, lakini hatuvitumii pamoja. Tunasema "mtoto ambaye anasoma" au "mtoto anayesoma", lakini si "mtoto ambaye anayesoma". Katika mfano huu, fikiria Wanjiru aliyepanda miti shuleni: "Wanjiru ambaye alipanda miti" ni sawa na "Wanjiru aliyepanda miti".',
    ],
    keyFacts: [
      {
        title: "Amba-",
        statement:
          "Neno tofauti: ambaye, ambao, ambacho, ambavyo, ambalo, ambayo, ambazo.",
      },
      {
        title: "-o-",
        statement:
          "Kiambishi ndani ya kitenzi: anayesoma, waliosoma, kilichoanguka.",
      },
      {
        title: "Kanuni",
        statement: "Usitumie amba- na -o- pamoja katika kishazi kimoja.",
      },
    ],
    workedExample: {
      problem:
        'Badilisha "Mwanafunzi ambaye alifaulu" kwa kutumia kirejeshi cha -o-.',
      diagram: rejeshiOTable,
      steps: [
        "Ondoa amba-: Mwanafunzi alifaulu.",
        "Kitenzi kiko katika wakati uliopita: a-li- + ye + faulu.",
        "Ngeli ni A-WA umoja, kwa hiyo kirejeshi ni -ye-.",
      ],
      answer: "Mwanafunzi aliyefaulu",
    },
    commonMistakes: [
      "Kutumia amba- na -o- pamoja: mtoto ambaye anayesoma",
      "Kutumia kirejeshi cha ngeli isiyo sahihi: kitabu ambaye badala ya kitabu ambacho",
      "Kusahau kuandika amba- na kitenzi kama maneno mawili tofauti",
    ],
    realLifeLink:
      "Katika kuandika barua na insha, virejeshi hukusaidia kuunganisha mawazo na kuepuka kurudia nomino.",
    diagrams: [ambaTable(false), rejeshiOTable, bustaniPassage],
  },
  principles: [
    {
      kind: "convention",
      title: "Amba-",
      statement:
        "Kirejeshi cha amba- hubadilika kulingana na ngeli ya nomino inayorejelewa.",
    },
    {
      kind: "convention",
      title: "-o-",
      statement:
        "Kirejeshi cha -o- huwekwa ndani ya kitenzi baada ya kiambishi cha wakati.",
    },
  ],
  questions: [
    vq({
      key: "kis9-rej-1",
      difficulty: "foundation",
      prompt: "Kirejeshi cha amba- cha ngeli ya KI-VI (umoja) ni kipi?",
      diagram: ambaTable(true),
      answer: mcq(["ambaye", "ambacho", "ambalo", "ambavyo"], 1),
      finalAnswer: "ambacho",
      steps: [s("Kitabu ambacho", "KI-VI umoja hutumia ambacho.", "B1")],
    }),
    vq({
      key: "kis9-rej-2",
      difficulty: "foundation",
      prompt: "Kamilisha: Mtoto ___ anasoma ni dada yangu.",
      answer: mcq(["ambaye", "ambacho", "ambao", "ambalo"], 0),
      finalAnswer: "ambaye",
      steps: [s("Mtoto ni A-WA umoja", "Kirejeshi ni ambaye.", "B1")],
    }),
    vq({
      key: "kis9-rej-3",
      difficulty: "standard",
      prompt: "Kamilisha: Watoto ___ jana walipewa zawadi.",
      diagram: rejeshiOTable,
      answer: mcq(
        ["waliocheza", "wanaocheza", "watakaocheza", "walivyocheza"],
        0,
      ),
      finalAnswer: "waliocheza",
      steps: [
        s(
          "Jana ni wakati uliopita (-li-)",
          "A-WA wingi: wa-li-o-cheza = waliocheza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-rej-4",
      difficulty: "standard",
      prompt: "Ni sentensi ipi imetumia kirejeshi cha amba- sawasawa?",
      diagram: ambaTable(false),
      answer: mcq(
        [
          "Miti ambayo ilianguka jana imekatwa.",
          "Miti ambao ilianguka jana imekatwa.",
          "Miti ambacho ilianguka jana imekatwa.",
          "Miti ambalo ilianguka jana imekatwa.",
        ],
        0,
      ),
      finalAnswer: "Miti ambayo ilianguka jana imekatwa.",
      steps: [s("Miti ni U-I wingi", "Kirejeshi sahihi ni ambayo.", "B1")],
    }),
    vq({
      key: "kis9-rej-5",
      difficulty: "standard",
      prompt: 'Badilisha "Mwanafunzi ambaye alifaulu" kwa kirejeshi cha -o-.',
      diagram: rejeshiOTable,
      answer: mcq(
        [
          "Mwanafunzi aliyefaulu",
          "Mwanafunzi anayefaulu",
          "Mwanafunzi alipofaulu",
          "Mwanafunzi atakayefaulu",
        ],
        0,
      ),
      finalAnswer: "Mwanafunzi aliyefaulu",
      steps: [
        s(
          "Wakati uliopita: a-li-ye-faulu",
          "Chaguo zingine ni za wakati mwingine.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis9-rej-6",
      difficulty: "advanced",
      prompt:
        'Katika kifungu, neno "uliopandwa" (mti uliopandwa) liko katika ngeli gani?',
      diagram: bustaniPassage,
      answer: mcq(["A-WA", "U-I", "KI-VI", "I-ZI"], 1),
      finalAnswer: "U-I",
      steps: [
        s(
          "Uliopandwa = u-li-o-pandwa",
          "Kiambishi cha ngeli ni u- na nomino ni mti.",
          "M1",
        ),
        s("Mti ni nomino ya umoja ya U-I", "Wingi wake ni miti.", "A1"),
      ],
    }),
  ],
});

export const sarufi9: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "ngeli",
      title: "Ngeli",
      description: "Ngeli ya U-ZI na YA-YA na ngeli ya KU na PA-KU-MU.",
      concepts: [uziYaYa, kuPaKuMu],
    },
    {
      slug: "vitenzi",
      title: "Vitenzi",
      description: "Mnyambuliko wa vitenzi na hali ya masharti.",
      concepts: [mnyambuliko, masharti],
    },
    {
      slug: "sentensi",
      title: "Sentensi",
      description: "Aina za sentensi na virejeshi.",
      concepts: [ainaZaSentensi, virejeshi],
    },
  ],
};
