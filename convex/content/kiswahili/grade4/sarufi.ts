import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  ngeliSim,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 4, kipengele: Sarufi.
 * Vipengele vidogo: nomino; ngeli; vitenzi na vivumishi. */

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
/* 1. Umoja na wingi wa nomino                                        */
/* ------------------------------------------------------------------ */

const umojaWingiJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Kanuni"],
    [
      ["mtoto", "watoto", "m- hubadilika kuwa wa-"],
      ["kitabu", "vitabu", "ki- hubadilika kuwa vi-"],
      ["mti", swali ? "?" : "miti", "m- hubadilika kuwa mi-"],
      ["chungwa", "machungwa", "ma- huongezwa mwanzoni"],
      ["nyumba", "nyumba", "Haibadiliki"],
    ],
    "Umoja na wingi wa nomino",
  );

const umojaWingi = makeConcept({
  slug: "k4-umoja-wingi",
  title: "Umoja na wingi wa nomino",
  summary:
    "Nomino huwa na umoja (kimoja) na wingi (zaidi ya kimoja). Jifunze jinsi nomino zinavyobadilika.",
  lesson: {
    objectives: [
      "Kueleza maana ya umoja na wingi",
      "Kubadilisha nomino kutoka umoja hadi wingi",
      "Kutumia nomino za umoja na wingi katika sentensi",
    ],
    explanation: [
      "Nomino ni jina la mtu, mnyama, kitu au mahali. Tukitaja kimoja tu, tunatumia umoja. Kwa mfano, mtoto mmoja au kitabu kimoja. Tukitaja zaidi ya kimoja, tunatumia wingi. Kwa mfano, watoto watatu au vitabu vitano.",
      "Nomino nyingi hubadilisha mwanzo wake zinapokuwa wingi. Mtoto huwa watoto. Mwalimu huwa walimu. Kitabu huwa vitabu. Kiti huwa viti. Mti huwa miti. Chungwa huwa machungwa.",
      "Nomino nyingine hazibadiliki. Nyumba ni nyumba moja au nyumba nyingi. Meza ni meza moja au meza nyingi. Tunajua idadi kutokana na maneno mengine katika sentensi, kama vile moja au tatu.",
      "Tukibadilisha nomino kuwa wingi, maneno mengine katika sentensi pia hubadilika. Tunasema “Mtoto anacheza” lakini “Watoto wanacheza”. Kitenzi hubadilika ili kipatane na nomino.",
    ],
    keyFacts: [
      { title: "Umoja", statement: "Kitu kimoja: mtoto, kitabu, mti." },
      { title: "Wingi", statement: "Zaidi ya kimoja: watoto, vitabu, miti." },
      {
        title: "Nomino zisizobadilika",
        statement: "Nyumba na meza ni sawa katika umoja na wingi.",
      },
      {
        title: "Kitenzi hubadilika",
        statement: "Mtoto anacheza. Watoto wanacheza.",
      },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Mwalimu amefika darasani.”",
      diagram: umojaWingiJedwali(false),
      steps: [
        "Mwalimu ni mtu mmoja. Wingi wake ni walimu.",
        "Kitenzi amefika hubadilika kuwa wamefika.",
        "Neno darasani halibadiliki.",
      ],
      answer: "Walimu wamefika darasani.",
    },
    commonMistakes: [
      "Kuandika “watoto anacheza” badala ya “watoto wanacheza”",
      "Kubadilisha nomino ambazo hazibadiliki, kwa mfano kuandika “nyumba” kuwa “manyumba”",
      "Kusema “mitoto” badala ya “watoto”",
    ],
    realLifeLink:
      "Unapohesabu wanafunzi darasani au matunda sokoni, unatumia umoja na wingi wa nomino.",
    diagrams: [
      umojaWingiJedwali(false),
      img(
        LANG_IMG.readingTree,
        "Watoto wakisoma chini ya mti",
        "Mtoto mmoja ni umoja. Watoto wengi ni wingi.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Umoja na wingi",
      statement: "Umoja ni kitu kimoja. Wingi ni zaidi ya kimoja.",
    },
    {
      kind: "convention",
      title: "Mabadiliko",
      statement:
        "Nomino nyingi hubadilisha mwanzo wake katika wingi. Nyingine hazibadiliki.",
    },
  ],
  questions: [
    mc(
      "kis4-umoja-1",
      "foundation",
      "Wingi wa “mtoto” ni upi?",
      ["mitoto", "watoto", "vitoto", "matoto"],
      1,
      "Mtoto ni mtu, kwa hiyo m- hubadilika kuwa wa-.",
    ),
    tx(
      "kis4-umoja-2",
      "foundation",
      "Andika wingi wa “kitabu”.",
      ["vitabu"],
      "vitabu",
      "Ki- hubadilika kuwa vi- katika wingi.",
    ),
    mc(
      "kis4-umoja-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      ["viti", "mati", "miti", "witi"],
      2,
      "Mti hubadilika kuwa miti katika wingi.",
      umojaWingiJedwali(true),
    ),
    mc(
      "kis4-umoja-4",
      "standard",
      "Umoja wa “vikapu” ni upi?",
      ["mkapu", "kikapu", "chikapu", "kapu"],
      1,
      "Vi- hubadilika kuwa ki- katika umoja.",
    ),
    mc(
      "kis4-umoja-5",
      "standard",
      "Ni nomino ipi haibadiliki katika wingi?",
      ["mtoto", "kitabu", "mti", "nyumba"],
      3,
      "Nyumba ni nyumba moja au nyumba nyingi.",
    ),
    mc(
      "kis4-umoja-6",
      "advanced",
      "Andika kwa wingi: “Mwalimu na mwanafunzi wameingia.”",
      [
        "Mwalimu na wanafunzi wameingia.",
        "Walimu na mwanafunzi wameingia.",
        "Walimu na wanafunzi ameingia.",
        "Walimu na wanafunzi wameingia.",
      ],
      3,
      "Mwalimu huwa walimu na mwanafunzi huwa wanafunzi.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Viwakilishi vya nafsi                                           */
/* ------------------------------------------------------------------ */

const nafsiJedwali = (swali: boolean) =>
  table(
    ["Kiwakilishi", "Nafsi", "Kiambishi cha kitenzi", "Mfano"],
    [
      ["Mimi", "ya kwanza, umoja", "ni-", "Mimi ninasoma."],
      ["Wewe", "ya pili, umoja", "u-", "Wewe unasoma."],
      ["Yeye", "ya tatu, umoja", "a-", "Yeye anasoma."],
      ["Sisi", "ya kwanza, wingi", "tu-", "Sisi tunasoma."],
      ["Ninyi", "ya pili, wingi", swali ? "?" : "m-", "Ninyi mnasoma."],
      ["Wao", "ya tatu, wingi", "wa-", "Wao wanasoma."],
    ],
    "Viwakilishi vya nafsi",
  );

const viwakilishiNafsi = makeConcept({
  slug: "k4-viwakilishi-nafsi",
  title: "Viwakilishi vya nafsi",
  summary:
    "Viwakilishi vya nafsi hutumika badala ya majina ya watu. Jifunze mimi, wewe, yeye, sisi, ninyi na wao.",
  lesson: {
    objectives: [
      "Kutaja viwakilishi sita vya nafsi",
      "Kutumia kiwakilishi sahihi badala ya jina la mtu",
      "Kuchagua kiambishi cha kitenzi kinachopatana na nafsi",
    ],
    explanation: [
      "Kiwakilishi ni neno linalosimama mahali pa nomino. Badala ya kusema “Wanjiru anasoma. Wanjiru anapenda kusoma”, tunaweza kusema “Wanjiru anasoma. Yeye anapenda kusoma.” Hivyo haturudii jina mara nyingi.",
      "Kuna nafsi tatu. Nafsi ya kwanza ni anayesema: mimi (mmoja) na sisi (wengi). Nafsi ya pili ni anayeambiwa: wewe (mmoja) na ninyi (wengi). Nafsi ya tatu ni anayezungumziwa: yeye (mmoja) na wao (wengi).",
      "Kitenzi hupata kiambishi kinachopatana na nafsi. Mimi ninasoma, wewe unasoma, yeye anasoma. Sisi tunasoma, ninyi mnasoma, wao wanasoma. Viambishi hivyo ni ni-, u-, a-, tu-, m- na wa-.",
      "Tumia jedwali hapa chini kukumbuka viwakilishi vyote sita. Ukijua kiwakilishi, utajua kiambishi cha kitenzi. Kwa mfano, ukisema “sisi”, kitenzi huanza na tu-.",
    ],
    keyFacts: [
      { title: "Nafsi ya kwanza", statement: "Mimi (ni-) na sisi (tu-)." },
      { title: "Nafsi ya pili", statement: "Wewe (u-) na ninyi (m-)." },
      { title: "Nafsi ya tatu", statement: "Yeye (a-) na wao (wa-)." },
    ],
    workedExample: {
      problem:
        "Badilisha jina na kiwakilishi: “Otieno na Wanjiru wanacheza mpira.”",
      diagram: nafsiJedwali(false),
      steps: [
        "Otieno na Wanjiru ni watu wawili wanaozungumziwa.",
        "Nafsi ya tatu wingi ni wao.",
        "Kitenzi kinaendelea kuwa wanacheza.",
      ],
      answer: "Wao wanacheza mpira.",
    },
    commonMistakes: [
      "Kuchanganya “wewe” (mmoja) na “ninyi” (wengi)",
      "Kutumia kiambishi kisichopatana, kwa mfano “sisi ninasoma”",
      "Kusahau kwamba “mimi” hutumia ni-, si a-",
    ],
    realLifeLink:
      "Unapojitambulisha kwa mwalimu au kuzungumza na marafiki, unatumia mimi, wewe na sisi kila siku.",
    diagrams: [nafsiJedwali(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Kiwakilishi cha nafsi",
      statement:
        "Kiwakilishi cha nafsi ni neno linalosimama mahali pa jina la mtu.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kiambishi cha kitenzi hupatana na nafsi: ni-, u-, a-, tu-, m-, wa-.",
    },
  ],
  questions: [
    mc(
      "kis4-nafsi-1",
      "foundation",
      "Kiwakilishi cha nafsi ya pili umoja ni kipi?",
      ["yeye", "wewe", "mimi", "sisi"],
      1,
      "Anayeambiwa mmoja ni wewe.",
    ),
    tx(
      "kis4-nafsi-2",
      "foundation",
      "Kamilisha: ___ tunacheza mpira. (nafsi ya kwanza, wingi)",
      ["sisi"],
      "Sisi",
      "Kiambishi tu- hupatana na sisi.",
    ),
    mc(
      "kis4-nafsi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kiambishi gani?",
      ["wa-", "tu-", "m-", "u-"],
      2,
      "Ninyi hupatana na m-: ninyi mnasoma.",
      nafsiJedwali(true),
    ),
    mc(
      "kis4-nafsi-4",
      "standard",
      "Ni sentensi ipi ina kiwakilishi na kitenzi vinavyopatana?",
      [
        "Mimi unasoma kitabu.",
        "Yeye wanasoma kitabu.",
        "Sisi tunasoma kitabu.",
        "Wewe ninasoma kitabu.",
      ],
      2,
      "Sisi hupatana na tu-.",
    ),
    mc(
      "kis4-nafsi-5",
      "standard",
      "Maneno yaliyo kwenye mchoro yakipangwa vizuri hutengeneza sentensi. Ni sentensi ipi iliyo sahihi?",
      [
        "Tunakula sisi ugali nyumbani.",
        "Sisi tunakula ugali nyumbani.",
        "Ugali sisi nyumbani tunakula.",
        "Nyumbani ugali tunakula sisi.",
      ],
      1,
      "Kiwakilishi huja kwanza, kisha kitenzi na mwisho kielezi.",
      sentenceSim(["Sisi", "tunakula", "ugali", "nyumbani."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    mc(
      "kis4-nafsi-6",
      "advanced",
      "Soma mazungumzo. Katika mazungumzo hayo, “sisi” inamaanisha nani?",
      [
        "Wanjiru peke yake",
        "Otieno peke yake",
        "Wanjiru na Otieno",
        "Mwalimu na Wanjiru",
      ],
      2,
      "Sisi ni kiwakilishi cha wingi kinachojumuisha anayesema na wengine.",
      passage(
        "dialogue",
        [
          "Wanjiru: Mimi ninaitwa Wanjiru. Wewe unaitwa nani?",
          "Otieno: Mimi ninaitwa Otieno. [Sisi] ni marafiki.",
        ],
        { title: "Kujitambulisha" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Ngeli ya A-WA                                                   */
/* ------------------------------------------------------------------ */

const awaJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya wingi"],
    [
      ["mtoto", "watoto", "Watoto wanacheza."],
      ["mgeni", swali ? "?" : "wageni", "Wageni wamefika."],
      ["mwalimu", "walimu", "Walimu wanafundisha."],
      ["kuku", "kuku", "Kuku wanakula."],
    ],
    "Nomino za ngeli ya A-WA",
  );

const ngeliAWa = makeConcept({
  slug: "k4-ngeli-a-wa",
  title: "Ngeli ya A-WA",
  summary:
    "Ngeli ya A-WA ina nomino za watu na wanyama. Jifunze jinsi maneno yanavyopatana nazo.",
  lesson: {
    objectives: [
      "Kutaja nomino za ngeli ya A-WA",
      "Kubadilisha sentensi ya A-WA kutoka umoja hadi wingi",
      "Kutumia viambishi a- na wa- kwa usahihi",
    ],
    explanation: [
      "Ngeli ni kundi la nomino zinazopatana na maneno mengine kwa njia moja. Ngeli ya A-WA ina viumbe hai: watu, wanyama, ndege, samaki na wadudu. Mifano ni mtoto, mwalimu, mgeni, kuku na samaki.",
      "Katika umoja, kitenzi huanza na a-. Tunasema “Mtoto anacheza” na “Mgeni amefika”. Katika wingi, kitenzi huanza na wa-. Tunasema “Watoto wanacheza” na “Wageni wamefika”.",
      "Nomino zinazoanza na m- zikiwa watu hubadilika kuwa wa- katika wingi: mtoto huwa watoto na mwalimu huwa walimu. Wanyama kama kuku na mbwa hawabadiliki, lakini kitenzi hubadilika: “Kuku anakula” na “Kuku wanakula”.",
      "Kwa hiyo, kivumishi na kimilikishi pia hupatana. Tunasema “Mtoto wangu mzuri amefika” katika umoja. Katika wingi tunasema “Watoto wangu wazuri wamefika”. Tumia kichezeo hapa chini kuona mabadiliko hayo.",
    ],
    keyFacts: [
      {
        title: "A-WA",
        statement: "Ngeli ya watu na wanyama: mtoto, mwalimu, kuku.",
      },
      { title: "Umoja", statement: "Kitenzi huanza na a-: anacheza, amefika." },
      {
        title: "Wingi",
        statement: "Kitenzi huanza na wa-: wanacheza, wamefika.",
      },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Mtoto wangu mzuri amefika.”",
      diagram: ngeliSim("A-WA", "umoja"),
      steps: [
        "Mtoto huwa watoto katika wingi.",
        "Kivumishi mzuri huwa wazuri na kitenzi amefika huwa wamefika.",
        "Wangu hubaki wangu katika A-WA.",
      ],
      answer: "Watoto wangu wazuri wamefika.",
    },
    commonMistakes: [
      "Kuandika “watoto amefika” badala ya “watoto wamefika”",
      "Kuweka wanyama katika ngeli nyingine, kwa mfano kusema “kuku imekula”",
      "Kusahau kubadilisha kivumishi, kwa mfano “watoto mzuri”",
    ],
    realLifeLink:
      "Unapozungumza kuhusu walimu, wageni au wanyama wa nyumbani, unatumia ngeli ya A-WA.",
    diagrams: [awaJedwali(false), ngeliSim("A-WA", "wingi")],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngeli ya A-WA",
      statement: "Ngeli ya A-WA ina viumbe hai: watu na wanyama.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement: "Umoja hutumia a- na wingi hutumia wa- kwenye kitenzi.",
    },
  ],
  questions: [
    mc(
      "kis4-awa-1",
      "foundation",
      "Nomino “mwalimu” iko katika ngeli gani?",
      ["KI-VI", "U-I", "A-WA", "LI-YA"],
      2,
      "Mwalimu ni mtu, na watu wako katika A-WA.",
    ),
    mc(
      "kis4-awa-2",
      "foundation",
      "Ngeli ya A-WA ina nomino za aina gani?",
      ["Vitu vya jikoni", "Miti tu", "Maji tu", "Watu na wanyama"],
      3,
      "A-WA ni ngeli ya viumbe hai.",
    ),
    mc(
      "kis4-awa-3",
      "standard",
      "Mchoro unaonyesha wingi wa ngeli ya A-WA. Kamilisha: Watoto wangu wazuri ___.",
      ["amefika", "wamefika", "kimefika", "imefika"],
      1,
      "Wingi wa A-WA hutumia wa-: wamefika.",
      ngeliSim("A-WA", "wingi", {
        nouns: { umoja: "mtoto", wingi: "watoto" },
        interactive: false,
        hideResult: true,
      }),
    ),
    tx(
      "kis4-awa-4",
      "standard",
      "Andika kwa wingi: “Mwalimu amefika.”",
      ["Walimu wamefika", "walimu wamefika."],
      "Walimu wamefika.",
      "Mwalimu huwa walimu na amefika huwa wamefika.",
    ),
    mc(
      "kis4-awa-5",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      ["mageni", "wgeni", "vigeni", "wageni"],
      3,
      "Mgeni ni mtu, kwa hiyo wingi wake ni wageni.",
      awaJedwali(true),
    ),
    mc(
      "kis4-awa-6",
      "advanced",
      "Ni sentensi ipi ni wingi wa “Kuku wangu amelala.”?",
      [
        "Kuku wangu amelala.",
        "Kuku zangu zimelala.",
        "Kuku wangu wamelala.",
        "Kuku yangu imelala.",
      ],
      2,
      "Kuku ni mnyama wa A-WA, kwa hiyo kitenzi hubadilika kuwa wamelala.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Ngeli ya KI-VI                                                  */
/* ------------------------------------------------------------------ */

const kiviJedwali = (swali: boolean) =>
  table(
    ["Umoja", "Wingi", "Sentensi ya wingi"],
    [
      ["kitabu", "vitabu", "Vitabu vimeanguka."],
      ["kiti", "viti", "Viti vimevunjika."],
      ["kikapu", "vikapu", "Vikapu vimejaa."],
      ["chakula", swali ? "?" : "vyakula", "Vyakula vimeiva."],
    ],
    "Nomino za ngeli ya KI-VI",
  );

const ngeliKiVi = makeConcept({
  slug: "k4-ngeli-ki-vi",
  title: "Ngeli ya KI-VI",
  summary:
    "Ngeli ya KI-VI ina vitu vingi vya kila siku. Jifunze viambishi ki- na vi-.",
  lesson: {
    objectives: [
      "Kutaja nomino za ngeli ya KI-VI",
      "Kubadilisha nomino za KI-VI kutoka umoja hadi wingi",
      "Kupatanisha kivumishi na kitenzi na nomino za KI-VI",
    ],
    explanation: [
      "Ngeli ya KI-VI ina vitu vingi tunavyotumia kila siku. Mifano ni kitabu, kiti, kikapu, kiatu na chakula. Nomino hizi huanza na ki- au ch- katika umoja.",
      "Katika wingi, ki- hubadilika kuwa vi-. Kitabu huwa vitabu na kikapu huwa vikapu. Ch- hubadilika kuwa vy-. Chakula huwa vyakula na chungu huwa vyungu.",
      "Kitenzi cha umoja huanza na ki-: “Kiti kimevunjika”. Kitenzi cha wingi huanza na vi-: “Viti vimevunjika”. Kivumishi pia hupatana: kiti kizuri na viti vizuri.",
      "Kimilikishi pia hubadilika. Tunasema “Kiti changu kizuri kimeanguka” katika umoja. Katika wingi tunasema “Viti vyangu vizuri vimeanguka”. Tumia kichezeo hapa chini kuona mabadiliko hayo.",
    ],
    keyFacts: [
      {
        title: "KI-VI",
        statement: "Ngeli ya vitu: kitabu, kiti, kikapu, chakula.",
      },
      { title: "Umoja", statement: "Kitenzi huanza na ki-: kimeanguka." },
      { title: "Wingi", statement: "Kitenzi huanza na vi-: vimeanguka." },
      { title: "Ch- na vy-", statement: "Chakula huwa vyakula." },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Kiti changu kizuri kimeanguka.”",
      diagram: ngeliSim("KI-VI", "umoja"),
      steps: [
        "Kiti huwa viti katika wingi.",
        "Changu huwa vyangu, kizuri huwa vizuri na kimeanguka huwa vimeanguka.",
      ],
      answer: "Viti vyangu vizuri vimeanguka.",
    },
    commonMistakes: [
      "Kuandika “vitabu imeanguka” badala ya “vitabu vimeanguka”",
      "Kusema “chakula vimeiva” badala ya “vyakula vimeiva”",
      "Kuchanganya KI-VI na A-WA, kwa mfano kusema “kitabu anasoma”",
    ],
    realLifeLink:
      "Darasani na nyumbani tunazungumza kuhusu vitabu, viti, vikapu na vyakula kila siku.",
    diagrams: [kiviJedwali(false), ngeliSim("KI-VI", "wingi")],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngeli ya KI-VI",
      statement:
        "Ngeli ya KI-VI ina nomino nyingi za vitu zinazoanza na ki- au ch- katika umoja.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Umoja hutumia ki- na wingi hutumia vi- kwenye kitenzi na kivumishi.",
    },
  ],
  questions: [
    mc(
      "kis4-kivi-1",
      "foundation",
      "Wingi wa “kikapu” ni upi?",
      ["mikapu", "wakapu", "vikapu", "makapu"],
      2,
      "Ki- hubadilika kuwa vi-.",
    ),
    mc(
      "kis4-kivi-2",
      "foundation",
      "Nomino “kitabu” iko katika ngeli gani?",
      ["U-I", "A-WA", "LI-YA", "KI-VI"],
      3,
      "Kitabu huanza na ki-, kwa hiyo ni KI-VI.",
    ),
    mc(
      "kis4-kivi-3",
      "standard",
      "Mchoro unaonyesha ngeli ya KI-VI katika umoja. Kamilisha: Kiti changu kizuri ___.",
      ["vimeanguka", "kimeanguka", "imeanguka", "umeanguka"],
      1,
      "Umoja wa KI-VI hutumia ki-: kimeanguka.",
      ngeliSim("KI-VI", "umoja", {
        nouns: { umoja: "kiti", wingi: "viti" },
        interactive: false,
        hideResult: true,
      }),
    ),
    tx(
      "kis4-kivi-4",
      "standard",
      "Andika kwa wingi: “Kitabu kimepotea.”",
      ["Vitabu vimepotea", "vitabu vimepotea."],
      "Vitabu vimepotea.",
      "Kitabu huwa vitabu na kimepotea huwa vimepotea.",
    ),
    mc(
      "kis4-kivi-5",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      ["vyakula", "vikula", "chakula", "wakula"],
      0,
      "Ch- hubadilika kuwa vy- katika wingi.",
      kiviJedwali(true),
    ),
    mc(
      "kis4-kivi-6",
      "advanced",
      "Ni sentensi ipi iko sahihi?",
      [
        "Viti vyetu amevunjika.",
        "Viti zetu zimevunjika.",
        "Viti wetu wamevunjika.",
        "Viti vyetu vimevunjika.",
      ],
      3,
      "Viti ni wingi wa KI-VI. Kimilikishi ni vyetu na kitenzi ni vimevunjika.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Nyakati: -li-, -na- na -ta-                                     */
/* ------------------------------------------------------------------ */

const nyakatiJedwali = (swali: boolean) =>
  table(
    ["Wakati", "Kiambishi", "Mfano"],
    [
      ["Uliopita", "-li-", "Jana alisoma kitabu."],
      ["Uliopo", "-na-", "Sasa anasoma kitabu."],
      ["Ujao", swali ? "?" : "-ta-", "Kesho atasoma kitabu."],
    ],
    "Nyakati tatu za kitenzi",
  );

const kujengaKitenzi = flow(
  "Kujenga kitenzi",
  [
    [
      "Kiambishi cha nafsi",
      "Huonyesha nani anafanya kitendo, kwa mfano a- (yeye).",
      "people",
    ],
    ["Kiambishi cha wakati", "Huonyesha wakati: -li-, -na- au -ta-.", "timer"],
    ["Mzizi", "Sehemu kuu yenye maana, kwa mfano som.", "cog"],
    ["Kiishio", "Mwishoni huwa -a: alisoma.", "check"],
  ],
  { caption: "a + li + som + a = alisoma" },
);

const nyakati = makeConcept({
  slug: "k4-nyakati",
  title: "Nyakati: -li-, -na- na -ta-",
  summary:
    "Viambishi vya wakati huonyesha kitendo kilifanyika lini. Jifunze -li-, -na- na -ta-.",
  lesson: {
    objectives: [
      "Kutaja viambishi -li-, -na- na -ta-",
      "Kutambua wakati wa kitendo katika sentensi",
      "Kuandika sentensi katika nyakati tatu",
    ],
    explanation: [
      "Kitenzi cha Kiswahili hujengwa kwa sehemu kadhaa. Katika neno alisoma, a- ni yeye, -li- ni wakati, som ni mzizi na -a ni kiishio. Kiambishi cha wakati hutuambia kitendo kilifanyika lini.",
      "Wakati uliopita hutumia -li-. Kitendo kimeshafanyika: “Jana Juma alicheza mpira”. Maneno kama jana na juzi hutusaidia.",
      "Wakati uliopo hutumia -na-. Kitendo kinafanyika sasa: “Sasa Juma anacheza mpira”. Wakati ujao hutumia -ta-. Kitendo bado hakijafanyika: “Kesho Juma atacheza mpira”.",
      "Kumbuka kwamba nafsi pia hubadilika. Mimi nilisoma, ninasoma, nitasoma. Sisi tulisoma, tunasoma, tutasoma. Sehemu ya wakati hubaki vilevile.",
    ],
    keyFacts: [
      { title: "-li-", statement: "Wakati uliopita: alisoma, walicheza." },
      { title: "-na-", statement: "Wakati uliopo: anasoma, wanacheza." },
      { title: "-ta-", statement: "Wakati ujao: atasoma, watacheza." },
    ],
    workedExample: {
      problem: "Andika sentensi “Mama anapika ugali” katika wakati ujao.",
      diagram: nyakatiJedwali(false),
      steps: [
        "Anapika lina -na-, kwa hiyo ni wakati uliopo.",
        "Wakati ujao hutumia -ta-: anapika huwa atapika.",
      ],
      answer: "Mama atapika ugali.",
    },
    commonMistakes: [
      "Kuchanganya -li- na -ta-, kwa mfano kuandika “jana atasoma”",
      "Kusahau kiambishi cha nafsi, kwa mfano “lisoma”",
      "Kutumia neno la wakati lisilopatana, kwa mfano “kesho alicheza”",
    ],
    realLifeLink:
      "Unapoeleza ulichofanya jana, unachofanya sasa na utakachofanya kesho, unatumia nyakati hizi.",
    diagrams: [kujengaKitenzi, nyakatiJedwali(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Viambishi vya wakati",
      statement: "-li- ni uliopita, -na- ni uliopo na -ta- ni ujao.",
    },
    {
      kind: "definition",
      title: "Kitenzi",
      statement:
        "Kitenzi huonyesha kitendo. Hujengwa kwa nafsi, wakati, mzizi na kiishio.",
    },
  ],
  questions: [
    mc(
      "kis4-nyakati-1",
      "foundation",
      "Kiambishi cha wakati uliopita ni kipi?",
      ["-ta-", "-na-", "-li-", "-ku-"],
      2,
      "-li- huonyesha kitendo kilichopita.",
    ),
    tx(
      "kis4-nyakati-2",
      "foundation",
      "Kamilisha kwa wakati uliopita: Jana mimi ___ (soma) kitabu.",
      ["nilisoma"],
      "nilisoma",
      "Ni- ni mimi, -li- ni uliopita, soma ni mzizi.",
    ),
    mc(
      "kis4-nyakati-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kiambishi gani?",
      ["-ta-", "-li-", "-na-", "-a-"],
      0,
      "Wakati ujao hutumia -ta-.",
      nyakatiJedwali(true),
    ),
    mc(
      "kis4-nyakati-4",
      "standard",
      "Maneno yaliyo kwenye mchoro yakipangwa vizuri hutengeneza sentensi ya wakati gani?",
      ["Uliopita", "Uliopo", "Ujao", "Hakuna wakati"],
      2,
      "Tutacheza ina -ta- na kesho linaonyesha wakati ujao.",
      sentenceSim(["Kesho", "tutacheza", "mpira", "shuleni."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    tx(
      "kis4-nyakati-5",
      "standard",
      "Andika kwa wakati uliopo: “Wanafunzi walisoma.”",
      ["Wanafunzi wanasoma", "wanafunzi wanasoma."],
      "Wanafunzi wanasoma.",
      "Walisoma lina -li-. Wakati uliopo hutumia -na-.",
    ),
    mc(
      "kis4-nyakati-6",
      "advanced",
      "Soma kifungu. Atieno atafanya nini kesho?",
      ["Atapika wali", "Alipika ugali", "Anapika mboga", "Hatapika"],
      0,
      "Kesho ni wakati ujao, kwa hiyo tunatafuta kitenzi chenye -ta-: atapika wali.",
      passage(
        "prose",
        [
          "Jana Atieno alipika ugali. Sasa anapika mboga. [Kesho] atapika wali.",
        ],
        { title: "Mapishi ya Atieno" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Vivumishi vya sifa                                              */
/* ------------------------------------------------------------------ */

const vivumishiJedwali = (swali: boolean) =>
  table(
    ["Kivumishi", "A-WA umoja", "A-WA wingi", "KI-VI umoja", "KI-VI wingi"],
    [
      [
        "-zuri",
        "mtoto mzuri",
        "watoto wazuri",
        "kitabu kizuri",
        "vitabu vizuri",
      ],
      ["-refu", "mtoto mrefu", "watoto warefu", "kiti kirefu", "viti virefu"],
      [
        "-fupi",
        "mtoto mfupi",
        "watoto wafupi",
        "kiti kifupi",
        swali ? "viti ?" : "viti vifupi",
      ],
      [
        "-dogo",
        "mtoto mdogo",
        "watoto wadogo",
        "kikapu kidogo",
        "vikapu vidogo",
      ],
    ],
    "Vivumishi vya sifa",
  );

const vivumishiSifa = makeConcept({
  slug: "k4-vivumishi-sifa",
  title: "Vivumishi vya sifa",
  summary:
    "Kivumishi cha sifa huelezea sifa za nomino. Jifunze jinsi kinavyopatana na ngeli.",
  lesson: {
    objectives: [
      "Kueleza kivumishi cha sifa ni nini",
      "Kutumia vivumishi -zuri, -refu, -fupi na -dogo",
      "Kupatanisha kivumishi na nomino za A-WA na KI-VI",
    ],
    explanation: [
      "Kivumishi ni neno linaloelezea nomino. Kivumishi cha sifa hutuambia nomino ikoje: nzuri, ndefu, fupi, kubwa au ndogo. Kwa mfano, katika “mtoto mrefu”, neno mrefu linaelezea mtoto.",
      "Kivumishi hubadilika kulingana na ngeli ya nomino. Kwa A-WA, tunatumia m- katika umoja na wa- katika wingi: mtoto mzuri, watoto wazuri. Kwa KI-VI, tunatumia ki- katika umoja na vi- katika wingi: kitabu kizuri, vitabu vizuri.",
      "Vivumishi vingine hubadilika kwa njia hiyo hiyo. Tunasema mtoto mrefu na watoto warefu. Tunasema kiti kifupi na viti vifupi. Tunasema kikapu kidogo na vikapu vidogo.",
      "Kivumishi huandikwa baada ya nomino. Tunasema “mwalimu mrefu”, si “mrefu mwalimu”. Jedwali hapa chini linaonyesha mifano ya vivumishi katika ngeli mbili.",
    ],
    keyFacts: [
      {
        title: "Kivumishi cha sifa",
        statement: "Huelezea nomino ikoje: nzuri, ndefu, fupi, ndogo.",
      },
      {
        title: "A-WA",
        statement: "Umoja m-: mtoto mrefu. Wingi wa-: watoto warefu.",
      },
      {
        title: "KI-VI",
        statement: "Umoja ki-: kiti kirefu. Wingi vi-: viti virefu.",
      },
      { title: "Mahali", statement: "Kivumishi huja baada ya nomino." },
    ],
    workedExample: {
      problem: "Kamilisha: Viti ___ vimevunjika. (-dogo)",
      diagram: ngeliSim("KI-VI", "wingi"),
      steps: ["Viti ni wingi wa KI-VI.", "Wingi wa KI-VI hutumia vi-: vidogo."],
      answer: "Viti vidogo vimevunjika.",
    },
    commonMistakes: [
      "Kusema “watoto mrefu” badala ya “watoto warefu”",
      "Kusema “viti kidogo” badala ya “viti vidogo”",
      "Kuweka kivumishi kabla ya nomino",
    ],
    realLifeLink:
      "Unapoelezea mwalimu mrefu, kitabu kizuri au viatu vidogo, unatumia vivumishi vya sifa.",
    diagrams: [vivumishiJedwali(false), ngeliSim("KI-VI", "umoja")],
  },
  principles: [
    {
      kind: "definition",
      title: "Kivumishi cha sifa",
      statement: "Kivumishi cha sifa huelezea sifa za nomino.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kivumishi huchukua kiambishi cha ngeli ya nomino: m-, wa-, ki-, vi-.",
    },
  ],
  questions: [
    mc(
      "kis4-vivumishi-1",
      "foundation",
      "Kamilisha: Mtoto ___ amefika. (-refu)",
      ["kirefu", "mrefu", "warefu", "virefu"],
      1,
      "Mtoto ni umoja wa A-WA, kwa hiyo kivumishi huanza na m-.",
    ),
    mc(
      "kis4-vivumishi-2",
      "foundation",
      "Kamilisha: Viti ___ vimevunjika. (-dogo)",
      ["vidogo", "kidogo", "wadogo", "midogo"],
      0,
      "Viti ni wingi wa KI-VI, kwa hiyo kivumishi huanza na vi-.",
    ),
    tx(
      "kis4-vivumishi-3",
      "standard",
      "Kamilisha: Watoto ___ wanacheza. (-zuri)",
      ["wazuri"],
      "wazuri",
      "Watoto ni wingi wa A-WA, kwa hiyo kivumishi huanza na wa-.",
    ),
    mc(
      "kis4-vivumishi-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      ["wafupi", "vifupi", "mifupi", "kifupi"],
      1,
      "Viti ni wingi wa KI-VI, kwa hiyo ni vifupi.",
      vivumishiJedwali(true),
    ),
    mc(
      "kis4-vivumishi-5",
      "standard",
      "Mchoro unaonyesha sentensi ya wingi ya ngeli ya KI-VI. Katika sentensi hiyo, kivumishi cha sifa ni kipi?",
      ["vyangu", "vizuri", "vimeanguka", "viti"],
      1,
      "Vizuri linaelezea viti, kwa hiyo ni kivumishi cha sifa.",
      ngeliSim("KI-VI", "wingi", {
        nouns: { umoja: "kiti", wingi: "viti" },
        interactive: false,
        hideResult: true,
      }),
    ),
    mc(
      "kis4-vivumishi-6",
      "advanced",
      "Ni sentensi ipi iko sahihi?",
      [
        "Mwalimu kirefu ameingia na vitabu vikubwa.",
        "Mwalimu mrefu ameingia na vitabu wakubwa.",
        "Mwalimu mrefu ameingia na vitabu vikubwa.",
        "Mwalimu mrefu ameingia na vitabu kikubwa.",
      ],
      2,
      "Mwalimu hupata mrefu na vitabu hupata vikubwa.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const sarufi4: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "nomino",
      title: "Nomino",
      description: "Umoja na wingi wa nomino na viwakilishi vya nafsi.",
      concepts: [umojaWingi, viwakilishiNafsi],
    },
    {
      slug: "ngeli",
      title: "Ngeli",
      description: "Ngeli ya A-WA na ngeli ya KI-VI.",
      concepts: [ngeliAWa, ngeliKiVi],
    },
    {
      slug: "vitenzi-na-vivumishi",
      title: "Vitenzi na vivumishi",
      description: "Nyakati za -li-, -na- na -ta-; vivumishi vya sifa.",
      concepts: [nyakati, vivumishiSifa],
    },
  ],
};
