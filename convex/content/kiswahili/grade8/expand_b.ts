import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  bq,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Kiswahili Gredi ya 8, uwanja mpya: Utamkaji na Tahajia.
 * Vijisehemu: Matamshi; Tahajia.
 * Matamshi hujumuisha utamkaji wa sauti na kutofautisha sauti
 * ghuna na sighuna. Tahajia hujumuisha miundo ya sauti na
 * alama za kuandika. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const sautiJedwali = table(
  ["Kipengele", "Maana", "Mifano"],
  [
    ["Irabu", "Sauti zinazotoka kwa uhuru bila kuzuia hewa", "a, e, i, o, u"],
    ["Konsonanti", "Sauti zinazotamkwa kwa kuzuia au kupitisha hewa", "b, d, k, m, s"],
    ["Matamko", "Utamkaji sahihi wa sauti za Kiswahili", "shamba, ng'ombe, thamani"],
  ],
  "Sehemu za matamshi",
);

const matamkoFlow = flow(
  "Hatua za kutamka neno sahihi",
  [
    ["Sikiliza", "Sikiliza neno likitamkwa na mwalimu au mzungumzaji.", "ear"],
    ["Angalia midomo", "Angalia jinsi midomo, ulimi na meno vinavyosonga.", "eye"],
    ["Tamka polepole", "Tamka neno polepole ukizingatia kila sauti.", "hand"],
    ["Linganisha", "Linganisha matamko yako na ya mwalimu.", "check"],
    ["Soma taratibu", "Soma maneno yanayofanana ili masikio yako yozee.", "eye"],
  ],
  { caption: "Utamkaji sahihi unahitaji usikivu na mazoezi." },
);

const sautiDarasani = passage(
  "dialogue",
  [
    "Mwalimu: Wema, tunajifunza kutambua sauti ghuna na sighuna. Kwanza, wasikilizeni.",
    "Mwanafunzi: Mwalimu, sauti ghuna ni gani?",
    "Mwalimu: Sauti ghuna hutamkwa kwa nyuzi za sauti kutikisika, kama b, d, g na z.",
    "Mwanafunzi: Na sauti sighuna?",
    "Mwalimu: Hizi hazitikisi nyuzi za sauti, kama p, t, k, s na sh.",
    "Mwanafunzi: Nitajaribu kujua tofauti hiyo kila nikisikia neno.",
  ],
  { title: "Darasani", source: "Mazungumzo ya kubuni" },
);

const ghunaSighunaTable = table(
  ["Kipimo", "Sauti ghuna", "Sauti sighuna"],
  [
    ["Mifano", "b, d, g, v, z", "p, t, k, f, s, sh"],
    ["Nyizi za sauti", "Hutikisika", "Hazitikiski"],
    ["Kiwango cha koo", "Mtetemo unahisiwa", "Hakuna mtetemo"],
  ],
  "Sauti ghuna na sighuna",
);

const sautiJoziTable = table(
  ["Sauti ghuna", "Sauti sighuna", "Tofauti"],
  [
    ["b", "p", "sehemu moja, sauti tofauti"],
    ["d", "t", "sehemu moja, sauti tofauti"],
    ["g", "k", "sehemu moja, sauti tofauti"],
    ["v", "f", "sehemu moja, sauti tofauti"],
    ["z", "s", "sehemu moja, sauti tofauti"],
  ],
  "Jozi za sauti zinazofanana",
);

const miundoTable = table(
  ["Miundo ya sauti", "Jinsi inavyotamkwa", "Mfano"],
  [
    ["ch", "Kama 'ch' ya Kiingereza", "chai, chuma"],
    ["sh", "Kama 'sh' ya Kiingereza", "shamba, shati"],
    ["ng", "Kama sauti ya ngoma", "ngoma, nguvu"],
    ["ng'", "Sauti ya pua kama ng'ombe", "ng'ombe, ng'ara"],
    ["ny", "Kama 'ny' ya Kiingereza", "nyoka, nyumbani"],
    ["th", "Lugha ya meno", "thamani, theluji"],
    ["dh", "Lugha kati ya meno", "dhahabu, dhambi"],
    ["gh", "Sauti ya koo", "ghala, ghasia"],
    ["mb", "M+b kwa pamoja", "mbwa, mbuzi"],
    ["nd", "N+d kwa pamoja", "ndege, ndizi"],
    ["nj", "N+j kwa pamoja", "njia, njaa"],
  ],
  "Miundo ya sauti za Kiswahili",
);

const miundoFlow = flow(
  "Hatua za kutamka miundo",
  [
    ["Sikiliza", "Sikiliza mwalimu akitamka neno lenye muundo.", "ear"],
    ["Tambua herufi", "Angalia herufi zinazounda muundo.", "eye"],
    ["Tamka pamoja", "Tamka herufi kama sauti moja.", "hand"],
    ["Linganisha", "Linganisha matamko yako na ya mwalimu.", "check"],
  ],
  { caption: "Miundo ya sauti hutamkwa kama sauti moja." },
);

const alamaTable = table(
  ["Alama", "Matumizi", "Mfano"],
  [
    ["Herufi kubwa", "Mwanzoni mwa sentensi na majina", "Mama alinunua mboga."],
    ["Nukta (.)", "Mwisho wa sentensi ya kauli", "Baraka alisoma kitabu."],
    ["Alama ya kuuliza", "Mwisho wa swali", "Uko wapi?"],
    ["Alama ya mshangao", "Hisia kali au mshangao", "Amefika!"],
    ["Koma (,)", "Kutenganisha maneno au vipande", "Nilinunua matunda, mboga na mafuta."],
    ["Alama ya nukuu", "Maneno ya mtu mwingine", "Alisema, \"Nitakuja kesho.\""],
  ],
  "Alama za kuandika",
);

const tahajiaTable = table(
  ["Kosa", "Uandishi sahihi", "Mfano mbaya"],
  [
    ["Kukosea herufi mwishoni", "nyumba", "nyumbaa"],
    ["Kuchanganya sauti", "shamba", "samba"],
    ["Kukosa alama ya mkato", "ng'ombe", "ngombe"],
    ["Kukosea silabi", "safari", "safri"],
    ["Kukosea irabu", "tahadhari", "tahadhali"],
  ],
  "Tahajia ya maneno ya kawaida",
);

const kuandikaFlow = flow(
  "Hatua za kusahihisha maandishi",
  [
    ["Soma kwa makini", "Soma sentensi na uangalie maana yake.", "eye"],
    ["Angalia herufi", "Hakikisha herufi kubwa, ndogo na miundo ya maneno.", "search"],
    ["Angalia alama", "Weka nukta, swali, mshangao, koma na nukuu mahali panapofaa.", "check"],
    ["Hakiki tahajia", "Angalia maneno yanayojirudia au kubadilika vibaya.", "check"],
  ],
  { caption: "Tahajia na alama hufanya maandishi yawe wazi." },
);

/* ================================================================== */
/* 1. UTAMKAJI WA SAUTI                                            */
/* ================================================================== */

const utamkajiWaSauti = makeConcept({
  slug: "k8b-utamkaji-wa-sauti",
  title: "Utamkaji wa sauti",
  summary:
    "Matamshi ni utamkaji sahihi wa sauti za Kiswahili. Jifunze kutofautisha irabu na konsonanti na kutamka maneno kwa usahihi.",
  lesson: {
    objectives: [
      "Kueleza maana ya matamshi",
      "Kutofautisha irabu na konsonanti",
      "Kuelezana kwa fahamu sehemu za kinywa zinazotumika kutamka sauti",
      "Kutamka maneno kwa usahihi kwa kufuata hatua za usikivu na mazoezi",
    ],
    explanation: [
      "Matamshi ni utamkaji sahihi wa sauti za Kiswahili kwa kutumia midomo, ulimi, meno na koo. Kiswahili hutumia alfabeti ya Kilatini yenye irabu tano: a, e, i, o na u. Irabu hutoa sauti kwa uhuru bila kuzuia hewa, na sauti yake hubaki sawa kila inaposemwa.",
      "Konsonanti ni sauti zinazotamkwa kwa kuzuia au kupitisha hewa kupitia midomo na koo. Mifano ni b, d, k, m, n, s na sh. Baadhi ya konsonanti huandikwa kwa herufi mbili kama ch, sh, th, dh na gh, lakini hutoa sauti moja.",
      "Wakati wa kutamka konsonanti, hewa hutoka mapumzini kupitia kinywa. Midomo husaidia kutamka b, p na m; ulimi husaidia kutamka t, d, n, l na r; meno na midomo husaidia kutamka f na v; koo na pua husaidia kutamka ng'.",
      "Utamkaji sahihi unahitaji usikivu na mazoezi. Sikiliza mwalimu akitamka neno, angalia midomo, kisha jaribu kutamka polepole. Linganisha matamko yako na ya mwalimu, na usome maneno yanayofanana ili masikio yako yazoe kupiga tofauti.",
    ],
    keyFacts: [
      {
        title: "Matamshi",
        statement: "Matamshi ni utamkaji sahihi wa sauti za Kiswahili.",
      },
      {
        title: "Irabu",
        statement: "Irabu ni a, e, i, o na u; hutamkwa bila kuzuia hewa.",
      },
      {
        title: "Konsonanti",
        statement: "Konsonanti hutamkwa kwa kuzuia au kupitisha hewa kupitia midomo.",
      },
      {
        title: "Mazoezi",
        statement: "Usikivu, ulinganishaji na kusoma taratibu huimarisha matamshi.",
      },
    ],
    workedExample: {
      problem: "Taja irabu zote zilizomo kwenye neno 'baraka'.",
      diagram: sautiJedwali,
      steps: [
        "Irabu za Kiswahili ni a, e, i, o na u.",
        "Andika herufi za 'baraka' moja baada ya nyingine.",
        "Herufi za irabu ni a, a na a.",
      ],
      answer: "Irabu tatu: a, a, a",
    },
    commonMistakes: [
      "Kuchanganya irabu na konsonanti",
      "Kudhani herufi zote zinatamkwa kama Kiingereza",
      "Kutamka neno kwa haraka bila kusikiliza mfano sahihi",
    ],
    realLifeLink:
      "Matamshi sahihi husaidia wasikilizaji kuelewa maneno haraka, hasa unaposoma hadithi, kujibu maswali au kuzungumza na mtu aliye mbali.",
    diagrams: [sautiJedwali, matamkoFlow, sautiDarasani],
  },
  principles: [
    {
      kind: "definition",
      title: "Matamshi",
      statement: "Matamshi ni utamkaji sahihi wa sauti za Kiswahili kwa kutumia sehemu za kinywa.",
    },
    {
      kind: "definition",
      title: "Irabu",
      statement: "Irabu ni sauti zinazotoka bila kuzuia hewa: a, e, i, o na u.",
    },
    {
      kind: "principle",
      title: "Utamkaji sahihi",
      statement: "Sikiliza, angalia midomo, tamka polepole na linganisha na mwalimu.",
    },
  ],
  questions: [
    q1(
      "k8b-utamkaji-01",
      "foundation",
      "Matamshi ni nini?",
      mcq(
        [
          "Utamkaji sahihi wa sauti za Kiswahili",
          "Kuandika maneno kwa haraka",
          "Kusoma kifungu bila sauti",
          "Kutoa maoni kuhusu somo",
        ],
        0,
      ),
      "Utamkaji sahihi wa sauti za Kiswahili",
      ["Matamshi ni utamkaji sahihi wa sauti.", "Si kuandika wala kusoma tu."],
    ),
    q1(
      "k8b-utamkaji-02",
      "foundation",
      "Ni ngapi irabu za Kiswahili?",
      mcq(["Tatu", "Nne", "Tano", "Saba"], 2),
      "Tano",
      ["Irabu ni a, e, i, o na u.", "Hivyo ni tano."],
    ),
    q1(
      "k8b-utamkaji-03",
      "foundation",
      "Ni herufi ipi ni irabu?",
      mcq(["u", "b", "s", "k"], 0),
      "u",
      ["u ni moja ya irabu tano.", "b, s na k ni konsonanti."],
    ),
    q1(
      "k8b-utamkaji-04",
      "foundation",
      "Ni herufi ipi ni konsonanti?",
      mcq(["o", "m", "a", "e"], 1),
      "m",
      ["m ni konsonanti.", "o, a na e ni irabu."],
    ),
    q1(
      "k8b-utamkaji-05",
      "foundation",
      "Chagua seti sahihi ya irabu za Kiswahili.",
      mcq(
        ["a, e, i, o, u", "a, b, c, d, e", "i, o, u, y, w", "a, e, i, o, y"],
        0,
      ),
      "a, e, i, o, u",
      ["Irabu za Kiswahili ni tano: a, e, i, o, u.", "Seti nyingine zina konsonanti au herufi zisizo irabu."],
    ),
    q1(
      "k8b-utamkaji-06",
      "foundation",
      "Irabu hutamkwa vipi?",
      mcq(
        [
          "Kwa kuzuia hewa kabisa",
          "Kwa uhuru bila kuzuia hewa",
          "Kwa sauti ya koo pekee",
          "Kwa kupitisha hewa kupitia pua pekee",
        ],
        1,
      ),
      "Kwa uhuru bila kuzuia hewa",
      ["Irabu hutoka bila kuzuia hewa.", "Konsonanti ndiyo hutamkwa kwa kuzuia au kupitisha hewa."],
    ),
    q1(
      "k8b-utamkaji-07",
      "foundation",
      "Sehemu zipi za kinywa hutumika kutamka konsonanti?",
      mcq(
        ["Miguu na mikono tu", "Midomo, ulimi, meno na koo", "Machoni na masikioni", "Mikono na miguu"],
        1,
      ),
      "Midomo, ulimi, meno na koo",
      ["Konsonanti hutamkwa kwa sehemu za kinywa.", "Masikio hutumika kusikia, si kutamka."],
    ),
    q1(
      "k8b-utamkaji-08",
      "foundation",
      "Ni neno lipi lililoandikwa kwa usahihi?",
      mcq(["nyumba", "nyumb", "nyomba", "nyumbaa"], 0),
      "nyumba",
      ["Neno sahihi ni nyumba.", "Herufi za mwisho ni a, si o au a mbili."],
    ),
    q1(
      "k8b-utamkaji-09",
      "foundation",
      "Ni neno lipi lina irabu 'u'?",
      mcq(["kuku", "keke", "kiki", "koko"], 0),
      "kuku",
      ["kuku ina herufi u mbili.", "Maneno mengine hayana u."],
    ),
    q1(
      "k8b-utamkaji-10",
      "standard",
      "Ni irabu ngapi zilizomo kwenye neno 'mama'?",
      mcq(["Moja", "Mbili", "Tatu", "Nne"], 1),
      "Mbili",
      ["Herufi za 'mama' ni m, a, m, a.", "Irabu ni a na a, hivyo mbili."],
    ),
    q1(
      "k8b-utamkaji-11",
      "standard",
      "Kwa nini irabu za Kiswahili ni rahisi kutamka?",
      mcq(
        [
          "Kwa sababu hubadilisha sauti kila inaposemwa",
          "Kwa sababu sauti yao hubaki sawa kila inaposemwa",
          "Kwa sababu hutamkwa kwa pua pekee",
          "Kwa sababu zina herufi nyingi",
        ],
        1,
      ),
      "Kwa sababu sauti yao hubaki sawa kila inaposemwa",
      ["Irabu za Kiswahili zina matamko thabiti.", "Hii hufanya msomaji asikie neno kwa urahisi."],
    ),
    q1(
      "k8b-utamkaji-12",
      "standard",
      "Sauti 'p' hutamkwa kwa kutumia sehemu gani zaidi?",
      mcq(["Midomo", "Meno pekee", "Miguu", "Masikio"], 0),
      "Midomo",
      ["p hutamkwa kwa midomo kufungwa kisha kufunguliwa.", "Meno na midomo pia hushiriki, lakini midomo ndizo muhimu zaidi."],
    ),
    q1(
      "k8b-utamkaji-13",
      "standard",
      "Sauti \"ng'\" hutamkwa kwa sehemu gani zaidi?",
      mcq(["Mikono", "Pua", "Miguu", "Machoni"], 1),
      "Pua",
      ["ng' ni sauti ya pua.", "Mfano ni ng'ombe."],
    ),
    q1(
      "k8b-utamkaji-14",
      "standard",
      "Ni neno lipi lililoandikwa kwa usahihi?",
      mcq(["samba", "shamba", "shaba", "sahba"], 1),
      "shamba",
      ["Neno sahihi ni shamba.", "sh ni sauti moja, si s au shaba."],
    ),
    q1(
      "k8b-utamkaji-15",
      "standard",
      "Kwa nini tunapaswa kusikiliza neno kabla ya kulitamka?",
      mcq(
        [
          "Ili kuandika neno kwenye daftari",
          "Ili kusikia mfano sahihi wa matamko",
          "Ili kukamilisha kazi ya nyumbani",
          "Ili kuficha maana ya neno",
        ],
        1,
      ),
      "Ili kusikia mfano sahihi wa matamko",
      ["Usikivu husaidia kujua jinsi neno linavyotamkwa.", "Kisha unaweza kulinganisha na matamko yako."],
    ),
    q1(
      "k8b-utamkaji-16",
      "standard",
      "Ni sentensi ipi iliyotumia neno sahihi?",
      mcq(
        [
          "Wanafunzi walipanga safari ya shuleni.",
          "Wanafunzi walipanga safrii ya shuleni.",
          "Wanafunzi walipanga safari ya shuleni?",
          "Wanafunzi walipanga safari ya shuleni!",
        ],
        0,
      ),
      "Wanafunzi walipanga safari ya shuleni.",
      ["Neno 'safari' limeandikwa kwa usahihi na nukta mwishoni.", "Chaguo zingine zimepotoka kwenye tahajia au alama."],
    ),
    bq({
      key: "k8b-utamkaji-17",
      difficulty: "standard",
      prompt: "Taja irabu mbili na konsonanti mbili za Kiswahili.",
      answer: text([
        "a na e, b na s",
        "i na o, m na n",
        "u na a, k na t",
      ]),
      finalAnswer: "Mfano: a na e ni irabu; b na s ni konsonanti.",
      steps: [
        ["Irabu ni a, e, i, o na u.", "Chagua irabu mbili zozote.", "B1"],
        ["Konsonanti ni sauti nyingine kama b, d, k, m, n, s na sh.", "Chagua konsonanti mbili zozote.", "A1"],
      ],
      notes: ["Jibu lolote lenye irabu mbili na konsonanti mbili sahihi linakubalika."],
    }),
    q1(
      "k8b-utamkaji-18",
      "advanced",
      "Ni irabu ngapi zilizomo kwenye neno 'baraka'?",
      mcq(["Mbili", "Tatu", "Nne", "Tano"], 1),
      "Tatu",
      ["Herufi za 'baraka' ni b, a, r, a, k, a.", "Irabu ni a, a, a, hivyo tatu."],
    ),
    q1(
      "k8b-utamkaji-19",
      "advanced",
      "Ni neno lipi lina sauti 'gh'?",
      mcq(["ghala", "kala", "hala", "gala"], 0),
      "ghala",
      ["ghala huanza na sauti gh.", "Maneno mengine hayana gh."],
    ),
    bq({
      key: "k8b-utamkaji-20",
      difficulty: "advanced",
      prompt:
        "Eleza hatua mbili za kwanza za kujifunza kutamka neno jipya kwa usahihi.",
      answer: text([
        "sikiliza kisha angalia midomo",
        "sikiliza mfano na uangalie midomo",
        "sikiliza na angalia sehemu za kinywa",
      ]),
      finalAnswer: "Kwanza sikiliza neno likitamkwa, kisha angalia midomo na sehemu za kinywa.",
      steps: [
        ["Hatua ya kwanza ni kusikiliza mwalimu au mzungumzaji akitamka neno.", "Usikivu hutoa mfano sahihi.", "B1"],
        ["Hatua ya pili ni kuangalia midomo, ulimi, meno na koo.", "Sehemu hizi hufanya sauti.", "A1"],
      ],
      notes: ["Mpangilio wa kusikiliza kabla ya kuangalia ni muhimu."],
    }),
    q1(
      "k8b-utamkaji-21",
      "advanced",
      "Kwa nini utamkaji sahihi wa irabu husaidia msomaji?",
      mcq(
        [
          "Kwa sababu hubadilisha maana ya neno",
          "Kwa sababu hufanya maneno yasikike vibaya",
          "Kwa sababu sauti thabiti hufanya maneno yasikike kwa urahisi",
          "Kwa sababu hufanya maandishi yawe marefu",
        ],
        2,
      ),
      "Kwa sababu sauti thabiti hufanya maneno yasikike kwa urahisi",
      ["Irabu za Kiswahili hutoa sauti sawa kila wakati.", "Hii husaidia msikilizaji na msomaji."],
    ),
  ],
});

/* ================================================================== */
/* 2. SAUTI GHUNA NA SIGHUNA                                        */
/* ================================================================== */

const sautiGhunaSighuna = makeConcept({
  slug: "k8b-sauti-ghuna-na-sighuna",
  title: "Sauti ghuna na sighuna",
  summary:
    "Sauti ghuna hutamkwa kwa nyuzi za sauti kutikisika, ilhali sauti sighuna hazitikisi nyuzi za sauti. Jifunze kutofautisha na kutamka jozi zinazofanana.",
  lesson: {
    objectives: [
      "Kueleza tofauti kati ya sauti ghuna na sighuna",
      "Kutambua sauti za kila aina kwa mifano",
      "Kutoa jozi za sauti zinazofanana lakini tofauti",
      "Kutumia kutofautisha sauti sahihi katika maneno",
    ],
    explanation: [
      "Sauti ghuna ni sauti zinazotamkwa kwa nyuzi za sauti kutikisika. Unaweza kujaribu kujua kwa kuweka kidole kwenye koo: ukiwa unasema 'baba' au 'mama', utahisi mtetemo mdogo. Mifano ni b, d, g, v, z, j, m, n, ny, ng', l, r, y na w.",
      "Sauti sighuna ni sauti zinazotamkwa bila kutikisa nyuzi za sauti. Unaposema 'papa' au 'kaka', hewa hutoka bila kutetemesha koo. Mifano ni p, t, k, f, s, sh, ch, th na h.",
      "Kuna jozi za sauti zinazofanana lakini moja ni ghuna na nyingine sighuna: b na p, d na t, g na k, v na f, na z na s. Tofauti hii ni muhimu kwa sababu hubadilisha maana ya neno. Kwa mfano, 'baba' na 'papa' si neno moja; 'zawadi' na 'sawadi' pia si sawa.",
      "Njia rahisi ya kujifunza ni kusikiliza kisha kujaribu kwa sauti. Weka kidole kwenye koo unaposema b na p. Utahisi mtetemo unaposema b lakini hautahisi unaposema p. Rudia kwa jozi nyingine na usome maneno yanayotumia sauti hizo.",
    ],
    keyFacts: [
      {
        title: "Sauti ghuna",
        statement: "Hutamkwa kwa nyuzi za sauti kutikisika; mifano ni b, d, g, z.",
      },
      {
        title: "Sauti sighuna",
        statement: "Hazitikisi nyuzi za sauti; mifano ni p, t, k, s, sh.",
      },
      {
        title: "Jozi",
        statement: "b-p, d-t, g-k, v-f na z-s ni jozi zinazofanana.",
      },
      {
        title: "Maana",
        statement: "Kosa la ghuna au sighuna kunaweza kubadilisha maana ya neno.",
      },
    ],
    workedExample: {
      problem: "Ni sauti gani za 'gari' ni ghuna, ni sighuna au ni irabu?",
      diagram: ghunaSighunaTable,
      steps: [
        "g ni sauti ghuna kwa sababu hutamkwa kwa kutikisa nyuzi za sauti.",
        "r ni sauti ghuna pia.",
        "a na i ni irabu; hakuna sauti sighuna kwenye 'gari'.",
      ],
      answer: "g na r ni ghuna; a na i ni irabu",
    },
    commonMistakes: [
      "Kudhani sauti zote zinazotamkwa kwa midomo ni sawa",
      "Kuchanganya b na p au d na t",
      "Kutotumia sauti sahihi kwa sababu ya lahaja au haraka",
    ],
    realLifeLink:
      "Unaposikia habari, wimbo au mazungumzo, kutofautisha sauti ghuna na sighuna hukusaidia kuelewa maneno yanayofanana kama 'baba' na 'papa'.",
    diagrams: [ghunaSighunaTable, sautiJoziTable, sautiDarasani],
  },
  principles: [
    {
      kind: "definition",
      title: "Sauti ghuna",
      statement: "Sauti ghuna hutamkwa kwa nyuzi za sauti kutikisika.",
    },
    {
      kind: "definition",
      title: "Sauti sighuna",
      statement: "Sauti sighuna hazitikisi nyuzi za sauti.",
    },
    {
      kind: "principle",
      title: "Tofauti ya maana",
      statement: "Sauti ghuna na sighuna zinazofanana zinaweza kubadilisha maana ya neno.",
    },
  ],
  questions: [
    q1(
      "k8b-ghuna-01",
      "foundation",
      "Sauti ghuna ni sauti zinazotamkwa vipi?",
      mcq(
        [
          "Kwa kutikisa nyuzi za sauti",
          "Bila kutikisa nyuzi za sauti",
          "Kwa sauti ya pua pekee",
          "Kwa sauti ya midomo pekee",
        ],
        0,
      ),
      "Kwa kutikisa nyuzi za sauti",
      ["Sauti ghuna hutikisa nyuzi za sauti.", "Hii ndiyo tofauti yake na sighuna."],
    ),
    q1(
      "k8b-ghuna-02",
      "foundation",
      "Sauti sighuna ni sauti zinazotamkwa vipi?",
      mcq(
        [
          "Kwa kutikisa nyuzi za sauti",
          "Bila kutikisa nyuzi za sauti",
          "Kwa sauti ya pua pekee",
          "Kwa sauti ya midomo pekee",
        ],
        1,
      ),
      "Bila kutikisa nyuzi za sauti",
      ["Sauti sighuna hazitikisi nyuzi za sauti.", "Mifano ni p, t, k, s na sh."],
    ),
    q1(
      "k8b-ghuna-03",
      "foundation",
      "Ni sauti ipi ni ghuna kati ya b na p?",
      mcq(["b", "p", "hazina tofauti", "hazuna"], 0),
      "b",
      ["b ni sauti ghuna.", "p ni sauti sighuna."],
    ),
    q1(
      "k8b-ghuna-04",
      "foundation",
      "Ni sauti ipi ni sighuna kati ya s na z?",
      mcq(["z", "s", "hazina tofauti", "hazuna"], 1),
      "s",
      ["s ni sauti sighuna.", "z ni sauti ghuna."],
    ),
    q1(
      "k8b-ghuna-05",
      "foundation",
      "Ni kipi ni mfano wa sauti ghuna?",
      mcq(["m", "p", "t", "k"], 0),
      "m",
      ["m ni sauti ghuna.", "p, t na k ni sauti sighuna."],
    ),
    q1(
      "k8b-ghuna-06",
      "foundation",
      "Ni kipi ni mfano wa sauti sighuna?",
      mcq(["b", "d", "t", "g"], 2),
      "t",
      ["t ni sauti sighuna.", "b, d na g ni sauti ghuna."],
    ),
    q1(
      "k8b-ghuna-07",
      "foundation",
      "Unawezaje kujua kama sauti ni ghuna?",
      mcq(
        [
          "Weka kidole kwenye koo na uhisi mtetemo",
          "Funga macho kabisa",
          "Soma neno kwa haraka",
          "Tumia masikio pekee bila kujaribu",
        ],
        0,
      ),
      "Weka kidole kwenye koo na uhisi mtetemo",
      ["Sauti ghuna hutikisa nyuzi za sauti.", "Mtetemo huonekana kwenye koo."],
    ),
    q1(
      "k8b-ghuna-08",
      "foundation",
      "Ni jozi ipi ina sauti moja ghuna na nyingine sighuna?",
      mcq(["b na p", "m na n", "y na w", "a na e"], 0),
      "b na p",
      ["b ni ghuna na p ni sighuna.", "m na n zote ni ghuna; y na w pia ni ghuna."],
    ),
    q1(
      "k8b-ghuna-09",
      "standard",
      "Sauti ya kwanza katika neno 'gari' ni ghuna au sighuna?",
      mcq(["ghuna", "sighuna", "hazuna", "hazijulikani"], 0),
      "ghuna",
      ["g ni sauti ghuna.", "Kwa hivyo sauti ya kwanza ni ghuna."],
    ),
    q1(
      "k8b-ghuna-10",
      "standard",
      "Sauti ya kwanza katika neno 'soko' ni ghuna au sighuna?",
      mcq(["ghuna", "sighuna", "hazuna", "hazijulikani"], 1),
      "sighuna",
      ["s ni sauti sighuna.", "Kwa hivyo sauti ya kwanza ni sighuna."],
    ),
    q1(
      "k8b-ghuna-11",
      "standard",
      "Sauti ya kwanza katika neno 'zawadi' ni ghuna au sighuna?",
      mcq(["ghuna", "sighuna", "hazuna", "hazijulikani"], 0),
      "ghuna",
      ["z ni sauti ghuna.", "Kwa hivyo sauti ya kwanza ni ghuna."],
    ),
    q1(
      "k8b-ghuna-12",
      "standard",
      "Sauti ya kwanza katika neno 'shamba' ni ghuna au sighuna?",
      mcq(["ghuna", "sighuna", "hazuna", "hazijulikani"], 1),
      "sighuna",
      ["sh ni sauti sighuna.", "Kwa hivyo sauti ya kwanza ni sighuna."],
    ),
    q1(
      "k8b-ghuna-13",
      "standard",
      "Kwa nini ni muhimu kutofautisha sauti ghuna na sighuna?",
      mcq(
        [
          "Kwa sababu hubadilisha maana ya neno",
          "Kwa sababu sauti si muhimu",
          "Kwa sababu maneno hayawezi kusikika",
          "Kwa sababu inasaidia kuandika tu",
        ],
        0,
      ),
      "Kwa sababu hubadilisha maana ya neno",
      ["Sauti zinazofanana lakini tofauti zinaweza kubadilisha maana.", "Mfano ni baba na papa."],
    ),
    q1(
      "k8b-ghuna-14",
      "standard",
      "Ni ipi kati ya hizi ni sauti ghuna?",
      mcq(["p", "k", "v", "s"], 2),
      "v",
      ["v ni sauti ghuna.", "p, k na s ni sauti sighuna."],
    ),
    q1(
      "k8b-ghuna-15",
      "standard",
      "Ni ipi kati ya hizi ni sauti sighuna?",
      mcq(["z", "j", "ch", "m"], 2),
      "ch",
      ["ch ni sauti sighuna.", "z, j na m ni sauti ghuna."],
    ),
    bq({
      key: "k8b-ghuna-16",
      difficulty: "standard",
      prompt: "Toa jozi mbili za sauti zinazofanana lakini moja ni ghuna na nyingine sighuna.",
      answer: text([
        "b na p, d na t",
        "g na k, v na f",
        "z na s, j na ch",
      ]),
      finalAnswer: "Mfano: b na p; d na t.",
      steps: [
        ["Jozi za sauti zinazofanana ni b-p, d-t, g-k, v-f, z-s na j-ch.", "Chagua jozi zozote mbili.", "B1"],
        ["Kila jozi ina sauti moja ghuna na nyingine sighuna.", "Hii ndiyo tofauti kuu.", "A1"],
      ],
      notes: ["Jozi yoyote sahihi kati ya hizo zinazokubalika."],
    }),
    q1(
      "k8b-ghuna-17",
      "advanced",
      "Ni sauti gani ya kwanza katika neno 'jina'?",
      mcq(["ghuna", "sighuna", "hazuna", "hazijulikani"], 0),
      "ghuna",
      ["j ni sauti ghuna.", "Kwa hivyo sauti ya kwanza ni ghuna."],
    ),
    bq({
      key: "k8b-ghuna-18",
      difficulty: "advanced",
      prompt: "Eleza jinsi ya kujitest sauti ghuna kwa kutumia neno 'baba'.",
      answer: text([
        "weka kidole kwenye koo na uhisi mtetemo",
        "tamka baba na uangalie mtetemo wa koo",
        "jaribu b na p ukihisi koo",
      ]),
      finalAnswer: "Weka kidole kwenye koo unaposema 'baba'; utahisi mtetemo wa sauti ghuna.",
      steps: [
        ["Chagua neno lililo na sauti ghuna, k.m. baba.", "b ni sauti ghuna.", "B1"],
        ["Weka kidole kwenye koo na tamka neno.", "Utahisi mtetemo wa nyuzi za sauti.", "M1"],
        ["Linganisha na sauti sighuna kama p.", "Hakuna mtetemo unaposema p.", "A1"],
      ],
      notes: ["Jibu lolote linaloeleza njia ya kuhisi mtetemo linakubalika."],
    }),
    q1(
      "k8b-ghuna-19",
      "advanced",
      "Ni jozi ipi ya maneno ina tofauti ya maana kubwa zaidi ukibadilisha b kuwa p?",
      mcq(["baba na papa", "mama na baba", "kiti na mlango", "kaka na papa"], 0),
      "baba na papa",
      ["baba na papa ni maneno tofauti kabisa.", "Tofauti ya b na p hubadilisha maana."],
    ),
    q1(
      "k8b-ghuna-20",
      "advanced",
      "Ni jozi ipi ya maneno inabadilika maana ukiwa ubadilisha sauti ghuna kuwa sighuna?",
      mcq(
        ["baba na papa", "mama na dada", "kiti na mlango", "kaka na mama"],
        0,
      ),
      "baba na papa",
      ["Kubadilisha b kuwa p hubadilisha baba kuwa papa.", "Jozi nyingine hazionyeshi tofauti hiyo."],
    ),
    bq({
      key: "k8b-ghuna-21",
      difficulty: "advanced",
      prompt:
        "Changanua kauli: 'Sauti ghuna na sighuna si muhimu kwa sababu maneno yanaeleweka hata bila kutofautisha.' Je, kauli hii ni sahihi? Toa sababu.",
      answer: text([
        "sio sahihi kwa sababu sauti zinabadilisha maana",
        "sio sahihi; sauti ghuna na sighuna ni muhimu",
      ]),
      finalAnswer: "Sio sahihi; sauti ghuna na sighuna hubadilisha maana ya maneno.",
      steps: [
        ["Kumbuka kuwa jozi kama b-p na d-t ni tofauti.", "Tofauti hii huathiri matamko.", "B1"],
        ["Mfano baba na papa yana maana tofauti.", "Kwa hivyo kutofautisha ni muhimu.", "A1"],
      ],
      notes: ["Kukataa au kukubali bila sababu hakutoshi; lazima utoe mfano."],
    }),
  ],
});

/* ================================================================== */
/* 3. MIUNDO YA SAUTI                                              */
/* ================================================================== */

const miundoYaSauti = makeConcept({
  slug: "k8b-miundo-ya-sauti",
  title: "Miundo ya sauti",
  summary:
    "Kiswahili kina miundo ya sauti inayotamkwa kama sauti moja, kama ch, sh, th, dh, gh, ng, ng', ny, mb, nd na nj. Jifunze kuitambua na kuitamka.",
  lesson: {
    objectives: [
      "Kueleza maana ya miundo ya sauti",
      "Kutambua miundo ya sauti kwenye maneno",
      "Kutoa mifano sahihi ya kila muundo",
      "Kutofautisha miundo zinazofanana",
    ],
    explanation: [
      "Miundo ya sauti ni sauti zinazotamkwa kwa herufi moja au zaidi lakini hutoa sauti moja. Baadhi huandikwa kwa herufi mbili kama ch na sh; nyingine kwa herufi na alama kama ng'; na nyingine kwa herufi mbili zinazotamkwa pamoja kama ng, mb, nd na nj.",
      "Miundo ya herufi mbili ni ch, sh, th, dh na gh. Ch hutamkwa kama 'ch' ya Kiingereza, sh kama 'sh', th kwa ulimi kati ya meno, dh kwa sauti ya koo na gh kwa sauti ya koo yenye mkwaruzo. Ng ni sauti ya ngoma, ng' ni sauti ya pua, na ny ni sauti inayokaribia 'ny' ya Kiingereza.",
      "Miundo zinazotamkwa kwa pamoja ni ng, mb, nd, nj, ng' na ny. Mb hutamkwa kama m+b, nd kama n+d, nj kama n+j, ng kama sauti ya ngoma, ng' kama sauti ya pua na ny kama sauti ya nyoka. Mfano ni ngoma, mbwa, ndege, njia, ng'ombe na nyoka.",
      "Unaposoma neno jipya, angalia kama lina miundo ya sauti. Kwanza, tambua herufi zote; kisha jua kama herufi mbili zinatamkwa kama sauti moja. Kila muundo una sauti yake ya kipekee, kwa hivyo usichanganye ch na sh, au ng' na ng.",
    ],
    keyFacts: [
      {
        title: "Ch na sh",
        statement: "ch na sh ni miundo ya sauti zinazotamkwa kama sauti moja.",
      },
      {
        title: "Ng na ng'",
        statement: "ng ni sauti ya ngoma; ng' ni sauti ya pua kama kwenye ng'ombe.",
      },
      {
        title: "Mb, nd, nj",
        statement: "Hizi ni miundo ya sauti za pua zinazotamkwa pamoja.",
      },
      {
        title: "Tofauti",
        statement: "ch si sh; ng' si ng; ny si n au y pekee.",
      },
    ],
    workedExample: {
      problem: "Taja miundo ya sauti zilizomo kwenye neno \"ng'ombe\".",
      diagram: miundoTable,
      steps: [
        "Soma neno kwa sauti: ng'ombe.",
        "ng' ni muundo wa sauti ya pua.",
        "mb pia ni muundo wa sauti; hivyo kuna miundo miwili.",
      ],
      answer: "ng' na mb",
    },
    commonMistakes: [
      "Kuchanganya ch na sh",
      "Kusoma ng' kama ng badala ya sauti ya pua",
      "Kutenganisha mb, nd na nj badala ya kuzitamka pamoja",
    ],
    realLifeLink:
      "Maneno kama shamba, chai, ng'ombe, nyoka na mbwa hutumika kila siku; kutamka miundo sahihi hufanya maneno yasikike vizuri.",
    diagrams: [miundoTable, sautiJedwali, miundoFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Muundo wa sauti",
      statement: "Muundo wa sauti ni sauti inayotamkwa kwa herufi moja au zaidi lakini ni sauti moja.",
    },
    {
      kind: "convention",
      title: "Ng'",
      statement: "Ng' huandikwa kwa alama ya mkato na hutamkwa kama sauti ya pua.",
    },
  ],
  questions: [
    q1(
      "k8b-miundo-01",
      "foundation",
      "Miundo ya sauti ni nini?",
      mcq(
        [
          "Sauti zinazotamkwa kwa herufi moja au zaidi lakini ni sauti moja",
          "Maneno marefu ya Kiswahili",
          "Alama za kuandika",
          "Mishipa ya sauti",
        ],
        0,
      ),
      "Sauti zinazotamkwa kwa herufi moja au zaidi lakini ni sauti moja",
      ["Miundo ni sauti moja inayoweza kuandikwa kwa herufi zaidi ya moja."],
    ),
    q1(
      "k8b-miundo-02",
      "foundation",
      "Ni kipi ni mfano wa sauti 'ch'?",
      mcq(["chai", "shamba", "thamani", "dhahabu"], 0),
      "chai",
      ["chai huanza na ch.", "Maneno mengine yana miundo mingine."],
    ),
    q1(
      "k8b-miundo-03",
      "foundation",
      "Ni kipi ni mfano wa sauti 'sh'?",
      mcq(["chai", "shamba", "thamani", "dhahabu"], 1),
      "shamba",
      ["shamba huanza na sh.", "chai ni ch, thamani ni th, dhahabu ni dh."],
    ),
    q1(
      "k8b-miundo-04",
      "foundation",
      "Ni kipi ni mfano wa sauti \"ng'\"?",
      mcq(["ng'ombe", "ndege", "njia", "nyoka"], 0),
      "ng'ombe",
      ["ng'ombe huanza na ng'.", "ndege ni nd, njia ni nj, nyoka ni ny."],
    ),
    q1(
      "k8b-miundo-05",
      "foundation",
      "Ni kipi ni mfano wa sauti 'ny'?",
      mcq(["ng'ombe", "ndege", "njia", "nyoka"], 3),
      "nyoka",
      ["nyoka huanza na ny.", "Maneno mengine yana miundo mingine."],
    ),
    q1(
      "k8b-miundo-06",
      "foundation",
      "Ni kipi ni mfano wa sauti 'mb'?",
      mcq(["mbwa", "ndizi", "njia", "kiti"], 0),
      "mbwa",
      ["mbwa huanza na mb.", "ndizi ni nd, njia ni nj, kiti haina muundo huo."],
    ),
    q1(
      "k8b-miundo-07",
      "foundation",
      "Ni kipi ni mfano wa sauti 'nd'?",
      mcq(["mbwa", "ndege", "njia", "nyumba"], 1),
      "ndege",
      ["ndege huanza na nd.", "mbwa ni mb, njia ni nj, nyumba ni ny."],
    ),
    q1(
      "k8b-miundo-08",
      "foundation",
      "Ni kipi ni mfano wa sauti 'th'?",
      mcq(["thamani", "dhahabu", "ghala", "shamba"], 0),
      "thamani",
      ["thamani huanza na th.", "dhahabu ni dh, ghala ni gh, shamba ni sh."],
    ),
    q1(
      "k8b-miundo-09",
      "foundation",
      "Ni kipi ni mfano wa sauti 'dh'?",
      mcq(["thamani", "dhahabu", "ghala", "shamba"], 1),
      "dhahabu",
      ["dhahabu huanza na dh.", "thamani ni th, ghala ni gh, shamba ni sh."],
    ),
    q1(
      "k8b-miundo-10",
      "standard",
      "Ni kipi ni mfano wa sauti 'gh'?",
      mcq(["ghala", "kala", "hala", "gala"], 0),
      "ghala",
      ["ghala huanza na gh.", "Maneno mengine hayana gh."],
    ),
    q1(
      "k8b-miundo-11",
      "standard",
      "Ni neno lipi lililoandikwa kwa usahihi kwa ng'ombe?",
      mcq(["ng'ombe", "ngombe", "ng'ombea", "ng'omb"], 0),
      "ng'ombe",
      ["ng'ombe huandikwa kwa ng' na alama ya mkato.", "Nyingine zimekosa alama au zimepindika."],
    ),
    q1(
      "k8b-miundo-12",
      "standard",
      "Ni neno lipi lililoandikwa kwa usahihi kwa shamba?",
      mcq(["samba", "shamba", "shaba", "sahba"], 1),
      "shamba",
      ["Neno sahihi ni shamba.", "sh ni sauti moja, si s au shaba."],
    ),
    q1(
      "k8b-miundo-13",
      "standard",
      "Ni tofauti ipi kati ya 'ch' na 'sh'?",
      mcq(
        [
          "Zote ni sauti moja",
          "ch ni sauti tofauti na sh; zote hutamkwa tofauti",
          "sh ni irabu na ch ni konsonanti",
          "ch hutamkwa kwa pua na sh kwa koo",
        ],
        1,
      ),
      "ch ni sauti tofauti na sh; zote hutamkwa tofauti",
      ["ch na sh ni miundo tofauti.", "Mfano ni chai na shamba."],
    ),
    q1(
      "k8b-miundo-14",
      "standard",
      "Ni kipi ni mfano wa sauti 'nj'?",
      mcq(["njia", "ndizi", "nyumba", "ng'ombe"], 0),
      "njia",
      ["njia huanza na nj.", "Maneno mengine yana miundo mingine."],
    ),
    bq({
      key: "k8b-miundo-15",
      difficulty: "standard",
      prompt: "Taja miundo miwili ya sauti kwenye neno 'shamba'.",
      answer: text(["sh na mb"]),
      finalAnswer: "sh na mb",
      steps: [
        ["sh ni muundo wa sauti unaotamkwa kama sauti moja.", "Ni miongoni mwa miundo ya herufi mbili.", "B1"],
        ["mb ni muundo wa sauti unaotamkwa pamoja ndani ya neno.", "b pekee si muundo; mb ndiyo muundo.", "A1"],
      ],
      notes: ["Jibu sahihi lazima liwe sh na mb; s pekee si sahihi."],
    }),
    q1(
      "k8b-miundo-16",
      "standard",
      "Ni neno lipi lina sauti 'ny'?",
      mcq(["nyumba", "ng'ombe", "ndege", "njia"], 0),
      "nyumba",
      ["nyumba huanza na ny.", "Maneno mengine yana miundo mingine."],
    ),
    bq({
      key: "k8b-miundo-17",
      difficulty: "standard",
      prompt:
        "Tofautisha sauti \"ng\" na \"ng'\" kwa kutoa mfano wa kila moja.",
      answer: text([
        "ng ni kama ngoma na ng' ni kama ng'ombe",
        "ng hutamkwa kwa mdomo na ng' kwa pua",
        "ng'ombe ni ng' na ngoma ni ng",
      ]),
      finalAnswer: "ng ni sauti ya mdomo (ngoma); ng' ni sauti ya pua (ng'ombe).",
      steps: [
        ["ng ni sauti inayotamkwa kwa sehemu ya mdomo, k.m. ngoma.", "Mfano sahihi wa ng.", "B1"],
        ["ng' ni sauti ya pua, k.m. ng'ombe.", "Tofauti hii ni muhimu.", "A1"],
      ],
      notes: ["Mfano wowote sahihi wa ng na ng' unakubalika."],
    }),
    q1(
      "k8b-miundo-18",
      "advanced",
      "Ni miundo ngapi ya sauti iliyotambuliwa kwenye sentensi \"Nyoka na ng'ombe walikwenda shuleni\"?",
      mcq(["Mbili", "Tatu", "Nne", "Tano"], 2),
      "Nne",
      ["Ny, ng', sh na mb ni miundo tofauti.", "Kwa hivyo ni nne."],
    ),
    q1(
      "k8b-miundo-19",
      "advanced",
      "Ni neno lipi lililo na miundo miwili ya sauti?",
      mcq(["kiti", "ng'ombe", "soko", "jina"], 1),
      "ng'ombe",
      ["ng'ombe ina ng' na mb.", "Kiti, soko na jina hazina miundo hiyo."],
    ),
    bq({
      key: "k8b-miundo-20",
      difficulty: "advanced",
      prompt:
        "Changanua kwa nini ni muhimu kutambua miundo ya sauti unapomasoma maneno mapya.",
      answer: text([
        "husaidia kutamka maneno kwa usahihi na kuelewa maana",
        "hufanya sauti na maneno yasikike vizuri",
        "huongeza ufasaha wa matamko na kusoma",
      ]),
      finalAnswer: "Husaidia kutamka na kuelewa maneno kwa usahihi.",
      steps: [
        ["Miundo ya sauti ni sehemu ya matamko sahihi.", "Kukosea muundo kunaweza kubadilisha neno.", "B1"],
        ["Kutambua miundo husaidia msomaji kusoma na kuzungumza kwa ufasaha.", "Hii ni faida kuu.", "A1"],
      ],
      notes: ["Jibu lolote linaloeleza faida ya matamshi na uelewa linakubalika."],
    }),
    q1(
      "k8b-miundo-21",
      "advanced",
      "Ni sentensi ipi iliyotumia miundo ya sauti kwa usahihi?",
      mcq(
        [
          "Ng'ombe alikula nyasi shambani.",
          "Ngombe alikula nyasi shambani.",
          "Ng'ombe alikula nasi shambani.",
          "Ng'ombe alikula nyasi sambani.",
        ],
        0,
      ),
      "Ng'ombe alikula nyasi shambani.",
      ["ng', ny na sh zote ni miundo sahihi.", "Sentensi ya pili imekosa ng'; ya tatu imekosa ny; ya nne imekosa sh."],
    ),
  ],
});

/* ================================================================== */
/* 4. ALAMA ZA KUANDIKA NA MAKOSA YA TAHAJIA                        */
/* ================================================================== */

const alamaZaKuandika = makeConcept({
  slug: "k8b-alama-za-kuandika",
  title: "Alama za kuandika na makosa ya tahajia",
  summary:
    "Alama za kuandika hufanya maandishi yawe wazi na sahihi. Jifunze kutumia herufi kubwa, nukta, alama ya kuuliza, mshangao, koma na nukuu, pamoja na kusahihisha makosa ya tahajia.",
  lesson: {
    objectives: [
      "Kueleza matumizi ya alama kuu za kuandika",
      "Kutambua makosa ya herufi kubwa na ndogo",
      "Kusahihisha alama na tahajia kwenye sentensi",
      "Kuandika sentensi zenye alama sahihi",
    ],
    explanation: [
      "Alama za kuandika husaidia msomaji kuelewa maana na kusudi la maandishi. Herufi kubwa hutumika mwanzoni mwa sentensi na kwa majina ya watu, miji na nchi. Nukta (.) huweka mwisho wa sentensi ya kauli, na alama ya kuuliza (?) huweka mwisho wa swali.",
      "Alama ya mshangao (!) huonyesha hisia kali, mshangao au amri. Koma (,) hutenganisha maneno, vipande au orodha. Alama ya nukuu hutumika kuonyesha maneno yanayosemwa na mtu; kwa mfano, 'Alisema, \"Nitakuja kesho.\"'",
      "Tahajia ni jinsi neno linavyoandikwa kwa herufi sahihi. Makosa ya kawaida ni kuchanganya ch na sh, kutokuweka alama ya mkato kwenye ng', na kuandika herufi mbaya mwishoni mwa neno, kama 'nyumbaa' badala ya 'nyumba'. Kila neno lina umbo lake sahihi.",
      "Unapohakiki maandishi, angalia kwanza herufi kubwa na ndogo, kisha alama za mwisho na za ndani ya sentensi, na hatimaye tahajia ya maneno. Usisahihishe maana ya sentensi; badilisha tu umbo la maneno na alama.",
    ],
    keyFacts: [
      {
        title: "Herufi kubwa",
        statement: "Hutumika mwanzoni mwa sentensi na kwa majina.",
      },
      {
        title: "Nukta na swali",
        statement: "Nukta huweka mwisho wa kauli; alama ya kuuliza huweka mwisho wa swali.",
      },
      {
        title: "Koma na nukuu",
        statement: "Koma hutenganisha; nukuu huonyesha maneno yanayosemwa.",
      },
      {
        title: "Tahajia",
        statement: "Tahajia ni umbo sahihi la neno lililoandikwa kwa herufi.",
      },
    ],
    workedExample: {
      problem: "Sahihisha sentensi: 'mama alinunua matunda mboga na mafuta.'",
      diagram: alamaTable,
      steps: [
        "Weka herufi kubwa mwanzoni mwa sentensi: Mama.",
        "Weka nukta mwishoni mwa sentensi.",
        "Ongeza koma kutenganisha orodha.",
      ],
      answer: "Mama alinunua matunda, mboga na mafuta.",
    },
    commonMistakes: [
      "Kusahau herufi kubwa mwanzoni mwa sentensi",
      "Kutotumia alama ya kuuliza au nukta",
      "Kuchanganya ch na sh au kutokuweka alama ya mkato kwenye ng'",
    ],
    realLifeLink:
      "Barua, maelezo, ujumbe wa simu na insha za shule zinafaa kuwa na alama sahihi ili msomaji aelewe haraka na bila kuchanganyikiwa.",
    diagrams: [alamaTable, tahajiaTable, kuandikaFlow, img(LANG_IMG.library, "Mwanafunzi akisoma kitabu", "Alama sahihi hufanya maandishi yawe wazi.")],
  },
  principles: [
    {
      kind: "convention",
      title: "Herufi kubwa",
      statement: "Herufi kubwa hutumika mwanzoni mwa sentensi na kwa majina.",
    },
    {
      kind: "convention",
      title: "Alama za mwisho",
      statement: "Nukta huisha kauli; alama ya kuuliza huisha swali.",
    },
    {
      kind: "convention",
      title: "Tahajia sahihi",
      statement: "Andika maneno kwa herufi sahihi, ikiwemo miundo ya sauti.",
    },
  ],
  questions: [
    q1(
      "k8b-alama-01",
      "foundation",
      "Herufi kubwa hutumika wapi?",
      mcq(
        ["Mwanzoni mwa sentensi na kwa majina", "Mwishoni mwa kila neno", "Katikati ya sentensi tu", "Haitumiki popote"],
        0,
      ),
      "Mwanzoni mwa sentensi na kwa majina",
      ["Herufi kubwa hutumika mwanzoni mwa sentensi na kwa majina."],
    ),
    q1(
      "k8b-alama-02",
      "foundation",
      "Nukta (.) hutumika mwishoni mwa nini?",
      mcq(["Swali", "Kauli", "Orodha", "Jina la mtu"], 1),
      "Kauli",
      ["Nukta huweka mwisho wa sentensi ya kauli."],
    ),
    q1(
      "k8b-alama-03",
      "foundation",
      "Alama ya kuuliza (?) hutumika mwishoni mwa nini?",
      mcq(["Kauli", "Swali", "Ombi", "Jina"], 1),
      "Swali",
      ["Alama ya kuuliza huonyesha swali."],
    ),
    q1(
      "k8b-alama-04",
      "foundation",
      "Alama ya mshangao (!) huonyesha nini?",
      mcq(
        ["Swali", "Kauli ya kawaida", "Hisia kali au mshangao", "Orodha"],
        2,
      ),
      "Hisia kali au mshangao",
      ["Alama ya mshangao huonyesha hisia kali."],
    ),
    q1(
      "k8b-alama-05",
      "foundation",
      "Koma (, ) hutumika kufanya nini?",
      mcq(
        ["Kumaliza sentensi", "Kutenganisha maneno au vipande", "Kuonyesha swali", "Kuwaonyesha majina"],
        1,
      ),
      "Kutenganisha maneno au vipande",
      ["Koma hutenganisha vipande vya sentensi au orodha."],
    ),
    q1(
      "k8b-alama-06",
      "foundation",
      "Alama ya nukuu hutumika kuonyesha nini?",
      mcq(
        ["Orodha ya maneno", "Maneno yanayosemwa na mtu", "Mji ulipo", "Swali la mwalimu"],
        1,
      ),
      "Maneno yanayosemwa na mtu",
      ["Alama ya nukuu huonyesha maneno ya mtu mwingine."],
    ),
    q1(
      "k8b-alama-07",
      "foundation",
      "Tahajia ni nini?",
      mcq(
        ["Jinsi neno linavyoandikwa kwa herufi sahihi", "Idadi ya maneno", "Maana ya sentensi", "Sauti ya neno"],
        0,
      ),
      "Jinsi neno linavyoandikwa kwa herufi sahihi",
      ["Tahajia ni umbo sahihi la neno."],
    ),
    q1(
      "k8b-alama-08",
      "foundation",
      "Ni sentensi ipi iliyotumia nukta mwishoni?",
      mcq(
        ["Uko wapi?", "Baraka alisoma kitabu.", "Amefika!", "Nilinunua matunda,"],
        1,
      ),
      "Baraka alisoma kitabu.",
      ["Sentensi ya kauli huhitimishwa kwa nukta."],
    ),
    q1(
      "k8b-alama-09",
      "standard",
      "Sahihisha herufi kubwa: 'mama alinunua mboga.'",
      mcq(
        ["Mama alinunua mboga.", "mama Alinunua mboga.", "MAMA alinunua mboga.", "Mama alinunua mboga?"],
        0,
      ),
      "Mama alinunua mboga.",
      ["Herufi kubwa inahitajika mwanzoni mwa sentensi na nukta mwishoni."],
    ),
    q1(
      "k8b-alama-10",
      "standard",
      "Ni sentensi ipi iliyotumia alama ya kuuliza kwa usahihi?",
      mcq(
        ["Uko wapi.", "Uko wapi?", "Uko wapi!", "uko wapi?"],
        1,
      ),
      "Uko wapi?",
      ["Swali una herufi kubwa mwanzoni na alama ya kuuliza mwishoni."],
    ),
    q1(
      "k8b-alama-11",
      "standard",
      "Ni sentensi ipi yenye koma iliyopangwa vizuri?",
      mcq(
        [
          "Nilinunua matunda mboga na mafuta.",
          "Nilinunua matunda, mboga na mafuta.",
          "Nilinunua, matunda mboga na mafuta.",
          "Nilinunua matunda mboga, na mafuta.",
        ],
        1,
      ),
      "Nilinunua matunda, mboga na mafuta.",
      ["Koma hutenganisha vitu vya orodha."],
    ),
    q1(
      "k8b-alama-12",
      "standard",
      "Ni sentensi ipi iliyo na alama za nukuu sahihi?",
      mcq(
        [
          "Alisema, \"Nitakuja kesho.\"",
          "Alisema \"Nitakuja kesho.\"",
          "Alisema, \"Nitakuja kesho\"",
          "Alisema, Nitakuja kesho.",
        ],
        0,
      ),
      "Alisema, \"Nitakuja kesho.\"",
      ["Maneno yanayosemwa huwekwa ndani ya alama za nukuu, na nukta inabaki ndani."],
    ),
    q1(
      "k8b-alama-13",
      "standard",
      "Ni neno lipi lililo na tahajia sahihi?",
      mcq(["nyumba", "nyumbaa", "nyomba", "nyumb"], 0),
      "nyumba",
      ["Neno sahihi ni nyumba.", "Nyingine zimekosa au kuzidisha herufi."],
    ),
    q1(
      "k8b-alama-14",
      "standard",
      "Ni neno lipi lililo na tahajia sahihi?",
      mcq(["samba", "shamba", "shaba", "sahba"], 1),
      "shamba",
      ["Neno sahihi ni shamba.", "ch/sh ni tofauti muhimu."],
    ),
    bq({
      key: "k8b-alama-15",
      difficulty: "standard",
      prompt: "Sahihisha sentensi: 'mwanafunzi alisoma kitabu?'",
      answer: text(["Mwanafunzi alisoma kitabu"]),
      finalAnswer: "Mwanafunzi alisoma kitabu.",
      steps: [
        ["Weka herufi kubwa mwanzoni mwa sentensi.", "mwanafunzi inahitaji M.", "B1"],
        ["Badilisha alama ya kuuliza na nukta kwa sababu ni kauli.", "Kitabu kimesomwa, si swali.", "A1"],
      ],
      notes: ["Herufi kubwa na nukta ndizo makosa mawili yanayohitajika."],
    }),
    q1(
      "k8b-alama-16",
      "standard",
      "Ni alama ipi inayotumika mwishoni mwa swali?",
      mcq(["Nukta (.)", "Alama ya kuuliza (?)", "Koma (,)", "Alama ya mshangao (!)"], 1),
      "Alama ya kuuliza (?)",
      ["Swali huhitimishwa kwa alama ya kuuliza."],
    ),
    bq({
      key: "k8b-alama-17",
      difficulty: "standard",
      prompt: "Taja neno sahihi badala ya 'samba' na 'ngombe'.",
      answer: text(["shamba na ng'ombe"]),
      finalAnswer: "shamba na ng'ombe",
      steps: [
        ["samba inasahihishwa kuwa shamba.", "sh ni sauti moja, si s.", "B1"],
        ["ngombe inasahihishwa kuwa ng'ombe.", "ng' inahitaji alama ya mkato.", "A1"],
      ],
      notes: ["Makosa yoyote yanayohusiana na sh/ng' yanakubalika."],
    }),
    q1(
      "k8b-alama-18",
      "advanced",
      "Ni sentensi ipi iliyo na alama zote sahihi?",
      mcq(
        [
          "mama alikwenda sokoni, alininunulia matunda mboga na mafuta.",
          "Mama alikwenda sokoni alininunulia matunda, mboga na mafuta.",
          "Mama alikwenda sokoni, alininunulia matunda, mboga na mafuta.",
          "Mama alikwenda sokoni, alininunulia matunda mboga na mafuta?",
        ],
        2,
      ),
      "Mama alikwenda sokoni, alininunulia matunda, mboga na mafuta.",
      ["Herufi kubwa, koma na nukta zote ni sahihi.", "Sentensi nyingine zina makosa ya alama."],
    ),
    bq({
      key: "k8b-alama-19",
      difficulty: "advanced",
      prompt:
        "Sahihisha sentensi: 'juma aliona ndege akasema nitapiga picha ya ndege hiyo!'",
      answer: text([
        "Juma aliona ndege akasema, \"Nitapiga picha ya ndege hiyo!\"",
        "Juma aliona ndege akasema, 'Nitapiga picha ya ndege hiyo!'",
      ]),
      finalAnswer: "Juma aliona ndege akasema, \"Nitapiga picha ya ndege hiyo!\"",
      steps: [
        ["Weka herufi kubwa mwanzoni mwa sentensi.", "juma inahitaji J.", "B1"],
        ["Weka koma na alama ya nukuu kuzunguka maneno yanayosemwa.", "Maneno ya mtu yanahitaji nukuu.", "M1"],
        ["Alama ya mshangao inafaa mwishoni mwa nukuu.", "Hisia ya mshangao imewekwa.", "A1"],
      ],
      notes: ["Alama ya nukuu na mshangao lazima ziwe mahali sahihi."],
    }),
    q1(
      "k8b-alama-20",
      "advanced",
      "Ni alama ipi inayofaa kuonyesha maneno yanayosemwa na mtu?",
      mcq(
        [
          "Nukta (.)",
          "Koma (,)",
          "Alama ya nukuu",
          "Alama ya kuuliza (?)",
        ],
        2,
      ),
      "Alama ya nukuu",
      ["Alama ya nukuu huonyesha maneno yanayosemwa."],
    ),
    bq({
      key: "k8b-alama-21",
      difficulty: "advanced",
      prompt:
        "Eleza kwa nini alama za kuandika ni muhimu katika barua au insha ya shule.",
      answer: text([
        "hufanya maandishi yawe wazi na msomaji aelewe haraka",
        "huonyesha kusudi na hisia za mwandishi",
        "husaidia kuepuka machafuko ya maana",
      ]),
      finalAnswer: "Hufanya maandishi yawe wazi, sahihi na rahisi kueleweka.",
      steps: [
        ["Alama zinaonyesha mwisho wa sentensi na swali.", "Hii husaidia mpangilio wa mawazo.", "B1"],
        ["Nukuu, koma na herufi kubwa hufanya maandishi yawe sahihi.", "Msomaji anaelewa haraka.", "A1"],
      ],
      notes: ["Jibu lolote linaloeleza uwazi na ufasaha wa maandishi linakubalika."],
    }),
  ],
});

/* ================================================================== */
/* MKONDO: UTAMKAJI NA TAHAJIA                                     */
/* ================================================================== */

export const kiswahili8ExpandB: StrandSeed = {
  slug: "utamkaji-na-tahajia",
  title: "Utamkaji na Tahajia",
  subStrands: [
    {
      slug: "matamshi",
      title: "Matamshi",
      description: "Utamkaji wa sauti na kutofautisha sauti ghuna na sighuna.",
      concepts: [utamkajiWaSauti, sautiGhunaSighuna],
    },
    {
      slug: "tahajia",
      title: "Tahajia",
      description: "Miundo ya sauti na alama za kuandika kwa maandishi sahihi.",
      concepts: [miundoYaSauti, alamaZaKuandika],
    },
  ],
};
