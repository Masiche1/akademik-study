import { makeConcept, mcq, passage, q1, bq, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 2 (Lower Primary) — expansion strand B.
 * Covers NEW topics not in "Soma na Andika" or expand_a:
 * viunganishi, kivumishi, msamiati, kusoma hadithi
 * na kuandika insha rahisi.
 * Question keys are prefixed "k2b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const kiunganishiJedwali = table(
  ["Kiunganishi", "Maana", "Mfano"],
  [
    ["na", "Kuunganisha", "Mama na baba wanapenda sisi."],
    ["lakini", "Kinyume", "Kitabu ni kizuri lakini ni kizito."],
    ["kwa sababu", "Sababu", "Nimesoma kwa sababu nitataka kujua."],
    ["kisha", "Baada ya", "Wanafunzi walicheza, kisha walikula."],
  ],
  "Viunganishi vya Kiswahili",
);

const kivumishiJedwali = table(
  ["Kivumishi", "Maana", "Mfano"],
  [
    ["-zuri", "Zuri, safi", "Kitabu ni kizuri."],
    ["-kubwa", "Kubwa", "Mlima huu ni mkubwa."],
    ["-dogo", "Dogo", "Mtoto huyu ni mdogo."],
    ["-tamu", "Tamu", "Tunda hili ni tamu."],
    ["-refu", "Refu", "Mti huu ni mrefu."],
    ["-nene", "Nene, kubwa", "Mto huu ni mnene."],
  ],
  "Vivumishi vya sifa",
);

const msamiatiJedwali = table(
  ["Kundi", "Maneno", "Maana"],
  [
    ["Familia", "mama, baba, kaka, dada", "Watu wa nyumbani"],
    ["Shule", "darasa, kitabu, mwalimu", "Mahali pa kusoma"],
    ["Mwili", "mkono, mguu, kichwa", "Viungo vya mwili"],
    ["Mahali", "soko, kliniki, kanisa", "Mahali tunapoenda"],
  ],
  "Kundi la maneno ya msamiati",
);

const hadithiJedwali = passage(
  "prose",
  [
    "Amani ni mwanafunzi wa darasa la pili. Yeye huenda shuleni kila siku.",
    "Asubuhi, Amani husoma kwa bidii darasani. Yeye anapenda sana somo la Kiswahili.",
    "Marafiki zake wanamchangamkia sana. Wanacheza pamoja uwanjani.",
    "Jioni, Amani husaidia mama kupika chakula cha jioni.",
  ],
  { title: "Amani, Mwanafunzi Bidii" },
);

const hadithi2Jedwali = passage(
  "prose",
  [
    "Baba Juma ni mkulima wa kijijini. Yeye huenda shambani kila asubuhi.",
    "Hupalilia mboga, mahindi na maharage. Pia hupanda miti mipya.",
    "Wakati wa mchana, anapumzika chini ya mti mkubwa.",
    "Jioni, mradi wa shamba wake unapata chakula kizuri kwa familia yake.",
  ],
  { title: "Baba Juma, Mkulima" },
);

const inshaJedwali = table(
  ["Sehemu", "Kazi", "Mfano"],
  [
    ["Habari", "Kuanza insha", "Habari yangu ni Amina."],
    ["Mwili", "Maelezo ya mambo", "Mimi ni mwanafunzi wa darasa la pili."],
    ["Hitimisho", "Kumaliza insha", "Ndiyo maana napenda shule yangu."],
  ],
  "Sehemu za insha rahisi",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Sarufi                                               */
/* ------------------------------------------------------------------ */

const viunganishiConcept = makeConcept({
  slug: "viunganishi",
  title: "Viunganishi",
  summary:
    "Viunganishi kama 'na', 'lakini', 'kwa sababu' na 'kisha' husaidia kuunganisha sentensi na maneno.",
  lesson: {
    objectives: [
      "Kutambua kiunganishi katika sentensi",
      "Kuchagua kiunganishi sahihi",
      "Kuandika sentensi kwa viunganishi",
    ],
    explanation: [
      "Kiunganishi ni neno linalounganisha maneno au sentensi. Kiunganishi 'na' huunganisha vitu viwili, kama 'Mama na baba'. Kiunganishi 'lakini' huonyesha kinyume, kama 'Kitabu ni kizuri lakini ni kizito.'",
      "Kiunganishi 'kwa sababu' huonyesha sababu ya jambo, kama 'Nimesoma kwa sababu nitataka kujua.' Kiunganishi 'kisha' huonyesha kitendo kinachofuata, kama 'Watoto walicheza, kisha walikula.'",
      "Viunganishi vingine ni 'au' (kuchagua) na 'ili' (lengo). Tunaposema 'chai au kahawa', tunachagua. Tunaposema 'nitasoma ili nikufe', tunaonyesha lengo.",
      "Tazama jedwali la viunganishi. Ukijua maana ya kila kiunganishi, utajua kupachika sawasawa katika sentensi. Kumbuka: 'na' huunganisha, 'lakini' ni kinyume, 'kwa sababu' ni sababu, 'kisha' ni baadaye.",
    ],
    keyFacts: [
      { title: "na", statement: "Huunganisha vitu: Mama na baba." },
      {
        title: "lakini",
        statement: "Huonyesha kinyume: kizuri lakini kizito.",
      },
      {
        title: "kwa sababu",
        statement: "Huonyesha sababu: nilisoma kwa sababu nilitaka kujua.",
      },
      { title: "kisha", statement: "Huonyesha kitendo kinachofuata." },
      { title: "au", statement: "Huchagua kati ya vitu viwili." },
      { title: "ili", statement: "Huonyesha lengo: nitasoma ili nikufe." },
    ],
    workedExample: {
      problem:
        "Pachika sentensi: 'Kitabu ni kizuri. Kitabu ni kizito.' kwa kiunganishi sahihi.",
      diagram: kiunganishiJedwali,
      steps: [
        "Matokeo ni kinyume (kizuri na kizito), kwa hiyo tunatumia 'lakini'.",
        "Kitabu ni kizuri lakini ni kizito.",
      ],
      answer: "Kitabu ni kizuri lakini ni kizito.",
    },
    commonMistakes: [
      "Kuchanganya 'na' na 'lakini'",
      "Kushindwa kutumia kiunganishi katika sentensi ndefu",
      "Kusahau kuandika kiunganishi badala ya neno lingine",
    ],
    realLifeLink:
      "Unapotunga sentensi au kuandika insha, viunganishi hufanya maneno yako yaelekee vizuri.",
    diagrams: [
      kiunganishiJedwali,
      passage(
        "prose",
        [
          "Juma ni mrembo na mwerevu.",
          "Kitabu ni kizuri lakini ni kizito.",
          "Watoto walicheza, kisha walikula.",
          "Ninapenda chai au kahawa.",
        ],
        { title: "Sentensi za viunganishi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kiunganishi",
      statement: "Kiunganishi ni neno linalounganisha maneno au sentensi.",
    },
    {
      kind: "convention",
      title: "Maana ya viunganishi",
      statement:
        "na huunganisha, lakini ni kinyume, kwa sababu ni sababu, kisha ni baadaye.",
    },
  ],
  questions: [
    q1(
      "k2b-kiun-01",
      "foundation",
      "Kiunganishi ni neno linalofanya nini?",
      mcq(
        [
          "Linachanganya maneno na sentensi",
          "Linaonyesha kitendo",
          "Linaonyesha mahali",
          "Linaonyesha wakati",
        ],
        0,
      ),
      "Linachanganya maneno na sentensi",
      ["Kiunganishi huunganisha maneno."],
    ),
    q1(
      "k2b-kiun-02",
      "foundation",
      "Ni neno gani ni kiunganishi?",
      mcq(["na", "kitabu", "haraka", "zuri"], 0),
      "na",
      ["Na ni kiunganishi."],
    ),
    q1(
      "k2b-kiun-03",
      "foundation",
      "Sentensi 'Nina kitabu na kalamu.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "kwa sababu", "ili"], 0),
      "na",
      ["Na huunganisha vitu viwili."],
    ),
    q1(
      "k2b-kiun-04",
      "foundation",
      "Chagua kiunganishi sahihi: 'Chagua kitabu ___ kalamu.'",
      mcq(["au", "lakini", "ili", "kwa sababu"], 0),
      "au",
      ["Au hutumika kuchagua kati ya vitu viwili."],
    ),
    q1(
      "k2b-kiun-05",
      "foundation",
      "Neno 'lakini' ni kiunganishi gani?",
      mcq(
        [
          "Cha kukataa au kinyume",
          "Cha kuunganisha vitu",
          "Cha kuonyesha mahali",
          "Cha kuonyesha wakati",
        ],
        0,
      ),
      "Cha kukataa au kinyume",
      ["Lakini huonyesha kinyume."],
    ),
    q1(
      "k2b-kiun-06",
      "foundation",
      "Sentensi 'Nimekula chakula, ___ sitaki kulala.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "au", "kwa sababu"], 1),
      "lakini",
      ["Matokeo ni kinyume, kwa hiyo tunatumia lakini."],
    ),
    q1(
      "k2b-kiun-07",
      "foundation",
      "Sentensi 'Mama alipika ugali ___ wali.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "ili", "au"], 0),
      "na",
      ["Na huunganisha vitu viwili."],
    ),
    q1(
      "k2b-kiun-08",
      "foundation",
      "Ni sentensi ipi inatumia kiunganishi?",
      mcq(
        [
          "Kitabu changu ni kizuri.",
          "Kitabu changu ni kizuri na mapya.",
          "Kitabu changu ni kizuri sana.",
          "Kitabu changu ni kikubwa.",
        ],
        1,
      ),
      "Kitabu changu ni kizuri na mapya.",
      ["Na ni kiunganishi."],
    ),
    q1(
      "k2b-kiun-09",
      "foundation",
      "Sentensi 'Watoto wanacheza ___ wanapika.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "kwa sababu", "ili"], 0),
      "na",
      ["Na huunganisha vitendo viwili."],
    ),
    q1(
      "k2b-kiun-10",
      "foundation",
      "Sentensi 'Juma ni mrembo ___ mwerevu.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "au", "ili"], 0),
      "na",
      ["Na huunganisha sifa mbili."],
    ),
    q1(
      "k2b-kiun-11",
      "standard",
      "Chagua kiunganishi sahihi: '___ utapenda, nitakutengenezea.'",
      mcq(["Kama", "Lakini", "Kwa sababu", "Au"], 0),
      "Kama",
      ["Kama huonyesha masharti."],
    ),
    q1(
      "k2b-kiun-12",
      "standard",
      "Sentensi 'Ninapenda chai ___ coffee.' inatumia kiunganishi gani?",
      mcq(["au", "lakini", "ili", "kwa sababu"], 0),
      "au",
      ["Au hutumika kuchagua."],
    ),
    q1(
      "k2b-kiun-13",
      "standard",
      "Sentensi 'Alisoma kitabu ___ aliweza kujibu maswali.' inatumia kiunganishi gani?",
      mcq(["kwa sababu", "lakini", "au", "ili"], 0),
      "kwa sababu",
      ["Alisoma kwa sababu alitaka kujibu maswali."],
    ),
    q1(
      "k2b-kiun-14",
      "standard",
      "Ni sentensi ipi inatumia 'lakini' sahihi?",
      mcq(
        [
          "Kitabu ni kizuri lakini ni kizito.",
          "Kitabu ni kizuri lakini ni kitabu.",
          "Kitabu ni kizuri lakini ni sana.",
          "Kitabu ni kizuri lakini ni mimi.",
        ],
        0,
      ),
      "Kitabu ni kizuri lakini ni kizito.",
      ["Lakini huonyesha kinyume."],
      kiunganishiJedwali,
    ),
    q1(
      "k2b-kiun-15",
      "standard",
      "Ni sentensi ipi isiyo na kiunganishi?",
      mcq(
        [
          "Mama na baba wanapenda sisi.",
          "Mama na baba wanapenda sisi sana.",
          "Mama anapenda baba.",
          "Mama na baba wanapenda sisi leo.",
        ],
        2,
      ),
      "Mama anapenda baba.",
      ["Sentensi hii haina kiunganishi."],
    ),
    q1(
      "k2b-kiun-16",
      "standard",
      "Sentensi 'Umeona mbwa ___ umeona paka.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "ili", "au"], 0),
      "na",
      ["Na huunganisha matukio."],
    ),
    q1(
      "k2b-kiun-17",
      "standard",
      "Sentensi 'Watoto walicheza mpira, ___ walikula chakula.' inatumia kiunganishi gani?",
      mcq(["kisha", "lakini", "au", "kwa sababu"], 0),
      "kisha",
      ["Kisha huonyesha kitendo kinachofuata."],
    ),
    q1(
      "k2b-kiun-18",
      "standard",
      "Chagua kiunganishi sahihi: 'Nina kitabu ___ niandike insha.'",
      mcq(["ili", "lakini", "au", "kwa sababu"], 0),
      "ili",
      ["Ili huonyesha lengo."],
    ),
    q1(
      "k2b-kiun-19",
      "standard",
      "Ni neno gani si kiunganishi?",
      mcq(["na", "lakini", "kitabu", "kisha"], 2),
      "kitabu",
      ["Kitabu ni nomino, si kiunganishi."],
    ),
    q1(
      "k2b-kiun-20",
      "standard",
      "Sentensi 'Mama anapika chai ___ baba anasafisha nyumba.' inatumia kiunganishi gani?",
      mcq(["na", "lakini", "au", "ili"], 0),
      "na",
      ["Na huunganisha matukio mawili."],
    ),
    q1(
      "k2b-kiun-21",
      "advanced",
      "Ni sentensi ipi sahihi kabisa?",
      mcq(
        [
          "Juma alitembea polepole ili asichoke.",
          "Juma alitembea polepole choka.",
          "Juma alitembea polepole, choka.",
          "Juma alitembea polepole iliyokuwa choka.",
        ],
        0,
      ),
      "Juma alitembea polepole ili asichoke.",
      ["Ili huonyesha lengo; sentensi nyingine hazina muundo sahihi."],
    ),
    q1(
      "k2b-kiun-22",
      "advanced",
      "Chagua kiunganishi sahihi: '___ mfinyanzi atacheza, nitacheza pia.'",
      mcq(["Kama", "Lakini", "Kwa sababu", "Au"], 0),
      "Kama",
      ["Kama huonyesha masharti."],
    ),
    q1(
      "k2b-kiun-23",
      "advanced",
      "Sentensi 'Kama utasoma, utajifunza.' inamaanisha nini?",
      mcq(
        [
          "Utasoma na utajifunza",
          "Utasoma kwa sababu utajifunza",
          "Utasoma lakini hutajifunza",
          "Utasoma baada ya kujifunza",
        ],
        0,
      ),
      "Utasoma na utajifunza",
      ["Kama inaonyesha masharti: kusoma na kujifunza."],
    ),
    bq({
      key: "k2b-kiun-24",
      difficulty: "advanced",
      prompt: "Tunga sentensi moja kwa kutumia kiunganishi 'lakini'.",
      answer: text([
        "Kitabu ni kizuri lakini ni kizito.",
        "Kitabu ni kizuri lakini ni kizito",
        "Tunapenda chakula lakini hatupendi mboga.",
        "Tunapenda chakula lakini hatupendi mboga",
      ]),
      finalAnswer: "Kitabu ni kizuri lakini ni kizito.",
      steps: [
        [
          "Sentensi lazima iwe na kiunganishi 'lakini'.",
          "Kiunganishi sahihi kimetumika.",
          "B1",
        ],
        [
          "Sentensi inapaswa kuwa na maana na mipangilio sahihi.",
          "Sentensi ni sahihi na ina maana.",
          "A1",
        ],
      ],
      notes: ["Sentensi yoyote sahihi yenye 'lakini' inakubalika."],
    }),
  ],
});

const kivumishiConcept = makeConcept({
  slug: "kivumishi",
  title: "Vivumishi",
  summary:
    "Vivumishi ni maneno yanayoonyesha sifa za vitu, kama '-zuri', '-kubwa', '-dogo' na '-tamu'.",
  lesson: {
    objectives: [
      "Kutambua kivumishi katika sentensi",
      "Kuchagua kivumishi sahihi",
      "Kuandika sentensi zenye vivumishi",
    ],
    explanation: [
      "Kivumishi ni neno linaloonyesha sifa ya kitu. Vivumishi vya sifa ni '-zuri', '-kubwa', '-dogo', '-nene', '-tamu', '-refu' na '-pana'. Vivumishi hubadilika kulingana na nomino inayotamkwa.",
      "Tunaposema 'kitabu kizuri' na 'vitabu vizuri', kivumishi hubadilika. Vivumishi vya mahali ni 'juu', 'chini', 'mbele', 'nyuma', 'katikati' na 'pembeni'.",
      "Vivumishi vya idadi ni 'moja', 'mbili', 'tatu', 'nne' na 'tano'. Tunaposema 'mtoto mmoja', 'watoto wawili', 'vitabu vitatu'.",
      "Tazama jedwali la vivumishi. Ukijua maana ya kila kivumishi, utajua kutunga sentensi zenye sifa. Kumbuka: '-zuri' ni sifa, '-kubwa' ni ukubwa, '-dogo' ni udogo, '-tamu' ni ladha.",
    ],
    keyFacts: [
      { title: "-zuri", statement: "Sifa ya uzuri: kitabu kizuri." },
      { title: "-kubwa", statement: "Ukubwa: mlima mkubwa." },
      { title: "-dogo", statement: "Udogo: mtoto mdogo." },
      { title: "-tamu", statement: "Ladha: tunda tamu." },
      { title: "Mahali", statement: "Juu, chini, mbele, nyuma, katikati." },
    ],
    workedExample: {
      problem: "Chagua kivumishi sahihi: 'Tunda hili ni ___.'",
      diagram: kivumishiJedwali,
      steps: ["Tunda lina ladha tamu.", "Kivumishi sahihi ni 'tamu'."],
      answer: "Tunda hili ni tamu.",
    },
    commonMistakes: [
      "Kuchanganya '-kubwa' na '-nene'",
      "Kusahau kubadilisha kivumishi kwa wingi",
      "Kuchanganya vivumishi na viunganishi",
    ],
    realLifeLink:
      "Unapotunga sentensi au kuandika insha, vivumishi hufanya maneno yako yaeleweka vizuri.",
    diagrams: [
      kivumishiJedwali,
      passage(
        "prose",
        [
          "Kitabu changu ni kizuri na kipya.",
          "Mlima huu ni mkubwa na mrefu.",
          "Mtoto huyu ni mdogo lakini ni mrembo.",
          "Tunda hili ni tamu sana.",
        ],
        { title: "Sentensi za vivumishi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kivumishi",
      statement: "Kivumishi ni neno linaloonyesha sifa ya kitu.",
    },
    {
      kind: "convention",
      title: "Vivumishi vya sifa",
      statement:
        "-zuri, -kubwa, -dogo, -nene, -tamu, -refu ni vivumishi vya sifa.",
    },
  ],
  questions: [
    q1(
      "k2b-kivu-01",
      "foundation",
      "Kivumishi ni neno linaloonyesha nini?",
      mcq(
        ["Sifa ya kitu", "Jina la kitu", "Mahali pa kitu", "Wakati wa kitu"],
        0,
      ),
      "Sifa ya kitu",
      ["Kivumishi linaonyesha sifa."],
    ),
    q1(
      "k2b-kivu-02",
      "foundation",
      "Sentensi 'Kitabu changu ni kizuri.' kivumishi ni?",
      mcq(["kizuri", "kitabu", "changu", "ni"], 0),
      "kizuri",
      ["Kizuri ni kivumishi cha sifa."],
    ),
    q1(
      "k2b-kivu-03",
      "foundation",
      "Ni kivumishi gani cha ukubwa?",
      mcq(["zuri", "kubwa", "dogo", "tamu"], 1),
      "kubwa",
      ["Kubwa ni kivumishi cha ukubwa."],
    ),
    q1(
      "k2b-kivu-04",
      "foundation",
      "Kivumishi cha ukubwa mdogo ni?",
      mcq(["kubwa", "nene", "dogo", "refu"], 2),
      "dogo",
      ["Dogo ni kivumishi cha ukubwa mdogo."],
    ),
    q1(
      "k2b-kivu-05",
      "foundation",
      "Ni sentensi ipi yenye kivumishi cha ladha?",
      mcq(
        [
          "Tunda hili ni tamu.",
          "Kitabu hiki ni kizuri.",
          "Mlima huu ni mkubwa.",
          "Mtoto huyu ni mdogo.",
        ],
        0,
      ),
      "Tunda hili ni tamu.",
      ["Tamu ni kivumishi cha ladha."],
    ),
    q1(
      "k2b-kivu-06",
      "foundation",
      "Sentensi 'Mti huu ni ___.' inahitaji kivumishi gani?",
      text(["mrefu", "Mti mrefu", "mrefu sana"]),
      "mrefu",
      ["Mti ni mrefu."],
    ),
    q1(
      "k2b-kivu-07",
      "foundation",
      "Sentensi 'Mvua hii ni ___.' inahitaji kivumishi gani?",
      text(["nzito", "Mvua nzito", "mvua nzito"]),
      "nzito",
      ["Mvua ni nzito."],
    ),
    q1(
      "k2b-kivu-08",
      "foundation",
      "Kivumishi 'nene' ina maana gani?",
      mcq(["Kubwa sana", "Dogo sana", "Tamu", "Chafu"], 0),
      "Kubwa sana",
      ["Nene ina maana kubwa au mnene."],
    ),
    q1(
      "k2b-kivu-09",
      "foundation",
      "Sentensi 'Mti huu ni mrefu.' kivumishi ni?",
      mcq(["mrefu", "mtu", "huu", "ni"], 0),
      "mrefu",
      ["Mrefu ni kivumishi cha urefu."],
    ),
    q1(
      "k2b-kivu-10",
      "foundation",
      "Ni kivumishi gani cha ladha?",
      mcq(["kubwa", "tamu", "refu", "dogo"], 1),
      "tamu",
      ["Tamu ni kivumishi cha ladha."],
    ),
    q1(
      "k2b-kivu-11",
      "standard",
      "Chagua kivumishi sahihi: 'Mto huu ni ___.'",
      mcq(["mpana", "pana", "mapana", "panapi"], 0),
      "mpana",
      ["Mto ni m-mi, kwa hiyo kivumishi ni 'mpana'."],
    ),
    q1(
      "k2b-kivu-12",
      "standard",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Kiti hiki ni kikubwa.",
          "Kiti hiki ni kubwa.",
          "Kiti hiki ni kubwa sana.",
          "Kiti hiki ni kikubwa sana.",
        ],
        0,
      ),
      "Kiti hiki ni kikubwa.",
      ["Kiti ni KI-VI, kwa hiyo kivumishi ni 'kikubwa'."],
    ),
    q1(
      "k2b-kivu-13",
      "standard",
      "Sentensi 'Watoto hawa ni wadogo.' inatumia kivumishi gani?",
      mcq(["wadogo", "watoto", "hawa", "ni"], 0),
      "wadogo",
      ["Wadogo ni kivumishi cha udogo."],
    ),
    q1(
      "k2b-kivu-14",
      "standard",
      "Kivumishi 'chache' ina maana gani?",
      mcq(["Kidogo", "Kubwa", "Zuri", "Haraka"], 0),
      "Kidogo",
      ["Chache ina maana kidogo au kidogo kidogo."],
    ),
    q1(
      "k2b-kivu-15",
      "standard",
      "Chagua kivumishi sahihi: 'Mlima huu ni ___.'",
      mcq(["mrefu", "refu", "refu sana", "refu kabisa"], 0),
      "mrefu",
      ["Mlima ni m-mi, kwa hiyo kivumishi ni 'mrefu'."],
    ),
    q1(
      "k2b-kivu-16",
      "standard",
      "Kivumishi 'nyingi' inamaanisha nini?",
      mcq(["Nyingi", "Chache", "Moja", "Hakuna"], 0),
      "Nyingi",
      ["Nyingi ina maana wingi."],
    ),
    q1(
      "k2b-kivu-17",
      "standard",
      "Ni sentensi ipi isiyo na kivumishi?",
      mcq(
        [
          "Kitabu changu ni kizuri.",
          "Kitabu ni kitabu.",
          "Mlima huu ni mkubwa.",
          "Tunda hili ni tamu.",
        ],
        1,
      ),
      "Kitabu ni kitabu.",
      ["Sentensi hii haina kivumishi."],
    ),
    q1(
      "k2b-kivu-18",
      "standard",
      "Andika wingi wa 'kitabu kizuri'.",
      text(["vitabu vizuri", "Vitabu vizuri", "vitabu vizuri."]),
      "vitabu vizuri",
      ["Kizuri hubadilika kuwa vizuri kwa wingi."],
    ),
    q1(
      "k2b-kivu-19",
      "standard",
      "Sentensi 'Tunda hili ni ___.' inahitaji kivumishi gani?",
      text(["tamu", "Tunda tamu", "tunda tamu"]),
      "tamu",
      ["Tunda ni tamu."],
    ),
    q1(
      "k2b-kivu-20",
      "standard",
      "Ni kivumishi gani cha ladha?",
      mcq(["kubwa", "tamu", "refu", "dogo"], 1),
      "tamu",
      ["Tamu ni kivumishi cha ladha."],
    ),
    q1(
      "k2b-kivu-21",
      "advanced",
      "Sentensi 'Mkate huu ni mtamu.' kivumishi ni?",
      mcq(["mtamu", "mkate", "huu", "ni"], 0),
      "mtamu",
      ["Mtamu ni kivumishi cha ladha."],
    ),
    q1(
      "k2b-kivu-22",
      "advanced",
      "Ni sentensi ipi yenye kivumishi mbili?",
      mcq(
        [
          "Kitabu changu ni kizuri na kipya.",
          "Kitabu changu ni kitabu.",
          "Kitabu changu ni changu.",
          "Kitabu changu ni sana.",
        ],
        0,
      ),
      "Kitabu changu ni kizuri na kipya.",
      ["Kizuri na kipya ni vivumishi viwili."],
    ),
    q1(
      "k2b-kivu-23",
      "advanced",
      "Andika kivumishi sahihi: 'Watoto hawa ni ___.'",
      text(["wadogo", "Watoto wadogo", "watoto wadogo"]),
      "wadogo",
      ["Watoto ni wadogo."],
    ),
    bq({
      key: "k2b-kivu-24",
      difficulty: "advanced",
      prompt: "Andika sentensi moja ukitumia kivumishi '-nene'.",
      answer: text([
        "Mti huu ni mnene.",
        "Mti huu ni mnene",
        "Mlima huu ni mnene.",
        "Mlima huu ni mnene",
      ]),
      finalAnswer: "Mti huu ni mnene.",
      steps: [
        [
          "Sentensi lazima iwe na kivumishi '-nene'.",
          "Kivumishi sahihi kimetumika.",
          "B1",
        ],
        [
          "Kivumishi lazima ipatane na nomino.",
          "Kivumishi vimepatana na nomino.",
          "A1",
        ],
      ],
      notes: ["Sentensi yoyote sahihi yenye '-nene' inakubalika."],
    }),
  ],
});

const msamiatiConcept = makeConcept({
  slug: "msamiati",
  title: "Msamiati",
  summary:
    "Msamiati ni maneno tunayotumia. Jifunze maneno yanayofanana, yanayohusiana na yanayopinga maana.",
  lesson: {
    objectives: [
      "Kujua maana ya msamiati",
      "Kutambua maneno yanayofanana",
      "Kufahamu maneno yanayohusiana",
    ],
    explanation: [
      "Msamiati ni maneno yanayotumika katika lugha. Maneno yanaweza kufanana, kuwa na maana moja au karibu. Kwa mfano 'haraka' na 'papo hapo' ni maneno yanayofanana.",
      "Maneno yanaweza kuhusiana, yaani kuwa katika kundi moja. Maneno ya familia ni 'mama', 'baba', 'kaka' na 'dada'. Maneno ya shule ni 'darasa', 'kitabu' na 'mwalimu'. Maneno ya mwili ni 'mkono', 'mguu' na 'kichwa'.",
      "Maneno yanaweza kupinga maana, kama 'mrefu' na 'mfupi', 'kubwa' na 'dogo', 'mzee' na 'kijana'. Tunaposoma hadithi, tunakuta maneno mapya na tunajifunza maana yake.",
      "Tazama jedwali la msamiati. Ukijua makundi ya maneno, utajua kutumia maneno sahihi. Kumbuka: 'dada' ni familia, 'darasa' ni shule, 'mkono' ni mwili, 'soko' ni mahali.",
    ],
    keyFacts: [
      { title: "Familia", statement: "Mama, baba, kaka, dada." },
      { title: "Shule", statement: "Darasa, kitabu, mwalimu." },
      { title: "Mwili", statement: "Mkono, mguu, kichwa." },
      { title: "Mahali", statement: "Soko, kliniki, kanisa." },
      {
        title: "Yanayofanana",
        statement: "Haraka na papo hapo; kubwa na jumba.",
      },
    ],
    workedExample: {
      problem: "Ni neno gani linalohusiana na 'mama'?",
      diagram: msamiatiJedwali,
      steps: [
        "Mama ni sehemu ya familia.",
        "Neno linalohusiana ni 'baba' au 'kaka'.",
      ],
      answer: "baba",
    },
    commonMistakes: [
      "Kuchanganya maneno ya familia na ya shule",
      "Kusahau maana ya maneno mapya",
      "Kuchanganya maneno yanayofanana na yanayopinga",
    ],
    realLifeLink:
      "Unapotunga sentensi au kuandika insha, msamiati mzuri hufanya maneno yako yaeleweka.",
    diagrams: [
      msamiatiJedwali,
      passage(
        "prose",
        [
          "Familia yangu ni mama, baba, kaka na dada.",
          "Darasani tunasoma vitabu na kuandika.",
          "Mwili wangu una mikono miwili na miguu miwili.",
          "Tunakula chakula sokoni na dukani.",
        ],
        { title: "Maneno ya msamiati" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Msamiati",
      statement: "Msamiati ni maneno yanayotumika katika lugha.",
    },
    {
      kind: "convention",
      title: "Kundi la maneno",
      statement:
        "Maneno yanaweza kuwa familia, shule, mwili, mahali na mengine.",
    },
  ],
  questions: [
    q1(
      "k2b-msam-01",
      "foundation",
      "Msamiati ni nini?",
      mcq(
        [
          "Maneno yanayotumika katika lugha",
          "Sentensi ndefu",
          "Alama za uakifishaji",
          "Maumbo ya sentensi",
        ],
        0,
      ),
      "Maneno yanayotumika katika lugha",
      ["Msamiati ni maneno."],
    ),
    q1(
      "k2b-msam-02",
      "foundation",
      "Ni neno gani linalohusiana na familia?",
      mcq(["dada", "kitabu", "mpira", "mvua"], 0),
      "dada",
      ["Dada ni sehemu ya familia."],
    ),
    q1(
      "k2b-msam-03",
      "foundation",
      "Ni neno gani la mahali pa kuishi?",
      mcq(["soko", "nyumba", "kitabu", "mpira"], 1),
      "nyumba",
      ["Nyumba ni mahali pa kuishi."],
    ),
    q1(
      "k2b-msam-04",
      "foundation",
      "Maneno yanayofanana ni maneno gani?",
      mcq(
        [
          "Maneno yenye maana moja au karibu",
          "Maneno ya familia",
          "Maneno ya shule",
          "Maneno ya mwili",
        ],
        0,
      ),
      "Maneno yenye maana moja au karibu",
      ["Yanayofanana yana maana moja au karibu."],
    ),
    q1(
      "k2b-msam-05",
      "foundation",
      "Ni neno gani linalofanana na 'kubwa'?",
      mcq(["jumba", "dogo", "mdogo", "chache"], 0),
      "jumba",
      ["Jumba na kubwa ni maneno yanayofanana."],
    ),
    q1(
      "k2b-msam-06",
      "foundation",
      "Ni neno gani la viungo vya mwili?",
      mcq(["mkono", "kitabu", "mvua", "soko"], 0),
      "mkono",
      ["Mkono ni kiungo cha mwili."],
    ),
    q1(
      "k2b-msam-07",
      "foundation",
      "Ni mahali pasipo pa kununua?",
      mcq(["soko", "duka", "stoo", "soko kubwa"], 2),
      "stoo",
      ["Stoo ni choo, si mahali pa kununua."],
    ),
    q1(
      "k2b-msam-08",
      "foundation",
      "Neno 'kijana' linamaanisha nini?",
      mcq(["Mtu mchanga", "Mtu mzee", "Mtu mkubwa", "Mtu mdogo"], 0),
      "Mtu mchanga",
      ["Kijana ni mtu mchanga."],
    ),
    q1(
      "k2b-msam-09",
      "foundation",
      "Neno 'daktari' ni nani?",
      mcq(
        [
          "Mtu anayefanya kazi hospitalini",
          "Mtu anayefundisha shuleni",
          "Mtu anayelima shamba",
          "Mtu anayeuza sokoni",
        ],
        0,
      ),
      "Mtu anayefanya kazi hospitalini",
      ["Daktari hufanya kazi hospitalini."],
    ),
    q1(
      "k2b-msam-10",
      "foundation",
      "Neno 'mvua' ni nini?",
      mcq(
        [
          "Maji yanayonyesha mbinguni",
          "Jua linalong'aa",
          "Upepo unaovuma",
          "Mawingu meusi",
        ],
        0,
      ),
      "Maji yanayonyesha mbinguni",
      ["Mvua ni maji yanayonyesha mbinguni."],
    ),
    q1(
      "k2b-msam-11",
      "standard",
      "Ni neno gani linalohusiana na 'somo'?",
      mcq(["kitabu", "mpira", "mvua", "soko"], 0),
      "kitabu",
      ["Kitabu ni muhimu katika somo."],
    ),
    q1(
      "k2b-msam-12",
      "standard",
      "Maneno 'kaka' na 'dada' ni maneno ya nini?",
      mcq(["Familia", "Shule", "Mwili", "Mahali"], 0),
      "Familia",
      ["Kaka na dada ni familia."],
    ),
    q1(
      "k2b-msam-13",
      "standard",
      "Ni mahali gani pa kuomba msaada wa matibabu?",
      mcq(["kliniki", "soko", "shule", "kanisa"], 0),
      "kliniki",
      ["Kliniki ni mahali pa matibabu."],
    ),
    q1(
      "k2b-msam-14",
      "standard",
      "Neno 'jua' ni nini?",
      mcq(
        [
          "Tuli inayong'aa angani",
          "Maji yanayoanguka",
          "Upepo unaovuma",
          "Mti mkubwa",
        ],
        0,
      ),
      "Tuli inayong'aa angani",
      ["Jua ni tuli."],
    ),
    q1(
      "k2b-msam-15",
      "standard",
      "Ni neno gani linalofanana na 'haraka'?",
      mcq(["papo hapo", "polepole", "taratibu", "wasiwasi"], 0),
      "papo hapo",
      ["Haraka na papo hapo ni maneno yanayofanana."],
    ),
    q1(
      "k2b-msam-16",
      "standard",
      "Ni neno gani la shule?",
      mcq(["darasa", "soko", "mvua", "mguu"], 0),
      "darasa",
      ["Darasa ni sehemu ya shule."],
    ),
    q1(
      "k2b-msam-17",
      "standard",
      "Neno 'kijiko' ni nini?",
      mcq(
        [
          "Kitu cha kula chakula",
          "Kitu cha kunywa maji",
          "Kitu cha kulala",
          "Kitu cha kuogelea",
        ],
        0,
      ),
      "Kitu cha kula chakula",
      ["Kijiko hutumika kula."],
    ),
    q1(
      "k2b-msam-18",
      "standard",
      "Ni sentensi ipi yenye neno la familia?",
      mcq(
        [
          "Dada yangu ni mrembo.",
          "Kitabu changu ni kizuri.",
          "Mvua inanyesha sana.",
          "Soko ni kubwa.",
        ],
        0,
      ),
      "Dada yangu ni mrembo.",
      ["Dada ni neno la familia."],
    ),
    q1(
      "k2b-msam-19",
      "standard",
      "Maneno 'mrefu' na 'mfupi' ni nini?",
      mcq(
        [
          "Maneno yanayopinga maana",
          "Maneno yanayofanana",
          "Maneno ya familia",
          "Maneno ya shule",
        ],
        0,
      ),
      "Maneno yanayopinga maana",
      ["Mrefu na mfupi ni maneno yanayopinga."],
    ),
    q1(
      "k2b-msam-20",
      "standard",
      "Neno 'mtoto mdogo' linamaanisha nini?",
      mcq(["Mtoto mchanga", "Mtoto mkubwa", "Mtoto mzee", "Mtoto mzuri"], 0),
      "Mtoto mchanga",
      ["Mtoto mdogo ni mtoto mchanga."],
    ),
    q1(
      "k2b-msam-21",
      "advanced",
      "Ni ipi ni kipimo cha maneno yanayofanana?",
      mcq(
        [
          "Maana moja au karibu",
          "Maana tofauti kabisa",
          "Maana ya mahali",
          "Maana ya wakati",
        ],
        0,
      ),
      "Maana moja au karibu",
      ["Yanayofanana yana maana moja au karibu."],
    ),
    q1(
      "k2b-msam-22",
      "advanced",
      "Neno 'soko' ni mahali pa kufanya nini?",
      mcq(
        [
          "Kununua na kuuza vitu",
          "Kusoma vitabu",
          "Kucheza mpira",
          "Kulala usingizi",
        ],
        0,
      ),
      "Kununua na kuuza vitu",
      ["Soko ni mahali pa kununua na kuuza."],
    ),
    q1(
      "k2b-msam-23",
      "advanced",
      "Ni neno gani linalohusiana na 'mwalimu'?",
      mcq(["darasa", "soko", "mvua", "mguu"], 0),
      "darasa",
      ["Mwalimu hufundisha darasani."],
    ),
    bq({
      key: "k2b-msam-24",
      difficulty: "advanced",
      prompt: "Andika sentensi moja ukitumia neno 'ugali'.",
      answer: text([
        "Nilila ugali jana.",
        "Nilila ugali.",
        "Nilila ugali jana",
        "Nilila ugali leo.",
        "Nilila ugali leo",
      ]),
      finalAnswer: "Nilila ugali jana.",
      steps: [
        [
          "Sentensi lazima iwe na neno 'ugali'.",
          "Neno muhimu limetumika.",
          "B1",
        ],
        [
          "Sentensi inapaswa kuwa na muundo sahihi.",
          "Muundo wa sentensi ni sahihi.",
          "A1",
        ],
      ],
      notes: ["Sentensi yoyote sahihi yenye 'ugali' inakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Soma na Andika                                       */
/* ------------------------------------------------------------------ */

const kusomaHadithiConcept = makeConcept({
  slug: "kusoma-hadithi",
  title: "Kusoma Hadithi",
  summary:
    "Jifunze kusoma hadithi fupi na kujibu maswali kuhusu mhusika, kitendo, mahali na matukio.",
  lesson: {
    objectives: [
      "Kusoma hadithi fupi kwa makini",
      "Kujibu maswali kuhusu mhusika",
      "Kujibu maswali kuhusu kitendo na mahali",
    ],
    explanation: [
      "Hadithi ni simulizi ya matukio yanayofanyika kwa wakati fulani. Hadithi huwa na mhusika, mahali na matukio. Mhusika ni mtu au kitu kinachofanya kitendo, kama 'Amani' au 'Baba Juma'.",
      "Tunaposoma hadithi, tunapaswa kujua nani anayefanya nini, wapi na kwa nini. Kwa mfano, 'Amani huenda shuleni kila siku' inatuambia Amani huenda shuleni. 'Baba Juma huenda shambani kila asubuhi' inatuambia Baba Juma hufanya kazi shambani.",
      "Hadithi zina mwanzoni, katikati na mwisho. Mwanzoni huanzishwa na uhusiano wa wahusika. Katikati kuna matukio muhimu. Mwisho kuna hitimisho la hadithi.",
      "Tazama hadithi mbili zilizo hapa. Ukisoma kwa makini, utajua kujibu maswali. Kumbuka: mhusika ni nani, kitendo ni anachofanya, mahali ni wapi, wakati ni lini.",
    ],
    keyFacts: [
      {
        title: "Mhusika",
        statement: "Mhusika ni mtu au kitu kinachofanya kitendo.",
      },
      { title: "Kitendo", statement: "Kitendo ni kilichofanywa na mhusika." },
      { title: "Mahali", statement: "Mahali ni mahali kitendo kinakofanyika." },
      {
        title: "Matukio",
        statement: "Matukio ni mambo yanayotokea katika hadithi.",
      },
    ],
    workedExample: {
      problem: "Tazama hadithi. Mhusika mkuu ni nani?",
      diagram: hadithiJedwali,
      steps: ["Hadithi inazungumzia Amani.", "Mhusika mkuu ni Amani."],
      answer: "Amani",
    },
    commonMistakes: [
      "Kuchanganya mhusika na mahali",
      "Kusahau kujua kitendo kinachofanywa",
      "Kusoma haraka na kutoelewa hadithi",
    ],
    realLifeLink:
      "Unaposoma vitabu, magazeti na hadithi za nyumbani, unatumia ujuzi huu kila siku.",
    diagrams: [
      hadithiJedwali,
      hadithi2Jedwali,
      passage(
        "prose",
        [
          "Amani ni mwanafunzi wa darasa la pili.",
          "Yeye huenda shuleni kila siku.",
          "Asubuhi, Amani husoma kwa bidii darasani.",
          "Yeye anapenda sana somo la Kiswahili.",
        ],
        { title: "Hadithi fupi ya Amani" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Hadithi",
      statement:
        "Hadithi ni simulizi ya matukio yanayofanyika kwa wakati fulani.",
    },
    {
      kind: "convention",
      title: "Mhusika",
      statement: "Mhusika ni mtu au kitu kinachofanya kitendo katika hadithi.",
    },
  ],
  questions: [
    q1(
      "k2b-unda-01",
      "foundation",
      "Mhusika ni nini?",
      mcq(
        [
          "Mtu au kitu kinachofanya kitendo",
          "Mahali pa kitendo",
          "Wakati wa kitendo",
          "Neno la kitendo",
        ],
        0,
      ),
      "Mtu au kitu kinachofanya kitendo",
      ["Mhusika ni mtu au kitu kinachofanya kitendo."],
    ),
    q1(
      "k2b-unda-02",
      "foundation",
      "Tazama hadithi. Mhusika mkuu ni nani?",
      mcq(["Amani", "Baba Juma", "Mama", "Dada"], 0),
      "Amani",
      ["Hadithi inazungumzia Amani."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-03",
      "foundation",
      "Amani huenda wapi kila siku?",
      mcq(["Shuleni", "Shambani", "Sokoni", "Nyumbani"], 0),
      "Shuleni",
      ["Amani huenda shuleni kila siku."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-04",
      "foundation",
      "Amani anapenda sana somo gani?",
      mcq(["Kiswahili", "Kiswahili na Kiingereza", "Sayansi", "Sanaa"], 0),
      "Kiswahili",
      ["Amani anapenda somo la Kiswahili."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-05",
      "foundation",
      "Baba Juma hufanya kazi wapi?",
      mcq(["Shuleni", "Shambani", "Hospitalini", "Sokoni"], 1),
      "Shambani",
      ["Baba Juma ni mkulima, hufanya kazi shambani."],
      hadithi2Jedwali,
    ),
    q1(
      "k2b-unda-06",
      "foundation",
      "Baba Juma hupanda nini shambani?",
      mcq(["Mboga na maharage", "Mitangazo", "Vyombo vya kazi", "Vitabu"], 0),
      "Mboga na maharage",
      ["Baba Juma hupanda mboga na maharage."],
      hadithi2Jedwali,
    ),
    q1(
      "k2b-unda-07",
      "foundation",
      "Ni sentensi ipi yenye kitendo?",
      mcq(
        [
          "Amani husoma kitabu.",
          "Amani ni kitabu.",
          "Amani ni shuleni.",
          "Amani ni mzuri.",
        ],
        0,
      ),
      "Amani husoma kitabu.",
      ["Husoma ni kitendo."],
    ),
    q1(
      "k2b-unda-08",
      "foundation",
      "Mahali ni nini?",
      mcq(
        [
          "Mahali kitendo kinakofanyika",
          "Mtu anayefanya kitendo",
          "Kitendo kinachofanywa",
          "Wakati wa kitendo",
        ],
        0,
      ),
      "Mahali kitendo kinakofanyika",
      ["Mahali ni mahali kitendo kinakofanyika."],
    ),
    q1(
      "k2b-unda-09",
      "foundation",
      "Hadithi ina sehemu ngapi kuu?",
      mcq(["Moja", "Mbili", "Tatu", "Nne"], 2),
      "Tatu",
      ["Hadithi ina mwanzo, katikati na mwisho."],
    ),
    q1(
      "k2b-unda-10",
      "foundation",
      "Tazama hadithi. Baba Juma huenda shambani lini?",
      mcq(["Kila asubuhi", "Kila jioni", "Kila usiku", "Kila mchana"], 0),
      "Kila asubuhi",
      ["Baba Juma huenda shambani kila asubuhi."],
      hadithi2Jedwali,
    ),
    q1(
      "k2b-unda-11",
      "standard",
      "Amani hufanya nini darasani?",
      mcq(
        [
          "Husoma vitabu na kuandika",
          "Hucheza mpira tu",
          "Hula chakula tu",
          "Husafisha darasa tu",
        ],
        0,
      ),
      "Husoma vitabu na kuandika",
      ["Amani husoma vitabu na kuandika darasani."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-12",
      "standard",
      "Marafiki wa Amani wanamfanya nini?",
      mcq(
        [
          "Wanacheza naye uwanjani",
          "Wanamwuliza kitabu",
          "Wanamlaghai",
          "Wanamwacha peke yake",
        ],
        0,
      ),
      "Wanacheza naye uwanjani",
      ["Marafiki wanamchangamkia Amani na kucheza naye."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-13",
      "standard",
      "Baba Juma anapumzika wapi wakati wa mchana?",
      mcq(["Chini ya mti mkubwa", "Shuleni", "Sokoni", "Nyumbani"], 0),
      "Chini ya mti mkubwa",
      ["Baba Juma anapumzika chini ya mti."],
      hadithi2Jedwali,
    ),
    q1(
      "k2b-unda-14",
      "standard",
      "Ni sentensi ipi inahusu kitendo cha Amani?",
      mcq(
        [
          "Amani husoma darasani.",
          "Amani ni darasani.",
          "Amani ni kitabu.",
          "Amani ni mzuri.",
        ],
        0,
      ),
      "Amani husoma darasani.",
      ["Husoma ni kitendo."],
    ),
    q1(
      "k2b-unda-15",
      "standard",
      "Hadithi ya Baba Juma inazungumzia nini?",
      mcq(
        [
          "Kazi ya mkulima",
          "Kazi ya mwalimu",
          "Kazi ya daktari",
          "Kazi ya muuzaji",
        ],
        0,
      ),
      "Kazi ya mkulima",
      ["Baba Juma ni mkulima."],
      hadithi2Jedwali,
    ),
    q1(
      "k2b-unda-16",
      "standard",
      "Ni sentensi ipi inahusu mahali pa kitendo?",
      mcq(
        [
          "Amani huenda shuleni.",
          "Amani ni shuleni.",
          "Amani ni kitabu.",
          "Amani ni mzuri.",
        ],
        0,
      ),
      "Amani huenda shuleni.",
      ["Shuleni ni mahali."],
    ),
    q1(
      "k2b-unda-17",
      "standard",
      "Wakati gani Baba Juma anapumzika?",
      mcq(
        [
          "Wakati wa mchana",
          "Wakati wa jioni",
          "Wakati wa usiku",
          "Wakati wa alfajiri",
        ],
        0,
      ),
      "Wakati wa mchana",
      ["Baba Juma anapumzika wakati wa mchana chini ya mti."],
      hadithi2Jedwali,
    ),
    q1(
      "k2b-unda-18",
      "standard",
      "Ni sentensi ipi inahusu wakati wa kitendo?",
      mcq(
        [
          "Amani huenda shuleni kila siku.",
          "Amani ni shuleni.",
          "Amani ni kitabu.",
          "Amani ni mzuri.",
        ],
        0,
      ),
      "Amani huenda shuleni kila siku.",
      ["Kila siku ni wakati."],
    ),
    q1(
      "k2b-unda-19",
      "standard",
      "Hadithi ina sehemu ngapi za muhimu?",
      mcq(["Moja", "Mbili", "Tatu", "Nne"], 2),
      "Tatu",
      ["Hadithi ina mwanzo, katikati na mwisho."],
    ),
    q1(
      "k2b-unda-20",
      "standard",
      "Amani anasaidia nani jioni?",
      mcq(
        [
          "Mama kupika chakula",
          "Baba kusafisha",
          "Kaka kucheza",
          "Dada kusoma",
        ],
        0,
      ),
      "Mama kupika chakula",
      ["Amani husaidia mama kupika chakula cha jioni."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-21",
      "advanced",
      "Kwa nini Amani husoma kwa bidii?",
      mcq(
        [
          "Kwa sababu anapenda somo la Kiswahili",
          "Kwa sababu anafikiriwa na mwalimu",
          "Kwa sababu anaitaji zawadi",
          "Kwa sababu anaogopa mzazi",
        ],
        0,
      ),
      "Kwa sababu anapenda somo la Kiswahili",
      ["Amani husoma kwa bidii kwa sababu anapenda Kiswahili."],
      hadithiJedwali,
    ),
    q1(
      "k2b-unda-22",
      "advanced",
      "Ni sentensi ipi inahusu sababu ya kitendo?",
      mcq(
        [
          "Amani husoma kwa sababu anapenda Kiswahili.",
          "Amani husoma kitabu.",
          "Amani ni shuleni.",
          "Amani ni mzuri.",
        ],
        0,
      ),
      "Amani husoma kwa sababu anapenda Kiswahili.",
      ["Kwa sababu huonyesha sababu."],
    ),
    q1(
      "k2b-unda-23",
      "advanced",
      "Hadithi ya Baba Juma ina maana gani kwa jamii?",
      mcq(
        [
          "Kazi ya mkulima ni muhimu kwa chakula",
          "Kazi ya mwalimu ni muhimu",
          "Kazi ya daktari ni muhimu",
          "Kazi ya muuzaji ni muhimu",
        ],
        0,
      ),
      "Kazi ya mkulima ni muhimu kwa chakula",
      ["Mkulima hutoa chakula kwa jamii."],
      hadithi2Jedwali,
    ),
    bq({
      key: "k2b-unda-24",
      difficulty: "advanced",
      prompt: "Taja mhusika, kitendo na mahali kutoka kwenye hadithi ya Amani.",
      answer: text([
        "Mhusika ni Amani, kitendo ni kusoma, mahali ni shuleni",
        "Amani, kusoma, shuleni",
      ]),
      finalAnswer: "Mhusika ni Amani, kitendo ni kusoma, mahali ni shuleni",
      steps: [
        ["Mhusika ni Amani.", "Mhusika alitambuliwa vizuri.", "B1"],
        ["Kitendo ni kusoma.", "Kitendo kimebainishwa.", "A1"],
        ["Mahali ni shuleni.", "Mahali pamebainishwa.", "A1"],
      ],
      notes: ["Accept any order as long as all three are correct."],
    }),
  ],
});

const inshaConcept = makeConcept({
  slug: "insha-rahaisi",
  title: "Insha Rahisi",
  summary:
    "Jifunze kuandika insha rahisi. Insha ina sehemu tatu: Habari, Mwili na Hitimisho.",
  lesson: {
    objectives: [
      "Kujua sehemu za insha",
      "Kuchagua mada ya insha",
      "Kuandika sentensi za insha rahisi",
    ],
    explanation: [
      "Insha ni maandishi yanayozungumzia jambo fulani. Insha rahisi ina sehemu tatu: Habari, Mwili na Hitimisho. Habari ni utangulizi unaoanza insha, kama 'Habari yangu ni Amina.' Mwili ni sehemu ya maelezo, kama 'Mimi ni mwanafunzi wa darasa la pili.' Hitimisho ni sehemu ya mwisho, kama 'Ndiyo maana napenda shule yangu.'",
      "Tunapochagua mada ya insha, tunapaswa kuchagua jambo tunalolijua vizuri. Mada za kawaida ni 'Mimi', 'Siku yangu', 'Shule yangu', 'Rafiki yangu' na 'Familia yangu'. Tunapoandika, tunatumia sentensi fupi na sahihi.",
      "Tunapoandika insha, tunapaswa kuanza kwa herufi kubwa, kumaliza kwa nukta na kutumia vivumishi vizuri. Tunapaswa pia kutumia viunganishi ili sentensi zetu ziwe zaeleweka.",
      "Tazama jedwali la sehemu za insha. Ukijua kazi ya kila sehemu, utajua kuandika insha rahisi. Kumbuka: Habari ni mwanzo, Mwili ni maelezo, Hitimisho ni mwisho.",
    ],
    keyFacts: [
      { title: "Habari", statement: "Sehemu ya kwanza ya insha." },
      { title: "Mwili", statement: "Sehemu ya maelezo ya insha." },
      { title: "Hitimisho", statement: "Sehemu ya mwisho ya insha." },
      {
        title: "Mada",
        statement: "Mimi, Siku yangu, Shule yangu, Rafiki yangu.",
      },
    ],
    workedExample: {
      problem: "Andika sentensi ya Habari kwa insha ya 'Mimi'.",
      diagram: inshaJedwali,
      steps: ["Habari ni sehemu ya kwanza.", "Mfano: 'Habari yangu ni Juma.'"],
      answer: "Habari yangu ni Juma.",
    },
    commonMistakes: [
      "Kusahau sehemu za insha",
      "Kuchagua mada ngumu sana",
      "Kusahau kuanza kwa herufi kubwa na kumaliza kwa nukta",
    ],
    realLifeLink:
      "Unapoandika insha shuleni, unatumia ujuzi huu kuandika vyema.",
    diagrams: [
      inshaJedwali,
      passage(
        "prose",
        [
          "Habari yangu ni Amina.",
          "Mimi ni mwanafunzi wa darasa la pili.",
          "Ninapenda sana somo la Kiswahili.",
          "Ndiyo maana napenda shule yangu.",
        ],
        { title: "Mfano wa insha rahisi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha",
      statement: "Insha ni maandishi yanayozungumzia jambo fulani.",
    },
    {
      kind: "convention",
      title: "Sehemu za insha",
      statement: "Insha ina Habari, Mwili na Hitimisho.",
    },
  ],
  questions: [
    q1(
      "k2b-insh-01",
      "foundation",
      "Insha ni nini?",
      mcq(
        [
          "Maandishi yanayozungumzia jambo fulani",
          "Sentensi moja tu",
          "Neno moja",
          "Alama za uakifishaji",
        ],
        0,
      ),
      "Maandishi yanayozungumzia jambo fulani",
      ["Insha ni maandishi."],
    ),
    q1(
      "k2b-insh-02",
      "foundation",
      "Insha rahisi ina sehemu ngapi kuu?",
      mcq(["Moja", "Mbili", "Tatu", "Nne"], 2),
      "Tatu",
      ["Insha ina Habari, Mwili na Hitimisho."],
    ),
    q1(
      "k2b-insh-03",
      "foundation",
      "Ni sehemu gani ya kwanza ya insha?",
      mcq(["Habari", "Mwili", "Hitimisho", "Mwisho"], 0),
      "Habari",
      ["Habari ni sehemu ya kwanza."],
    ),
    q1(
      "k2b-insh-04",
      "foundation",
      "Ni sehemu gani ya mwisho ya insha?",
      mcq(["Habari", "Mwili", "Hitimisho", "Mwanzoni"], 2),
      "Hitimisho",
      ["Hitimisho ni sehemu ya mwisho."],
    ),
    q1(
      "k2b-insh-05",
      "foundation",
      "Ni sentensi ipi ya Habari?",
      mcq(
        [
          "Habari yangu ni Amina.",
          "Mimi ni mwanafunzi.",
          "Napenda shule yangu.",
          "Ndiyo maana napenda.",
        ],
        0,
      ),
      "Habari yangu ni Amina.",
      ["Habari ni utangulizi."],
    ),
    q1(
      "k2b-insh-06",
      "foundation",
      "Ni sentensi ipi ya Mwili?",
      mcq(
        [
          "Mimi ni mwanafunzi wa darasa la pili.",
          "Habari yangu ni Amina.",
          "Ndiyo maana napenda.",
          "Nakumbuka leo.",
        ],
        0,
      ),
      "Mimi ni mwanafunzi wa darasa la pili.",
      ["Mwili ni sehemu ya maelezo."],
    ),
    q1(
      "k2b-insh-07",
      "foundation",
      "Ni sentensi ipi ya Hitimisho?",
      mcq(
        [
          "Ndiyo maana napenda shule yangu.",
          "Habari yangu ni Amina.",
          "Mimi ni mwanafunzi.",
          "Ninapenda somo.",
        ],
        0,
      ),
      "Ndiyo maana napenda shule yangu.",
      ["Hitimisho ni sehemu ya mwisho."],
    ),
    q1(
      "k2b-insh-08",
      "foundation",
      "Ni mada ipi rahisi ya insha?",
      mcq(
        ["Mimi", "Historia ya dunia", "Sayansi ya angani", "Hesabu ngumu"],
        0,
      ),
      "Mimi",
      ["Mada rahisi ni 'Mimi'."],
    ),
    q1(
      "k2b-insh-09",
      "foundation",
      "Tunapaswa kuanza insha kwa nini?",
      mcq(["Herufi kubwa", "Nukta", "Kiwango", "Alama ya mkato"], 0),
      "Herufi kubwa",
      ["Insha huanza kwa herufi kubwa."],
    ),
    q1(
      "k2b-insh-10",
      "foundation",
      "Tunapaswa kumaliza sentensi kwa nini?",
      mcq(["Nukta", "Kiwango", "Alama ya mkato", "Alama ya hisi"], 0),
      "Nukta",
      ["Sentensi humalizika kwa nukta."],
    ),
    q1(
      "k2b-insh-11",
      "standard",
      "Ni ipi ni sentensi sahihi ya Habari?",
      mcq(
        [
          "Habari yangu ni Juma.",
          "Juma ni habari.",
          "Habari ni Juma.",
          "Juma ni habari yangu.",
        ],
        0,
      ),
      "Habari yangu ni Juma.",
      ["Habari ni 'Habari yangu ni...'."],
    ),
    q1(
      "k2b-insh-12",
      "standard",
      "Ni mada ipi ya insha?",
      mcq(["Shule yangu", "Historia ya Kenya", "Sayansi", "Hesabu"], 0),
      "Shule yangu",
      ["Shule yangu ni mada ya insha."],
    ),
    q1(
      "k2b-insh-13",
      "standard",
      "Ni sentensi ipi inatumia vivumishi vizuri?",
      mcq(
        [
          "Kitabu changu ni kizuri.",
          "Kitabu changu ni kitabu.",
          "Kitabu changu ni changu.",
          "Kitabu changu ni sana.",
        ],
        0,
      ),
      "Kitabu changu ni kizuri.",
      ["Kizuri ni kivumishi sahihi."],
    ),
    q1(
      "k2b-insh-14",
      "standard",
      "Ni sentensi ipi inatumia kiunganishi vizuri?",
      mcq(
        [
          "Ninapenda chai na kahawa.",
          "Ninapenda chai kahawa.",
          "Ninapenda chai, kahawa.",
          "Ninapenda chai kahawa sana.",
        ],
        0,
      ),
      "Ninapenda chai na kahawa.",
      ["Na ni kiunganishi sahihi."],
    ),
    q1(
      "k2b-insh-15",
      "standard",
      "Ni sentensi ipi ya Hitimisho?",
      mcq(
        [
          "Ndiyo maana napenda familia yangu.",
          "Habari yangu ni Amina.",
          "Mimi ni mwanafunzi.",
          "Ninapenda somo.",
        ],
        0,
      ),
      "Ndiyo maana napenda familia yangu.",
      ["Hitimisho huanza na 'Ndiyo maana...'."],
    ),
    q1(
      "k2b-insh-16",
      "standard",
      "Ni mada ipi sio ya insha rahisi?",
      mcq(
        ["Siku yangu", "Historia ya dunia", "Familia yangu", "Rafiki yangu"],
        1,
      ),
      "Historia ya dunia",
      ["Historia ya dunia ni mada ngumu, si rahisi."],
    ),
    q1(
      "k2b-insh-17",
      "standard",
      "Tunapaswa kuandika sentensi ngapi kwa insha rahisi?",
      mcq(["Moja", "Mbili", "Tatu au zaidi", "Nyingi sana"], 2),
      "Tatu au zaidi",
      ["Insha rahisi huwa na sentensi tatu au zaidi."],
    ),
    q1(
      "k2b-insh-18",
      "standard",
      "Ni sentensi ipi sahihi kabisa?",
      mcq(
        [
          "Mimi ni mwanafunzi wa darasa la pili.",
          "Mimi ni mwanafunzi darasa la pili.",
          "Mimi ni mwanafunzi wa darasa la pili",
          "Mimi ni mwanafunzi wa darasa la pili!",
        ],
        0,
      ),
      "Mimi ni mwanafunzi wa darasa la pili.",
      ["Sentensi sahihi huanza kwa herufi kubwa na kumalizika kwa nukta."],
    ),
    q1(
      "k2b-insh-19",
      "standard",
      "Ni sentensi ipi ya Mwili?",
      mcq(
        [
          "Ninapenda sana somo la Kiswahili.",
          "Habari yangu ni Amina.",
          "Ndiyo maana napenda.",
          "Nakumbuka leo.",
        ],
        0,
      ),
      "Ninapenda sana somo la Kiswahili.",
      ["Mwili ni sehemu ya maelezo."],
    ),
    q1(
      "k2b-insh-20",
      "standard",
      "Ni mada ipi ya insha rahisi?",
      mcq(
        [
          "Rafiki yangu",
          "Historia ya dunia",
          "Sayansi ya angani",
          "Hesabu ngumu",
        ],
        0,
      ),
      "Rafiki yangu",
      ["Rafiki yangu ni mada rahisi."],
    ),
    q1(
      "k2b-insh-21",
      "advanced",
      "Ni sentensi ipi sahihi ya insha?",
      mcq(
        [
          "Ninapenda somo la Kiswahili na stadi za uandishi.",
          "Ninapenda somo la Kiswahili stadi za uandishi.",
          "Ninapenda somo la Kiswahili, stadi za uandishi.",
          "Ninapenda somo la Kiswahili stadi za uandishi!",
        ],
        0,
      ),
      "Ninapenda somo la Kiswahili na stadi za uandishi.",
      ["Na ni kiunganishi sahihi."],
    ),
    q1(
      "k2b-insh-22",
      "advanced",
      "Kwa nini tunapenda kuandika insha?",
      mcq(
        [
          "Ili kujieleza na kujifunza kuandika",
          "Ili kupita mtihani",
          "Ili kupumzika",
          "Ili kuonyesha ujuzi wa wanasayansi",
        ],
        0,
      ),
      "Ili kujieleza na kujifunza kuandika",
      ["Insha hufundisha kuandika na kujieleza."],
    ),
    q1(
      "k2b-insh-23",
      "advanced",
      "Ni sentensi ipi sahihi ya Hitimisho?",
      mcq(
        [
          "Ndiyo maana napenda rafiki zangu.",
          "Rafiki zangu ni nzuri.",
          "Habari yangu ni Amina.",
          "Mimi ni mwanafunzi.",
        ],
        0,
      ),
      "Ndiyo maana napenda rafiki zangu.",
      ["Hitimisho huanza na 'Ndiyo maana...'."],
    ),
    bq({
      key: "k2b-insh-24",
      difficulty: "advanced",
      prompt: "Andika insha rahisi ya sentensi tatu kuhusu 'Siku yangu'.",
      answer: text([
        "Habari yangu ni Juma. Siku yangu ni nzuri. Ninapenda sana kucheza na marafiki.",
        "Habari yangu ni Juma. Siku yangu ni nzuri. Ninapenda sana kucheza na marafiki",
        "Habari yangu ni Amina. Siku yangu ni nzuri. Ninapenda sana kusoma vitabu.",
        "Habari yangu ni Amina. Siku yangu ni nzuri. Ninapenda sana kusoma vitabu",
      ]),
      finalAnswer:
        "Habari yangu ni Juma. Siku yangu ni nzuri. Ninapenda sana kucheza na marafiki.",
      steps: [
        [
          "Insha lazima iwe na Habari, Mwili na Hitimisho.",
          "Sehemu zote tatu za insha zipo.",
          "B1",
        ],
        [
          "Sentensi lazima ziwe sahihi na zenye maana.",
          "Sentensi ni sahihi na zenye maana.",
          "A1",
        ],
      ],
      notes: ["Insha yoyote sahihi yenye sehemu tatu inakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const kiswahili2ExpandB: StrandSeed = {
  slug: "lugha-na-maandishi",
  title: "Lugha na Maandishi",
  subStrands: [
    {
      slug: "sarufi",
      title: "Sarufi",
      description: "Viunganishi, vivumishi na msamiati.",
      concepts: [viunganishiConcept, kivumishiConcept, msamiatiConcept],
    },
    {
      slug: "soma-na-andika",
      title: "Soma na Andika",
      description: "Kusoma hadithi na kuandika insha rahisi.",
      concepts: [kusomaHadithiConcept, inshaConcept],
    },
  ],
};
