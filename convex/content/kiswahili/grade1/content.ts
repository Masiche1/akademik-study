import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  makeConcept,
  mcq,
  passage,
  sentenceSim,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 1, kipengele: Herufi na Maneno.
 * Vipengele vidogo: herufi na vokali; silabi na maneno mafupi. */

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
/* 1. Herufi na vokali                                                 */
/* ------------------------------------------------------------------ */

const herufiJedwali = (swali: boolean) =>
  table(
    ["Neno", "Herufi ya kwanza"],
    [
      ["mama", "m"],
      ["baba", "b"],
      ["ng'ombe", swali ? "?" : "ng"],
      ["nyumba", "ny"],
      ["kitabu", "k"],
    ],
    "Herufi za mwanzo wa maneno",
  );

const herufi = makeConcept({
  slug: "k1-herufi",
  title: "Herufi na vokali",
  summary:
    "Herufi ni alama za kuandika. Jifunze vokali a, e, i, o, u na herufi za mwanzo wa maneno.",
  lesson: {
    objectives: [
      "Kutaja vokali a, e, i, o, u",
      "Kutambua herufi ya kwanza ya neno",
      "Kugawa herufi kuwa vokali na konsonanti",
    ],
    explanation: [
      "Herufi ni alama ndogo za kuandika maneno. Kila herufi ina sauti yake. Tunapotiia herufi pamoja tunapata neno. Kwa mfano, m-a-m-a inaunda neno mama.",
      "Kuna vokali tano: a, e, i, o, u. Vokali hufanana na sauti ya kuimba. Herufi nyingine ni konsonanti, kama vile b, c, d, f, g, h, j, k, l, m, n, p, r, s, t, v, w, y na z.",
      "Baadhi ya herufi zinaungana na kuwa moja. Ng ni herufi moja, kama ilivyo ng'ombe. Ny pia ni herufi moja, kama ilivyo nyumba na nyoka. Tunajua neno linaanza na herufi gani kwakulisikia au kukitazama.",
      "Tunapotengeneza maneno, herufi za kwanza ni muhimu sana. Mama, baba, dada na kaka ni maneno yanayozungumzwa nyumbani kila siku. Herufi ya kwanza ya neno inatualika tukae tusiogope kuisoma.",
    ],
    keyFacts: [
      { title: "Vokali", statement: "Vokali ni a, e, i, o, u." },
      {
        title: "Konsonanti",
        statement: "Herufi zingine kama b, c, d, f, g, h, j, k, l, m, n, p.",
      },
      { title: "Ng na ny", statement: "Ng na ny ni herufi zinazojipatiwa pamoja." },
      { title: "Herufi ya kwanza", statement: "Kila neno lina herufi ya kwanza yake." },
    ],
    workedExample: {
      problem: "Tazama neno 'kiti'. Ni herufi gani inaanza neno hilo?",
      diagram: herufiJedwali(false),
      steps: [
        "Andika neno kiti taratibu: k-i-t-i.",
        "Herufi ya kwanza ni k.",
        "Herufi ya mwisho ni i.",
      ],
      answer: "Neno kiti linaanza na herufi k.",
    },
    commonMistakes: [
      "Kuchanganya vokali na konsonanti, kwa mfano kusema 'b' ni vokali",
      "Kuandika herufi inayoonekana badala ya inasomwa, kama 'ng'ombe' kuanza na n badala ya ng",
      "Kusahau kwamba a, e, i, o, u ni vokali"
    ],
    realLifeLink:
      "Unapoandika jina lako au jina la rafiki yako, hutumia herufi za kwanza za maneno.",
    diagrams: [
      herufiJedwali(false),
      img(LANG_IMG.readingTree, "Mtoto anasoma kitabu", "Herufi zinaunda maneno tunayosoma."),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Herufi",
      statement: "Herufi ni alama za kuandika maneno. Herufi hufanya maneno.",
    },
    {
      kind: "definition",
      title: "Vokali",
      statement: "Vokali ni a, e, i, o, u.",
    },
    {
      kind: "convention",
      title: "Ng na ny",
      statement: "Ng na ny ni herufi zinazojipatiwa pamoja na kuhesabiwa kama herufi moja.",
    },
  ],
  questions: [
    mc(
      "ksw1-herufi-1",
      "foundation",
      "Ni herufi gani inaanza neno \"mama\"?",
      ["a", "m", "p", "t"],
      1,
      "Neno mama linaanza na herufi m.",
    ),
    tx(
      "ksw1-herufi-2",
      "foundation",
      "Andika herufi ya kwanza ya neno \"nyota\".",
      ["ny"],
      "ny",
      "Ny ni herufi moja inayofanana na sauti ya kuimba.",
    ),
    mc(
      "ksw1-herufi-3",
      "foundation",
      "Ni herufi gani ni vokali?",
      ["a, e, i, o, u", "b, c, d, f, g", "m, n, s, t, v", "k, l, p, r, z"],
      0,
      "Vokali ni a, e, i, o, u.",
    ),
    mc(
      "ksw1-herufi-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa herufi gani?",
      ["n", "g", "ng", "m"],
      2,
      "Neno ng'ombe linaanza na herufi ng.",
      herufiJedwali(true),
    ),
    vq({
      key: "ksw1-herufi-5",
      difficulty: "standard",
      prompt: "Neno \"sasa\" lina herufi ngapi?",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "4",
      steps: [s("s-a-s-a: herufi nne", "Andika neno taratibu", "B1")],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Silabi na maneno mafupi                                         */
/* ------------------------------------------------------------------ */

const silabiJedwali = (swali: boolean) =>
  table(
    ["Neno", "Silabi"],
    [
      ["mama", "ma-ma"],
      ["kitabu", "ki-ta-bu"],
      ["sasa", swali ? "?" : "sa-sa"],
      ["dada", "da-da"],
      ["nyumba", "nyu-mba"],
    ],
    "Kugawanya maneno katika silabi",
  );

const maneno = makeConcept({
  slug: "k1-maneno",
  title: "Silabi na maneno mafupi",
  summary:
    "Maneno yana silabi. Jifunze kugawanya maneno mafupi na kuvitumia.",
  lesson: {
    objectives: [
      "Kueleza maana ya silabi",
      "Kugawanya maneno mafupi katika silabi",
      "Kusoma na kuandika maneno mafupi",
    ],
    explanation: [
      "Silabi ni kipande cha neno kinachosomwa kwa sauti moja. Neno mama kina silabi mbili: ma-ma. Neno kitabu kina silabi tatu: ki-ta-bu.",
      "Tunapotaka kuisoma neno, tunagawanya katika silabi. Tunarasimiza kila silabi taratibu: ki-ta-bu. Hatimaye tunaunda neno lote: kitabu.",
      "Maneno mafupi ni kama mama, baba, dada, kaka, neno, darasani. Maneno haya ni rahisi kusoma na kuandika. Tunayazungumza nyumbani na shuleni kila siku.",
      "Tumeamua kupangilia maneno katika sentensi. Kwa mfano, 'Mama anapika ugali.' Inaanza na mama, halafu anapika, halafu ugali. Hivi tunajifunza kutengeneza sentensi sahihi.",
    ],
    keyFacts: [
      { title: "Silabi", statement: "Silabi ni kipande cha neno kinachosomwa kwa sauti moja." },
      { title: "Mama", statement: "Mama ina silabi mbili: ma-ma." },
      { title: "Kitabu", statement: "Kitabu ina silabi tatu: ki-ta-bu." },
      { title: "Sentensi", statement: "Maneno yanapangwa vizuri huitengeneza sentensi." },
    ],
    workedExample: {
      problem: "Gawanya neno \"dada\" katika silabi.",
      diagram: silabiJedwali(false),
      steps: [
        "Soma neno taratibu: da-da.",
        "Sauti ya kwanza ni 'da'.",
        "Sauti ya pili ni 'da'.",
      ],
      answer: "Dada ina silabi mbili: da-da.",
    },
    commonMistakes: [
      "Kugawanya maneno vibaya, kwa mfano 'kitabu' kuwa 'kit-abu' badala ya 'ki-ta-bu'",
      "Kusahau kudumu herufi za mwanzo, kwa mfano 'dada' kuwa 'ta-da'",
      "Kuchanganya maneno kama 'baba' na 'mama'"
    ],
    realLifeLink:
      "Unaposoma uzi, miwani na vitabu, unatumia silabi na maneno mafupi kila siku.",
    diagrams: [
      silabiJedwali(false),
      passage(
        "dialogue",
        [
          "Mama: Nimekupika ugali. [Mama] [anapika] [ugali].",
          "Mtoto: Asante, [Mama]. [Ninapenda] [ugali].",
        ],
        { title: "Mazungumzo mafupi nyumbani" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Silabi",
      statement: "Silabi ni kipande cha neno kinachosomwa kwa sauti moja.",
    },
    {
      kind: "convention",
      title: "Mpangilio wa sentensi",
      statement: "Sentensi huanza na jina (nani), kisha kitenzi (anafanya nini), halafu kielezi.",
    },
  ],
  questions: [
    mc(
      "ksw1-maneno-1",
      "foundation",
      "Neno \"mama\" lina silabi ngapi?",
      ["moja", "mbili", "tatu", "nne"],
      1,
      "Mama inagawanywa ma-ma: silabi mbili.",
    ),
    tx(
      "ksw1-maneno-2",
      "foundation",
      "Gawanya neno \"dada\" katika silabi.",
      ["da-da", "da da", "dada"],
      "da-da",
      "Dada ina sauti mbili zinazofanana: da-da.",
    ),
    mc(
      "ksw1-maneno-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      ["sa", "sa-sa", "sas-a", "s-asa"],
      1,
      "Sasa ina silabi mbili zinazofanana: sa-sa.",
      silabiJedwali(true),
    ),
    mc(
      "ksw1-maneno-4",
      "standard",
      "Ni neno gani refu zaidi (ina silabi nyingi zaidi)?",
      ["mama", "baba", "kitabu", "dada"],
      2,
      "Kitabu ina silabi tatu: ki-ta-bu.",
    ),
    mc(
      "ksw1-maneno-5",
      "standard",
      "Maneno haya yamechanganywa. Sentensi sahihi ni ipi?",
      [
        "Anapika Mama ugali.",
        "Ugali Mama anapika.",
        "Mama anapika ugali.",
        "Mama ugali anapika.",
      ],
      2,
      "Sentensi huanza na jina, kisha kitenzi na mwisho kielezi.",
      sentenceSim(["Mama", "anapika", "ugali."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                           */
/* ------------------------------------------------------------------ */

export const herufiNaManeno1: StrandSeed = {
  slug: "herufi-na-maneno",
  title: "Herufi na Maneno",
  subStrands: [
    {
      slug: "herufi",
      title: "Herufi",
      description: "Herufi, vokali na herufi za mwanzo wa maneno.",
      concepts: [herufi],
    },
    {
      slug: "maneno",
      title: "Maneno",
      description: "Silabi na maneno mafupi.",
      concepts: [maneno],
    },
  ],
};
