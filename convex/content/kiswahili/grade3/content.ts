import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 3, kipengele: Sarufi na Insha.
 * Vipengele vidogo: sarufi (nomino, vitenzi, vivumishi); insha rahisi. */

type Difficulty = QuestionSeed["difficulty"];

/** Swali la kuchagua jibu. */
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
    steps: [s(options[correct], reason, "B1")],
  });

/** Swali la kuandika jibu fupi. */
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
/* 1. Sarufi: nomino, vitenzi, vivumishi                             */
/* ------------------------------------------------------------------ */

const sarufiJedwali = (swali: boolean) =>
  table(
    ["Aina", "Maana", "Mifano"],
    [
      ["Nomino", "Jina la mtu, mnyama, kitu au mahali", "mtoto, mbwa, kitabu, shuleni"],
      ["Kitenzi", "Neno linaloonyesha kitendo", "anakula, husoma, wanacheza"],
      ["Kivumishi", "Neno linaloelezea sifa ya nomino", "zuri, mkubwa, mrefu, mchafu"],
      ["Kiwakilishi", "Neno linalosimama mahali pa jina", swali ? "?" : "mimi, wewe, yeye"],
    ],
    "Aina za maneno katika sentensi",
  );

const sarufi = makeConcept({
  slug: "k3-sarufi",
  title: "Nomino, vitenzi na vivumishi",
  summary:
    "Maneno yana aina zake: nomino, vitenzi, vivumishi na viwakilishi. Jifunze kutambua na kuvitumia.",
  lesson: {
    objectives: [
      "Kueleza maana ya nomino, vitenzi na vivumishi",
      "Kutambua nomino, vitenzi na vivumishi katika sentensi",
      "Kutumia vivumishi vya sifa kwa usahihi",
    ],
    explanation: [
      "Nomino ni jina la mtu, mnyama, kitu au mahali. Mifano ni mtoto, mwalimu, mbwa, kitabu na shuleni. Nomino hujibu swali 'nani?' au 'nini?'.",
      "Kitenzi ni neno linaloonyesha kitendo kinachofanywa. Mifano ni anasoma, anakula, wanacheza na atacheza. Kitenzi hujibu swali 'anafanya nini?'.",
      "Kivumishi ni neno linaloelezea sifa ya nomino. Vivumishi vya sifa ni vizuri, mkubwa, mrefu, mrefu, mrefu na mchafu. Vivumishi vya wingi ni vizuri, wadogo na wanyama.",
      "Kiwakilishi ni neno linalosimama mahali pa jina la mtu, kama mimi, wewe, yeye, sisi, ninyi na wao. Unaweza kutambua aina ya neno kwa swali unalouliza. Tazama jedwali la aina za maneno.",
    ],
    keyFacts: [
      { title: "Nomino", statement: "Jina la mtu, mnyama, kitu au mahali: mtoto, mbwa, kitabu." },
      { title: "Kitenzi", statement: "Neno la kitendo: anasoma, anakula, wanacheza." },
      { title: "Kivumishi", statement: "Sifa ya nomino: mzuri, mkubwa, mrefu." },
      { title: "Kiwakilishi", statement: "Inasimama mahali pa jina: mimi, wewe, yeye." },
    ],
    workedExample: {
      problem: "Tambua aina za maneno katika sentensi: \"Mtoto mzuri anasoma kitabu.\"",
      diagram: sarufiJedwali(false),
      steps: [
        "Mtoto ni nomino (jina la mtu).",
        "Mzuri ni kivumishi (sifa ya mtoto).",
        "Anasoma ni kitenzi (kitendo).",
        "Kitabu ni nomino (jina la kitu).",
      ],
      answer: "Mtoto (nomino), mzuri (kivumishi), anasoma (kitenzi), kitabu (nomino).",
    },
    commonMistakes: [
      "Kuchanganya nomino na kitenzi, kwa mfano kusema 'mtoto' ni kitenzi",
      "Kusahau kuwa kivumishi huja baada ya nomino, si kabla",
      "Kuchanganya kiwakilishi na nomino, kwa mfano 'mimi' na 'mtoto'",
      "Kutumia kivumishi kisicholingana na nomino, kama 'kitabu mzuri' badala ya 'kitabu kizuri'"
    ],
    realLifeLink:
      "Unaposoma hadithi au kuzungumza na marafiki, unatumia nomino, vitenzi na vivumishi kila siku.",
    diagrams: [
      sarufiJedwali(false),
      img(LANG_IMG.familyStory, "Familia inasoma pamoja", "Maneno hutengeneza sentensi zenye maana."),
      passage(
        "prose",
        [
          "Mtoto [mzuri] [anasoma] kitabu.",
          "Mwalimu [mkuvu] [anafundisha] somo.",
          "Wanafunzi [wengi] [wanacheza] shuleni.",
        ],
        { title: "Sentensi zenye nomino, vitenzi na vivumishi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nomino",
      statement: "Nomino ni jina la mtu, mnyama, kitu au mahali.",
    },
    {
      kind: "definition",
      title: "Kitenzi",
      statement: "Kitenzi ni neno linaloonyesha kitendo.",
    },
    {
      kind: "definition",
      title: "Kivumishi",
      statement: "Kivumishi ni neno linaloelezea sifa ya nomino.",
    },
    {
      kind: "convention",
      title: "Mpangilio",
      statement: "Kivumishi huja baada ya nomino: mtoto mzuri, kitabu kizuri.",
    },
  ],
  questions: [
    mc(
      "ksw3-sarufi-1",
      "foundation",
      "Ni neno gani ni nomino katika sentensi \"Mwanafunzi anasoma kitabu.\"?",
      ["anasoma", "kitabu", "mwanafunzi", "darasani"],
      2,
      "Mwanafunzi ni jina la mtu, kwa hiyo ni nomino.",
    ),
    tx(
      "ksw3-sarufi-2",
      "foundation",
      "Taja kivumishi katika sentensi \"Kitabu kizuri kimeanguka.\"",
      ["kizuri", "kitabu", "kimeanguka"],
      "kizuri",
      "Kizuri ni sifa ya kitabu, kwa hiyo ni kivumishi.",
    ),
    mc(
      "ksw3-sarufi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? ni aina gani ya neno?",
      ["Nomino", "Kitenzi", "Kivumishi", "Kiwakilishi"],
      1,
      "Mimi ni kiwakilishi cha nafsi ya kwanza.",
      sarufiJedwali(true),
    ),
    mc(
      "ksw3-sarufi-4",
      "standard",
      "Ni sentensi ipi ina nomino na kivumishi vinavyolingana?",
      [
        "Mtoto mzuri anasoma.",
        "Mtoto anasoma kitabu.",
        "Anasoma kitabu kizuri.",
        "Mwalimu anafundisha somo.",
      ],
      0,
      "Mtoto ni nomino na mzuri ni kivumishi vinavyolingana.",
    ),
    mc(
      "ksw3-sarufi-5",
      "standard",
      "Ni sentensi ipi imetumia kivumishi kwa usahihi?",
      [
        "Kitabu mzuri kimeanguka.",
        "Kitabu kizuri kimeanguka.",
        "Kitabu zuri kimeanguka.",
        "Kitabu mazuri kimeanguka.",
      ],
      1,
      "Kivumishi kinapaswa kupatana na nomino: kitabu kizuri.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Insha rahisi                                                   */
/* ------------------------------------------------------------------ */

const inshaJedwali = () =>
  table(
    ["Sehemu", "Kazi", "Mfano"],
    [
      ["Kichwa", "Kueleza mada ya insha", "Siku Yangu ya Mapumziko"],
      ["Utangulizi", "Kueleza unachofanya", "Nilipoamka asubuhi..."],
      ["Mwili", "Kueleza matukio kwa mpangilio", "Nilicheza mpira, halafu nilikula."],
      ["Hitimisho", "Kutoa muhtasari au hisia", "Siku ile ilikuwa nzuri."],
    ],
    "Muundo wa insha rahisi",
  );

const insha = makeConcept({
  slug: "k3-insha-rahisi",
  title: "Insha rahisi",
  summary:
    "Insha ni maandishi ya hadithi fupi. Jifunze kuandika insha rahisi yenye muundo sahihi.",
  lesson: {
    objectives: [
      "Kueleza maana ya insha",
      "Kuandika insha rahisi ya mada unayojua",
      "Kuweka muundo wa insha: kichwa, utangulizi, mwili, hitimisho",
    ],
    explanation: [
      "Insha ni maandishi ya hadithi fupi au maoni yako. Tunaandika insha ili kumwelezea mwenzetu tunachofanya, tulichokiona au hisia zetu. Insha inaweza kuwa kuhusu siku yako, rafiki yako, au matukio ya shuleni.",
      "Insha rahisi huwa na sehemu nne. Kwanza kichwa kinachoeleza mada. Halafu utangulizi unaanza hadithi. Mwili unaeleza matukio kwa mpangilio: kwanza, halafu, hatimaye. Hitimisho hutoa muhtasari au hisia zako.",
      "Tunapoandika insha, tunatumia sentensi fupi na rahisi. Tunatumia herufi kubwa mwanzoni mwa kila sentensi na nukta mwishoni. Tunatumia maneno yanayolingana na mada, kama vile 'siku', 'cheza', 'kula'.",
      "Mfano wa insha rahisi: 'Siku Yangu ya Mapumziko'. Kichwa kina mada. Utangulizi unasema nilipoamka. Mwili unaeleza nilicheza, nilikula na nitalala. Hitimisho inasema siku ilikuwa nzuri.",
    ],
    keyFacts: [
      { title: "Insha", statement: "Maandishi ya hadithi fupi au maoni." },
      { title: "Kichwa", statement: "Kielezo cha mada ya insha." },
      { title: "Mwili", statement: "Matukio kwa mpangilio: kwanza, halafu, hatimaye." },
      { title: "Hitimisho", statement: "Muhtasari au hisia za mwandishi." },
    ],
    workedExample: {
      problem: "Andika insha rahisi ya mada \"Siku Yangu ya Mapumziko\".",
      diagram: inshaJedwali(),
      steps: [
        "Kichwa: Siku Yangu ya Mapumziko",
        "Utanaguliaji: Nilipoamka asubuhi, nilikuwa na furaha.",
        "Mwili: Kwanza nilicheza mpira na marafiki. Halafu nilikula chakula kitamu. Hatimaye nilienda kulala mapema.",
        "Hitimisho: Siku ile ilikuwa nzuri na ya furaha.",
      ],
      answer: "Siku Yangu ya Mapumziko - sentensi fupi zenye mpangilio sahihi.",
    },
    commonMistakes: [
      "Kuandika insha bila kichwa",
      "Kutumia sentensi ndefu na ngumu badala ya rahisi",
      "Kusahau nukta mwishoni mwa sentensi",
      "Kutoeleza matukio kwa mpangilio sahihi",
      "Kuandika insha fupi sana bila maelezo"
    ],
    realLifeLink:
      "Unapoandika barua kwa rafiki au mwalimu, au kuandika siku yako ya ajabu, unatumia insha.",
    diagrams: [
      inshaJedwali(),
      img(LANG_IMG.storyteller, "Mwanahadhari wa hadithi", "Insha ni hadithi unayoandika mwenyewe."),
      passage(
        "prose",
        [
          "[Kichwa]: Siku Yangu ya Mapumziko",
          "Nilipoamka, [Nilikuwa] na furaha.",
          "Nilicheza, [nikala], na nitalala.",
          "Siku ile ilikuwa [nzuri].",
        ],
        { title: "Mfano wa insha rahisi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha",
      statement: "Insha ni maandishi ya hadithi fupi au maoni ya mwandishi.",
    },
    {
      kind: "convention",
      title: "Muundo wa insha",
      statement: "Insha ina kichwa, utangulizi, mwili na hitimisho.",
    },
    {
      kind: "principle",
      title: "Mpangilio wa matukio",
      statement: "Matukio huja kwa mpangilio: kwanza, halafu, hatimaye.",
    },
  ],
  questions: [
    mc(
      "ksw3-insha-1",
      "foundation",
      "Ni sehemu gani ya insha inayoeleza mada?",
      ["Hitimisho", "Mwili", "Kichwa", "Utanaguliaji"],
      2,
      "Kichwa hueleza mada ya insha.",
      inshaJedwali(),
    ),
    tx(
      "ksw3-insha-2",
      "foundation",
      "Andika kichwa cha insha kuhusu \"Mimi na Rafiki Yangu\".",
      ["Mimi na Rafiki Yangu", "mimi na rafiki yangu"],
      "Mimi na Rafiki Yangu",
      "Kichwa huanza kwa herufi kubwa.",
    ),
    mc(
      "ksw3-insha-3",
      "standard",
      "Ni sentensi ipi inafaa kuanza mwili wa insha?",
      [
        "Nilikuwa na furaha.",
        "Nilipoamka asubuhi, nilikuwa na furaha.",
        "Siku ile ilikuwa nzuri.",
        "Nilicheza mpira.",
      ],
      1,
      "Mwili huanza na kutaja wakati na hali.",
    ),
    mc(
      "ksw3-insha-4",
      "standard",
      "Sentensi \"Nilicheza, nikala, na nitalala.\" Imepangwa kwa mpangilio gani?",
      [
        "Mbaya, inapaswa kubadilishwa",
        "Sahihi, inatumia kwanza, halafu, hatimaye",
        "Sahihi, lakini inatumia alama za mkato",
        "Mbaya, inatumia nomino nyingi"
      ],
      1,
      "Matukio yamepangwa kwa mpangilio sahihi: kwanza, halafu, hatimaye.",
      passage(
        "prose",
        [
          "Nilicheza, [nikala], na [nitalala].",
        ],
        { title: "Mpangilio wa matukio" },
      ),
    ),
    mc(
      "ksw3-insha-5",
      "standard",
      "Ni sentensi ipi inafaa kwa hitimisho cha insha?",
      [
        "Nilikuwa na furaha asubuhi.",
        "Nilipoamka asubuhi.",
        "Nilicheza mpira.",
        "Siku ile ilikuwa nzuri na ya kufurahisha.",
      ],
      3,
      "Hitimisho hutoa muhtasari au hisia za mwandishi.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                           */
/* ------------------------------------------------------------------ */

export const sarufiNaInsha3: StrandSeed = {
  slug: "sarufi-na-insha",
  title: "Sarufi na Insha",
  subStrands: [
    {
      slug: "sarufi",
      title: "Sarufi",
      description: "Nomino, vitenzi, vivumishi na viwakilishi.",
      concepts: [sarufi],
    },
    {
      slug: "insha",
      title: "Insha",
      description: "Kuandika insha rahisi yenye muundo sahihi.",
      concepts: [insha],
    },
  ],
};
