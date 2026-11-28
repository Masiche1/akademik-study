import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";

/* KICD Kiswahili Gredi ya 9 — mkondo mpya: Nyakati za vitenzi, viwakilishi na viunganishi.
 * Sub-mkondo 1: Nyakati za Vitenzi (uliopita, uliopo, ujao na tegemezi).
 * Sub-mkondo 2: Viwakilishi na Viunganishi.
 * Hakuna mada hii iliyofunzwa katika makundi mengine ya gredi hii. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const nyakatiTable = table(
  ["Wakati", "Kiambishi", "Mfano", "Maana"],
  [
    ["Uliopita", "-li-", "alisoma", "kitendo kilichofanyika zamani"],
    ["Timilifu", "-me-", "amesoma", "kitendo kimekamilika"],
    ["Uliopo", "-na-", "anasoma", "kitendo kinaendelea sasa"],
    ["Mazoea", "hu-", "husoma", "kitendo kinachofanyika mara kwa mara"],
    ["Ujao", "-ta-", "atasoma", "kitendo kitakachofanyika"],
  ],
  "Nyakati kuu za vitenzi",
);

const nyakatiFlow = table(
  ["Kiambishi", "Wakati", "Mfano"],
  [
    ["-li-", "uliopita", "aliimba, nilifanya, walicheza"],
    ["-me-", "timilifu", "amefika, nimekula, zimeshikamana"],
    ["-na-", "uliopo", "anasoma, tunacheza, zinanyesha"],
    ["-ta-", "ujao", "atakwenda, nitakuja, watakula"],
    ["hu-", "mazoea", "hucheza, husoma, hula"],
  ],
  "Kiambishi cha wakati na mfano wake",
);

const viwakilishiTable = table(
  ["Aina", "Mifano", "Mtendaji"],
  [
    ["Nafisi", "mimi, wewe, yeye, sisi, ninyi, wao", "mtu au kikundi"],
    ["Umiliki", "wangu, wako, wake, wetu, wenu, wao", "mwenye kitu"],
    ["Kidokezo", "huyu, hiki, hili, huu, hii, haya", "huonyesha mtu au kitu"],
    ["Swali", "nani, gani, wapi, lini, ngapi", "kuuliza"],
    ["Wingi", "wote, vyote, yote, zote", "kila kitu au kila mtu"],
  ],
  "Aina za viwakilishi",
);

const viunganishiTable = table(
  ["Kiunganishi", "Kuhusisha", "Mfano"],
  [
    ["na", "kuongeza", "Amina na Juma wamefika."],
    ["au", "uchaguzi", "Chukua mkate au mkate wa ngano."],
    ["lakini", "kutofautisha", "Alinunua kitabu lakini hakulileta."],
    ["ingawa", "kinyume kinachokubaliwa", "Ingawa mvua ilinyesha, tulikwenda."],
    ["kwa vile / kwa sababu", "sababu", "Alisahau kitabu kwa sababu hakulikuta."],
    ["kisha / tena", "mfuatano", "Tulicheza kisha tukasoma."],
  ],
  "Viunganishi vya kawaida",
);

/* ================================================================== */
/* MKONDO: NYAKATI ZA VITENZI NA VIWAKILISHI NA VIUNGANISHI             */
/* ================================================================== */

export const kiswahili9ExpandB: StrandSeed = {
  slug: "nyakati-viwakilishi",
  title: "Nyakati za Vitenzi na Viwakilishi",
  subStrands: [
    /* ---------------------------------------------------------------- */
    /* 1. NYAKATI ZA VITENZI                                            */
    /* ---------------------------------------------------------------- */
    {
      slug: "nyakati",
      title: "Nyakati za Vitenzi",
      description:
        "Nyakati za wakati uliopita, uliopo na ujao, na nyakati za tegemezi.",
      concepts: [
        /* -------------------------------------------------------------- */
        /* Nyakati za wakati uliopita na uliopo                          */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9b-nyakati-uliopita-ulipo",
          title: "Nyakati za wakati uliopita na uliopo",
          summary:
            "Vitambulisho na matumizi ya nyakati -li-, -me-, -na-, -a- na hu- kwenye vitenzi.",
          lesson: {
            objectives: [
              "Kutambua kiambishi cha wakati kwenye kitenzi",
              "Kueleza tofauti kati ya wakati uliopita, uliopo na mazoea",
              "Kutumia nyakati kwa usahihi katika sentensi",
            ],
            explanation: [
              "Nyakati ni kipindi au muda maalum wa kitendo kutokea. Lugha ya Kiswahili ina nyakati kadhaa zinazowakilishwa na viambishi vya wakati vilivyomo ndani ya kitenzi. Kiambishi cha wakati huja baada ya kiambishi cha nafsi na kabla ya mzizi wa kitenzi.",
              "Wakati uliopita hutumia kiambishi -li-: aliimba, nilifanya, walicheza. Hurejelea kitendo kilichofanyika muda mrefu uliopita. Wakati timilifu hutumia -me-: amefika, nimeshakuja, zimeshikamana; hurejelea kitendo ambacho kimekamilika sasa hivi au muda usio mrefu.",
              "Wakati uliopo hutumia -na-: anasoma, tunacheza, inanyesha; kitendo kinaendelea sasa. Wakati usiodhihirika hutumia -a-: 'Baba atusubiri nyumbani', 'Vitabu vyako vyote vyachomeka'; kitendo kinaendelea bila wakati mahususi. Wakati wa mazoea hutumia hu-: hutibu, huzaa, hula; kitendo kinachofanyika mara kwa mara au kila siku.",
              "Kuna tofauti kubwa kati ya -li- na -me-: -li- ni kitendo kilichokamilika zamani (alifika), ilhali -me- ni kitendo kilichokamilika karibuni (amefika). Pia kuna tofauti kati ya -na- (kitendo kinaendelea sasa) na hu- (kitendo cha kawaida au cha kurudiawa).",
            ],
            keyFacts: [
              {
                title: "-li-",
                statement: "Wakati uliopita: kitendo kilichofanyika zamani.",
              },
              {
                title: "-me-",
                statement: "Wakati timilifu: kitendo kimekamilika.",
              },
              {
                title: "-na-",
                statement: "Wakati uliopo: kitendo kinaendelea sasa.",
              },
              {
                title: "hu-",
                statement: "Wakati wa mazoea: kitendo kinachofanyika mara kwa mara.",
              },
            ],
            workedExample: {
              problem:
                "Tambua wakati wa kitenzi 'amelewa' katika sentensi: 'Mwanafunzi amelewa somo la maths.'",
              diagram: nyakatiTable,
              steps: [
                "Tenganisha kitenzi: a - me - lewa.",
                "kiambishi -me- linaonyesha wakati timilifu.",
                "Hivyo kitendo kimekamilika: amelewa = amemaliza kuelewa.",
              ],
              answer: "Wakati timilifu",
            },
            commonMistakes: [
              "Kuchanganya -li- na -me-; -li- ni zamani, -me- ni kukamilika karibuni",
              "Kuchanganya -na- na hu-; -na- ni sasa, hu- ni mazoea",
              "Kusahau kuwa kiambishi cha wakati huja baada ya kiambishi cha nafsi",
            ],
            realLifeLink:
              "Unapotamka 'Nilisoma kitabu jana' na 'Nimesoma kitabu leo', unatumia nyakati tofauti; unatumia pia 'Ninasoma' na 'Husoma kila siku'.",
            diagrams: [nyakatiTable, nyakatiFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Wakati uliopita",
              statement: "-li- humaanisha kitendo kilichofanyika zamani.",
            },
            {
              kind: "convention",
              title: "Wakati timilifu",
              statement: "-me- humaanisha kitendo kimekamilika.",
            },
          ],
          questions: [
            q1(
              "k9b-nya1-01",
              "foundation",
              "Ni kiambishi gani cha wakati kinachotumiwa kwa wakati uliopita?",
              mcq(["-na-", "-li-", "-ta-", "hu-"], 1),
              "-li-",
              ["-li- huonyesha kitendo kilichofanyika zamani."],
            ),
            q1(
              "k9b-nya1-02",
              "foundation",
              "'Alikuja' ni kitenzi cha wakati gani?",
              mcq(["uliopo", "uliopita", "ujao", "mazoea"], 1),
              "uliopita",
              ["-li- ni wakati uliopita."],
            ),
            q1(
              "k9b-nya1-03",
              "foundation",
              "Ni kitenzi gani kinatumia wakati timilifu (-me-)?",
              mcq(["anasoma", "amesoma", "atasoma", "husoma"], 1),
              "amesoma",
              ["amesoma = a-me-soma, kitendo kimekamilika."],
            ),
            q1(
              "k9b-nya1-04",
              "foundation",
              "'Anacheza' inaonyesha wakati gani?",
              mcq(["uliopita", "timilifu", "uliopo", "ujao"], 2),
              "uliopo",
              ["-na- ni wakati uliopo; kitendo kinaendelea sasa."],
            ),
            q1(
              "k9b-nya1-05",
              "foundation",
              "Ni kitenzi gani ni cha wakati wa mazoea?",
              mcq(["huzalisha", "ezalisha", "atanunua", "analima"], 0),
              "huzalisha",
              ["hu- ni wakati wa mazoea: huzalisha, hutibu, huzaa."],
            ),
            q1(
              "k9b-nya1-06",
              "standard",
              "Tathmini: 'Nimekula' na 'Nilila' — ni tofauti gani?",
              mcq(
                [
                  "Zote mbili ni wakati uliopita",
                  "'Nimekula' ni timilifu, 'Nilila' ni uliopita wa zamani",
                  "'Nimekula' ni ujao, 'Nilila' ni uliopo",
                  "Hakuna tofauti",
                ],
                1,
              ),
              "'Nimekula' ni timilifu, 'Nilila' ni uliopita wa zamani",
              ["-me- ni timilifu, -li- ni wakati uliopita wa zamani."],
            ),
            q1(
              "k9b-nya1-07",
              "foundation",
              "Ni kitenzi gani kinatumia wakati uliopo?",
              mcq(["alifunga", "amefungwa", "anafungwa", "atofungwa"], 2),
              "anafungwa",
              ["anafungwa = a-na-fungwa, kitendo kinaendelea sasa."],
            ),
            q1(
              "k9b-nya1-08",
              "foundation",
              "'Walikuchekesha' ni kitenzi cha wakati gani?",
              mcq(["uliopo", "timilifu", "ujayo", "uliopita"], 3),
              "uliopita",
              ["-li- ni wakati uliopita."],
            ),
            q1(
              "k9b-nya1-09",
              "foundation",
              "Ni kitenzi gani ni cha wakati timilifu?",
              mcq(["alitunza", "amealika", "atatusha", "hutembelea"], 1),
              "amealika",
              ["amealika = a-me-alika, kitendo kimekamilika."],
            ),
            q1(
              "k9b-nya1-10",
              "standard",
              "Je, 'Hubuni vitunda' ni wakati gani?",
              mcq(["uliopita", "timilifu", "ujayo", "mazoea"], 3),
              "mazoea",
              ["hu- ni wakati wa mazoea: kitendo kinachofanyika mara kwa mara."],
            ),
            q1(
              "k9b-nya1-11",
              "standard",
              "Ni kitenzi gani ni cha wakati uliopita?",
              mcq(["anatengeneza", "ameunda", "lilitengenezwa", "utengenezwa"], 2),
              "lilitengenezwa",
              ["lilitengenezwa = li-li-tengenezwa, wakati uliopita."],
            ),
            q1(
              "k9b-nya1-12",
              "standard",
              "'Tumesoma' ina kiambishi gani cha wakati?",
              mcq(["-li-", "-na-", "-me-", "-ta-"], 2),
              "-me-",
              ["tu-me-soma: wakati timilifu."],
            ),
            q1(
              "k9b-nya1-13",
              "advanced",
              "Changanua tofauti kati ya 'Alisoma kitabu' na 'Amekula kitabu'.",
              mcq(
                [
                  "Zote mbili ni wakati uliopita",
                  "'Alisoma' ni wakati uliopita wa zamani, 'Amekula' ni kitendo kilichokamilika karibuni",
                  "'Alisoma' ni wakati uliopo, 'Amekula' ni ujao",
                  "Hakuna tofauti",
                ],
                1,
              ),
              "'Alisoma' ni wakati uliopita wa zamani, 'Amekula' ni kitendo kilichokamilika karibuni",
              ["-li- ni zamani, -me- ni kukamilika karibuni."],
            ),
            q1(
              "k9b-nya1-14",
              "standard",
              "Ni kitenzi gani kinatumia -a- (wakati usiodhihirika)?",
              mcq(["afunza", "anasoma", "atasoma", "amefika"], 0),
              "afunza",
              ["-a- ni wakati usiodhihirika: 'Mwalimu afunza Kiswahili.'"],
            ),
            q1(
              "k9b-nya1-15",
              "standard",
              "Je, 'Hula chakula kila siku' ni wakati gani?",
              mcq(["uliopita", "timilifu", "ujayo", "mazoea"], 3),
              "mazoea",
              ["hu- ni wakati wa mazoea."],
            ),
            q1(
              "k9b-nya1-16",
              "advanced",
              "Ni kitenzi gani ni cha wakati uliopo?",
              mcq(["aliimba", "anaimba", "ataimba", "huimba"], 1),
              "anaimba",
              ["anaimba = a-na-imba, wakati uliopo."],
            ),
            bq({
              key: "k9b-nya1-17",
              difficulty: "foundation",
              prompt:
                "Andika kitenzi 'kula' kwa wakati uliopita, timilifu na uliopo kwa nafsi ya kwanza ya umoja (mimi).",
              answer: text([
                "nilila nimekula ninakula",
                "nilila nimekula ninakula",
              ]),
              finalAnswer: "nilila, nimekula, ninakula",
              steps: [
                ["Wakati uliopita", "ni-li-la", "B1"],
                ["Wakati timilifu", "ni-me-la", "B1"],
                ["Wakati uliopo", "ni-na-la", "B1"],
              ],
            }),
            bq({
              key: "k9b-nya1-18",
              difficulty: "standard",
              prompt:
                "Tambua wakati wa kitenzi 'zimefunga' na 'zimefungwa' na eleza tofauti yake.",
              answer: text([
                "zimefunga ni wakati timilifu na zimefungwa ni wakati timilifu pia",
                "zimefunga ni wakati timilifu, zimefungwa ni wakati timilifu",
                "zimefunga ni wakati uliopita, zimefungwa ni wakati timilifu",
              ]),
              finalAnswer:
                "Zote ni wakati timilifu; -me- huonyesha kitendo kimekamilika",
              steps: [
                ["Tenganisha", "zi-me-funga / zi-me-fungwa", "B1"],
                ["Kiambishi", "-me- ni wakati timilifu", "A1"],
              ],
            }),
            bq({
              key: "k9b-nya1-19",
              difficulty: "standard",
              prompt:
                "Tathmini sentensi: 'Mwalimu hufundisha wanafunzi kila siku.' Je, ni wakati gani na kwa nini?",
              answer: text([
                "wakati wa mazoea kwa sababu kitendo kinachofanyika mara kwa mara",
                "mazoea kwa sababu hufundisha ni kitendo cha kawaida",
              ]),
              finalAnswer:
                "Wakati wa mazoea; hu- huonyesha kitendo kinachofanyika mara kwa mara",
              steps: [
                ["Tambua kiambishi", "hu- ni wakati wa mazoea", "B1"],
                ["Toa sababu", "kitendo kinachofanyika kila siku", "A1"],
              ],
            }),
            bq({
              key: "k9b-nya1-20",
              difficulty: "advanced",
              prompt:
                "Andika sentensi mbili zinazotumia wakati uliopita na wakati timilifu kwa kitenzi 'fika'.",
              answer: text([
                "alifika ameja",
                "alifika ameja",
              ]),
              finalAnswer: "Alifika (uliopita); Ameja (timilifu)",
              steps: [
                ["Uliopita", "a-li-fika", "A1"],
                ["Timilifu", "a-me-ja", "A1"],
              ],
            }),
            bq({
              key: "k9b-nya1-21",
              difficulty: "advanced",
              prompt:
                "Eleza tofauti kati ya '-na-' na 'hu-' kwa kutoa mifano miwili kila moja.",
              answer: text([
                "-na- anasoma sasa hu- husoma kila siku",
                "-na- anacheza sasa hu- hucheza kila siku",
              ]),
              finalAnswer:
                "-na- ni wakati uliopo (anasoma sasa), hu- ni mazoea (husoma kila siku)",
              steps: [
                ["-na-", "kitendo kinaendelea sasa", "A1"],
                ["hu-", "kitendo kinachofanyika mara kwa mara", "A1"],
              ],
            }),
          ],
        }),

        /* -------------------------------------------------------------- */
        /* Nyakati za wakati ujao na tegemezi                              */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9b-nyakati-ujao-tegemezi",
          title: "Nyakati za wakati ujao na tegemezi",
          summary:
            "Matumizi ya -ta- (ujao), -ka- (mfululizo) na -po- (wakati maalum) kwenye vitenzi.",
          lesson: {
            objectives: [
              "Kutambua nyakati za wakati ujao",
              "Kueleza nyakati za tegemezi na wakati maalum",
              "Kuchanganya nyakati tofauti katika sentensi moja",
            ],
            explanation: [
              "Wakati ujao hutumia kiambishi -ta-: atakwenda, nitakuja, watakula. Hurejelea kitendo ambacho bado hakijafanyika lakini kinatarajiwa kufanyika. Kipengele hiki huwezesha mtu kufanya mipango au kutabiri mambo ya baadaye.",
              "Nyakati za tegemezi hutumia kiambishi -ka-: 'Alipofika tulimkaribisha' au 'Nilikupiga ulipofika'. -ka- huonyesha kitendo kinachofanyika baada ya kitendo kingine. Pia kuna -po- inayorejelea kitendo kinachotokea wakati huo huo au muda maalum: 'Tulipowasili tulipewa chai' — tulipewa chai tulipowasili.",
              "Kuna pia nyakati za tegemezi kama -ka- na -po- zinazotumika katika sentensi za mfululizo wa matukio. -ka- huonyesha kitendo kinachofanyika baada ya kitendo kingine, k.m. 'Alipofika tulimkaribisha'; -po- huonyesha kitendo kinachotokea wakati huo huo, k.m. 'Tulipowasili tulipewa chai'.",
              "Uelewa wa nyakati hizi husaidia msomaji kufahamu mpangilio wa matukio katika hadithi au maelezo. Kwa mfano, 'Mwalimu alipofika darasani, wanafunzi wakaanza kusoma' — -li- (kwenda zamani), -po- (wakati huo huo), -na- (inaendelea).",
            ],
            keyFacts: [
              {
                title: "-ta-",
                statement: "Wakati ujao: kitendo kitakachofanyika.",
              },
              {
                title: "-ka-",
                statement: "Tegemezi: kitendo kinachofanyika baada ya kingine.",
              },
              {
                title: "-po-",
                statement: "Wakati maalum: kitendo kinachotokea wakati huo huo.",
              },
            ],
            workedExample: {
              problem:
                "Tambua wakati wa vitenzi katika sentensi: 'Mwalimu atakuja kesho; aliwasili asubuhi; alipoingia darasani.'",
              diagram: nyakatiFlow,
              steps: [
                "atakuja = a-ta-kuja → wakati ujao.",
                "aliwasili = a-li-wasili → wakati uliopita.",
                "alipoingia = a-li-po-ingia → wakati uliopita na wakati maalum.",
              ],
              answer: "ujao, uliopita, uliopita na wakati maalum",
            },
            commonMistakes: [
              "Kuchanganya -ta- na -na-; -ta- ni ujao, -na- ni uliopo",
              "Kusahau -po- au -ka- katika sentensi za mfululizo",
              "Kuchanganya -i- (sihi) na -e- (amri)",
            ],
            realLifeLink:
              "Unapotengeneza mipango ya kesho, unatumia -ta-: 'Nitakwenda sokoni kesho'; unapotueleza matukio ya jana, unatumia -li- na -me-.",
            diagrams: [nyakatiFlow],
          },
          principles: [
            {
              kind: "convention",
              title: "Wakati ujao",
              statement: "-ta- humaanisha kitendo kitakachofanyika baadaye.",
            },
            {
              kind: "convention",
              title: "Nyakati tegemezi",
              statement:
                "-ka- na -po- huonyesha mfululizo na wakati maalum wa matukio.",
            },
          ],
          questions: [
            q1(
              "k9b-nya2-01",
              "foundation",
              "Ni kiambishi gani cha wakati kinachotumiwa kwa wakati ujao?",
              mcq(["-li-", "-ta-", "-na-", "-me-"], 1),
              "-ta-",
              ["-ta- huonyesha kitendo kitakachofanyika."],
            ),
            q1(
              "k9b-nya2-02",
              "foundation",
              "'Atakuja' ni kitenzi cha wakati gani?",
              mcq(["uliopita", "ujayo", "uliopo", "mazoea"], 1),
              "ujayo",
              ["-ta- ni wakati ujao."],
            ),
            q1(
              "k9b-nya2-03",
              "foundation",
              "Ni kitenzi gani ni cha wakati ujao?",
              mcq(["alimwita", "atamwita", "anamwita", "humwita"], 1),
              "atamwita",
              ["atamwita = a-ta-mwita, wakati ujao."],
            ),
            q1(
              "k9b-nya2-04",
              "foundation",
              "'Tutakula' ina kiambishi gani cha wakati?",
              mcq(["-li-", "-na-", "-ta-", "-me-"], 2),
              "-ta-",
              ["tu-ta-kula: wakati ujao."],
            ),
            q1(
              "k9b-nya2-05",
              "foundation",
              "Ni kitenzi gani ni cha wakati ujao?",
              mcq(["alitembea", "atatembea", "anatembea", "hutembea"], 1),
              "atatembea",
              ["atatembea = a-ta-tembea."],
            ),
            q1(
              "k9b-nya2-06",
              "standard",
              "Kichwa cha sentensi: 'Nitakuja kesho' — ni wakati gani?",
              mcq(["uliopita", "ujayo", "uliopo", "mazoea"], 1),
              "ujayo",
              ["ni-ta-kuja: -ta- ni wakati ujao."],
            ),
            q1(
              "k9b-nya2-07",
              "foundation",
              "Ni kitenzi gani kinatumia -ka- (mfululizo)?",
              mcq(["alipofika tulimkaribisha", "alifika tulimkaribisha", "atasifika tutamkaribisha", "amefika tumemkaribisha"], 0),
              "alipofika tulimkaribisha",
              ["-ka- huonyesha kitendo kinachofanyika baada ya kingine."],
            ),
            q1(
              "k9b-nya2-08",
              "foundation",
              "'Alipowasili tulipewa chai' — -po- ina maana gani?",
              mcq(["baada ya kitendo", "wakati huo huo", "kabla ya kitendo", "baadaye"], 1),
              "wakati huo huo",
              ["-po- huonyesha kitendo kinachotokea wakati huo huo."],
            ),
            q1(
              "k9b-nya2-09",
              "foundation",
              "Ni kitenzi gani ni cha wakati ujao?",
              mcq(["alisoma", "anasoma", "atasoma", "husoma"], 2),
              "atasoma",
              ["atasoma = a-ta-soma."],
            ),
            q1(
              "k9b-nya2-10",
              "standard",
              "'Watatumbuiza hadithi' ni wakati gani?",
              mcq(["uliopita", "timilifu", "ujayo", "mazoea"], 2),
              "ujayo",
              ["wa-ta-tumbuiza: wakati ujao."],
            ),
            q1(
              "k9b-nya2-11",
              "standard",
              "Ni kitenzi gani kinatumia -po- (wakati maalum)?",
              mcq(["alifunga mlango", "alipofunga mlango tulikaona", "atafanya kazi", "hufanya kazi"], 1),
              "alipofunga mlango tulikaona",
              ["-po- huonyesha kitendo kinachotokea wakati huo huo."],
            ),
            q1(
              "k9b-nya2-12",
              "standard",
              "'Nitakwenda sokoni kesho' ni wakati gani?",
              mcq(["uliopita", "ujayo", "uliopo", "mazoea"], 1),
              "ujayo",
              ["ni-ta-kwenda: wakati ujao."],
            ),
            q1(
              "k9b-nya2-13",
              "advanced",
              "Changanua tofauti kati ya '-ta-' na '-ka-' kwa kutoa mifano.",
              mcq(
                [
                  "-ta- ni wakati uliopita, -ka- ni wakati ujao",
                  "-ta- ni wakati ujao, -ka- ni tegemezi (kitendo kinachofuata)",
                  "-ta- ni wakati uliopo, -ka- ni mazoea",
                  "Hakuna tofauti",
                ],
                1,
              ),
              "-ta- ni wakati ujao, -ka- ni tegemezi (kitendo kinachofuata)",
              ["-ta- ni ujao, -ka- ni mfululizo wa matukio."],
            ),
            q1(
              "k9b-nya2-14",
              "standard",
              "Ni kitenzi gani kinakamilisha ombi 'Tafadhali ___ kitabu' kwa heshima?",
              mcq(["usome", "unasoma", "umesoma", "utasoma"], 0),
              "usome",
              ["usome ni umbo la kuomba kwa heshima."],
            ),
            q1(
              "k9b-nya2-15",
              "standard",
              "Je, 'Alipofika' ni wakati gani?",
              mcq(["uliopita", "ujayo", "uliopo", "mazoea"], 0),
              "uliopita",
              ["a-li-po-fika: wakati uliopita na wakati maalum."],
            ),
            q1(
              "k9b-nya2-16",
              "advanced",
              "Ni kitenzi gani ni cha wakati ujao?",
              mcq(["alijitahidi", "atashinda", "anasimama", "hujitahidi"], 1),
              "atashinda",
              ["a-ta-shinda: wakati ujao."],
            ),
            bq({
              key: "k9b-nya2-17",
              difficulty: "foundation",
              prompt: "Andika kitenzi 'enda' kwa wakati ujao kwa nafsi za 'mimi' na 'yeye'.",
              answer: text(["nitaenda ataenda", "nitaenda ataenda"]),
              finalAnswer: "nitaenda, ataenda",
              steps: [
                ["Mimi", "ni-ta-enda", "B1"],
                ["Yeye", "a-ta-enda", "B1"],
              ],
            }),
            bq({
              key: "k9b-nya2-18",
              difficulty: "standard",
              prompt:
                "Andika sentensi zinazotumia -ka- kuonyesha mfululizo wa matukio.",
              answer: text([
                "alipofika tulimkaribisha",
                "alipofika tulimkaribisha",
              ]),
              finalAnswer: "Alipofika tulimkaribisha",
              steps: [
                ["Tambua -ka-", "kitendo kinachofanyika baada ya kingine", "B1"],
                ["Andika sentensi", "alipofika tulimkaribisha", "A1"],
              ],
            }),
            bq({
              key: "k9b-nya2-19",
              difficulty: "standard",
              prompt:
                "Tambua wakati wa '-ta-' na '-po-' katika sentensi: 'Atapofika atapokea zawadi.'",
              answer: text([
                "-ta- ni wakati ujao, -po- ni wakati maalum",
                "-ta- ni wakati ujao, -po- ni wakati maalum",
              ]),
              finalAnswer:
                "-ta- ni wakati ujao; -po- ni wakati maalum (wakati huo huo)",
              steps: [
                ["-ta-", "wakati ujao", "B1"],
                ["-po-", "wakati maalum", "A1"],
              ],
            }),
            bq({
              key: "k9b-nya2-20",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi: 'Mwalimu alipofika darasani, wanafunzi wakaanza kusoma.'",
              answer: text([
                "alipofika ni wakati uliopita na wakati maalum, wakaanza ni wakati uliopo",
                "alipofika ni wakati uliopita, wakaanza ni wakati uliopo",
              ]),
              finalAnswer:
                "Alipofika ni wakati uliopita na wakati maalum; wakaanza ni wakati uliopo",
              steps: [
                ["alipofika", "a-li-po-fika", "B1"],
                ["wakaanza", "wa-a-anza", "A1"],
              ],
            }),
            bq({
              key: "k9b-nya2-21",
              difficulty: "advanced",
              prompt:
                "Toa mifano miwili ya vitenzi vinavyotumia wakati ujao na wakati maalum.",
              answer: text([
                "atakuja alipofika",
                "atakuja alipofika",
              ]),
              finalAnswer: "Atakuja (ujao); Alipofika (wakati maalum)",
              steps: [
                ["Wakati ujao", "-ta-", "A1"],
                ["Wakati maalum", "-po-", "A1"],
              ],
            }),
          ],
        }),
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 2. VIWAKILISHI NA VIUNGANISHI                                    */
    /* ---------------------------------------------------------------- */
    {
      slug: "viwakilishi-viunganishi",
      title: "Viwakilishi na Viunganishi",
      description:
        "Aina za viwakilishi na viunganishi na matumizi yake katika sentensi.",
      concepts: [
        /* -------------------------------------------------------------- */
        /* Viwakilishi                                                   */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9b-viwakilishi",
          title: "Viwakilishi",
          summary:
            "Aina za viwakilishi: nafisi, umiliki, kidokezo, swali na wingi.",
          lesson: {
            objectives: [
              "Kutambua aina za viwakilishi",
              "Kutumia viwakilishi vya nafisi na umiliki",
              "Kuelewa viwakilishi vya kidokezo, swali na wingi",
            ],
            explanation: [
              "Viwakilishi ni maneno yanayowakilisha nomino. Kuna aina kadhaa za viwakilishi: viwakilishi vya nafisi (mimi, wewe, yeye, sisi, ninyi, wao), viwakilishi vya umiliki (-angu, -ako, -ake, -etu, -enu, -ao), viwakilishi vya kidokezo (huyu, hiki, hili, huu, hii, haya), viwakilishi vya swali (nani, gani, wapi, lini, ngapi) na viwakilishi vya wingi (wote, vyote, yote, zote).",
              "Viwakilishi vya nafisi huwakilisha mtendaji: mimi (mtu anayeongea), wewe (mtu anayesikiliza), yeye (mtu mwingine), sisi (sisi sote), ninyi (nyinyi nyote), wao (wao wote). Viwakilishi vya umiliki huonyesha umiliki: wangu (wa mimi), wako (wa wewe), wake (wa yeye), wetu (wa sisi), wenu (wa ninyi), wao (wa wao).",
              "Viwakilishi vya kidokezo huonyesha kitu au mtu mahususi na hubadilika kulingana na ngeli: huyu (mtu huyu), hiki (kiti hiki), hili (jina hili), huu (mti huu), hii (nguo hii), haya (vitabu haya). Viwakilishi vya swali huuliza: nani (mtu gani?), gani (kitu gani?), wapi (mahali gani?), lini (wakati gani?), ngapi (idadi ngapi?).",
              "Viwakilishi vya wingi huonyesha 'kila kitu' au 'kila mtu': wote (wao wote), vyote (vitu vyote), yote (yote yote), zote (zote zote). Viwakilishi hivi husaidia kupunguza marudio na kufanya sentensi kuwa fupi na rahisi.",
            ],
            keyFacts: [
              {
                title: "Nafisi",
                statement: "mimi, wewe, yeye, sisi, ninyi, wao",
              },
              {
                title: "Umiliki",
                statement: "wangu, wako, wake, wetu, wenu, wao",
              },
              {
                title: "Kidokezo",
                statement: "huyu, hiki, hili, huu, hii, haya",
              },
              {
                title: "Swali",
                statement: "nani, gani, wapi, lini, ngapi",
              },
            ],
            workedExample: {
              problem: "Tafuta viwakilishi katika sentensi: 'Yeye alikuja na kitabu chake.'",
              diagram: viwakilishiTable,
              steps: [
                "Yeye ni kiwakilishi cha nafisi.",
                "ake (kwake) ni kiwakilishi cha umiliki.",
              ],
              answer: "Yeye (nafisi), chake (umiliki)",
            },
            commonMistakes: [
              "Kuchanganya viwakilishi vya nafisi na umiliki",
              "Kutumia viwakilishi visivyo na mpatanisho na ngeli",
              "Kusahau kuwa viwakilishi vya umiliki hubadilika kulingana na ngeli",
            ],
            realLifeLink:
              "Unapotamka 'Huyu ni rafiki yangu' au 'Yote yameisha', unatumia viwakilishi vya kidokezo na wingi.",
            diagrams: [viwakilishiTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Viwakilishi",
              statement: "Viwakilishi ni maneno yanayowakilisha nomino.",
            },
            {
              kind: "principle",
              title: "Aina za viwakilishi",
              statement: "Nafisi, umiliki, kidokezo, swali na wingi.",
            },
          ],
          questions: [
            q1(
              "k9b-vik1-01",
              "foundation",
              "Ni ipi ni kiwakilishi cha nafisi?",
              mcq(["mimi", "huyu", "nani", "yote"], 0),
              "mimi",
              ["mimi ni kiwakilishi cha nafisi."],
            ),
            q1(
              "k9b-vik1-02",
              "foundation",
              "Ni ipi ni kiwakilishi cha umiliki?",
              mcq(["wangu", "huyu", "nani", "yote"], 0),
              "wangu",
              ["wangu ni kiwakilishi cha umiliki: wa mimi."],
            ),
            q1(
              "k9b-vik1-03",
              "foundation",
              "Ni ipi ni kiwakilishi cha kidokezo?",
              mcq(["mimi", "wangu", "nani", "huyu"], 3),
              "huyu",
              ["huyu ni kiwakilishi cha kidokezo."],
            ),
            q1(
              "k9b-vik1-04",
              "foundation",
              "Ni ipi ni kiwakilishi cha swali?",
              mcq(["mimi", "wangu", "nani", "huyu"], 2),
              "nani",
              ["nani ni kiwakilishi cha swali."],
            ),
            q1(
              "k9b-vik1-05",
              "foundation",
              "Ni ipi ni kiwakilishi cha wingi?",
              mcq(["mimi", "wangu", "nani", "yote"], 3),
              "yote",
              ["yote ni kiwakilishi cha wingi."],
            ),
            q1(
              "k9b-vik1-06",
              "standard",
              "Tathmini: 'Wangu' ni kiwakilishi cha aina gani?",
              mcq(["nafisi", "umiliki", "kidokezo", "swali"], 1),
              "umiliki",
              ["wangu ni kiwakilishi cha umiliki: wa mimi."],
            ),
            q1(
              "k9b-vik1-07",
              "foundation",
              "Ni ipi ni kiwakilishi cha nafisi?",
              mcq(["wangu", "yeye", "huyu", "nani"], 1),
              "yeye",
              ["yeye ni kiwakilishi cha nafisi."],
            ),
            q1(
              "k9b-vik1-08",
              "foundation",
              "Ni ipi ni kiwakilishi cha umiliki?",
              mcq(["wake", "huyu", "nani", "yote"], 0),
              "wake",
              ["wake ni kiwakilishi cha umiliki: wa yeye."],
            ),
            q1(
              "k9b-vik1-09",
              "foundation",
              "Ni ipi ni kiwakilishi cha kidokezo?",
              mcq(["mimi", "wangu", "nani", "huyu"], 3),
              "huyu",
              ["huyu ni kiwakilishi cha kidokezo."],
            ),
            q1(
              "k9b-vik1-10",
              "standard",
              "Ni ipi ni kiwakilishi cha swali?",
              mcq(["wapi", "mimi", "wangu", "yote"], 0),
              "wapi",
              ["wapi ni kiwakilishi cha swali."],
            ),
            q1(
              "k9b-vik1-11",
              "standard",
              "Ni ipi ni kiwakilishi cha wingi?",
              mcq(["wote", "mimi", "wangu", "huyu"], 0),
              "wote",
              ["wote ni kiwakilishi cha wingi."],
            ),
            q1(
              "k9b-vik1-12",
              "standard",
              "Tathmini: 'Yangu' ni kiwakilishi cha aina gani?",
              mcq(["nafisi", "umiliki", "kidokezo", "swali"], 1),
              "umiliki",
              ["yangu ni kiwakilishi cha umiliki."],
            ),
            q1(
              "k9b-vik1-13",
              "advanced",
              "Changanua tofauti kati ya 'mimi' na 'wangu'.",
              mcq(
                [
                  "Zote ni viwakilishi vya nafisi",
                  "'mimi' ni nafisi, 'wangu' ni umiliki",
                  "'mimi' ni umiliki, 'wangu' ni nafisi",
                  "Hakuna tofauti",
                ],
                1,
              ),
              "'mimi' ni nafisi, 'wangu' ni umiliki",
              ["mimi ni nafisi, wangu ni umiliki."],
            ),
            q1(
              "k9b-vik1-14",
              "standard",
              "Ni ipi ni kiwakilishi cha kidokezo?",
              mcq(["mimi", "wangu", "nani", "huyu"], 3),
              "huyu",
              ["huyu ni kiwakilishi cha kidokezo."],
            ),
            q1(
              "k9b-vik1-15",
              "standard",
              "Je, 'yote' ni kiwakilishi cha aina gani?",
              mcq(["nafisi", "umiliki", "kidokezo", "wingi"], 3),
              "wingi",
              ["yote ni kiwakilishi cha wingi."],
            ),
            q1(
              "k9b-vik1-16",
              "advanced",
              "Ni ipi ni kiwakilishi cha nafisi?",
              mcq(["wangu", "huyu", "nani", "sisi"], 3),
              "sisi",
              ["sisi ni kiwakilishi cha nafisi."],
            ),
            bq({
              key: "k9b-vik1-17",
              difficulty: "foundation",
              prompt:
                "Taja viwakilishi vya nafisi vitatu na viwakilishi vya umiliki vitatu.",
              answer: text([
                "mimi wewe yeye wangu wako wake",
                "mimi wewe yeye wangu wako wake",
              ]),
              finalAnswer: "mimi, wewe, yeye; wangu, wako, wake",
              steps: [
                ["Nafisi", "mimi, wewe, yeye", "B1"],
                ["Umiliki", "wangu, wako, wake", "B1"],
              ],
            }),
            bq({
              key: "k9b-vik1-18",
              difficulty: "standard",
              prompt:
                "Tambua viwakilishi katika sentensi: 'Yeye alikuja na kitabu chake.'",
              answer: text(["yeye ni nafisi, chake ni umiliki", "yeye ni nafisi, chake ni umiliki"]),
              finalAnswer: "Yeye ni nafisi, chake ni umiliki",
              steps: [
                ["Yeye", "nafisi", "B1"],
                ["chake", "umiliki", "A1"],
              ],
            }),
            bq({
              key: "k9b-vik1-19",
              difficulty: "standard",
              prompt:
                "Eleza tofauti kati ya viwakilishi vya nafisi na umiliki kwa kutoa mifano.",
              answer: text([
                "nafisi mimi wewe yeye umiliki wangu wako wake",
                "nafisi mimi wewe yeye umiliki wangu wako wake",
              ]),
              finalAnswer:
                "Nafisi: mimi, wewe, yeye; Umiliki: wangu, wako, wake",
              steps: [
                ["Nafisi", "mimi, wewe, yeye", "A1"],
                ["Umiliki", "wangu, wako, wake", "A1"],
              ],
            }),
            bq({
              key: "k9b-vik1-20",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi: 'Wote wamefika, lakini hakuna aliyenipa habari.'",
              answer: text([
                "wote ni kiwakilishi cha wingi, hakuna ni kinyume",
                "wote ni wingi, hakuna ni kinyume",
              ]),
              finalAnswer:
                "Wote ni kiwakilishi cha wingi; hakuna ni kinyume (si viwakilishi vya kawaida)",
              steps: [
                ["Wote", "wingi", "B1"],
                ["Hakuna", "kinyume, si kiwakilishi", "A1"],
              ],
            }),
            bq({
              key: "k9b-vik1-21",
              difficulty: "advanced",
              prompt:
                "Toa mifano mitatu ya viwakilishi vya nafisi na mitatu ya umiliki.",
              answer: text([
                "nafisi mimi wewe yeye umiliki wangu wako wake",
                "nafisi mimi wewe yeye umiliki wangu wako wake",
              ]),
              finalAnswer: "mimi, wewe, yeye; wangu, wako, wake",
              steps: [
                ["Nafisi", "mimi, wewe, yeye", "A1"],
                ["Umiliki", "wangu, wako, wake", "A1"],
              ],
            }),
          ],
        }),

        /* -------------------------------------------------------------- */
        /* Viunganishi                                                    */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9b-viunganishi",
          title: "Viunganishi",
          summary:
            "Aina za viunganishi na matumizi yake kuunganisha sentensi na maneno.",
          lesson: {
            objectives: [
              "Kutambua viunganishi vya kawaida",
              "Kuelewa matumizi ya viunganishi katika sentensi",
              "Kuchanganya viunganishi tofauti katika maandishi",
            ],
            explanation: [
              "Viunganishi ni maneno yanayotumika kuunganisha sentensi mbili au zaidi, au kuonyesha uhusiano kati ya mawazo mawili. Viunganishi vya kawaida ni: na (kuongeza), au (uchaguzi), lakini (kutofautisha), ingawa (kinyume kinachokubaliwa), kwa (sababu), kwa vile (sababu), kisha (mfuatano), tena (kuongeza tena), bila (kutokuwepo).",
              "'Na' huunganisha vitu au matukio: 'Amina na Juma wamefika.' 'Au' huonyesha uchaguzi: 'Chukua mkate au mkate wa ngano.' 'Lakini' huonyesha tofauti: 'Alinunua kitabu lakini hakulileta.' 'Ingawa' huonyesha kinyume kinachokubaliwa: 'Ingawa mvua ilinyesha, tulikwenda.'",
              "'Kwa' na 'kwa vile' huonyesha sababu: 'Alisahau kitabu kwa sababu hakulikuta.' 'Kisha' huonyesha mfuatano: 'Tulicheza kisha tukasoma.' 'Tena' huongeza: 'Alipiga simu tena.' 'Bila' huonyesha kutokuwepo: 'Aliondoka bila kusema lolote.'",
              "Viunganishi husaidia kufanya sentensi kuwa fupi na zenye maana. Badala ya kuandika sentensi mbili fupi, unaweza kuunganisha: 'Nilikuwa na njaa. Nilikula wali.' unakuwa 'Nilikuwa na njaa nikakula wali' au 'Nilikuwa na njaa, kwa hivyo nilikula wali.'",
            ],
            keyFacts: [
              {
                title: "Na",
                statement: "Huuunganisha vitu au matukio: Amina na Juma.",
              },
              {
                title: "Au",
                statement: "Huuonyesha uchaguzi: mkate au mkate wa ngano.",
              },
              {
                title: "Lakini",
                statement: "Huuonyesha tofauti: alinunua lakini hakuletea.",
              },
              {
                title: "Ingawa",
                statement: "Huuonyesha kinyume kinachokubaliwa: ingawa mvua, tulikwenda.",
              },
            ],
            workedExample: {
              problem: "Unganisha sentensi: 'Nilikuwa na njaa. Nilikula wali.'",
              diagram: viunganishiTable,
              steps: [
                "Tambua uhusiano: sababu na matokeo.",
                "Tumia 'kwa hivyo' au 'kwa sababu'.",
                "Sentensi: 'Nilikuwa na njaa, kwa hivyo nilikula wali.'",
              ],
              answer: "Nilikuwa na njaa, kwa hivyo nilikula wali.",
            },
            commonMistakes: [
              "Kuchanganya 'na' na 'au'; na ni kuongeza, au ni uchaguzi",
              "Kuchanganya 'lakini' na 'ingawa'; lakini ni tofauti, ingawa ni kinyume kinachokubaliwa",
              "Kusahau kuwa viunganishi husaidia kuunganisha sentensi fupi",
            ],
            realLifeLink:
              "Unapotumia 'na' kuunganisha vitendo: 'Nilifua na kukauza nguo'; unapotumia 'lakini': 'Nilitaka kwenda lakini sikuwa na pesa.'",
            diagrams: [viunganishiTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Viunganishi",
              statement: "Viunganishi ni maneno yanayounganisha sentensi au maneno.",
            },
            {
              kind: "principle",
              title: "Matumizi ya viunganishi",
              statement: "Na (ongeza), au (uchaguzi), lakini (tofauti), ingawa (kinyume), kwa (sababu), kisha (mfuatano).",
            },
          ],
          questions: [
            q1(
              "k9b-viu1-01",
              "foundation",
              "Ni ipi ni kiunganishi cha kuongeza?",
              mcq(["na", "au", "lakini", "ingawa"], 0),
              "na",
              ["na huunganisha vitu au matukio."],
            ),
            q1(
              "k9b-viu1-02",
              "foundation",
              "Ni ipi ni kiunganishi cha uchaguzi?",
              mcq(["na", "au", "lakini", "ingawa"], 1),
              "au",
              ["au huonyesha uchaguzi."],
            ),
            q1(
              "k9b-viu1-03",
              "foundation",
              "Ni ipi ni kiunganishi cha tofauti?",
              mcq(["na", "au", "lakini", "ingawa"], 2),
              "lakini",
              ["lakini huonyesha tofauti."],
            ),
            q1(
              "k9b-viu1-04",
              "foundation",
              "Ni ipi ni kiunganishi cha kinyume kinachokubaliwa?",
              mcq(["na", "au", "lakini", "ingawa"], 3),
              "ingawa",
              ["ingawa huonyesha kinyume kinachokubaliwa."],
            ),
            q1(
              "k9b-viu1-05",
              "foundation",
              "Ni ipi ni kiunganishi cha sababu?",
              mcq(["na", "au", "kwa sababu", "ingawa"], 2),
              "kwa sababu",
              ["kwa sababu huonyesha sababu."],
            ),
            q1(
              "k9b-viu1-06",
              "standard",
              "Tathmini: 'Amina na Juma wamefika' — 'na' ina maana gani?",
              mcq(["uchaguzi", "kuongeza", "tofauti", "sababu"], 1),
              "kuongeza",
              ["na huunganisha vitu au matukio."],
            ),
            q1(
              "k9b-viu1-07",
              "foundation",
              "Ni ipi ni kiunganishi cha mfuatano?",
              mcq(["na", "au", "lakini", "kisha"], 3),
              "kisha",
              ["kisha huonyesha mfuatano."],
            ),
            q1(
              "k9b-viu1-08",
              "foundation",
              "Ni ipi ni kiunganishi cha kutokuwepo?",
              mcq(["na", "au", "lakini", "bila"], 3),
              "bila",
              ["bila huonyesha kutokuwepo."],
            ),
            q1(
              "k9b-viu1-09",
              "foundation",
              "Ni ipi ni kiunganishi cha sababu?",
              mcq(["kwa vile", "na", "au", "lakini"], 0),
              "kwa vile",
              ["kwa vile huonyesha sababu."],
            ),
            q1(
              "k9b-viu1-10",
              "standard",
              "Ni ipi ni kiunganishi cha tofauti?",
              mcq(["ingawa", "lakini", "na", "au"], 1),
              "lakini",
              ["lakini huonyesha tofauti."],
            ),
            q1(
              "k9b-viu1-11",
              "standard",
              "Ni ipi ni kiunganishi cha kinyume kinachokubaliwa?",
              mcq(["ingawa", "lakini", "na", "au"], 0),
              "ingawa",
              ["ingawa huonyesha kinyume kinachokubaliwa."],
            ),
            q1(
              "k9b-viu1-12",
              "standard",
              "Ni ipi ni kiunganishi cha kuongeza tena?",
              mcq(["na", "au", "tena", "ingawa"], 2),
              "tena",
              ["tena huongeza tena."],
            ),
            q1(
              "k9b-viu1-13",
              "advanced",
              "Changanua tofauti kati ya 'na' na 'au'.",
              mcq(
                [
                  "Zote ni viunganishi vya kuongeza",
                  "'na' ni kuongeza, 'au' ni uchaguzi",
                  "'na' ni tofauti, 'au' ni sababu",
                  "Hakuna tofauti",
                ],
                1,
              ),
              "'na' ni kuongeza, 'au' ni uchaguzi",
              ["na ni kuongeza, au ni uchaguzi."],
            ),
            q1(
              "k9b-viu1-14",
              "standard",
              "Ni ipi ni kiunganishi cha sababu?",
              mcq(["kwa sababu", "na", "au", "lakini"], 0),
              "kwa sababu",
              ["kwa sababu huonyesha sababu."],
            ),
            q1(
              "k9b-viu1-15",
              "standard",
              "Je, 'ingawa' ni kiunganishi cha aina gani?",
              mcq(["kuongeza", "uchaguzi", "tofauti", "kinyume kinachokubaliwa"], 3),
              "kinyume kinachokubaliwa",
              ["ingawa huonyesha kinyume kinachokubaliwa."],
            ),
            q1(
              "k9b-viu1-16",
              "advanced",
              "Ni ipi ni kiunganishi cha mfuatano?",
              mcq(["na", "au", "lakini", "kisha"], 3),
              "kisha",
              ["kisha huonyesha mfuatano."],
            ),
            bq({
              key: "k9b-viu1-17",
              difficulty: "foundation",
              prompt: "Taja viunganishi vitatu vya kuongeza na vitatu vya tofauti.",
              answer: text([
                "na tena pia lakini ingawa",
                "na, tena, pia; lakini, ingawa",
              ]),
              finalAnswer: "na, tena, pia; lakini, ingawa",
              steps: [
                ["Kuongeza", "na, tena, pia", "B1"],
                ["Tofauti", "lakini, ingawa", "B1"],
              ],
            }),
            bq({
              key: "k9b-viu1-18",
              difficulty: "standard",
              prompt:
                "Unganisha sentensi: 'Nilikuwa na njaa. Nilikula wali.' kwa kutumia kiunganishi.",
              answer: text([
                "nilikuwa na njaa kwa hivyo nilikula wali",
                "nilikuwa na njaa kwa hivyo nilikula wali",
              ]),
              finalAnswer: "Nilikuwa na njaa, kwa hivyo nilikula wali.",
              steps: [
                ["Tambua uhusiano", "sababu na matokeo", "B1"],
                ["Unganisha", "kwa hivyo", "A1"],
              ],
            }),
            bq({
              key: "k9b-viu1-19",
              difficulty: "standard",
              prompt:
                "Eleza tofauti kati ya 'na' na 'au' kwa kutoa mifano.",
              answer: text([
                "na Amina na Juma au mkate au mkate wa ngano",
                "na Amina na Juma au mkate au mkate wa ngano",
              ]),
              finalAnswer: "na ni kuongeza, au ni uchaguzi",
              steps: [
                ["na", "kuongeza", "A1"],
                ["au", "uchaguzi", "A1"],
              ],
            }),
            bq({
              key: "k9b-viu1-20",
              difficulty: "advanced",
              prompt:
                "Changanua sentensi: 'Ingawa mvua ilinyesha, tulikwenda shuleni.'",
              answer: text([
                "ingawa ni kiunganishi cha kinyume kinachokubaliwa",
                "ingawa ni kiunganishi cha kinyume kinachokubaliwa",
              ]),
              finalAnswer:
                "Ingawa ni kiunganishi cha kinyume kinachokubaliwa",
              steps: [
                ["Ingawa", "kinyume kinachokubaliwa", "B1"],
                ["Matokeo", "tulikwenda shuleni", "A1"],
              ],
            }),
            bq({
              key: "k9b-viu1-21",
              difficulty: "advanced",
              prompt:
                "Toa mifano mitatu ya viunganishi na sentensi zake.",
              answer: text([
                "na Amina na Juma au mkate au mkate wa ngano lakini alinunua lakini hakuletea",
                "na Amina na Juma au mkate au mkate wa ngano lakini alinunua lakini hakuletea",
              ]),
              finalAnswer: "na, au, lakini",
              steps: [
                ["na", "Amina na Juma", "A1"],
                ["au", "mkate au mkate wa ngano", "A1"],
                ["lakini", "alinunua lakini hakuletea", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
