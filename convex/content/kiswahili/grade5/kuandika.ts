import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 5, kipengele: Kuandika.
 * Vipengele vidogo: uakifishaji; insha. */

/* ------------------------------------------------------------------ */
/* 1. Koma, alama ya kuuliza na alama ya hisi                          */
/* ------------------------------------------------------------------ */

const alamaJedwali = (swali: boolean) =>
  table(
    ["Alama", "Jina", "Matumizi", "Mfano"],
    [
      [
        ",",
        "Koma",
        "Hutenganisha vitu katika orodha na hupumzisha sauti",
        "Nilinunua mayai, maziwa na mkate.",
      ],
      ["?", "Alama ya kuuliza", "Humalizia swali", "Unaitwa nani?"],
      [
        swali ? "?" : "!",
        "Alama ya hisi",
        "Huonyesha furaha, hofu, mshangao au amri kali",
        "Hongera, umeshinda!",
      ],
      [".", "Kituo", "Humalizia sentensi ya kawaida", "Nilikwenda sokoni."],
    ],
    "Alama za uakifishaji",
  );

const alamaKuandika = makeConcept({
  slug: "k5-koma-hisi",
  title: "Koma, alama ya kuuliza na alama ya hisi",
  summary:
    "Alama za uakifishaji hutusaidia kusoma na kuelewa maandishi. Jifunze koma, alama ya kuuliza na alama ya hisi.",
  lesson: {
    objectives: [
      "Kutumia koma kutenganisha vitu katika orodha",
      "Kutumia alama ya kuuliza na alama ya hisi mahali pake",
      "Kusahihisha sentensi zisizo na uakifishaji sahihi",
    ],
    explanation: [
      "Uakifishaji ni kutumia alama katika maandishi ili msomaji aelewe vizuri. Bila alama, sentensi inaweza kuchanganya. Tumeshajifunza kituo (.) na herufi kubwa. Sasa tunajifunza koma, alama ya kuuliza na alama ya hisi.",
      "Koma (,) hutenganisha vitu katika orodha: Mama alinunua nyanya, vitunguu, sukari na unga. Hatuweki koma kabla ya na ya mwisho. Koma pia hutenganisha jina la mtu tunayemwita: Wanjiru, njoo hapa. Pia hutumika baada ya maneno ya kuanzia kama Kwanza, Pili, Mwishowe.",
      "Alama ya kuuliza (?) huwekwa mwishoni mwa swali: Unaenda wapi, Otieno? Alama ya hisi (!) huonyesha hisia kali kama furaha, hofu, mshangao au amri kali: Karibu sana! Moto! Tulia!",
      "Sentensi moja inaweza kubadilika maana kutokana na alama. “Njoo, Juma.” ni mwito kwa Juma. “Njoo Juma!” inaweza kuwa amri kali. Soma kwa makini na uchague alama inayolingana na hisia au kusudi lako.",
    ],
    keyFacts: [
      {
        title: "Koma (,)",
        statement: "Hutenganisha vitu katika orodha na majina ya wanaoitwa.",
      },
      {
        title: "Alama ya kuuliza (?)",
        statement: "Humalizia sentensi ya swali.",
      },
      {
        title: "Alama ya hisi (!)",
        statement: "Huonyesha furaha, hofu, mshangao au amri kali.",
      },
      { title: "Kituo (.)", statement: "Humalizia sentensi ya kawaida." },
    ],
    workedExample: {
      problem: "Weka alama sahihi: Mama alinunua mayai maziwa na mkate sokoni",
      diagram: alamaJedwali(false),
      steps: [
        "Mayai, maziwa na mkate ni orodha. Weka koma baada ya mayai.",
        "Hatuweki koma kabla ya na ya mwisho.",
        "Sentensi ni ya kawaida, kwa hiyo imalizie kwa kituo.",
      ],
      answer: "Mama alinunua mayai, maziwa na mkate sokoni.",
    },
    commonMistakes: [
      "Kuweka koma kabla ya na ya mwisho katika orodha",
      "Kusahau alama ya kuuliza mwishoni mwa swali",
      "Kutumia alama ya hisi nyingi sana hata mahali pasipohitaji",
    ],
    realLifeLink:
      "Unapoandika ujumbe wa kumwalika rafiki au orodha ya vitu vya kununua, unatumia koma, alama ya kuuliza na alama ya hisi.",
    diagrams: [
      alamaJedwali(false),
      img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi",
        "Orodha ya vitu sokoni hutenganishwa kwa koma.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Koma",
      statement:
        "Koma hutenganisha vitu katika orodha, lakini haiwekwi kabla ya na ya mwisho.",
    },
    {
      kind: "convention",
      title: "Alama za mwisho",
      statement:
        "Swali humalizika kwa ?, hisia kali kwa !, na sentensi ya kawaida kwa kituo.",
    },
  ],
  questions: [
    vq({
      key: "kis5-koma-1",
      difficulty: "foundation",
      prompt: "Ni alama ipi huwekwa mwishoni mwa swali?",
      answer: mcq(
        ["Kituo (.)", "Koma (,)", "Alama ya kuuliza (?)", "Alama ya hisi (!)"],
        2,
      ),
      finalAnswer: "Alama ya kuuliza (?)",
      steps: [
        s("Swali hutaka jibu", "Hulimalizia kwa alama ya kuuliza.", "B1"),
      ],
    }),
    vq({
      key: "kis5-koma-2",
      difficulty: "foundation",
      prompt: "Ni sentensi ipi iko sahihi?",
      answer: mcq(
        [
          "Nilinunua, mayai maziwa na mkate.",
          "Nilinunua mayai, maziwa na mkate.",
          "Nilinunua mayai maziwa, na mkate.",
          "Nilinunua mayai maziwa na, mkate.",
        ],
        1,
      ),
      finalAnswer: "Nilinunua mayai, maziwa na mkate.",
      steps: [
        s(
          "Koma hutenganisha vitu vya orodha",
          "Hakuna koma kabla ya na ya mwisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-koma-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa alama gani ya hisia kali?",
      diagram: alamaJedwali(true),
      answer: mcq(["!", ",", ".", ":"], 0),
      finalAnswer: "!",
      steps: [
        s(
          "Alama ya hisi huonyesha furaha au mshangao",
          "Alama yake ni !",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-koma-4",
      difficulty: "standard",
      prompt:
        "Mtoto anaona nyoka mbele yake na anapiga kelele. Ni sentensi ipi imeandikwa vizuri?",
      answer: mcq(["Nyoka!", "Nyoka?", "Nyoka,", "Nyoka"], 0),
      finalAnswer: "Nyoka!",
      steps: [
        s(
          "Hofu na hatari huonyeshwa kwa alama ya hisi",
          "Hivyo Nyoka! ni sahihi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-koma-5",
      difficulty: "standard",
      prompt:
        "Soma kifungu. Ni sentensi ipi ya kwanza ya kifungu inapaswa kuishia kwa alama ya kuuliza?",
      diagram: passage(
        "dialogue",
        [
          "Mwalimu: Habari za asubuhi",
          "Faraja: Nzuri, mwalimu",
          "Mwalimu: Umeleta vitabu vyako",
        ],
        { title: "Darasani" },
      ),
      answer: mcq(
        [
          "Habari za asubuhi",
          "Nzuri, mwalimu",
          "Umeleta vitabu vyako",
          "Hakuna",
        ],
        2,
      ),
      finalAnswer: "Umeleta vitabu vyako",
      steps: [
        s(
          "Mwalimu anauliza swali la mwisho",
          "Linahitaji alama ya kuuliza: Umeleta vitabu vyako?",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-koma-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi imeandikwa vizuri kabisa?",
      answer: mcq(
        [
          "Wanjiru njoo hapa, tule chakula!",
          "Wanjiru, njoo hapa tule, chakula.",
          "Wanjiru, njoo hapa, tule chakula!",
          "Wanjiru njoo, hapa tule chakula.",
        ],
        2,
      ),
      finalAnswer: "Wanjiru, njoo hapa, tule chakula!",
      steps: [
        s(
          "Jina la anayeitwa hutenganishwa kwa koma",
          "Wanjiru, njoo hapa.",
          "M1",
        ),
        s("Sentensi ya wito huisha kwa alama ya hisi", "Tule chakula!", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Kuandika aya                                                    */
/* ------------------------------------------------------------------ */

const sehemuZaAya = (swali: boolean) =>
  table(
    ["Sehemu ya aya", "Kazi", "Mfano"],
    [
      [
        "Sentensi kuu",
        "Hutaja wazo kuu la aya",
        "Soko la kijijini ni mahali pa shughuli nyingi.",
      ],
      [
        swali ? "?" : "Sentensi za kuunga mkono",
        "Hutoa maelezo na mifano",
        "Wauzaji huuza matunda, mboga na samaki.",
      ],
      [
        "Sentensi ya mwisho",
        "Hufunga aya",
        "Kwa hiyo, soko ni muhimu kwa kijiji.",
      ],
    ],
    "Sehemu za aya",
  );

const hatuaZaAya = flow(
  "Kuandika aya",
  [
    ["Chagua wazo kuu", "Amua unataka kueleza nini kwa ufupi.", "bulb"],
    [
      "Andika sentensi kuu",
      "Anza aya kwa sentensi inayotaja wazo kuu.",
      "check",
    ],
    [
      "Ongeza maelezo",
      "Andika sentensi tatu au nne za kuunga mkono kwa mifano.",
      "layers",
    ],
    [
      "Funga aya",
      "Maliza kwa sentensi ya mwisho inayorudia wazo kuu.",
      "shield",
    ],
    [
      "Soma na usahihishe",
      "Angalia herufi kubwa, vituo, koma na tahajia.",
      "search",
    ],
  ],
  { caption: "Hatua tano za kuandika aya." },
);

const aya = makeConcept({
  slug: "k5-aya",
  title: "Kuandika aya",
  summary:
    "Aya ni kikundi cha sentensi kinachoeleza wazo moja. Jifunze kuandika aya yenye sentensi kuu na maelezo.",
  lesson: {
    objectives: [
      "Kueleza aya ni nini",
      "Kutambua sentensi kuu na sentensi za kuunga mkono",
      "Kuandika aya fupi yenye wazo moja",
    ],
    explanation: [
      "Aya ni kikundi cha sentensi kinachoeleza wazo moja. Kila aya mpya huanza mstari mpya, na neno la kwanza huachwa nafasi kidogo kuanzia ukingoni. Insha nzuri ina aya kadhaa, na kila aya ina wazo lake.",
      "Aya ina sehemu tatu. Sehemu ya kwanza ni sentensi kuu, inayotaja wazo kuu. Sehemu ya pili ni sentensi za kuunga mkono, zinazotoa maelezo na mifano. Sehemu ya tatu ni sentensi ya mwisho, inayofunga aya.",
      "Tazama mfano huu: Soko la kijijini ni mahali pa shughuli nyingi. Wauzaji huuza matunda, mboga na samaki. Wanunuzi hupanga foleni ili wapate bidhaa mpya. Kwa hiyo, soko ni muhimu kwa kijiji. Sentensi ya kwanza ndiyo kuu, na zote zinazofuata zinahusu soko.",
      "Kumbuka kutoleta wazo jipya katikati ya aya. Kama unataka kueleza kuhusu shule, anza aya mpya. Aya moja, wazo moja. Kisha soma ulichoandika na urekebishe makosa.",
    ],
    keyFacts: [
      {
        title: "Aya",
        statement: "Kikundi cha sentensi kinachoeleza wazo moja.",
      },
      { title: "Sentensi kuu", statement: "Hutaja wazo kuu la aya." },
      {
        title: "Sentensi za kuunga mkono",
        statement: "Hutoa maelezo na mifano.",
      },
      {
        title: "Aya mpya",
        statement: "Huanza mstari mpya wakati wazo jipya linapoanza.",
      },
    ],
    workedExample: {
      problem: "Andika aya fupi kuhusu “Shule yetu”.",
      diagram: sehemuZaAya(false),
      steps: [
        "Sentensi kuu: Shule yetu ni nzuri sana.",
        "Maelezo: Ina madarasa safi, uwanja mpana na maktaba ndogo.",
        "Mwisho: Kwa hiyo, napenda kusoma shuleni kwetu.",
      ],
      answer:
        "Shule yetu ni nzuri sana. Ina madarasa safi, uwanja mpana na maktaba ndogo. Kwa hiyo, napenda kusoma shuleni kwetu.",
    },
    commonMistakes: [
      "Kuandika sentensi ambazo hazihusiani na wazo kuu",
      "Kusahau kuanza mstari mpya kwa aya mpya",
      "Kuandika aya yenye sentensi moja tu",
    ],
    realLifeLink:
      "Unapoandika insha darasani au barua kwa rafiki, unatumia aya ili maandishi yako yawe safi na rahisi kusoma.",
    diagrams: [
      hatuaZaAya,
      sehemuZaAya(false),
      img(
        LANG_IMG.library,
        "Maktaba ya shule",
        "Maktaba ni mahali pazuri pa kujifunza kuandika aya.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Aya",
      statement: "Aya ni kikundi cha sentensi kinachoeleza wazo moja.",
    },
    {
      kind: "convention",
      title: "Muundo wa aya",
      statement:
        "Aya ina sentensi kuu, sentensi za kuunga mkono na sentensi ya mwisho.",
    },
  ],
  questions: [
    vq({
      key: "kis5-aya-1",
      difficulty: "foundation",
      prompt: "Aya ni nini?",
      answer: mcq(
        [
          "Neno moja lenye maana",
          "Kikundi cha sentensi kinachoeleza wazo moja",
          "Herufi kubwa",
          "Orodha ya vitu",
        ],
        1,
      ),
      finalAnswer: "Kikundi cha sentensi kinachoeleza wazo moja",
      steps: [
        s(
          "Aya ina sentensi kadhaa zinazohusiana",
          "Zote zinaeleza wazo moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-aya-2",
      difficulty: "foundation",
      prompt: "Sentensi inayotaja wazo kuu la aya huitwa nini?",
      answer: mcq(
        [
          "Sentensi kuu",
          "Sentensi ya mwisho",
          "Sentensi ya swali",
          "Sentensi ya hisi",
        ],
        0,
      ),
      finalAnswer: "Sentensi kuu",
      steps: [s("Wazo kuu hutajwa mwanzoni", "Hii ni sentensi kuu.", "B1")],
    }),
    vq({
      key: "kis5-aya-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: sehemuZaAya(true),
      answer: mcq(
        [
          "Kichwa cha insha",
          "Sentensi za kuunga mkono",
          "Anwani ya barua",
          "Sahihi",
        ],
        1,
      ),
      finalAnswer: "Sentensi za kuunga mkono",
      steps: [
        s("Sehemu ya kati hutoa maelezo", "Ni sentensi za kuunga mkono.", "B1"),
      ],
    }),
    vq({
      key: "kis5-aya-4",
      difficulty: "standard",
      prompt: "Soma aya. Sentensi kuu ni ipi?",
      diagram: passage(
        "prose",
        [
          "Mama yangu ni mpishi mzuri. Hupika ugali, sukuma wiki na samaki kila jioni. Majirani wanapenda chakula chake. Kwa hiyo, nyumbani kwetu kuna furaha.",
        ],
        { title: "Mama yangu" },
      ),
      answer: mcq(
        [
          "Mama yangu ni mpishi mzuri.",
          "Hupika ugali, sukuma wiki na samaki kila jioni.",
          "Majirani wanapenda chakula chake.",
          "Kwa hiyo, nyumbani kwetu kuna furaha.",
        ],
        0,
      ),
      finalAnswer: "Mama yangu ni mpishi mzuri.",
      steps: [
        s(
          "Sentensi ya kwanza hutaja wazo kuu",
          "Sentensi nyingine zinaeleza zaidi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-aya-5",
      difficulty: "standard",
      prompt: "Sentensi ipi haifai katika aya kuhusu “Soko la kijijini”?",
      answer: mcq(
        [
          "Wauzaji huuza matunda na mboga.",
          "Wanunuzi hupanga foleni.",
          "Mpira wa miguu huchezwa uwanjani.",
          "Soko hufunguliwa asubuhi.",
        ],
        2,
      ),
      finalAnswer: "Mpira wa miguu huchezwa uwanjani.",
      steps: [
        s(
          "Mpira wa miguu hauhusiani na soko",
          "Sentensi zote za aya zinapaswa kuhusu wazo moja.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-aya-6",
      difficulty: "advanced",
      prompt:
        "Maneno kwenye mchoro yakipangwa vizuri hutengeneza sentensi ya mwisho ya aya. Mpangilio upi ni sahihi?",
      diagram: sentenceSim(["Kwa", "hiyo,", "shule", "yetu", "ni", "bora."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Shule kwa hiyo, yetu ni bora.",
          "Kwa hiyo, shule yetu ni bora.",
          "Bora kwa hiyo, shule yetu ni.",
          "Yetu shule kwa hiyo, ni bora.",
        ],
        1,
      ),
      finalAnswer: "Kwa hiyo, shule yetu ni bora.",
      steps: [
        s(
          "Sentensi ya mwisho huanza na kiunganishi cha hitimisho",
          "Kwa hiyo, …",
          "M1",
        ),
        s("Kiima kinafuata, kisha kiarifu", "Shule yetu ni bora.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Barua ya kirafiki                                               */
/* ------------------------------------------------------------------ */

const barua = [
  "S.L.P. 45,",
  "Kisumu.",
  "12 Machi 2026",
  "",
  "Mpendwa Achieng,",
  "Hujambo? Mimi ni mzima. Natumaini nawe u mzima. Shule imefunguliwa na nimeanza darasa la tano.",
  "Wiki iliyopita tulitembelea Ziwa Victoria. Nilifurahi sana kuona boti na wavuvi. Tafadhali niandikie ukija likizo.",
  "",
  "Wako akupendaye,",
  "Otieno",
].join("\n");

const baruaLines = barua.split("\n");

const mpangilioBarua = (swali: boolean) =>
  table(
    ["Sehemu", "Maelezo", "Mfano"],
    [
      ["Anwani ya mwandishi", "Upande wa kulia juu", "S.L.P. 45, Kisumu."],
      ["Tarehe", "Chini ya anwani", "12 Machi 2026"],
      ["Salamu ya mwanzo", "Upande wa kushoto", "Mpendwa Achieng,"],
      ["Utangulizi", "Salamu na hali", "Hujambo? Mimi ni mzima."],
      ["Mwili", "Habari kuu", "Wiki iliyopita tulitembelea Ziwa Victoria."],
      [
        swali ? "?" : "Hitimisho",
        "Maneno ya kufunga na jina",
        "Wako akupendaye, Otieno",
      ],
    ],
    "Sehemu za barua ya kirafiki",
  );

const baruaKirafiki = makeConcept({
  slug: "k5-barua-kirafiki",
  title: "Barua ya kirafiki",
  summary:
    "Barua ya kirafiki huandikwa kwa rafiki au jamaa. Jifunze mpangilio wake: anwani, tarehe, salamu, mwili na hitimisho.",
  lesson: {
    objectives: [
      "Kutaja sehemu za barua ya kirafiki",
      "Kupanga sehemu hizo mahali pake",
      "Kuandika barua fupi ya kirafiki kwa rafiki au jamaa",
    ],
    explanation: [
      "Barua ya kirafiki ni barua tunayomwandikia rafiki, ndugu au jamaa. Lugha yake ni nyepesi na ya kirafiki. Tunasimulia habari zetu, tunauliza habari za mwingine na tunamsalimu.",
      "Barua ya kirafiki ina sehemu sita. Kwanza ni anwani ya mwandishi, upande wa kulia juu. Pili ni tarehe, chini ya anwani. Tatu ni salamu ya mwanzo, upande wa kushoto, kama Mpendwa Achieng. Nne ni utangulizi, ambapo tunamsalimu mpokeaji. Tano ni mwili wa barua, wenye habari kuu. Sita ni hitimisho, ambapo tunafunga na kuandika jina letu.",
      "Soma barua ya mfano hapa chini. Otieno anamwandikia rafiki yake Achieng. Anaanza kwa kusalimu, anasimulia safari ya Ziwa Victoria na anafunga kwa maneno ya kirafiki. Angalia anavyotumia herufi kubwa, koma na alama ya kuuliza.",
      "Mwishoni tunaandika maneno ya kufunga kama Wako akupendaye, Rafiki yako au Wako mwaminifu, kisha jina letu. Usisahau kusoma barua yako kabla ya kuituma ili kurekebisha makosa.",
    ],
    keyFacts: [
      {
        title: "Anwani na tarehe",
        statement: "Huandikwa upande wa kulia juu ya barua.",
      },
      {
        title: "Salamu ya mwanzo",
        statement: "Huandikwa upande wa kushoto: Mpendwa Achieng,",
      },
      {
        title: "Mwili",
        statement: "Una habari kuu za barua, zikigawanywa katika aya.",
      },
      {
        title: "Hitimisho",
        statement:
          "Maneno ya kufunga na jina la mwandishi: Wako akupendaye, Otieno.",
      },
    ],
    workedExample: {
      problem:
        "Andika salamu ya mwanzo na hitimisho la barua kwa rafiki yako Wanjiru.",
      diagram: passage("letter", baruaLines, {
        title: "Barua ya Otieno kwa Achieng",
      }),
      steps: [
        "Salamu ya mwanzo huandikwa upande wa kushoto na koma mwishoni: Mpendwa Wanjiru,",
        "Hitimisho linaandikwa mwishoni: Wako akupendaye, kisha jina lako.",
      ],
      answer: "Mpendwa Wanjiru, … Wako akupendaye, (jina lako)",
    },
    commonMistakes: [
      "Kusahau anwani na tarehe juu ya barua",
      "Kuandika salamu ya mwanzo upande wa kulia badala ya kushoto",
      "Kutosalimu mpokeaji wala kumwuliza habari zake",
    ],
    realLifeLink:
      "Unapomwandikia bibi, shangazi au rafiki aliye mbali kuhusu likizo yako, unaandika barua ya kirafiki.",
    diagrams: [
      mpangilioBarua(false),
      passage("letter", baruaLines, { title: "Barua ya kirafiki" }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Muundo wa barua",
      statement:
        "Barua ya kirafiki ina anwani, tarehe, salamu, utangulizi, mwili na hitimisho.",
    },
    {
      kind: "convention",
      title: "Lugha",
      statement:
        "Lugha ya barua ya kirafiki ni nyepesi, ya heshima na ya kirafiki.",
    },
  ],
  questions: [
    vq({
      key: "kis5-barua-1",
      difficulty: "foundation",
      prompt: "Barua ya kirafiki huandikiwa nani?",
      answer: mcq(
        ["Mkurugenzi wa kampuni", "Rafiki au jamaa", "Waziri", "Gazeti"],
        1,
      ),
      finalAnswer: "Rafiki au jamaa",
      steps: [
        s(
          "Barua ya kirafiki ni ya watu wa karibu",
          "Huandikiwa rafiki, ndugu au jamaa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-barua-2",
      difficulty: "foundation",
      prompt: "Anwani ya mwandishi huandikwa wapi katika barua ya kirafiki?",
      answer: mcq(
        [
          "Upande wa kulia juu",
          "Upande wa kushoto chini",
          "Katikati mwishoni",
          "Hakuna anwani",
        ],
        0,
      ),
      finalAnswer: "Upande wa kulia juu",
      steps: [s("Anwani huanza juu", "Huandikwa upande wa kulia juu.", "B1")],
    }),
    vq({
      key: "kis5-barua-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sehemu gani ya barua?",
      diagram: mpangilioBarua(true),
      answer: mcq(["Utangulizi", "Anwani", "Hitimisho", "Tarehe"], 2),
      finalAnswer: "Hitimisho",
      steps: [
        s(
          "Sehemu ya mwisho ina maneno ya kufunga na jina",
          "Hii ni hitimisho.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-barua-4",
      difficulty: "standard",
      prompt: "Soma barua. Otieno anafunga barua kwa maneno gani?",
      diagram: passage("letter", baruaLines, { title: "Barua ya Otieno" }),
      answer: mcq(
        [
          "Mpendwa Achieng",
          "Wako akupendaye",
          "Hujambo",
          "Tafadhali niandikie",
        ],
        1,
      ),
      finalAnswer: "Wako akupendaye",
      steps: [
        s(
          "Maneno ya kufunga yako kabla ya jina la mwandishi",
          "Otieno anaandika Wako akupendaye.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-barua-5",
      difficulty: "standard",
      prompt:
        "Ni salamu ipi ya mwanzo ni sahihi kwa barua ya kirafiki kwa rafiki yako Juma?",
      answer: mcq(
        [
          "Mheshimiwa Juma,",
          "Mpendwa Juma,",
          "Kwa Mkurugenzi,",
          "Wako mwaminifu,",
        ],
        1,
      ),
      finalAnswer: "Mpendwa Juma,",
      steps: [
        s(
          "Barua ya kirafiki hutumia lugha ya kirafiki",
          "Mpendwa Juma, ni salamu inayofaa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-barua-6",
      difficulty: "advanced",
      prompt:
        "Panga sehemu za barua kwa mpangilio sahihi: (1) mwili (2) anwani na tarehe (3) hitimisho (4) salamu ya mwanzo (5) utangulizi.",
      answer: mcq(
        ["2, 4, 5, 1, 3", "4, 2, 5, 1, 3", "2, 5, 4, 1, 3", "1, 2, 3, 4, 5"],
        0,
      ),
      finalAnswer: "2, 4, 5, 1, 3",
      steps: [
        s(
          "Anwani na tarehe huanza, kisha salamu ya mwanzo",
          "Hii ni 2 kisha 4.",
          "M1",
        ),
        s("Utangulizi, mwili, kisha hitimisho", "Hii ni 5, 1, 3.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Insha ya masimulizi                                             */
/* ------------------------------------------------------------------ */

const hadithi = [
  "Asubuhi moja, Neema na kaka yake Kamau walikwenda kisimani kuteka maji.",
  "Walipofika, waliona kuwa ndoo ya Bibi Mwanaisha imekwama kisimani.",
  "Kamau alimshika kamba na Neema alivuta ndoo kwa nguvu. Hatimaye ndoo ilitoka.",
  "Bibi Mwanaisha alifurahi sana na kuwashukuru. Neema na Kamau walirudi nyumbani wakiwa na furaha.",
];

const mwanzoKatiMwisho = (swali: boolean) =>
  table(
    ["Sehemu", "Kazi", "Mfano katika hadithi"],
    [
      [
        "Mwanzo",
        "Hutambulisha wahusika, mahali na wakati",
        "Neema na Kamau walikwenda kisimani asubuhi.",
      ],
      [
        "Kati",
        "Hueleza tatizo na jinsi lilivyotatuliwa",
        "Ndoo ya Bibi Mwanaisha ilikwama; walivuta kwa nguvu.",
      ],
      [
        swali ? "?" : "Mwisho",
        "Hueleza matokeo na funzo",
        "Bibi aliwashukuru na wote walifurahi.",
      ],
    ],
    "Muundo wa insha ya masimulizi",
  );

const hatuaMasimulizi = flow(
  "Kuandika insha ya masimulizi",
  [
    ["Fikiria hadithi", "Chagua wahusika, mahali na tatizo.", "bulb"],
    ["Andika mwanzo", "Tambulisha wahusika, mahali na wakati.", "people"],
    ["Andika kati", "Eleza tatizo na jinsi lilivyotatuliwa.", "cog"],
    ["Andika mwisho", "Eleza matokeo na funzo la hadithi.", "check"],
    ["Soma na urekebishe", "Angalia herufi kubwa, vituo na koma.", "search"],
  ],
  { caption: "Hatua tano za kuandika hadithi." },
);

const masimulizi = makeConcept({
  slug: "k5-masimulizi",
  title: "Insha ya masimulizi: mwanzo, kati na mwisho",
  summary:
    "Insha ya masimulizi husimulia tukio au hadithi. Jifunze kuipanga katika mwanzo, kati na mwisho.",
  lesson: {
    objectives: [
      "Kueleza insha ya masimulizi ni nini",
      "Kutambua mwanzo, kati na mwisho wa hadithi",
      "Kuandika insha fupi ya masimulizi yenye muundo sahihi",
    ],
    explanation: [
      "Insha ya masimulizi ni insha inayosimulia tukio au hadithi. Tunatumia wakati uliopita kwa sababu tukio limeshatokea: “Neema alikwenda kisimani”. Insha hii ina wahusika, mahali na tatizo ambalo hutatuliwa mwishoni.",
      "Insha nzuri ya masimulizi ina sehemu tatu. Mwanzo hutambulisha wahusika, mahali na wakati. Kati hueleza tatizo lililotokea na jinsi wahusika walivyojaribu kulitatua. Mwisho hueleza matokeo na mara nyingi funzo la hadithi.",
      "Soma hadithi fupi hapa chini kuhusu Neema na Kamau. Mwanzo ni aya ya kwanza, kati ni aya za pili na tatu, na mwisho ni aya ya mwisho. Kila aya ina wazo lake. Pia angalia viunganishi kama walipofika na hatimaye vinavyounganisha matukio.",
      "Unapoandika, anza kwa kuchagua wahusika wa Kenya na mahali unapopajua, kama kijiji chako, soko au shule. Tumia maneno ya kuunganisha matukio: kwanza, kisha, baadaye na hatimaye. Maliza kwa funzo, kama “Msaada kwa mwenzako una thamani”.",
    ],
    keyFacts: [
      {
        title: "Mwanzo",
        statement: "Hutambulisha wahusika, mahali na wakati.",
      },
      { title: "Kati", statement: "Hueleza tatizo na jinsi lilivyotatuliwa." },
      { title: "Mwisho", statement: "Hueleza matokeo na funzo." },
      {
        title: "Wakati",
        statement: "Insha ya masimulizi hutumia wakati uliopita (-li-).",
      },
    ],
    workedExample: {
      problem: "Tambua mwanzo, kati na mwisho wa hadithi ya Neema na Kamau.",
      diagram: passage("prose", hadithi, { title: "Kisimani" }),
      steps: [
        "Mwanzo: Neema na Kamau wanakwenda kisimani asubuhi.",
        "Kati: Ndoo ya Bibi Mwanaisha inakwama na wanaivuta kwa nguvu.",
        "Mwisho: Bibi anawashukuru na watoto wanarudi nyumbani na furaha.",
      ],
      answer:
        "Mwanzo: wahusika na mahali; kati: ndoo kukwama na kuvutwa; mwisho: shukrani na furaha.",
    },
    commonMistakes: [
      "Kuruka mwanzo na kuanza moja kwa moja na tatizo",
      "Kuandika hadithi bila mwisho au funzo",
      "Kuchanganya wakati, kwa mfano “Neema alikwenda na anavuta ndoo”",
    ],
    realLifeLink:
      "Unaporudi nyumbani na kumsimulia mama kilichotokea shuleni, unasimulia hadithi yenye mwanzo, kati na mwisho.",
    diagrams: [
      hatuaMasimulizi,
      mwanzoKatiMwisho(false),
      img(
        LANG_IMG.familyStory,
        "Bibi akisimulia hadithi usiku",
        "Hadithi nzuri ina mwanzo, kati na mwisho.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Insha ya masimulizi",
      statement:
        "Insha ya masimulizi husimulia tukio au hadithi kwa mpangilio wa matukio.",
    },
    {
      kind: "convention",
      title: "Muundo",
      statement:
        "Insha ya masimulizi ina mwanzo, kati na mwisho, na hutumia wakati uliopita.",
    },
  ],
  questions: [
    vq({
      key: "kis5-masimulizi-1",
      difficulty: "foundation",
      prompt: "Insha ya masimulizi hufanya nini?",
      answer: mcq(
        [
          "Hutoa maelekezo ya mapishi",
          "Husimulia tukio au hadithi",
          "Hutangaza bidhaa",
          "Huorodhesha vitu",
        ],
        1,
      ),
      finalAnswer: "Husimulia tukio au hadithi",
      steps: [
        s(
          "Masimulizi ni kusimulia",
          "Insha hii husimulia tukio au hadithi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-masimulizi-2",
      difficulty: "foundation",
      prompt: "Mwanzo wa hadithi hutambulisha nini?",
      answer: mcq(
        [
          "Wahusika, mahali na wakati",
          "Funzo la hadithi pekee",
          "Shukrani",
          "Orodha ya vitu",
        ],
        0,
      ),
      finalAnswer: "Wahusika, mahali na wakati",
      steps: [s("Mwanzo huweka mazingira", "Husema nani, wapi na lini.", "B1")],
    }),
    vq({
      key: "kis5-masimulizi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sehemu gani?",
      diagram: mwanzoKatiMwisho(true),
      answer: mcq(["Mwanzo", "Kati", "Kichwa", "Mwisho"], 3),
      finalAnswer: "Mwisho",
      steps: [
        s("Sehemu inaeleza matokeo na funzo", "Hii ni sehemu ya mwisho.", "B1"),
      ],
    }),
    vq({
      key: "kis5-masimulizi-4",
      difficulty: "standard",
      prompt: "Soma hadithi. Tatizo la hadithi ni lipi?",
      diagram: passage("prose", hadithi, { title: "Kisimani" }),
      answer: mcq(
        [
          "Mvua ilinyesha",
          "Ndoo ya Bibi Mwanaisha ilikwama kisimani",
          "Kamau alipotea",
          "Neema alikuwa mgonjwa",
        ],
        1,
      ),
      finalAnswer: "Ndoo ya Bibi Mwanaisha ilikwama kisimani",
      steps: [
        s(
          "Tatizo hutokea katikati ya hadithi",
          "Ndoo ilikwama kisimani.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-masimulizi-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi inafaa kuwa mwanzo wa insha ya masimulizi?",
      answer: mcq(
        [
          "Kwa hiyo, tulirudi nyumbani.",
          "Siku ya Jumamosi, Achieng na Otieno walikwenda sokoni Kisumu.",
          "Funzo ni kuwa mkarimu.",
          "Hatimaye ndoo ilitoka.",
        ],
        1,
      ),
      finalAnswer:
        "Siku ya Jumamosi, Achieng na Otieno walikwenda sokoni Kisumu.",
      steps: [
        s(
          "Mwanzo hutaja wahusika, mahali na wakati",
          "Achieng na Otieno, Kisumu, Jumamosi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis5-masimulizi-6",
      difficulty: "advanced",
      prompt:
        "Panga matukio ya hadithi kwa mpangilio sahihi: (1) Bibi alishukuru (2) Watoto walikwenda kisimani (3) Ndoo ilikwama (4) Walivuta ndoo na ikatoka.",
      answer: mcq(["2, 3, 4, 1", "3, 2, 4, 1", "2, 4, 3, 1", "1, 2, 3, 4"], 0),
      finalAnswer: "2, 3, 4, 1",
      steps: [
        s("Mwanzo ni kwenda kisimani, kisha tatizo", "Hii ni 2 kisha 3.", "M1"),
        s("Suluhisho kisha shukrani", "Hii ni 4 kisha 1.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const kuandika5: StrandSeed = {
  slug: "kuandika",
  title: "Kuandika",
  subStrands: [
    {
      slug: "uakifishaji",
      title: "Uakifishaji",
      description: "Koma, alama ya kuuliza, alama ya hisi na kuandika aya.",
      concepts: [alamaKuandika, aya],
    },
    {
      slug: "insha",
      title: "Insha",
      description: "Barua ya kirafiki na insha ya masimulizi.",
      concepts: [baruaKirafiki, masimulizi],
    },
  ],
};
