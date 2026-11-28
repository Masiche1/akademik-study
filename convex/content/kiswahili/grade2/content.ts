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

/* KICD Kiswahili Gredi 2, kipengele: Soma na Andika.
 * Vipengele vidogo: kusoma sentensi; alama za uakifishaji. */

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
/* 1. Kusoma sentensi                                                 */
/* ------------------------------------------------------------------ */

const sentensiJedwali = (swali: boolean) =>
  table(
    ["Sentensi", "Mhusika", "Anafanya nini"],
    [
      ["Mama anapika ugali.", "Mama", "Anapika"],
      ["Baba husafiri siku ya Ijumaa.", "Baba", "Husafiri"],
      ["Wanafunzi wanasoma darasani.", "Wanafunzi", "Wanasoma"],
      ["Mbwa anakula mchuzi.", "Mbwa", swali ? "?" : "Anakula"],
    ],
    "Kuelewa sentensi",
  );

const kusomaSentensi = makeConcept({
  slug: "k2-kusoma-sentensi",
  title: "Kusoma sentensi",
  summary:
    "Jifunze kusoma sentensi, kuelewa nani anayezungumzwa na anachofanya.",
  lesson: {
    objectives: [
      "Kusoma sentensi fupi kwa usahihi",
      "Kutambua mhusika wa sentensi",
      "Kuelewa kitendo kilichomoja kwenye sentensi",
    ],
    explanation: [
      "Sentensi ni mchanganyiko wa maneno unaohusu kitu kimoja. Kwa mfano, 'Mwanafunzi anasoma kitabu.' Sentensi hii inatuambia nani (mwanafunzi) anafanya nini (anasoma) na nini (kitabu).",
      "Tusome sentensi taratibu. Angalia herufi ya kwanza, halafu silabi, halafu neno zima. Mwisho tuelewe maana yake. Sentensi 'Neno' haiingii kila mahali; sentensi ni sehemu ya maandishi.",
      "Sentensi mfupi huwa rahisi kusoma. 'Tunda linaliwa.' Hii inamaanisha mtu anawatha matunda. Tunapaswa kugawanya sentensi katika sehemu: nani, anafanya nini, na nini.",
      "Kusoma sentensi ni kama kusoma hadithi ndogo. Unapotambua mhusika na kitendo, unajua'yote yanayohusu kitendo. Tunaweza kujibu maswali rahisi kuhusu sentensi.",
    ],
    keyFacts: [
      { title: "Sentensi", statement: "Sentensi ni mchanganyiko wa maneno unaohusu kitu kimoja." },
      { title: "Mhusika", statement: "Mhusika ni mtu au kitu kinachofanya kitendo." },
      { title: "Kitendo", statement: "Kitendo ni ndiyo anayofanya, kama kusoma, kula, kucheza." },
      { title: "Kielezi", statement: "Kielezi ni mahali au kitu kinachohusiana na kitendo." },
    ],
    workedExample: {
      problem: "Tazama sentensi: \"Mbwa anakula mchuzi.\" Kwanini sentensi hii ni muhimu?",
      diagram: sentensiJedwali(false),
      steps: [
        "Mhusika ni mbwa.",
        "Kitendo ni anakula.",
        "Kielezi ni mchuzi.",
      ],
      answer: "Sentensi inatuambia mbwa anakula mchuzi.",
    },
    commonMistakes: [
      "Kusoma sentensi kwa haraka na kutoelewa maana",
      "Kuchanganya mhusika na kielezi, kwa mfano kufikiria 'mchuzi' ndiyo anayekula",
      "Kusoma herufi kwa sauti badala ya neno zima"
    ],
    realLifeLink:
      "Unaposoma vitabu, vitabu vya habari na hata mabango, unakuta sentensi kila mahali.",
    diagrams: [
      sentensiJedwali(false),
      img(LANG_IMG.library, "Mtoto anasoma kitabu maktabani", "Kusoma ni kufungua dunia ya maneno."),
      passage(
        "prose",
        [
          "Asubuhi, [Mama] huenda shambani.",
          "Alikosoma [kitabu] kilicho mezani.",
          "Hatimaye [alipika] chakula cha mchana.",
        ],
        { title: "Sentensi fupi za kusoma" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi",
      statement: "Sentensi ni mchanganyiko wa maneno unaohusu kitu kimoja na kina maana kamili.",
    },
    {
      kind: "principle",
      title: "Mpangilio wa sentensi",
      statement: "Sentensi huwa na mhusika, kitendo na kielezi (mahali au kitu).",
    },
  ],
  questions: [
    mc(
      "ksw2-sentensi-1",
      "foundation",
      "Sentensi \"Mwanafunzi anasoma kitabu.\" Inaanza na nani?",
      ["Kitabu", "Anasoma", "Mwanafunzi", "Darasani"],
      2,
      "Sentensi huanza na mhusika: mwanafunzi.",
    ),
    mc(
      "ksw2-sentensi-2",
      "foundation",
      "Sentensi \"Wanafunzi wanasoma darasani.\" Inamaanisha nini?",
      ["Wanafunzi wanacheza uwanjani", "Wanafunzi wanasoma darasani", "Wanafunzi wanakula darasani", "Wanafunzi wanalala darasani"],
      1,
      "Wanasoma ni kitendo, darasani ni mahali.",
    ),
    mc(
      "ksw2-sentensi-3",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? ni kitendo gani?",
      ["Amekula", "Anacheza", "Anakula", "Anatembea"],
      2,
      "Mbwa anakula mchuzi: kitendo ni anakula.",
      sentensiJedwali(true),
    ),
    tx(
      "ksw2-sentensi-4",
      "standard",
      "Taja mhusika wa sentensi \"Baba husafiri siku ya Ijumaa.\"",
      ["baba", "Baba"],
      "Baba",
      "Mhusika ni yule anayefanya kitendo, hapa ni baba.",
    ),
    mc(
      "ksw2-sentensi-5",
      "standard",
      "Ni sentensi ipi iliyo sahihi kisarufi (mpangilio mzuri wa maneno)?",
      [
        "Anacheza mpira Timu.",
        "Mpira Timu anacheza.",
        "Timu anacheza mpira.",
        "Timu mpira anacheza.",
      ],
      2,
      "Sentensi huanza na mhusika, kisha kitendo, halafu kielezi.",
      sentenceSim(["Timu", "anacheza", "mpira."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Alama za uakifishaji                                           */
/* ------------------------------------------------------------------ */

const alamaJedwali = (swali: boolean) =>
  table(
    ["Alama", "Kazi", "Mfano"],
    [
      ["Herufi kubwa", "Mwanzo wa sentensi", "Mama anapika."],
      ["Nukta (.)", "Mwisho wa sentensi ya kawaida", "Mimi napenda chokoleti."],
      ["Kiwango (?)", "Mwisho wa swali", swali ? "?" : "Unasoma nini?"],
      ["Alama ya mkato (,)", "Kuvunja sentensi ndefu", "Nina pendekezo, tafadhali sikiliza."],
    ],
    "Alama za uakifishaji",
  );

const alamaUakifishaji = makeConcept({
  slug: "k2-alama-za-uakifishaji",
  title: "Alama za uakifishaji",
  summary:
    "Alama za uakifishaji husaidia kusoma vizuri. Jifunze nukta, kiwango, herufi kubwa na alama ya mkato.",
  lesson: {
    objectives: [
      "Kutambua herufi kubwa mwanzoni mwa sentensi",
      "Kutumia nukta mwishoni mwa sentensi ya kawaida",
      "Kutumia kiwango mwishoni mwa swali",
      "Kutumia alama ya mkato katika sentensi ndefu",
    ],
    explanation: [
      "Alama za uakifishaji ni alama zinazosaidia msomaji kuelewa sentensi. Tunapoandika, tunapuuza alama, sentensi inaweza kuwa na maana potofu.",
      "Herufi kubwa hutumika mwanzoni mwa kila sentensi. Tunasema 'Mama anapika' lakini si 'mama anapika'. Nukta (.) huweka mwishoni mwa sentensi inayosema kitu bila kuuliza, kama vile 'Mimi napenda chokoleti.'",
      "Kiwango (?) hutumika mwishoni mwa swali. Tunapoomba mtu ajibu, tunamalizia kwa '?', kama vile 'Unasoma nini?' Alama ya mkato (,) hutumika kuvunja sentensi ndefu kwa urahisi wa kusoma.",
      "Tazama jedwali la alama na mifano yake. Ukijua alama, utaweza kuandika sentensi kwa usahihi. Ni muhimu kuhifadhi herufi kubwa na nukta kwa pamoja.",
    ],
    keyFacts: [
      { title: "Herufi kubwa", statement: "Mwanzo wa kila sentensi." },
      { title: "Nukta (.)", statement: "Mwisho wa sentensi ya kawaida." },
      { title: "Kiwango (?)", statement: "Mwisho wa swali." },
      { title: "Alama ya mkato (,)", statement: "Kuvunja sentensi ndefu." },
    ],
    workedExample: {
      problem: "Kamilisha sentensi kwa alama sahihi: \"___ unasoma kitabu ___\"",
      diagram: alamaJedwali(false),
      steps: [
        "Sentensi huanza na herufi kubwa: U.",
        "Hii si swali, kwa hiyo tunatumia nukta.",
        "Sentensi kamili ni 'Unasoma kitabu?' au 'Unasoma kitabu.'",
      ],
      answer: "Unasoma kitabu? au Unasoma kitabu.",
    },
    commonMistakes: [
      "Kuandika sentensi bila nukta mwishoni",
      "Kutumia nukta mwishoni mwa swali badala ya kiwango",
      "Kusahau herufi kubwa mwanzoni mwa sentensi",
      "Kuchanganya alama ya mkato na nukta"
    ],
    realLifeLink:
      "Unaposoma vitabu na barua, alama za uakifishaji hukusaidia kuelewa maneno na hisia za mwandishi.",
    diagrams: [
      alamaJedwali(false),
      passage(
        "dialogue",
        [
          "Mwalimu: [Habari] [mwanafunzi].",
          "Mwanafunzi: [Habari] [mwalimu]. [Unasoma] [nini] [leo] [?]",
          "Mwalimu: [Tunasoma] [hadithi] [nzuri].",
        ],
        { title: "Mazungumzo yenye alama sahihi" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Herufi kubwa",
      statement: "Herufi ya kwanza ya sentensi ni kubwa.",
    },
    {
      kind: "convention",
      title: "Mwisho wa sentensi",
      statement: "Sentensi ya kawaida huisha kwa nukta (.). Swali huisha kwa kiwango (?).",
    },
    {
      kind: "convention",
      title: "Alama ya mkato",
      statement: "Alama ya mkato (,) hutenganisha sehemu za sentensi ndefu.",
    },
  ],
  questions: [
    mc(
      "ksw2-alama-1",
      "foundation",
      "Ni alama gani huweka mwishoni mwa swali?",
      ["Nukta (.)", "Kiwango (?)", "Alama ya mkato (,)", "Alama ya hisi (!)"],
      1,
      "Swali huisha kwa kiwango (?).",
    ),
    mc(
      "ksw2-alama-2",
      "foundation",
      "Herufi kubwa hutumika wapi?",
      ["Mwishoni mwa sentensi", "Mwanzo wa kila sentensi", "Katikati ya sentensi", "Haitumiki"],
      1,
      "Herufi kubwa huanza sentensi.",
    ),
    tx(
      "ksw2-alama-3",
      "standard",
      "Andika sentensi \"unattembea wapi leo\" kwa herufi kubwa na alama sahihi ya mwisho.",
      ["Unatembea wapi leo?", "unatembea wapi leo?"],
      "Unatembea wapi leo?",
      "Hii ni swali, kwa hiyo mwishoni ni '?'.",
    ),
    mc(
      "ksw2-alama-4",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? ni alama gani inafaa?",
      ["Nukta (.)", "Kiwango (?)", "Alama ya mkato (,)", "Alama ya alama"],
      1,
      "Sentensi hii ni swali, kwa hiyo inahitaji '?'.",
      alamaJedwali(true),
    ),
    mc(
      "ksw2-alama-5",
      "standard",
      "Ni sentensi ipi imeandikwa kwa alama sahihi za uakifishaji?",
      [
        "mama anapika ugali",
        "Mama anapika ugali?",
        "Mama anapika ugali.",
        "mama anapika ugali.",
      ],
      2,
      "Herufi kubwa mwanzoni na nukta mwishoni kwa sentensi ya kawaida.",
      alamaJedwali(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                           */
/* ------------------------------------------------------------------ */

export const somaNaAndika2: StrandSeed = {
  slug: "soma-na-andika",
  title: "Soma na Andika",
  subStrands: [
    {
      slug: "kusoma",
      title: "Kusoma",
      description: "Kusoma sentensi na kuelewa maana yake.",
      concepts: [kusomaSentensi],
    },
    {
      slug: "kuandika",
      title: "Kuandika",
      description: "Alama za uakifishaji katika kuandika sentensi.",
      concepts: [alamaUakifishaji],
    },
  ],
};
