import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  img,
  kauliSim,
  makeConcept,
  mcq,
  net,
  ngeliSim,
  passage,
  s,
  sentenceSim,
  table,
  vq,
  flow,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 7, kipengele: Sarufi.
 * Vipengele vidogo: nomino; ngeli na vitenzi; sentensi. */

/* ------------------------------------------------------------------ */
/* 1. Aina za nomino                                                  */
/* ------------------------------------------------------------------ */

const ainaZaNominoJedwali = (swali: boolean) =>
  table(
    ["Aina ya nomino", "Maana", "Mifano"],
    [
      [
        "Nomino za pekee",
        "Majina ya kipekee ya watu, mahali au vitu",
        "Wanjiru, Kisumu, Mlima Kenya, Mto Tana",
      ],
      [
        "Nomino za kawaida",
        "Majina ya jumla ya watu, wanyama, mahali au vitu",
        "mwalimu, kiti, ng'ombe, mto",
      ],
      [
        "Nomino za makundi",
        "Majina ya kundi la watu, wanyama au vitu",
        swali ? "jeshi, timu, kikosi" : "jeshi, timu, kikosi, bunge",
      ],
      [
        "Nomino dhahania",
        "Majina ya mambo yasiyoshikika wala kuonekana, ila yanahisiwa",
        "upendo, furaha, hekima, amani",
      ],
      [
        "Nomino za kitenzi jina",
        "Vitenzi vyenye ku- vinavyotumika kama nomino",
        "kusoma, kuimba, kulima",
      ],
      [
        "Nomino za wingi",
        "Majina ya vitu visivyohesabika kimoja kimoja",
        "maji, mafuta, maziwa, mchanga",
      ],
    ].map((r, i) => (swali && i === 2 ? ["?", r[1], r[2]] : r)),
    "Aina za nomino",
  );

const ainaZaNomino = makeConcept({
  slug: "k7-aina-za-nomino",
  title: "Aina za nomino",
  summary:
    "Nomino ni neno linalotaja mtu, mnyama, kitu, mahali au wazo. Jifunze aina zake kuu na jinsi ya kuzitambua.",
  lesson: {
    objectives: [
      "Kueleza nomino ni nini",
      "Kutaja aina kuu za nomino na kutoa mifano",
      "Kutambua aina ya nomino katika sentensi na vifungu",
    ],
    explanation: [
      "Nomino ni neno linalotaja mtu, mnyama, kitu, mahali au wazo. Katika sentensi “Wanjiru alinunua mkoba sokoni”, maneno Wanjiru, mkoba na sokoni ni nomino. Kila sentensi karibu zote huwa na nomino moja au zaidi.",
      "Nomino za pekee hutaja jina maalum la mtu, mahali au kitu kimoja, kwa mfano Achieng, Nakuru, Mlima Kenya na Ziwa Victoria. Huandikwa kwa herufi kubwa mwanzoni. Nomino za kawaida hutaja kundi zima la vitu vya aina moja, kwa mfano mwalimu, mji, mlima na ziwa.",
      "Nomino za makundi hutaja kundi la watu, wanyama au vitu vinavyochukuliwa kama kitu kimoja, kwa mfano timu, jeshi, kikosi na bunge. Nomino dhahania hutaja mambo ambayo hatuwezi kuyaona wala kuyashika, kama upendo, amani, ujasiri na furaha.",
      "Nomino za kitenzi jina hutokana na vitenzi vyenye ku-, kwa mfano “Kusoma kunaongeza maarifa”. Nomino za wingi, kama maji, mafuta na maziwa, hutaja vitu visivyohesabika kimoja kimoja. Ukijua aina ya nomino, ni rahisi kuchagua ngeli na viambishi vinavyoipatana nayo.",
    ],
    keyFacts: [
      {
        title: "Nomino",
        statement: "Neno linalotaja mtu, mnyama, kitu, mahali au wazo.",
      },
      {
        title: "Nomino ya pekee",
        statement:
          "Hutaja jina maalum na huanza kwa herufi kubwa: Mombasa, Otieno.",
      },
      {
        title: "Nomino dhahania",
        statement:
          "Hutaja jambo lisiloonekana wala kushikika: upendo, amani, hekima.",
      },
      {
        title: "Nomino ya kitenzi jina",
        statement: "Hutokana na kitenzi chenye ku-: kuimba, kulima.",
      },
    ],
    workedExample: {
      problem:
        "Tambua aina za nomino timu, Kisumu na ushujaa katika sentensi: “Timu ya Kisumu ilionyesha ushujaa.”",
      diagram: ainaZaNominoJedwali(false),
      steps: [
        "Timu ni kundi la wachezaji wanaochukuliwa kama kitu kimoja, kwa hiyo ni nomino ya makundi.",
        "Ushujaa ni tabia tunayoihisi, hatuwezi kuiona wala kuishika, kwa hiyo ni nomino dhahania.",
        "Kisumu ni jina maalum la mji, kwa hiyo ni nomino ya pekee.",
      ],
      answer:
        "Timu: nomino ya makundi; ushujaa: nomino dhahania; Kisumu: nomino ya pekee.",
    },
    commonMistakes: [
      "Kuandika nomino za pekee kwa herufi ndogo mwanzoni, kwa mfano “nairobi”",
      "Kuchanganya nomino dhahania na nomino za kawaida, kwa mfano kudhani “upendo” ni kitu kinachoshikika",
      "Kusahau kwamba kitenzi jina kama “kusoma” kinaweza kuwa kiima cha sentensi",
    ],
    realLifeLink:
      "Unapoandika anwani ya barua, unatumia nomino za pekee. Unapozungumza kuhusu amani na upendo nyumbani, unatumia nomino dhahania.",
    diagrams: [
      ainaZaNominoJedwali(false),
      img(
        LANG_IMG.market,
        "Soko lenye shughuli nyingi nchini Kenya",
        "Sokoni tunaona nomino nyingi: wauzaji, matunda, vikapu na mizani.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nomino",
      statement: "Nomino ni neno linalotaja mtu, mnyama, kitu, mahali au wazo.",
    },
    {
      kind: "convention",
      title: "Nomino za pekee",
      statement: "Nomino za pekee huandikwa kwa herufi kubwa mwanzoni.",
    },
  ],
  questions: [
    vq({
      key: "kis7-nomino-1",
      difficulty: "foundation",
      prompt: "Ni neno lipi kati ya haya ni nomino ya pekee?",
      answer: mcq(["mji", "Nairobi", "shule", "mwalimu"], 1),
      finalAnswer: "Nairobi",
      steps: [
        s(
          "Nairobi ni jina maalum la mji mmoja",
          "Nomino za pekee hutaja jina maalum na huanza kwa herufi kubwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nomino-2",
      difficulty: "foundation",
      prompt:
        "Katika sentensi “Upendo wa mama ni mkubwa”, ni neno lipi ni nomino dhahania?",
      answer: mcq(["mama", "mkubwa", "upendo", "wa"], 2),
      finalAnswer: "upendo",
      steps: [
        s(
          "Upendo ni jambo linalohisiwa tu",
          "Hatuwezi kuona wala kushika upendo, kwa hiyo ni nomino dhahania.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nomino-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa aina gani ya nomino?",
      diagram: ainaZaNominoJedwali(true),
      answer: mcq(
        [
          "Nomino za pekee",
          "Nomino dhahania",
          "Nomino za makundi",
          "Nomino za wingi",
        ],
        2,
      ),
      finalAnswer: "Nomino za makundi",
      steps: [
        s(
          "Jeshi, timu na kikosi ni makundi ya watu",
          "Majina ya kundi linalochukuliwa kama kitu kimoja ni nomino za makundi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nomino-4",
      difficulty: "standard",
      prompt: "Soma kifungu. Ni neno lipi ni nomino ya kitenzi jina?",
      diagram: passage(
        "prose",
        [
          "Mwalimu Achieng alisafiri hadi Kisumu pamoja na timu ya wanafunzi. Walifurahi sana kuona maji ya Ziwa Victoria. [Kusafiri] kulikuwa na raha tele.",
        ],
        { title: "Safari ya Kisumu" },
      ),
      answer: mcq(["Walifurahi", "Kusafiri", "alisafiri", "pamoja"], 1),
      finalAnswer: "Kusafiri",
      steps: [
        s(
          "Kusafiri limetokana na kitenzi safiri na lina ku-",
          "Linatumika kama nomino na ni kiima cha sentensi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nomino-5",
      difficulty: "standard",
      prompt: "Ni orodha ipi ina nomino za pekee tu?",
      diagram: ainaZaNominoJedwali(false),
      answer: mcq(
        [
          "Wanjiru, Mombasa, Mto Nzoia",
          "mwalimu, mji, mto",
          "furaha, amani, upendo",
          "kundi, jeshi, timu",
        ],
        0,
      ),
      finalAnswer: "Wanjiru, Mombasa, Mto Nzoia",
      steps: [
        s(
          "Wanjiru, Mombasa na Mto Nzoia ni majina maalum",
          "Kila moja inataja mtu au mahali kimoja maalum.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nomino-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi ina nomino ya makundi na nomino dhahania?",
      answer: mcq(
        [
          "Timu yetu ilionyesha ushujaa mkubwa.",
          "Juma alinunua kitabu kipya.",
          "Kisumu ni mji mzuri.",
          "Kuimba kunapendeza.",
        ],
        0,
      ),
      finalAnswer: "Timu yetu ilionyesha ushujaa mkubwa.",
      steps: [
        s(
          "Timu ni nomino ya makundi",
          "Ni kundi la wachezaji linalochukuliwa kama kitu kimoja.",
          "M1",
        ),
        s("Ushujaa ni nomino dhahania", "Ni tabia isiyoshikika.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Ukubwa na udogo wa nomino                                       */
/* ------------------------------------------------------------------ */

const ukubwaUdogoJedwali = (swali: boolean) =>
  table(
    ["Hali ya kawaida", "Udogo (KI-VI)", "Ukubwa (LI-YA)"],
    [
      ["nyumba", "kijumba", "jumba"],
      ["mti", "kijiti", "jiti"],
      ["mbwa", swali ? "?" : "kibwa", "jibwa"],
      ["mji", "kijiji", "jiji"],
    ],
    "Ukubwa na udogo wa nomino",
  );

const ukubwaUdogo = makeConcept({
  slug: "k7-ukubwa-na-udogo-wa-nomino",
  title: "Ukubwa na udogo wa nomino",
  summary:
    "Nomino hubadilishwa ili kuonyesha kitu ni kidogo au kikubwa. Jifunze kanuni za udogo na ukubwa.",
  lesson: {
    objectives: [
      "Kueleza maana ya ukubwa na udogo wa nomino",
      "Kuunda nomino za udogo na za ukubwa kutoka nomino za kawaida",
      "Kutumia nomino hizo katika sentensi zenye upatanisho sahihi",
    ],
    explanation: [
      "Mara nyingine tunataka kuonyesha kwamba kitu ni kidogo sana au ni kikubwa kupita kawaida. Kwa kufanya hivyo tunabadilisha umbo la nomino. Kwa mfano, nyumba ndogo ni kijumba na nyumba kubwa sana ni jumba.",
      "Udogo huundwa kwa kutumia viambishi ki- (umoja) na vi- (wingi). Nomino za udogo ziko katika ngeli ya KI-VI: kijumba, vijumba; kijiti, vijiti; kijiji, vijiji. Mara nyingi tunaongeza -ji- katikati, kama kijiti kutoka mti.",
      "Ukubwa huundwa kwa kutumia viambishi ji- au kuacha kiambishi cha awali, na wingi huwa ma-. Nomino za ukubwa ziko katika ngeli ya LI-YA: jumba, majumba; jiji, majiji; jibwa, majibwa. Kwa hiyo mji mkubwa kupita kawaida huitwa jiji, kama Nairobi na Mombasa.",
      "Upatanisho wa kisarufi hufuata ngeli mpya ya nomino. Husema “Kijiji chetu kidogo kina shule moja” kwa sababu kijiji kiko katika KI-VI. Husema pia “Jumba kubwa limejengwa Nairobi” kwa sababu jumba liko katika LI-YA.",
    ],
    keyFacts: [
      {
        title: "Udogo",
        statement: "Hutumia ki- (umoja) na vi- (wingi), ngeli ya KI-VI.",
      },
      {
        title: "Ukubwa",
        statement:
          "Hutumia ji- au hakuna kiambishi, wingi ma-, ngeli ya LI-YA.",
      },
      {
        title: "Mifano",
        statement:
          "mji: kijiji (udogo), jiji (ukubwa); nyumba: kijumba, jumba.",
      },
    ],
    workedExample: {
      problem: "Andika udogo na ukubwa wa nomino “mti”.",
      diagram: ngeliSim("KI-VI", "umoja", {
        nouns: { umoja: "kijiti", wingi: "vijiti" },
      }),
      steps: [
        "Udogo hutumia ki- na mara nyingi -ji-: mti huwa kijiti (wingi: vijiti).",
        "Ukubwa hutumia ji-: mti huwa jiti (wingi: majiti).",
      ],
      answer: "Udogo: kijiti; ukubwa: jiti.",
    },
    commonMistakes: [
      "Kutumia upatanisho wa nomino ya awali, kwa mfano kusema “kijiji yetu” badala ya “kijiji chetu”",
      "Kuchanganya ngeli: udogo ni KI-VI na ukubwa ni LI-YA",
      "Kusahau wingi wa ukubwa kuwa ma-, kwa mfano “majumba” si “vijumba”",
    ],
    realLifeLink:
      "Tunasema “kijiji” kwa makazi madogo mashambani na “jiji” kwa Nairobi au Mombasa, na tunahitaji maneno sahihi katika insha na mazungumzo.",
    diagrams: [
      ukubwaUdogoJedwali(false),
      ngeliSim("LI-YA", "umoja", {
        nouns: { umoja: "jumba", wingi: "majumba" },
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Udogo",
      statement:
        "Nomino za udogo huanza na ki- (umoja) na vi- (wingi) na ziko katika ngeli ya KI-VI.",
    },
    {
      kind: "convention",
      title: "Ukubwa",
      statement:
        "Nomino za ukubwa huanza na ji- (umoja) na ma- (wingi) na ziko katika ngeli ya LI-YA.",
    },
  ],
  questions: [
    vq({
      key: "kis7-ukubwa-1",
      difficulty: "foundation",
      prompt: "Udogo wa nomino “nyumba” ni upi?",
      answer: mcq(["jumba", "kijumba", "majumba", "nyumbani"], 1),
      finalAnswer: "kijumba",
      steps: [s("Udogo hutumia ki-", "Nyumba huwa kijumba.", "B1")],
    }),
    vq({
      key: "kis7-ukubwa-2",
      difficulty: "foundation",
      prompt: "Ukubwa wa nomino “mji” ni upi?",
      answer: mcq(["kijiji", "mijiji", "jiji", "vijiji"], 2),
      finalAnswer: "jiji",
      steps: [
        s("Ukubwa hutumia ji-", "Mji mkubwa kupita kawaida huitwa jiji.", "B1"),
      ],
    }),
    vq({
      key: "kis7-ukubwa-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      diagram: ukubwaUdogoJedwali(true),
      answer: mcq(["kibwa", "mbwa", "majibwa", "jibwa"], 0),
      finalAnswer: "kibwa",
      steps: [
        s(
          "Udogo wa mbwa ni kibwa",
          "Udogo hutumia ki-, na huu ni udogo wa mbwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ukubwa-4",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha nomino ya udogo. Nomino za udogo ziko katika ngeli gani?",
      diagram: ngeliSim("KI-VI", "wingi", {
        nouns: { umoja: "kijiti", wingi: "vijiti" },
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["A-WA", "LI-YA", "KI-VI", "U-I"], 2),
      finalAnswer: "KI-VI",
      steps: [
        s("Nomino za udogo huanza na ki- na vi-", "Ngeli yake ni KI-VI.", "B1"),
      ],
    }),
    vq({
      key: "kis7-ukubwa-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi iko sahihi?",
      answer: mcq(
        [
          "Kijiji chetu kidogo kina shule moja.",
          "Kijiji yetu kidogo ina shule moja.",
          "Kijiji vyetu vidogo ina shule moja.",
          "Kijiji wetu mdogo ana shule moja.",
        ],
        0,
      ),
      finalAnswer: "Kijiji chetu kidogo kina shule moja.",
      steps: [
        s(
          "Kijiji kiko katika KI-VI",
          "Upatanisho ni chetu, kidogo, kina.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ukubwa-6",
      difficulty: "advanced",
      prompt: "Wingi wa ukubwa wa “mbwa” (jibwa) ni upi?",
      diagram: ukubwaUdogoJedwali(false),
      answer: mcq(["vibwa", "majibwa", "vijibwa", "mbwa"], 1),
      finalAnswer: "majibwa",
      steps: [
        s("Ukubwa wa mbwa ni jibwa", "Jibwa liko katika LI-YA.", "M1"),
        s("Wingi wa LI-YA ni ma-", "Jibwa huwa majibwa.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Ngeli ya A-WA, KI-VI na U-I                                     */
/* ------------------------------------------------------------------ */

const ngeliJedwali = table(
  ["Ngeli", "Umoja", "Wingi", "Sentensi"],
  [
    [
      "A-WA",
      "mtoto, mwalimu, kuku",
      "watoto, walimu, kuku",
      "Mtoto anacheza. Watoto wanacheza.",
    ],
    [
      "KI-VI",
      "kitabu, kiti, kikapu",
      "vitabu, viti, vikapu",
      "Kitabu kimeanguka. Vitabu vimeanguka.",
    ],
    [
      "U-I",
      "mti, mlima, mto",
      "miti, milima, mito",
      "Mti umeanguka. Miti imeanguka.",
    ],
  ],
  "Ngeli tatu za kwanza",
);

const mtiWaKutambua = (swali: boolean) =>
  net(
    "Kutambua ngeli ya nomino",
    [
      ["start", "Nomino", 0.5, 0, "search"],
      [
        "d1",
        "Ni mtu, mnyama, ndege, samaki au mdudu?",
        0.5,
        0.22,
        "search",
        "decision",
      ],
      ["awa", "A-WA", 0.12, 0.5, "people", "result"],
      [
        "d2",
        "Umoja huanza na ki- na wingi na vi-?",
        0.62,
        0.5,
        "search",
        "decision",
      ],
      ["kivi", swali ? "?" : "KI-VI", 0.3, 1, "box", "result"],
      [
        "d3",
        "Umoja huanza na m- na wingi na mi-?",
        0.82,
        0.74,
        "search",
        "decision",
      ],
      ["ui", "U-I", 0.64, 1, "tree", "result"],
      ["nyingine", "Ngeli nyingine", 0.94, 1, "layers", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "awa", "Ndiyo"],
      ["d1", "d2", "Hapana"],
      ["d2", "kivi", "Ndiyo"],
      ["d2", "d3", "Hapana"],
      ["d3", "ui", "Ndiyo"],
      ["d3", "nyingine", "Hapana"],
    ],
    swali
      ? []
      : [
          [
            "Anza na nomino",
            "Chukua nomino unayotaka kujua ngeli yake, kwa mfano mwalimu, kikapu au mkoba.",
            "search",
          ],
          [
            "Mtu au kiumbe hai?",
            "Majina ya watu, wanyama, ndege, samaki na wadudu huwa A-WA, hata yakianza na m-, kama mtoto na mwalimu.",
            "people",
          ],
          [
            "Ki- na vi-?",
            "Kama umoja huanza na ki- (au ch-) na wingi na vi- (au vy-), nomino iko katika ngeli ya KI-VI.",
            "box",
          ],
          [
            "M- na mi-?",
            "Kama umoja huanza na m- na wingi na mi-, na si kiumbe hai, nomino iko katika ngeli ya U-I.",
            "tree",
          ],
        ],
    {
      aspect: 0.85,
      caption:
        "Mti wa maamuzi wa kutambua ngeli. Anza juu na ufuate majibu ya ndiyo au hapana.",
    },
  );

const ngeli = makeConcept({
  slug: "k7-ngeli-a-wa-ki-vi-u-i",
  title: "Ngeli ya A-WA, KI-VI na U-I",
  summary:
    "Ngeli ni makundi ya nomino yanayopatana kisarufi. Jifunze kutambua ngeli ya A-WA, KI-VI na U-I na kupatanisha maneno.",
  lesson: {
    objectives: [
      "Kueleza ngeli ni nini",
      "Kutambua nomino za ngeli ya A-WA, KI-VI na U-I",
      "Kupatanisha nomino na vivumishi, vimilikishi na vitenzi katika sentensi",
    ],
    explanation: [
      "Ngeli ni kundi la nomino zinazopata viambishi vya upatanisho vinavyofanana katika sentensi. Tukisema “Mtoto wangu mzuri amefika”, maneno wangu, mzuri na amefika yamechukua viambishi vinavyopatana na mtoto. Tukibadilisha nomino, viambishi pia hubadilika.",
      "Ngeli ya A-WA ina nomino zinazotaja viumbe hai: watu, wanyama, ndege, samaki na wadudu. Mifano ni mtoto, mwalimu, kuku na samaki. Umoja huchukua a- kwenye kitenzi (anacheza) na wingi huchukua wa- (wanacheza). Nomino za watu kama mtoto huwa A-WA hata zikianza na m-.",
      "Ngeli ya KI-VI ina nomino nyingi za vitu, kama kitabu, kiti na kikapu. Umoja hupatana na ki- au ch- (kitabu changu kizuri kimeanguka) na wingi na vi- au vy- (vitabu vyangu vizuri vimeanguka). Ngeli ya U-I ina nomino kama mti, mlima na mto. Umoja hupatana na u- (mti wangu mzuri umeanguka) na wingi na i- (miti yangu mizuri imeanguka).",
      "Mti wa maamuzi hapa chini unakusaidia kutambua ngeli. Anza kwa kuuliza kama nomino ni kiumbe hai. Kama sivyo, tazama kiambishi cha mwanzo cha umoja na wingi. Tumia pia vichezeo vya ngeli kuona jinsi sentensi inavyobadilika.",
    ],
    keyFacts: [
      {
        title: "A-WA",
        statement:
          "Viumbe hai: mtoto-watoto, mwalimu-walimu. Kitenzi: a- na wa-.",
      },
      {
        title: "KI-VI",
        statement:
          "Vitu na lugha: kitabu-vitabu, kiti-viti. Kitenzi: ki- na vi-.",
      },
      {
        title: "U-I",
        statement: "Miti, milima, mito: mti-miti. Kitenzi: u- na i-.",
      },
      {
        title: "Upatanisho",
        statement:
          "Kivumishi, kimilikishi na kitenzi huchukua kiambishi cha ngeli ya nomino.",
      },
    ],
    workedExample: {
      problem: "Andika sentensi ya wingi: “Mti wangu mzuri umeanguka.”",
      diagram: ngeliSim("U-I", "wingi"),
      steps: [
        "Mti uko katika ngeli ya U-I. Wingi wake ni miti.",
        "Kimilikishi cha wingi cha U-I ni yangu, kivumishi ni mizuri na kitenzi huanza na i-.",
      ],
      answer: "Miti yangu mizuri imeanguka.",
    },
    commonMistakes: [
      "Kuweka nomino ya mtu kama mtoto katika U-I kwa sababu inaanza na m-; viumbe hai ni A-WA",
      "Kuchanganya viambishi vya wingi vya KI-VI (vi-) na vya U-I (i-)",
      "Kusahau kubadilisha kivumishi na kitenzi nomino inapobadilika kuwa wingi",
    ],
    realLifeLink:
      "Unapoandika au kuzungumza Kiswahili sanifu darasani na kwenye mitihani, upatanisho sahihi wa ngeli hukufanya uelewe na uonekane mahiri.",
    diagrams: [mtiWaKutambua(false), ngeliJedwali, ngeliSim("KI-VI", "umoja")],
  },
  principles: [
    {
      kind: "definition",
      title: "Ngeli",
      statement:
        "Ngeli ni kundi la nomino zinazopatana na viambishi vinavyofanana.",
    },
    {
      kind: "convention",
      title: "Upatanisho",
      statement:
        "Kivumishi, kimilikishi na kitenzi hupata kiambishi cha ngeli ya nomino iliyo kiima.",
    },
  ],
  questions: [
    vq({
      key: "kis7-ngeli-1",
      difficulty: "foundation",
      prompt: "Nomino “mwalimu” iko katika ngeli gani?",
      answer: mcq(["A-WA", "KI-VI", "U-I", "LI-YA"], 0),
      finalAnswer: "A-WA",
      steps: [s("Mwalimu ni mtu", "Viumbe hai huwa A-WA.", "B1")],
    }),
    vq({
      key: "kis7-ngeli-2",
      difficulty: "foundation",
      prompt: "Wingi wa “kitabu” ni upi?",
      answer: mcq(["kitabu", "mitabu", "vitabu", "witabu"], 2),
      finalAnswer: "vitabu",
      steps: [
        s(
          "KI-VI hubadilisha ki- kuwa vi- katika wingi",
          "Kitabu huwa vitabu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ngeli-3",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha nomino ya ngeli ya U-I. Kitenzi cha wingi cha ngeli hii huanza na kiambishi kipi (Mito ___meanguka)?",
      diagram: ngeliSim("U-I", "wingi", {
        nouns: { umoja: "mto", wingi: "mito" },
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["zi-", "i-", "ya-", "vi-"], 1),
      finalAnswer: "i-",
      steps: [s("Wingi wa U-I hupatana na i-", "Mito imeanguka.", "B1")],
    }),
    vq({
      key: "kis7-ngeli-4",
      difficulty: "standard",
      prompt:
        "Tazama mti wa maamuzi. Mahali palipoandikwa ? panapaswa kuandikwa ngeli gani?",
      diagram: mtiWaKutambua(true),
      answer: mcq(["U-I", "A-WA", "KI-VI", "LI-YA"], 2),
      finalAnswer: "KI-VI",
      steps: [
        s(
          "Swali ni “Umoja huanza na ki- na wingi na vi-?”",
          "Jibu la ndiyo hufikia ngeli ya KI-VI.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-ngeli-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi ina upatanisho sahihi wa ngeli?",
      diagram: ngeliJedwali,
      answer: mcq(
        [
          "Vikapu imejaa matunda.",
          "Vikapu zimejaa matunda.",
          "Vikapu vimejaa matunda.",
          "Vikapu wamejaa matunda.",
        ],
        2,
      ),
      finalAnswer: "Vikapu vimejaa matunda.",
      steps: [
        s("Vikapu ni wingi wa KI-VI", "Kitenzi huanza na vi-: vimejaa.", "B1"),
      ],
    }),
    vq({
      key: "kis7-ngeli-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi haina kosa la upatanisho?",
      answer: mcq(
        [
          "Mikoba yetu mipya zimepotea.",
          "Mikoba yetu mipya imepotea.",
          "Mikoba yetu mipya yamepotea.",
          "Mikoba yetu mizuri umepotea.",
        ],
        1,
      ),
      finalAnswer: "Mikoba yetu mipya imepotea.",
      steps: [
        s(
          "Mikoba ni wingi wa mkoba (U-I)",
          "Wingi wa U-I hupatana na mi- na i-.",
          "M1",
        ),
        s("Kitenzi huanza na i-", "Mikoba … imepotea.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Mnyambuliko: kutenda, kutendwa na kutendea                      */
/* ------------------------------------------------------------------ */

const mnyambulikoJedwali = (swali: boolean) =>
  table(
    ["Kitenzi", "Kutenda", "Kutendwa", "Kutendea"],
    [
      ["pika", "pika", "pikwa", "pikia"],
      ["soma", "soma", "somwa", "somea"],
      ["andika", "andika", "andikwa", "andikia"],
      ["cheza", "cheza", "chezwa", "chezea"],
      ["funga", "funga", "fungwa", swali ? "?" : "fungia"],
    ],
    "Kauli tatu za vitenzi",
  );

const mnyambuliko = makeConcept({
  slug: "k7-mnyambuliko-kutenda-kutendwa-kutendea",
  title: "Mnyambuliko: kutenda, kutendwa na kutendea",
  summary:
    "Mnyambuliko ni kuongeza viambishi kwenye kitenzi ili kubadili maana. Jifunze kauli ya kutenda, kutendwa na kutendea.",
  lesson: {
    objectives: [
      "Kueleza mnyambuliko wa vitenzi ni nini",
      "Kunyambua vitenzi katika kauli ya kutenda, kutendwa na kutendea",
      "Kutumia vitenzi vilivyonyambuliwa katika sentensi",
    ],
    explanation: [
      "Mnyambuliko ni kuongeza viambishi kwenye mzizi wa kitenzi ili kupata maana mpya. Kitenzi kama pika kina mzizi pik- na kiishio -a. Tukiongeza kiambishi cha kauli kati ya mzizi na kiishio, tunapata vitenzi vipya kama pikwa na pikia.",
      "Kauli ya kutenda ni kitenzi chenyewe, ambapo kiima hufanya kitendo: “Mama anapika ugali.” Kauli ya kutendwa hutumia kiambishi -w-, na kiima hupokea kitendo: pika huwa pikwa. “Ugali unapikwa na mama.”",
      "Kauli ya kutendea hutumia -i- au -e- na huonyesha kitendo kimefanywa kwa ajili ya mtu fulani au mahali fulani: “Mama anampikia mgeni ugali.” Kanuni ya upatanisho wa irabu inasema kwamba kama irabu ya mwisho ya mzizi ni e au o, tunatumia -e-: soma huwa somea na cheza huwa chezea. Kama ni a, i au u, tunatumia -i-: pika huwa pikia na andika huwa andikia.",
      "Tumia kichezeo hapa chini kuona jinsi mzizi, kiambishi cha kauli na kiishio vinavyoungana. Kumbuka kwamba katika kutendwa, kiambishi ni -w- tu, na hakuna irabu kati ya mzizi na -w-: andikwa, chezwa, fungwa.",
    ],
    keyFacts: [
      { title: "Kutenda", statement: "Kitenzi cha msingi: pika, soma." },
      { title: "Kutendwa", statement: "Kiambishi -w-: pikwa, somwa, andikwa." },
      {
        title: "Kutendea",
        statement: "Kiambishi -i- au -e-: pikia, somea, chezea.",
      },
      {
        title: "Upatanisho wa irabu",
        statement: "Mzizi wenye e au o hupata -e-; wenye a, i au u hupata -i-.",
      },
    ],
    workedExample: {
      problem:
        "Nyambua kitenzi “soma” katika kauli ya kutendea na uunde sentensi.",
      diagram: kauliSim("soma", "tendea"),
      steps: [
        "Mzizi wa soma ni som-. Irabu ya mwisho ya mzizi ni o.",
        "Irabu o hupata kiambishi -e-, kwa hiyo som- + -e- + -a = somea.",
        "Sentensi: Mwalimu anawasomea wanafunzi hadithi.",
      ],
      answer: "somea: Mwalimu anawasomea wanafunzi hadithi.",
    },
    commonMistakes: [
      "Kusema “pikea” badala ya “pikia”, kwa kusahau upatanisho wa irabu",
      "Kuongeza irabu kati ya mzizi na -w- katika kutendwa, kwa mfano kusema “pikiwa” badala ya “pikwa”",
      "Kuchanganya kutendwa (kitendo kinafanywa na mtu mwingine) na kutendea (kitendo kinafanywa kwa ajili ya mtu)",
    ],
    realLifeLink:
      "Unapoomba “nisomee” hadithi au kusema “chakula kimepikwa”, unatumia kauli za mnyambuliko kila siku.",
    diagrams: [
      mnyambulikoJedwali(false),
      kauliSim("pika", "tendwa"),
      kauliSim("cheza", "tendea"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mnyambuliko",
      statement:
        "Mnyambuliko ni kuongeza viambishi kwenye mzizi wa kitenzi ili kupata maana mpya.",
    },
    {
      kind: "convention",
      title: "Upatanisho wa irabu",
      statement:
        "Irabu ya mwisho ya mzizi ikiwa e au o, kiambishi cha kutendea ni -e-; vinginevyo ni -i-.",
    },
  ],
  questions: [
    vq({
      key: "kis7-mnyambuliko-1",
      difficulty: "foundation",
      prompt: "Kauli ya kutendwa ya kitenzi “andika” ni ipi?",
      answer: mcq(["andikia", "andikwa", "andikana", "andikika"], 1),
      finalAnswer: "andikwa",
      steps: [s("Kutendwa hutumia -w-", "andik- + -w- + -a = andikwa.", "B1")],
    }),
    vq({
      key: "kis7-mnyambuliko-2",
      difficulty: "foundation",
      prompt: "Kauli ya kutendea ya kitenzi “soma” ni ipi?",
      answer: mcq(["somwa", "somia", "somea", "somana"], 2),
      finalAnswer: "somea",
      steps: [
        s("Irabu ya mwisho ya mzizi ni o", "Irabu o hupata -e-: somea.", "B1"),
      ],
    }),
    vq({
      key: "kis7-mnyambuliko-3",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha kitenzi “lima” katika kauli ya kutendea. Kitenzi hicho ni kipi?",
      diagram: kauliSim("lima", "tendea", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["limwa", "limia", "limea", "limika"], 1),
      finalAnswer: "limia",
      steps: [s("Mzizi lim- una irabu i", "Irabu i hupata -i-: limia.", "B1")],
    }),
    vq({
      key: "kis7-mnyambuliko-4",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha kitenzi “piga” katika kauli ya kutendwa. Kitenzi hicho kimeundwa kwa kuongeza kiambishi kipi?",
      diagram: kauliSim("piga", "tendwa", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["-i-", "-w-", "-ish-", "-an-"], 1),
      finalAnswer: "-w-",
      steps: [s("Kutendwa hutumia -w-", "pig- + -w- + -a = pigwa.", "B1")],
    }),
    vq({
      key: "kis7-mnyambuliko-5",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kitenzi gani?",
      diagram: mnyambulikoJedwali(true),
      answer: mcq(["fungwa", "fungea", "fungia", "fungana"], 2),
      finalAnswer: "fungia",
      steps: [
        s("Mzizi fung- una irabu u", "Irabu u hupata -i-: fungia.", "B1"),
      ],
    }),
    vq({
      key: "kis7-mnyambuliko-6",
      difficulty: "advanced",
      prompt: "Ni sentensi ipi iko katika kauli ya kutendea?",
      answer: mcq(
        [
          "Ugali ulipikwa na mama.",
          "Mama alipika ugali.",
          "Mama alimpikia mgeni ugali.",
          "Ugali umeiva vizuri.",
        ],
        2,
      ),
      finalAnswer: "Mama alimpikia mgeni ugali.",
      steps: [
        s(
          "Kitenzi “alimpikia” kina -i-",
          "Kimeundwa kutoka pika kwa kuongeza -i-.",
          "M1",
        ),
        s(
          "Kitendo kimefanywa kwa ajili ya mgeni",
          "Hii ni maana ya kutendea.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Nyakati na ukanushaji                                           */
/* ------------------------------------------------------------------ */

const nyakatiJedwali = (swali: boolean) =>
  table(
    ["Wakati", "Kiambishi", "Uthibitisho", "Ukanushaji"],
    [
      ["Uliopita", "-li-", "Alisoma", "Hakusoma"],
      ["Uliopo", "-na-", "Anasoma", "Hasomi"],
      ["Ujao", "-ta-", "Atasoma", "Hatasoma"],
      ["Timilifu", "-me-", "Amesoma", swali ? "?" : "Hajasoma"],
    ],
    "Nyakati za kitenzi “soma” (nafsi ya tatu umoja)",
  );

const nafsiJedwali = table(
  ["Nafsi", "Uliopita (hasi)", "Uliopo (hasi)"],
  [
    ["Mimi", "Sikusoma", "Sisomi"],
    ["Wewe", "Hukusoma", "Husomi"],
    ["Yeye", "Hakusoma", "Hasomi"],
    ["Sisi", "Hatukusoma", "Hatusomi"],
    ["Ninyi", "Hamkusoma", "Hamsomi"],
    ["Wao", "Hawakusoma", "Hawasomi"],
  ],
  "Ukanushaji wa “soma” kwa nafsi zote",
);

const kujengaKitenzi = flow(
  "Kujenga kitenzi",
  [
    [
      "Kiambishi cha nafsi",
      "Huonyesha nani anafanya kitendo: ni- (mimi), u- (wewe), a- (yeye), tu-, m-, wa-.",
      "people",
    ],
    [
      "Kiambishi cha wakati",
      "Huonyesha wakati: -li- (uliopita), -na- (uliopo), -ta- (ujao), -me- (timilifu).",
      "timer",
    ],
    ["Mzizi", "Sehemu kuu ya kitenzi yenye maana, kwa mfano -som-.", "cog"],
    ["Kiishio", "Kwa kawaida ni -a mwishoni mwa kitenzi: alisoma.", "check"],
  ],
  { caption: "a + li + som + a = alisoma" },
);

const nyakati = makeConcept({
  slug: "k7-nyakati-na-ukanushaji",
  title: "Nyakati na ukanushaji: -li-, -na-, -ta-, -me-",
  summary:
    "Viambishi vya wakati huonyesha kitendo kilifanyika lini. Jifunze kuvitumia na kukanusha vitenzi.",
  lesson: {
    objectives: [
      "Kutaja viambishi vya nyakati -li-, -na-, -ta- na -me-",
      "Kuunda sentensi katika kila wakati",
      "Kukanusha sentensi katika nyakati hizo kwa nafsi tofauti",
    ],
    explanation: [
      "Kitenzi cha Kiswahili hujengwa kwa sehemu kadhaa: kiambishi cha nafsi, kiambishi cha wakati, mzizi na kiishio. Kwa mfano, katika alisoma, a- ni nafsi ya yeye, -li- ni wakati uliopita, -som- ni mzizi na -a ni kiishio.",
      "Wakati uliopita hutumia -li-: Wanafunzi walisoma jana. Wakati uliopo hutumia -na-: Wanafunzi wanasoma sasa. Wakati ujao hutumia -ta-: Wanafunzi watasoma kesho. Wakati timilifu hutumia -me- kuonyesha kitendo kimekamilika: Wanafunzi wamesoma.",
      "Ukanushaji ni kukataa kwamba kitendo kimefanyika. Wakati uliopita hukanushwa kwa -ku-: hakusoma (ha- + -ku- + soma). Wakati uliopo hukanushwa kwa kubadilisha kiishio kuwa -i-: hasomi. Wakati ujao hubaki na -ta- lakini hupata ha-: hatasoma. Wakati timilifu hutumia -ja-: hajasoma.",
      "Nafsi pia hubadilika katika ukanushaji. Mimi huwa si-: sikusoma, sisomi. Wewe huwa hu-: hukusoma, husomi. Sisi huwa hatu-, ninyi huwa ham- na wao huwa hawa-. Jedwali hapa chini linaonyesha nafsi zote.",
    ],
    keyFacts: [
      {
        title: "Viambishi vya wakati",
        statement:
          "-li- (uliopita), -na- (uliopo), -ta- (ujao), -me- (timilifu).",
      },
      {
        title: "Ukanushaji wa uliopita",
        statement: "ha- + -ku-: hakusoma; sikusoma; hatukusoma.",
      },
      {
        title: "Ukanushaji wa uliopo",
        statement: "Kiishio huwa -i-: hasomi; sisomi; hawasomi.",
      },
      {
        title: "Ukanushaji wa timilifu",
        statement: "ha- + -ja-: hajasoma; sijasoma.",
      },
    ],
    workedExample: {
      problem: "Kanusha sentensi: “Wanafunzi walisoma jana.”",
      diagram: sentenceSim(["Wanafunzi", "hawakusoma", "jana."], {
        hint: "Weka maneno kwa mpangilio sahihi wa sentensi iliyokanushwa.",
      }),
      steps: [
        "Wakati ni uliopita (-li-). Nafsi ni wao (wa-).",
        "Ukanushaji wa wao ni hawa-, na wakati uliopita hutumia -ku-: hawakusoma.",
      ],
      answer: "Wanafunzi hawakusoma jana.",
    },
    commonMistakes: [
      "Kusema “hakusomi” badala ya “hasomi” au “hakusoma”",
      "Kutumia -li- katika ukanushaji: “hawalisoma” si sahihi",
      "Kusahau kubadilisha kiishio kuwa -i- katika ukanushaji wa wakati uliopo",
    ],
    realLifeLink:
      "Unapoeleza kilichotokea shuleni, ulichofanya sasa na utakachofanya kesho, unatumia nyakati hizi kila siku.",
    diagrams: [kujengaKitenzi, nyakatiJedwali(false), nafsiJedwali],
  },
  principles: [
    {
      kind: "convention",
      title: "Viambishi vya wakati",
      statement:
        "-li- ni uliopita, -na- ni uliopo, -ta- ni ujao na -me- ni timilifu.",
    },
    {
      kind: "convention",
      title: "Ukanushaji",
      statement:
        "Uliopita hutumia -ku-, uliopo hubadilisha kiishio kuwa -i-, ujao hutumia ha- na -ta-, timilifu hutumia -ja-.",
    },
  ],
  questions: [
    vq({
      key: "kis7-nyakati-1",
      difficulty: "foundation",
      prompt: "Kiambishi cha wakati ujao ni kipi?",
      answer: mcq(["-li-", "-na-", "-me-", "-ta-"], 3),
      finalAnswer: "-ta-",
      steps: [s("Wakati ujao hutumia -ta-", "Atasoma kesho.", "B1")],
    }),
    vq({
      key: "kis7-nyakati-2",
      difficulty: "foundation",
      prompt: "Ukanushaji wa “Alisoma” ni upi?",
      answer: mcq(["Hasomi", "Hakusoma", "Hatasoma", "Hajasoma"], 1),
      finalAnswer: "Hakusoma",
      steps: [
        s(
          "Uliopita hukanushwa kwa ha- na -ku-",
          "Alisoma huwa hakusoma.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyakati-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      diagram: nyakatiJedwali(true),
      answer: mcq(["Hamesoma", "Hakusoma", "Hajasoma", "Hasomi"], 2),
      finalAnswer: "Hajasoma",
      steps: [
        s(
          "Timilifu hukanushwa kwa ha- na -ja-",
          "Amesoma huwa hajasoma.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyakati-4",
      difficulty: "standard",
      prompt: "Ukanushaji wa “Tunacheza” ni upi?",
      diagram: nafsiJedwali,
      answer: mcq(
        ["Hatukucheza", "Hatuchezi", "Hatutacheza", "Hatujacheza"],
        1,
      ),
      finalAnswer: "Hatuchezi",
      steps: [
        s(
          "Tunacheza ni wakati uliopo",
          "Hatu- + chez- + -i = hatuchezi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyakati-5",
      difficulty: "standard",
      prompt:
        "Maneno yaliyo kwenye mchoro yakipangwa vizuri hutengeneza sentensi ya wakati ujao. Ni mpangilio upi ulio sahihi?",
      diagram: sentenceSim(["Mama", "atapika", "chakula", "kesho."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Atapika mama kesho chakula.",
          "Kesho chakula atapika mama.",
          "Mama atapika chakula kesho.",
          "Chakula mama kesho atapika.",
        ],
        2,
      ),
      finalAnswer: "Mama atapika chakula kesho.",
      steps: [
        s(
          "Kiima, kitenzi, yambwa na kielezi",
          "Mama (kiima) atapika (kitenzi) chakula (yambwa) kesho (kielezi).",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-nyakati-6",
      difficulty: "advanced",
      prompt:
        "Soma mazungumzo. Kamilisha: Atieno amemaliza kazi, lakini Otieno ___ kazi yake.",
      diagram: passage(
        "dialogue",
        [
          "Mwalimu: Je, mmemaliza kazi ya nyumbani?",
          "Atieno: Mimi nimemaliza, mwalimu, lakini Otieno bado.",
          "Mwalimu: Kwa nini yeye bado?",
          "Atieno: Hakuwa na kitabu jana.",
        ],
        { title: "Darasani" },
      ),
      answer: mcq(["hajamaliza", "hakumaliza", "hatamaliza", "hamalizi"], 0),
      finalAnswer: "hajamaliza",
      steps: [
        s(
          "Atieno amemaliza (timilifu)",
          "Otieno bado hajafikia ukamilifu wa kazi.",
          "M1",
        ),
        s("Ukanushaji wa -me- ni ha- na -ja-", "Otieno hajamaliza.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Usemi halisi na usemi wa taarifa                                */
/* ------------------------------------------------------------------ */

const mabadilikoJedwali = (swali: boolean) =>
  table(
    ["Usemi halisi", "Usemi wa taarifa"],
    [
      ["leo", "siku ile"],
      ["kesho", swali ? "?" : "siku iliyofuata"],
      ["jana", "siku iliyotangulia"],
      ["hapa", "pale"],
      ["sasa", "wakati ule"],
    ],
    "Vielezi vinavyobadilika",
  );

const hatuaZaUsemi = flow(
  "Kubadilisha usemi halisi kuwa wa taarifa",
  [
    [
      "Ondoa alama za usemi",
      "Futa alama za usemi na koma inayotenganisha maneno ya msemaji.",
      "cross",
    ],
    [
      "Weka kiunganishi",
      "Tumia “kwamba”, “kuwa” au “ya kuwa” baada ya kitenzi cha kusema.",
      "check",
    ],
    [
      "Badilisha nafsi",
      "Mimi inakuwa yeye, sisi inakuwa wao: ninapenda huwa anapenda.",
      "people",
    ],
    [
      "Badilisha vielezi",
      "Kesho huwa siku iliyofuata, leo huwa siku ile, hapa huwa pale.",
      "timer",
    ],
    [
      "Maliza kwa nukta",
      "Usemi wa taarifa ni sentensi ya kawaida inayoisha kwa nukta.",
      "check",
    ],
  ],
  { caption: "Hatua tano za kubadilisha usemi." },
);

const usemi = makeConcept({
  slug: "k7-usemi-halisi-na-usemi-wa-taarifa",
  title: "Usemi halisi na usemi wa taarifa",
  summary:
    "Usemi halisi hunukuu maneno ya msemaji kama yalivyosemwa. Usemi wa taarifa huyasimulia kwa maneno ya msimulizi.",
  lesson: {
    objectives: [
      "Kutofautisha usemi halisi na usemi wa taarifa",
      "Kubadilisha usemi halisi kuwa wa taarifa na kinyume chake",
      "Kubadilisha nafsi na vielezi ipasavyo",
    ],
    explanation: [
      "Usemi halisi ni maneno ya mtu yaliyonukuliwa kama alivyoyasema, ndani ya alama za usemi. Mfano: “Ninapenda kusoma,” alisema Halima. Usemi wa taarifa ni maneno hayohayo yanayosimuliwa bila alama za usemi. Mfano: Halima alisema kwamba anapenda kusoma.",
      "Tunapobadilisha usemi halisi kuwa wa taarifa, tunaondoa alama za usemi na tunaweka kiunganishi kama kwamba, kuwa au ya kuwa. Tunabadilisha pia nafsi: ninapenda huwa anapenda kwa sababu msimulizi anamsimulia Halima, si yeye mwenyewe.",
      "Vielezi vya wakati na mahali pia hubadilika kwa sababu msimulizi anasimulia baadaye. Leo huwa siku ile, kesho huwa siku iliyofuata, jana huwa siku iliyotangulia, hapa huwa pale na sasa huwa wakati ule. Jedwali hapa chini linaonyesha mabadiliko haya.",
      "Mfano mrefu zaidi: “Tutasafiri kwenda Mombasa kesho,” walisema wazazi wetu. Kwa taarifa: Wazazi wetu walisema kwamba watasafiri kwenda Mombasa siku iliyofuata. Tazama nafsi ilivyobadilika kutoka tu- hadi wa-, na kesho ilivyokuwa siku iliyofuata.",
    ],
    keyFacts: [
      {
        title: "Usemi halisi",
        statement: "Maneno ya msemaji ndani ya alama za usemi.",
      },
      {
        title: "Usemi wa taarifa",
        statement:
          "Maneno ya msemaji yanayosimuliwa bila alama za usemi, yakiwa na kwamba au kuwa.",
      },
      {
        title: "Mabadiliko",
        statement: "Nafsi na vielezi vya wakati na mahali hubadilika.",
      },
    ],
    workedExample: {
      problem:
        "Badilisha kuwa usemi wa taarifa: “Ninaumwa kichwa leo,” alisema Wambui.",
      diagram: hatuaZaUsemi,
      steps: [
        "Ondoa alama za usemi na uweke kwamba: Wambui alisema kwamba …",
        "Nafsi: ninaumwa huwa anaumwa.",
        "Kielezi: leo huwa siku ile.",
      ],
      answer: "Wambui alisema kwamba anaumwa kichwa siku ile.",
    },
    commonMistakes: [
      "Kuacha nafsi ya kwanza, kwa mfano “Wambui alisema kwamba ninaumwa”",
      "Kutobadilisha vielezi kama kesho na leo",
      "Kuacha alama za usemi katika usemi wa taarifa",
    ],
    realLifeLink:
      "Unapomweleza mzazi kile alichosema mwalimu, unabadilisha usemi halisi kuwa wa taarifa kila siku.",
    diagrams: [hatuaZaUsemi, mabadilikoJedwali(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Usemi wa taarifa",
      statement:
        "Usemi wa taarifa husimulia maneno ya msemaji bila kuyanukuu kama yalivyosemwa.",
    },
    {
      kind: "convention",
      title: "Mabadiliko",
      statement:
        "Usemi unapobadilishwa, nafsi na vielezi vya wakati na mahali hubadilika kulingana na msimulizi.",
    },
  ],
  questions: [
    vq({
      key: "kis7-usemi-1",
      difficulty: "foundation",
      prompt: "Usemi halisi huandikwa kwa kutumia kiakifishi kipi?",
      answer: mcq(
        [
          "Mabano ( )",
          "Alama za usemi (“ ”)",
          "Mkato (-)",
          "Hakuna kiakifishi",
        ],
        1,
      ),
      finalAnswer: "Alama za usemi",
      steps: [
        s(
          "Usemi halisi hunukuu maneno ya msemaji",
          "Maneno hayo huwekwa ndani ya alama za usemi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-usemi-2",
      difficulty: "foundation",
      prompt: "Usemi wa taarifa ni upi?",
      answer: mcq(
        [
          "Maneno yaliyonukuliwa kama yalivyosemwa",
          "Maneno ya msemaji yanayosimuliwa bila kunukuu moja kwa moja",
          "Maneno yanayoulizwa kwa alama ya kuuliza tu",
          "Maneno ya wimbo",
        ],
        1,
      ),
      finalAnswer:
        "Maneno ya msemaji yanayosimuliwa bila kunukuu moja kwa moja",
      steps: [s("Usemi wa taarifa husimulia", "Hauna alama za usemi.", "B1")],
    }),
    vq({
      key: "kis7-usemi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa nini?",
      diagram: mabadilikoJedwali(true),
      answer: mcq(
        ["siku ile", "siku iliyotangulia", "siku iliyofuata", "wakati ule"],
        2,
      ),
      finalAnswer: "siku iliyofuata",
      steps: [
        s(
          "Kesho hubadilika kuwa siku iliyofuata",
          "Msimulizi anasimulia kuhusu siku inayofuata baada ya kusema.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-usemi-4",
      difficulty: "standard",
      prompt:
        "Badilisha kuwa usemi wa taarifa: “Ninapenda kusoma,” alisema Halima.",
      answer: mcq(
        [
          "Halima alisema kwamba anapenda kusoma.",
          "Halima alisema kwamba ninapenda kusoma.",
          "Halima alisema, “Anapenda kusoma.”",
          "Halima anasema ninapenda kusoma.",
        ],
        0,
      ),
      finalAnswer: "Halima alisema kwamba anapenda kusoma.",
      steps: [
        s(
          "Ninapenda huwa anapenda na kunaongezwa kwamba",
          "Nafsi ya kwanza hubadilika kuwa ya tatu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-usemi-5",
      difficulty: "standard",
      prompt: "Soma mazungumzo. Usemi wa taarifa wa maneno ya Wambui ni upi?",
      diagram: passage(
        "dialogue",
        [
          "Wambui: Mwalimu, ninaumwa kichwa leo.",
          "Mwalimu Kamau: Nenda kwa muuguzi sasa hivi.",
        ],
        { title: "Shuleni" },
      ),
      answer: mcq(
        [
          "Wambui alisema kuwa ninaumwa kichwa leo.",
          "Wambui alisema kuwa anaumwa kichwa siku ile.",
          "Wambui alisema kuwa unaumwa kichwa siku ile.",
          "Wambui alisema, “anaumwa kichwa siku ile.”",
        ],
        1,
      ),
      finalAnswer: "Wambui alisema kuwa anaumwa kichwa siku ile.",
      steps: [
        s(
          "Nafsi na kielezi vinabadilika",
          "Ninaumwa huwa anaumwa, na leo huwa siku ile.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis7-usemi-6",
      difficulty: "advanced",
      prompt:
        "Badilisha kuwa usemi wa taarifa: “Tutasafiri kwenda Mombasa kesho,” walisema wazazi wetu.",
      diagram: mabadilikoJedwali(false),
      answer: mcq(
        [
          "Wazazi wetu walisema kwamba tutasafiri kwenda Mombasa kesho.",
          "Wazazi wetu walisema kwamba watasafiri kwenda Mombasa siku iliyofuata.",
          "Wazazi wetu walisema kwamba watasafiri kwenda Mombasa siku ile.",
          "Wazazi wetu walisema, “Watasafiri kwenda Mombasa siku iliyofuata.”",
        ],
        1,
      ),
      finalAnswer:
        "Wazazi wetu walisema kwamba watasafiri kwenda Mombasa siku iliyofuata.",
      steps: [
        s("Nafsi tu- hubadilika kuwa wa-", "Tutasafiri huwa watasafiri.", "M1"),
        s(
          "Kesho hubadilika kuwa siku iliyofuata",
          "Alama za usemi huondolewa na kwamba huwekwa.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const sarufi7: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "nomino",
      title: "Nomino",
      description: "Aina za nomino na ukubwa na udogo wa nomino.",
      concepts: [ainaZaNomino, ukubwaUdogo],
    },
    {
      slug: "ngeli-na-vitenzi",
      title: "Ngeli na vitenzi",
      description:
        "Ngeli ya A-WA, KI-VI na U-I; mnyambuliko wa vitenzi katika kauli za kutenda, kutendwa na kutendea.",
      concepts: [ngeli, mnyambuliko],
    },
    {
      slug: "sentensi",
      title: "Sentensi",
      description:
        "Nyakati na ukanushaji wa vitenzi; usemi halisi na usemi wa taarifa.",
      concepts: [nyakati, usemi],
    },
  ],
};
