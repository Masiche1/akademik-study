import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  kauliSim,
  makeConcept,
  mcq,
  net,
  flow,
  ngeliSim,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi ya 8, uwanja: Sarufi.
 * Vijisehemu: Ngeli; Vitenzi; Maneno na sentensi. */

type Kiwango = "foundation" | "standard" | "advanced";

/** Swali lenye hatua za alama kulingana na kiwango chake. */
const swali = (
  key: string,
  difficulty: Kiwango,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  rule: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer,
    finalAnswer,
    steps:
      difficulty === "foundation"
        ? [s(finalAnswer, rule, "B1")]
        : difficulty === "standard"
          ? [
              s("Kumbuka kanuni inayohusika", rule, "M1"),
              s(finalAnswer, "Tumia kanuni hiyo kupata jibu sahihi.", "A1"),
            ]
          : [
              s("Chambua swali hatua kwa hatua", rule, "M1"),
              s(
                "Linganisha chaguo zote",
                "Chaguo zingine zina makosa ya kisarufi au ya maana.",
                "M1",
              ),
              s(finalAnswer, "Jibu hili pekee ndilo sahihi.", "A1"),
            ],
  });

/** Swali la kuchagua jibu moja kati ya manne. */
const chagua = (
  key: string,
  difficulty: Kiwango,
  prompt: string,
  options: string[],
  correct: number,
  rule: string,
  diagram?: Diagram,
) =>
  swali(
    key,
    difficulty,
    prompt,
    mcq(options, correct),
    options[correct],
    rule,
    diagram,
  );

/* ------------------------------------------------------------------ */
/* 1. Ngeli ya LI-YA na I-ZI                                          */
/* ------------------------------------------------------------------ */

const ngeliTable = (missing: boolean) =>
  table(
    ["Ngeli", "Umoja", "Wingi", "Upatanisho (umoja na wingi)"],
    [
      ["LI-YA", "gari", "magari", "li- na ya-"],
      ["LI-YA", "jicho", "macho", "li- na ya-"],
      ["I-ZI", "barabara", "barabara", missing ? "?" : "i- na zi-"],
      ["I-ZI", "kalamu", "kalamu", "i- na zi-"],
    ],
    "Ngeli ya LI-YA na I-ZI",
  );

const tambuaNgeliChati = (missing: boolean) =>
  net(
    "Kutambua ngeli ya nomino",
    [
      ["start", "Chunguza nomino", 0.5, 0, "search"],
      [
        "q1",
        "Wingi huanza na ma- na upatanisho ni li-/ya-?",
        0.5,
        0.33,
        "search",
        "decision",
      ],
      ["liya", missing ? "?" : "LI-YA", 0.12, 1, "layers", "result"],
      [
        "q2",
        "Umoja na wingi hufanana na upatanisho ni i-/zi-?",
        0.72,
        0.68,
        "search",
        "decision",
      ],
      ["izi", "I-ZI", 0.5, 1, "house", "result"],
      ["nyingine", "Ngeli nyingine", 0.94, 1, "box", "result"],
    ],
    [
      ["start", "q1"],
      ["q1", "liya", "Ndiyo"],
      ["q1", "q2", "Hapana"],
      ["q2", "izi", "Ndiyo"],
      ["q2", "nyingine", "Hapana"],
    ],
    [
      [
        "Chunguza nomino",
        "Angalia nomino katika umoja na wingi, kisha uangalie neno linalopatana nayo.",
        "search",
      ],
      [
        "Ngeli ya LI-YA",
        "Wingi huanza na ma- (jiwe - mawe, embe - maembe) na upatanisho ni li- kwa umoja na ya- kwa wingi.",
        "layers",
      ],
      [
        "Ngeli ya I-ZI",
        "Nomino hubaki vilevile katika wingi (meza - meza). Upatanisho ni i- kwa umoja na zi- kwa wingi.",
        "house",
      ],
      [
        "Ngeli nyingine",
        "Ikiwa hakuna sharti lililotimia, nomino iko katika ngeli nyingine kama A-WA, KI-VI au U-I.",
        "box",
      ],
    ],
    {
      aspect: 0.8,
      caption: "Mchoro wa maamuzi wa kutambua ngeli ya LI-YA na I-ZI.",
    },
  );

const ngeliLiYa = makeConcept({
  slug: "k8-ngeli-li-ya-na-i-zi",
  title: "Ngeli ya LI-YA na I-ZI",
  summary:
    "Tambua nomino za ngeli ya LI-YA na I-ZI na uzitumie kwa upatanisho sahihi wa kisarufi katika umoja na wingi.",
  lesson: {
    objectives: [
      "Kutambua nomino za ngeli ya LI-YA na ngeli ya I-ZI",
      "Kuandika umoja na wingi wa nomino za ngeli hizo",
      "Kutumia viambishi vya upatanisho li-, ya-, i- na zi- katika sentensi sahihi",
    ],
    explanation: [
      "Ngeli ni makundi ambamo nomino huwekwa kulingana na maumbo yake na viambishi vya upatanisho vinavyoambatana nazo. Katika Gredi ya 8, tunasoma ngeli mbili: LI-YA na I-ZI. Kila nomino hupatana na vivumishi, vimilikishi na vitenzi kwa kufuata ngeli yake.",
      "Nomino za ngeli ya LI-YA katika umoja huanza na ji- au hazina kiambishi maalum, kwa mfano jicho, jiwe, tunda, embe, gari, shamba na yai. Katika wingi nyingi huchukua kiambishi ma-: macho, mawe, matunda, maembe, magari, mashamba na mayai. Upatanisho wake ni li- kwa umoja na ya- kwa wingi. Tunasema: 'Embe langu zuri limeanguka.' na 'Maembe yangu mazuri yameanguka.'",
      "Nomino za ngeli ya I-ZI nyingi huanza na n-, ny- au hazibadiliki kamwe katika wingi: nyumba, meza, barabara, kalamu, shule, ndizi na chupa. Kwa hivyo, wingi hujulikana kwa upatanisho tu. Upatanisho wake ni i- kwa umoja na zi- kwa wingi. Tunasema: 'Nyumba yangu nzuri imeanguka.' na 'Nyumba zangu nzuri zimeanguka.'",
      "Tofauti kuu ni kwamba nomino za LI-YA hubadilika katika wingi (jiwe - mawe) huku za I-ZI zikibaki vilevile (meza - meza). Pia vivumishi vya LI-YA huanza na ma- katika wingi (mazuri), lakini vya I-ZI huanza na n- (nzuri). Mchoro wa maamuzi unakusaidia kutambua ngeli ya nomino yoyote.",
    ],
    keyFacts: [
      {
        title: "LI-YA",
        statement:
          "Umoja: li-, wingi: ya-. Mfano: Jiwe lile limeanguka. Mawe yale yameanguka.",
      },
      {
        title: "I-ZI",
        statement:
          "Umoja: i-, wingi: zi-. Mfano: Meza hii imevunjika. Meza hizi zimevunjika.",
      },
      {
        title: "Wingi wa I-ZI",
        statement:
          "Nomino nyingi za I-ZI hazibadiliki katika wingi, kwa hivyo tunategemea upatanisho.",
      },
    ],
    workedExample: {
      problem:
        "Andika sentensi hii katika wingi: 'Jiwe langu zuri limeanguka.'",
      diagram: ngeliSim("LI-YA", "wingi", {
        nouns: { umoja: "jiwe", wingi: "mawe" },
      }),
      steps: [
        "Tambua ngeli: 'jiwe' liko katika ngeli ya LI-YA.",
        "Badilisha nomino kuwa wingi: jiwe - mawe.",
        "Badilisha viambishi vya upatanisho: langu - yangu, zuri - mazuri, limeanguka - yameanguka.",
      ],
      answer: "Mawe yangu mazuri yameanguka.",
    },
    commonMistakes: [
      "Kusema 'Maembe langu limeiva' badala ya 'Maembe yangu yameiva'",
      "Kubadilisha wingi wa nomino za I-ZI kwa kuongeza ma- (kama 'manyumba')",
      "Kutumia li- badala ya i- kwa nomino za I-ZI, kwa mfano 'Shule lile'",
    ],
    realLifeLink:
      "Mama sokoni husema 'Maembe haya ni matamu' na mwalimu darasani husema 'Meza zetu zimepangwa vizuri'. Upatanisho sahihi hufanya mawasiliano yawe wazi.",
    diagrams: [
      ngeliSim("LI-YA", "umoja", { nouns: { umoja: "jicho", wingi: "macho" } }),
      ngeliSim("I-ZI", "wingi", { nouns: { umoja: "meza", wingi: "meza" } }),
      tambuaNgeliChati(false),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Upatanisho wa LI-YA",
      statement: "Nomino za LI-YA hupatana na li- kwa umoja na ya- kwa wingi.",
    },
    {
      kind: "convention",
      title: "Upatanisho wa I-ZI",
      statement: "Nomino za I-ZI hupatana na i- kwa umoja na zi- kwa wingi.",
    },
  ],
  questions: [
    swali(
      "kis8-ngeli-1",
      "foundation",
      "Ni nomino ipi iliyo katika ngeli ya LI-YA?",
      mcq(["Jicho", "Kiti", "Mtoto", "Mti"], 0),
      "Jicho",
      "Wingi wa 'jicho' ni 'macho' na upatanisho ni li-/ya-.",
    ),
    swali(
      "kis8-ngeli-2",
      "foundation",
      "Andika wingi wa nomino 'jiwe'.",
      text(["mawe"]),
      "mawe",
      "Nomino za LI-YA huchukua ma- katika wingi.",
    ),
    chagua(
      "kis8-ngeli-3",
      "standard",
      "Mchoro unaonyesha nomino 'embe' (umoja) na 'maembe' (wingi) katika ngeli ya LI-YA. Chagua sentensi sahihi ya wingi.",
      [
        "Maembe langu zuri limeanguka.",
        "Maembe zangu nzuri zimeanguka.",
        "Maembe yangu mazuri yameanguka.",
        "Maembe yangu mazuri limeanguka.",
      ],
      2,
      "Wingi wa LI-YA hupatana na ya-: yangu, mazuri, yameanguka.",
      ngeliSim("LI-YA", "wingi", {
        nouns: { umoja: "embe", wingi: "maembe" },
        interactive: false,
        hideResult: true,
      }),
    ),
    chagua(
      "kis8-ngeli-4",
      "standard",
      "Mchoro unaonyesha nomino 'meza' katika ngeli ya I-ZI. Chagua sentensi sahihi ya umoja.",
      [
        "Meza zangu nzuri zimeanguka.",
        "Meza yangu nzuri imeanguka.",
        "Meza langu zuri limeanguka.",
        "Meza yangu mzuri umeanguka.",
      ],
      1,
      "Umoja wa I-ZI hupatana na i-: yangu, nzuri, imeanguka.",
      ngeliSim("I-ZI", "umoja", {
        nouns: { umoja: "meza", wingi: "meza" },
        interactive: false,
        hideResult: true,
      }),
    ),
    chagua(
      "kis8-ngeli-5",
      "standard",
      "Jedwali linaonyesha viambishi vya upatanisho. Viambishi vipi vinakosekana katika ngeli ya I-ZI?",
      ["li- na ya-", "ki- na vi-", "u- na i-", "i- na zi-"],
      3,
      "Ngeli ya I-ZI hupatana na i- kwa umoja na zi- kwa wingi.",
      ngeliTable(true),
    ),
    chagua(
      "kis8-ngeli-6",
      "advanced",
      "Ni sentensi ipi iliyo na upatanisho sahihi wa kisarufi?",
      [
        "Jicho lake imeuma sana.",
        "Mayai yangu zimevunjika.",
        "Barabara ile zimefunguliwa jana.",
        "Mashamba yetu makubwa yamelimwa.",
      ],
      3,
      "Mashamba ni LI-YA wingi, kwa hivyo hupatana na ya-: yetu, makubwa, yamelimwa.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Vivumishi na viwakilishi                                        */
/* ------------------------------------------------------------------ */

const vivumishiJedwali = (missing: boolean) =>
  table(
    ["Aina ya kivumishi", "Mfano", "Sentensi"],
    [
      ["Cha sifa", "-refu", "Mwalimu mrefu alitufundisha."],
      [
        missing ? "?" : "Cha idadi",
        "-wili",
        "Watoto wawili wanacheza uwanjani.",
      ],
      ["Cha kuonyesha", "huyu, hawa", "Wanafunzi hawa ni wageni."],
      ["Cha kumiliki", "-angu, -etu", "Kitabu changu kimepotea."],
      ["Cha pekee", "-ote, -enyewe", "Wanafunzi wote wamefika."],
    ],
    "Aina za vivumishi",
  );

const kivumishiKiwakilishi = table(
  ["Kivumishi (hufuata nomino)", "Kiwakilishi (husimama badala ya nomino)"],
  [
    ["Kitabu changu kimepotea.", "Changu kimepotea."],
    ["Wanafunzi wale wamefika.", "Wale wamefika."],
    ["Mtoto mmoja ameondoka.", "Mmoja ameondoka."],
    ["Mwalimu mkarimu anatupenda.", "Mkarimu anatupenda."],
  ],
  "Kivumishi na kiwakilishi",
);

const vivumishiViwakilishi = makeConcept({
  slug: "k8-vivumishi-na-viwakilishi",
  title: "Vivumishi na viwakilishi",
  summary:
    "Tambua aina za vivumishi na viwakilishi, na ujue tofauti kati ya neno linalofuata nomino na neno linalosimama badala yake.",
  lesson: {
    objectives: [
      "Kutaja na kutambua aina za vivumishi",
      "Kutofautisha kivumishi na kiwakilishi katika sentensi",
      "Kutunga sentensi sahihi zenye vivumishi na viwakilishi",
    ],
    explanation: [
      "Kivumishi ni neno linalotoa maelezo zaidi kuhusu nomino. Kivumishi hufuata nomino na hupatana nayo kwa ngeli. Mfano: 'Mkulima mwenye bidii alivuna mahindi mengi.' Hapa 'mwenye bidii' na 'mengi' ni vivumishi.",
      "Kuna aina kadhaa za vivumishi. Vivumishi vya sifa hueleza ubora, kama -zuri, -refu na -pya. Vya idadi hutaja hesabu, kama -moja, -wili na -tatu. Vya kuonyesha ni huyu, hawa, hiki, hivi na wale. Vya kumiliki ni -angu, -ako, -ake, -etu, -enu na -ao. Vya pekee ni -ote, -o-ote na -enyewe. Katika sentensi 'Wanafunzi wote wamefika', 'wote' ni kivumishi cha pekee.",
      "Kiwakilishi ni neno linalosimama mahali pa nomino. Kwa mfano, badala ya kusema 'Kitabu changu kimepotea', tunaweza kusema 'Changu kimepotea.' Hapa 'changu' ni kiwakilishi cha kumiliki. Viwakilishi vya nafsi ni mimi, wewe, yeye, sisi, ninyi na wao. Viwakilishi vingine ni vya kuonyesha (hiki, wale), vya idadi (mmoja, wawili) na vya sifa (mkarimu).",
      "Njia rahisi ya kutofautisha ni hii: ikiwa neno limefuata nomino, ni kivumishi; ikiwa nomino haipo na neno linasimama peke yake, ni kiwakilishi. Upatanisho wa kisarufi lazima uzingatiwe kwa vyote viwili, kwa mfano 'Matunda yangu mengi yameiva' na 'Yangu mengi yameiva'.",
    ],
    keyFacts: [
      {
        title: "Kivumishi",
        statement: "Hueleza nomino na hufuata nomino hiyo.",
      },
      {
        title: "Kiwakilishi",
        statement: "Husimama badala ya nomino na hakina nomino karibu nacho.",
      },
      {
        title: "Upatanisho",
        statement:
          "Vivumishi na viwakilishi hupatana na ngeli ya nomino inayorejelewa.",
      },
    ],
    workedExample: {
      problem:
        "Katika sentensi 'Wale wamefika, lakini wanafunzi wengine bado hawajafika', tambua kiwakilishi na kivumishi.",
      steps: [
        "'Wale' halina nomino baada yake; linasimama badala ya wanafunzi. Ni kiwakilishi cha kuonyesha.",
        "'Wengine' limefuata nomino 'wanafunzi' na linaeleza idadi yake. Ni kivumishi.",
      ],
      answer: "'Wale' ni kiwakilishi na 'wengine' ni kivumishi.",
      diagram: kivumishiKiwakilishi,
    },
    commonMistakes: [
      "Kuchanganya kivumishi cha kuonyesha na kiwakilishi cha kuonyesha",
      "Kutosahihisha upatanisho, kwa mfano 'Watoto mzuri' badala ya 'Watoto wazuri'",
      "Kudhani kila neno linaloeleza kitu ni kivumishi hata linapokuwa kielezi",
    ],
    realLifeLink:
      "Mwalimu anapotaja wanafunzi wanaoketi mbele akisema 'Hawa wamefaulu', anatumia kiwakilishi. Akisema 'Wanafunzi hawa wamefaulu', anatumia kivumishi.",
    diagrams: [
      vivumishiJedwali(false),
      kivumishiKiwakilishi,
      ngeliSim("I-ZI", "wingi", {
        nouns: { umoja: "kalamu", wingi: "kalamu" },
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kivumishi",
      statement: "Kivumishi ni neno linaloeleza nomino.",
    },
    {
      kind: "definition",
      title: "Kiwakilishi",
      statement: "Kiwakilishi ni neno linalosimama badala ya nomino.",
    },
  ],
  questions: [
    swali(
      "kis8-vivu-1",
      "foundation",
      "Katika sentensi 'Mwalimu mrefu alitufundisha', neno 'mrefu' ni aina gani ya neno?",
      mcq(["Kivumishi", "Kiwakilishi", "Kielezi", "Kitenzi"], 0),
      "Kivumishi",
      "Neno linaloeleza nomino 'mwalimu' ni kivumishi.",
    ),
    swali(
      "kis8-vivu-2",
      "foundation",
      "Chagua kivumishi cha kumiliki katika sentensi: 'Mama yetu alinunua nguo.'",
      mcq(["mama", "yetu", "alinunua", "nguo"], 1),
      "yetu",
      "-etu ni kivumishi cha kumiliki cha 'sisi'.",
    ),
    chagua(
      "kis8-vivu-3",
      "standard",
      "Jedwali linaonyesha aina za vivumishi. Ni aina gani ya kivumishi inayoonyeshwa na '-wili' katika 'Watoto wawili wanacheza uwanjani'?",
      ["Cha sifa", "Cha idadi", "Cha kumiliki", "Cha kuonyesha"],
      1,
      "-wili hutaja hesabu, kwa hivyo ni kivumishi cha idadi.",
      vivumishiJedwali(true),
    ),
    chagua(
      "kis8-vivu-4",
      "standard",
      "Mchoro unaonyesha maneno ya sentensi. Chagua sentensi iliyopangwa vizuri.",
      [
        "Yetu matunda mengi yameiva.",
        "Matunda yetu mengi yameiva.",
        "Mengi matunda yameiva yetu.",
        "Matunda mengi yameiva yetu.",
      ],
      1,
      "Kivumishi cha kumiliki hufuata nomino, kisha kivumishi cha idadi, kisha kitenzi.",
      sentenceSim(["Matunda", "yetu", "mengi", "yameiva."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    chagua(
      "kis8-vivu-5",
      "standard",
      "Ni sentensi ipi iliyo na kiwakilishi?",
      [
        "Mtoto yule ameondoka.",
        "Kitabu changu kimepotea.",
        "Yule ameondoka.",
        "Wanafunzi wazuri wamefika.",
      ],
      2,
      "'Yule' linasimama badala ya nomino, kwa hivyo ni kiwakilishi cha kuonyesha.",
    ),
    chagua(
      "kis8-vivu-6",
      "advanced",
      "Katika sentensi 'Changu kimepotea, lakini chako kimepatikana', maneno 'changu' na 'chako' ni nini?",
      [
        "Vivumishi vya kumiliki",
        "Viwakilishi vya kumiliki",
        "Vielezi vya mahali",
        "Vitenzi vishirikishi",
      ],
      1,
      "Maneno hayo yamesimama bila nomino, kwa hivyo ni viwakilishi vya kumiliki.",
      kivumishiKiwakilishi,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Mnyambuliko: kutendeka, kutendewa na kutendatenda               */
/* ------------------------------------------------------------------ */

const mnyambulikoJedwali = (missing: boolean) =>
  table(
    ["Kitenzi", "Kutendeka", "Kutendewa", "Kutendatenda"],
    [
      ["pika", "pikika", "pikiwa", "pikapika"],
      ["soma", "someka", "somewa", "somasoma"],
      ["cheza", "chezeka", "chezewa", missing ? "?" : "chezacheza"],
      ["andika", "andikika", "andikiwa", "andikaandika"],
      ["funga", "fungika", "fungiwa", "fungafunga"],
    ],
    "Mnyambuliko wa vitenzi vya kawaida",
  );

const mnyambuliko = makeConcept({
  slug: "k8-mnyambuliko-tendeka-tendewa-tendatenda",
  title: "Mnyambuliko: kutendeka, kutendewa na kutendatenda",
  summary:
    "Nyambua vitenzi katika kauli za kutendeka, kutendewa na kutendatenda kwa kuzingatia upatanisho wa irabu.",
  lesson: {
    objectives: [
      "Kueleza maana ya kauli za kutendeka, kutendewa na kutendatenda",
      "Kunyambua vitenzi sahihi katika kauli hizo",
      "Kutumia vitenzi vilivyonyambuliwa katika sentensi sahihi",
    ],
    explanation: [
      "Mnyambuliko ni kuongeza viambishi tamati kwenye kiini cha kitenzi ili kukipa maana mpya. Kwa mfano, kitenzi 'pika' kinaweza kuwa 'pikika', 'pikiwa' au 'pikapika'. Kila kauli ina maana yake maalum na hubadilisha jinsi kitendo kinavyoelezwa.",
      "Kauli ya kutendeka huonyesha uwezekano wa kitendo kufanyika. Hutumia viambishi -ik- au -ek-. Mifano: pika - pikika, soma - someka, cheza - chezeka. Tunasema 'Kitabu hiki kinasomeka vizuri' kumaanisha kinaweza kusomwa kwa urahisi. Kauli ya kutendewa huonyesha kwamba kitendo kimefanyiwa mtu au kitu kwa niaba au kwa faida yake, na hutumia -iw- au -ew-. Mifano: pika - pikiwa, soma - somewa. 'Mgeni alipikiwa chakula kitamu' maana yake mtu alimpikia mgeni chakula.",
      "Kauli ya kutendatenda huonyesha kitendo kinachorudiwa mara nyingi, kinachofanyika bila mpangilio au bila nia kubwa. Huundwa kwa kurudia kitenzi chote: cheza - chezacheza, funga - fungafunga. Mfano: 'Watoto wanachezacheza uwanjani.' Vitenzi virefu hufuata kanuni hiyohiyo: andika - andikaandika.",
      "Kumbuka kanuni ya upatanisho wa irabu. Kiini kinapokuwa na irabu ya mwisho e au o, kiambishi huwa -e-: soma - someka, cheza - chezewa. Kiini chenye a, i au u huchukua -i-: pika - pikika, funga - fungiwa. Kielelezo cha mnyambuliko kinaonyesha hatua hizi.",
    ],
    keyFacts: [
      {
        title: "Kutendeka",
        statement: "Viambishi -ik-/-ek-. Huonyesha uwezekano: pika - pikika.",
      },
      {
        title: "Kutendewa",
        statement:
          "Viambishi -iw-/-ew-. Kitendo kimefanyiwa mtu: pika - pikiwa.",
      },
      {
        title: "Kutendatenda",
        statement:
          "Kitenzi hurudiwa: cheza - chezacheza. Huonyesha kurudiarudia.",
      },
      {
        title: "Upatanisho wa irabu",
        statement: "Irabu e na o hufuatwa na -e-; a, i na u hufuatwa na -i-.",
      },
    ],
    workedExample: {
      problem: "Nyambua kitenzi 'soma' katika kauli ya kutendeka.",
      diagram: kauliSim("soma", "tendeka"),
      steps: [
        "Ondoa -a ya mwisho: som-.",
        "Irabu ya mwisho ya kiini ni o, kwa hivyo tunatumia -ek-: som + ek.",
        "Ongeza -a ya mwisho: someka.",
      ],
      answer: "someka",
    },
    commonMistakes: [
      "Kuandika 'somika' badala ya 'someka' kwa kusahau upatanisho wa irabu",
      "Kuchanganya kutendewa (pikiwa) na kutendwa (pikwa)",
      "Kurudia sehemu ya kitenzi tu, kwa mfano 'chezcheza' badala ya 'chezacheza'",
    ],
    realLifeLink:
      "Mwalimu husema 'Barua hii inasomeka vizuri', mama husema 'Wageni wamepikiwa chakula' na mtoto huchezacheza uwanjani. Mnyambuliko hufanya lugha iwe fupi na yenye maana.",
    diagrams: [
      kauliSim("pika", "tendewa"),
      kauliSim("cheza", "tendatenda"),
      mnyambulikoJedwali(false),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Upatanisho wa irabu",
      statement:
        "Kiini chenye e au o huchukua -e-; chenye a, i au u huchukua -i-.",
    },
    {
      kind: "definition",
      title: "Mnyambuliko",
      statement:
        "Mnyambuliko ni kuongeza viambishi tamati kwenye kiini cha kitenzi ili kupata maana mpya.",
    },
  ],
  questions: [
    swali(
      "kis8-nyam-1",
      "foundation",
      "Kauli ya kutendeka ya kitenzi 'pika' ni ipi?",
      mcq(["pikiwa", "pikapika", "pikika", "pikia"], 2),
      "pikika",
      "Kutendeka hutumia -ik- kwa kiini chenye i: pik + ik + a.",
    ),
    swali(
      "kis8-nyam-2",
      "foundation",
      "Andika kauli ya kutendatenda ya kitenzi 'cheza'.",
      text(["chezacheza"]),
      "chezacheza",
      "Kutendatenda hurudia kitenzi chote: cheza + cheza.",
    ),
    chagua(
      "kis8-nyam-3",
      "standard",
      "Mchoro unaonyesha kitenzi 'soma' katika kauli ya kutendeka. Neno lipi ni sahihi?",
      ["somika", "someka", "somewa", "somesha"],
      1,
      "Irabu ya mwisho ya kiini ni o, kwa hivyo tunatumia -ek-: someka.",
      kauliSim("soma", "tendeka", { interactive: false, hideResult: true }),
    ),
    chagua(
      "kis8-nyam-4",
      "standard",
      "Mchoro unaonyesha kitenzi 'pika' katika kauli ya kutendewa. Neno lipi ni sahihi?",
      ["pikika", "pikwa", "pikiwa", "pikewa"],
      2,
      "Kutendewa hutumia -iw- kwa kiini chenye i: pik + iw + a = pikiwa.",
      kauliSim("pika", "tendewa", { interactive: false, hideResult: true }),
    ),
    chagua(
      "kis8-nyam-5",
      "standard",
      "Mchoro unaonyesha kitenzi 'cheza' katika kauli ya kutendatenda. Kamilisha: 'Watoto ___ uwanjani kwa furaha.'",
      ["wanachezeka", "wanachezacheza", "wanachezewa", "wanachezana"],
      1,
      "Kitendo kinachorudiwa bila mpangilio huonyeshwa kwa kauli ya kutendatenda: chezacheza.",
      kauliSim("cheza", "tendatenda", { interactive: false, hideResult: true }),
    ),
    chagua(
      "kis8-nyam-6",
      "advanced",
      "Ni sentensi ipi inayotumia kauli ya kutendewa ipasavyo?",
      [
        "Mgeni alipikika chakula kitamu na mama.",
        "Mgeni alipikapika chakula kitamu na mama.",
        "Mgeni alipikiwa chakula kitamu na mama.",
        "Mgeni alipikisha chakula kitamu na mama.",
      ],
      2,
      "Kutendewa (pikiwa) humaanisha kwamba mgeni alifanyiwa kitendo cha kupikiwa chakula.",
      mnyambulikoJedwali(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Vitenzi visaidizi na vishirikishi                               */
/* ------------------------------------------------------------------ */

const visaidiziJedwali = table(
  ["Kitenzi kisaidizi", "Kazi yake", "Mfano"],
  [
    ["kuwa", "Huonyesha wakati au hali ya kitendo", "Juma alikuwa akisoma."],
    ["weza", "Huonyesha uwezo", "Amina anaweza kuogelea."],
    ["kwisha", "Huonyesha kukamilika", "Wamekwisha kula."],
    ["bidi", "Huonyesha lazima", "Yabidi tuondoke mapema."],
  ],
  "Vitenzi visaidizi",
);

const vishirikishiJedwali = (missing: boolean) =>
  table(
    ["Kishirikishi", "Huonyesha", "Mfano"],
    [
      ["ni", "Ithibati au utambulisho", "Baba ni mkulima."],
      ["si", "Ukanushi", "Baba si mkulima."],
      ["ndiye, ndio, ndicho", "Msisitizo", "Yeye ndiye mwalimu mkuu."],
      [
        "-ko (yuko, wako, iko)",
        missing ? "?" : "Mahali",
        "Wanafunzi wako darasani.",
      ],
    ],
    "Vitenzi vishirikishi",
  );

const visaidiziVishirikishi = makeConcept({
  slug: "k8-vitenzi-visaidizi-na-vishirikishi",
  title: "Vitenzi visaidizi na vishirikishi",
  summary:
    "Tofautisha vitenzi visaidizi (kuwa, weza, kwisha, bidi) na vishirikishi (ni, si, ndi-, -ko), na uvitumie katika sentensi.",
  lesson: {
    objectives: [
      "Kutambua vitenzi visaidizi na kazi zake",
      "Kutambua vitenzi vishirikishi vya ithibati, ukanushi na mahali",
      "Kutunga sentensi zenye vitenzi visaidizi na vishirikishi",
    ],
    explanation: [
      "Kitenzi kisaidizi ni kitenzi kinachotangulia kitenzi kikuu na kukisaidia kutoa maana kamili ya wakati, uwezo, kukamilika au lazima. Vitenzi visaidizi vikuu ni kuwa, weza, kwisha na bidi. Katika sentensi 'Mwalimu alikuwa akifundisha', 'alikuwa' ni kisaidizi na 'akifundisha' ni kitenzi kikuu.",
      "Vitenzi visaidizi vingine ni 'weza' katika 'Anaweza kuimba', 'kwisha' katika 'Wamekwisha kuondoka' na 'bidi' katika 'Yabidi tujitahidi'. Kitenzi kisaidizi huchukua viambishi vya nafsi na wakati, kisha kitenzi kikuu hufuata.",
      "Kitenzi kishirikishi ni kitenzi kinachoshirikisha nomino na maelezo yake, au kuonyesha mahali. Kishirikishi 'ni' huonyesha ithibati: 'Baba ni mkulima.' Kishirikishi 'si' hukanusha: 'Baba si mkulima.' Vishirikishi vya msisitizo ni ndiye, ndio na ndicho: 'Yeye ndiye mwalimu mkuu.' Vishirikishi vya mahali ni -ko, -po na -mo: 'Wanafunzi wako darasani', 'Mama yumo jikoni'.",
      "Tofauti kuu ni kwamba kitenzi kisaidizi hufuatwa na kitenzi kikuu, ilhali kishirikishi hakihitaji kitenzi kingine. Pia vishirikishi vinaweza kubeba maana ya 'kuwa' bila kutumia kitenzi cha kawaida.",
    ],
    keyFacts: [
      {
        title: "Kitenzi kisaidizi",
        statement: "Hutangulia kitenzi kikuu: alikuwa akisoma, anaweza kuimba.",
      },
      {
        title: "Kishirikishi cha ithibati",
        statement: "'ni' huthibitisha na 'si' hukanusha.",
      },
      {
        title: "Kishirikishi cha mahali",
        statement: "-ko, -po na -mo huonyesha mahali: wako darasani.",
      },
    ],
    workedExample: {
      problem:
        "Tambua kitenzi kisaidizi na kishirikishi katika sentensi: 'Mwalimu alikuwa akisoma na wanafunzi wako darasani.'",
      steps: [
        "'alikuwa' hutangulia 'akisoma', kwa hivyo ni kitenzi kisaidizi.",
        "'wako' linaonyesha mahali (darasani), kwa hivyo ni kishirikishi cha mahali.",
      ],
      answer: "Kisaidizi: alikuwa; kishirikishi: wako.",
      diagram: sentenceSim(["Mwalimu", "alikuwa", "akisoma", "darasani."]),
    },
    commonMistakes: [
      "Kuchanganya 'si' (kishirikishi cha ukanushi) na 'hapana'",
      "Kuandika 'wapo darasa' badala ya 'wako darasani'",
      "Kudhani kitenzi kisaidizi kinaweza kutumika bila kitenzi kikuu baada yake",
    ],
    realLifeLink:
      "Daktari husema 'Wagonjwa wamekwisha kupimwa', na mwalimu mkuu husema 'Yabidi tufike mapema.' Vitenzi hivi hufanya kauli ziwe sahihi na zenye adabu.",
    diagrams: [
      visaidiziJedwali,
      vishirikishiJedwali(false),
      sentenceSim(["Juma", "alikuwa", "akisoma", "kitabu", "cha", "hadithi."]),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kitenzi kisaidizi",
      statement:
        "Ni kitenzi kinachotangulia kitenzi kikuu na kukisaidia kutoa maana kamili.",
    },
    {
      kind: "definition",
      title: "Kitenzi kishirikishi",
      statement:
        "Ni kitenzi kinachoshirikisha nomino na maelezo yake au kuonyesha mahali.",
    },
  ],
  questions: [
    swali(
      "kis8-vish-1",
      "foundation",
      "Katika sentensi 'Baba ni mkulima', neno 'ni' ni nini?",
      mcq(["Kielezi", "Kishirikishi", "Kivumishi", "Kiunganishi"], 1),
      "Kishirikishi",
      "'ni' linashirikisha 'baba' na 'mkulima' na kuthibitisha.",
    ),
    swali(
      "kis8-vish-2",
      "foundation",
      "Kanusha sentensi 'Amina ni mwalimu.' Ni kishirikishi kipi kitakachotumika badala ya 'ni'?",
      text(["si"]),
      "si",
      "Ukanushi wa 'ni' ni 'si': Amina si mwalimu.",
    ),
    chagua(
      "kis8-vish-3",
      "standard",
      "Mchoro unaonyesha maneno ya sentensi. Chagua sentensi iliyopangwa vizuri.",
      [
        "Alikuwa mwalimu akiwahutubia mkuu wazazi.",
        "Mkuu mwalimu alikuwa akiwahutubia wazazi.",
        "Mwalimu mkuu alikuwa akiwahutubia wazazi.",
        "Wazazi alikuwa akiwahutubia mwalimu mkuu.",
      ],
      2,
      "Nomino 'mwalimu' hufuatwa na kivumishi 'mkuu', kisha kisaidizi 'alikuwa' na kitenzi kikuu.",
      sentenceSim(["Mwalimu", "mkuu", "alikuwa", "akiwahutubia", "wazazi."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    chagua(
      "kis8-vish-4",
      "standard",
      "Jedwali linaonyesha vitenzi visaidizi. Ni sentensi ipi iliyo na kitenzi kisaidizi?",
      [
        "Juma alisoma gazeti jana.",
        "Juma ni mwanafunzi.",
        "Juma alikuwa akisoma gazeti.",
        "Juma yuko shuleni.",
      ],
      2,
      "'alikuwa' hutangulia kitenzi kikuu 'akisoma', kwa hivyo ni kitenzi kisaidizi.",
      visaidiziJedwali,
    ),
    chagua(
      "kis8-vish-5",
      "standard",
      "Jedwali linaonyesha vishirikishi. Kishirikishi '-ko' huonyesha nini?",
      ["Ukanushi", "Msisitizo", "Wakati", "Mahali"],
      3,
      "Wako, yuko na iko huonyesha mahali pa nomino.",
      vishirikishiJedwali(true),
    ),
    chagua(
      "kis8-vish-6",
      "advanced",
      "Katika sentensi 'Mgeni ndiye aliyekuwa akihutubia', ni maneno gani yaliyo kishirikishi na kisaidizi?",
      [
        "ndiye ni kishirikishi; aliyekuwa ni kisaidizi",
        "ndiye ni kisaidizi; aliyekuwa ni kishirikishi",
        "akihutubia ni kishirikishi; ndiye ni kielezi",
        "Hakuna kisaidizi wala kishirikishi",
      ],
      0,
      "'ndiye' ni kishirikishi cha msisitizo, na 'aliyekuwa' hutangulia 'akihutubia', kwa hivyo ni kisaidizi.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Vielezi                                                         */
/* ------------------------------------------------------------------ */

const vieleziChati = (missing: boolean) =>
  net(
    "Aina za vielezi",
    [
      ["start", "Kielezi hujibu swali gani?", 0.5, 0.05, "search", "decision"],
      ["namna", "Namna", 0.1, 1, "hand", "result"],
      ["wakati", "Wakati", 0.37, 1, "timer", "result"],
      ["mahali", missing ? "?" : "Mahali", 0.63, 1, "house", "result"],
      ["idadi", "Idadi au kiasi", 0.9, 1, "scale", "result"],
    ],
    [
      ["start", "namna", "Vipi?"],
      ["start", "wakati", "Lini?"],
      ["start", "mahali", "Wapi?"],
      ["start", "idadi", "Kiasi gani?"],
    ],
    [
      [
        "Kielezi cha namna",
        "Hueleza jinsi kitendo kilivyofanyika: haraka, polepole, vizuri, kwa makini.",
        "hand",
      ],
      [
        "Kielezi cha wakati",
        "Hueleza kitendo kilifanyika lini: jana, leo, kesho, asubuhi, mara kwa mara.",
        "timer",
      ],
      [
        "Kielezi cha mahali",
        "Hueleza kitendo kilifanyika wapi: hapa, pale, nje, mbali, shuleni.",
        "house",
      ],
      [
        "Kielezi cha idadi au kiasi",
        "Hueleza hesabu au kiwango: sana, kidogo, mara mbili, kabisa.",
        "scale",
      ],
    ],
    { aspect: 0.7, caption: "Kila aina ya kielezi hujibu swali tofauti." },
  );

const vieleziJedwali = (missing: boolean) =>
  table(
    ["Kielezi", "Aina"],
    [
      ["polepole", "Namna"],
      ["jana", "Wakati"],
      ["pale", "Mahali"],
      ["mara mbili", missing ? "?" : "Idadi"],
    ],
    "Mifano ya vielezi",
  );

const vielezi = makeConcept({
  slug: "k8-vielezi",
  title: "Vielezi",
  summary:
    "Tambua na utumie vielezi vya namna, wakati, mahali na idadi katika sentensi.",
  lesson: {
    objectives: [
      "Kueleza kazi ya kielezi katika sentensi",
      "Kutambua vielezi vya namna, wakati, mahali na idadi",
      "Kutumia vielezi ipasavyo katika sentensi na insha",
    ],
    explanation: [
      "Kielezi ni neno linaloeleza zaidi kuhusu kitenzi, kivumishi au kielezi kingine. Katika sentensi 'Mwanariadha alikimbia haraka', neno 'haraka' linaeleza jinsi alivyokimbia. Katika 'Mtoto ni mrefu sana', 'sana' linaeleza kivumishi 'mrefu'.",
      "Kuna aina nne kuu za vielezi. Vielezi vya namna hujibu swali 'vipi?': haraka, polepole, vizuri, kwa makini, kwa upole. Vielezi vya wakati hujibu 'lini?': jana, leo, kesho, asubuhi, usiku, mara kwa mara. Vielezi vya mahali hujibu 'wapi?': hapa, pale, nje, mbali, shuleni, sokoni. Vielezi vya idadi au kiasi hujibu 'kiasi gani?' au 'mara ngapi?': sana, kidogo, mara mbili, kabisa.",
      "Vielezi vya mahali vinaweza kuundwa kwa kuongeza -ni kwenye nomino, kwa mfano soko - sokoni, shule - shuleni. Vielezi vya namna vinaweza kuundwa kwa kutumia 'kwa' kabla ya nomino, kwa mfano kwa makini, kwa haraka, kwa upole.",
      "Sokoni, mfanyabiashara husema: 'Njoo hapa, nunua matunda haya sasa, kwa bei nafuu sana!' Hapa 'hapa' ni mahali, 'sasa' ni wakati, 'kwa bei nafuu' ni namna na 'sana' ni kiasi. Vielezi hufanya maelezo yawe kamili na yenye picha.",
    ],
    keyFacts: [
      {
        title: "Namna",
        statement: "Hujibu 'vipi?': haraka, polepole, vizuri.",
      },
      {
        title: "Wakati",
        statement: "Hujibu 'lini?': jana, leo, kesho, asubuhi.",
      },
      { title: "Mahali", statement: "Hujibu 'wapi?': hapa, nje, shuleni." },
      {
        title: "Idadi au kiasi",
        statement: "Hujibu 'mara ngapi?' au 'kiasi gani?': sana, mara mbili.",
      },
    ],
    workedExample: {
      problem:
        "Tambua vielezi na aina zake katika sentensi: 'Wanafunzi walisoma kwa makini maktabani jana.'",
      diagram: vieleziChati(false),
      steps: [
        "'Kwa makini' hujibu 'vipi?', kwa hivyo ni kielezi cha namna.",
        "'Maktabani' hujibu 'wapi?', kwa hivyo ni kielezi cha mahali.",
        "'Jana' hujibu 'lini?', kwa hivyo ni kielezi cha wakati.",
      ],
      answer: "Kwa makini - namna; maktabani - mahali; jana - wakati.",
    },
    commonMistakes: [
      "Kuchanganya kielezi na kivumishi, kwa mfano 'mzuri' (kivumishi) na 'vizuri' (kielezi)",
      "Kusahau kwamba kielezi cha mahali kinaweza kumalizikia kwa -ni",
      "Kudhani 'sana' ni kielezi cha namna wakati ni cha kiasi",
    ],
    realLifeLink:
      "Soko la kijiji huamka alfajiri na wauzaji huita wateja kwa sauti kubwa. Vielezi vinatusaidia kueleza kila kinachotokea sokoni.",
    diagrams: [
      vieleziChati(false),
      vieleziJedwali(false),
      img(
        LANG_IMG.market,
        "Soko la kijiji nchini Kenya lenye wauzaji na wanunuzi",
        "Sokoni, vielezi hutusaidia kueleza shughuli zinavyofanyika.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kielezi",
      statement:
        "Kielezi ni neno linaloeleza zaidi kuhusu kitenzi, kivumishi au kielezi kingine.",
    },
  ],
  questions: [
    swali(
      "kis8-viel-1",
      "foundation",
      "Katika sentensi 'Mwanariadha alikimbia haraka', kielezi cha namna ni kipi?",
      mcq(["mwanariadha", "alikimbia", "haraka", "Mwanariadha alikimbia"], 2),
      "haraka",
      "'Haraka' hujibu swali 'vipi?'.",
    ),
    swali(
      "kis8-viel-2",
      "foundation",
      "Andika kielezi kimoja cha wakati katika sentensi: 'Tutasafiri kesho asubuhi.'",
      text(["kesho", "asubuhi", "kesho asubuhi"]),
      "kesho (au asubuhi)",
      "Vielezi vya wakati hujibu swali 'lini?'.",
    ),
    chagua(
      "kis8-viel-3",
      "standard",
      "Katika chati, kielezi kinachojibu swali 'wapi?' ni cha aina gani?",
      ["Namna", "Wakati", "Mahali", "Idadi"],
      2,
      "Swali 'wapi?' huashiria kielezi cha mahali.",
      vieleziChati(true),
    ),
    chagua(
      "kis8-viel-4",
      "standard",
      "Ni sentensi ipi iliyo na kielezi cha mahali?",
      [
        "Wageni walifika jana.",
        "Wageni walikula haraka.",
        "Wageni wanasubiri nje.",
        "Wageni walikula mara mbili.",
      ],
      2,
      "'Nje' hujibu swali 'wapi?'.",
    ),
    chagua(
      "kis8-viel-5",
      "standard",
      "Jedwali linaonyesha vielezi. 'Mara mbili' ni kielezi cha aina gani?",
      ["Wakati", "Mahali", "Namna", "Idadi"],
      3,
      "'Mara mbili' hujibu swali 'mara ngapi?'.",
      vieleziJedwali(true),
    ),
    chagua(
      "kis8-viel-6",
      "advanced",
      "Sentensi hapa chini ina vielezi vingapi?",
      ["Kimoja", "Viwili", "Vitatu", "Vinne"],
      3,
      "Kwa upole (namna), sana (kiasi), shuleni (mahali) na jana (wakati) ni vielezi vinne.",
      passage(
        "prose",
        ["Mwalimu aliongea [kwa upole] [sana] kuhusu usafi [shuleni] [jana]."],
        { title: "Sentensi" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Viunganishi na sentensi ambatano                                */
/* ------------------------------------------------------------------ */

const viunganishiJedwali = (missing: boolean) =>
  table(
    ["Kiunganishi", "Kazi yake", "Mfano"],
    [
      ["na", "Ongezeko", "Baba alinunua ng'ombe na mama aliuza mahindi."],
      ["au", "Chaguo", "Tutakwenda Kisumu au Nakuru."],
      ["lakini", "Mgongano", "Nilitaka kwenda lakini mvua ilinyesha."],
      [
        "kwa sababu",
        missing ? "?" : "Sababu",
        "Alikaa nyumbani kwa sababu alikuwa mgonjwa.",
      ],
      ["ili", "Kusudi", "Walisoma ili wafaulu."],
      ["kisha", "Mfuatano", "Aliosha mikono kisha akala."],
    ],
    "Viunganishi vya kawaida",
  );

const sentensiAmbatanoChati = (missing: boolean) =>
  flow(
    "Kuunda sentensi ambatano",
    [
      [
        "Andika sentensi sahili ya kwanza",
        "Chagua sentensi yenye kiima na kiarifu kimoja: 'Nilitaka kwenda sokoni.'",
        "box",
      ],
      [
        "Andika sentensi sahili ya pili",
        "Andika sentensi nyingine inayohusiana: 'Mvua ilinyesha.'",
        "box",
      ],
      missing
        ? ["?"]
        : [
            "Chagua kiunganishi kinachofaa",
            "Amua uhusiano wa sentensi hizo. Mgongano wa mawazo unahitaji 'lakini'.",
            "search",
          ],
      [
        "Unganisha na uweke koma",
        "Unganisha: 'Nilitaka kwenda sokoni, lakini mvua ilinyesha.' Soma upya kuhakikisha maana ni sahihi.",
        "check",
      ],
    ],
    {
      caption: "Sentensi ambatano hutokana na sentensi mbili au zaidi sahili.",
    },
  );

const viunganishi = makeConcept({
  slug: "k8-viunganishi-na-sentensi-ambatano",
  title: "Viunganishi na sentensi ambatano",
  summary:
    "Tumia viunganishi kuunda sentensi ambatano na ujue tofauti kati ya sentensi sahili na ambatano.",
  lesson: {
    objectives: [
      "Kutaja viunganishi vya kawaida na kazi zake",
      "Kutofautisha sentensi sahili na sentensi ambatano",
      "Kuunda sentensi ambatano kwa kutumia viunganishi",
    ],
    explanation: [
      "Kiunganishi ni neno linalounganisha maneno, vifungu au sentensi. Viunganishi vya kawaida ni na, au, lakini, ila, kwa sababu, ili, ingawa, kisha, wala na bali. Kila kiunganishi kina kazi yake maalum.",
      "'Na' huongeza taarifa, 'au' hutoa chaguo, 'lakini' na 'ila' huonyesha mgongano wa mawazo, 'kwa sababu' hutoa sababu, 'ili' hutoa kusudi na 'kisha' huonyesha mfuatano wa matukio. Kwa mfano: 'Wanafunzi walisoma kwa bidii ili wafaulu mtihani.'",
      "Sentensi sahili ina kiima kimoja na kiarifu kimoja, kwa mfano 'Mvua kubwa ilinyesha usiku.' Sentensi ambatano ina sentensi sahili mbili au zaidi zilizounganishwa kwa kiunganishi, kwa mfano 'Baba alinunua ng'ombe na mama aliuza mahindi.' Kila kipande kinaweza kusimama peke yake kama sentensi kamili.",
      "Wakati wa kuunda sentensi ambatano, tunatumia koma kabla ya viunganishi kama 'lakini' na 'ila'. Pia tunahakikisha maana ya sentensi mbili inapatana. Kuchagua kiunganishi kisichofaa hubadilisha maana kabisa.",
    ],
    keyFacts: [
      {
        title: "Kiunganishi",
        statement: "Neno linalounganisha maneno, vifungu au sentensi.",
      },
      {
        title: "Sentensi sahili",
        statement: "Ina kiima kimoja na kiarifu kimoja.",
      },
      {
        title: "Sentensi ambatano",
        statement:
          "Ina sentensi sahili mbili au zaidi zilizounganishwa kwa kiunganishi.",
      },
    ],
    workedExample: {
      problem:
        "Unganisha sentensi hizi kwa kiunganishi kinachofaa: 'Amina alijitahidi sana.' 'Hakufaulu mtihani.'",
      diagram: sentensiAmbatanoChati(false),
      steps: [
        "Tambua uhusiano: matokeo yanapingana na jitihada.",
        "Chagua kiunganishi cha mgongano: lakini.",
        "Unganisha na weka koma.",
      ],
      answer: "Amina alijitahidi sana, lakini hakufaulu mtihani.",
    },
    commonMistakes: [
      "Kutumia 'lakini' pale panapohitajika 'na'",
      "Kusahau koma kabla ya 'lakini'",
      "Kudhani sentensi yenye vitenzi viwili ni ambatano hata kama haina kiunganishi wala kiima cha pili",
    ],
    realLifeLink:
      "Mama husema 'Nenda sokoni, kisha ununue sukari' na mwalimu husema 'Soma kwa bidii ili ufaulu.' Viunganishi hupanga mawazo kwa mpangilio.",
    diagrams: [
      viunganishiJedwali(false),
      sentensiAmbatanoChati(false),
      sentenceSim([
        "Nilitaka",
        "kwenda",
        "sokoni",
        "lakini",
        "mvua",
        "ilinyesha.",
      ]),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi ambatano",
      statement:
        "Ni sentensi inayoundwa kwa kuunganisha sentensi sahili mbili au zaidi kwa kiunganishi.",
    },
  ],
  questions: [
    swali(
      "kis8-viun-1",
      "foundation",
      "Ni kiunganishi kipi kinachoonyesha chaguo?",
      mcq(["lakini", "au", "ili", "kisha"], 1),
      "au",
      "'Au' hutoa chaguo kati ya mambo mawili.",
    ),
    swali(
      "kis8-viun-2",
      "foundation",
      "Jaza pengo kwa kiunganishi kinachofaa: 'Amina alijitahidi sana, ___ hakufaulu mtihani.'",
      text(["lakini", "ila", "walakini"]),
      "lakini",
      "Mgongano wa mawazo huonyeshwa kwa 'lakini'.",
    ),
    chagua(
      "kis8-viun-3",
      "standard",
      "Jedwali linaonyesha viunganishi. 'Kwa sababu' hutoa nini?",
      ["Chaguo", "Kusudi", "Mfuatano", "Sababu"],
      3,
      "'Kwa sababu' hutoa sababu ya kitendo.",
      viunganishiJedwali(true),
    ),
    chagua(
      "kis8-viun-4",
      "standard",
      "Chati inaonyesha hatua za kuunda sentensi ambatano. Hatua ipi inakosekana?",
      [
        "Chagua kiunganishi kinachofaa",
        "Futa sentensi ya kwanza",
        "Ongeza kitenzi kimoja",
        "Badilisha maana ya sentensi",
      ],
      0,
      "Baada ya kuandika sentensi mbili, tunachagua kiunganishi kabla ya kuziunganisha.",
      sentensiAmbatanoChati(true),
    ),
    chagua(
      "kis8-viun-5",
      "standard",
      "Chagua sentensi iliyopangwa vizuri kwa maneno ya mchoro.",
      [
        "Ili wanafunzi walisoma kwa bidii wafaulu mtihani.",
        "Wanafunzi walisoma kwa bidii ili wafaulu mtihani.",
        "Wanafunzi walisoma ili kwa bidii wafaulu mtihani.",
        "Wanafunzi ili walisoma kwa bidii wafaulu mtihani.",
      ],
      1,
      "Kiunganishi 'ili' kinatangulia kitenzi cha kusudi 'wafaulu'.",
      sentenceSim(
        ["Wanafunzi", "walisoma", "kwa", "bidii", "ili", "wafaulu", "mtihani."],
        { interactive: false, hideResult: true },
      ),
    ),
    chagua(
      "kis8-viun-6",
      "advanced",
      "Ni sentensi ipi iliyo ambatano?",
      [
        "Wanafunzi wote walikaa darasani.",
        "Baba alinunua ng'ombe na mama aliuza mahindi.",
        "Mvua kubwa ilinyesha usiku kucha.",
        "Mwalimu mkuu alitoa hotuba fupi.",
      ],
      1,
      "Sentensi hii ina vipande viwili vinavyojitegemea vilivyounganishwa kwa 'na'.",
    ),
  ],
});

/* ------------------------------------------------------------------ */

export const sarufi8: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "ngeli",
      title: "Ngeli",
      description:
        "Ngeli ya LI-YA na I-ZI, pamoja na vivumishi na viwakilishi vinavyopatana nazo.",
      concepts: [ngeliLiYa, vivumishiViwakilishi],
    },
    {
      slug: "vitenzi",
      title: "Vitenzi",
      description:
        "Mnyambuliko wa vitenzi katika kauli za kutendeka, kutendewa na kutendatenda, na vitenzi visaidizi na vishirikishi.",
      concepts: [mnyambuliko, visaidiziVishirikishi],
    },
    {
      slug: "maneno-na-sentensi",
      title: "Maneno na sentensi",
      description: "Vielezi, viunganishi na sentensi ambatano.",
      concepts: [vielezi, viunganishi],
    },
  ],
};
