import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 10, kipengele: Kusikiliza na Kuzungumza.
 * Vipengele vidogo: matamshi na mazungumzo; fasihi simulizi. */

/* ------------------------------------------------------------------ */
/* 1. Kiimbo na shadda                                                */
/* ------------------------------------------------------------------ */

const shaddaJedwali = table(
  ["Neno", "Silabi", "Silabi yenye shadda"],
  [
    ["shule", "shu-le", "shu"],
    ["mwalimu", "mwa-li-mu", "li"],
    ["kitabu", "ki-ta-bu", "ta"],
    ["wanafunzi", "wa-na-fu-nzi", "fu"],
    ["Nairobi", "Na-i-ro-bi", "ro"],
  ],
  "Shadda katika maneno ya Kiswahili",
);

const kiimboJedwali = (swali: boolean) =>
  table(
    ["Aina ya sentensi", "Kiimbo", "Mfano"],
    [
      ["Taarifa", "Sauti hushuka mwishoni", "Wamefika."],
      [swali ? "?" : "Swali", "Sauti hupanda mwishoni", "Wamefika?"],
      ["Mshangao", "Sauti hupanda sana na kuwa na hisia kali", "Wamefika!"],
      ["Amri", "Sauti thabiti na yenye nguvu", "Fika hapa sasa!"],
    ],
    "Kiimbo katika sentensi",
  );

const kiimboShadda = makeConcept({
  slug: "k10-kiimbo-shadda",
  title: "Kiimbo na shadda",
  summary:
    "Shadda ni msisitizo kwenye silabi ya neno. Kiimbo ni kupanda na kushuka kwa sauti katika sentensi. Vyote viwili hubeba maana.",
  lesson: {
    objectives: [
      "Kueleza maana ya shadda na kiimbo",
      "Kutambua silabi yenye shadda katika maneno ya Kiswahili",
      "Kutumia kiimbo kufaa katika taarifa, maswali, amri na mshangao",
    ],
    explanation: [
      "Shadda ni msisitizo wa sauti unaowekwa kwenye silabi moja ya neno tunapolitamka. Katika Kiswahili sanifu, shadda huangukia karibu kila mara kwenye silabi ya pili kutoka mwisho wa neno. Kwa mfano, katika kitabu (ki-ta-bu) shadda iko kwenye ta, na katika mwalimu (mwa-li-mu) iko kwenye li.",
      "Neno linapopata silabi mpya mwishoni, shadda husogea. Neno soma lina shadda kwenye so, lakini somea lina shadda kwenye me, na somesha lina shadda kwenye she. Wazungumzaji wa Kiswahili wanaotoka lugha zenye mkazo tofauti huweza kuweka shadda mahali pasipo sahihi, na hilo hufanya usemi usikike wa kigeni.",
      "Kiimbo ni kupanda na kushuka kwa sauti katika sentensi nzima. Sentensi ya taarifa huishia kwa sauti kushuka. Swali la ndiyo au hapana huishia kwa sauti kupanda: Umefika? Mshangao huwa na sauti ya juu na nguvu: Umefika kweli! Amri hutamkwa kwa sauti thabiti.",
      "Kiimbo kinaweza kubadilisha maana peke yake. Maneno yaleyale Amekuja yanaweza kuwa taarifa au swali kutegemea sauti. Mapumziko pia ni sehemu ya kiimbo: Mwalimu, mwanafunzi alikuja si sawa na Mwalimu mwanafunzi alikuja, kwa kuwa katika kisa cha kwanza mwalimu anaitwa, na katika cha pili ni mwalimu mwenyewe anayeelezwa. Msikilizaji makini hutambua kiimbo ili aelewe maana kamili.",
    ],
    keyFacts: [
      {
        title: "Shadda",
        statement:
          "Msisitizo kwenye silabi ya pili kutoka mwisho wa neno: ki-TA-bu, mwa-LI-mu.",
      },
      {
        title: "Kiimbo cha swali",
        statement: "Sauti hupanda mwishoni mwa swali la ndiyo au hapana.",
      },
      {
        title: "Kiimbo cha taarifa",
        statement: "Sauti hushuka mwishoni mwa sentensi ya taarifa.",
      },
      {
        title: "Mapumziko",
        statement:
          "Mahali unapositisha sauti huweza kubadilisha maana ya sentensi.",
      },
    ],
    workedExample: {
      problem:
        "Tambua silabi yenye shadda katika neno wanafunzi na eleza kiimbo cha sentensi Wanafunzi wamefika?",
      diagram: shaddaJedwali,
      steps: [
        "Gawa neno katika silabi: wa-na-fu-nzi.",
        "Silabi ya pili kutoka mwisho ni fu, kwa hiyo shadda iko kwenye fu.",
        "Sentensi ina alama ya kuuliza, kwa hiyo ni swali la ndiyo au hapana na sauti hupanda mwishoni.",
      ],
      answer:
        "Shadda iko kwenye fu; kiimbo cha sentensi hupanda mwishoni kwa kuwa ni swali.",
    },
    commonMistakes: [
      "Kuweka shadda kwenye silabi ya kwanza ya neno kama katika Kiingereza, kwa mfano KItabu badala ya kiTAbu",
      "Kusoma swali kwa sauti ya taarifa inayoshuka, hivyo kumchanganya msikilizaji",
      "Kusahau kwamba shadda husogea neno linapoongezwa silabi kwa mnyambuliko",
    ],
    realLifeLink:
      "Unapotangaza matokeo kwenye mkutano wa shule, unapouliza swali kwa mgeni au unapowasilisha hotuba, kiimbo na shadda sahihi hukufanya uelewe na kuaminika.",
    diagrams: [shaddaJedwali, kiimboJedwali(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Shadda",
      statement:
        "Katika Kiswahili sanifu, shadda huangukia silabi ya pili kutoka mwisho wa neno.",
    },
    {
      kind: "definition",
      title: "Kiimbo",
      statement:
        "Kiimbo ni kupanda na kushuka kwa sauti katika sentensi, kinachoonyesha taarifa, swali, mshangao au amri.",
    },
  ],
  questions: [
    vq({
      key: "kis10-kiimbo-1",
      difficulty: "foundation",
      prompt: "Katika Kiswahili sanifu, shadda huangukia silabi ipi ya neno?",
      answer: mcq(
        [
          "Silabi ya kwanza",
          "Silabi ya mwisho",
          "Silabi ya pili kutoka mwisho",
          "Silabi yoyote",
        ],
        2,
      ),
      finalAnswer: "Silabi ya pili kutoka mwisho",
      steps: [
        s(
          "Shadda ina mahali pake palipo thabiti",
          "Huangukia silabi ya pili kutoka mwisho wa neno.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kiimbo-2",
      difficulty: "foundation",
      prompt: "Neno kitabu hugawanywa ki-ta-bu. Andika silabi yenye shadda.",
      answer: text(["ta", "TA", "-ta-", "silabi ta", "ta."]),
      finalAnswer: "ta",
      steps: [
        s(
          "Silabi ya pili kutoka mwisho wa ki-ta-bu ni ta",
          "Hapo ndipo shadda inapoangukia.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kiimbo-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa aina gani ya sentensi?",
      diagram: kiimboJedwali(true),
      answer: mcq(["Taarifa", "Amri", "Mshangao", "Swali"], 3),
      finalAnswer: "Swali",
      steps: [
        s(
          "Sauti hupanda mwishoni na mfano una alama ya kuuliza",
          "Hii ni sifa ya kiimbo cha swali.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kiimbo-4",
      difficulty: "standard",
      prompt:
        "Soma mazungumzo. Mstari upi unapaswa kusomwa kwa sauti inayopanda mwishoni?",
      diagram: passage(
        "dialogue",
        [
          "Baba: Umemaliza kazi ya shule?",
          "Wanjiku: Ndiyo, baba, nimemaliza.",
          "Baba: Safi sana!",
          "Wanjiku: Nitaanza kupika sasa.",
        ],
        { title: "Jioni nyumbani" },
      ),
      answer: mcq(
        [
          "Ndiyo, baba, nimemaliza.",
          "Umemaliza kazi ya shule?",
          "Safi sana!",
          "Nitaanza kupika sasa.",
        ],
        1,
      ),
      finalAnswer: "Umemaliza kazi ya shule?",
      steps: [
        s(
          "Mstari wa kwanza ni swali la ndiyo au hapana",
          "Maswali ya aina hii huishia kwa sauti kupanda.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kiimbo-5",
      difficulty: "standard",
      prompt:
        "Silabi yenye shadda katika neno wanafunzi (wa-na-fu-nzi) ni ipi?",
      diagram: shaddaJedwali,
      answer: mcq(["wa", "na", "fu", "nzi"], 2),
      finalAnswer: "fu",
      steps: [
        s(
          "Silabi ya pili kutoka mwisho ni fu",
          "Jedwali linaonyesha kwamba shadda iko kwenye fu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-kiimbo-6",
      difficulty: "advanced",
      prompt:
        "Neno somea lina silabi so-me-a. Ni kauli ipi ya shadda ni sahihi kuhusu neno hili ikilinganishwa na neno soma?",
      answer: mcq(
        [
          "Shadda inabaki kwenye so katika maneno yote mawili.",
          "Katika soma shadda iko kwenye so, na katika somea husogea hadi me.",
          "Katika somea shadda iko kwenye a, silabi ya mwisho.",
          "Maneno yote mawili hayana shadda.",
        ],
        1,
      ),
      finalAnswer:
        "Katika soma shadda iko kwenye so, na katika somea husogea hadi me.",
      steps: [
        s(
          "Soma ni so-ma, silabi ya pili kutoka mwisho ni so",
          "Shadda iko kwenye so.",
          "M1",
        ),
        s(
          "Somea ni so-me-a, silabi ya pili kutoka mwisho ni me",
          "Neno linapopata silabi mpya shadda husogea.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Mazungumzo rasmi na adabu                                       */
/* ------------------------------------------------------------------ */

const hatuaMazungumzoRasmi = flow(
  "Hatua za mazungumzo rasmi",
  [
    [
      "Salamu",
      "Anza kwa salamu ya heshima kulingana na wakati na hadhi ya mtu: Habari za asubuhi, mheshimiwa.",
      "people",
    ],
    [
      "Jitambulishe",
      "Taja jina lako na sababu ya kuzungumza: Naitwa Achieng Odhiambo, mwanafunzi wa kidato cha kwanza.",
      "human",
    ],
    [
      "Eleza kusudi",
      "Sema kwa ufupi na kwa lugha sanifu unachotaka au unachotoa.",
      "bulb",
    ],
    [
      "Sikiliza",
      "Msikilize mwenzako bila kumkatiza na ujibu kwa adabu.",
      "ear",
    ],
    [
      "Shukuru na uage",
      "Toa shukrani na uage kwa heshima: Ahsante kwa wakati wako, kwaheri.",
      "check",
    ],
  ],
  { caption: "Hatua tano za mazungumzo rasmi." },
);

const rasmiNaKawaida = (swali: boolean) =>
  table(
    ["Mazungumzo ya kawaida", "Mazungumzo rasmi"],
    [
      ["Mambo vipi?", "Habari za asubuhi, mheshimiwa?"],
      ["Nipe kitabu.", swali ? "?" : "Tafadhali, naomba unipatie kitabu."],
      ["Sawa, bye.", "Ahsante sana, kwaheri."],
      ["Mwalimu, wewe ni mkali.", "Mwalimu, ninaomba unifafanulie jambo hili."],
    ],
    "Lugha ya kawaida na lugha rasmi",
  );

const mazungumzoRasmi = makeConcept({
  slug: "k10-mazungumzo-rasmi",
  title: "Mazungumzo rasmi na adabu",
  summary:
    "Mazungumzo rasmi hutumika kwa watu wasiojuana vizuri au wenye hadhi kubwa. Yanahitaji lugha sanifu, heshima na mpangilio.",
  lesson: {
    objectives: [
      "Kutofautisha mazungumzo rasmi na ya kawaida",
      "Kutumia salamu, maneno ya adabu na lugha sanifu katika mazingira rasmi",
      "Kuongoza na kushiriki mazungumzo rasmi kwa mpangilio sahihi",
    ],
    explanation: [
      "Mazungumzo rasmi ni yale yanayofanyika kati ya watu wanaotakiwa kuonyeshana heshima kutokana na hadhi, umri au mazingira, kama mwanafunzi na mkuu wa shule, mwombaji kazi na jopo, au mwananchi na chifu. Huwa na sheria za lugha na tabia zinazoyatofautisha na mazungumzo ya marafiki.",
      "Lugha ya mazungumzo rasmi ni sanifu. Tunaepuka sheng, lugha ya mtaani na vifupisho visivyoeleweka. Tunatumia maneno ya adabu kama tafadhali, naomba, samahani na ahsante. Tunatumia vyeo na heshima kama mheshimiwa, mwalimu mkuu, bwana na bibi. Kwa wazee tunasema shikamoo, na jibu ni marahaba.",
      "Adabu ya mzungumzaji na msikilizaji ni muhimu. Msikilizaji hutazama usoni kwa heshima, hasemi wakati mwingine anaongea, na hukatiza kwa kuomba ruhusa tu: Samahani, naomba kuongeza jambo. Mzungumzaji husema kwa sauti inayosikika, kwa kasi ya wastani na kwa mpangilio, akianza na salamu na kumaliza kwa shukrani.",
      "Ishara za mwili pia hubeba ujumbe. Kusimama wima, kutazama usoni na kuepuka kuweka mikono mfukoni huonyesha heshima. Katika jamii nyingi za Kenya, kumtazama mzee machoni moja kwa moja kwa muda mrefu huweza kuonekana kama dharau, kwa hiyo mzungumzaji huchagua tabia inayofaa mazingira yake.",
    ],
    keyFacts: [
      {
        title: "Lugha sanifu",
        statement: "Mazungumzo rasmi hayatumii sheng wala lugha ya mtaani.",
      },
      {
        title: "Maneno ya adabu",
        statement: "Tafadhali, naomba, samahani, ahsante, shikamoo-marahaba.",
      },
      {
        title: "Mpangilio",
        statement:
          "Salamu, kujitambulisha, kusudi, kusikiliza, shukrani na kuaga.",
      },
      {
        title: "Kukatiza",
        statement: "Kukatiza hufanywa kwa kuomba ruhusa kwa adabu.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha usemi wa kawaida “Mwalimu, nipe daftari” kuwa wa kirasmi.",
      diagram: rasmiNaKawaida(false),
      steps: [
        "Ongeza neno la adabu mwanzoni, kama tafadhali au naomba.",
        "Tumia kitenzi cha heshima, kwa mfano unipatie badala ya nipe.",
        "Maliza kwa shukrani ikiwa ni lazima.",
      ],
      answer: "Mwalimu, tafadhali naomba unipatie daftari. Ahsante.",
    },
    commonMistakes: [
      "Kutumia sheng au lugha ya mtaani mbele ya mgeni rasmi au katika mahojiano",
      "Kuanza kuzungumza bila salamu wala kujitambulisha",
      "Kumkatiza mzungumzaji bila kuomba ruhusa",
    ],
    realLifeLink:
      "Mahojiano ya kazi, mikutano ya baraza la wanafunzi na maombi kwa ofisi ya chifu yote yanahitaji mazungumzo rasmi yenye adabu.",
    diagrams: [hatuaMazungumzoRasmi, rasmiNaKawaida(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Lugha rasmi",
      statement: "Mazungumzo rasmi hutumia lugha sanifu na maneno ya adabu.",
    },
    {
      kind: "convention",
      title: "Mpangilio",
      statement:
        "Mazungumzo rasmi huanza kwa salamu na kujitambulisha na huisha kwa shukrani na kuaga.",
    },
  ],
  questions: [
    vq({
      key: "kis10-rasmi-1",
      difficulty: "foundation",
      prompt: "Ni neno lipi la adabu linalofaa kutumika unapomwomba mtu kitu?",
      answer: mcq(["Haraka", "Tafadhali", "Basi", "Wewe"], 1),
      finalAnswer: "Tafadhali",
      steps: [
        s(
          "Tafadhali ni neno la heshima la kuomba",
          "Linafaa mazungumzo rasmi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-rasmi-2",
      difficulty: "foundation",
      prompt: "Mtu mzima anaposalimiwa Shikamoo, hujibu kwa neno gani?",
      answer: text(["marahaba", "Marahaba", "marahaba."]),
      finalAnswer: "Marahaba",
      steps: [
        s(
          "Jibu la shikamoo ni marahaba",
          "Hii ni salamu ya heshima kwa wazee.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-rasmi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa usemi upi wa kirasmi wa Nipe kitabu?",
      diagram: rasmiNaKawaida(true),
      answer: mcq(
        [
          "Nipe kitabu haraka.",
          "Tafadhali, naomba unipatie kitabu.",
          "Kitabu kiko wapi?",
          "Sawa, ahsante.",
        ],
        1,
      ),
      finalAnswer: "Tafadhali, naomba unipatie kitabu.",
      steps: [
        s(
          "Usemi wa kirasmi una neno la adabu na kitenzi cha heshima",
          "Tafadhali, naomba unipatie kitabu inafaa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-rasmi-4",
      difficulty: "standard",
      prompt: "Soma mazungumzo. Ni kosa lipi la adabu alilofanya mwanafunzi?",
      diagram: passage(
        "dialogue",
        [
          "Mkuu wa shule: Karibu, Kevin. Una shida gani?",
          "Kevin: Mambo, mkuu! Nipe ruhusa niende nyumbani.",
          "Mkuu wa shule: Kwa nini?",
          "Kevin: Kwa sababu mama yangu ni mgonjwa.",
        ],
        { title: "Ofisini kwa mkuu wa shule" },
      ),
      answer: mcq(
        [
          "Alitumia salamu isiyo rasmi na kuomba bila neno la adabu",
          "Alitaja jina lake",
          "Alijibu swali la mkuu",
          "Alimtaja mama yake",
        ],
        0,
      ),
      finalAnswer: "Alitumia salamu isiyo rasmi na kuomba bila neno la adabu",
      steps: [
        s(
          "Mambo na Nipe ni lugha ya kawaida",
          "Kwa mkuu wa shule angesema Habari za asubuhi, naomba ruhusa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-rasmi-5",
      difficulty: "standard",
      prompt:
        "Kwa mujibu wa hatua za mazungumzo rasmi, hatua inayofuata baada ya kujitambulisha ni ipi?",
      diagram: hatuaMazungumzoRasmi,
      answer: mcq(["Kuaga", "Kueleza kusudi", "Kushukuru", "Kukatiza"], 1),
      finalAnswer: "Kueleza kusudi",
      steps: [
        s(
          "Mpangilio ni salamu, kujitambulisha, kusudi",
          "Baada ya kujitambulisha tunaeleza kusudi la kuzungumza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-rasmi-6",
      difficulty: "advanced",
      prompt:
        "Mwanafunzi anataka kuongeza hoja wakati mwenzake anazungumza kwenye mkutano wa baraza la wanafunzi. Ni hatua ipi bora zaidi na kwa nini?",
      answer: mcq(
        [
          "Anakatiza haraka ili asisahau hoja yake.",
          "Anasubiri, kisha anaomba ruhusa kwa kusema Samahani, naomba kuongeza jambo.",
          "Anazungumza kwa sauti ya juu kuliko mwenzake.",
          "Anaondoka mkutanoni.",
        ],
        1,
      ),
      finalAnswer:
        "Anasubiri, kisha anaomba ruhusa kwa kusema Samahani, naomba kuongeza jambo.",
      steps: [
        s(
          "Mazungumzo rasmi yanahitaji kuheshimu zamu ya mwenzako",
          "Hatukatizi bila kuomba ruhusa.",
          "M1",
        ),
        s(
          "Maneno ya adabu kama samahani na naomba hufaa",
          "Yanahifadhi heshima na mpangilio wa mkutano.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Majadiliano na kutoa hoja                                       */
/* ------------------------------------------------------------------ */

const hojaJedwali = (swali: boolean) =>
  table(
    ["Sehemu ya hoja", "Maana", "Mfano"],
    [
      ["Dai", "Msimamo unaotetea", "Simu zisiruhusiwe darasani."],
      [
        "Ushahidi",
        "Ukweli unaounga mkono dai",
        "Wanafunzi wengi hukengeushwa na ujumbe wa simu.",
      ],
      [
        swali ? "?" : "Sababu",
        "Maelezo yanayounganisha ushahidi na dai",
        "Wanafunzi wasiozingatia somo hufanya vibaya mtihani.",
      ],
      [
        "Hitimisho",
        "Kurudia msimamo kwa ufupi",
        "Kwa hiyo, simu zibaki nyumbani.",
      ],
    ],
    "Sehemu za hoja yenye nguvu",
  );

const majadiliano = makeConcept({
  slug: "k10-majadiliano",
  title: "Majadiliano na kutoa hoja",
  summary:
    "Majadiliano ni mazungumzo ya kupima mawazo kuhusu mada. Hoja yenye nguvu ina dai, ushahidi na sababu.",
  lesson: {
    objectives: [
      "Kueleza sehemu za hoja yenye nguvu: dai, ushahidi na sababu",
      "Kuunga mkono na kupinga hoja kwa adabu",
      "Kutaja majukumu ya mwenyekiti, mwandishi na wachangiaji katika majadiliano",
    ],
    explanation: [
      "Majadiliano ni mazungumzo yanayowaleta pamoja watu kadhaa kujadili mada kwa lengo la kupima mawazo na kufikia uamuzi au uelewa wa pamoja. Mjadala ni aina ya majadiliano yenye pande mbili: upande unaounga pendekezo na upande unaolipinga.",
      "Hoja yenye nguvu ina sehemu tatu. Dai ni msimamo unaoutetea. Ushahidi ni ukweli, takwimu au mfano unaounga mkono dai. Sababu ni maelezo yanayoonyesha ushahidi unavyothibitisha dai. Hoja isiyo na ushahidi ni maoni tu, na msikilizaji hana sababu ya kuikubali.",
      "Katika majadiliano rasmi, mwenyekiti huongoza kikao, hutoa zamu na hudumisha nidhamu. Mwandishi hurekodi hoja kuu. Wachangiaji huzungumza kwa zamu. Mtu anapopinga hoja hupinga hoja yenyewe, si mtu: Naheshimu mawazo ya mchangiaji, lakini sikubaliani kwa sababu mbili. Hatumshambulii mtu kwa matusi au dhihaka.",
      "Msikilizaji mzuri hujiandikia hoja kuu, huuliza swali la ufafanuzi, na hujibu hoja ya mwenzake kabla ya kutoa yake. Anaweza kutumia maneno ya kuunganisha hoja kama kwanza, zaidi ya hayo, kinyume na hayo, na hatimaye. Mwishoni mwenyekiti hufupisha mambo yaliyokubaliwa.",
    ],
    keyFacts: [
      { title: "Dai", statement: "Msimamo unaoutetea katika mjadala." },
      {
        title: "Ushahidi",
        statement: "Ukweli, takwimu au mfano unaounga mkono dai.",
      },
      {
        title: "Mwenyekiti",
        statement: "Huongoza kikao, hutoa zamu na hudumisha nidhamu.",
      },
      {
        title: "Kupinga kwa adabu",
        statement: "Hupinga hoja, si mtu; hutumia lugha ya heshima.",
      },
    ],
    workedExample: {
      problem:
        "Tengeneza hoja kamili ya kuunga mkono pendekezo: Shule zipande miti zaidi.",
      diagram: hojaJedwali(false),
      steps: [
        "Dai: Shule zipande miti zaidi.",
        "Ushahidi: Miti hutoa kivuli na hupunguza vumbi darasani, na mvua hupatikana zaidi katika maeneo yenye miti mingi.",
        "Sababu: Mazingira safi huboresha afya ya wanafunzi na kuwafanya wasome vizuri.",
      ],
      answer:
        "Shule zipande miti zaidi kwa sababu miti hutoa kivuli, hupunguza vumbi na kuboresha afya na masomo ya wanafunzi.",
    },
    commonMistakes: [
      "Kutoa maoni bila ushahidi, kwa mfano Simu ni mbaya tu",
      "Kumshambulia mchangiaji badala ya kupinga hoja yake",
      "Kuzungumza bila kuomba zamu kutoka kwa mwenyekiti",
    ],
    realLifeLink:
      "Mijadala ya shule, vikao vya baraza la vijana na mikutano ya kijiji vyote hutegemea hoja zenye ushahidi na heshima kwa wengine.",
    diagrams: [
      hojaJedwali(false),
      img(
        LANG_IMG.debate,
        "Wanafunzi wakiwa kwenye mjadala darasani",
        "Mjadala wenye mpangilio una mwenyekiti, wachangiaji na wasikilizaji.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Hoja",
      statement: "Hoja yenye nguvu ina dai, ushahidi na sababu.",
    },
    {
      kind: "convention",
      title: "Kupinga",
      statement: "Katika majadiliano hupingwa hoja, si mtu anayeitoa.",
    },
  ],
  questions: [
    vq({
      key: "kis10-hoja-1",
      difficulty: "foundation",
      prompt: "Msimamo anaoutetea mjadala huitwaje?",
      answer: mcq(["Ushahidi", "Dai", "Hitimisho", "Zamu"], 1),
      finalAnswer: "Dai",
      steps: [
        s(
          "Msimamo anaoutetea mchangiaji ni dai lake",
          "Dai huungwa mkono na ushahidi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hoja-2",
      difficulty: "foundation",
      prompt: "Mtu anayeongoza kikao cha majadiliano na kutoa zamu huitwaje?",
      answer: text(["mwenyekiti", "Mwenyekiti", "mwenyekiti."]),
      finalAnswer: "Mwenyekiti",
      steps: [
        s(
          "Mwenyekiti huongoza kikao",
          "Hutoa zamu na hudumisha nidhamu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hoja-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: hojaJedwali(true),
      answer: mcq(["Kichwa", "Dai", "Sababu", "Kuaga"], 2),
      finalAnswer: "Sababu",
      steps: [
        s(
          "Sehemu hiyo inaunganisha ushahidi na dai",
          "Hiyo ndiyo sababu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hoja-4",
      difficulty: "standard",
      prompt: "Soma mjadala. Ni ushahidi upi unaotolewa na Zawadi?",
      diagram: passage(
        "dialogue",
        [
          "Mwenyekiti: Pendekezo ni kwamba wanafunzi waruhusiwe kuleta simu shuleni. Zawadi, tafadhali.",
          "Zawadi: Ninaunga mkono. Simu husaidia kupata maelezo ya ziada. Katika darasa letu, wanafunzi kumi na wawili kati ya arobaini hutumia kamusi ya simu kujifunza maneno mapya.",
          "Mwenyekiti: Ahsante. Kiprono, tafadhali.",
          "Kiprono: Naheshimu hoja ya Zawadi, lakini ninapinga. Simu huvuruga usikivu darasani.",
        ],
        { title: "Mjadala wa darasa" },
      ),
      answer: mcq(
        [
          "Simu zinapendeza",
          "Wanafunzi kumi na wawili kati ya arobaini hutumia kamusi ya simu",
          "Mwenyekiti ameitisha kikao",
          "Kiprono anapinga",
        ],
        1,
      ),
      finalAnswer:
        "Wanafunzi kumi na wawili kati ya arobaini hutumia kamusi ya simu",
      steps: [
        s(
          "Ushahidi ni ukweli unaoweza kuthibitishwa",
          "Idadi ya wanafunzi ni ushahidi wa dai la Zawadi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hoja-5",
      difficulty: "standard",
      prompt:
        "Katika mjadala huo, Kiprono ameonyesha adabu ya kupinga kwa njia ipi?",
      diagram: passage(
        "dialogue",
        [
          "Zawadi: Simu husaidia kupata maelezo ya ziada.",
          "Kiprono: Naheshimu hoja ya Zawadi, lakini ninapinga. Simu huvuruga usikivu darasani.",
        ],
        { title: "Kupinga hoja" },
      ),
      answer: mcq(
        [
          "Amemtusi Zawadi",
          "Ameanza kwa kuheshimu hoja kisha akapinga na kutoa sababu",
          "Amenyamaza",
          "Amebadilisha mada",
        ],
        1,
      ),
      finalAnswer: "Ameanza kwa kuheshimu hoja kisha akapinga na kutoa sababu",
      steps: [
        s(
          "Kiprono alipinga hoja, si mtu",
          "Alitumia lugha ya heshima na akatoa sababu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-hoja-6",
      difficulty: "advanced",
      prompt: "Ni kauli ipi ni hoja yenye nguvu zaidi?",
      answer: mcq(
        [
          "Mikahawa ya shule ni mibaya, kila mtu anajua.",
          "Wanafunzi wengi wanalalamika tu.",
          "Shule ianzishe bustani ya mboga kwa sababu wanafunzi hupata chakula bora na gharama za chakula hupungua.",
          "Bustani ni nzuri, basi.",
        ],
        2,
      ),
      finalAnswer:
        "Shule ianzishe bustani ya mboga kwa sababu wanafunzi hupata chakula bora na gharama za chakula hupungua.",
      steps: [
        s("Hoja ina dai wazi", "Shule ianzishe bustani ya mboga.", "M1"),
        s("Ina sababu zinazounga dai", "Chakula bora na gharama ndogo.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Tanzu za fasihi simulizi na umuhimu wake                        */
/* ------------------------------------------------------------------ */

const tanzuJedwali = (swali: boolean) =>
  table(
    ["Tanzu", "Maelezo", "Mfano"],
    [
      [
        "Hadithi",
        "Masimulizi ya ngano, hekaya, visasili na historia",
        "Hadithi ya sungura na fisi",
      ],
      [
        "Semi",
        "Methali, vitendawili, nahau, misemo na mafumbo",
        "Haba na haba hujaza kibaba",
      ],
      [
        "Ushairi simulizi",
        "Nyimbo, tenzi, nyimbo za kazi na bembea",
        "Wimbo wa bembea",
      ],
      [
        swali ? "?" : "Maigizo",
        "Kuigiza matukio mbele ya hadhira",
        "Igizo la harusi",
      ],
      [
        "Majigambo",
        "Kujisifu kwa mashujaa na wapiganaji",
        "Kujisifu kwa shujaa vitani",
      ],
    ],
    "Tanzu kuu za fasihi simulizi",
  );

const mtiWaTanzu = (swali: boolean) =>
  net(
    "Kutambua tanzu ya kipande cha fasihi simulizi",
    [
      ["start", "Kipande cha fasihi simulizi", 0.5, 0, "search"],
      [
        "d1",
        "Ni masimulizi marefu yenye wahusika na matukio?",
        0.5,
        0.22,
        "search",
        "decision",
      ],
      ["hadithi", swali ? "?" : "Hadithi", 0.12, 0.55, "people", "result"],
      [
        "d2",
        "Ni sentensi fupi yenye maana ya kina au fumbo?",
        0.62,
        0.5,
        "search",
        "decision",
      ],
      ["semi", "Semi", 0.35, 1, "box", "result"],
      [
        "d3",
        "Huimbwa au kughaniwa kwa mapigo?",
        0.85,
        0.75,
        "search",
        "decision",
      ],
      ["ushairi", "Ushairi simulizi", 0.68, 1, "ear", "result"],
      ["nyingine", "Tanzu nyingine", 0.97, 1, "layers", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "hadithi", "Ndiyo"],
      ["d1", "d2", "Hapana"],
      ["d2", "semi", "Ndiyo"],
      ["d2", "d3", "Hapana"],
      ["d3", "ushairi", "Ndiyo"],
      ["d3", "nyingine", "Hapana"],
    ],
    swali
      ? []
      : [
          [
            "Soma kipande",
            "Tambua kama ni masimulizi, sentensi fupi, wimbo au kingine.",
            "search",
          ],
          [
            "Masimulizi marefu",
            "Hadithi huwa na wahusika, matukio na mafunzo.",
            "people",
          ],
          [
            "Sentensi fupi",
            "Methali na vitendawili ni semi: ni fupi na hubeba maana ya kina.",
            "box",
          ],
          [
            "Kuimba",
            "Nyimbo za kazi, bembea na harusi ni ushairi simulizi.",
            "ear",
          ],
        ],
    {
      aspect: 0.85,
      caption:
        "Mti wa maamuzi wa kutambua tanzu. Anza juu na ufuate majibu ya ndiyo au hapana.",
    },
  );

const tanzuFasihi = makeConcept({
  slug: "k10-tanzu-fasihi-simulizi",
  title: "Tanzu za fasihi simulizi na umuhimu wake",
  summary:
    "Fasihi simulizi ni sanaa ya lugha inayopitishwa kwa mdomo. Ina tanzu kama hadithi, semi, ushairi, maigizo na majigambo.",
  lesson: {
    objectives: [
      "Kueleza fasihi simulizi ni nini",
      "Kutaja na kutofautisha tanzu kuu za fasihi simulizi na kutoa mifano",
      "Kueleza umuhimu wa fasihi simulizi katika jamii",
    ],
    explanation: [
      "Fasihi simulizi ni sanaa ya lugha inayotolewa na kupokelewa kwa mdomo, ikipita kutoka kizazi kimoja hadi kingine. Mtambaji hutumia sauti, ishara za mwili na hadhira kuifanya iwe hai. Tofauti na fasihi andishi, haihitaji kuandikwa, ingawa leo mingi huhifadhiwa kwa maandishi na sauti.",
      "Tanzu kuu ni hadithi, semi, ushairi simulizi, maigizo na majigambo. Hadithi hujumuisha ngano, hekaya, visasili (kueleza asili ya vitu) na historia. Semi hujumuisha methali, vitendawili, nahau, misemo na mafumbo. Ushairi simulizi hujumuisha nyimbo za kazi, bembea, harusi, tohara na tenzi. Maigizo ni kuigiza matukio mbele ya hadhira, na majigambo ni kujisifu kwa mashujaa.",
      "Fasihi simulizi ina sifa kadhaa: hutegemea uwepo wa msimulizi na hadhira, hubadilika kidogo kila inapotolewa, huwa mali ya jamii nzima, na hutumia sauti na ishara. Mfano wa hadithi inayosimuliwa jioni na nyanya kwa wajukuu huonyesha sifa hizi vizuri.",
      "Umuhimu wake ni mkubwa. Huburudisha, huelimisha kwa mafunzo ya maadili, huhifadhi historia na utamaduni, hukuza lugha na ubunifu, huunganisha jamii, hukosoa tabia mbaya kwa njia ya busara na hutoa kazi kwa wasanii. Ndiyo sababu methali na hadithi bado hutumiwa shuleni na majumbani.",
    ],
    keyFacts: [
      {
        title: "Fasihi simulizi",
        statement:
          "Sanaa ya lugha inayopitishwa kwa mdomo kutoka kizazi hadi kizazi.",
      },
      {
        title: "Tanzu kuu",
        statement: "Hadithi, semi, ushairi simulizi, maigizo na majigambo.",
      },
      {
        title: "Semi",
        statement: "Methali, vitendawili, nahau, misemo na mafumbo.",
      },
      {
        title: "Umuhimu",
        statement:
          "Huburudisha, huelimisha, huhifadhi utamaduni na huunganisha jamii.",
      },
    ],
    workedExample: {
      problem:
        "Tambua tanzu ya Mgeni njoo, mwenyeji apone na ueleze umuhimu wake.",
      diagram: mtiWaTanzu(false),
      steps: [
        "Ni sentensi fupi yenye maana ya kina, kwa hiyo si hadithi.",
        "Inaelekeza ukarimu kwa wageni, kwa hiyo ni methali ndani ya semi.",
        "Umuhimu: inafundisha maadili ya ukarimu na kuhifadhi utamaduni wa jamii.",
      ],
      answer: "Ni methali (semi); inafundisha ukarimu na kuhifadhi utamaduni.",
    },
    commonMistakes: [
      "Kudhani fasihi simulizi ni ile iliyoandikwa tu kwenye vitabu",
      "Kuchanganya vitendawili na nyimbo, ilhali vitendawili ni semi",
      "Kuorodhesha tanzu bila kueleza umuhimu wake kwa jamii",
    ],
    realLifeLink:
      "Nyanya anayesimulia hadithi usiku, wimbo wa bembea kwa mtoto na methali zinazotumiwa na wazee kwenye mikutano ni fasihi simulizi inayoishi.",
    diagrams: [
      tanzuJedwali(false),
      mtiWaTanzu(false),
      img(
        LANG_IMG.familyStory,
        "Nyanya akisimulia hadithi kwa familia usiku",
        "Hadithi za jioni huhifadhi maadili na historia ya jamii.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Fasihi simulizi",
      statement:
        "Fasihi simulizi ni sanaa ya lugha inayopitishwa kwa mdomo kutoka kizazi kimoja hadi kingine.",
    },
    {
      kind: "convention",
      title: "Semi",
      statement: "Semi ni methali, vitendawili, nahau, misemo na mafumbo.",
    },
  ],
  questions: [
    vq({
      key: "kis10-tanzu-1",
      difficulty: "foundation",
      prompt: "Fasihi simulizi hupitishwa kwa njia ipi hasa?",
      answer: mcq(
        ["Kwa maandishi", "Kwa mdomo", "Kwa picha tu", "Kwa barua"],
        1,
      ),
      finalAnswer: "Kwa mdomo",
      steps: [
        s(
          "Fasihi simulizi hutolewa na kupokelewa kwa mdomo",
          "Ndiyo maana huitwa simulizi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tanzu-2",
      difficulty: "foundation",
      prompt:
        "Methali na vitendawili ni mifano ya tanzu ipi ya fasihi simulizi?",
      answer: text(["semi", "Semi", "semi."]),
      finalAnswer: "Semi",
      steps: [
        s(
          "Methali na vitendawili ni sentensi fupi zenye maana ya kina",
          "Huhesabiwa kuwa semi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tanzu-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa tanzu gani?",
      diagram: tanzuJedwali(true),
      answer: mcq(["Semi", "Hadithi", "Majigambo", "Maigizo"], 3),
      finalAnswer: "Maigizo",
      steps: [
        s(
          "Maelezo ni kuigiza matukio mbele ya hadhira",
          "Hiyo ni maigizo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tanzu-4",
      difficulty: "standard",
      prompt:
        "Tazama mti wa maamuzi. Mahali palipoandikwa ? panapaswa kuandikwa tanzu gani?",
      diagram: mtiWaTanzu(true),
      answer: mcq(["Semi", "Ushairi simulizi", "Majigambo", "Hadithi"], 3),
      finalAnswer: "Hadithi",
      steps: [
        s(
          "Swali ni Ni masimulizi marefu yenye wahusika na matukio?",
          "Jibu la ndiyo hufikia hadithi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tanzu-5",
      difficulty: "standard",
      prompt: "Soma kipande. Ni tanzu ipi ya fasihi simulizi?",
      diagram: passage(
        "prose",
        [
          "Hapo zamani, sungura mjanja alikutana na fisi mwenye tamaa kando ya mto. Fisi alitaka kumla sungura, lakini sungura akamwambia kuwa nyuma ya mti kuna asali nyingi. Fisi alikimbia kutafuta asali, na sungura akaokoka. Tangu siku hiyo, wanyama wanasema kwamba akili ni bora kuliko nguvu.",
        ],
        { title: "Sungura na fisi" },
      ),
      answer: mcq(["Kitendawili", "Hadithi", "Nahau", "Wimbo wa bembea"], 1),
      finalAnswer: "Hadithi",
      steps: [
        s(
          "Ni masimulizi yenye wahusika, matukio na funzo",
          "Hii ni hadithi (ngano).",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-tanzu-6",
      difficulty: "advanced",
      prompt:
        "Mzee anamsimulia kijana wa miaka kumi na sita hadithi ya kisasili kuhusu chanzo cha Mlima Kenya. Ni umuhimu upi wa fasihi simulizi unaodhihirika kwa njia ya moja kwa moja?",
      answer: mcq(
        [
          "Kuhifadhi historia na utamaduni na kuelimisha jamii",
          "Kuongeza gharama ya elimu",
          "Kubadilisha lugha ya Kiswahili",
          "Kuzuia watu kujifunza",
        ],
        0,
      ),
      finalAnswer: "Kuhifadhi historia na utamaduni na kuelimisha jamii",
      steps: [
        s(
          "Kisasili hueleza asili ya vitu kama mlima",
          "Hii ni tanzu ndani ya hadithi.",
          "M1",
        ),
        s(
          "Kupitisha hadithi kwa kijana huhifadhi historia na utamaduni",
          "Pia huelimisha.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kusikiliza10: StrandSeed = {
  slug: "kusikiliza-na-kuzungumza",
  title: "Kusikiliza na Kuzungumza",
  subStrands: [
    {
      slug: "matamshi-na-mazungumzo",
      title: "Matamshi na mazungumzo",
      description: "Kiimbo na shadda; mazungumzo rasmi na adabu.",
      concepts: [kiimboShadda, mazungumzoRasmi],
    },
    {
      slug: "fasihi-simulizi",
      title: "Fasihi simulizi",
      description:
        "Majadiliano na kutoa hoja; tanzu za fasihi simulizi na umuhimu wake.",
      concepts: [majadiliano, tanzuFasihi],
    },
  ],
};
