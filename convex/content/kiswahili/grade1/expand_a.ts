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

/* KICD Kiswahili Gredi 1, kipengele: Maamkizi na Mawasiliano.
 * Vipengele vidogo: maamkizi na majibu yake; maneno ya mawasiliano;
 * mawasiliano shuleni; uhusiano na watu wa nyumbani.
 * Question keys are prefixed "k1a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const maamkiziTable = (swali: boolean) =>
  table(
    ["Muda", "Maamkizi"],
    [
      ["Asubuhi", swali ? "?" : "Habari za asubuhi"],
      ["Mchana", "Habari za mchana"],
      ["Jioni", "Habari za jioni"],
      ["Jioni (pia)", "Sabalkheri"],
    ],
    "Maamkizi kwa nyakati tofauti",
  );

const majibuTable = table(
  ["Maamkizi", "Jibu"],
  [
    ["Habari?", "Habari njema!"],
    ["Habari za asubuhi?", "Habari za asubuhi!"],
    ["Hujambo?", "Ujambo mzuri."],
    ["Shikamoo", "Marahaba."],
  ],
  "Majibu ya kawaida ya maamkizi",
);

const adabuTable = table(
  ["Neno", "Maana"],
  [
    ["Tafadhali", "Kuomba kwa heshima"],
    ["Asante", "Kushukuru"],
    ["Asante sana", "Kushukuru sana"],
    ["Samahani", "Kuomba msamaha"],
    ["Polepole", "Pole kwa taratibu"],
    ["Kwaheri", "Kuagana"],
    ["Karibu", "Kukaribisha"],
  ],
  "Maneno ya adabu na mawasiliano",
);

const shuleTable = table(
  ["Neno", "Maana"] ,
  [
    ["Darasa", "Chumba cha kusoma"],
    ["Mwalimu", "Mtu anayefundisha"],
    ["Mwanafunzi", "Mtu anayesoma shuleni"],
    ["Ubao", "Eneo la mwalimu kuandika"],
    ["Kitabu", "Kitu cha kusoma"],
    ["Kalamu", "Kitu cha kuandika"],
    ["Meza", "Meza ya mwalimu"],
    ["Kiti", "Kitu cha kukaa"],
  ],
  "Vitu na watu wa shuleni",
);

const familiaTable = table(
  ["Neno", "Maana"],
  [
    ["Mama", "Mama yako"],
    ["Baba", "Baba yako"],
    ["Kaka", "Kaka yako"],
    ["Dada", "Dada yako"],
    ["Babu", "Babu yako"],
    ["Bibi", "Bibi yako"],
    ["Ndugu", "Kaka, dada au rafiki"],
    ["Rafiki", "Mtu unayempenda"],
  ],
  "Watu wa nyumbani na uhusiano",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Maamkizi                                            */
/* ------------------------------------------------------------------ */

/* --- Concept 1: Maamkizi --- */

const maamkizi = makeConcept({
  slug: "maamkizi",
  title: "Maamkizi",
  summary:
    "Maamkizi ni maneno tunayosema tunapokutana na mtu. Jifunze maamkizi ya asubuhi, mchana na jioni.",
  lesson: {
    objectives: [
      "Kueleza maana ya maamkizi",
      "Kutaja maamkizi ya asubuhi, mchana na jioni",
      "Kujibu maamkizi kwa heshima",
    ],
    explanation: [
      "Maamkizi ni maneno tunayosema tunapokutana na mtu. Tunamwambia mtu habari, na yeye anatuambia habari yake pia. Hivi tunajua hali ya mtu.",
      "Maamkizi hubadilika kulingana na muda. Asubuhi tunasema 'Habari za asubuhi!' Mchana tunasema 'Habari za mchana!' Jioni tunasema 'Habari za jioni!' au 'Sabalkheri!'",
      "Hujambo ni maamkizi mengine. Tunapoomba mtu anatuambie habari, tunasema 'Hujambo?' Yeye anajibu 'Ujambo mzuri.' Pia kuna 'Habari ya leo?' iliyo maamkizi ya kujua hali ya siku.",
      "Shikamoo ni maamkizi ya heshima tunayoitumia kwa mzee. Mzee anatujibu 'Marahaba!' Bwana, Mme na Mzee ni maneno ya heshima tunayoweka mbele ya majina ya watu.",
    ],
    keyFacts: [
      { title: "Maamkizi", statement: "Maamkizi ni maneno ya habari tunayosema tunapokutana." },
      { title: "Asubuhi", statement: "Asubuhi tunasema Habari za asubuhi." },
      { title: "Mchana", statement: "Mchana tunasema Habari za mchana." },
      { title: "Shikamoo", statement: "Shikamoo ni maamkizi ya heshima kwa mzee." },
    ],
    workedExample: {
      problem: "Unaingia darasani asubuhi na mwalimu yupo. Unamwambia nini?",
      diagram: majibuTable,
      steps: [
        "Angalia muda: ni asubuhi.",
        "Chagua maamkizi ya asubuhi: Habari za asubuhi.",
        "Mwalimu anajibu: Habari za asubuhi!",
      ],
      answer: "Habari za asubuhi! Mwalimu anajibu Habari za asubuhi!",
    },
    commonMistakes: [
      "Kusema Habari za mchana asubuhi badala ya Habari za asubuhi",
      "Kusahau kujibu maamkizi baada ya kusikia Habari",
      "Kumwambia mzee Hujambo bila saying 'Shikamoo'",
    ],
    realLifeLink:
      "Unapokutana na mwalimu, rafiki au mzee, utatumia maamkizi kila siku.",
    diagrams: [
      maamkiziTable(false),
      majibuTable,
      img(
        LANG_IMG.meeting,
        "Watu wakikutana na kusalimiana",
        "Maamkizi hutumika tunapokutana na watu.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Maamkizi",
      statement: "Maamkizi ni maneno ya habari tunayosema tunapokutana na mtu.",
    },
    {
      kind: "convention",
      title: "Maamkizi ya muda",
      statement: "Asubuhi: Habari za asubuhi. Mchana: Habari za mchana. Jioni: Habari za jioni au Sabalkheri.",
    },
    {
      kind: "convention",
      title: "Shikamoo",
      statement: "Shikamoo ni maamkizi ya heshima kwa mzee; jibu ni Marahaba.",
    },
  ],
  questions: [
    q1(
      "k1a-maamkizi-01",
      "foundation",
      "Ni maamkizi gani tunayotumia asubuhi?",
      mcq(
        [
          "Habari za mchana",
          "Habari za asubuhi",
          "Habari za jioni",
          "Habari ya usiku",
        ],
        1,
      ),
      "Habari za asubuhi",
      ["Muda ni asubuhi, kwa hiyo tunasema Habari za asubuhi.", "Chagua maamkizi inayolingana na muda."],
    ),
    q1(
      "k1a-maamkizi-02",
      "foundation",
      "Ni maamkizi gani tunayotumia mchana?",
      mcq(
        [
          "Habari za asubuhi",
          "Sabalkheri",
          "Habari za mchana",
          "Habari za usiku",
        ],
        2,
      ),
      "Habari za mchana",
      ["Mchana tunasema Habari za mchana.", "Maamkizi hubadilika kulingana na muda."],
    ),
    q1(
      "k1a-maamkizi-03",
      "foundation",
      "'Sabalkheri' ni maamkizi ya wakati gani?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 2),
      "Jioni",
      ["Sabalkheri ni maamkizi ya jioni.", "Pia twisema Habari za jioni."],
    ),
    q1(
      "k1a-maamkizi-04",
      "foundation",
      "'Hujambo' linamaanisha nini?",
      mcq(
        [
          "Habari yako ni ipi?",
          "Umeenda wapi?",
          "Una jina gani?",
          "Unagulaje leo?",
        ],
        0,
      ),
      "Habari yako ni ipi?",
      ["Hujambo ni maamkizi ya kuuliza habari.", "Hu- maana yake ni habari yako."],
    ),
    q1(
      "k1a-maamkizi-05",
      "foundation",
      "Andika maamkizi ya jioni.",
      text([
        "habari za jioni",
        "habari ya jioni",
        "sabalkheri",
      ]),
      "Habari za jioni / Sabalkheri",
      ["Maamkizi ya jioni ni Habari za jioni au Sabalkheri.", "Zote mbili zinakubalika."],
    ),
    q1(
      "k1a-maamkizi-06",
      "foundation",
      "Mtu anakuuliza 'Habari?' Una unajibu?",
      mcq(
        [
          "Asante",
          "Kwaheri",
          "Habari njema!",
          "Tafadhali",
        ],
        2,
      ),
      "Habari njema!",
      ["Mtoto anajibu Habari? kwa Habari njema au Habari za ...!", "Maamkizi yanajibiwa kwa habari njema."],
    ),
    q1(
      "k1a-maamkizi-07",
      "foundation",
      "'Shikamoo' ni maamkizi tunayoitumia kwa nani?",
      mcq(["Mwanafunzi", "Mzee", "Rafiki mdogo", "Mtoto"], 1),
      "Mzee",
      ["Shikamoo ni maamkizi ya heshima kwa mzee.", "Mzee anajibu Marahaba."],
    ),
    q1(
      "k1a-maamkizi-08",
      "foundation",
      "'Bwana' ni neno la heshima linalomwagia nani?",
      mcq(
        [
          "Mwanamke",
          "Mwanaume",
          "Mtoto mdogo",
          "Rafiki",
        ],
        1,
      ),
      "Mwanaume",
      ["Bwana ni neno la heshima la mwanaume, k.m. Bwana Omondi.", "Mme ni la mwanamke."],
    ),
    q1(
      "k1a-maamkizi-09",
      "foundation",
      "'Mme' ni neno la heshima la nani?",
      mcq(
        [
          "Mzee",
          "Mwanaume",
          "Mwanamke",
          "Mtoto",
        ],
        2,
      ),
      "Mwanamke",
      ["Mme ni neno la heshima la mwanamke, k.m. Mme Wanjiru.", "Bwana ni la mwanaume."],
    ),
    q1(
      "k1a-maamkizi-10",
      "foundation",
      "'Mzee' ni mtu gani?",
      mcq(
        [
          "Mwanafunzi mdogo",
          "Mtu aliyezeeka",
          "Mwalimu kijana",
          "Mtoto mchanga",
        ],
        1,
      ),
      "Mtu aliyezeeka",
      ["Mzee ni mtu aliyezeeka.", "Tunamwamkia Shikamoo."],
    ),
    q1(
      "k1a-maamkizi-11",
      "foundation",
      "'Habari ya leo?' ni maamkizi ya kujua nini?",
      mcq(
        [
          "Jina la mtu",
          "Umri wa mtu",
          "Hali ya habari ya siku",
          "Mahali pa mtu",
        ],
        2,
      ),
      "Hali ya habari ya siku",
      ["Habari ya leo? huuliza hali ya habari ya leo.", "Jibu ni Habari njema."],
    ),
    q1(
      "k1a-maamkizi-12",
      "standard",
      "Mzee anakusema 'Shikamoo'. Unajibu vipi?",
      mcq(["Asante", "Marahaba", "Kwaheri", "Tafadhali"], 1),
      "Marahaba",
      ["Shikamoo hujibiwa kwa Marahaba.", "Ni maamkizi ya heshima kwa mzee."],
    ),
    q1(
      "k1a-maamkizi-13",
      "standard",
      "Umekutana na mzee na rafiki wako mchana. Una unamwambia nani 'Shikamoo'?",
      mcq(
        [
          "Rafiki mchana",
          "Mzee",
          "Wote wawili",
          "Hakuna",
        ],
        1,
      ),
      "Mzee",
      ["Shikamoo ni kwa mzee tu.", "Rafiki mchana anapata Habari za mchana."],
    ),
    q1(
      "k1a-maamkizi-14",
      "standard",
      "Andika shikamoo kwa mzee.",
      text(["shikamoo"]),
      "Shikamoo",
      ["Shikamoo ni maamkizi ya heshima kwa mzee.", "Inaandikwa shikamoo."],
    ),
    q1(
      "k1a-maamkizi-15",
      "standard",
      "Chagua sentensi sahihi ya maamkizi. (pangilia maneno)",
      mcq(
        [
          "Habari za mchana.",
          "Zamacho Habari.",
          "Mchana za Habari.",
          "Habari mchana za.",
        ],
        0,
      ),
      "Habari za mchana.",
      ["Sentensi sahihi ni Habari za mchana.", "Maneno yapangiliwe vizuri."],
      sentenceSim(["Habari", "za", "mchana."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k1a-maamkizi-16",
      "standard",
      "Unakutana na rafiki yako saa mbili mchana. Unamwambia nini?",
      mcq(
        [
          "Habari za asubuhi",
          "Sabalkheri",
          "Habari za mchana",
          "Shikamoo",
        ],
        2,
      ),
      "Habari za mchana",
      ["Saa mbili ni mchana, kwa hiyo Habari za mchana.", "Rafiki si mzee kwa shikamoo."],
    ),
    q1(
      "k1a-maamkizi-17",
      "standard",
      "Soma mazungumzo: 'Mwalimu: Habari za asubuhi! Wanafunzi: Habari za asubuhi!' Mwalimu alisalimia vipi?",
      mcq(
        [
          "Sabalkheri",
          "Habari za jioni",
          "Habari za asubuhi",
          "Habari za mchana",
        ],
        2,
      ),
      "Habari za asubuhi",
      ["Mwalimu alisema Habari za asubuhi!", "Ni maamkizi ya asubuhi."],
      passage(
        "dialogue",
        [
          "Mwalimu: Habari za asubuhi!",
          "Wanafunzi: Habari za asubuhi, mwalimu!",
        ],
        { title: "Asubuhi shuleni" },
      ),
    ),
    q1(
      "k1a-maamkizi-18",
      "standard",
      "'Poa' ni jibu la maamkizi gani?",
      mcq(
        [
          "Kwaheri",
          "Habari?",
          "Hujambo?",
          "Shikamoo",
        ],
        1,
      ),
      "Habari?",
      ["Poa ni jibu la Habari? kama Habari njema.", "Tunajibu Habari kwa habari njema."],
    ),
    q1(
      "k1a-maamkizi-19",
      "standard",
      "'Salama' ni neno gani?",
      mcq(
        [
          "Maamkizi",
          "Jibu la habari",
          "Neno la msamaha",
          "Neno la shukrani",
        ],
        1,
      ),
      "Jibu la habari",
      ["Salama ni jibu la Habari? kama Habari njema.", "Hufananisha na Nzuri."],
    ),
    q1(
      "k1a-maamkizi-20",
      "standard",
      "'Vizuri' ni jibu la maamkizi gani?",
      mcq(
        [
          "Kwaheri",
          "Habari za asubuhi",
          "Habari?",
          "Tafadhali",
        ],
        2,
      ),
      "Habari?",
      ["Vizuri ni jibu la Habari? kama Habari njema.", "Maamkizi yanajibiwa kwa habari njema."],
    ),
    q1(
      "k1a-maamkizi-21",
      "advanced",
      "Chagua mpangilio sahihi wa maamkizi katika siku moja.",
      mcq(
        [
          "Habari za mchana, Habari za asubuhi, Sabalkheri",
          "Habari za asubuhi, Habari za mchana, Sabalkheri",
          "Sabalkheri, Habari za mchana, Habari za asubuhi",
          "Habari za asubuhi, Sabalkheri, Habari za mchana",
        ],
        1,
      ),
      "Habari za asubuhi, Habari za mchana, Sabalkheri",
      ["Siku huanza asubuhi, kisha mchana, mwisho jioni.", "Mpangilio: asubuhi, mchana, jioni."],
    ),
    bq({
      key: "k1a-maamkizi-22",
      difficulty: "advanced",
      prompt: "Taja maamkizi mawili unayotumia mchana.",
      answer: text([
        "habari za mchana",
        "habari ya leo",
        "hujambo",
      ]),
      finalAnswer: "Habari za mchana na Habari ya leo",
      steps: [
        ["Maamkizi ya mchana ni Habari za mchana, Habari ya leo au Hujambo.", "Zote zinatumika mchana.", "B1"],
        ["Moja ni Habari za mchana; nyingine ni Habari ya leo au Hujambo.", "Taja mbili tofauti.", "A1"],
      ],
      notes: ["Habari za mchana na Habari ya leo au Hujambo", "Mwalimu anatafuta maamkizi mawili sahihi."],
    }),
    q1(
      "k1a-maamkizi-23",
      "advanced",
      "Mzee anakujibu 'Marahaba'. Unamwambia nini awali?",
      mcq(
        [
          "Habari za mchana",
          "Shikamoo",
          "Hujambo",
          "Sabalkheri",
        ],
        1,
      ),
      "Shikamoo",
      ["Marahaba ni jibu la Shikamoo.", "Shikamoo ni maamkizi ya mzee."],
    ),
    q1(
      "k1a-maamkizi-24",
      "advanced",
      "Ni maamkizi gani tunaoutumia kwa mtu yeyote, hata si mzee?",
      mcq(
        [
          "Shikamoo",
          "Sabalkheri",
          "Hujambo",
          "Marahaba",
        ],
        2,
      ),
      "Hujambo",
      ["Hujambo na Habari ni kwa mtu yeyote.", "Shikamoo ni kwa mzee tu."],
    ),
  ],
});

/* --- Concept 2: Majibu na Adabu --- */

const majibuAdabu = makeConcept({
  slug: "majibu-adabu",
  title: "Majibu na Adabu",
  summary:
    "Jifunze kujibu maamkizi na kutumia maneno ya adabu kama Tafadhali, Asante, Samahani na Polepole.",
  lesson: {
    objectives: [
      "Kutaja majibu ya kawaida ya maamkizi",
      "Kutumia maneno ya adabu katika mawasiliano",
      "Kujua maneno ya heshima kama Bwana, Mme, Mzee",
    ],
    explanation: [
      "Tunapoulizwa Habari? tunajibu Habari njema, Habari za asubuhi, Vizuri, Salama au Poa. Mtu anaposema Hujambo? tunajibu Ujambo mzuri.",
      "Maneno ya adabu ni muhimu. Tafadhali tunaitumia tunapomuomba mtu kitu. Asante tunaitumia tunaposhukuru. Samahani tunaitumia tunapotaka msamaha. Polepole na Pole ni neno la heshima kwa mtu aliyepata shida.",
      "Bwana ni neno la heshima la mwanaume. Mme ni la mwanamke. Mzee ni mtu aliyezeeka. Tunaviweka mbele ya majina, kama Bwana Omondi, Mme Amina, Mzee Baraka.",
      "Kwaheri ni neno tunalotumia tunapoana. Karibu ni jibu la Asante. Sawa ni jibu la Pole. Adabu hufanya mawasiliano kuwa mazuri na rafiki wa kila mtu.",
    ],
    keyFacts: [
      { title: "Habari?", statement: "Jibu ni Habari njema, Vizuri, Salama au Poa." },
      { title: "Asante", statement: "Asante ni neno la shukrani." },
      { title: "Samahani", statement: "Samahani ni neno la kuomba msamaha." },
      { title: "Tafadhali", statement: "Tafadhali ni neno la kuomba kwa heshima." },
    ],
    workedExample: {
      problem: "Mwanamke anakupa kitabu. Unamwambia nini kwa heshima?",
      diagram: adabuTable,
      steps: [
        "Alikupa kitu, unashukuru.",
        "Neno la shukrani ni Asante.",
        "Kwa heshima zaidi unasema Asante sana.",
      ],
      answer: "Asante sana!",
    },
    commonMistakes: [
      "Kuchanganya Asante na Samahani",
      "Kusahau kusema Tafadhali unapomuomba mtu kitu",
      "Kutokujibu Habari? kwa habari njema",
    ],
    realLifeLink:
      "Ukitumia maneno ya adabu unapozungumza na watu, watakupenda na kukusaidia.",
    diagrams: [adabuTable, majibuTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Adabu",
      statement: "Adabu ni maneno ya heshima tunayotumia unapozungumza na mtu.",
    },
    {
      kind: "convention",
      title: "Maneno ya adabu",
      statement: "Tafadhali kwa kuomba, Asante kwa kushukuru, Samahani kwa msamaha, Polepole kwa pole taratibu.",
    },
  ],
  questions: [
    q1(
      "k1a-majibu-01",
      "foundation",
      "'Asante' inamaanisha nini?",
      mcq(
        [
          "Pole",
          "Kushukuru",
          "Msamaha",
          "Kuomba",
        ],
        1,
      ),
      "Kushukuru",
      ["Asante ni neno la shukrani.", "Tunaliwasikia tunaposhukuru."],
    ),
    q1(
      "k1a-majibu-02",
      "foundation",
      "'Asante sana' ni neno la?",
      mcq(
        [
          "Kushukuru sana",
          "Kuomba",
          "Kuagana",
          "Kukaribisha",
        ],
        0,
      ),
      "Kushukuru sana",
      ["Asante sana ni shukrani kubwa.", "Sana inaongeza nguvu."],
    ),
    q1(
      "k1a-majibu-03",
      "foundation",
      "'Samahani' inamaanisha nini?",
      mcq(
        [
          "Pole",
          "Msamaha",
          "Shukrani",
          "Habarinjo",
        ],
        1,
      ),
      "Msamaha",
      ["Samahani ni neno la kuomba msamaha.", "Tunaliwasikia tunapotaka kusamehewa."],
    ),
    q1(
      "k1a-majibu-04",
      "foundation",
      "'Tafadhali' inamaanisha nini?",
      mcq(
        [
          "Kushukuru",
          "Kuomba kwa heshima",
          "Kuagana",
          "Kukaribisha",
        ],
        1,
      ),
      "Kuomba kwa heshima",
      ["Tafadhali ni neno la kuomba kwa heshima.", "Tunaomba kitu tunaanzisha na Tafadhali."],
    ),
    q1(
      "k1a-majibu-05",
      "foundation",
      "'Pole' tunamwamkia nani?",
      mcq(
        [
          "Mtu aliyefurahi",
          "Mtu aliyepata shida",
          "Mtu anayekula",
          "Mtu anayelala",
        ],
        1,
      ),
      "Mtu aliyepata shida",
      ["Pole ni neno la heshima kwa mtu aliyepata shida.", "Polepole ni pole kwa taratibu."],
    ),
    q1(
      "k1a-majibu-06",
      "foundation",
      "'Polepole' linamaanisha nini?",
      mcq(
        [
          "Haraka sana",
          "Pole kwa taratibu",
          "Asante",
          "Kwaheri",
        ],
        1,
      ),
      "Pole kwa taratibu",
      ["Polepole ni pole kwa taratibu.", "Linaonyesha pole pole si pole kali."],
    ),
    q1(
      "k1a-majibu-07",
      "foundation",
      "'Karibu' ni jibu la neno gani?",
      mcq(["Asante", "Tafadhali", "Samahani", "Kwaheri"], 0),
      "Asante",
      ["Asante hujibiwa kwa Karibu.", "Karibu ina maana ya unapoeiduka."],
    ),
    q1(
      "k1a-majibu-08",
      "foundation",
      "'Sawa' ni jibu la neno gani?",
      mcq(["Pole", "Asante", "Tafadhali", "Kwaheri"], 0),
      "Pole",
      ["Pole hujibiwa kwa Sawa.", "Sawa ina maana ya sawa sawa."],
    ),
    q1(
      "k1a-majibu-09",
      "foundation",
      "'Kwaheri' inamaanisha nini?",
      mcq(
        [
          "Karibu",
          "Kwa heri",
          "Asante",
          "Pole",
        ],
        1,
      ),
      "Kwa heri",
      ["Kwaheri ni neno la kuagana.", "Tunatamani mtu heri anaondoka."],
    ),
    q1(
      "k1a-majibu-10",
      "foundation",
      "'Habari njema!' ni jibu la maamkizi gani?",
      mcq(["Kwaheri", "Habari?", "Tafadhali", "Asante"], 1),
      "Habari?",
      ["Habari? hujibiwa kwa Habari njema au Habari za ...!", "Ni majibu ya kawaida."],
    ),
    q1(
      "k1a-majibu-11",
      "foundation",
      "Andika neno la shukrani unapopokea zawadi.",
      text(["asante", "asante sana"]),
      "Asante / Asante sana",
      ["Asante ni neno la shukrani.", "Asante sana ni shukrani kubwa."],
    ),
    q1(
      "k1a-majibu-12",
      "standard",
      "'Tafadhali nipe kitabu' ni sentensi ya aina gani?",
      mcq(
        [
          "Ya heshima",
          "Ya ghadhabu",
          "Ya huzuni",
          "Ya furaha",
        ],
        0,
      ),
      "Ya heshima",
      ["Tafadhali inafanya ombi liwe la heshima.", "Tunaomba kwa heshima."],
    ),
    q1(
      "k1a-majibu-13",
      "standard",
      "'Nipe kitabu' bila Tafadhali ni sentensi ya?",
      mcq(
        [
          "Heshima",
          "Si ya heshima",
          "Shukrani",
          "Msamaha",
        ],
        1,
      ),
      "Si ya heshima",
      ["Tafadhali inafanya sentensi kuwa ya heshima.", "Bila tafadhali ni ghafla."],
    ),
    q1(
      "k1a-majibu-14",
      "standard",
      "Andika neno la msamaha unapokosa mtu.",
      text(["samahani", "pole"]),
      "Samahani",
      ["Samahani ni neno la msamaha.", "Pole pia hufanana kidogo."],
    ),
    q1(
      "k1a-majibu-15",
      "standard",
      "'Ngoja' inamaanisha nini?",
      mcq(
        [
          "Haraka",
          "Subiri",
          "Sema",
          "Sikiliza",
        ],
        1,
      ),
      "Subiri",
      ["Ngoja inamaanisha kusubiri.", "Tunaiwasikia tunamwambia mtu asubiri."],
    ),
    q1(
      "k1a-majibu-16",
      "standard",
      "Soma: 'Amina: Asante kwa kitabu. Juma: Karibu.' Amina alimshukuru Juma kwa nini?",
      mcq(["Kalamu", "Kitabu", "Meza", "Kiti"], 1),
      "Kitabu",
      ["Amina alisema Asante kwa kitabu.", "Alishukuru kwa kitabu."],
      passage(
        "dialogue",
        [
          "Amina: Asante kwa kitabu.",
          "Juma: Karibu.",
        ],
        { title: "Shukrani kwa kitabu" },
      ),
    ),
    q1(
      "k1a-majibu-17",
      "standard",
      "'Bwana Juma' ni?",
      mcq(
        [
          "Jina la heshima la mwanaume",
          "Jina la heshima la mwanamke",
          "Jina la mtoto",
          "Jina la mzee",
        ],
        0,
      ),
      "Jina la heshima la mwanaume",
      ["Bwana ni neno la heshima la mwanaume.", "K.m. Bwana Juma."],
    ),
    q1(
      "k1a-majibu-18",
      "standard",
      "'Mme Amina' ni?",
      mcq(
        [
          "Jina la heshima la mwanaume",
          "Jina la heshima la mwanamke",
          "Jina la mtoto",
          "Jina la rafiki",
        ],
        1,
      ),
      "Jina la heshima la mwanamke",
      ["Mme ni neno la heshima la mwanamke.", "K.m. Mme Amina."],
    ),
    q1(
      "k1a-majibu-19",
      "standard",
      "'Mzee Baraka' ni?",
      mcq(
        [
          "Mwanafunzi",
          "Mzee",
          "Rafiki mdogo",
          "Mtoto",
        ],
        1,
      ),
      "Mzee",
      ["Mzee ni mtu aliyezeeka.", "Mzee Baraka ni jina la mtu mzee."],
    ),
    q1(
      "k1a-majibu-20",
      "standard",
      "Chagua sentensi yenye adabu zaidi.",
      mcq(
        [
          "Nipe kalamu.",
          "Kalamu!",
          "Tafadhali nipe kalamu.",
          "Wewe nipe kalamu.",
        ],
        2,
      ),
      "Tafadhali nipe kalamu.",
      ["Tafadhali inafanya ombi liwe la heshima.", "Nipe bila tafadhali ni ghafla."],
    ),
    bq({
      key: "k1a-majibu-21",
      difficulty: "advanced",
      prompt: "Taja maneno mawili ya adabu unayotumia unaposema na mtu.",
      answer: text([
        "asante",
        "samahani",
        "tafadhali",
        "polepole",
      ]),
      finalAnswer: "e.g. Asante na Samahani",
      steps: [
        ["Maneno ya adabu ni Asante, Samahani, Tafadhali, Polepole, Pole.", "Zote ni ya heshima.", "B1"],
        ["Taja mbili tofauti, k.m. Asante na Samahani.", "Moja kwa moja kwa kila neno sahihi.", "A1"],
      ],
      notes: ["Asante, Samahani, Tafadhali, Pole, Polepole, Karibu, Kwaheri"],
    }),
    q1(
      "k1a-majibu-22",
      "advanced",
      "'Samahani' hutumika wakati gani?",
      mcq(
        [
          "Unapomshukuru mtu",
          "Unapokosea au kutegemea mtu",
          "Unapokaribisha mtu",
          "Unapoanakwa mtu",
        ],
        1,
      ),
      "Unapokosea au kutegemea mtu",
      ["Samahani ni msamaha.", "Tunaitumia tunapotaka kusamehewa."],
    ),
    q1(
      "k1a-majibu-23",
      "advanced",
      "'Habari mbaya' ni jibu sahihi la 'Habari?'?",
      mcq(
        [
          "Ni kweli",
          "Si kweli",
          "Sawa",
          "Asante",
        ],
        1,
      ),
      "Si kweli",
      ["Habari? hujibiwa kwa Habari njema, si Habari mbaya.", "Habari mbaya si jibu la kawaida."],
    ),
    q1(
      "k1a-majibu-24",
      "advanced",
      "Sentensi gani inaonyesha heshima zaidi?",
      mcq(
        [
          "Nipe kitabu haraka.",
          "Tafadhali nipe kitabu.",
          "Nipe kitabu.",
          "Kitabu nipe.",
        ],
        1,
      ),
      "Tafadhali nipe kitabu.",
      ["Tafadhali inafanya sentensi iwe ya heshima.", "Ombi zuri huanza na tafadhali."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Mawasiliano                                          */
/* ------------------------------------------------------------------ */

/* --- Concept 3: Maneno ya Mawasiliano --- */

const manenoMawasiliano = makeConcept({
  slug: "maneno-mawasiliano",
  title: "Maneno ya Mawasiliano",
  summary:
    "Maneno tunaotoa tunaposema, kusikiliza, kuomba na kujibu. Jifunze sentensi za mawasiliano.",
  lesson: {
    objectives: [
      "Kutaja maneno ya mawasiliano",
      "Kueleza maana ya maneno kama Sema, Sikiliza, Jibu, Andika",
      "Kutengeneza sentensi za mawasiliano",
    ],
    explanation: [
      "Mawasiliano ni kuongea, kusikiliza na kujibu. Tunatumia maneno kama Sema, Sikiliza, Jibu, Andika, Fungua, Funga na Subiri.",
      "Sema inamaanisha kuongea. Sikiliza inamaanisha kusikiliza kwa makini. Jibu inamaanisha kujibu. Andika inamaanisha kuandika. Subiri inamaanisha kusubiri.",
      "Tunapotumia maneno haya tunafanya mawasiliano kuwa mazuri. Kwa mfano, mwalimu anasema 'Sikiliza!' sisi tunasikiliza. Mwanzisha anasema 'Jibu swali' tunajibu.",
      "Tunapozungumza na mtu tunatumia maneno ya adabu pamoja na maneno ya mawasiliano. 'Tafadhali sikiliza' ni sentensi ya heshima na ya mawasiliano.",
    ],
    keyFacts: [
      { title: "Mawasiliano", statement: "Mawasiliano ni kuongea, kusikiliza na kujibu." },
      { title: "Sema", statement: "Sema ni kuongea." },
      { title: "Sikiliza", statement: "Sikiliza ni kusikiliza kwa makini." },
      { title: "Subiri", statement: "Subiri ni kusubiri." },
    ],
    workedExample: {
      problem: "Mwalimu anasema 'Sikiliza!' Unafanya nini?",
      steps: [
        "Sikiliza ni kusikiliza kwa makini.",
        "Mwalimu anatuambia tukae na kusikiliza.",
        "Tunasikiliza maneno ya mwalimu.",
      ],
      answer: "Tunasikiliza maneno ya mwalimu.",
    },
    commonMistakes: [
      "Kuchanganya Sema na Sikiliza",
      "Kufanya mawasiliano bila kusikiliza",
      "Kutoa sentensi isiyofuatana na maana ya neno",
    ],
    realLifeLink:
      "Unapotumia maneno ya mawasiliano unapozungumza na mtu, mazungumzo huwa mazuri.",
    diagrams: [adabuTable, passage(
      "dialogue",
      [
        "Mwalimu: Sikiliza!",
        "Mwanafunzi: Ndio, tunasikiliza.",
      ],
      { title: "Sikiliza mwalimu" },
    )],
  },
  principles: [
    {
      kind: "definition",
      title: "Mawasiliano",
      statement: "Mawasiliano ni kuongea, kusikiliza na kujibu.",
    },
    {
      kind: "definition",
      title: "Sema na Sikiliza",
      statement: "Sema ni kuongea; Sikiliza ni kusikiliza kwa makini.",
    },
  ],
  questions: [
    q1(
      "k1a-maneno-01",
      "foundation",
      "'Sema' inamaanisha nini?",
      mcq(
        [
          "Kusikiliza",
          "Kuoja",
          "Kuongea",
          "Kusoma",
        ],
        2,
      ),
      "Kuongea",
      ["Sema ni kuongea.", "Tunaitumia tunaposema na mtu."],
    ),
    q1(
      "k1a-maneno-02",
      "foundation",
      "'Sikiliza' inamaanisha nini?",
      mcq(
        [
          "Kusikiliza kwa makini",
          "Kusema",
          "Kuandika",
          "Kufungua",
        ],
        0,
      ),
      "Kusikiliza kwa makini",
      ["Sikiliza ni kusikiliza kwa makini.", "Mwalimu anatuambia Sikiliza."],
    ),
    q1(
      "k1a-maneno-03",
      "foundation",
      "'Jibu' inamaanisha nini?",
      mcq(
        [
          "Kuuliza",
          "Kujibu",
          "Kusema",
          "Kusikiliza",
        ],
        1,
      ),
      "Kujibu",
      ["Jibu ni kujibu.", "Tunajibu swali tunapoombwa."],
    ),
    q1(
      "k1a-maneno-04",
      "foundation",
      "'Andika' inamaanisha nini?",
      mcq(
        [
          "Kusoma",
          "Kuandika",
          "Kusema",
          "Kusikiliza",
        ],
        1,
      ),
      "Kuandika",
      ["Andika ni kuandika.", "Mwalimu anatuambia Andika jina lako."],
    ),
    q1(
      "k1a-maneno-05",
      "foundation",
      "'Subiri' inamaanisha nini?",
      mcq(
        [
          "Haraka",
          "Kusubiri",
          "Kuondoka",
          "Kukaa",
        ],
        1,
      ),
      "Kusubiri",
      ["Subiri ni kusubiri.", "Ngoja na Subiri ni maneno yanayofanana."],
    ),
    q1(
      "k1a-maneno-06",
      "foundation",
      "'Fungua' inamaanisha nini?",
      mcq(
        [
          "Kufunga",
          "Kufungua",
          "Kufundisha",
          "Kusoma",
        ],
        1,
      ),
      "Kufungua",
      ["Fungua ni kufungua.", "Tunafungua mlango au dirisha."],
    ),
    q1(
      "k1a-maneno-07",
      "foundation",
      "'Funga' inamaanisha nini?",
      mcq(
        [
          "Kufungua",
          "Kufunga",
          "Kufundisha",
          "Kusikiliza",
        ],
        1,
      ),
      "Kufunga",
      ["Funga ni kufunga.", "Tunafunga mlango baada ya kuingia."],
    ),
    q1(
      "k1a-maneno-08",
      "foundation",
      "'Angalia' inamaanisha nini?",
      mcq(
        [
          "Kusikiliza",
          "Kutazama",
          "Kuandika",
          "Kusema",
        ],
        1,
      ),
      "Kutazama",
      ["Angalia ni kutazama.", "Tunatazama ubao wa mwalimu."],
    ),
    q1(
      "k1a-maneno-09",
      "foundation",
      "'Niambie' inamaanisha nini?",
      mcq(
        [
          "Niambie",
          "Usiniseme",
          "Amsha",
          "Kusikiliza",
        ],
        0,
      ),
      "Niambie",
      ["Niambie inamaanisha niambie / nifanye kujua.", "Tunaita mtu 'niambie'."],
    ),
    q1(
      "k1a-maneno-10",
      "foundation",
      "'Haraka' inamaanisha nini?",
      mcq(
        [
          "Polepole",
          "Subiri",
          "Kwa kasi",
          "Kwa pole",
        ],
        2,
      ),
      "Kwa kasi",
      ["Haraka ni kwa kasi.", "Polepole ni pole kwa taratibu."],
    ),
    q1(
      "k1a-maneno-11",
      "foundation",
      "Andika neno linalomaanisha kusikiliza kwa makini.",
      text(["sikiliza"]),
      "Sikiliza",
      ["Sikiliza ni kusikiliza kwa makini.", "Neno ni sikiliza."],
    ),
    q1(
      "k1a-maneno-12",
      "standard",
      "'Sema polepole' inamaanisha nini?",
      mcq(
        [
          "Sema kwa sauti kubwa",
          "Sema kwa taratibu",
          "Usiseme",
          "Sema polepole",
        ],
        1,
      ),
      "Sema kwa taratibu",
      ["Polepole ina maana ya pole kwa taratibu.", "Sema polepole ni kwa taratibu."],
    ),
    q1(
      "k1a-maneno-13",
      "standard",
      "Andika sentensi ya kuomba kitabu kwa heshima.",
      text(["tafadhali nipe kitabu"]),
      "Tafadhali nipe kitabu.",
      ["Tafadhali nipe kitabu ni sentensi ya heshima.", "Tunaanza na Tafadhali."],
    ),
    q1(
      "k1a-maneno-14",
      "standard",
      "'Subiri kidogo' inamaanisha?",
      mcq(
        [
          "Haraka",
          "Subiri",
          "Ondoka",
          "Sema",
        ],
        1,
      ),
      "Subiri",
      ["Subiri ni kusubiri.", "Kidogo inaongeza kidogo tu."],
    ),
    q1(
      "k1a-maneno-15",
      "standard",
      "Chagua sentensi sahihi ya mawasiliano.",
      mcq(
        [
          "Sema haraka!",
          "Tulia!",
          "Sikiliza maneno ya mwalimu.",
          "Funga haraka!",
        ],
        2,
      ),
      "Sikiliza maneno ya mwalimu.",
      ["Sikiliza maneno ya mwalimu ni sentensi ya mawasiliano sahihi.", "Inafundisha kusikiliza."],
      sentenceSim(["Sikiliza", "maneno", "ya", "mwalimu."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k1a-maneno-16",
      "standard",
      "Mwalimu anasema 'Jibu swali'. Unafanya nini?",
      mcq(
        [
          "Uliza swali",
          "Ujibu swali",
          "Andika swali",
          "Funga kitabu",
        ],
        1,
      ),
      "Ujibu swali",
      ["Jibu ni kujibu.", "Mwalimu anatuambia tujibu swali."],
    ),
    q1(
      "k1a-maneno-17",
      "standard",
      "'Tulia' tunatumia wakati gani?",
      mcq(
        [
          "Tunaposema na mtu",
          "Tunapohitaji kimya",
          "Tunapokula",
          "Tunapokimbia",
        ],
        1,
      ),
      "Tunapohitaji kimya",
      ["Tulia ni utulie / tumia kimya.", "Mwalimu anatuambia Tulia darasani."],
    ),
    q1(
      "k1a-maneno-18",
      "standard",
      "Soma: 'Mwalimu: Sikiliza! Mwanafunzi: Ndio, tunasikiliza.' Mwanafunzi alitoa nini?",
      mcq(
        [
          "Swali",
          "Ndivyo",
          "Asante",
          "Kwaheri",
        ],
        1,
      ),
      "Ndivyo",
      ["Mwanafunzi alisema Ndio, tunasikiliza.", "Ndivyo ni jibu la kukubali."],
      passage(
        "dialogue",
        [
          "Mwalimu: Sikiliza!",
          "Mwanafunzi: Ndio, tunasikiliza.",
        ],
        { title: "Sikiliza" },
      ),
    ),
    q1(
      "k1a-maneno-19",
      "standard",
      "'Sema' na 'Sikiliza' ni?",
      mcq(
        [
          "Maneno yanayofanana",
          "Maneno yanayokinzana",
          "Maneno ya kula",
          "Maneno ya kulala",
        ],
        1,
      ),
      "Maneno yanayokinzana",
      ["Sema ni kuongea, Sikiliza ni kusikiliza.", "Moja ni kusema, nyingine kusikiliza."],
    ),
    q1(
      "k1a-maneno-20",
      "standard",
      "'Jibu' na 'Uliza' ni?",
      mcq(
        [
          "Maneno yanayofanana",
          "Maneno yanayokinzana",
          "Maneno ya kula",
          "Maneno ya kulala",
        ],
        1,
      ),
      "Maneno yanayokinzana",
      ["Jibu ni kujibu, Uliza ni kuuliza.", "Moja ni kujibu, nyingine kuuliza."],
    ),
    bq({
      key: "k1a-maneno-21",
      difficulty: "advanced",
      prompt: "Taja maneno mawili unayotumia unaposema na rafiki.",
      answer: text([
        "sema",
        "sikiliza",
        "jibu",
        "andika",
      ]),
      finalAnswer: "e.g. Sema na Sikiliza",
      steps: [
        ["Maneno ya mawasiliano ni Sema, Sikiliza, Jibu, Andika, Subiri.", "Zote hutumika mawasiliano.", "B1"],
        ["Taja mawili tofauti.", "Moja kwa moja kwa kila neno sahihi.", "A1"],
      ],
      notes: ["Sema, Sikiliza, Jibu, Andika, Subiri, Fungua, Funga, Angalia"],
    }),
    q1(
      "k1a-maneno-22",
      "advanced",
      "'Niambie' ni sentensi ya?",
      mcq(
        [
          "Kusikiliza",
          "Kuuliza mtu",
          "Kujibu",
          "Kusema",
        ],
        1,
      ),
      "Kuuliza mtu",
      ["Niambie inamaanisha niambie / nifanye kujua.", "Tunaita mtu 'niambie'."],
    ),
    q1(
      "k1a-maneno-23",
      "advanced",
      "Unaposema 'Asante' rafiki anajibu 'Karibu'. Ni kweli?",
      mcq(["Ni kweli", "Si kweli"], 0),
      "Ni kweli",
      ["Asante hujibiwa kwa Karibu.", "Ni majibu ya kawaida ya shukrani."],
    ),
    q1(
      "k1a-maneno-24",
      "advanced",
      "Sentensi gani inaonyesha mawasiliano mazuri?",
      mcq(
        [
          "Sema haraka!",
          "Funga haraka!",
          "Sikiliza kwa makini.",
          "Andika polepole.",
        ],
        2,
      ),
      "Sikiliza kwa makini.",
      ["Sikiliza kwa makini ni mawasiliano mazuri.", "Tunapoulizwa tukae na kusikiliza."],
    ),
  ],
});

/* --- Concept 4: Mawasiliano Shuleni --- */

const mawasilianoShuleni = makeConcept({
  slug: "mawasiliano-shuleni",
  title: "Mawasiliano Shuleni",
  summary:
    "Jifunze maneno ya shuleni na vitu tunavyotumia darasani. Tunazungumza na mwalimu na wanafunzi.",
  lesson: {
    objectives: [
      "Kutaja vitu vya shuleni",
      "Kueleza watu wa shuleni kama mwalimu na mwanafunzi",
      "Kutoa sentensi za shuleni",
    ],
    explanation: [
      "Shuleni kuna watu na vitu. Mwalimu ni mtu anayefundisha. Mwanafunzi ni mtu anayesoma. Darasa ni chumba cha kusoma.",
      "Vitu vya shuleni ni kitabu, kalamu, ubao, kiti, meza, herufi na namba. Tunatumia kitabu kusoma, kalamu kuandika, ubao kwa mwalimu kuandika.",
      "Tunapozungumza shuleni tunatumia sentensi kama 'Habari mwalimu', 'Ndio darasa', 'Mwalimu anaandika ubao'. Tunatumia maneno ya adabu na mawasiliano.",
      "Tunaposema na mwalimu tunamwambia mwalimu. Tunaposema na rafiki tunamwambia jina lake. Mawasiliano shuleni hufanya shule iwe nzuri.",
    ],
    keyFacts: [
      { title: "Darasa", statement: "Darasa ni chumba cha kusoma." },
      { title: "Mwalimu", statement: "Mwalimu ni mtu anayefundisha." },
      { title: "Mwanafunzi", statement: "Mwanafunzi ni mtu anayesoma shuleni." },
      { title: "Ubao", statement: "Ubao ni eneo la mwalimu kuandika." },
    ],
    workedExample: {
      problem: "Mwalimu anaandika herufi kwenye ubao. Unafanya nini?",
      diagram: shuleTable,
      steps: [
        "Ubao ni eneo la mwalimu kuandika.",
        "Mwalimu anaandika herufi.",
        "Tunatazama ubao kusoma herufi.",
      ],
      answer: "Tunatazama ubao kusoma herufi.",
    },
    commonMistakes: [
      "Kuchanganya mwalimu na mwanafunzi",
      "Kudhani ubao ni kiti au kitabu",
      "Kutotumia maneno ya adabu unapozungumza na mwalimu",
    ],
    realLifeLink:
      "Unapotumia maneno ya shuleni unapozungumza na mwalimu na wanafunzi, mawasiliano ni mazuri.",
    diagrams: [shuleTable, passage(
      "dialogue",
      [
        "Mwalimu: Habari za asubuhi!",
        "Mwanafunzi: Habari za asubuhi, mwalimu!",
      ],
      { title: "Mawasiliano shuleni" },
    )],
  },
  principles: [
    {
      kind: "definition",
      title: "Darasa",
      statement: "Darasa ni chumba cha kusoma.",
    },
    {
      kind: "definition",
      title: "Mwalimu na Mwanafunzi",
      statement: "Mwalimu anafundisha; Mwanafunzi anasoma.",
    },
  ],
  questions: [
    q1(
      "k1a-shuleni-01",
      "foundation",
      "'Darasa' ni?",
      mcq(
        [
          "Chumba cha kusoma",
          "Chumba cha kulala",
          "Chumba cha kupika",
          "Chumba cha kuoga",
        ],
        0,
      ),
      "Chumba cha kusoma",
      ["Darasa ni chumba cha kusoma.", "Darasani tuna somo."],
    ),
    q1(
      "k1a-shuleni-02",
      "foundation",
      "'Mwalimu' ni mtu gani?",
      mcq(
        [
          "Mtu anayesoma",
          "Mtu anayefundisha",
          "Mtu anayepika",
          "Mtu anayelala",
        ],
        1,
      ),
      "Mtu anayefundisha",
      ["Mwalimu ni mtu anayefundisha.", "Anatufundisha somo."],
    ),
    q1(
      "k1a-shuleni-03",
      "foundation",
      "'Mwanafunzi' ni mtu gani?",
      mcq(
        [
          "Mtu anayefundisha",
          "Mtu anayesoma shuleni",
          "Mtu anayepika",
          "Mtu anayelala",
        ],
        1,
      ),
      "Mtu anayesoma shuleni",
      ["Mwanafunzi ni mtu anayesoma shuleni.", "Yeye ni sisi darasani."],
    ),
    q1(
      "k1a-shuleni-04",
      "foundation",
      "'Ubao' ni?",
      mcq(
        [
          "Eneo la mwalimu kuandika",
          "Kiti cha kukaa",
          "Meza ya kulia",
          "Kitabu cha kusoma",
        ],
        0,
      ),
      "Eneo la mwalimu kuandika",
      ["Ubao ni eneo la mwalimu kuandika.", "Herufi huandikwa ubao."],
    ),
    q1(
      "k1a-shuleni-05",
      "foundation",
      "'Kitabu' ni?",
      mcq(
        [
          "Kitu cha kulala",
          "Kitu cha kusoma",
          "Kitu cha kuogelea",
          "Kitu cha kupika",
        ],
        1,
      ),
      "Kitu cha kusoma",
      ["Kitabu ni kitu cha kusoma.", "Tunasoma kitabu darasani."],
    ),
    q1(
      "k1a-shuleni-06",
      "foundation",
      "'Kalamu' ni?",
      mcq(
        [
          "Kitu cha kusoma",
          "Kitu cha kuandika",
          "Kitu cha kukaa",
          "Kitu cha kulala",
        ],
        1,
      ),
      "Kitu cha kuandika",
      ["Kalamu ni kitu cha kuandika.", "Tunatumia kalamu kuandika."],
    ),
    q1(
      "k1a-shuleni-07",
      "foundation",
      "Andika neno linalomaanisha chumba cha kusoma.",
      text(["darasa"]),
      "Darasa",
      ["Darasa ni chumba cha kusoma.", "Neno ni darasa."],
    ),
    q1(
      "k1a-shuleni-08",
      "foundation",
      "'Shuleni' ni mahali gani?",
      mcq(
        [
          "Nyumbani",
          "Shuleni",
          "Sokoni",
          "Mbugani",
        ],
        1,
      ),
      "Shuleni",
      ["Shuleni ni mahali pa kusoma.", "Shuleni tuna somo."],
    ),
    q1(
      "k1a-shuleni-09",
      "foundation",
      "'Darasani' ni mahali gani?",
      mcq(
        [
          "Nyumbani",
          "Darasani",
          "Sokoni",
          "Mbugani",
        ],
        1,
      ),
      "Darasani",
      ["Darasani ni mahali pa somo.", "Tunakuwa darasani kila siku."],
    ),
    q1(
      "k1a-shuleni-10",
      "foundation",
      "'Meza' ni?",
      mcq(
        [
          "Kiti cha kukaa",
          "Meza ya mwalimu au kiti",
          "Kitabu cha kusoma",
          "Ubao wa kuandika",
        ],
        1,
      ),
      "Meza ya mwalimu au kiti",
      ["Meza ni meza ya mwalimu au kiti.", "Mwalimu anaandika juu ya meza."],
    ),
    q1(
      "k1a-shuleni-11",
      "foundation",
      "'Kiti' ni?",
      mcq(
        [
          "Kitu cha kulala",
          "Kitu cha kukaa",
          "Kitu cha kusoma",
          "Kitu cha kuandika",
        ],
        1,
      ),
      "Kitu cha kukaa",
      ["Kiti ni kitu cha kukaa.", "Tunakaa kwenye kiti darasani."],
    ),
    q1(
      "k1a-shuleni-12",
      "foundation",
      "'Herufi' ni?",
      mcq(
        [
          "Namba za kuhesabu",
          "Herufi za kuandika",
          "Maneno ya kusoma",
          "Vitu vya shuleni",
        ],
        1,
      ),
      "Herufi za kuandika",
      ["Herufi ni alama za kuandika.", "a, e, i, o, u ni vokali."],
    ),
    q1(
      "k1a-shuleni-13",
      "standard",
      "'Ndio darasa' ni sentensi sahihi?",
      mcq(
        [
          "Si sahihi",
          "Sahihi",
          "Sawa",
          "Asante",
        ],
        1,
      ),
      "Sahihi",
      ["Ndio darasa ni sentensi sahihi.", "Darasa ni mahali pa somo."],
    ),
    q1(
      "k1a-shuleni-14",
      "standard",
      "Andika sentensi 'Hii ni darasa.'",
      text([
        "hii ni darasa",
        "hii ni darasa.",
        "hii ni darasa la kwanza",
      ]),
      "Hii ni darasa.",
      ["Hii ni darasa ni sentensi sahihi.", "Inaonyesha darasa ni mahali pa somo."],
    ),
    q1(
      "k1a-shuleni-15",
      "standard",
      "Chagua sentensi sahihi. (pangilia maneno)",
      mcq(
        [
          "Mwalimu anaandika ubao.",
          "Anaandika mwalimu ubao.",
          "Ubao anaandika mwalimu.",
          "Mwalimu ubao anaandika.",
        ],
        0,
      ),
      "Mwalimu anaandika ubao.",
      ["Sentensi sahihi ni Mwalimu anaandika ubao.", "Mwalimu anafanya kitendo."],
      sentenceSim(["Mwalimu", "anaandika", "ubao."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k1a-shuleni-16",
      "standard",
      "'Kitabu kiko wapi?' Una unajibu?",
      mcq(
        [
          "Kwenye meza",
          "Kwenye kiti",
          "Kwenye ubao",
          "Kwenye darasa",
        ],
        0,
      ),
      "Kwenye meza",
      ["Kitabu kiko kwenye meza.", "Meza ni mahali pa vitu vya kusoma."],
    ),
    q1(
      "k1a-shuleni-17",
      "standard",
      "Mwalimu anasema 'Andika'. Unafanya nini?",
      mcq(
        [
          "Uliza",
          "Uandike",
          "Usome",
          "Ufunde",
        ],
        1,
      ),
      "Uandike",
      ["Andika ni kuandika.", "Mwalimu anatuambia tuandike."],
    ),
    q1(
      "k1a-shuleni-18",
      "standard",
      "'Ndio' ni jibu la swali la aina gani?",
      mcq(
        [
          "Swali la nani",
          "Swali la ndiyo au hapana",
          "Swali la wapi",
          "Swali la lini",
        ],
        1,
      ),
      "Swali la ndiyo au hapana",
      ["Ndio ni jibu la swali la ndiyo au hapana.", "Tunajibu Ndiyo au Hapana."],
    ),
    q1(
      "k1a-shuleni-19",
      "standard",
      "'Darasani tuna somo' ni sentensi sahihi?",
      mcq(
        [
          "Sahihi",
          "Si sahihi",
          "Sawa",
          "Asante",
        ],
        0,
      ),
      "Sahihi",
      ["Darasani tuna somo ni sentensi sahihi.", "Darasani ni mahali pa somo."],
    ),
    q1(
      "k1a-shuleni-20",
      "standard",
      "'Somo' ni?",
      mcq(
        [
          "Chumba cha kulala",
          "Somo / somo la kufundishwa",
          "Kiti cha kukaa",
          "Meza ya kulia",
        ],
        1,
      ),
      "Somo / somo la kufundishwa",
      ["Somo ni somo la kufundishwa.", "Tunafundishwa somo shuleni."],
    ),
    bq({
      key: "k1a-shuleni-21",
      difficulty: "advanced",
      prompt: "Taja vitu viwili unavyotumia darasani.",
      answer: text([
        "kitabu",
        "kalamu",
        "kiti",
        "meza",
        "ubao",
      ]),
      finalAnswer: "e.g. Kitabu na Kalamu",
      steps: [
        ["Vitu vya darasani ni kitabu, kalamu, kiti, meza, ubao.", "Zote hutumika shuleni.", "B1"],
        ["Taja viwili tofauti.", "Moja kwa moja kwa kila kitu sahihi.", "A1"],
      ],
      notes: ["Kitabu, kalamu, kiti, meza, ubao, herufi, namba"],
    }),
    q1(
      "k1a-shuleni-22",
      "advanced",
      "'Mwalimu anaandika ubao' ni sentensi ya?",
      mcq(
        [
          "Kusoma",
          "Kuandika",
          "Kufundisha",
          "Kukulala",
        ],
        1,
      ),
      "Kuandika",
      ["Mwalimu anaandika ubao.", "Anaandika herufi au namba."],
    ),
    q1(
      "k1a-shuleni-23",
      "advanced",
      "Chagua sentensi sahihi.",
      mcq(
        [
          "Darasani tuna somo.",
          "Somo darasani tuna.",
          "Darasani somo tuna.",
          "Tuna somo darasani.",
        ],
        0,
      ),
      "Darasani tuna somo.",
      ["Darasani tuna somo ni sentensi sahihi.", "Inamaanisha tunasoma somo darasani."],
    ),
    q1(
      "k1a-shuleni-24",
      "advanced",
      "'Mwalimu anaandika ubao' inamaanisha nini?",
      mcq(
        [
          "Mwalimu anasoma kitabu",
          "Mwalimu anaandika herufi au namba",
          "Mwalimu anakula",
          "Mwalimu analala",
        ],
        1,
      ),
      "Mwalimu anaandika herufi au namba",
      ["Mwalimu anaandika ubao.", "Anaandika herufi au namba kwa wanafunzi."],
    ),
  ],
});

/* --- Concept 5: Uhusiano --- */

const uhusiano = makeConcept({
  slug: "uhusiano",
  title: "Uhusiano",
  summary:
    "Jifunze watu wa nyumbani na uhusiano wetu. Ndugu, rafiki, mama, baba, bibi na babu ni watu tunawapenda.",
  lesson: {
    objectives: [
      "Kutaja watu wa nyumbani",
      "Kueleza maana ya ndugu na rafiki",
      "Kutoa sentensi za uhusiano",
    ],
    explanation: [
      "Uhusiano ni uhusiano wetu na watu. Nyumbani kuna mama, baba, kaka, dada, bibi na babu. Tunawapenda wote.",
      "Ndugu ni kaka, dada au rafiki. Rafiki ni mtu unayempenda sana. Mama, baba, kaka, dada ni familia yetu. Bibi na babu ni wazazi wakongwe.",
      "Tunatumia maneno kama kupenda, kusalimia, kusaidia, kutoa na kupokea. 'Ninampenda mama' inamaanisha ninampenda mama yangu. 'Tunapendana' inamaanisha tunapendana.",
      "Tunaposema na familia tunatumia maneno ya adabu. Tunawaambia asante tunapopokea kitu, pole tunapoomba msamaha, na tunawasalimu watu tunapoanza mazungumzo.",
    ],
    keyFacts: [
      { title: "Ndugu", statement: "Ndugu ni kaka, dada au rafiki." },
      { title: "Rafiki", statement: "Rafiki ni mtu unayempenda." },
      { title: "Familia", statement: "Mama, baba, kaka, dada ni familia." },
      { title: "Kupenda", statement: "Kupenda ni kumpenda mtu." },
    ],
    workedExample: {
      problem: "Dada yako anapika. Unampa nini?",
      diagram: familiaTable,
      steps: [
        "Dada ni ndugu yetu.",
        "Tunampenda dada yetu.",
        "Tunamshukuru kwa kupika.",
      ],
      answer: "Tunampenda na kumshukuru dada yetu.",
    },
    commonMistakes: [
      "Kuchanganya ndugu na rafiki",
      "Kusahau kumshukuru mtu unapopokea kitu",
      "Kutoa sentensi isiyofuatana na maana ya neno",
    ],
    realLifeLink:
      "Unapopenda na kushughulika na familia, nyumbani huwa furaha.",
    diagrams: [familiaTable, passage(
      "dialogue",
      [
        "Dada: Nimekupika ugali.",
        "Kaka: Asante dada yangu.",
      ],
      { title: "Familia na uhusiano" },
    )],
  },
  principles: [
    {
      kind: "definition",
      title: "Ndugu",
      statement: "Ndugu ni kaka, dada au rafiki.",
    },
    {
      kind: "definition",
      title: "Rafiki",
      statement: "Rafiki ni mtu unayempenda.",
    },
    {
      kind: "convention",
      title: "Maneno ya uhusiano",
      statement: "Kupenda ni kumpenda; Kusalimu ni kusalimia; Kusaidia ni kusaidia mtu.",
    },
  ],
  questions: [
    q1(
      "k1a-uhusiano-01",
      "foundation",
      "'Ndugu' ni?",
      mcq(
        [
          "Kaka au dada",
          "Mwalimu",
          "Mzee",
          "Mtoto",
        ],
        0,
      ),
      "Kaka au dada",
      ["Ndugu ni kaka, dada au rafiki.", "Ndugu ni ndugu yetu."],
    ),
    q1(
      "k1a-uhusiano-02",
      "foundation",
      "'Rafiki' ni mtu gani?",
      mcq(
        [
          "Mtu unayemchukia",
          "Mtu unayempenda",
          "Mtu anayekula",
          "Mtu anayelala",
        ],
        1,
      ),
      "Mtu unayempenda",
      ["Rafiki ni mtu unayempenda.", "Tunampenda rafiki yetu."],
    ),
    q1(
      "k1a-uhusiano-03",
      "foundation",
      "'Babu' ni?",
      mcq(
        [
          "Mama ya mama",
          "Baba wa baba",
          "Kaka",
          "Dada",
        ],
        1,
      ),
      "Baba wa baba",
      ["Babu ni babu yako.", "Ni mzee wa familia."],
    ),
    q1(
      "k1a-uhusiano-04",
      "foundation",
      "'Bibi' ni?",
      mcq(
        [
          "Mama ya mama",
          "Baba wa baba",
          "Kaka",
          "Dada",
        ],
        0,
      ),
      "Mama ya mama",
      ["Bibi ni bibi yako.", "Ni mzee wa familia."],
    ),
    q1(
      "k1a-uhusiano-05",
      "foundation",
      "'Mama' ni?",
      mcq(
        [
          "Baba",
          "Mama",
          "Kaka",
          "Dada",
        ],
        1,
      ),
      "Mama",
      ["Mama ni mama yako.", "Yeye ni mama wa familia."],
    ),
    q1(
      "k1a-uhusiano-06",
      "foundation",
      "'Baba' ni?",
      mcq(
        [
          "Mama",
          "Baba",
          "Kaka",
          "Dada",
        ],
        1,
      ),
      "Baba",
      ["Baba ni baba yako.", "Yeye ni baba wa familia."],
    ),
    q1(
      "k1a-uhusiano-07",
      "foundation",
      "Andika neno linalomaanisha mtu unayempenda sana.",
      text(["rafiki"]),
      "Rafiki",
      ["Rafiki ni mtu unayempenda.", "Neno ni rafiki."],
    ),
    q1(
      "k1a-uhusiano-08",
      "foundation",
      "'Kupenda' ni?",
      mcq(
        [
          "Kuchukia",
          "Kupenda",
          "Kula",
          "Kulala",
        ],
        1,
      ),
      "Kupenda",
      ["Kupenda ni kumpenda mtu.", "Tunapenda familia yetu."],
    ),
    q1(
      "k1a-uhusiano-09",
      "foundation",
      "'Kusalimu' ni?",
      mcq(
        [
          "Kusalimia mtu",
          "Kuchukia mtu",
          "Kula kitu",
          "Kulala",
        ],
        0,
      ),
      "Kusalimia mtu",
      ["Kusalimu ni kusalimia mtu.", "Tunawasalimu watu tunapoanza mazungumzo."],
    ),
    q1(
      "k1a-uhusiano-10",
      "foundation",
      "'Kutoa' ni?",
      mcq(
        [
          "Kutoa kitu",
          "Kuchukua",
          "Kula",
          "Kulala",
        ],
        0,
      ),
      "Kutoa kitu",
      ["Kutoa ni kutoa kitu.", "Tunatoa kitu tunapompa mtu."],
    ),
    q1(
      "k1a-uhusiano-11",
      "foundation",
      "'Kupokea' ni?",
      mcq(
        [
          "Kutoa",
          "Kupokea kitu",
          "Kula",
          "Kulala",
        ],
        1,
      ),
      "Kupokea kitu",
      ["Kupokea ni kupokea kitu.", "Tunapokea kitu tunapopwa."],
    ),
    q1(
      "k1a-uhusiano-12",
      "foundation",
      "'Kusaidia' ni?",
      mcq(
        [
          "Kuchukia",
          "Kusaidia mtu",
          "Kula",
          "Kulala",
        ],
        1,
      ),
      "Kusaidia mtu",
      ["Kusaidia ni kusaidia mtu.", "Tunamsaidia rafiki yetu."],
    ),
    q1(
      "k1a-uhusiano-13",
      "standard",
      "'Ninampenda mama' inamaanisha nini?",
      mcq(
        [
          "Ninachukia mama",
          "Ninampenda mama yangu",
          "Ninamwomba mama",
          "Ninamwambia mama",
        ],
        1,
      ),
      "Ninampenda mama yangu",
      ["Ninampenda mama inamaanisha ninampenda mama yangu.", "Kupenda ni kumpenda mtu."],
    ),
    q1(
      "k1a-uhusiano-14",
      "standard",
      "Andika sentensi 'Ninampenda rafiki yangu.'",
      text([
        "ninampenda rafiki yangu",
        "ninampenda rafiki yangu.",
        "ninampenda rafiki yangu sana",
      ]),
      "Ninampenda rafiki yangu.",
      ["Ninampenda rafiki yangu ni sentensi sahihi.", "Inamaanisha ninampenda rafiki yangu."],
    ),
    q1(
      "k1a-uhusiano-15",
      "standard",
      "Chagua sentensi sahihi. (pangilia maneno)",
      mcq(
        [
          "Tunapendana kama ndugu.",
          "Kama ndugu tunapendana.",
          "Ndugu tunapendana kama.",
          "Tunapendana ndugu kama.",
        ],
        0,
      ),
      "Tunapendana kama ndugu.",
      ["Tunapendana kama ndugu ni sentensi sahihi.", "Tunapendana ni tunapendana."],
      sentenceSim(["Tunapendana", "kama", "ndugu."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "k1a-uhusiano-16",
      "standard",
      "'Dada yangu anapika' inamaanisha?",
      mcq(
        [
          "Dada yangu anasoma",
          "Dada yangu anapika",
          "Dada yangu analala",
          "Dada yangu anakula",
        ],
        1,
      ),
      "Dada yangu anapika",
      ["Dada yangu anapika inamaanisha dada yangu anapika.", "Anapika ni kupika."],
    ),
    q1(
      "k1a-uhusiano-17",
      "standard",
      "'Ndugu' inaweza kumaanisha nani?",
      mcq(
        [
          "Mwalimu tu",
          "Kaka, dada au rafiki",
          "Mzee tu",
          "Mtoto tu",
        ],
        1,
      ),
      "Kaka, dada au rafiki",
      ["Ndugu ni kaka, dada au rafiki.", "Ndugu ni ndugu yetu."],
    ),
    q1(
      "k1a-uhusiano-18",
      "standard",
      "'Babu na bibi ni' ni?",
      mcq(
        [
          "Wazazi wakongwe",
          "Watoto",
          "Wanafunzi",
          "Walimu",
        ],
        0,
      ),
      "Wazazi wakongwe",
      ["Babu na bibi ni wazazi wakongwe.", "Ni bibi na babu."],
    ),
    q1(
      "k1a-uhusiano-19",
      "standard",
      "'Tunapendana' inamaanisha nini?",
      mcq(
        [
          "Tunachukiana",
          "Tunapendana",
          "Tunakula",
          "Tunanalala",
        ],
        1,
      ),
      "Tunapendana",
      ["Tunapendana inamaanisha tunapendana.", "Ni tunapendana."],
    ),
    q1(
      "k1a-uhusiano-20",
      "standard",
      "'Ninampenda' inamaanisha nini?",
      mcq(
        [
          "Ninachukia",
          "Ninampenda",
          "Ninamwomba",
          "Ninamwambia",
        ],
        1,
      ),
      "Ninampenda",
      ["Ninampenda inamaanisha ninampenda mtu.", "Ni ninampenda."],
    ),
    bq({
      key: "k1a-uhusiano-21",
      difficulty: "advanced",
      prompt: "Taja watu wawili unawapenda nyumbani.",
      answer: text([
        "mama",
        "baba",
        "dada",
        "kaka",
        "bibi",
        "babu",
      ]),
      finalAnswer: "e.g. Mama na Baba",
      steps: [
        ["Watu wa nyumbani ni mama, baba, dada, kaka, bibi, babu.", "Zote ni familia.", "B1"],
        ["Taja wawili tofauti.", "Moja kwa moja kwa kila mtu sahihi.", "A1"],
      ],
      notes: ["Mama, baba, dada, kaka, bibi, babu, ndugu, rafiki"],
    }),
    q1(
      "k1a-uhusiano-22",
      "advanced",
      "'Kusalimu' ni?",
      mcq(
        [
          "Kusalimia mtu",
          "Kuchukia mtu",
          "Kula kitu",
          "Kulala",
        ],
        0,
      ),
      "Kusalimia mtu",
      ["Kusalimu ni kusalimia mtu.", "Tunawasalimu watu tunapoanza mazungumzo."],
    ),
    q1(
      "k1a-uhusiano-23",
      "advanced",
      "'Tunapendana kama ndugu' inamaanisha nini?",
      mcq(
        [
          "Tunachukiana",
          "Tunapendana",
          "Tunakula",
          "Tunanalala",
        ],
        1,
      ),
      "Tunapendana",
      ["Tunapendana kama ndugu inamaanisha tunapendana.", "Tunapendana ni tunapendana."],
    ),
    q1(
      "k1a-uhusiano-24",
      "advanced",
      "Sentensi gani inaonyesha uhusiano?",
      mcq(
        [
          "Ninampenda rafiki yangu.",
          "Ninachukia rafiki yangu.",
          "Ninamwambia rafiki yangu.",
          "Ninamwomba rafiki yangu.",
        ],
        0,
      ),
      "Ninampenda rafiki yangu.",
      ["Ninampenda rafiki yangu ni sentensi ya uhusiano.", "Inamaanisha ninampenda rafiki yangu."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili1ExpandA: StrandSeed = {
  slug: "maamkizi-na-mawasiliano",
  title: "Maamkizi na Mawasiliano",
  subStrands: [
    {
      slug: "maamkizi",
      title: "Maamkizi",
      description: "Maamkizi, majibu yake na maneno ya adabu.",
      concepts: [maamkizi, majibuAdabu],
    },
    {
      slug: "mawasiliano",
      title: "Mawasiliano",
      description: "Maneno ya mawasiliano, mawasiliano shuleni na uhusiano.",
      concepts: [manenoMawasiliano, mawasilianoShuleni, uhusiano],
    },
  ],
};
