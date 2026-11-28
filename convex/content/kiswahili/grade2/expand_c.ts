import {
  bq,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Kiswahili Gredi 2 (Lower Primary) — expansion strand C.
 * Covers NEW topics not in "Soma na Andika", expand_a or expand_b:
 * nyakati za siku na saa, desturi na mila, kazi za nyumbani
 * na kiasi. Question keys are prefixed "k2c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const saaJedwali = table(
  ["Wakati", "Saa", "Mazoezi"],
  [
    ["Asubuhi", "06:00 - 11:00", "Kuamka, kusoma, kwenda shuleni"],
    ["Mchana", "12:00 - 17:00", "Lunch, kucheza, kazi ya nyumbani"],
    ["Jioni", "18:00 - 21:00", "Kula chakula, kujisomea, kulala"],
    ["Usiku", "22:00 - 05:00", "Kulala, kuota"],
  ],
  "Nyakati za siku na saa",
);

const desturiJedwali = table(
  ["Desturi au mila", "Maana", "Mfano"],
  [
    ["Kushika mikono kwa wazee", "Kuonyesha heshima", "Mtoto anashika mkono wa bibi."],
    ["Kusherehekea kuzaliwa", "Kuwa na sherehe ya mtoto", "Walifanya sherehe ya kuzaliwa kwa Amani."],
    ["Kusamehe", "Kuomba msamaha na kusamehe", "Walisamehe kila mmoja."],
    ["Kutembelea ndugu", "Kuona ndugu na abiria", "Kaka alitembelea dada yake."],
  ],
  "Desturi na mila za Kenya",
);

const kaziJedwali = table(
  ["Kazi", "Kufanya nini", "Mfano"],
  [
    ["Kupika", "Kutengeneza chakula", "Mama anapika ugali."],
    ["Kufua nguo", "Kuoshea nguo", "Dada anafua nguo za shule."],
    ["Kusafisha chumba", "Kufagia na kupiga vumbi", "Watoto wanasafisha chumba chao."],
    ["Kumwagilia mimea", "Kumpa maji mimea", "Juma anamia mimea kila asubuhi."],
    ["Kuoza vyombo", "Kuoshea vyombo", "Mtoto anooza vyombo vya chakula."],
  ],
  "Kazi za nyumbani",
);

const kiasiJedwali = table(
  ["Kiasi", "Maana", "Mfano"],
  [
    ["Nusu", "Sehemu ya mbili (1/2)", "Nimekula nusu ya mkate."],
    ["Robo", "Sehemu ya nne (1/4)", "Amevua robo ya keki."],
    ["Nene", "Kiasi kizima", "Amevua keki nzima."],
    ["Kidogo", "Kiasi kidogo", "Wamekula chakula kidogo."],
    ["Nyingi", "Kiasi kikubwa", "Mafungashio mengine yamebaki mengi."],
  ],
  "Neno la kiasi",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Maisha na Maadili                                    */
/* ------------------------------------------------------------------ */

const nyakatiSaaConcept = makeConcept({
  slug: "nyakati-na-saa",
  title: "Nyakati za siku na saa",
  summary:
    "Siku ina nyakati nne: asubuhi, mchana, jioni na usiku. Saa hutumika kuonyesha muda unaopita.",
  lesson: {
    objectives: [
      "Kutambua nyakati za siku: asubuhi, mchana, jioni, usiku",
      "Kusoma saa kwenye saa namba",
      "Kutumia maneno ya saa katika sentensi",
    ],
    explanation: [
      "Siku ina nyakati nne kuu. Asubuhi ni wakati tunapoamka na kwenda shuleni (saa 06:00 hadi 11:00). Mchana ni wakati wa chakula cha mchana na kucheza (saa 12:00 hadi 17:00). Jioni ni wakati wa chakula cha jioni na kusoma (saa 18:00 hadi 21:00). Usiku ni wakati wa kulala (saa 22:00 hadi 05:00).",
      "Saa inahesabiwa kutoka saa 12 usiku. Saa ya asubuhi ni saa 6, saa 7, saa 8 na kadhalika. Saa ya mchana ni saa 12, saa 1, saa 2 na kadhalika. Saa ya jioni ni saa 6, saa 7, saa 8 na saa 9.",
      "Tunapotajatimiza, tunasema 'saa inane za asubuhi' au 'saa tano za jioni'. Tunaweza kuonyesha wakati kwa namba, kama 'saa 07:00 asubuhi'.",
      "Tazama jedwali la nyakati. Ukijua nyakati na saa, utaweza kupanga siku yako. Kumbuka: asubuhi ni kuamka, mchana ni kucheza, jioni ni kula na kusoma, usiku ni kulala.",
    ],
    keyFacts: [
      { title: "Asubuhi", statement: "Saa 06:00 - 11:00: kuamka, kusoma, kwenda shuleni." },
      { title: "Mchana", statement: "Saa 12:00 - 17:00: chakula cha mchana, kucheza." },
      { title: "Jioni", statement: "Saa 18:00 - 21:00: chakula cha jioni, kusoma." },
      { title: "Usiku", statement: "Saa 22:00 - 05:00: kulala." },
      { title: "Saa", statement: "Saa ya asubuhi: 6, 7, 8; saa ya jioni: 6, 7, 8, 9." },
    ],
    workedExample: {
      problem: "Wakati ni saa 07:00. Ni wakati gani wa siku?",
      diagram: saaJedwali,
      steps: [
        "Saa 07:00 iko katika muda wa asubuhi (06:00 - 11:00).",
        "Kwa hiyo ni wakati wa asubuhi.",
      ],
      answer: "Ni wakati wa asubuhi.",
    },
    commonMistakes: [
      "Kuchanganya saa ya asubuhi na saa ya mchana",
      "Kusema 'saa kumi na mbili za mchana' badala ya 'saa 12:00'",
      "Kusahau kwamba saa ya jioni huanza saa 6",
    ],
    realLifeLink:
      "Unapotumia saa, unaweza kupanga ratiba yako: kusoma saa 6 asubuhi, kucheza saa 4 mchana, kulala saa 9 usiku.",
    diagrams: [
      saaJedwali,
      passage(
        "prose",
        [
          "Amani huamka saa sita asubuhi.",
          "Yeye huenda shuleni saa saba asubuhi.",
          "Baba anapika chakula cha mchana saa 12:00.",
          "Wanafunzi hula chakula cha jioni saa moja.",
          "Watoto hulala saa tisa usiku.",
        ],
        { title: "Ratiba ya siku" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nyakati za siku",
      statement: "Siku ina nyakati nne: asubuhi, mchana, jioni na usiku.",
    },
    {
      kind: "convention",
      title: "Saa",
      statement: "Saa huonyeshwa kwa namba, kama saa 7:00 asubuhi.",
    },
    {
      kind: "convention",
      title: "Muda wa nyakati",
      statement: "Asubuhi 06:00-11:00, mchana 12:00-17:00, jioni 18:00-21:00, usiku 22:00-05:00.",
    },
  ],
  questions: [
    q1(
      "k2c-saa-01",
      "foundation",
      "Siku ina nyakati ngapi kuu?",
      mcq(["Mbili", "Tatu", "Nne", "Tano"], 2),
      "Nne",
      ["Siku ina nyakati nne: asubuhi, mchana, jioni, usiku."],
    ),
    q1(
      "k2c-saa-02",
      "foundation",
      "Ni wakati gani tunapoamka na kwenda shuleni?",
      mcq(["Mchana", "Asubuhi", "Jioni", "Usiku"], 1),
      "Asubuhi",
      ["Asubuhi ni wakati wa kuamka na kusoma."],
    ),
    q1(
      "k2c-saa-03",
      "foundation",
      "Ni wakati gani tunalaleni na kuota?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 3),
      "Usiku",
      ["Usiku ni wakati wa kulala."],
    ),
    q1(
      "k2c-saa-04",
      "foundation",
      "Ni wakati gani tunapohula chakula cha mchana?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 1),
      "Mchana",
      ["Mchana ni wakati wa chakula cha mchana."],
    ),
    q1(
      "k2c-saa-05",
      "foundation",
      "Ni wakati gani tunapohula chakula cha jioni?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 2),
      "Jioni",
      ["Jioni ni wakati wa chakula cha jioni."],
    ),
    q1(
      "k2c-saa-06",
      "foundation",
      "Saa 07:00 asubuhi ni wakati gani wa siku?",
      mcq(["Mchana", "Asubuhi", "Jioni", "Usiku"], 1),
      "Asubuhi",
      ["Saa 07:00 iko katika muda wa asubuhi."],
      saaJedwali,
    ),
    q1(
      "k2c-saa-07",
      "foundation",
      "Saa 01:00 mchana ni wakati gani wa siku?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 1),
      "Mchana",
      ["Saa 01:00 ni saa ya mchana."],
    ),
    q1(
      "k2c-saa-08",
      "foundation",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Amani huamka saa moja usiku.",
          "Amani huamka saa moja asubuhi.",
          "Amani huamka saa moja mchana.",
          "Amani huamka saa moja jioni.",
        ],
        1,
      ),
      "Amani huamka saa moja asubuhi.",
      ["Kuamka hufanyika asubuhi."],
    ),
    q1(
      "k2c-saa-09",
      "foundation",
      "Saa inahesabiwa kuanzia lini?",
      mcq(["Saa sita asubuhi", "Saa 12 usiku", "Saa 6 mchana", "Saa 12 mchana"], 1),
      "Saa 12 usiku",
      ["Saa huanza saa 12 usiku."],
    ),
    q1(
      "k2c-saa-11",
      "standard",
      "Sentensi 'Wanafunzi hula chakula cha jioni saa moja.' inamaanisha saa ngapi?",
      mcq(["Saa 01:00", "Saa 13:00", "Saa 21:00", "Saa 01:00 usiku"], 0),
      "Saa 01:00",
      ["Saa moja ni saa 01:00."],
    ),
    q1(
      "k2c-saa-12",
      "standard",
      "Ni sentensi ipi ya wakati wa mchana?",
      mcq(
        [
          "Watoto wanacheza uwanjani saa 12:00.",
          "Watoto wanacheza uwanjani saa 07:00.",
          "Watoto wanacheza uwanjani saa 19:00.",
          "Watoto wanacheza uwanjani saa 23:00.",
        ],
        0,
      ),
      "Watoto wanacheza uwanjani saa 12:00.",
      ["Saa 12:00 ni saa ya mchana."],
    ),
    q1(
      "k2c-saa-13",
      "standard",
      "Amani anasoma kitabu saa 8:00 jioni. Ni wakati gani?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 2),
      "Jioni",
      ["Saa 8:00 jioni ni wakati wa jioni."],
    ),
    q1(
      "k2c-saa-14",
      "advanced",
      "Ni sentensi ipi isiyo na saa sahihi?",
      mcq(
        [
          "Mwanafunzi huenda shuleni saa 7 asubuhi.",
          "Mwanafunzi huenda shuleni saa 7 mchana.",
          "Mwanafunzi huenda shuleni saa 7 jioni.",
          "Mwanafunzi huenda shuleni saa 7 usiku.",
        ],
        1,
      ),
      "Mwanafunzi huenda shuleni saa 7 mchana.",
      ["Shule huanza asubuhi, si mchana."],
      saaJedwali,
    ),
    q1(
      "k2c-saa-15",
      "standard",
      "Chagua sentensi sahihi kwa saa: '___.'.",
      text([
        "Watoto hulala saa 10 usiku.",
        "Watoto hulala saa 10 usiku",
        "Watoto hulala saa 10 mchana.",
      ]),
      "Watoto hulala saa 10 usiku.",
      ["Kulala hufanyika usiku."],
    ),
    q1(
      "k2c-saa-16",
      "standard",
      "Ni sentensi ipi yenye saa ya jioni?",
      mcq(
        [
          "Baba anapika ugali saa 12:00.",
          "Baba anapika ugali saa 18:00.",
          "Baba anapika ugali saa 09:00.",
          "Baba anapika ugali saa 23:00.",
        ],
        1,
      ),
      "Baba anapika ugali saa 18:00.",
      ["Saa 18:00 ni saa ya jioni."],
    ),
    q1(
      "k2c-saa-17",
      "standard",
      "Tazama jedwali. Saa 10:00 ni wakati gani?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 0),
      "Asubuhi",
      ["Saa 10:00 bado ni asubuhi (06:00-11:00)."],
    ),
    q1(
      "k2c-saa-18",
      "standard",
      "Mwanamke anafua nguo saa 5 mchana. Ni wakati gani?",
      mcq(["Asubuhi", "Mchana", "Jioni", "Usiku"], 1),
      "Mchana",
      ["Saa 5 mchana ni wakati wa mchana."],
    ),
    q1(
      "k2c-saa-19",
      "advanced",
      "Baba hutoka kazini saa 5 jioni na kufika nyumbani saa 6 jioni. Ni muda gani?",
      mcq(
        ["Saa moja", "Saa mbili", "Saa tatu", "Saa nne"],
        0,
      ),
      "Saa moja",
      ["Kutoka saa 5 hadi saa 6 ni saa moja."],
    ),
    q1(
      "k2c-saa-20",
      "advanced",
      "Sentensi 'Ninasoma kitabu saa 7 usiku.' ina makosa gani?",
      mcq(
        [
          "Saa 7 usiku ni wakati wa kulala, si kusoma",
          "Saa 7 usiku ni wakati wa mchana",
          "Saa 7 usiku ni wakati wa asubuhi",
          "Saa 7 usiku ni wakati wa jioni",
        ],
        0,
      ),
      "Saa 7 usiku ni wakati wa kulala, si kusoma",
      ["Usiku ni wakati wa kulala."],
      passage(
        "prose",
        [
          "Watoto husoma kitabu saa 4 mchana.",
          "Watoto hulala kitabu saa 10 usiku.",
          "Watoto huamka kitabu saa 6 asubuhi.",
        ],
        { title: "Saa na vitendo" },
      ),
    ),
  ],
});

const desturiMilaConcept = makeConcept({
  slug: "desturi-na-mila",
  title: "Desturi na mila za Kenya",
  summary:
    "Desturi ni matendo yanayofanywa na watu, kama kushika mikono kwa wazee na kusherehekea kuzaliwa. Mila ni desturi za watu.",
  lesson: {
    objectives: [
      "Kutofautisha desturi na mila",
      "Kutambua desturi za Kenya",
      "Kuchagua matendo yanayofaa kulingana na desturi",
    ],
    explanation: [
      "Desturi ni matendo yanayofanywa na watu katika jamii, kama kushika mikono kwa wazee au kusherehekea kuzaliwa. Mila ni desturi za watu zilizokuhamishiwa kutoka kizazi hadi kizazi.",
      "Desturi za Kenya ni nyingi. Tunashika mikono kwa wazee kuonyesha heshima. Tunasherehekea kuzaliwa kwa Watoto wake. Tunatembelea ndugu na mabwana. Tunakua na sherehe za mahusiano.",
      "Desturi za heshima ni muhimu. Tunashika mikono kwa wazee, tunatafuta msamaha tukipoteza, tunashukuru kwa wema. Hizi ni desturi nzuri za Kenya.",
      "Tazama jedwali la desturi. Ukijua desturi na mila, utaweza kuishi kwa heshima na ushirika. Kumbuka: desturi ni matendo, mila ni desturi za watu.",
    ],
    keyFacts: [
      { title: "Desturi", statement: "Matendo yanayofanywa na watu katika jamii." },
      { title: "Mila", statement: "Desturi za watu zilizokuhamishiwa kizazi hadi kizazi." },
      { title: "Heshima", statement: "Shika mikono kwa wazee, tafuta msamaha." },
      { title: "Sherehe", statement: "Kusherehekea kuzaliwa, ndoa, mahusiano." },
    ],
    workedExample: {
      problem: "Mtoto anakutana na bibi yake. Kila anapaswa kufanya nini?",
      diagram: desturiJedwali,
      steps: [
        "Desturi ya Kenya ni kushika mikono kwa wazee.",
        "Mtoto anapaswa kumshika mikono bibi yake.",
      ],
      answer: "Anampikia bibi yake na kumshika mkono.",
    },
    commonMistakes: [
      "Kuchanganya desturi na mila",
      "Kusahau desturi za heshima",
      "Kufanya desturi mbaya badala ya nzuri",
    ],
    realLifeLink:
      "Unapokutana na wazee, unapokula na familia, unaposherehekea kuzaliwa — unatumia desturi za Kenya kila siku.",
    diagrams: [
      desturiJedwali,
      passage(
        "prose",
        [
          "Bibi alikutana na wajukuu zake.",
          "Wajukuu walimpikia mikono na kumwomba baraka.",
          "Walisherehekea kuzaliwa kwa mtoto mdogo.",
          "Walisamehe kila mmoja na walikula pamoja.",
        ],
        { title: "Sherehe ya familia" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Desturi",
      statement: "Desturi ni matendo yanayofanywa na watu katika jamii.",
    },
    {
      kind: "definition",
      title: "Mila",
      statement: "Mila ni desturi za watu zilizokuhamishiwa kizazi hadi kizazi.",
    },
    {
      kind: "convention",
      title: "Heshima",
      statement: "Shika mikono kwa wazee, tafuta msamaha, shukuru kwa wema.",
    },
  ],
  questions: [
    q1(
      "k2c-dest-01",
      "foundation",
      "Desturi ni nini?",
      mcq(
        ["Matendo yanayofanywa na watu katika jamii", "Saa za siku", "Maneno ya heshima", "Vyakula vya Kenya"],
        0,
      ),
      "Matendo yanayofanywa na watu katika jamii",
      ["Desturi ni matendo ya jamii."],
    ),
    q1(
      "k2c-dest-02",
      "foundation",
      "Mila ni nini?",
      mcq(
        ["Desturi za watu zilizokuhamishiwa kizazi hadi kizazi", "Mimba za watu", "Vyakula vya kienyeji", "Miji ya Kenya"],
        0,
      ),
      "Desturi za watu zilizokuhamishiwa kizazi hadi kizazi",
      ["Mila ni desturi za kizazi."],
    ),
    q1(
      "k2c-dest-03",
      "foundation",
      "Ni desturi gani ya heshima kwa wazee?",
      mcq(["Kushika mikono", "Kutupiga kelele", "Kutotembelea", "Kusoma kitabu"], 0),
      "Kushika mikono",
      ["Shika mikono ni desturi ya heshima."],
    ),
    q1(
      "k2c-dest-04",
      "foundation",
      "Mtoto anapata zawadi ya kuzaliwa. Ni sherehe gani?",
      mcq(["Sherehe ya kuzaliwa", "Sherehe ya kifo", "Sherehe ya shule", "Sherehe ya mvua"], 0),
      "Sherehe ya kuzaliwa",
      ["Kuzaliwa ni sherehe ya mtoto."],
    ),
    q1(
      "k2c-dest-05",
      "foundation",
      "Ni desturi gani ya kusamehe?",
      mcq(["Kusamehe kila mtu", "Kuchukia kila mtu", "Kusoma kitabu", "Kucheza mpira"], 0),
      "Kusamehe kila mtu",
      ["Kusamehe ni desturi njema ya Kenya."],
    ),
    q1(
      "k2c-dest-06",
      "foundation",
      "Ni sentensi ipi yenye desturi?",
      mcq(
        [
          "Mtoto alimpikia bibi mkono na kumwomba baraka.",
          "Mtoto alimtupia bibi kitabu.",
          "Mtoto alimtombolea bibi kiatu.",
          "Mtoto alimtaka bibi aondoke nyumbani.",
        ],
        0,
      ),
      "Mtoto alimpikia bibi mkono na kumwomba baraka.",
      ["Kupikia mkono ni desturi ya heshima."],
      desturiJedwali,
    ),
    q1(
      "k2c-dest-07",
      "foundation",
      "Ni sentensi ipi ya mila?",
      mcq(
        [
          "Tulisherehekea kuzaliwa kwa mtoto.",
          "Tulisherehekea kuzaliwa kwa mbwa.",
          "Tulisherehekea kuzaliwa kwa nyumba.",
          "Tulisherehekea kuzaliwa kwa mti.",
        ],
        0,
      ),
      "Tulisherehekea kuzaliwa kwa mtoto.",
      ["Kuzaliwa kwa mtoto ni mila ya Kenya."],
    ),
    q1(
      "k2c-dest-08",
      "foundation",
      "Ni neno gani si desturi?",
      mcq(["Kushika mikono", "Kusamehe", "Kucheza mpira", "Kusherehekea"], 2),
      "Kucheza mpira",
      ["Kucheza mpira si desturi."],
    ),
    q1(
      "k2c-dest-09",
      "foundation",
      "Ni sentensi ipi sahihi kwa desturi?",
      mcq(
        [
          "Watoto walimpikia wazee mikono na kuzungumza naye.",
          "Watoto walimtupa wazee kitabu.",
          "Watoto walimtaka wazee aondoke.",
          "Watoto walimtupia wazee mchanga.",
        ],
        0,
      ),
      "Watoto walimpikia wazee mikono na kuzungumza naye.",
      ["Kupikia mikono ni desturi ya heshima."],
    ),
    q1(
      "k2c-dest-10",
      "foundation",
      "Ni desturi gani ya Kenya?",
      mcq(["Kushika mikono kwa wazee", "Kutotembelea ndugu", "Kuchukia familia", "Kukataa chakula"], 0),
      "Kushika mikono kwa wazee",
      ["Shika mikono ni desturi ya Kenya."],
    ),
    q1(
      "k2c-dest-11",
      "standard",
      "Sentensi 'Kaka alitembelea dada yake.' ina desturi gani?",
      mcq(
        [
          "Desturi ya kutembelea ndugu",
          "Desturi ya kusoma",
          "Desturi ya kucheza",
          "Desturi ya kulala",
        ],
        0,
      ),
      "Desturi ya kutembelea ndugu",
      ["Kutembelea ndugu ni desturi."],
    ),
    q1(
      "k2c-dest-12",
      "standard",
      "Ni sentensi ipi isiyo ya desturi?",
      mcq(
        [
          "Tulisherehekea kuzaliwa kwa mtoto.",
          "Tulisherehekea kuzaliwa kwa kitten.",
          "Tulisherehekea kuzaliwa kwa mtoto mdogo.",
          "Tulisherehekea kuzaliwa kwa mtoto wetu.",
        ],
        1,
      ),
      "Tulisherehekea kuzaliwa kwa kitten.",
      ["Kuzaliwa kwa kitten si desturi ya Kenya."],
    ),
    q1(
      "k2c-dest-13",
      "standard",
      "Mila ni desturi zipi?",
      mcq(
        [
          "Zilizokuhamishiwa kizazi hadi kizazi",
          "Zinazofanywa kila siku",
          "Zinazotokea usiku",
          "Zinazofanywa shuleni",
        ],
        0,
      ),
      "Zilizokuhamishiwa kizazi hadi kizazi",
      ["Mila ni desturi za kizazi."],
    ),
    q1(
      "k2c-dest-14",
      "standard",
      "Ni sentensi ipi yenye mila?",
      mcq(
        [
          "Baba alimpikia bibi mkono kabla ya kumtakia baraka.",
          "Baba alimtupia bibi kitabu.",
          "Baba alimtaka bibi aondoke nyumbani.",
          "Baba alimtombolea bibi kitanda.",
        ],
        0,
      ),
      "Baba alimpikia bibi mkono kabla ya kumtakia baraka.",
      ["Kupikia mkono ni mila ya heshima."],
    ),
    q1(
      "k2c-dest-15",
      "standard",
      "Ni desturi ipi ya maadili?",
      mcq(
        [
          "Kusamehe na kusalimu kila mtu",
          "Kuchukia kila mtu",
          "Kudharau wazee",
          "Kusoma kitabu tu",
        ],
        0,
      ),
      "Kusamehe na kusalimu kila mtu",
      ["Heshima ni desturi ya Kenya."],
    ),
    q1(
      "k2c-dest-16",
      "advanced",
      "Tazama jedwali. Ni desturi ipi ya kushika mikono?",
      mcq(
        [
          "Mtoto anampikia bibi mkono",
          "Mtoto anampigia bibi makofi",
          "Mtoto anamtupa bibi kitabu",
          "Mtoto anamtaka bibi aondoke",
        ],
        0,
      ),
      "Mtoto anampikia bibi mkono",
      ["Kupikia mkono ni desturi ya heshima."],
      desturiJedwali,
    ),
    q1(
      "k2c-dest-17",
      "standard",
      "Ni sentensi ipi sahihi kwa mila?",
      mcq(
        [
          "Tulisherehekea kuzaliwa kwa mtoto na kupika chakula.",
          "Tulisherehekea kuzaliwa kwa mtihani.",
          "Tulisherehekea kuzaliwa kwa kitabu.",
          "Tulisherehekea kuzaliwa kwa mti.",
        ],
        0,
      ),
      "Tulisherehekea kuzaliwa kwa mtoto na kupika chakula.",
      ["Sherehe ya kuzaliwa ni mila ya Kenya."],
    ),
    q1(
      "k2c-dest-18",
      "advanced",
      "Ni sentensi ipi isiyo na mila?",
      mcq(
        [
          "Tulisherehekea kuzaliwa kwa mtoto.",
          "Tulisherehekea kuzaliwa kwa jua.",
          "Tulisherehekea kuzaliwa kwa mtoto wetu.",
          "Tulisherehekea kuzaliwa kwa mtoto mdogo.",
        ],
        1,
      ),
      "Tulisherehekea kuzaliwa kwa jua.",
      ["Jua halizalishwi, si mila."],
      passage(
        "prose",
        [
          "Wajukuu walimpikia bibi mikono.",
          "Walisherehekea kuzaliwa kwa mtoto mdogo.",
          "Walisamehe kila mmoja na walikula pamoja.",
        ],
        { title: "Mila ya familia" },
      ),
    ),
    bq({
      key: "k2c-dest-19",
      difficulty: "advanced",
      prompt: "Andika sentensi moja ya desturi ya Kenya.",
      answer: text([
        "Mtoto alimpikia bibi mkono na kumwomba baraka.",
        "Mtoto alimpikia bibi mkono na kumwomba baraka",
        "Watoto walimpikia wazee mikono na kuzungumza naye.",
        "Watoto walimpikia wazee mikono na kuzungumza naye",
      ]),
      finalAnswer: "Mtoto alimpikia bibi mkono na kumwomba baraka.",
      steps: [
        ["Sentensi lazima iwe na desturi ya Kenya.", "Sentensi ina desturi sahihi.", "B1"],
        ["Sentensi inapaswa kuwa na maana na mipangilio sahihi.", "Sentensi ni sahihi kisarufi.", "A1"],
      ],
      notes: ["Sentensi yoyote sahihi yenye desturi inakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Kuishi na Kazi                                      */
/* ------------------------------------------------------------------ */

const kaziNyumbaniConcept = makeConcept({
  slug: "kazi-za-nyumbani",
  title: "Kazi za nyumbani na utunzaji",
  summary:
    "Kazi za nyumbani ni kama kupika, kufua nguo na kusafisha chumba. Tunatunziana ili nyumba iwe safi.",
  lesson: {
    objectives: [
      "Kutambua kazi za nyumbani",
      "Kuchagua kazi sahihi",
      "Kuandika sentensi za kazi za nyumbani",
    ],
    explanation: [
      "Kazi za nyumbani ni kazi zinazofanywa nyumbani, kama kupika, kufua nguo, kusafisha chumba na kumwagilia mimea. Kila mtu ana wajibu wake nyumbani.",
      "Kupika ni kutengeneza chakula, kama ugali, wali au chapati. Kufua nguo ni kuoshea nguo. Kusafisha chumba ni kufagia na kupiga vumbi. Kumwagilia mimea ni kumpa maji mimea. Kuoza vyombo ni kuoshea vyombo vya chakula.",
      "Kazi za nyumbani ni muhimu kwa ustawi wa familia. Tunapofanya kazi pamoja, nyumba yetu hubaki safi na chakula kinaandaliwa. Watoto wanaweza kushirikiana na mama na baba.",
      "Tazama jedwali la kazi za nyumbani. Ukijua kazi, utaweza kujitolea kusaidia familia. Kumbuka: kazi za nyumbani ni lazima kwa kila mtu.",
    ],
    keyFacts: [
      { title: "Kupika", statement: "Kutengeneza chakula: ugali, wali, chapati." },
      { title: "Kufua nguo", statement: "Kuoshea nguo za familia." },
      { title: "Kusafisha chumba", statement: "Kufagia na kupiga vumbi." },
      { title: "Kumwagilia mimea", statement: "Kumpa maji mimea." },
      { title: "Kuoza vyombo", statement: "Kuoshea vyombo vya chakula." },
    ],
    workedExample: {
      problem: "Amani anahitajika na mama. Kazi gani anapaswa kufanya?",
      diagram: kaziJedwali,
      steps: [
        "Kazi za nyumbani ni kama kupika, kufua nguo, kusafisha chumba.",
        "Amani anaweza kufua nguo au kuoshea vyombo.",
      ],
      answer: "Amani anapaswa kufua nguo au kuoshea vyombo.",
    },
    commonMistakes: [
      "Kuchanganya 'kupika' na 'kufua nguo'",
      "Kusahau kazi za nyumbani ni lazima",
      "Kufanya kazi bila msaada wa wengine",
    ],
    realLifeLink:
      "Unapofanya kazi za nyumbani, unasaidia familia na kujifunza uwajibikaji.",
    diagrams: [
      kaziJedwali,
      passage(
        "prose",
        [
          "Asubuhi, Juma husafisha chumba chake.",
          "Wajibu wake ni kufagia sakafu na kupiga vumbi.",
          "Mchana, dada yake anafua nguo za shule.",
          "Jioni, mama anapika ugali na mboga.",
          "Watoto wanasafisha vyombo baada ya chakula.",
        ],
        { title: "Kazi za nyumbani" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kazi za nyumbani",
      statement: "Kazi za nyumbani ni kazi zinazofanywa nyumbani kwa ustawi wa familia.",
    },
    {
      kind: "convention",
      title: "Uhusiano",
      statement: "Kazi za nyumbani ni lazima kwa kila mtu nyumbani.",
    },
  ],
  questions: [
    q1(
      "k2c-kazi-01",
      "foundation",
      "Kazi za nyumbani ni nini?",
      mcq(
        ["Kazi zinazofanywa nyumbani kwa ustawi wa familia", "Kazi za shuleni", "Kazi za uwanjani", "Kazi za ofisini"],
        0,
      ),
      "Kazi zinazofanywa nyumbani kwa ustawi wa familia",
      ["Kazi za nyumbani ni za nyumbani."],
    ),
    q1(
      "k2c-kazi-02",
      "foundation",
      "Ni kazi gani ya nyumbani?",
      mcq(["Kupika ugali", "Kusoma kitabu", "Kucheza mpira", "Kulala kitandani"], 0),
      "Kupika ugali",
      ["Kupika ni kazi ya nyumbani."],
    ),
    q1(
      "k2c-kazi-03",
      "foundation",
      "Ni kazi gani ya kufua?",
      mcq(["Kufua nguo", "Kufua msafara", "Kufua moto", "Kufua maji"], 0),
      "Kufua nguo",
      ["Kufua ni kuoshea nguo."],
    ),
    q1(
      "k2c-kazi-04",
      "foundation",
      "Ni kazi gani ya kusafisha chumba?",
      mcq(["Kufagia na kupiga vumbi", "Kufua nguo", "Kupika ugali", "Kusoma kitabu"], 0),
      "Kufagia na kupiga vumbi",
      ["Kusafisha ni kufagia na kupiga vumbi."],
    ),
    q1(
      "k2c-kazi-05",
      "foundation",
      "Ni kazi gani ya kumwagilia?",
      mcq(["Kumwagilia mimea", "Kumwagilia vitani", "Kumwagilia maji", "Kumwagilia vitabu"], 0),
      "Kumwagilia mimea",
      ["Kumwagilia ni kumpa maji mimea."],
    ),
    q1(
      "k2c-kazi-06",
      "foundation",
      "Ni sentensi ipi ya kazi ya nyumbani?",
      mcq(
        [
          "Mama anapika ugali.",
          "Mama anasoma kitabu.",
          "Mama anacheza mpira.",
          "Mama analala kitandani.",
        ],
        0,
      ),
      "Mama anapika ugali.",
      ["Kupika ni kazi ya nyumbani."],
      kaziJedwali,
    ),
    q1(
      "k2c-kazi-07",
      "foundation",
      "Ni kazi gani ya kuoshea?",
      mcq(["Kuoza vyombo", "Kuoza nguo", "Kuoza vitabu", "Kuoza vyombo vya moto"], 0),
      "Kuoza vyombo",
      ["Kuoza ni kuoshea vyombo."],
    ),
    q1(
      "k2c-kazi-08",
      "foundation",
      "Ni sentensi ipi isiyo ya kazi ya nyumbani?",
      mcq(
        [
          "Dada anafua nguo za shule.",
          "Dada anasoma kitabu.",
          "Dada anapika wali.",
          "Dada anasafisha chumba.",
        ],
        1,
      ),
      "Dada anasoma kitabu.",
      ["Kusoma si kazi ya nyumbani."],
    ),
    q1(
      "k2c-kazi-09",
      "foundation",
      "Ni kazi gani ya kufagia?",
      mcq(["Kufagia sakafu", "Kufagia vitabu", "Kufagia nguo", "Kufagia vyombo"], 0),
      "Kufagia sakafu",
      ["Kufagia ni kusafisha sakafu."],
    ),
    q1(
      "k2c-kazi-11",
      "standard",
      "Chagua kazi sahihi: '___'.",
      text([
        "Watoto wanasafisha chumba chao.",
        "Watoto wanasafisha chumba chao",
        "Watoto wanasafisha chumba chao kila siku.",
      ]),
      "Watoto wanasafisha chumba chao.",
      ["Kusafisha chumba ni kazi ya nyumbani."],
    ),
    q1(
      "k2c-kazi-12",
      "standard",
      "Ni sentensi ipi ya kuoshea vyombo?",
      mcq(
        [
          "Watoto wanasafisha vyombo baada ya chakula.",
          "Watoto wanasafisha nguo baada ya chakula.",
          "Watoto wanasafisha mitaa baada ya chakula.",
          "Watoto wanasafisha vitabu baada ya chakula.",
        ],
        0,
      ),
      "Watoto wanasafisha vyombo baada ya chakula.",
      ["Vyombo ni vyombo vya chakula."],
    ),
    q1(
      "k2c-kazi-13",
      "standard",
      "Ni kazi gani ya kufua nguo?",
      mcq(
        [
          "Dada anafua nguo za shule.",
          "Dada anafua nguo za chakula.",
          "Dada anafua nguo za moto.",
          "Dada anafua nguo za vitabu.",
        ],
        0,
      ),
      "Dada anafua nguo za shule.",
      ["Kufua ni kazi ya nguo."],
    ),
    q1(
      "k2c-kazi-14",
      "standard",
      "Ni sentensi ipi isiyo ya kazi?",
      mcq(
        [
          "Mama anapika ugali.",
          "Mama anasoma kitabu.",
          "Mama anafua nguo.",
          "Mama anasafisha chumba.",
        ],
        1,
      ),
      "Mama anasoma kitabu.",
      ["Kusoma si kazi ya nyumbani."],
    ),
    q1(
      "k2c-kazi-15",
      "standard",
      "Ni kazi gani ya kumwagilia mimea?",
      mcq(
        [
          "Juma anamililia mimea kila asubuhi.",
          "Juma anamililia vitabu kila asubuhi.",
          "Juma anamililia nguo kila asubuhi.",
          "Juma anamililia vyombo kila asubuhi.",
        ],
        0,
      ),
      "Juma anamililia mimea kila asubuhi.",
      ["Kumwagilia ni kazi ya mimea."],
    ),
    q1(
      "k2c-kazi-16",
      "advanced",
      "Ni sentensi ipi sahihi kwa utunzaji?",
      mcq(
        [
          "Familia inafanya kazi pamoja nyumbani.",
          "Familia inasoma pamoja nyumbani.",
          "Familia inacheza pamoja nyumbani.",
          "Familia inakula pamoja nyumbani.",
        ],
        0,
      ),
      "Familia inafanya kazi pamoja nyumbani.",
      ["Kazi pamoja ni utunzaji."],
    ),
    q1(
      "k2c-kazi-17",
      "standard",
      "Ni kazi gani ya kufagia?",
      mcq(
        [
          "Watoto wanabeba magunia ya vyakula.",
          "Watoto wafagia sakafu.",
          "Watoto wanapika ugali.",
          "Watoto wanasoma vitabu.",
        ],
        1,
      ),
      "Watoto wafagia sakafu.",
      ["Kufagia ni kazi ya kusafisha."],
    ),
    q1(
      "k2c-kazi-18",
      "advanced",
      "Ni sentensi ipi isiyo ya kazi ya nyumbani?",
      mcq(
        [
          "Watoto wanatumia bidii nyumbani.",
          "Watoto wanacheza nyumbani.",
          "Watoto wanasafisha nyumbani.",
          "Watoto wanapika nyumbani.",
        ],
        1,
      ),
      "Watoto wanacheza nyumbani.",
      ["Kucheza si kazi ya nyumbani."],
      passage(
        "prose",
        [
          "Asubuhi, Juma husafisha chumba chake.",
          "Wajibu wake ni kufagia sakafu na kupiga vumbi.",
          "Mchana, dada yake anafua nguo za shule.",
          "Jioni, mama anapika ugali na mboga.",
        ],
        { title: "Ratiba ya nyumbani" },
      ),
    ),
    bq({
      key: "k2c-kazi-19",
      difficulty: "advanced",
      prompt: "Andika sentensi moja ya kazi ya nyumbani.",
      answer: text([
        "Mama anapika ugali.",
        "Mama anapika ugali",
        "Watoto wanasafisha chumba chao.",
        "Watoto wanasafisha chumba chao",
      ]),
      finalAnswer: "Mama anapika ugali.",
      steps: [
        ["Sentensi lazima iwe na kazi ya nyumbani.", "Sentensi ina kazi sahihi.", "B1"],
        ["Sentensi inapaswa kuwa na maana na mipangilio sahihi.", "Sentensi ni sahihi kisarufi.", "A1"],
      ],
      notes: ["Sentensi yoyote sahihi yenye kazi ya nyumbani inakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 3: Kiasi                                               */
/* ------------------------------------------------------------------ */

const kiasiConcept = makeConcept({
  slug: "kiasi",
  title: "Kiasi",
  summary:
    "Kiasi ni neno linaloonyesha ukubwa wa kitu, kama nusu, robo, nene na kidogo. Tunatumia kiasi katika kuhesabu na kupima.",
  lesson: {
    objectives: [
      "Kutambua maneno ya kiasi",
      "Kuchagua kiasi sahihi",
      "Kuandika sentensi za kiasi",
    ],
    explanation: [
      "Kiasi ni neno linaloonyesha ukubwa au wingi wa kitu. Maneno ya kiasi ni 'nusu', 'robo', 'nene', 'kidogo' na 'nyingi'. Tunaposema 'nusu ya mkate', tunaonyesha sehemu ya mbili. Tunaposema 'robo ya keki', tunaonyesha sehemu ya nne.",
      "'Nene' inaonyesha kiasi kizima, kama 'keki nzima'. 'Kidogo' inaonyesha kiasi kidogo, kama 'chakula kidogo'. 'Nyingi' inaonyesha kiasi kikubwa, kama 'mafungashio mengi'.",
      "Kiasi hutumika katika kuhesabu, kupima na kuonyesha ukubwa. Tunaposema 'nusu ya kilo', 'robo ya lita' au 'kiasi kizima'.",
      "Tazama jedwali la kiasi. Ukijua kiasi, utaweza kuhesabu na kuonyesha ukubwa vizuri. Kumbuka: nusu ni 1/2, robo ni 1/4, nene ni kizima, kidogo ni kidogo.",
    ],
    keyFacts: [
      { title: "Nusu", statement: "Sehemu ya mbili (1/2): nusu ya mkate." },
      { title: "Robo", statement: "Sehemu ya nne (1/4): robo ya keki." },
      { title: "Nene", statement: "Kiasi kizima: keki nzima." },
      { title: "Kidogo", statement: "Kiasi kidogo: chakula kidogo." },
      { title: "Nyingi", statement: "Kiasi kikubwa: mafungashio mengi." },
    ],
    workedExample: {
      problem: "Amevua keki nzima. Ni kiasi gani?",
      diagram: kiasiJedwali,
      steps: [
        "Keki nzima inaonyesha kiasi kizima.",
        "Kiasi sahihi ni 'nene'.",
      ],
      answer: "Nene (kiasi kizima).",
    },
    commonMistakes: [
      "Kuchanganya 'nusu' na 'robo'",
      "Kusahau 'nene' ni kiasi kizima",
      "Kuchanganya 'kidogo' na 'nyingi'",
    ],
    realLifeLink:
      "Unapotengeneza chapati, unatumia 'nusu ya unga' na 'robo ya lita ya maji'. Unapokula, unasema 'nimekula nusu ya mchele'.",
    diagrams: [
      kiasiJedwali,
      passage(
        "prose",
        [
          "Mama alitengeneza chapati kwa nusu ya unga.",
          "Alitumia robo ya lita ya maji.",
          "Amevua keki nzima kwa familia.",
          "Watoto walikula chakula kidogo.",
        ],
        { title: "Kiasi katika mapishi" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Kiasi",
      statement: "Kiasi ni neno linaloonyesha ukubwa au wingi wa kitu.",
    },
    {
      kind: "convention",
      title: "Nusu na robo",
      statement: "Nusu ni 1/2, robo ni 1/4, nene ni kizima, kidogo ni kidogo.",
    },
  ],
  questions: [
    q1(
      "k2c-kiasi-01",
      "foundation",
      "Kiasi ni neno linaloonyesha nini?",
      mcq(
        ["Ukubwa au wingi wa kitu", "Jina la kitu", "Mahali pa kitu", "Wakati wa kitu"],
        0,
      ),
      "Ukubwa au wingi wa kitu",
      ["Kiasi linaonyesha ukubwa."],
    ),
    q1(
      "k2c-kiasi-02",
      "foundation",
      "Ni kiasi gani la sehemu ya mbili (1/2)?",
      mcq(["Robo", "Nusu", "Nene", "Kidogo"], 1),
      "Nusu",
      ["Nusu ni 1/2."],
    ),
    q1(
      "k2c-kiasi-03",
      "foundation",
      "Ni kiasi gani la sehemu ya nne (1/4)?",
      mcq(["Nusu", "Robo", "Nene", "Nyingi"], 1),
      "Robo",
      ["Robo ni 1/4."],
    ),
    q1(
      "k2c-kiasi-04",
      "foundation",
      "Ni kiasi gani la kitu kizima?",
      mcq(["Nusu", "Robo", "Nene", "Kidogo"], 2),
      "Nene",
      ["Nene ni kiasi kizima."],
    ),
    q1(
      "k2c-kiasi-05",
      "foundation",
      "Ni kiasi gani la kitu kidogo?",
      mcq(["Nusu", "Robo", "Nene", "Kidogo"], 3),
      "Kidogo",
      ["Kidogo ni kiasi kidogo."],
    ),
    q1(
      "k2c-kiasi-06",
      "foundation",
      "Sentensi 'Nimekula nusu ya mkate.' inatumia kiasi gani?",
      mcq(["Nusu", "Robo", "Nene", "Kidogo"], 0),
      "Nusu",
      ["Nusu ni 1/2."],
      kiasiJedwali,
    ),
    q1(
      "k2c-kiasi-07",
      "foundation",
      "Sentensi 'Amevua robo ya keki.' inatumia kiasi gani?",
      mcq(["Nusu", "Robo", "Nene", "Kidogo"], 1),
      "Robo",
      ["Robo ni 1/4."],
    ),
    q1(
      "k2c-kiasi-08",
      "foundation",
      "Ni sentensi ipi ya kiasi?",
      mcq(
        [
          "Wamekula chakula kidogo.",
          "Wamekula chakula kitabu.",
          "Wamekula chakula shuleni.",
          "Wamekula chakula mchana.",
        ],
        0,
      ),
      "Wamekula chakula kidogo.",
      ["Kidogo ni kiasi."],
    ),
    q1(
      "k2c-kiasi-09",
      "foundation",
      "Ni kiasi gani la wingi mkubwa?",
      mcq(["Kidogo", "Nyingi", "Robo", "Nusu"], 1),
      "Nyingi",
      ["Nyingi ni kiasi kikubwa."],
    ),
    q1(
      "k2c-kiasi-10",
      "foundation",
      "Sentensi 'Mafungashio mengine yamebaki mengi.' inatumia kiasi gani?",
      mcq(["Kidogo", "Nyingi", "Robo", "Nusu"], 1),
      "Nyingi",
      ["Nyingi ni wingi."],
    ),
    q1(
      "k2c-kiasi-11",
      "standard",
      "Chagua kiasi sahihi: '___ ya mkate'.",
      mcq(["Nusu", "Robo", "Nene", "Kidogo"], 0),
      "Nusu",
      ["Nusu ya mkate ni 1/2."],
    ),
    q1(
      "k2c-kiasi-12",
      "standard",
      "Ni sentensi ipi sahihi?",
      mcq(
        [
          "Amevua keki nzima kwa familia.",
          "Amevua keki nusu kwa familia.",
          "Amevua keki robo kwa familia.",
          "Amevua keki kidogo kwa familia.",
        ],
        0,
      ),
      "Amevua keki nzima kwa familia.",
      ["Nzima ni kiasi kizima."],
    ),
    q1(
      "k2c-kiasi-13",
      "standard",
      "Ni sentensi ipi ya nusu?",
      mcq(
        [
          "Nimekula nusu ya mchele.",
          "Nimekula robo ya mchele.",
          "Nimekula mchele nzima.",
          "Nimekula mchele kidogo.",
        ],
        0,
      ),
      "Nimekula nusu ya mchele.",
      ["Nusu ni 1/2."],
    ),
    q1(
      "k2c-kiasi-14",
      "standard",
      "Ni sentensi ipi isiyo ya kiasi?",
      mcq(
        [
          "Wamekula chakula kidogo.",
          "Wamekula chakula kitabu.",
          "Wamekula chakula nzima.",
          "Wamekula chakula nyingi.",
        ],
        1,
      ),
      "Wamekula chakula kitabu.",
      ["Kitabu si kiasi."],
    ),
    q1(
      "k2c-kiasi-15",
      "standard",
      "Ni kiasi gani la 'robo ya lita'?",
      mcq(["1/2", "1/4", "Nzima", "Kidogo"], 1),
      "1/4",
      ["Robo ni 1/4."],
    ),
    q1(
      "k2c-kiasi-16",
      "advanced",
      "Ni sentensi ipi ya wingi?",
      mcq(
        [
          "Mafungashio mengine yamebaki mengi.",
          "Mafungashio mengine yamebaki kidogo.",
          "Mafungashio mengine yamebaki nusu.",
          "Mafungashio mengine yamebaki robo.",
        ],
        0,
      ),
      "Mafungashio mengine yamebaki mengi.",
      ["Nyingi ni wingi."],
    ),
    q1(
      "k2c-kiasi-17",
      "standard",
      "Ni kiasi gani la 'kiasi kizima'?",
      mcq(["Nusu", "Robo", "Nene", "Kidogo"], 2),
      "Nene",
      ["Kiasi kizima ni nene."],
    ),
    q1(
      "k2c-kiasi-18",
      "advanced",
      "Ni sentensi ipi sahihi kabisa?",
      mcq(
        [
          "Mama alitengeneza chapati kwa nusu ya unga na robo ya lita ya maji.",
          "Mama alitengeneza chapati kwa nusu ya unga na nusu ya lita ya maji.",
          "Mama alitengeneza chapati kwa robo ya unga na nusu ya lita ya maji.",
          "Mama alitengeneza chapati kwa nusu ya unga na robo ya lita ya nguo.",
        ],
        0,
      ),
      "Mama alitengeneza chapati kwa nusu ya unga na robo ya lita ya maji.",
      ["Nusu na robo ni kiasi sahihi."],
      kiasiJedwali,
    ),
    bq({
      key: "k2c-kiasi-19",
      difficulty: "advanced",
      prompt: "Andika sentensi moja ya kiasi (nusu, robo, nene, kidogo au nyingi).",
      answer: text([
        "Nimekula nusu ya mkate.",
        "Nimekula nusu ya mkate",
        "Amevua robo ya keki.",
        "Amevua robo ya keki",
        "Wamekula chakula kidogo.",
        "Wamekula chakula kidogo",
      ]),
      finalAnswer: "Nimekula nusu ya mkate.",
      steps: [
        ["Sentensi lazima iwe na kiasi.", "Sentensi ina kiasi sahihi.", "B1"],
        ["Sentensi inapaswa kuwa na maana na mipangilio sahihi.", "Sentensi ni sahihi kisarufi.", "A1"],
      ],
      notes: ["Sentensi yoyote sahihi yenye kiasi inakubalika."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                      */
/* ------------------------------------------------------------------ */

export const kiswahili2ExpandC: StrandSeed = {
  slug: "maisha-na-kazi",
  title: "Maisha na Kazi",
  subStrands: [
    {
      slug: "maisha-na-maadili",
      title: "Maisha na Maadili",
      description:
        "Nyakati za siku, desturi na mila za Kenya, na heshima.",
      concepts: [nyakatiSaaConcept, desturiMilaConcept],
    },
    {
      slug: "kuishi-na-kazi",
      title: "Kuishi na Kazi",
      description:
        "Kazi za nyumbani, utunzaji na kiasi.",
      concepts: [kaziNyumbaniConcept, kiasiConcept],
    },
  ],
};
