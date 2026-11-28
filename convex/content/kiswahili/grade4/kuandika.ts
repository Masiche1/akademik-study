import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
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

/* KICD Kiswahili Gredi 4, kipengele: Kuandika.
 * Vipengele vidogo: hati na uakifishaji; insha. */

type Difficulty = QuestionSeed["difficulty"];

/** Swali la kuchagua jibu: alama 1, au alama 2 (njia na jibu) likiwa la juu. */
const mc = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  correct: number,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps:
      difficulty === "advanced"
        ? [
            s("Tumia kanuni kwa kila sehemu", reason, "M1"),
            s(
              options[correct],
              "Hili ndilo jibu pekee linalofuata kanuni.",
              "A1",
            ),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Swali la kuandika jibu fupi: orodhesha maandishi yote yanayokubalika. */
const tx = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  accepted: string[],
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: text(accepted),
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
  });

/* ------------------------------------------------------------------ */
/* 1. Herufi kubwa, kituo na alama ya kuuliza                         */
/* ------------------------------------------------------------------ */

const alamaJedwali = (swali: boolean) =>
  table(
    ["Alama", "Jina", "Matumizi", "Mfano"],
    [
      [
        "A",
        "Herufi kubwa",
        "Mwanzo wa sentensi na majina ya pekee",
        "Wanjiru anakaa Nakuru.",
      ],
      [".", "Kituo", "Mwisho wa sentensi ya kawaida", "Tunasoma kitabu."],
      [
        "?",
        swali ? "?" : "Alama ya kuuliza",
        "Mwisho wa swali",
        "Unaitwa nani?",
      ],
    ],
    "Herufi kubwa na alama",
  );

const herufiKubwaVituo = makeConcept({
  slug: "k4-herufi-kubwa-vituo",
  title: "Herufi kubwa, kituo na alama ya kuuliza",
  summary:
    "Herufi kubwa na alama za mwisho wa sentensi hufanya maandishi yawe wazi. Jifunze kuzitumia.",
  lesson: {
    objectives: [
      "Kutumia herufi kubwa mwanzoni mwa sentensi na kwenye majina ya pekee",
      "Kutumia kituo mwishoni mwa sentensi ya kawaida",
      "Kutumia alama ya kuuliza mwishoni mwa swali",
    ],
    explanation: [
      "Tunapoandika, tunatumia herufi kubwa na alama ili msomaji aelewe vizuri. Herufi kubwa huandikwa mwanzoni mwa kila sentensi. Pia huandikwa mwanzoni mwa majina ya watu na mahali, kama Wanjiru, Otieno, Kisumu na Kenya.",
      "Kituo ni nukta (.). Huandikwa mwishoni mwa sentensi inayotoa habari. Kwa mfano, “Mama anapika chakula.” Baada ya kituo, sentensi mpya huanza kwa herufi kubwa.",
      "Alama ya kuuliza (?) huandikwa mwishoni mwa sentensi inayouliza swali. Kwa mfano, “Unaenda wapi?” Usiweke kituo na alama ya kuuliza pamoja. Tumia alama moja tu mwishoni.",
      "Herufi kubwa pia huandikwa kwa majina ya siku na miezi, kama Jumatatu na Machi. Hata hivyo, majina ya kawaida kama kitabu na mwalimu huandikwa kwa herufi ndogo katikati ya sentensi.",
    ],
    keyFacts: [
      {
        title: "Herufi kubwa",
        statement: "Mwanzo wa sentensi na majina ya pekee: Nairobi, Atieno.",
      },
      { title: "Kituo", statement: "Mwisho wa sentensi ya kawaida: Tunasoma." },
      {
        title: "Alama ya kuuliza",
        statement: "Mwisho wa swali: Unasoma nini?",
      },
    ],
    workedExample: {
      problem: "Sahihisha: “tunaishi mombasa unaishi wapi”",
      diagram: alamaJedwali(false),
      steps: [
        "Sentensi ya kwanza ianze kwa herufi kubwa: Tunaishi.",
        "Mombasa ni jina la mahali, kwa hiyo huanza kwa herufi kubwa. Weka kituo baada yake.",
        "Sentensi ya pili ni swali. Ianze kwa herufi kubwa na iishe kwa alama ya kuuliza.",
      ],
      answer: "Tunaishi Mombasa. Unaishi wapi?",
    },
    commonMistakes: [
      "Kuandika majina ya watu kwa herufi ndogo, kwa mfano “juma”",
      "Kusahau kituo mwishoni mwa sentensi",
      "Kuweka kituo badala ya alama ya kuuliza mwishoni mwa swali",
    ],
    realLifeLink:
      "Unapomwandikia rafiki ujumbe au kuandika kazi ya shule, herufi kubwa na alama sahihi humsaidia msomaji kuelewa.",
    diagrams: [
      alamaJedwali(false),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Kila sentensi unayosoma huanza kwa herufi kubwa na huisha kwa alama.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Herufi kubwa",
      statement:
        "Herufi kubwa huandikwa mwanzoni mwa sentensi na kwenye majina ya pekee.",
    },
    {
      kind: "convention",
      title: "Alama za mwisho",
      statement:
        "Kituo humaliza sentensi ya kawaida. Alama ya kuuliza humaliza swali.",
    },
  ],
  questions: [
    mc(
      "kis4-herufi-1",
      "foundation",
      "Ni sentensi ipi imeandikwa vizuri?",
      [
        "juma anacheza mpira.",
        "Juma anacheza mpira.",
        "juma Anacheza Mpira.",
        "Juma anacheza mpira",
      ],
      1,
      "Sentensi huanza kwa herufi kubwa na huisha kwa kituo.",
    ),
    mc(
      "kis4-herufi-2",
      "foundation",
      "Ni alama ipi huandikwa mwishoni mwa swali?",
      [".", ",", "?", "!"],
      2,
      "Swali huisha kwa alama ya kuuliza.",
    ),
    mc(
      "kis4-herufi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa jina gani?",
      ["Alama ya kuuliza", "Kituo", "Herufi ndogo", "Koma"],
      0,
      "Alama ? inaitwa alama ya kuuliza.",
      alamaJedwali(true),
    ),
    tx(
      "kis4-herufi-4",
      "standard",
      "Andika kwa usahihi: “wanjiru anaishi kisumu”",
      ["Wanjiru anaishi Kisumu.", "Wanjiru anaishi Kisumu"],
      "Wanjiru anaishi Kisumu.",
      "Wanjiru na Kisumu ni majina ya pekee, na sentensi huisha kwa kituo.",
    ),
    mc(
      "kis4-herufi-5",
      "standard",
      "Ni swali lipi limeandikwa vizuri?",
      ["unaitwa nani?", "Unaitwa nani.", "Unaitwa nani?", "unaitwa Nani"],
      2,
      "Swali huanza kwa herufi kubwa na huisha kwa alama ya kuuliza.",
    ),
    mc(
      "kis4-herufi-6",
      "advanced",
      "Soma kifungu. Ni chaguo lipi limeandikwa vizuri kabisa?",
      [
        "Otieno alifika Nairobi jana. Alikuwa na furaha.",
        "otieno alifika nairobi jana. alikuwa na furaha.",
        "Otieno alifika nairobi jana alikuwa na furaha.",
        "Otieno alifika Nairobi jana? Alikuwa na furaha.",
      ],
      0,
      "Majina Otieno na Nairobi yana herufi kubwa. Kila sentensi huisha kwa kituo.",
      passage("prose", ["otieno alifika nairobi jana. alikuwa na furaha."], {
        title: "Kifungu cha kusahihisha",
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Kuandika sentensi kamili                                        */
/* ------------------------------------------------------------------ */

const sehemuJedwali = (swali: boolean) =>
  table(
    ["Kiima (nani?)", "Kiarifu (anafanya nini?)", "Sentensi kamili"],
    [
      ["Mama", "anapika", "Mama anapika."],
      ["Watoto", "wanacheza", "Watoto wanacheza."],
      ["Mwalimu", swali ? "?" : "anafundisha", "Mwalimu anafundisha."],
      ["Ndege", "wanaruka", "Ndege wanaruka."],
    ],
    "Kiima na kiarifu",
  );

const sentensiKamili = makeConcept({
  slug: "k4-sentensi-kamili",
  title: "Kuandika sentensi kamili",
  summary:
    "Sentensi kamili ina mtendaji na kitendo na huleta wazo kamili. Jifunze kuiandika.",
  lesson: {
    objectives: [
      "Kueleza sentensi kamili ni nini",
      "Kutambua kiima na kiarifu",
      "Kupanga maneno kuunda sentensi kamili",
    ],
    explanation: [
      "Sentensi kamili ni kundi la maneno linalotoa wazo kamili. Ina sehemu mbili kuu: kiima na kiarifu. Kiima ni anayefanya kitendo. Kiarifu ni kitendo anachofanya.",
      "Katika sentensi “Mama anapika”, kiima ni mama na kiarifu ni anapika. Katika “Watoto wanacheza”, kiima ni watoto na kiarifu ni wanacheza. Tukisema “Mama” peke yake, wazo halijakamilika.",
      "Sentensi inaweza kuwa ndefu zaidi. “Mama anapika ugali jikoni.” Neno ugali linaonyesha anapika nini. Neno jikoni linaonyesha mahali. Lakini kiima na kiarifu ni muhimu kila wakati.",
      "Maneno yapangwe kwa mpangilio sahihi. Tunasema “Juma anasoma kitabu”, si “Kitabu Juma anasoma”. Tumia kichezeo hapa chini kupanga maneno ili yawe sentensi kamili.",
    ],
    keyFacts: [
      {
        title: "Sentensi kamili",
        statement: "Hutoa wazo kamili na huwa na kiima na kiarifu.",
      },
      { title: "Kiima", statement: "Anayefanya kitendo: Mama, watoto." },
      {
        title: "Kiarifu",
        statement: "Kitendo kinachofanywa: anapika, wanacheza.",
      },
    ],
    workedExample: {
      problem: "Panga maneno haya kuunda sentensi: sokoni / anaenda / Baba",
      diagram: sentenceSim(["Baba", "anaenda", "sokoni."], {
        hint: "Anza na anayefanya kitendo.",
      }),
      steps: [
        "Kiima ni Baba, kwa hiyo huanza.",
        "Kiarifu ni anaenda, kinafuata kiima.",
        "Mahali ni sokoni, linafuata mwishoni.",
      ],
      answer: "Baba anaenda sokoni.",
    },
    commonMistakes: [
      "Kuandika neno moja na kudhani ni sentensi, kwa mfano “Watoto wadogo.”",
      "Kupanga maneno vibaya, kwa mfano “Anasoma kitabu Juma.”",
      "Kusahau kuanza kwa herufi kubwa na kumaliza kwa kituo",
    ],
    realLifeLink:
      "Unapomweleza mwalimu au rafiki kitu, unatumia sentensi kamili ili aelewe wazo lako vizuri.",
    diagrams: [
      sehemuJedwali(false),
      sentenceSim(["Watoto", "wanacheza", "uwanjani."]),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi kamili",
      statement:
        "Sentensi kamili hutoa wazo kamili na huwa na kiima na kiarifu.",
    },
    {
      kind: "convention",
      title: "Mpangilio",
      statement: "Kiima huja kwanza, kisha kiarifu, kisha maneno mengine.",
    },
  ],
  questions: [
    mc(
      "kis4-sentensi-1",
      "foundation",
      "Ni kundi lipi la maneno ni sentensi kamili?",
      ["Watoto wadogo", "Mama anapika", "Chakula kitamu", "Shule kubwa"],
      1,
      "Mama ni kiima na anapika ni kiarifu.",
    ),
    mc(
      "kis4-sentensi-2",
      "foundation",
      "Katika sentensi “Juma anasoma”, kiima ni neno lipi?",
      ["anasoma", "Juma", "Juma anasoma", "hakuna"],
      1,
      "Kiima ni anayefanya kitendo, yaani Juma.",
    ),
    mc(
      "kis4-sentensi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kiarifu gani?",
      ["analala", "anafundisha", "anakula", "anaruka"],
      1,
      "Sentensi kamili ni Mwalimu anafundisha.",
      sehemuJedwali(true),
    ),
    mc(
      "kis4-sentensi-4",
      "standard",
      "Maneno yaliyo kwenye mchoro yakipangwa vizuri hutengeneza sentensi gani?",
      [
        "Wanacheza uwanjani wanafunzi.",
        "Wanafunzi wanacheza uwanjani.",
        "Uwanjani wanacheza wanafunzi.",
        "Wanafunzi uwanjani wanacheza.",
      ],
      1,
      "Kiima huja kwanza, kisha kiarifu, kisha mahali.",
      sentenceSim(["Wanafunzi", "wanacheza", "uwanjani."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    tx(
      "kis4-sentensi-5",
      "standard",
      "Kamilisha kiarifu cha wakati uliopo: Mama ___ chakula. (pika)",
      ["anapika"],
      "anapika",
      "A- ni yeye, -na- ni wakati uliopo, pika ni mzizi.",
    ),
    mc(
      "kis4-sentensi-6",
      "advanced",
      "Ni chaguo lipi lina sentensi kamili mbili?",
      [
        "Mbwa mkubwa. Paka mdogo.",
        "Mbwa anabweka. Paka analala.",
        "Mbwa wa Juma. Paka wa Atieno.",
        "Anabweka. Analala.",
      ],
      1,
      "Kila sentensi ina kiima na kiarifu: Mbwa anabweka na Paka analala.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Insha ya picha                                                  */
/* ------------------------------------------------------------------ */

const hatuaInsha = flow(
  "Kuandika insha ya picha",
  [
    [
      "Tazama picha",
      "Tazama picha kwa makini. Ona watu, mahali na vitendo.",
      "eye",
    ],
    [
      "Panga mawazo",
      "Andika maneno muhimu: nani, wapi, wanafanya nini.",
      "bulb",
    ],
    ["Andika mwanzo", "Anza kwa kueleza mahali na watu waliopo.", "house"],
    [
      "Andika kati",
      "Eleza kinachoendelea kwenye picha kwa sentensi kamili.",
      "people",
    ],
    [
      "Andika mwisho na usome",
      "Maliza kwa wazo fupi kisha soma tena kusahihisha makosa.",
      "check",
    ],
  ],
  { caption: "Hatua tano za kuandika insha ya picha." },
);

const inshaYaPicha = makeConcept({
  slug: "k4-insha-ya-picha",
  title: "Insha ya picha",
  summary:
    "Insha ya picha ni kueleza kile unachokiona kwenye picha. Jifunze hatua za kuandika kwa sentensi kamili.",
  lesson: {
    objectives: [
      "Kueleza kilichoko kwenye picha kwa maneno",
      "Kufuata hatua za kuandika insha fupi ya picha",
      "Kuandika insha ya sentensi tano hadi nane",
    ],
    explanation: [
      "Insha ya picha ni maandishi mafupi yanayoeleza picha. Tunatazama picha kwa makini kisha tunaeleza tunachokiona. Tunaeleza watu, mahali na kile wanachofanya.",
      "Kabla ya kuandika, jiulize maswali haya: Ni nani yupo kwenye picha? Wako wapi? Wanafanya nini? Wanaonekanaje? Majibu yako ni mawazo ya insha yako.",
      "Insha nzuri ina mwanzo, kati na mwisho. Mwanzo hueleza mahali na watu. Kati hueleza kinachoendelea. Mwisho una wazo fupi la kumalizia. Tumia sentensi kamili na uandike kwa wakati uliopo, kama “Watoto wanasoma”.",
      "Tazama picha ya watoto wakisoma chini ya mti. Unaweza kuandika: “Watoto wanasoma chini ya mti. Wana vitabu mikononi. Wanafurahi sana. Wanapenda kusoma.” Mwishowe, soma tena na usahihishe herufi kubwa na alama.",
    ],
    keyFacts: [
      {
        title: "Insha ya picha",
        statement: "Maandishi mafupi yanayoeleza picha.",
      },
      {
        title: "Maswali ya kujiuliza",
        statement: "Nani? Wapi? Wanafanya nini? Wanaonekanaje?",
      },
      { title: "Muundo", statement: "Mwanzo, kati na mwisho." },
    ],
    workedExample: {
      problem:
        "Andika sentensi tatu za mwanzo kuhusu picha ya watoto wakisoma chini ya mti.",
      diagram: img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Tazama picha kisha jibu: nani, wapi na wanafanya nini?",
      ),
      steps: [
        "Nani? Watoto watatu.",
        "Wapi? Chini ya mti mkubwa.",
        "Wanafanya nini? Wanasoma vitabu.",
      ],
      answer:
        "Watoto watatu wanakaa chini ya mti mkubwa. Wanasoma vitabu. Wanafurahi.",
    },
    commonMistakes: [
      "Kuandika vitu ambavyo havipo kwenye picha",
      "Kuandika maneno machache bila sentensi kamili",
      "Kusahau kusoma tena kusahihisha makosa",
    ],
    realLifeLink:
      "Ukimweleza mzazi picha uliyoiona kwenye kitabu au gazeti, unaandika au unasema insha ya picha.",
    diagrams: [
      hatuaInsha,
      img(
        LANG_IMG.market,
        "Soko lenye watu wengi",
        "Unaweza kuandika insha kuhusu picha ya soko.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya picha",
      statement:
        "Insha ya picha huelezea kilichoko kwenye picha kwa sentensi kamili.",
    },
    {
      kind: "convention",
      title: "Muundo",
      statement: "Insha ina mwanzo, kati na mwisho.",
    },
  ],
  questions: [
    mc(
      "kis4-picha-1",
      "foundation",
      "Kabla ya kuandika insha ya picha, tunafanya nini kwanza?",
      [
        "Kuandika mwisho",
        "Kutazama picha kwa makini",
        "Kumaliza insha",
        "Kufuta maneno",
      ],
      1,
      "Tazama picha kwa makini kabla ya kuandika.",
    ),
    mc(
      "kis4-picha-2",
      "foundation",
      "Ni swali lipi linatusaidia kuandika insha ya picha?",
      [
        "Wanafanya nini?",
        "Saa ngapi sasa?",
        "Nani aliandika kitabu?",
        "Bei ni shilingi ngapi?",
      ],
      0,
      "Wanafanya nini? linahusu kitendo kilichoko kwenye picha.",
    ),
    mc(
      "kis4-picha-3",
      "standard",
      "Tazama hatua. Hatua ya mwisho ni ipi?",
      ["Tazama picha", "Panga mawazo", "Andika kati", "Andika mwisho na usome"],
      3,
      "Mwisho tunamaliza insha na kuisoma tena.",
      hatuaInsha,
    ),
    mc(
      "kis4-picha-4",
      "standard",
      "Tazama picha. Ni sentensi ipi inaeleza picha vizuri?",
      [
        "Watoto wanasoma chini ya mti.",
        "Watoto wanaogelea baharini.",
        "Watoto wanacheza mpira uwanjani.",
        "Watoto wanalima shambani.",
      ],
      0,
      "Picha inaonyesha watoto wakisoma chini ya mti.",
      img(LANG_IMG.readingTree, "Watoto wakisoma chini ya mti"),
    ),
    tx(
      "kis4-picha-5",
      "standard",
      "Ni sehemu gani ya insha huelezea mahali na watu waliopo mwanzoni?",
      ["mwanzo", "Mwanzo", "kiini cha mwanzo"],
      "Mwanzo",
      "Mwanzo hueleza mahali na watu.",
    ),
    mc(
      "kis4-picha-6",
      "advanced",
      "Soma insha fupi. Ni sentensi ipi inafaa kuwa ya mwisho?",
      [
        "Sokoni kuna watu wengi.",
        "Wauzaji wanapanga matunda.",
        "Napenda kwenda sokoni na mama.",
        "Mama anaongea na mwuzaji.",
      ],
      2,
      "Sentensi ya mwisho hutoa wazo fupi la kumalizia.",
      passage(
        "prose",
        [
          "Sokoni kuna watu wengi. Wauzaji wanapanga matunda mezani. Mama anaongea na mwuzaji. [ ... ]",
        ],
        { title: "Sokoni" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Ujumbe mfupi na orodha                                          */
/* ------------------------------------------------------------------ */

const ujumbeMfano = passage(
  "letter",
  [
    "Tarehe 5 Mei",
    "Mama,",
    "Nimeenda shuleni mapema kwa mazoezi ya mpira. Nitarudi saa kumi na moja jioni. Tafadhali, niwekee chakula.",
    "Wako,",
    "Otieno",
  ],
  { title: "Ujumbe mfupi" },
);

const orodhaMfano = (swali: boolean) =>
  table(
    ["Na.", "Kitu cha kununua", "Kiasi"],
    [
      ["1", "Unga", "Kilo mbili"],
      ["2", "Sukari", swali ? "?" : "Kilo moja"],
      ["3", "Maziwa", "Lita moja"],
    ],
    "Orodha ya vitu vya sokoni",
  );

const ujumbeOrodha = makeConcept({
  slug: "k4-ujumbe-orodha",
  title: "Ujumbe mfupi na orodha",
  summary:
    "Ujumbe mfupi hutuma habari fupi. Orodha hupanga vitu kwa mpangilio. Jifunze kuviandika.",
  lesson: {
    objectives: [
      "Kuandika ujumbe mfupi wenye tarehe, mpokeaji, habari na jina la mwandishi",
      "Kuandika orodha ya vitu kwa mpangilio",
      "Kutumia maneno machache yenye maana kamili",
    ],
    explanation: [
      "Ujumbe mfupi ni maandishi madogo tunayomwachia mtu. Tunaweza kumwachia mzazi, mwalimu au rafiki. Una tarehe, jina la mpokeaji, habari yenyewe na jina la mwandishi mwishoni.",
      "Ujumbe mzuri huwa mfupi na wazi. Husema nani, nini na lini. Kwa mfano, “Nimeenda shuleni. Nitarudi saa kumi.” Tumia maneno ya adabu kama tafadhali na asante.",
      "Orodha ni mpangilio wa vitu moja chini ya kingine. Tunaweza kuweka nambari au vistari mbele ya kila kitu. Orodha ya ununuzi ina jina la kitu na kiasi chake. Kila kitu huandikwa kwenye mstari wake.",
      "Tumia orodha kupanga vitu vya kununua, vya kubeba shuleni au kazi za kufanya. Orodha haihitaji sentensi kamili, lakini maneno lazima yawe wazi. Tazama mifano ya ujumbe na orodha hapa chini.",
    ],
    keyFacts: [
      {
        title: "Ujumbe mfupi",
        statement: "Una tarehe, mpokeaji, habari na jina la mwandishi.",
      },
      {
        title: "Orodha",
        statement:
          "Vitu vimepangwa moja chini ya kingine, kwa nambari au vistari.",
      },
      { title: "Adabu", statement: "Tumia tafadhali na asante." },
    ],
    workedExample: {
      problem: "Andika orodha ya vitu vitatu vya kununua sokoni.",
      diagram: orodhaMfano(false),
      steps: [
        "Weka jina la orodha kwanza.",
        "Andika kila kitu kwenye mstari wake na nambari.",
        "Andika kiasi karibu na kila kitu.",
      ],
      answer:
        "1. Unga, kilo mbili. 2. Sukari, kilo moja. 3. Maziwa, lita moja.",
    },
    commonMistakes: [
      "Kusahau jina la mwandishi mwishoni mwa ujumbe",
      "Kuandika vitu vyote kwenye mstari mmoja kwenye orodha",
      "Kuandika ujumbe mrefu usio wazi",
    ],
    realLifeLink:
      "Unapomwachia mama ujumbe nyumbani au kuandika orodha ya vifaa vya shule, unatumia ujuzi huu.",
    diagrams: [ujumbeMfano, orodhaMfano(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Ujumbe mfupi",
      statement:
        "Ujumbe mfupi una tarehe, mpokeaji, habari na jina la mwandishi.",
    },
    {
      kind: "definition",
      title: "Orodha",
      statement: "Orodha ni vitu vilivyopangwa moja chini ya kingine.",
    },
  ],
  questions: [
    mc(
      "kis4-ujumbe-1",
      "foundation",
      "Ujumbe mfupi huisha na nini?",
      ["Jina la mwandishi", "Orodha ya vitu", "Picha", "Methali"],
      0,
      "Mwishoni tunaweka jina la aliyeandika.",
    ),
    mc(
      "kis4-ujumbe-2",
      "foundation",
      "Orodha huandikwa vipi?",
      [
        "Vitu vyote kwenye mstari mmoja",
        "Kitu kimoja kwenye kila mstari",
        "Kwa herufi kubwa tu",
        "Bila maneno",
      ],
      1,
      "Kila kitu kina mstari wake.",
    ),
    mc(
      "kis4-ujumbe-3",
      "standard",
      "Tazama orodha. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      ["Lita moja", "Kilo moja", "Chupa mbili", "Hakuna"],
      1,
      "Sukari ni kilo moja.",
      orodhaMfano(true),
    ),
    mc(
      "kis4-ujumbe-4",
      "standard",
      "Soma ujumbe. Otieno atarudi saa ngapi?",
      [
        "Saa nne asubuhi",
        "Saa kumi na moja jioni",
        "Saa sita mchana",
        "Saa mbili usiku",
      ],
      1,
      "Ujumbe unasema atarudi saa kumi na moja jioni.",
      ujumbeMfano,
    ),
    tx(
      "kis4-ujumbe-5",
      "standard",
      "Andika neno la adabu linalotumiwa kuomba kitu kwenye ujumbe.",
      ["tafadhali", "Tafadhali"],
      "tafadhali",
      "Tafadhali ni neno la adabu la kuomba.",
    ),
    mc(
      "kis4-ujumbe-6",
      "advanced",
      "Ni ujumbe upi ni bora zaidi?",
      [
        "Mama, nimeenda kwa Atieno. Nitarudi saa kumi. Wako, Juma.",
        "Nimeenda.",
        "Mama nimeenda kwa Atieno kucheza na kusoma na kula na kuimba na kuogelea na kuruka na kukimbia.",
        "Juma.",
      ],
      0,
      "Una mpokeaji, habari wazi na jina la mwandishi.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kuandika4: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "hati-na-uakifishaji",
      title: "Hati na uakifishaji",
      description:
        "Herufi kubwa, kituo na alama ya kuuliza; kuandika sentensi kamili.",
      concepts: [herufiKubwaVituo, sentensiKamili],
    },
    {
      slug: "insha",
      title: "Insha",
      description: "Insha ya picha; ujumbe mfupi na orodha.",
      concepts: [inshaYaPicha, ujumbeOrodha],
    },
  ],
};
