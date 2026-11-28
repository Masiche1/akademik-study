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
  text,
  vq,
  flow,
} from "../../languages/_helpers.ts";

/* KICD Kiswahili Gredi 10, kipengele: Sarufi.
 * Vipengele vidogo: maneno; vitenzi; sentensi. */

/* ------------------------------------------------------------------ */
/* 1. Aina nane za maneno                                             */
/* ------------------------------------------------------------------ */

const ainaJedwali = (swali: boolean) =>
  table(
    ["Aina ya neno", "Kazi yake", "Mifano"],
    [
      [
        "Nomino",
        "Hutaja mtu, mnyama, kitu, mahali au wazo",
        "Nairobi, kitabu, amani",
      ],
      ["Kiwakilishi", "Husimama badala ya nomino", "yeye, sisi, huyu"],
      ["Kivumishi", "Hueleza nomino", "mrefu, wangu, wengi"],
      ["Kitenzi", "Hutaja kitendo au hali", "soma, lala, ni"],
      [
        "Kielezi",
        "Hueleza kitenzi, kivumishi au kielezi kingine",
        "haraka, jana, hapa",
      ],
      [
        "Kihusishi",
        "Huonyesha uhusiano wa nomino na neno jingine",
        "kwa, katika, ya",
      ],
      [
        swali ? "?" : "Kiunganishi",
        "Huunganisha maneno, vishazi au sentensi",
        "na, lakini, kwa sababu",
      ],
      ["Kihisishi", "Huonyesha hisia za ghafla", "lo!, aha!, hewala!"],
    ],
    "Aina nane za maneno",
  );

const mtiWaAina = (swali: boolean) =>
  net(
    "Kutambua aina ya neno",
    [
      ["start", "Neno", 0.5, 0, "search"],
      [
        "d1",
        "Hutaja mtu, kitu, mahali au wazo?",
        0.5,
        0.2,
        "search",
        "decision",
      ],
      ["nomino", "Nomino", 0.1, 0.2, "box", "result"],
      ["d2", "Hutaja kitendo au hali?", 0.62, 0.45, "search", "decision"],
      ["kitenzi", "Kitenzi", 0.25, 0.45, "cog", "result"],
      ["d3", "Hueleza nomino?", 0.74, 0.7, "search", "decision"],
      ["kivumishi", swali ? "?" : "Kivumishi", 0.4, 0.7, "layers", "result"],
      ["d4", "Hueleza kitenzi?", 0.86, 0.9, "search", "decision"],
      ["kielezi", "Kielezi", 0.62, 1, "timer", "result"],
      ["nyingine", "Aina nyingine", 0.95, 1, "layers", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "nomino", "Ndiyo"],
      ["d1", "d2", "Hapana"],
      ["d2", "kitenzi", "Ndiyo"],
      ["d2", "d3", "Hapana"],
      ["d3", "kivumishi", "Ndiyo"],
      ["d3", "d4", "Hapana"],
      ["d4", "kielezi", "Ndiyo"],
      ["d4", "nyingine", "Hapana"],
    ],
    swali
      ? []
      : [
          [
            "Anza na neno",
            "Chukua neno na uangalie kazi yake katika sentensi, si umbo lake peke yake.",
            "search",
          ],
          [
            "Nomino au kitenzi?",
            "Neno linalotaja kitu au wazo ni nomino; linalotaja kitendo ni kitenzi.",
            "cog",
          ],
          [
            "Kivumishi au kielezi?",
            "Kivumishi hueleza nomino; kielezi hueleza kitenzi.",
            "layers",
          ],
          [
            "Aina nyingine",
            "Kiwakilishi, kihusishi, kiunganishi na kihisishi hutambuliwa kwa kazi zao.",
            "check",
          ],
        ],
    {
      aspect: 0.85,
      caption:
        "Mti wa maamuzi wa kutambua aina za maneno. Aina nyingine nne hazionyeshwi hapa.",
    },
  );

const ainaZaManeno = makeConcept({
  slug: "k10-aina-za-maneno",
  title: "Aina nane za maneno",
  summary:
    "Maneno ya Kiswahili huwekwa katika aina nane kulingana na kazi yake katika sentensi. Jifunze kuzitambua na kuzitumia.",
  lesson: {
    objectives: [
      "Kutaja na kueleza aina nane za maneno ya Kiswahili",
      "Kutambua aina ya neno kutokana na kazi yake katika sentensi",
      "Kuchanganua sentensi kwa kutaja aina ya kila neno",
    ],
    explanation: [
      "Aina za maneno ni makundi ya maneno yanayofanana kwa kazi. Kiswahili kina aina nane: nomino, kiwakilishi, kivumishi, kitenzi, kielezi, kihusishi, kiunganishi na kihisishi. Neno huwekwa katika aina kulingana na kazi yake katika sentensi, si kwa umbo lake peke yake.",
      "Nomino hutaja mtu, mnyama, kitu, mahali au wazo, kwa mfano Wanjiru, kitabu na amani. Kiwakilishi husimama badala ya nomino, kwa mfano yeye, sisi na huyu. Kivumishi hueleza nomino, kama katika “mwalimu mrefu”. Kitenzi hutaja kitendo au hali, kama soma, lala na ni.",
      "Kielezi hueleza kitenzi, kivumishi au kielezi kingine: “Alikimbia haraka” na “Ni mrefu sana”. Kihusishi huonyesha uhusiano wa nomino na neno jingine, kwa mfano kwa, katika na ya. Kiunganishi huunganisha maneno, vishazi au sentensi, kwa mfano na, lakini na kwa sababu. Kihisishi huonyesha hisia za ghafla kama lo!, aha! na hewala!.",
      "Neno moja linaweza kuwa na aina tofauti kutegemea matumizi. Katika “Alisoma kwa bidii” neno kwa ni kihusishi, lakini katika “Nilimpa kitabu na kalamu” neno na ni kiunganishi. Kwa hiyo daima tazama kazi ya neno katika sentensi kabla ya kulitaja.",
    ],
    keyFacts: [
      {
        title: "Aina nane",
        statement:
          "Nomino, kiwakilishi, kivumishi, kitenzi, kielezi, kihusishi, kiunganishi na kihisishi.",
      },
      {
        title: "Kielezi na kivumishi",
        statement:
          "Kivumishi hueleza nomino; kielezi hueleza kitenzi, kivumishi au kielezi kingine.",
      },
      {
        title: "Kiunganishi na kihusishi",
        statement:
          "Kiunganishi huunganisha; kihusishi huonyesha uhusiano wa nomino na neno jingine.",
      },
      {
        title: "Kazi ni muhimu",
        statement: "Aina ya neno huamuliwa na kazi yake katika sentensi.",
      },
    ],
    workedExample: {
      problem:
        "Taja aina ya kila neno katika sentensi: “Lo! Mwalimu mpya amefika leo.”",
      diagram: ainaJedwali(false),
      steps: [
        "Lo ni hisia ya ghafla, kwa hiyo ni kihisishi.",
        "Mwalimu ni mtu, kwa hiyo ni nomino. Mpya hueleza mwalimu, kwa hiyo ni kivumishi.",
        "Amefika ni kitendo, kwa hiyo ni kitenzi. Leo hueleza lini kitendo kilifanyika, kwa hiyo ni kielezi.",
      ],
      answer:
        "Lo: kihisishi; mwalimu: nomino; mpya: kivumishi; amefika: kitenzi; leo: kielezi.",
    },
    commonMistakes: [
      "Kuchanganya kivumishi na kielezi: “mzuri” hueleza nomino, lakini “vizuri” hueleza kitenzi",
      "Kudhani neno lina aina moja tu bila kuangalia kazi yake katika sentensi",
      "Kuchanganya kiunganishi na kihusishi, kwa mfano kutaja “na” kuwa kihusishi kila mara",
    ],
    realLifeLink:
      "Kujua aina za maneno hukusaidia kuandika insha na kujibu maswali ya sarufi katika mtihani wa KCSE kwa ufasaha.",
    diagrams: [ainaJedwali(false), mtiWaAina(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Aina za maneno",
      statement:
        "Aina za maneno ni makundi manane ya maneno yanayoainishwa kwa kazi yake katika sentensi.",
    },
    {
      kind: "convention",
      title: "Kazi huamua aina",
      statement:
        "Neno huwekwa katika aina kulingana na jinsi linavyotumika katika sentensi husika.",
    },
  ],
  questions: [
    vq({
      key: "kis10-aina-1",
      difficulty: "foundation",
      prompt: "Kihisishi ni neno linaloonyesha nini?",
      answer: mcq(["Kitendo", "Hisia za ghafla", "Mahali", "Idadi"], 1),
      finalAnswer: "Hisia za ghafla",
      steps: [
        s(
          "Kihisishi huonyesha hisia za ghafla",
          "Mifano ni lo!, aha! na hewala!.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-aina-2",
      difficulty: "foundation",
      prompt:
        "Katika sentensi “Mwanaisha alitembea polepole”, neno “polepole” ni aina gani ya neno?",
      answer: mcq(["Kivumishi", "Nomino", "Kielezi", "Kiunganishi"], 2),
      finalAnswer: "Kielezi",
      steps: [
        s(
          "Polepole hueleza jinsi alivyotembea",
          "Neno linaloeleza kitenzi ni kielezi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-aina-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa aina gani ya neno?",
      diagram: ainaJedwali(true),
      answer: mcq(["Kihusishi", "Kihisishi", "Kivumishi", "Kiunganishi"], 3),
      finalAnswer: "Kiunganishi",
      steps: [
        s(
          "Neno linalounganisha maneno au sentensi ni kiunganishi",
          "Mifano ni na, lakini na kwa sababu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-aina-4",
      difficulty: "standard",
      prompt: "Soma sentensi. Neno lililo katika mabano ni aina gani ya neno?",
      diagram: passage(
        "prose",
        ["Wanafunzi wa Kidato cha Pili walisafiri [kwa] basi hadi Nakuru."],
        { title: "Safari ya shule" },
      ),
      answer: mcq(["Kiunganishi", "Kihusishi", "Kielezi", "Kiwakilishi"], 1),
      finalAnswer: "Kihusishi",
      steps: [
        s(
          "Kwa linaonyesha chombo cha usafiri",
          "Linaunganisha kitenzi na nomino basi kwa uhusiano wa chombo; ni kihusishi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-aina-5",
      difficulty: "standard",
      prompt:
        "Tazama mti wa maamuzi. Mahali palipoandikwa ? panapaswa kuandikwa aina gani ya neno?",
      diagram: mtiWaAina(true),
      answer: mcq(["Kivumishi", "Kielezi", "Nomino", "Kitenzi"], 0),
      finalAnswer: "Kivumishi",
      steps: [
        s(
          "Swali ni “Hueleza nomino?”",
          "Jibu la ndiyo hufikia kivumishi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-aina-6",
      difficulty: "advanced",
      prompt:
        "Katika sentensi “Ee! Mama mpishi na baba mkulima walifika jana”, ni jozi ipi ya maneno inatambulishwa kwa usahihi?",
      answer: mcq(
        [
          "Ee: kielezi; na: kihusishi",
          "Ee: kihisishi; na: kiunganishi",
          "Ee: kivumishi; na: kiunganishi",
          "Ee: kihisishi; na: kielezi",
        ],
        1,
      ),
      finalAnswer: "Ee: kihisishi; na: kiunganishi",
      steps: [
        s(
          "Ee huonyesha hisia au mwito wa ghafla",
          "Kwa hiyo ni kihisishi.",
          "M1",
        ),
        s(
          "Na huunganisha mama mpishi na baba mkulima",
          "Kwa hiyo ni kiunganishi.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Mofimu na viambishi                                             */
/* ------------------------------------------------------------------ */

const mofimuJedwali = (swali: boolean) =>
  table(
    ["Mofimu", "Kazi yake", "Aina"],
    [
      ["wa-", "Kiambishi cha nafsi ya tatu wingi (kiima)", "Kiambishi awali"],
      ["-li-", "Wakati uliopita", "Kiambishi awali"],
      [
        "-tu-",
        swali ? "?" : "Yambwa ya nafsi ya kwanza wingi (sisi)",
        "Kiambishi awali",
      ],
      ["-andik-", "Mzizi wenye maana kuu", "Mzizi"],
      ["-i-", "Kauli ya kutendea", "Kiambishi tamati"],
      ["-a", "Kiishio cha kitenzi", "Kiambishi tamati"],
    ],
    "Mofimu za kitenzi “walituandikia”",
  );

const mofimu = makeConcept({
  slug: "k10-mofimu",
  title: "Mofimu na viambishi",
  summary:
    "Mofimu ni kipande kidogo kabisa cha neno chenye maana au kazi. Jifunze kuvunja maneno kuwa mofimu zake.",
  lesson: {
    objectives: [
      "Kueleza maana ya mofimu, mzizi na kiambishi",
      "Kutofautisha viambishi awali na viambishi tamati",
      "Kuchanganua vitenzi kuwa mofimu zake na kuvihesabu",
    ],
    explanation: [
      "Mofimu ni kipashio kidogo kabisa cha lugha chenye maana au kazi ya kisarufi ambacho hakigawanyiki zaidi. Neno “wanafunzi” lina mofimu wa- na -funz- na -i. Mofimu huru zinaweza kusimama peke yake kama neno, kwa mfano “sana” na “leo”. Mofimu tegemezi haziwezi kusimama peke yake, kwa mfano viambishi.",
      "Mzizi ni kiini cha neno chenye maana kuu, kwa mfano -andik- katika andika, andikwa na mwandishi. Viambishi huongezwa kwenye mzizi. Viambishi awali huja kabla ya mzizi, kwa mfano ha- (ukanushi), wa- (nafsi), -li- (wakati) na -tu- (yambwa). Viambishi tamati huja baada ya mzizi, kwa mfano -i- (kutendea), -w- (kutendwa) na -a (kiishio).",
      "Vitenzi virefu hujengwa kwa mpangilio maalum: ukanushi, nafsi, wakati, kirejeshi au yambwa, mzizi, kauli na kiishio. Kwa mfano hatutawasomea: ha-tu-ta-wa-som-e-a. Mofimu zake ni saba: ha-, tu-, ta-, wa-, som-, -e- na -a.",
      "Kujua mofimu hukusaidia kuunda vitenzi sahihi, kukanusha nyakati na kunyambua. Ukipoteza kiambishi kimoja, maana ya kitenzi hubadilika kabisa. Mfano, atasoma na hatasoma hutofautiana kwa kiambishi ha- peke yake.",
    ],
    keyFacts: [
      {
        title: "Mofimu",
        statement:
          "Kipande kidogo kabisa cha neno chenye maana au kazi ya kisarufi.",
      },
      {
        title: "Viambishi awali",
        statement: "Huja kabla ya mzizi: ha-, wa-, -li-, -ta-, -tu-.",
      },
      {
        title: "Viambishi tamati",
        statement: "Huja baada ya mzizi: -i-, -w-, -sh-, -a.",
      },
      {
        title: "Mpangilio",
        statement: "Ukanushi, nafsi, wakati, yambwa, mzizi, kauli, kiishio.",
      },
    ],
    workedExample: {
      problem: "Changanua kitenzi “hatutawasomea” kuwa mofimu zake.",
      diagram: sentenceSim(["ha", "tu", "ta", "wa", "som", "e", "a"], {
        hint: "Panga mofimu kwa mpangilio sahihi wa kitenzi.",
      }),
      steps: [
        "Ha- ni kiambishi cha ukanushi na tu- ni nafsi ya kwanza wingi (sisi).",
        "-ta- ni wakati ujao na wa- ni yambwa (wao).",
        "Som- ni mzizi, -e- ni kauli ya kutendea (irabu o hupata e) na -a ni kiishio.",
      ],
      answer: "ha-tu-ta-wa-som-e-a: mofimu saba.",
    },
    commonMistakes: [
      "Kudhani kiishio -a si mofimu, ilhali ni mofimu ya kisarufi",
      "Kuchanganya mpangilio: kuweka yambwa kabla ya wakati, kwa mfano “hatuwatasomea”",
      "Kuacha kuhesabu kiambishi cha ukanushi ha- au kauli -e- katika kitenzi chenye mofimu nyingi",
    ],
    realLifeLink:
      "Unapochanganua neno ngumu katika mtihani au kutunga neno jipya la kisasa kama “kuchapisha”, unatumia ujuzi wa mofimu.",
    diagrams: [mofimuJedwali(false), kauliSim("andika", "tendea")],
  },
  principles: [
    {
      kind: "definition",
      title: "Mofimu",
      statement:
        "Mofimu ni kipashio kidogo kabisa cha lugha chenye maana au kazi ya kisarufi.",
    },
    {
      kind: "convention",
      title: "Mpangilio wa viambishi",
      statement:
        "Viambishi awali huja kabla ya mzizi na viambishi tamati baada ya mzizi.",
    },
  ],
  questions: [
    vq({
      key: "kis10-mofimu-1",
      difficulty: "foundation",
      prompt: "Mofimu ni nini?",
      answer: mcq(
        [
          "Sentensi fupi",
          "Kipande kidogo kabisa cha neno chenye maana au kazi",
          "Neno lenye silabi mbili",
          "Aina ya nomino",
        ],
        1,
      ),
      finalAnswer: "Kipande kidogo kabisa cha neno chenye maana au kazi",
      steps: [
        s(
          "Mofimu haigawanyiki zaidi",
          "Ni kipashio kidogo kabisa chenye maana au kazi ya kisarufi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mofimu-2",
      difficulty: "foundation",
      prompt: "Mzizi wa kitenzi “walisoma” ni upi?",
      answer: mcq(["wa-", "-li-", "-a", "-som-"], 3),
      finalAnswer: "-som-",
      steps: [
        s(
          "Wa- ni nafsi, -li- ni wakati na -a ni kiishio",
          "Kinachobaki, -som-, ndicho mzizi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mofimu-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kazi gani ya -tu-?",
      diagram: mofimuJedwali(true),
      answer: mcq(
        [
          "Kiishio",
          "Wakati uliopita",
          "Yambwa ya nafsi ya kwanza wingi",
          "Ukanushi",
        ],
        2,
      ),
      finalAnswer: "Yambwa ya nafsi ya kwanza wingi",
      steps: [
        s(
          "Walituandikia maana yake wao waliandikia sisi",
          "Tu- ni yambwa inayomaanisha sisi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mofimu-4",
      difficulty: "standard",
      prompt: "Katika kitenzi “hatutasoma”, kiambishi ha- ni cha aina gani?",
      answer: mcq(
        [
          "Kiambishi tamati cha wakati",
          "Kiambishi awali cha ukanushi",
          "Kiambishi awali cha yambwa",
          "Mzizi wa kitenzi",
        ],
        1,
      ),
      finalAnswer: "Kiambishi awali cha ukanushi",
      steps: [
        s(
          "Ha- huja mwanzoni mwa kitenzi na huonyesha kukana",
          "Ni kiambishi awali cha ukanushi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mofimu-5",
      difficulty: "standard",
      prompt:
        "Viambishi na mzizi vilivyo kwenye mchoro vikipangwa vizuri hutengeneza kitenzi gani?",
      diagram: sentenceSim(["ha", "tu", "ta", "som", "a"], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["hatasomatu", "hatutasoma", "tuhatasoma", "tahatusoma"], 1),
      finalAnswer: "hatutasoma",
      steps: [
        s(
          "Mpangilio ni ukanushi, nafsi, wakati, mzizi, kiishio",
          "Ha + tu + ta + som + a = hatutasoma.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mofimu-6",
      difficulty: "advanced",
      prompt: "Kitenzi “hawakutuandikia” kina mofimu ngapi?",
      answer: mcq(["Tano", "Sita", "Nane", "Saba"], 3),
      finalAnswer: "Saba",
      steps: [
        s(
          "Gawanya kitenzi: ha-wa-ku-tu-andik-i-a",
          "Ha- ukanushi, wa- nafsi, -ku- wakati uliopita wa ukanushi, -tu- yambwa.",
          "M1",
        ),
        s(
          "Hesabu: andik- mzizi, -i- kauli, -a kiishio",
          "Jumla ni mofimu saba.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Mnyambuliko kamili wa vitenzi                                   */
/* ------------------------------------------------------------------ */

const kauliJedwali = (swali: boolean) =>
  table(
    ["Kauli", "Mfano (pika)", "Maana"],
    [
      ["Kutenda", "pika", "kufanya kitendo"],
      ["Kutendwa", "pikwa", "kufanyiwa kitendo"],
      ["Kutendea", "pikia", "kufanya kwa ajili ya mtu au mahali"],
      ["Kutendeka", "pikika", "kuweza kufanyika"],
      ["Kutendana", "pikana", "kufanyiana kitendo"],
      ["Kutendesha", swali ? "?" : "pikisha", "kusababisha mtu afanye kitendo"],
      ["Kutendewa", "pikiwa", "kufanyiwa kitendo kwa ajili yako"],
      ["Kutendeana", "pikiana", "kufanyiana kwa ajili ya mwenzako"],
      ["Kutendatenda", "pikapika", "kufanya kitendo mara kwa mara"],
    ],
    "Kauli tisa za kitenzi",
  );

const mnyambuliko = makeConcept({
  slug: "k10-mnyambuliko-kamili",
  title: "Mnyambuliko kamili wa vitenzi",
  summary:
    "Mnyambuliko ni kuongeza viambishi tamati kwenye mzizi ili kubadili maana. Jifunze kauli tisa na kanuni za upatanisho wa irabu.",
  lesson: {
    objectives: [
      "Kutaja na kuunda kauli tisa za vitenzi",
      "Kutumia kanuni ya upatanisho wa irabu e/o na a/i/u",
      "Kutumia vitenzi vilivyonyambuliwa katika sentensi zenye maana sahihi",
    ],
    explanation: [
      "Mnyambuliko ni kubadilisha umbo la kitenzi kwa kuongeza viambishi tamati (kauli) ili kupata maana mpya. Kauli kuu ni tisa: kutenda, kutendwa, kutendea, kutendeka, kutendana, kutendesha, kutendewa, kutendeana na kutendatenda. Mzizi wa kitenzi huwa msingi, na kiishio huwa -a.",
      "Kanuni ya upatanisho wa irabu inasema kwamba kama irabu ya mwisho ya mzizi ni e au o, tunatumia -e- katika kutendea, kutendeka na kutendesha, kwa mfano soma huwa somea, someka na somesha. Kama irabu ni a, i au u, tunatumia -i-, kwa mfano pika huwa pikia, pikika na pikisha.",
      "Kutendwa hutumia -w- tu: pikwa, andikwa, chezwa. Kutendana hutumia -an-: pigana, penda huwa pendana. Kutendewa huunganisha -e- au -i- na -w-: pikiwa. Kutendeana huunganisha -i- au -e- na -an-: pikiana. Kutendatenda hurudia kitenzi chote: pikapika, chezacheza.",
      "Tumia kichezeo hapa chini kuona mzizi, kiambishi cha kauli na kiishio vinavyoungana. Katika mtihani wa KCSE hutakiwi kuunda kitenzi tu, bali pia kutaja maana yake kwa Kiswahili sanifu.",
    ],
    keyFacts: [
      {
        title: "Kauli tisa",
        statement:
          "Kutenda, kutendwa, kutendea, kutendeka, kutendana, kutendesha, kutendewa, kutendeana, kutendatenda.",
      },
      {
        title: "Upatanisho wa irabu",
        statement:
          "Mzizi wenye e au o hupata -e-; mzizi wenye a, i au u hupata -i-.",
      },
      { title: "Kutendwa", statement: "Hutumia -w- tu: pikwa, andikwa." },
      { title: "Kutendatenda", statement: "Hurudia kitenzi chote: pikapika." },
    ],
    workedExample: {
      problem:
        "Nyambua kitenzi “soma” katika kauli ya kutendesha na ueleze maana yake.",
      diagram: kauliSim("soma", "tendesha"),
      steps: [
        "Mzizi wa soma ni som-. Irabu ya mwisho ni o, kwa hiyo tunatumia -e-.",
        "Kutendesha hutumia -esh-: som- + -esh- + -a = somesha.",
        "Somesha maana yake ni kusababisha mtu asome, kwa mfano “Mwalimu anawasomesha wanafunzi”.",
      ],
      answer: "somesha: kusababisha mtu asome.",
    },
    commonMistakes: [
      "Kutumia -i- kwa mizizi yenye e au o, kwa mfano kusema “somisha” badala ya “somesha”",
      "Kuongeza irabu kabla ya -w- katika kutendwa, kwa mfano “pikiwa” badala ya “pikwa”",
      "Kuchanganya kutendana (wao kwa wao) na kutendea (kwa ajili ya mtu)",
    ],
    realLifeLink:
      "Unaposema “nisaidie”, “wanasaidiana” au “kitabu kinasomeka”, unatumia kauli za mnyambuliko kila siku.",
    diagrams: [
      kauliJedwali(false),
      kauliSim("pika", "tendwa"),
      kauliSim("cheza", "tendeana"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mnyambuliko",
      statement:
        "Mnyambuliko ni kuongeza viambishi tamati kwenye mzizi wa kitenzi ili kupata maana mpya.",
    },
    {
      kind: "convention",
      title: "Upatanisho wa irabu",
      statement:
        "Irabu ya mwisho ya mzizi ikiwa e au o, kiambishi huwa -e-; vinginevyo huwa -i-.",
    },
  ],
  questions: [
    vq({
      key: "kis10-mnyambuliko-1",
      difficulty: "foundation",
      prompt: "Kauli ya kutendana ya kitenzi “piga” ni ipi?",
      answer: mcq(["pigwa", "pigia", "pigana", "pigika"], 2),
      finalAnswer: "pigana",
      steps: [s("Kutendana hutumia -an-", "pig- + -an- + -a = pigana.", "B1")],
    }),
    vq({
      key: "kis10-mnyambuliko-2",
      difficulty: "foundation",
      prompt: "Kauli ya kutendesha ya kitenzi “soma” ni ipi?",
      answer: mcq(["somesha", "somisha", "somewa", "someka"], 0),
      finalAnswer: "somesha",
      steps: [
        s("Mzizi wenye o hupata -e-", "som- + -esh- + -a = somesha.", "B1"),
      ],
    }),
    vq({
      key: "kis10-mnyambuliko-3",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha kitenzi “andika” katika kauli ya kutendeka. Kitenzi hicho na maana yake ni vipi?",
      diagram: kauliSim("andika", "tendeka", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "andikwa: kufanyiwa kitendo",
          "andikika: kuweza kuandikwa",
          "andikia: kuandika kwa ajili ya mtu",
          "andikana: kuandikiana",
        ],
        1,
      ),
      finalAnswer: "andikika: kuweza kuandikwa",
      steps: [
        s(
          "Mzizi andik- una irabu i",
          "andik- + -ik- + -a = andikika, yaani kinaweza kuandikwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mnyambuliko-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kitenzi gani?",
      diagram: kauliJedwali(true),
      answer: mcq(["pikika", "pikiwa", "pikana", "pikisha"], 3),
      finalAnswer: "pikisha",
      steps: [
        s(
          "Kutendesha kwa pika hutumia -ish-",
          "pik- + -ish- + -a = pikisha.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mnyambuliko-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi iko katika kauli ya kutendana?",
      answer: mcq(
        [
          "Mama alimpikia mgeni.",
          "Ndugu hao wanapendana sana.",
          "Chakula kimepikwa.",
          "Mwalimu anawasomesha wanafunzi.",
        ],
        1,
      ),
      finalAnswer: "Ndugu hao wanapendana sana.",
      steps: [
        s(
          "Wanapendana ina -an-",
          "Kitendo kinafanywa na kila mmoja kwa mwenzake.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-mnyambuliko-6",
      difficulty: "advanced",
      prompt:
        "Mchoro unaonyesha kitenzi “lima” katika kauli ya kutendewa. Kitenzi hicho ni kipi?",
      diagram: kauliSim("lima", "tendewa", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["limwa", "limea", "limiana", "limiwa"], 3),
      finalAnswer: "limiwa",
      steps: [
        s(
          "Mzizi lim- una irabu i, kwa hiyo hutumia -i-",
          "Kutendewa huunganisha -i- na -w-.",
          "M1",
        ),
        s("lim- + -iw- + -a = limiwa", "Kitenzi ni limiwa.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Ukanushaji wa nyakati na hali                                   */
/* ------------------------------------------------------------------ */

const ukanushajiJedwali = table(
  ["Nafsi", "-li-", "-na-", "-ta-", "-me-"],
  [
    ["Mimi", "sikusoma", "sisomi", "sitasoma", "sijasoma"],
    ["Wewe", "hukusoma", "husomi", "hutasoma", "hujasoma"],
    ["Yeye", "hakusoma", "hasomi", "hatasoma", "hajasoma"],
    ["Sisi", "hatukusoma", "hatusomi", "hatutasoma", "hatujasoma"],
    ["Ninyi", "hamkusoma", "hamsomi", "hamtasoma", "hamjasoma"],
    ["Wao", "hawakusoma", "hawasomi", "hawatasoma", "hawajasoma"],
  ],
  "Ukanushaji wa “soma” kwa nafsi na nyakati",
);

const ukanushajiMifano = (swali: boolean) =>
  table(
    ["Uthibitisho", "Ukanushaji"],
    [
      ["Ninalima", "Silimi"],
      ["Ulilima", "Hukulima"],
      ["Tutalima", "Hatutalima"],
      ["Wamelima", swali ? "?" : "Hawajalima"],
    ],
    "Mifano ya ukanushaji",
  );

const ukanushaji = makeConcept({
  slug: "k10-ukanushaji-kamili",
  title: "Ukanushaji wa nyakati na hali",
  summary:
    "Ukanushaji ni kukataa kitendo. Jifunze kukanusha nyakati, hali ya masharti na amri kwa nafsi na ngeli zote.",
  lesson: {
    objectives: [
      "Kukanusha vitenzi katika nyakati -li-, -na-, -ta- na -me-",
      "Kukanusha hali ya masharti (-ki-) na amri",
      "Kukanusha vitenzi vya ngeli zote kwa kutumia kiambishi sahihi",
    ],
    explanation: [
      "Ukanushaji ni kukataa kwamba kitendo kimefanyika, kinafanyika au kitafanyika. Katika Kiswahili, ukanushaji hubadilisha kiambishi cha nafsi na cha wakati, na wakati mwingine kiishio. Nafsi ya kwanza umoja huwa si-, ya pili umoja hu-, ya tatu umoja ha-, ya kwanza wingi hatu-, ya pili wingi ham- na ya tatu wingi hawa-.",
      "Wakati uliopita (-li-) hukanushwa kwa -ku-: alisoma huwa hakusoma. Wakati uliopo (-na-) hupoteza -na- na kiishio huwa -i-: anasoma huwa hasomi. Wakati ujao (-ta-) hubaki -ta- lakini hupata kiambishi cha ukanushi: atasoma huwa hatasoma. Wakati timilifu (-me-) hukanushwa kwa -ja-: amesoma huwa hajasoma.",
      "Hali ya masharti -ki- hukanushwa kwa -sipo-: “Ukisoma utafaulu” huwa “Usiposoma hutafaulu”. Amri ya umoja hukanushwa kwa -si- na kiishio -e: soma huwa usisome.",
      "Katika ngeli zote kiambishi cha ukanushi hufuata ngeli ya nomino: Kitabu kilianguka huwa Kitabu hakikuanguka; Miti ilianguka huwa Miti haikuanguka; Matunda yameiva huwa Matunda hayajaiva. Jedwali hapa chini linaonyesha nafsi zote kwa kitenzi soma.",
    ],
    keyFacts: [
      {
        title: "Uliopita",
        statement: "ha- + -ku-: hakusoma; sikusoma; hatukusoma.",
      },
      {
        title: "Uliopo na ujao",
        statement: "Uliopo: kiishio -i (hasomi). Ujao: hatasoma.",
      },
      { title: "Timilifu", statement: "Hutumia -ja-: hajasoma; sijasoma." },
      {
        title: "Masharti na amri",
        statement: "-ki- huwa -sipo-: usiposoma. Amri: usisome.",
      },
    ],
    workedExample: {
      problem: "Kanusha sentensi: “Wanafunzi wale wamewasomea wazee barua.”",
      diagram: ukanushajiMifano(false),
      steps: [
        "Wakati ni timilifu (-me-). Nafsi ni wao (wa-), na ngeli ni A-WA.",
        "Ukanushaji wa wao ni hawa-, na timilifu hutumia -ja-: hawajawasomea.",
        "Kiishio hubaki -a katika timilifu, kwa hiyo sentensi inakamilika na barua.",
      ],
      answer: "Wanafunzi wale hawajawasomea wazee barua.",
    },
    commonMistakes: [
      "Kutumia -li- katika ukanushaji, kwa mfano “hawalisoma” badala ya “hawakusoma”",
      "Kusahau kubadilisha kiishio kuwa -i katika uliopo, kwa mfano “hasoma” badala ya “hasomi”",
      "Kukanusha ngeli zisizo za A-WA kwa kutumia ha- peke yake, kwa mfano “Kitabu hakianguka” badala ya “hakikuanguka”",
    ],
    realLifeLink:
      "Unapoeleza kwa nini hukuhudhuria mkutano au kukataa ombi, unatumia ukanushaji sahihi kila siku.",
    diagrams: [ukanushajiJedwali, ukanushajiMifano(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Ukanushaji wa nyakati",
      statement:
        "Uliopita hutumia -ku-, uliopo kiishio -i, ujao -ta- na ha-, timilifu -ja-.",
    },
    {
      kind: "convention",
      title: "Masharti na amri",
      statement:
        "-ki- hukanushwa kwa -sipo- na amri kwa -si- pamoja na kiishio -e.",
    },
  ],
  questions: [
    vq({
      key: "kis10-ukanushaji-1",
      difficulty: "foundation",
      prompt: "Ukanushaji wa “Nimesoma” ni upi?",
      answer: mcq(["Sikusoma", "Sisomi", "Sitasoma", "Sijasoma"], 3),
      finalAnswer: "Sijasoma",
      steps: [
        s(
          "Timilifu hukanushwa kwa -ja-",
          "Nafsi ya kwanza umoja huwa si-: sijasoma.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ukanushaji-2",
      difficulty: "foundation",
      prompt: "Andika ukanushaji wa “Watacheza”.",
      answer: text(["Hawatacheza", "hawatacheza."]),
      finalAnswer: "Hawatacheza",
      steps: [
        s(
          "Ujao hukanushwa kwa ha- na -ta-",
          "Wa- huwa hawa-: hawatacheza.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ukanushaji-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa neno gani?",
      diagram: ukanushajiMifano(true),
      answer: mcq(["Hawakulima", "Hawajalima", "Halimi", "Hawatalima"], 1),
      finalAnswer: "Hawajalima",
      steps: [
        s(
          "Wamelima ni timilifu ya nafsi ya tatu wingi",
          "Ukanushaji ni hawa- na -ja-: hawajalima.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ukanushaji-4",
      difficulty: "standard",
      prompt: "Ukanushaji wa “Kitabu kilianguka” ni upi?",
      answer: mcq(
        [
          "Kitabu hakianguka.",
          "Kitabu hakikuanguka.",
          "Kitabu hakitaanguka.",
          "Kitabu hakijaanguka.",
        ],
        1,
      ),
      finalAnswer: "Kitabu hakikuanguka.",
      steps: [
        s(
          "Kitabu ni KI-VI na wakati ni uliopita",
          "Ha- + ki- + -ku- + anguka = hakikuanguka.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ukanushaji-5",
      difficulty: "standard",
      prompt: "Kanusha sentensi: “Ukisoma kwa bidii utafaulu.”",
      answer: mcq(
        [
          "Hukisoma kwa bidii hutafaulu.",
          "Usiposoma kwa bidii hutafaulu.",
          "Ukisoma kwa bidii hutafaulu.",
          "Usisome kwa bidii utafaulu.",
        ],
        1,
      ),
      finalAnswer: "Usiposoma kwa bidii hutafaulu.",
      steps: [
        s(
          "-ki- hukanushwa kwa -sipo-",
          "Usiposoma; na utafaulu huwa hutafaulu.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-ukanushaji-6",
      difficulty: "advanced",
      prompt:
        "Andika ukanushaji wa sentensi hii kwa nafsi ya tatu wingi: “Wanafunzi wale wamewasomea wazee barua.”",
      answer: text([
        "Wanafunzi wale hawajawasomea wazee barua",
        "Wanafunzi wale hawajawasomea wazee barua.",
      ]),
      finalAnswer: "Wanafunzi wale hawajawasomea wazee barua.",
      steps: [
        s(
          "Wakati ni timilifu, nafsi ni wa-",
          "Ukanushaji ni hawa- + -ja-.",
          "M1",
        ),
        s("Yambwa wa- na kauli -e- hubaki", "Hawajawasomea.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Uchanganuzi wa sentensi                                         */
/* ------------------------------------------------------------------ */

const sehemuJedwali = (swali: boolean) =>
  table(
    ["Kiima", "Kiarifu"],
    [
      ["Mkulima mzee", "analima shamba lake"],
      ["Wanafunzi wa Kidato cha Pili", swali ? "?" : "wanasoma maktabani"],
      ["Mama yangu", "alinunua samaki sokoni"],
    ],
    "Kiima na kiarifu katika sentensi",
  );

const hatuaZaUchanganuzi = flow(
  "Kuchanganua sentensi",
  [
    [
      "Tafuta kitenzi",
      "Kitenzi ndicho kiini cha kiarifu: anasoma, alinunua.",
      "cog",
    ],
    ["Tafuta kiima", "Uliza nani au nini kinatenda kitendo hicho.", "people"],
    [
      "Tafuta yambwa",
      "Uliza kitendo kimemfanyia nani au nini; ni lengo la kitenzi.",
      "box",
    ],
    [
      "Tafuta chagizo",
      "Maneno yanayoeleza wapi, lini au jinsi, kama sokoni na jana.",
      "timer",
    ],
  ],
  { caption: "Hatua nne za kuchanganua sentensi." },
);

const uchanganuzi = makeConcept({
  slug: "k10-uchanganuzi",
  title: "Uchanganuzi wa sentensi: kiima na kiarifu",
  summary:
    "Sentensi ina sehemu kuu mbili: kiima na kiarifu. Jifunze kuzitambua, pamoja na yambwa, chagizo na aina za sentensi.",
  lesson: {
    objectives: [
      "Kutambua kiima, kiarifu, yambwa na chagizo katika sentensi",
      "Kutofautisha sentensi sahili, ambatani na changamano",
      "Kuchanganua sentensi kwa kutumia hatua za uchanganuzi",
    ],
    explanation: [
      "Sentensi ni kikundi cha maneno chenye kiima na kiarifu, kinachotoa maana kamili. Kiima ni sehemu inayotaja anayetenda au anayezungumziwa; kiarifu ni sehemu inayoeleza kinachofanywa au hali yake. Katika “Mkulima mzee analima shamba”, kiima ni “Mkulima mzee” na kiarifu ni “analima shamba”.",
      "Kiarifu kinaweza kuwa na yambwa na chagizo. Yambwa ni neno linalopokea kitendo, kwa mfano “shamba” katika “analima shamba”. Chagizo ni neno au kikundi kinachoeleza wapi, lini au jinsi, kwa mfano “jana” au “sokoni”. Katika “Mama alinunua samaki sokoni”, samaki ni yambwa na sokoni ni chagizo cha mahali.",
      "Aina za sentensi hutegemea idadi ya vishazi. Sentensi sahili ina kishazi kimoja huru: “Juma amefika.” Sentensi ambatani ina vishazi huru viwili au zaidi vilivyounganishwa na na, lakini, au: “Juma alisoma, lakini Atieno alicheza.” Sentensi changamano ina kishazi huru na kishazi tegemezi: “Mwalimu aliyetufundisha jana ameugua.” Kishazi tegemezi (aliyetufundisha jana) hakiwezi kusimama peke yake.",
      "Ili kuchanganua sentensi, fuata hatua za mchoro hapa chini. Anza na kitenzi, kisha tafuta kiima kwa kuuliza nani au nini anatenda, kisha yambwa na chagizo. Jaribu pia kupanga maneno ya sentensi kwa kichezeo cha sentensi ili kuona mpangilio wa kawaida.",
    ],
    keyFacts: [
      {
        title: "Kiima",
        statement:
          "Sehemu ya sentensi inayotaja anayetenda au anayezungumziwa.",
      },
      {
        title: "Kiarifu",
        statement: "Sehemu inayoeleza kitendo au hali, na huwa na kitenzi.",
      },
      {
        title: "Yambwa na chagizo",
        statement:
          "Yambwa hupokea kitendo; chagizo hueleza wapi, lini au jinsi.",
      },
      {
        title: "Aina za sentensi",
        statement:
          "Sahili (kishazi kimoja), ambatani (vishazi huru) na changamano (huru na tegemezi).",
      },
    ],
    workedExample: {
      problem: "Changanua sentensi: “Mama yangu alinunua samaki sokoni jana.”",
      diagram: sentenceSim(
        ["Mama", "yangu", "alinunua", "samaki", "sokoni", "jana."],
        { hint: "Panga maneno kwa mpangilio wa kawaida wa sentensi." },
      ),
      steps: [
        "Kitenzi ni alinunua. Kiima ni “Mama yangu” (nani alinunua?).",
        "Yambwa ni “samaki” (alinunua nini?).",
        "Chagizo ni “sokoni” (wapi?) na “jana” (lini?). Sentensi ni sahili kwa sababu ina kishazi kimoja.",
      ],
      answer:
        "Kiima: Mama yangu; kiarifu: alinunua samaki sokoni jana; yambwa: samaki; chagizo: sokoni, jana.",
    },
    commonMistakes: [
      "Kuweka kitenzi katika kiima, ilhali kitenzi hukaa katika kiarifu",
      "Kuchanganya yambwa na chagizo: yambwa hupokea kitendo, chagizo huonyesha mahali, wakati au jinsi",
      "Kudhani sentensi yenye “aliyetufundisha” ni ambatani, ilhali ni changamano kwa sababu ina kishazi tegemezi",
    ],
    realLifeLink:
      "Uchanganuzi wa sentensi hukusaidia kujibu maswali ya KCSE na kuandika sentensi sahihi, zenye maana kamili, katika insha.",
    diagrams: [
      sehemuJedwali(false),
      hatuaZaUchanganuzi,
      img(
        LANG_IMG.library,
        "Wanafunzi wakisoma maktabani",
        "Sentensi nyingi za kitabu huchanganuzwa kwa kutafuta kiima na kiarifu.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentensi",
      statement:
        "Sentensi ni kikundi cha maneno chenye kiima na kiarifu na kinachotoa maana kamili.",
    },
    {
      kind: "definition",
      title: "Kishazi tegemezi",
      statement:
        "Kishazi tegemezi hakiwezi kusimama peke yake kama sentensi kamili.",
    },
  ],
  questions: [
    vq({
      key: "kis10-uchanganuzi-1",
      difficulty: "foundation",
      prompt: "Kiima ni sehemu gani ya sentensi?",
      answer: mcq(
        [
          "Sehemu inayoeleza mahali",
          "Sehemu inayotaja anayetenda au anayezungumziwa",
          "Sehemu yenye kiunganishi tu",
          "Sehemu ya mwisho ya sentensi",
        ],
        1,
      ),
      finalAnswer: "Sehemu inayotaja anayetenda au anayezungumziwa",
      steps: [
        s(
          "Kiima hujibu swali nani au nini",
          "Hutaja anayetenda au anayezungumziwa.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-uchanganuzi-2",
      difficulty: "foundation",
      prompt: "Katika sentensi “Mkulima mzee analima shamba”, kiarifu ni kipi?",
      answer: mcq(["Mkulima mzee", "Mkulima", "analima shamba", "mzee"], 2),
      finalAnswer: "analima shamba",
      steps: [
        s("Kiarifu kina kitenzi", "Analima shamba ndicho kiarifu.", "B1"),
      ],
    }),
    vq({
      key: "kis10-uchanganuzi-3",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa kiarifu gani cha sentensi “Wanafunzi wa Kidato cha Pili ...”?",
      diagram: sehemuJedwali(true),
      answer: mcq(
        ["wanasoma maktabani", "Kidato cha Pili", "wa Kidato", "maktabani tu"],
        0,
      ),
      finalAnswer: "wanasoma maktabani",
      steps: [
        s(
          "Kiarifu kina kitenzi wanasoma",
          "Kiarifu ni wanasoma maktabani.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-uchanganuzi-4",
      difficulty: "standard",
      prompt:
        "Katika sentensi “Mama alinunua samaki sokoni”, yambwa ni neno gani?",
      answer: mcq(["Mama", "sokoni", "alinunua", "samaki"], 3),
      finalAnswer: "samaki",
      steps: [
        s(
          "Uliza alinunua nini?",
          "Jibu ni samaki; ndiye anayepokea kitendo.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-uchanganuzi-5",
      difficulty: "standard",
      prompt: "Soma sentensi. Ni aina gani ya sentensi?",
      diagram: passage(
        "prose",
        ["Juma alisoma kitabu, lakini Atieno alicheza uwanjani."],
        { title: "Sentensi" },
      ),
      answer: mcq(["Sahili", "Changamano", "Ambatani", "Ya amri"], 2),
      finalAnswer: "Ambatani",
      steps: [
        s(
          "Ina vishazi huru viwili vilivyounganishwa na lakini",
          "Kila kishazi kinaweza kusimama peke yake; ni sentensi ambatani.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-uchanganuzi-6",
      difficulty: "advanced",
      prompt:
        "Katika sentensi “Mwalimu aliyetufundisha jana ameugua”, kishazi tegemezi ni kipi?",
      answer: mcq(
        [
          "Mwalimu ameugua",
          "ameugua",
          "aliyetufundisha jana",
          "Mwalimu aliyetufundisha",
        ],
        2,
      ),
      finalAnswer: "aliyetufundisha jana",
      steps: [
        s(
          "Kishazi tegemezi hakisimami peke yake",
          "Aliyetufundisha jana kina kirejeshi -ye- na hakina maana kamili.",
          "M1",
        ),
        s(
          "Kishazi huru ni Mwalimu ameugua",
          "Kwa hiyo sentensi ni changamano.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Upatanisho wa kisarufi katika ngeli zote                        */
/* ------------------------------------------------------------------ */

const ngeliZoteJedwali = (swali: boolean) =>
  table(
    ["Ngeli", "Umoja", "Wingi"],
    [
      ["A-WA", "Mtoto wangu mzuri amefika.", "Watoto wangu wazuri wamefika."],
      [
        "KI-VI",
        "Kiti changu kizuri kimeanguka.",
        "Viti vyangu vizuri vimeanguka.",
      ],
      [
        "LI-YA",
        "Tunda langu zuri limeanguka.",
        "Matunda yangu mazuri yameanguka.",
      ],
      ["U-I", "Mti wangu mzuri umeanguka.", "Miti yangu mizuri imeanguka."],
      [
        "I-ZI",
        "Nyumba yangu nzuri imeanguka.",
        "Nyumba zangu nzuri zimeanguka.",
      ],
      [
        "U-ZI",
        "Ukuta wangu mzuri umeanguka.",
        swali ? "?" : "Kuta zangu nzuri zimeanguka.",
      ],
      [
        "YA-YA",
        "Maji yangu mazuri yamemwagika.",
        "Maji yangu mazuri yamemwagika.",
      ],
    ],
    "Upatanisho katika ngeli saba",
  );

const upatanisho = makeConcept({
  slug: "k10-upatanisho-ngeli",
  title: "Upatanisho wa kisarufi katika ngeli zote",
  summary:
    "Upatanisho ni kufanana kwa viambishi vya kivumishi, kimilikishi, kionyeshi na kitenzi na ngeli ya nomino. Jifunze ngeli saba.",
  lesson: {
    objectives: [
      "Kutambua ngeli ya nomino kutokana na viambishi vyake",
      "Kupatanisha nomino, kivumishi, kimilikishi na kitenzi katika ngeli zote",
      "Kurekebisha sentensi zenye makosa ya upatanisho",
    ],
    explanation: [
      "Upatanisho wa kisarufi ni mfumo ambapo nomino huamua viambishi vya maneno mengine katika sentensi. Maneno yanayopatana na nomino ni kivumishi (mzuri), kimilikishi (wangu), kionyeshi (huyu) na kitenzi (amefika). Nomino ikibadilika, viambishi vyote hubadilika.",
      "Ngeli saba muhimu ni A-WA (mtoto-watoto), KI-VI (kiti-viti), LI-YA (tunda-matunda), U-I (mti-miti), I-ZI (nyumba-nyumba), U-ZI (ukuta-kuta) na YA-YA (maji). A-WA hutumia a- na wa- kwenye kitenzi. KI-VI hutumia ki- na vi-. LI-YA hutumia li- na ya-. U-I hutumia u- na i-. I-ZI hutumia i- na zi-. U-ZI hutumia u- na zi-. YA-YA hutumia ya- tu.",
      "Nomino za U-ZI huanza na u- katika umoja na hupoteza u- katika wingi, na wakati mwingine konsonanti hubadilika, kwa mfano ukuta-kuta, ulimi-ndimi, wimbo-nyimbo, uso-nyuso na ua-nyua. Nomino za YA-YA ni maneno yasiyohesabika kama maji, mafuta na maziwa; huchukua ya- kwenye kitenzi.",
      "Tumia kichezeo cha ngeli hapa chini kuona jinsi sentensi inavyobadilika. Katika mtihani wa KCSE, kosa la upatanisho hupoteza alama nyingi, kwa hiyo hakikisha kila neno katika sentensi linapatana na nomino kuu.",
    ],
    keyFacts: [
      {
        title: "Upatanisho",
        statement:
          "Kivumishi, kimilikishi, kionyeshi na kitenzi hupata viambishi vya ngeli ya nomino.",
      },
      {
        title: "A-WA na KI-VI",
        statement: "A-WA: a- na wa-. KI-VI: ki- na vi-.",
      },
      { title: "LI-YA na U-I", statement: "LI-YA: li- na ya-. U-I: u- na i-." },
      {
        title: "I-ZI, U-ZI na YA-YA",
        statement: "I-ZI: i- na zi-. U-ZI: u- na zi-. YA-YA: ya-.",
      },
    ],
    workedExample: {
      problem: "Andika kwa wingi: “Ukuta wangu mzuri umeanguka.”",
      diagram: ngeliSim("U-ZI", "wingi"),
      steps: [
        "Ukuta uko katika ngeli ya U-ZI. Wingi wake ni kuta.",
        "Kimilikishi cha wingi ni zangu, kivumishi ni nzuri na kitenzi huanza na zi-.",
      ],
      answer: "Kuta zangu nzuri zimeanguka.",
    },
    commonMistakes: [
      "Kuchanganya U-I na U-ZI: wingi wa mti ni miti (U-I), lakini wingi wa ukuta ni kuta (U-ZI)",
      "Kutumia ya- kwa nomino ya I-ZI, kwa mfano “Nyumba yangu nzuri imeanguka” si “Nyumba zangu nzuri imeanguka”",
      "Kusahau kubadilisha kivumishi na kitenzi nomino inapokuwa wingi",
    ],
    realLifeLink:
      "Upatanisho sahihi hukufanya uonekane mahiri katika hotuba, ripoti na insha, na hukuokoa alama katika mtihani wa Kiswahili.",
    diagrams: [
      ngeliZoteJedwali(false),
      ngeliSim("I-ZI", "umoja"),
      ngeliSim("YA-YA", "umoja"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Upatanisho wa kisarufi",
      statement:
        "Upatanisho ni kufanana kwa viambishi vya maneno ya sentensi na ngeli ya nomino kuu.",
    },
    {
      kind: "convention",
      title: "Wingi wa U-ZI",
      statement:
        "Nomino za U-ZI hupoteza u- katika wingi, kwa mfano ukuta-kuta, na hupatana na zi-.",
    },
  ],
  questions: [
    vq({
      key: "kis10-upatanisho-1",
      difficulty: "foundation",
      prompt: "Ni sentensi ipi ina upatanisho sahihi?",
      answer: mcq(
        [
          "Mtoto wangu mzuri wamefika.",
          "Mtoto wangu mzuri amefika.",
          "Mtoto yangu mzuri amefika.",
          "Mtoto wangu wazuri amefika.",
        ],
        1,
      ),
      finalAnswer: "Mtoto wangu mzuri amefika.",
      steps: [
        s("Mtoto ni A-WA umoja", "Viambishi ni wangu, mzuri na a-.", "B1"),
      ],
    }),
    vq({
      key: "kis10-upatanisho-2",
      difficulty: "foundation",
      prompt: "Nomino “ukuta” iko katika ngeli gani?",
      answer: mcq(["U-I", "U-ZI", "I-ZI", "LI-YA"], 1),
      finalAnswer: "U-ZI",
      steps: [
        s(
          "Ukuta huanza na u- na wingi wake ni kuta",
          "Nomino hizo ziko katika ngeli ya U-ZI.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-upatanisho-3",
      difficulty: "standard",
      prompt:
        "Mchoro unaonyesha nomino ya ngeli ya LI-YA kwa wingi. Kitenzi cha sentensi hiyo huanza na kiambishi kipi?",
      diagram: ngeliSim("LI-YA", "wingi", {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(["li-", "ya-", "zi-", "vi-"], 1),
      finalAnswer: "ya-",
      steps: [
        s(
          "Wingi wa LI-YA hupatana na ya-",
          "Matunda yangu mazuri yameanguka.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-upatanisho-4",
      difficulty: "standard",
      prompt:
        "Tazama jedwali. Mahali palipoandikwa ? panapaswa kuandikwa sentensi gani?",
      diagram: ngeliZoteJedwali(true),
      answer: mcq(
        [
          "Ukuta zangu nzuri zimeanguka.",
          "Kuta zangu nzuri zimeanguka.",
          "Kuta wangu mzuri umeanguka.",
          "Kuta yangu nzuri imeanguka.",
        ],
        1,
      ),
      finalAnswer: "Kuta zangu nzuri zimeanguka.",
      steps: [
        s(
          "Wingi wa ukuta ni kuta (U-ZI)",
          "Viambishi vya wingi ni zangu, nzuri na zi-.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kis10-upatanisho-5",
      difficulty: "standard",
      prompt: "Ni sentensi ipi iko sahihi?",
      answer: mcq(
        [
          "Maji haya mazuri yamemwagika.",
          "Maji haya mazuri imemwagika.",
          "Maji hii nzuri yamemwagika.",
          "Maji hawa wazuri wamemwagika.",
        ],
        0,
      ),
      finalAnswer: "Maji haya mazuri yamemwagika.",
      steps: [s("Maji ni YA-YA", "Viambishi ni haya, mazuri na ya-.", "B1")],
    }),
    vq({
      key: "kis10-upatanisho-6",
      difficulty: "advanced",
      prompt: "Badilisha sentensi kuwa wingi: “Ukuta ule mrefu ulianguka.”",
      answer: mcq(
        [
          "Kuta zile ndefu zilianguka.",
          "Kuta zile mirefu ilianguka.",
          "Ukuta zile ndefu zilianguka.",
          "Kuta zile ndefu ilianguka.",
        ],
        0,
      ),
      finalAnswer: "Kuta zile ndefu zilianguka.",
      steps: [
        s(
          "Ukuta ni U-ZI; wingi ni kuta",
          "Kionyeshi ni zile na kivumishi ni ndefu.",
          "M1",
        ),
        s("Kitenzi huanza na zi-", "Zilianguka.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kipengele                                                          */
/* ------------------------------------------------------------------ */

export const sarufi10: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "maneno",
      title: "Maneno",
      description: "Aina nane za maneno; mofimu na viambishi.",
      concepts: [ainaZaManeno, mofimu],
    },
    {
      slug: "vitenzi",
      title: "Vitenzi",
      description:
        "Mnyambuliko kamili wa vitenzi; ukanushaji wa nyakati na hali.",
      concepts: [mnyambuliko, ukanushaji],
    },
    {
      slug: "sentensi",
      title: "Sentensi",
      description:
        "Uchanganuzi wa sentensi; upatanisho wa kisarufi katika ngeli zote.",
      concepts: [uchanganuzi, upatanisho],
    },
  ],
};
