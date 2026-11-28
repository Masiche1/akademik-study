import {
  bq,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 1, kipengele: Kusoma, Kuandika na Kuzungumza.
 * Vipengele vidogo: silabi za maneno; maneno na herufi; sentensi rahisi;
 * kusikiliza hadithi; maswali na majibu.
 * Question keys are prefixed "k1b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const silabiTable = (swali: boolean) =>
  table(
    ["Neno", "Silabi"],
    [
      ["mama", "ma-ma"],
      ["kitabu", "ki-ta-bu"],
      ["dada", "da-da"],
      ["nyumba", swali ? "?" : "nyu-mba"],
      ["somo", "so-mo"],
    ],
    "Kugawanya maneno katika silabi",
  );

const herufiManenoTable = table(
  ["Neno", "Herufi ya kwanza", "Herufi ya mwisho"],
  [
    ["mama", "m", "a"],
    ["kitabu", "k", "u"],
    ["baba", "b", "a"],
    ["sukari", "s", "i"],
  ],
  "Herufi za mwanzo na mwisho za maneno",
);

const sentensiTable = table(
  ["Sentensi", "Aina"],
  [
    ["Mama anapika ugali.", "Sentensi"],
    ["kitabu", "Si sentensi"],
    ["Mwalimu anaandika ubao.", "Sentensi"],
    ["anapika", "Si sentensi"],
  ],
  "Sentensi na maneno yasiyo sentensi",
);

const swaliTable = table(
  ["Swali", "Jibu linachoulizwa"],
  [
    ["Nini?", "Kitu"],
    ["Nani?", "Mtu"],
    ["Wapi?", "Mahali"],
    ["Lini?", "Wakati"],
  ],
  "Maswali ya msingi na majibu yake",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Silabi na Maneno                                      */
/* ------------------------------------------------------------------ */

/* --- Concept 1: Silabi --- */

const silabi = makeConcept({
  slug: "silabi",
  title: "Silabi za Maneno",
  summary:
    "Silabi ni kipande cha neno kinachosomwa kwa sauti moja. Jifunze kugawanya na kuunganisha maneno katika silabi.",
  lesson: {
    objectives: [
      "Kueleza maana ya silabi",
      "Kugawanya maneno katika silabi",
      "Kuunganisha silabi kutengeneza maneno",
    ],
    explanation: [
      "Silabi ni kipande cha neno kinachosomwa kwa sauti moja. Neno mama kina silabi mbili: ma-ma. Neno kitabu kina silabi tatu: ki-ta-bu.",
      "Tunapotaka kusoma neno, tunagawanya katika silabi. Tunarasimiza kila silabi taratibu: ki-ta-bu. Hatimaye tunaunda neno lote: kitabu.",
      "Baadhi ya maneno yana silabi moja tu, kama pua. Maneno mengine yana silabi mbili kama dada na somo, au tatu kama kitabu, au nne kama darasani.",
      "Tunapoandika silabi, tunaziunganisha kwa dash (-) au nafasi. Hivi tunafundisha maneno mapya kwa urahisi, kama nyu-mba na sa-ma-ki.",
    ],
    keyFacts: [
      { title: "Silabi", statement: "Silabi ni kipande cha neno kinachosomwa kwa sauti moja." },
      { title: "Mama", statement: "Mama ina silabi mbili: ma-ma." },
      { title: "Kitabu", statement: "Kitabu ina silabi tatu: ki-ta-bu." },
      { title: "Darasani", statement: "Darasani ina silabi nne: da-ra-sa-ni." },
    ],
    workedExample: {
      problem: "Gawanya neno 'nyumba' katika silabi.",
      diagram: silabiTable(true),
      steps: [
        "Soma neno taratibu: nyu-mba.",
        "Sauti ya kwanza ni 'nyu'.",
        "Sauti ya pili ni 'mba'.",
      ],
      answer: "Nyumba ina silabi mbili: nyu-mba.",
    },
    commonMistakes: [
      "Kugawanya maneno vibaya, kwa mfano 'kitabu' kuwa 'kit-abu' badala ya 'ki-ta-bu'",
      "Kusahau kuunganisha herufi za mwanzo kama 'ny' katika nyu-mba",
      "Kuchanganya idadi ya silabi na idadi ya herufi",
    ],
    realLifeLink:
      "Unaposoma vitabu na uzi, utatumia silabi kutambua maneno mapya.",
    diagrams: [
      silabiTable(false),
      img(LANG_IMG.readingTree, "Mtoto anasoma kitabu", "Silabi husaidia kusoma maneno."),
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
      title: "Kuunganisha silabi",
      statement: "Silabi zinapojiunga zinaunda neno, k.m. ki + ta + bu = kitabu.",
    },
  ],
  questions: [
    q1(
      "k1b-silabi-01",
      "foundation",
      "Silabi ni?",
      mcq(
        [
          "Kipande cha neno kinachosomwa kwa sauti moja",
          "Neno zima",
          "Herufi moja",
          "Sentensi nzima",
        ],
        0,
      ),
      "Kipande cha neno kinachosomwa kwa sauti moja",
      ["Silabi ni kipande cha neno kinachosomwa kwa sauti moja.", "K.m. mama = ma-ma."],
    ),
    q1(
      "k1b-silabi-02",
      "foundation",
      "Neno 'sasa' lina silabi ngapi?",
      mcq(["moja", "mbili", "tatu", "nne"], 1),
      "Mbili",
      ["Sasa inagawanywa sa-sa: silabi mbili.", "Sauti mbili zinazofanana."],
    ),
    q1(
      "k1b-silabi-03",
      "foundation",
      "Neno 'mama' lina silabi ngapi?",
      mcq(["moja", "mbili", "tatu", "nne"], 1),
      "Mbili",
      ["Mama inagawanywa ma-ma: silabi mbili.", "Sauti mbili zinazofanana."],
    ),
    q1(
      "k1b-silabi-04",
      "foundation",
      "Neno 'kitabu' lina silabi ngapi?",
      mcq(["moja", "mbili", "tatu", "nne"], 2),
      "Tatu",
      ["Kitabu inagawanywa ki-ta-bu: silabi tatu.", "Sauti tatu."],
    ),
    q1(
      "k1b-silabi-05",
      "foundation",
      "Gawanya neno 'baba' katika silabi.",
      text(["ba-ba", "ba ba"]),
      "ba-ba",
      ["Baba inagawanywa ba-ba.", "Silabi mbili zinazofanana."],
    ),
    q1(
      "k1b-silabi-06",
      "foundation",
      "Gawanya neno 'dada' katika silabi.",
      text(["da-da", "da da"]),
      "da-da",
      ["Dada inagawanywa da-da.", "Silabi mbili zinazofanana."],
    ),
    q1(
      "k1b-silabi-07",
      "foundation",
      "Gawanya neno 'nyumba' katika silabi.",
      text(["nyu-mba", "nyu mba"]),
      "nyu-mba",
      ["Nyumba inagawanywa nyu-mba.", "Ny ni herufi moja."],
    ),
    q1(
      "k1b-silabi-08",
      "foundation",
      "Ni neno gani lina silabi moja tu?",
      mcq(
        ["mama", "buku", "pua", "dada"],
        2,
      ),
      "Pua",
      ["Pua ina silabi moja.", "Mama, buku na dada zina silabi mbili."],
    ),
    q1(
      "k1b-silabi-09",
      "foundation",
      "Silabi ya kwanza ya neno 'kitabu' ni?",
      text(["ki"]),
      "Ki",
      ["Kitabu inagawanywa ki-ta-bu.", "Silabi ya kwanza ni ki."],
    ),
    q1(
      "k1b-silabi-10",
      "foundation",
      "Silabi ya mwisho ya neno 'dada' ni?",
      text(["da"]),
      "Da",
      ["Dada inagawanywa da-da.", "Silabi ya mwisho ni da."],
    ),
    q1(
      "k1b-silabi-11",
      "standard",
      "Gawanya neno 'somo' katika silabi.",
      text(["so-mo", "so mo"]),
      "so-mo",
      ["Somo inagawanywa so-mo.", "Sauti mbili tofauti."],
      silabiTable(false),
    ),
    q1(
      "k1b-silabi-12",
      "standard",
      "Gawanya neno 'mtoto' katika silabi.",
      text(["m-to-to", "m to to"]),
      "m-to-to",
      ["Mtoto inagawanywa m-to-to: silabi tatu.", "Herufi ya kwanza ni m."],
    ),
    q1(
      "k1b-silabi-13",
      "standard",
      "Neno 'darasani' lina silabi ngapi?",
      mcq(["mbili", "tatu", "nne", "tano"], 2),
      "Nne",
      ["Darasani inagawanywa da-ra-sa-ni: silabi nne.", "Sauti nne."],
    ),
    q1(
      "k1b-silabi-14",
      "standard",
      "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      mcq(["nyu", "nyu-mba", "mba", "nyu-m"], 1),
      "nyu-mba",
      ["Nyumba inagawanywa nyu-mba.", "Silabi mbili."],
      silabiTable(true),
    ),
    q1(
      "k1b-silabi-15",
      "standard",
      "Unganisha silabi 'ba' na 'ba' unapata neno gani?",
      mcq(["baba", "mama", "dada", "aba"], 0),
      "baba",
      ["ba + ba = baba.", "Silabi zinapojiunga zinaunda neno."],
    ),
    q1(
      "k1b-silabi-16",
      "standard",
      "Unganisha silabi 'ki', 'ta' na 'bu' unapata neno gani?",
      mcq(["kitu", "kibabu", "kitabu", "kati"], 2),
      "kitabu",
      ["ki + ta + bu = kitabu.", "Tatu silabi zinaunda kitabu."],
    ),
    q1(
      "k1b-silabi-17",
      "standard",
      "Ni sentensi sahihi kuhusu 'mama'?",
      mcq(
        [
          "Mama ina silabi mbili.",
          "Mama ina silabi moja.",
          "Mama ina silabi nne.",
          "Mama ina silabi tatu.",
        ],
        0,
      ),
      "Mama ina silabi mbili.",
      ["Mama inagawanywa ma-ma: silabi mbili.", "Sentensi nyingine si sahihi."],
    ),
    q1(
      "k1b-silabi-18",
      "standard",
      "Unganisha silabi 'sa', 'ma' na 'ki' unapata neno gani?",
      mcq(["samaki", "sami", "saki", "sama"], 0),
      "samaki",
      ["sa + ma + ki = samaki.", "Neno lenye silabi tatu."],
    ),
    q1(
      "k1b-silabi-19",
      "standard",
      "Ni neno gani lina silabi nyingi zaidi?",
      mcq(["mama", "baba", "kitabu", "sasa"], 2),
      "kitabu",
      ["Kitabu ina silabi tatu; mama, baba na sasa zina mbili.", "Kitabu = ki-ta-bu."],
    ),
    q1(
      "k1b-silabi-20",
      "standard",
      "Silabi ya kwanza ya neno 'samaki' ni?",
      text(["sa"]),
      "Sa",
      ["Samaki inagawanywa sa-ma-ki.", "Silabi ya kwanza ni sa."],
    ),
    bq({
      key: "k1b-silabi-21",
      difficulty: "advanced",
      prompt: "Gawanya neno 'nyumba' katika silabi na uandike sentensi inayoonyesha idadi yake.",
      answer: text(["nyu-mba", "nyu mba"]),
      finalAnswer: "nyu-mba (silabi mbili)",
      steps: [
        ["Gawanya neno: nyu-mba.", "Silabi mbili: nyu na mba.", "M1"],
        ["Andika sentensi: Nyumba ina silabi mbili.", "Taja idadi ya silabi.", "A1"],
      ],
      notes: ["Sawili: nyu-mba", "Inakubaliwa 'nyu mba' bila dash."],
    }),
    q1(
      "k1b-silabi-22",
      "advanced",
      "Ni maneno gani haya yana silabi tatu?",
      mcq(
        ["mama na baba",
         "kitabu na samaki",
         "dada na sasa",
         "mama na dada"],
        1,
      ),
      "kitabu na samaki",
      ["Kitabu (ki-ta-bu) na samaki (sa-ma-ki) zina silabi tatu.", "Maneno mengine yana mbili."],
    ),
    q1(
      "k1b-silabi-23",
      "advanced",
      "Ni sentensi sahihi kuhusu 'darasani'?",
      mcq(
        [
          "Darasani ina silabi tatu.",
          "Darasani ina silabi nne.",
          "Darasani ina silabi mbili.",
          "Darasani ina silabi moja.",
        ],
        1,
      ),
      "Darasani ina silabi nne.",
      ["Darasani inagawanywa da-ra-sa-ni: silabi nne.", "Hiyo ndiyo sentensi sahihi."],
    ),
    q1(
      "k1b-silabi-24",
      "advanced",
      "Unganisha 'ki', 'ti' na 'bu' — ni sentensi gani sahihi?",
      mcq(
        [
          "kitabu",
          "kiti",
          "kibabu",
          "kitu",
        ],
        0,
      ),
      "kitabu",
      ["ki + ti + bu = kitabu.", "Neno lenye silabi tatu."],
    ),
  ],
});

/* --- Concept 2: Maneno na Herufi --- */

const maneno = makeConcept({
  slug: "maneno",
  title: "Maneno na Herufi",
  summary:
    "Maneno yana herufi. Jifunze herufi ya kwanza, ya mwisho na idadi ya herufi za maneno.",
  lesson: {
    objectives: [
      "Kutambua herufi ya kwanza na ya mwisho ya neno",
      "Kugawanya herufi kuwa vokali na konsonanti",
      "Kuhesabu idadi ya herufi za neno",
    ],
    explanation: [
      "Kila neno lina herufi zake. Herufi ya kwanza ni herufi inayokuja kwanza, kama m katika mama. Herufi ya mwisho ni herufi inayomalizia neno, kama a katika mama.",
      "Herufi za mwanzo husaidia kutambua neno. Mama na baba ni maneno ya familia yanayoanza na herufi tofauti. Kiti na kitabu vyote vinaanza na herufi k.",
      "Idadi ya herufi hutofautiana na idadi ya silabi. Neno mama lina herufi nne (m-a-m-a) lakini silabi mbili (ma-ma). Neno sukari lina herufi sita.",
      "Herufi za ndani ni herufi zinazokaa katikati ya neno, si ya kwanza wala ya mwisho. Katika kitabu, herufi ya tatu ni t.",
    ],
    keyFacts: [
      { title: "Herufi ya kwanza", statement: "Herufi ya kwanza ni herufi inayokuja kwanza kwenye neno." },
      { title: "Herufi ya mwisho", statement: "Herufi ya mwisho ni herufi inayomalizia neno." },
      { title: "Mama", statement: "Mama ina herufi nne: m-a-m-a." },
      { title: "Sukari", statement: "Sukari ina herufi sita: s-u-k-a-r-i." },
    ],
    workedExample: {
      problem: "Tazama neno 'kitabu'. Ni herufi gani inaanza na kumalizia neno hilo?",
      diagram: herufiManenoTable,
      steps: [
        "Andika neno taratibu: k-i-t-a-b-u.",
        "Herufi ya kwanza ni k.",
        "Herufi ya mwisho ni u.",
      ],
      answer: "Kitabu linaanza na k na kumalizia na u.",
    },
    commonMistakes: [
      "Kuchanganya herufi ya kwanza na ya mwisho",
      "Kuhesabu herufi vibaya, kwa mfano 'kitabu' kuwa herufi tano",
      "Kutokuona herufi za ndani kama t na a katika kitabu",
    ],
    realLifeLink:
      "Unapotaka kujua jina lako lina herufi ngapi au linaanza na herufi gani, unahesabu herufi za neno lako.",
    diagrams: [herufiManenoTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Herufi ya kwanza",
      statement: "Herufi ya kwanza ni herufi inayokuja kwanza kwenye neno.",
    },
    {
      kind: "definition",
      title: "Herufi ya mwisho",
      statement: "Herufi ya mwisho ni herufi inayomalizia neno.",
    },
    {
      kind: "convention",
      title: "Herufi za ndani",
      statement: "Herufi za ndani ni herufi zinazokaa katikati ya neno, si ya kwanza wala ya mwisho.",
    },
  ],
  questions: [
    q1(
      "k1b-maneno-01",
      "foundation",
      "Herufi ya kwanza ya neno 'mama' ni?",
      mcq(["a", "m", "p", "t"], 1),
      "m",
      ["Mama inaanza na herufi m.", "Herufi ya kwanza ni herufi ya mwanzo."],
    ),
    q1(
      "k1b-maneno-02",
      "foundation",
      "Herufi ya mwisho ya neno 'mama' ni?",
      mcq(["m", "a", "p", "t"], 1),
      "a",
      ["Mama inamalizia na herufi a.", "Herufi ya mwisho ni herufi ya mwisho."],
    ),
    q1(
      "k1b-maneno-03",
      "foundation",
      "Herufi ya kwanza ya neno 'kitabu' ni?",
      mcq(["i", "t", "k", "u"], 2),
      "k",
      ["Kitabu inaanza na herufi k.", "Herufi ya kwanza ni k."],
    ),
    q1(
      "k1b-maneno-04",
      "foundation",
      "Herufi ya mwisho ya neno 'kitabu' ni?",
      mcq(["k", "i", "a", "u"], 3),
      "u",
      ["Kitabu inamalizia na herufi u.", "Herufi ya mwisho ni u."],
    ),
    q1(
      "k1b-maneno-05",
      "foundation",
      "Herufi ya kwanza ya neno 'baba' ni?",
      mcq(["a", "b", "p", "t"], 1),
      "b",
      ["Baba inaanza na herufi b.", "Herufi ya kwanza ni b."],
    ),
    q1(
      "k1b-maneno-06",
      "foundation",
      "Idadi ya herufi za neno 'mama' ni?",
      mcq(["mbili", "tatu", "nne", "tano"], 2),
      "Nne",
      ["Mama = m-a-m-a: herufi nne.", "Hesabu herufi moja moja."],
    ),
    q1(
      "k1b-maneno-07",
      "foundation",
      "Idadi ya herufi za neno 'sasa' ni?",
      mcq(["mbili", "tatu", "nne", "tano"], 2),
      "Nne",
      ["Sasa = s-a-s-a: herufi nne.", "Hesabu herufi moja moja."],
    ),
    q1(
      "k1b-maneno-08",
      "foundation",
      "Andika herufi ya kwanza ya neno 'dada'.",
      text(["d"]),
      "d",
      ["Dada inaanza na herufi d.", "Herufi ya kwanza ni d."],
    ),
    q1(
      "k1b-maneno-09",
      "foundation",
      "Herufi ya mwisho ya neno 'kiti' ni?",
      mcq(["k", "i", "t", "a"], 1),
      "i",
      ["Kiti inamalizia na herufi i.", "Herufi ya mwisho ni i."],
    ),
    q1(
      "k1b-maneno-10",
      "foundation",
      "Herufi ya kwanza ya neno 'sukari' ni?",
      mcq(["u", "k", "s", "i"], 2),
      "s",
      ["Sukari inaanza na herufi s.", "Herufi ya kwanza ni s."],
    ),
    q1(
      "k1b-maneno-11",
      "standard",
      "Herufi ya tatu ya neno 'kitabu' ni?",
      mcq(["i", "k", "t", "a"], 2),
      "t",
      ["Kitabu = k-i-t-a-b-u: herufi ya tatu ni t.", "Hesabu taratibu."],
      herufiManenoTable,
    ),
    q1(
      "k1b-maneno-12",
      "standard",
      "Herufi ya mwisho ya neno 'sukari' ni?",
      mcq(["s", "u", "a", "i"], 3),
      "i",
      ["Sukari inamalizia na herufi i.", "Herufi ya mwisho ni i."],
    ),
    q1(
      "k1b-maneno-13",
      "standard",
      "Idadi ya herufi za neno 'kitabu' ni?",
      mcq(["tano", "sita", "nne", "saba"], 1),
      "Sita",
      ["Kitabu = k-i-t-a-b-u: herufi sita.", "Silabi ni tatu lakini herufi ni sita."],
    ),
    q1(
      "k1b-maneno-14",
      "standard",
      "Ni neno gani linaanza na herufi 'k'?",
      mcq(["mama", "kiti", "baba", "dada"], 1),
      "kiti",
      ["Kiti inaanza na k.", "Mama, baba na dada zinaanza na m, b, d."],
    ),
    q1(
      "k1b-maneno-15",
      "standard",
      "Ni neno gani linamalizia na herufi 'a'?",
      mcq(["kiti", "kitabu", "sukari", "mama"], 3),
      "mama",
      ["Mama inamalizia na a.", "Kiti inaishia i, kitabu u, sukari i."],
    ),
    q1(
      "k1b-maneno-16",
      "standard",
      "Herufi ya pili ya neno 'mama' ni?",
      mcq(["m", "a", "p", "t"], 1),
      "a",
      ["Mama = m-a-m-a: herufi ya pili ni a.", "Hesabu taratibu."],
    ),
    q1(
      "k1b-maneno-17",
      "standard",
      "Herufi ya kwanza na ya mwisho za neno 'kiti' ni?",
      mcq(
        [
          "k na i",
          "k na k",
          "i na k",
          "t na i",
        ],
        0,
      ),
      "k na i",
      ["Kiti = k-i-t-i: inaanza k na kumalizia i.", "Herufi ya kwanza na ya mwisho."],
    ),
    q1(
      "k1b-maneno-18",
      "standard",
      "Ni neno gani lina herufi zaidi?",
      mcq(
        ["mama", "baba", "kiti", "sukari"],
        3,
      ),
      "sukari",
      ["Sukari = s-u-k-a-r-i: herufi sita.", "Maneno mengine yana herufi nne."],
    ),
    q1(
      "k1b-maneno-19",
      "standard",
      "Ni neno gani linaanza na herufi 'ny'?",
      mcq(["nyumba", "kiti", "mama", "baba"], 0),
      "nyumba",
      ["Nyumba inaanza na ny.", "Ny ni herufi moja."],
    ),
    q1(
      "k1b-maneno-20",
      "standard",
      "Herufi ya tatu ya neno 'sukari' ni?",
      mcq(["s", "u", "k", "a"], 2),
      "k",
      ["Sukari = s-u-k-a-r-i: herufi ya tatu ni k.", "Hesabu taratibu."],
    ),
    bq({
      key: "k1b-maneno-21",
      difficulty: "advanced",
      prompt: "Andika neno moja linaloanza na herufi 'b'.",
      answer: text(["baba", "buku"]),
      finalAnswer: "e.g. baba",
      steps: [
        ["Maneno yanayoanza na b ni baba, buku, baba.", "Taja moja.", "B1"],
        ["Andika neno sahihi linaloanza na b.", "Neno moja inatosha.", "A1"],
      ],
      notes: ["Baba, buku, baba, bubu", "Hakuna herufi nyingine inayokubaliwa."],
    }),
    q1(
      "k1b-maneno-22",
      "advanced",
      "Ni sentensi sahihi kuhusu 'sukari'?",
      mcq(
        [
          "Sukari ina herufi nne.",
          "Sukari ina herufi sita.",
          "Sukari ina herufi tano.",
          "Sukari ina herufi tatu.",
        ],
        1,
      ),
      "Sukari ina herufi sita.",
      ["Sukari = s-u-k-a-r-i: herufi sita.", "Hiyo ndiyo sentensi sahihi."],
    ),
    q1(
      "k1b-maneno-23",
      "advanced",
      "Ni neno gani linaanza na 'ng'?",
      mcq(["ng'ombe", "nyumba", "mama", "kiti"], 0),
      "ng'ombe",
      ["Ng'ombe inaanza na ng.", "Ng ni herufi moja."],
    ),
    q1(
      "k1b-maneno-24",
      "advanced",
      "Ni neno gani linamalizia na herufi 'u'?",
      mcq(["mama", "dada", "kitabu", "kiti"], 2),
      "kitabu",
      ["Kitabu inamalizia na u.", "Mama na dada zinaishia a, kiti na i."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Sentensi                                              */
/* ------------------------------------------------------------------ */

/* --- Concept 3: Sentensi Rahisi --- */

const sentensi = makeConcept({
  slug: "sentensi",
  title: "Sentensi Rahisi",
  summary:
    "Sentensi ni maneno yaliyopangwa vizuri yanayotoa maana. Jifunze kutengeneza na kusoma sentensi.",
  lesson: {
    objectives: [
      "Kueleza maana ya sentensi",
      "Kutengeneza sentensi sahihi",
      "Kutambua alama ya mwisho ya sentensi",
    ],
    explanation: [
      "Sentensi ni maneno yaliyopangwa vizuri yanayotoa maana. Sentensi huanza na herufi kubwa na kumalizia na alama ya mkato.",
      "Sentensi sahihi ina mpangilio sahihi. 'Mama anapika ugali.' ni sentensi. 'Anapika ugali mama.' si sentensi sahihi kwa sababu maneno hayajapangwa vizuri.",
      "Maneno yasiyo sentensi ni kama 'kitabu', 'anapika' na 'ugali'. Haya ni maneno tu, hayatoi maana kamili bila maneno mengine.",
      "Tunapotunga sentensi, tunaweka jina la mtu au kitu, kisha kitendo, halafu kitu kingine. 'Mwanafunzi anasoma kitabu.' inamaanisha mwanafunzi anafanya kitendo cha kusoma.",
    ],
    keyFacts: [
      { title: "Sentensi", statement: "Sentensi ni maneno yaliyopangwa vizuri yanayotoa maana." },
      { title: "Herufi kubwa", statement: "Sentensi huanza na herufi kubwa." },
      { title: "Alama ya mkato", statement: "Sentensi huisha na alama ya mkato (. )." },
      { title: "Mpangilio", statement: "Sentensi: jina, kitendo, kitu." },
    ],
    workedExample: {
      problem: "Pangilia maneno haya kutengeneza sentensi: 'anapika ugali mama'.",
      diagram: sentensiTable,
      steps: [
        "Tambua jina la mtu: mama.",
        "Tambua kitendo: anapika.",
        "Pangilia: Mama anapika ugali.",
      ],
      answer: "Mama anapika ugali.",
    },
    commonMistakes: [
      "Kusahau herufi kubwa mwanzoni mwa sentensi",
      "Kusahau alama ya mkato mwishoni",
      "Kuchanganya sentensi na maneno yasiyo sentensi",
    ],
    realLifeLink:
      "Unapoandika barua au hadithi, unatumia sentensi ili maelezo yaelewe.",
    diagrams: [sentensiTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi",
      statement: "Sentensi ni maneno yaliyopangwa vizuri yanayotoa maana.",
    },
    {
      kind: "convention",
      title: "Sura ya sentensi",
      statement: "Sentensi huanza na herufi kubwa na kumalizia na alama ya mkato.",
    },
  ],
  questions: [
    q1(
      "k1b-sentensi-01",
      "foundation",
      "Sentensi ni?",
      mcq(
        [
          "Maneno yaliyopangwa vizuri yanayotoa maana",
          "Neno moja",
          "Herufi moja",
          "Silabi moja",
        ],
        0,
      ),
      "Maneno yaliyopangwa vizuri yanayotoa maana",
      ["Sentensi ni maneno yaliyopangwa vizuri yanayotoa maana.", "K.m. Mama anapika ugali."],
    ),
    q1(
      "k1b-sentensi-02",
      "foundation",
      "Sentensi huanza kwa herufi?",
      mcq(["ndogo", "kubwa", "ya kwanza", "ya mwisho"], 1),
      "kubwa",
      ["Sentensi huanza na herufi kubwa.", "Hiyo ni sura ya sentensi."],
    ),
    q1(
      "k1b-sentensi-03",
      "foundation",
      "Sentensi huisha kwa alama gani?",
      mcq(["koma", "uliza", "nukta", "mkato"], 2),
      "mkato",
      ["Sentensi huisha na alama ya mkato.", "Alama ni nukta."],
    ),
    q1(
      "k1b-sentensi-04",
      "foundation",
      "Ni sentensi sahihi?",
      mcq(
        [
          "Mama anapika ugali.",
          "anapika ugali mama",
          "ugali anapika mama",
          "mama ugali anapika",
        ],
        0,
      ),
      "Mama anapika ugali.",
      ["Sentensi sahihi ni Mama anapika ugali.", "Maneno yamepangwa vizuri."],
    ),
    q1(
      "k1b-sentensi-05",
      "foundation",
      "Ni sentensi sahihi?",
      mcq(
        [
          "kitabu",
          "anapika",
          "Mwanafunzi anasoma kitabu.",
          "ugali",
        ],
        2,
      ),
      "Mwanafunzi anasoma kitabu.",
      ["Mwanafunzi anasoma kitabu ni sentensi.", "Maneno mengine hayatoi maana kamili."],
    ),
    q1(
      "k1b-sentensi-06",
      "foundation",
      "'kitabu' ni sentensi?",
      mcq(["Ndiyo", "Hapana"], 1),
      "Hapana",
      ["Kitabu ni neno moja, si sentensi.", "Sentensi inahitaji maneno mengi."],
    ),
    q1(
      "k1b-sentensi-07",
      "foundation",
      "Neno gani linaanza sentensi?",
      mcq(["kitabu", "anapika", "Mama", "ugali"], 2),
      "Mama",
      ["Sentensi huanza na jina la mtu au kitu.", "Mama ni jina."],
    ),
    q1(
      "k1b-sentensi-08",
      "foundation",
      "Andika alama ya mwisho ya sentensi.",
      text([".", "mkato"]),
      ".",
      ["Alama ya mkato ni nukta.", "Inahitajika mwishoni mwa sentensi."],
    ),
    q1(
      "k1b-sentensi-09",
      "foundation",
      "Ni sentensi sahihi?",
      mcq(
        [
          "Mwalimu anaandika ubao.",
          "ubao anaandika mwalimu",
          "anaandika ubao mwalimu",
          "mwalimu ubao anaandika",
        ],
        0,
      ),
      "Mwalimu anaandika ubao.",
      ["Sentensi sahihi ni Mwalimu anaandika ubao.", "Mwalimu ni jina, anaandika ni kitendo, ubao ni kitu."],
    ),
    q1(
      "k1b-sentensi-10",
      "foundation",
      "Ni sentensi sahihi?",
      mcq(
        [
          "baba analala kitandani",
          "Baba analala kitandani.",
          "kitandani analala baba",
          "baba kitandani analala",
        ],
        1,
      ),
      "Baba analala kitandani.",
      ["Sentensi sahihi ni Baba analala kitandani.", "Herufi kubwa mwanzoni na mkato mwishoni."],
    ),
    q1(
      "k1b-sentensi-11",
      "standard",
      "Pangilia maneno haya kutengeneza sentensi: 'anasoma kitabu mwanafunzi'.",
      mcq(
        [
          "Mwanafunzi anasoma kitabu.",
          "Kitabu anasoma mwanafunzi.",
          "Anasoma kitabu mwanafunzi.",
          "Mwanafunzi kitabu anasoma.",
        ],
        0,
      ),
      "Mwanafunzi anasoma kitabu.",
      ["Mwanafunzi = jina, anasoma = kitendo, kitabu = kitu.", "Mpangilio sahihi."],
      sentenceSim(["Mwanafunzi", "anasoma", "kitabu."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k1b-sentensi-12",
      "standard",
      "Ni sentensi sahihi?",
      mcq(
        [
          "Dada anapika wali.",
          "anapika wali dada",
          "wali anapika dada",
          "dada wali anapika",
        ],
        0,
      ),
      "Dada anapika wali.",
      ["Dada anapika wali ni sentensi sahihi.", "Maneno yamepangwa vizuri."],
    ),
    q1(
      "k1b-sentensi-13",
      "standard",
      "'Mama anapika ugali.' inamaanisha nini?",
      mcq(
        [
          "Mama anasoma kitabu",
          "Mama anapika ugali",
          "Mama analala kitandani",
          "Mama ananunua mtindi",
        ],
        1,
      ),
      "Mama anapika ugali",
      ["Anapika inamaanisha kupika.", "Ugali ni kitu kinachopikwa."],
    ),
    q1(
      "k1b-sentensi-14",
      "standard",
      "Sentensi 'kaka analala kitandani' inakosa nini?",
      mcq(
        [
          "Herufi kubwa mwanzoni",
          "Alama ya mkato mwishoni",
          "Herufi kubwa na alama ya mkato",
          "Hakuna tatizo",
        ],
        2,
      ),
      "Herufi kubwa na alama ya mkato",
      ["Sentensi inahitaji herufi kubwa mwanzoni na mkato mwishoni.","Kaka analala kitandani. ni sahihi."],
    ),
    q1(
      "k1b-sentensi-15",
      "standard",
      "Ni sentensi sahihi kuhusu shuleni?",
      mcq(
        [
          "Mwalimu anasoma kitabu.",
          "Mwanafunzi anaandika ubao.",
          "Mwalimu anaandika ubao.",
          "Darasa analala kitandani.",
        ],
        2,
      ),
      "Mwalimu anaandika ubao.",
      ["Mwalimu anaandika ubao ni sentensi sahihi shuleni.","Mwalimu huandika ubao."],
    ),
    q1(
      "k1b-sentensi-16",
      "standard",
      "Sentensi 'tunapenda familia yetu' inakosa nini?",
      mcq(
        [
          "Herufi kubwa mwanzoni",
          "Alama ya mkato mwishoni",
          "Herufi kubwa na alama ya mkato",
          "Hakuna tatizo",
        ],
        2,
      ),
      "Herufi kubwa na alama ya mkato",
      ["Tunapenda familia yetu. inahitaji herufi kubwa na mkato.","Sentensi sahihi."],
    ),
    q1(
      "k1b-sentensi-17",
      "standard",
      "Ni sentensi sahihi?",
      mcq(
        [
          "Anapika ugali mama.",
          "Ugali anapika mama.",
          "Mama anapika ugali.",
          "Mama ugali anapika.",
        ],
        2,
      ),
      "Mama anapika ugali.",
      ["Sentensi sahihi ni Mama anapika ugali.","Jina, kitendo, kitu."],
    ),
    q1(
      "k1b-sentensi-18",
      "standard",
      "Sentensi 'baba ananunua mkate' inamaanisha?",
      mcq(
        [
          "Baba anasoma kitabu",
          "Baba ananunua mkate",
          "Baba analala kitandani",
          "Baba anapika ugali",
        ],
        1,
      ),
      "Baba ananunua mkate",
      ["Ananunua inamaanisha kununua.","Mkate ni kitu kinachonunuliwa."],
    ),
    q1(
      "k1b-sentensi-19",
      "standard",
      "Ni sentensi sahihi?",
      mcq(
        [
          "Rafiki yangu anapenda michezo.",
          "michezo anapenda rafiki yangu",
          "rafiki yangu michezo anapenda",
          "anapenda michezo rafiki yangu",
        ],
        0,
      ),
      "Rafiki yangu anapenda michezo.",
      ["Rafiki yangu anapenda michezo ni sentensi sahihi.","Michezo ni kitu kinachopendwa."],
    ),
    q1(
      "k1b-sentensi-20",
      "standard",
      "Sentensi 'mtoto ananwa' inamaanisha?",
      mcq(
        [
          "Mtoto analala",
          "Mtoto ananwa",
          "Mtoto anapika",
          "Mtoto anasoma",
        ],
        1,
      ),
      "Mtoto ananwa",
      ["Ananwa inamaanisha kumnywa.","Mtoto ananwa ni sentensi sahihi."],
    ),
    bq({
      key: "k1b-sentensi-21",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja ukitumia neno 'kitabu'.",
      answer: text([
        "mwanafunzi anasoma kitabu",
        "mwanafunzi anasoma kitabu.",
        "kitabu ni cha mwanafunzi",
      ]),
      finalAnswer: "e.g. Mwanafunzi anasoma kitabu.",
      steps: [
        ["Sentensi inahitaji jina, kitendo na kitu.", "Jina: mwanafunzi; kitendo: anasoma; kitu: kitabu.", "M1"],
        ["Andika sentensi sahihi: Mwanafunzi anasoma kitabu.", "Herufi kubwa mwanzoni na mkato mwishoni.", "A1"],
      ],
      notes: ["Sentensi nyingine sahihi zinakubaliwa kama zinatumia 'kitabu' vizuri."],
    }),
    q1(
      "k1b-sentensi-22",
      "advanced",
      "Ni sentensi sahihi?",
      mcq(
        [
          "kitabu",
          "anapika ugali mama",
          "Mwanafunzi anasoma kitabu.",
          "ugali",
        ],
        2,
      ),
      "Mwanafunzi anasoma kitabu.",
      ["Ni sentensi pekee kati ya hizo.","Zingine ni maneno au sentensi zisizo sahihi."],
    ),
    q1(
      "k1b-sentensi-23",
      "advanced",
      "Passage ina sentensi ngapi? 'Mama anapika. Baba analala.'",
      mcq(["moja", "mbili", "tatu", "nne"], 1),
      "Mbili",
      ["Kuna sentensi mbili: Mama anapika. na Baba analala.","Kila sentensi ina mkato wake."],
      passage(
        "prose",
        ["Mama anapika. Baba analala."],
        { title: "Sentensi mbili" },
      ),
    ),
    q1(
      "k1b-sentensi-24",
      "advanced",
      "Ni sentensi sahihi?",
      mcq(
        [
          "Tunapenda familia yetu",
          "Tunapenda familia yetu.",
          "familia yetu tunapenda",
          "tunapenda familia yetu,",
        ],
        1,
      ),
      "Tunapenda familia yetu.",
      ["Sentensi sahihi ni Tunapenda familia yetu.","Herufi kubwa na mkato."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 3: Kusikiliza na Maswali                                 */
/* ------------------------------------------------------------------ */

/* --- Concept 4: Kusikiliza Hadithi --- */

const kusikiliza = makeConcept({
  slug: "kusikiliza",
  title: "Kusikiliza Hadithi",
  summary:
    "Kusikiliza hadithi kunatusaidia kujibu maswali. Jifunze kusoma hadithi na kujua nini kimetokea.",
  lesson: {
    objectives: [
      "Kusikiliza hadithi kwa makini",
      "Kujibu maswali kuhusu hadithi",
      "Kuelewa watu, vitu na mahali kwenye hadithi",
    ],
    explanation: [
      "Hadithi ni simulizi au maandishi yanayotuambia kuhusu watu, vitu na matukio. Tunaposikiliza hadithi, tunatazama nani anaofanya nini, wapi na kwa nini.",
      "Kusikiliza kwa makini kunatusaidia kujua majibu ya maswali. Tunajua nani ni mhusika, anafanya nini, anafanya wapi na anapenda nini.",
      "Hadithi za Grade 1 ni fupi na rahisi. Zina sentensi mbili au tatu. Kila sentensi hutoa habari moja. Tunachanganya habari zote ili tuweze kujibu.",
      "Tunaposoma hadithi, tunatazama sentensi za kwanza, za kati na za mwisho. Hadithi ya mwisho mara nyingi huonyesha matokeo au jibu la swali.",
    ],
    keyFacts: [
      { title: "Hadithi", statement: "Hadithi ni simulizi au maandishi kuhusu watu, vitu na matukio." },
      { title: "Mhusika", statement: "Mhusika ni mtu au mnyama anayefanya kitendo kwenye hadithi." },
      { title: "Mahali", statement: "Hadithi huambia mahali pa tukio, kama nyumbani au shuleni." },
      { title: "Kusikiliza", statement: "Kusikiliza kwa makini kunatusaidia kujibu maswali." },
    ],
    workedExample: {
      problem: "Soma: 'Juma anasoma kitabu. Yeye anasoma nyumbani.' Juma anasoma wapi?",
      steps: [
        "Soma hadithi: Juma anasoma kitabu nyumbani.",
        "Tafuta mahali: sentensi ya pili inasema nyumbani.",
        "Jibu: Juma anasoma nyumbani.",
      ],
      answer: "Juma anasoma nyumbani.",
    },
    commonMistakes: [
      "Kusoma hadithi haraka bila kuelewa",
      "Kuchanganya mtu na kitu au mahali",
      "Kusahau kusoma sentensi za mwisho za hadithi",
    ],
    realLifeLink:
      "Unaposikiliza hadithi za bibi, unasikia watu, vitu na matukio yanayofanyika mahali mbalimbali.",
    diagrams: [
      passage(
        "prose",
        [
          "Juma anasoma kitabu. Yeye anasoma nyumbani.",
          "Amina anapika ugali. Yeye ni mama.",
        ],
        { title: "Hadithi mfupi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Hadithi",
      statement: "Hadithi ni simulizi au maandishi kuhusu watu, vitu na matukio.",
    },
    {
      kind: "convention",
      title: "Kusikiliza kwa makini",
      statement: "Kusikiliza kwa makini kunatusaidia kujua majibu ya maswali.",
    },
  ],
  questions: [
    q1(
      "k1b-kusikiliza-01",
      "foundation",
      "Soma: 'Juma anasoma kitabu. Yeye anasoma nyumbani.' Juma anasoma wapi?",
      mcq(["shuleni", "nyumbani", "sokoni", "mbugani"], 1),
      "nyumbani",
      ["Sentensi ya pili inasema nyumbani.","Juma anasoma nyumbani."],
      passage(
        "prose",
        ["Juma anasoma kitabu. Yeye anasoma nyumbani."],
        { title: "Juma na kitabu" },
      ),
    ),
    q1(
      "k1b-kusikiliza-02",
      "foundation",
      "Soma: 'Amina anapika ugali. Yeye ni mama.' Amina ni nani?",
      mcq(["dada", "mama", "bibi", "mtoto"], 1),
      "mama",
      ["Sentensi ya pili inasema Yeye ni mama.","Amina ni mama."],
      passage(
        "prose",
        ["Amina anapika ugali. Yeye ni mama."],
        { title: "Amina na ugali" },
      ),
    ),
    q1(
      "k1b-kusikiliza-03",
      "foundation",
      "Soma: 'Baba analima shamba.' Baba anafanya nini?",
      mcq(["anasoma", "anapika", "analima shamba", "analala"], 2),
      "analima shamba",
      ["Sentensi inasema Baba analima shamba.","Analima inamaanisha kufanya kazi shambani."],
      passage(
        "prose",
        ["Baba analima shamba."],
        { title: "Baba na shamba" },
      ),
    ),
    q1(
      "k1b-kusikiliza-04",
      "foundation",
      "Soma: 'Rafiki yangu ni Baraka. Baraka anapenda michezo.' Baraka anapenda nini?",
      mcq(["kitabu", "michezo", "ugali", "chai"], 1),
      "michezo",
      ["Sentensi ya pili inasema Baraka anapenda michezo.","Michezo ni kitu kinachopendwa."],
      passage(
        "prose",
        ["Rafiki yangu ni Baraka. Baraka anapenda michezo."],
        { title: "Rafiki yangu" },
      ),
    ),
    q1(
      "k1b-kusikiliza-05",
      "foundation",
      "Soma: 'Siku ya leo ni Jumatatu.' Siku ni ipi?",
      mcq(["Jumatatu", "Jumanne", "Alhamisi", "Jumamosi"], 0),
      "Jumatatu",
      ["Sentensi inasema Siku ya leo ni Jumatatu.","Jumatatu ni siku ya kwanza."],
      passage(
        "prose",
        ["Siku ya leo ni Jumatatu."],
        { title: "Siku ya leo" },
      ),
    ),
    q1(
      "k1b-kusikiliza-06",
      "foundation",
      "Soma: 'Mtoto ananwa.' Mtoto anafanya nini?",
      mcq(["analala", "ananwa", "anapika", "anasoma"], 1),
      "ananwa",
      ["Ananwa inamaanisha kumnywa.","Mtoto ananwa ni sentensi."],
      passage(
        "prose",
        ["Mtoto ananwa."],
        { title: "Mtoto" },
      ),
    ),
    q1(
      "k1b-kusikiliza-07",
      "foundation",
      "Soma: 'Dada yangu ananunua sokoni.' Dada ananunua wapi?",
      mcq(["nyumbani", "shuleni", "sokoni", "mbugani"], 2),
      "sokoni",
      ["Sentensi inasema sokoni.","Dada ananunua sokoni."],
      passage(
        "prose",
        ["Dada yangu ananunua sokoni."],
        { title: "Dada na sokoni" },
      ),
    ),
    q1(
      "k1b-kusikiliza-08",
      "foundation",
      "Soma: 'Mwalimu anaandika ubao.' Mwalimu anaandika wapi?",
      mcq(["kitabu", "kiti", "ubao", "meza"], 2),
      "ubao",
      ["Sentensi inasema ubao.","Mwalimu anaandika ubao."],
      passage(
        "prose",
        ["Mwalimu anaandika ubao."],
        { title: "Mwalimu na ubao" },
      ),
    ),
    q1(
      "k1b-kusikiliza-09",
      "foundation",
      "Soma: 'Kaka analala kitandani.' Kaka anafanya nini?",
      mcq(["anapika", "anasoma", "analala", "anacheza"], 2),
      "analala",
      ["Sentensi inasema analala.","Kaka analala kitandani."],
      passage(
        "prose",
        ["Kaka analala kitandani."],
        { title: "Kaka na kitanda" },
      ),
    ),
    q1(
      "k1b-kusikiliza-10",
      "foundation",
      "Soma: 'Mbuzi analisha shambani.' Mbuzi analisha wapi?",
      mcq(["nyumbani", "shuleni", "sokoni", "shambani"], 3),
      "shambani",
      ["Sentensi inasema shambani.","Mbuzi analisha shambani."],
      passage(
        "prose",
        ["Mbuzi analisha shambani."],
        { title: "Mbuzi na shamba" },
      ),
    ),
    q1(
      "k1b-kusikiliza-11",
      "standard",
      "Soma: 'Punde analala. Punde hula majani.' Punde hula nini?",
      mcq(["ugali", "majani", "kitabu", "mtindi"], 1),
      "majani",
      ["Sentensi ya pili inasema Punde hula majani.","Majani ni chakula cha pund."],
      passage(
        "prose",
        ["Punde analala. Punde hula majani."],
        { title: "Punde" },
      ),
    ),
    q1(
      "k1b-kusikiliza-12",
      "standard",
      "Soma: 'Mama anapika wali. Watoto wanakula.' Watoto wanakula nini?",
      mcq(["ugali", "wali", "kitabu", "chai"], 1),
      "wali",
      ["Mama anapika wali, hivyo watoto wanakula wali.","Wali ni chakula kilichopikwa."],
      passage(
        "prose",
        ["Mama anapika wali. Watoto wanakula."],
        { title: "Mama na wali" },
      ),
    ),
    q1(
      "k1b-kusikiliza-13",
      "standard",
      "Soma: 'Juma anaenda sokoni na dada yake. Wanapanga mboga.' Wanapanga nini?",
      mcq(["mboga", "kitabu", "ugali", "chai"], 0),
      "mboga",
      ["Sentensi ya pili inasema Wanapanga mboga.","Mboga ni mboga."],
      passage(
        "prose",
        ["Juma anaenda sokoni na dada yake. Wanapanga mboga."],
        { title: "Sokoni" },
      ),
    ),
    q1(
      "k1b-kusikiliza-14",
      "standard",
      "Soma: 'Kaka hununua mkate sokoni. Analipa pesa.' Kaka hununua wapi?",
      mcq(["nyumbani", "sokoni", "shuleni", "mbugani"], 1),
      "sokoni",
      ["Sentensi ya kwanza inasema sokoni.","Kaka hununua mkate sokoni."],
      passage(
        "prose",
        ["Kaka hununua mkate sokoni. Analipa pesa."],
        { title: "Kaka na mkate" },
      ),
    ),
    q1(
      "k1b-kusikiliza-15",
      "standard",
      "Soma: 'Mwanafunzi anasoma kitabu darasani. Anasikiliza mwalimu.' Mwanafunzi anasoma wapi?",
      mcq(["nyumbani", "sokoni", "darasani", "mbugani"], 2),
      "darasani",
      ["Sentensi ya kwanza inasema darasani.","Mwanafunzi anasoma darasani."],
      passage(
        "prose",
        ["Mwanafunzi anasoma kitabu darasani. Anasikiliza mwalimu."],
        { title: "Darasani" },
      ),
    ),
    q1(
      "k1b-kusikiliza-16",
      "standard",
      "Soma: 'Rafiki yangu anaitwa Wanjiru. Yeye ni dada yangu.' Wanjiru ni nani?",
      mcq(["mama", "dada yangu", "bibi", "rafiki"], 1),
      "dada yangu",
      ["Sentensi ya pili inasema Yeye ni dada yangu.","Wanjiru ni dada yangu."],
      passage(
        "prose",
        ["Rafiki yangu anaitwa Wanjiru. Yeye ni dada yangu."],
        { title: "Wanjiru" },
      ),
    ),
    q1(
      "k1b-kusikiliza-17",
      "standard",
      "Soma: 'Kitabu ni cha Juma. Juma anasoma kila siku.' Juma anasoma nini?",
      mcq(["kitabu", "dada", "mtoto", "mama"], 0),
      "kitabu",
      ["Sentensi ya kwanza inasema Kitabu ni cha Juma.","Juma anasoma kitabu."],
      passage(
        "prose",
        ["Kitabu ni cha Juma. Juma anasoma kila siku."],
        { title: "Kitabu cha Juma" },
      ),
    ),
    q1(
      "k1b-kusikiliza-18",
      "standard",
      "Soma: 'Dada analima shamba na mama.' Wanafanya kazi wapi?",
      mcq(["nyumbani", "shuleni", "shambani", "sokoni"], 2),
      "shambani",
      ["Analima shamba inamaanisha shambani.","Dada na mama wanafanya kazi shambani."],
      passage(
        "prose",
        ["Dada analima shamba na mama."],
        { title: "Dada na mama" },
      ),
    ),
    q1(
      "k1b-kusikiliza-19",
      "standard",
      "Soma: 'Mti wa mchikichi ni mrefu. Watoto wanapanda mti.' Watoto wanapanda nini?",
      mcq(["mti", "kitabu", "mtoto", "chai"], 0),
      "mti",
      ["Sentensi ya pili inasema Watoto wanapanda mti.","Mti ni kitu kinachopandwa."],
      passage(
        "prose",
        ["Mti wa mchikichi ni mrefu. Watoto wanapanda mti."],
        { title: "Mti na watoto" },
      ),
    ),
    q1(
      "k1b-kusikiliza-20",
      "standard",
      "Soma: 'Mwanafunzi anasikiliza mwalimu. Mwalimu anaandika ubao.' Mwalimu anaandika wapi?",
      mcq(["kitabu", "ubao", "meza", "kiti"], 1),
      "ubao",
      ["Sentensi ya pili inasema ubao.","Mwalimu anaandika ubao."],
      passage(
        "prose",
        ["Mwanafunzi anasikiliza mwalimu. Mwalimu anaandika ubao."],
        { title: "Mwalimu na ubao" },
      ),
    ),
    bq({
      key: "k1b-kusikiliza-21",
      difficulty: "advanced",
      prompt: "Soma hadithi na jibu swali: 'Kaka alikwenda mbugani. Alikuta mbuzi. Mbuzi alilisha.' Kaka alikuta nani?",
      answer: text(["mbuzi"]),
      finalAnswer: "mbuzi",
      steps: [
        ["Soma hadithi: Kaka alikwenda mbugani na alikuta mbuzi.", "Tafuta jina la mnyama.", "B1"],
        ["Kaka alikuta mbuzi.", "Mbwa na ng'ombe si jibu.", "A1"],
      ],
      notes: ["Kaka alikuta mbuzi", "Mbwa na ng'ombe si jibu sahihi."],
      diagram: passage(
        "prose",
        ["Kaka alikwenda mbugani. Alikuta mbuzi. Mbuzi alilisha."],
        { title: "Kaka na mbuzi" },
      ),
    }),
    q1(
      "k1b-kusikiliza-22",
      "advanced",
      "Soma: 'Mtoto alikula ugali. Alikula wali pia.' Ni kweli mtoto alikula ugali na wali?",
      mcq(["Ni kweli", "Si kweli"], 0),
      "Ni kweli",
      ["Sentensi mbili zinasema ugali na wali.","Mtoto alikula vyote viwili."],
      passage(
        "prose",
        ["Mtoto alikula ugali. Alikula wali pia."],
        { title: "Mtoto na chakula" },
      ),
    ),
    q1(
      "k1b-kusikiliza-23",
      "advanced",
      "Soma: 'Amina: Asante sana kwa kitabu. Juma: Karibu.' Amina alimshukuru Juma kwa nini?",
      mcq(["kalamu", "kitabu", "meza", "kiti"], 1),
      "kitabu",
      ["Amina alisema Asante sana kwa kitabu.","Alishukuru kwa kitabu."],
      passage(
        "dialogue",
        ["Amina: Asante sana kwa kitabu.", "Juma: Karibu."],
        { title: "Shukrani" },
      ),
    ),
    q1(
      "k1b-kusikiliza-24",
      "advanced",
      "Soma: 'Paka analala juu ya meza. Mbwa analala chini.' Paka analala wapi?",
      mcq(["juu ya meza", "chini", "shambani", "sokoni"], 0),
      "juu ya meza",
      ["Sentensi ya kwanza inasema juu ya meza.","Paka analala juu ya meza."],
      passage(
        "prose",
        ["Paka analala juu ya meza. Mbwa analala chini."],
        { title: "Paka na mbwa" },
      ),
    ),
  ],
});

/* --- Concept 5: Maswali na Majibu --- */

const maswali = makeConcept({
  slug: "maswali",
  title: "Maswali na Majibu",
  summary:
    "Maswali yanatusaidia kujua habari. Jifunze maswali ya nini, nani, wapi na lini na majibu yake.",
  lesson: {
    objectives: [
      "Kutambua maswali ya nini, nani, wapi, lini",
      "Kujibu maswali kwa usahihi",
      "Kutunga maswali rahisi",
    ],
    explanation: [
      "Maswali ni maneno tunayotumia kuuliza habari. Maswali ya msingi ni Nini (kitu), Nani (mtu), Wapi (mahali) na Lini (wakati).",
      "Swali la 'Nini unapenda?' unajibiwa na kitu, kama 'Ninapenda ugali.' Swali la 'Nani anapika?' unajibiwa na mtu, kama 'Mama anapika.'",
      "Swali la 'Wapi unakwenda?' unajibiwa na mahali, kama 'Ninakwenda shuleni.' Swali la 'Lini unasoma?' unajibiwa na wakati, kama 'Ninasoma saa tisa.'",
      "Maswali huisha na alama ya kuuliza (?). Tunapoandika swali, tunaanza na herufi kubwa na kumalizia na alama ya kuuliza.",
    ],
    keyFacts: [
      { title: "Nini", statement: "Nini ni swali la kitu." },
      { title: "Nani", statement: "Nani ni swali la mtu." },
      { title: "Wapi", statement: "Wapi ni swali la mahali." },
      { title: "Lini", statement: "Lini ni swali la wakati." },
    ],
    workedExample: {
      problem: "Jibu ni 'Ninapenda ugali.' Swali gani linalouliza jibu hilo?",
      diagram: swaliTable,
      steps: [
        "Jibu linazungumzia kitu kinachopendwa.",
        "Swali la kitu ni Nini.",
        "Swali sahihi ni Nini unapenda?",
      ],
      answer: "Nini unapenda?",
    },
    commonMistakes: [
      "Kuchanganya maswali ya nani na nini",
      "Kusahau alama ya kuuliza mwishoni mwa swali",
      "Kujibu swali kwa sentensi isiyofaa",
    ],
    realLifeLink:
      "Unapoanza mazungumzo na mtu, unatumia maswali ili uelewe mtu anachosema.",
    diagrams: [swaliTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Swali",
      statement: "Swali ni neno tunalotumia kuuliza habari.",
    },
    {
      kind: "convention",
      title: "Maswali ya msingi",
      statement: "Nini = kitu, Nani = mtu, Wapi = mahali, Lini = wakati.",
    },
  ],
  questions: [
    q1(
      "k1b-maswali-01",
      "foundation",
      "'Nini' ni swali la?",
      mcq(["mtu", "kitu", "mahali", "wakati"], 1),
      "kitu",
      ["Nini ni swali la kitu.","K.m. Nini unapenda?"],
    ),
    q1(
      "k1b-maswali-02",
      "foundation",
      "'Nani' ni swali la?",
      mcq(["kitu", "mtu", "mahali", "wakati"], 1),
      "mtu",
      ["Nani ni swali la mtu.","K.m. Nani anapika?"],
    ),
    q1(
      "k1b-maswali-03",
      "foundation",
      "'Wapi' ni swali la?",
      mcq(["kitu", "mtu", "mahali", "wakati"], 2),
      "mahali",
      ["Wapi ni swali la mahali.","K.m. Wapi unakwenda?"],
    ),
    q1(
      "k1b-maswali-04",
      "foundation",
      "'Lini' ni swali la?",
      mcq(["kitu", "mtu", "mahali", "wakati"], 3),
      "wakati",
      ["Lini ni swali la wakati.","K.m. Lini unasoma?"],
    ),
    q1(
      "k1b-maswali-05",
      "foundation",
      "Swali 'Unaitwa nani?' unajibiwa na?",
      mcq(["jina lako", "kitu unachopenda", "mahali unapoishi", "wakati"], 0),
      "jina lako",
      ["Unaitwa nani? unajibiwa na jina lako.","K.m. Ninaitwa Amina."],
    ),
    q1(
      "k1b-maswali-06",
      "foundation",
      "Swali 'Unapenda nini?' unajibiwa na?",
      mcq(["jina lako", "kitu unachopenda", "mahali", "waktu"], 1),
      "kitu unachopenda",
      ["Unapenda nini? unajibiwa na kitu unachopenda.","K.m. Ninapenda ugali."],
    ),
    q1(
      "k1b-maswali-07",
      "foundation",
      "Swali 'Je, unakula?' unajibiwa na?",
      mcq(["jina lako", "ndiyo au hapana", "mahali", "wakati"], 1),
      "ndiyo au hapana",
      ["Je, unakula? ni swali la ndiyo au hapana.","Jibu ni Ndiyo au Hapana."],
    ),
    q1(
      "k1b-maswali-08",
      "foundation",
      "Swali 'Unakaa wapi?' unajibiwa na?",
      mcq(["jina", "kitu", "mahali unapoishi", "wakati"], 2),
      "mahali unapoishi",
      ["Unakaa wapi? unajibiwa na mahali.","K.m. Ninakaa Nairobi."],
    ),
    q1(
      "k1b-maswali-09",
      "foundation",
      "Swali 'Unasoma nini?' unajibiwa na?",
      mcq(["jina", "kitu unachosoma", "mahali", "wakati"], 1),
      "kitu unachosoma",
      ["Unasoma nini? unajibiwa na kitu unachosoma.","K.m. Ninasoma kitabu."],
    ),
    q1(
      "k1b-maswali-10",
      "foundation",
      "'Wapi unakwenda?' ni swali la?",
      mcq(["kitu", "mtu", "mahali", "wakati"], 2),
      "mahali",
      ["Wapi ni swali la mahali.","K.m. Wapi unakwenda?"],
    ),
    q1(
      "k1b-maswali-11",
      "standard",
      "Jibu ni 'Ninapenda ugali.' Swali gani linalouliza jibu hilo?",
      mcq(
        [
          "Unaitwa nani?",
          "Nini unapenda?",
          "Wapi unapenda?",
          "Lini unapenda?",
        ],
        1,
      ),
      "Nini unapenda?",
      ["Jibu linazungumzia kitu kinachopendwa.","Swali la kitu ni Nini unapenda?"],
    ),
    q1(
      "k1b-maswali-12",
      "standard",
      "Jibu ni 'Ninapenda chai.' Swali gani linalouliza jibu hilo?",
      mcq(
        [
          "Unaitwa nani?",
          "Nani unapenda?",
          "Nini unapenda?",
          "Wapi unapenda?",
        ],
        2,
      ),
      "Nini unapenda?",
      ["Jibu linazungumzia kitu kinachopendwa.","Nini unapenda? ni swali sahihi."],
    ),
    q1(
      "k1b-maswali-13",
      "standard",
      "Jibu ni 'Ninakwenda shuleni.' Swali gani linalouliza jibu hilo?",
      mcq(
        [
          "Nini unakwenda?",
          "Nani unakwenda?",
          "Wapi unakwenda?",
          "Lini unakwenda?",
        ],
        2,
      ),
      "Wapi unakwenda?",
      ["Jibu linazungumzia mahali.","Wapi unakwenda? ni swali sahihi."],
    ),
    q1(
      "k1b-maswali-14",
      "standard",
      "Ni sentensi gani ni swali?",
      mcq(
        [
          "Mimi ninapenda chai.",
          "Unapenda chai?",
          "Ninapenda chai.",
          "Chai ni tamu.",
        ],
        1,
      ),
      "Unapenda chai?",
      ["Swali huisha na alama ya kuuliza.","Unapenda chai? ni swali."],
    ),
    q1(
      "k1b-maswali-15",
      "standard",
      "Swali 'Nani anapika ugali?' unajibiwa na?",
      mcq(
        [
          "Mama anapika ugali",
          "Ugali ni tamu",
          "Ninapenda ugali",
          "Ugali ni chakula",
        ],
        0,
      ),
      "Mama anapika ugali",
      ["Nani ni swali la mtu.","Mama anapika ugali ni jibu sahihi."],
    ),
    q1(
      "k1b-maswali-16",
      "standard",
      "Jibu ni 'Ninaitwa Amina.' Swali gani linalouliza jibu hilo?",
      mcq(
        [
          "Unaitwa nani?",
          "Nini unaitwa?",
          "Wapi unaitwa?",
          "Lini unaitwa?",
        ],
        0,
      ),
      "Unaitwa nani?",
      ["Jibu linazungumzia jina.","Unaitwa nani? ni swali sahihi."],
    ),
    q1(
      "k1b-maswali-17",
      "standard",
      "Swali 'Lini unasoma?' unajibiwa na?",
      mcq(
        [
          "kitabu",
          "shuleni",
          "saa tisa",
          "mwalimu",
        ],
        2,
      ),
      "saa tisa",
      ["Lini ni swali la wakati.","Saa tisa ni wakati."],
    ),
    q1(
      "k1b-maswali-18",
      "standard",
      "Sentensi 'Unaitwa nani' inakosa nini?",
      mcq(["herufi kubwa", "alama ya kuuliza", "maneno", "hakuna tatizo"], 1),
      "alama ya kuuliza",
      ["Swali huisha na alama ya kuuliza.","Unaitwa nani? inahitaji alama ya kuuliza."],
    ),
    q1(
      "k1b-maswali-19",
      "standard",
      "Swali 'Nini unakula leo?' unajibiwa na?",
      mcq(
        [
          "Ninakula wali",
          "Ninaitwa Amina",
          "Ninakwenda shuleni",
          "Ninasoma kitabu",
        ],
        0,
      ),
      "Ninakula wali",
      ["Nini ni swali la kitu.","Ninakula wali ni jibu sahihi."],
    ),
    q1(
      "k1b-maswali-20",
      "standard",
      "Ni swali gani linauliza mahali?",
      mcq(
        [
          "Nini unapenda?",
          "Nani anapika?",
          "Wapi unakwenda?",
          "Lini unasoma?",
        ],
        2,
      ),
      "Wapi unakwenda?",
      ["Wapi ni swali la mahali.","Inailiza mahali unapoenda."],
    ),
    bq({
      key: "k1b-maswali-21",
      difficulty: "advanced",
      prompt: "Andika swali ukitumia neno 'nini'.",
      answer: text(["nini unapenda", "nini unakula", "nini unasoma", "nini unaitwa"]),
      finalAnswer: "e.g. Nini unapenda?",
      steps: [
        ["Swali wa kitu hutumia Nini.", "Mfano: Nini unapenda?", "B1"],
        ["Andika swali sahihi ukitumia nini.", "Swali lazima uishe na alama ya kuuliza.", "A1"],
      ],
      notes: ["Nini unapenda?", "Nini unakula?", "Nini unasoma?", "Nini unaitwa?"],
    }),
    q1(
      "k1b-maswali-22",
      "advanced",
      "Ni swali gani linauliza wakati?",
      mcq(
        [
          "Nini unapenda?",
          "Nani anapika?",
          "Wapi unakwenda?",
          "Lini unasoma?",
        ],
        3,
      ),
      "Lini unasoma?",
      ["Lini ni swali la wakati.","Inailiza wakati."],
    ),
    q1(
      "k1b-maswali-23",
      "advanced",
      "Ni jozi gani sahihi?",
      mcq(
        [
          "Nini ulia? — Nilila ugali.",
          "Nani ulia? — Nilila ugali.",
          "Wapi ulia? — Nilila ugali.",
          "Lini ulia? — Nilila ugali.",
        ],
        0,
      ),
      "Nini ulia? — Nilila ugali.",
      ["Nini ni swali la kitu.","Nilila ugali ni jibu sahihi kwa Nini ulia?"],
    ),
    q1(
      "k1b-maswali-24",
      "advanced",
      "Ni jozi gani sahihi?",
      mcq(
        [
          "Nani unaitwa? — Ninaitwa Amina.",
          "Nini unaitwa? — Ninaitwa Amina.",
          "Wapi unaitwa? — Ninaitwa Amina.",
          "Lini unaitwa? — Ninaitwa Amina.",
        ],
        0,
      ),
      "Nani unaitwa? — Ninaitwa Amina.",
      ["Nani ni swali la mtu.","Ninaitwa Amina ni jibu sahihi kwa Nani unaitwa?"],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili1ExpandB: StrandSeed = {
  slug: "kusoma-kuandika-na-mawasiliano-b",
  title: "Kusoma, Kuandika na Kuzungumza",
  subStrands: [
    {
      slug: "silabi-na-maneno",
      title: "Silabi na Maneno",
      description: "Silabi za maneno na herufi za maneno.",
      concepts: [silabi, maneno],
    },
    {
      slug: "sentensi",
      title: "Sentensi",
      description: "Sentensi rahisi na kusikiliza hadithi.",
      concepts: [sentensi, kusikiliza],
    },
    {
      slug: "maswali",
      title: "Maswali na Majibu",
      description: "Maswali ya nini, nani, wapi na lini na majibu yake.",
      concepts: [maswali],
    },
  ],
};
