import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Kiswahili.
 * Strands: Fasihi; Sarufi. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const vinaTable = table(
  ["Kina", "Mizani", "Mfano"],
  [
    ["-a-a", "Kila silabi ya mwisho ina irabu 'a'", "baba, mama, dada"],
    ["-e-e", "Kila silabi ya mwisho ina irabu 'e'", "ndebe, lege, tere"],
    ["-i-i", "Kila silabi ya mwisho ina irabu 'i'", "kiti, jiko, kitabu"],
    ["-o-o", "Kila silabi ya mwisho ina irabu 'o'", "mkono, shingo, kioo"],
    ["-u-u", "Kila silabi ya mwisho ina irabu 'u'", "kisu, mguu, kikuku"],
  ],
  "Mizani na vina vya mashairi",
);

const nyakatiTable = table(
  ["Nakati", "Kiambishi", "Mfano"],
  [
    ["Sasa", "-na-", "Anasoma"],
    ["Zamani", "-li-", "Alisoma"],
    ["Tena", "-ta-", "Atasoma"],
    ["Kuendelea", "-a-", "Husoma"],
  ],
  "Nakati za vitenzi",
);

/* ------------------------------------------------------------------ */
/* Strand: Fasihi                                                       */
/* ------------------------------------------------------------------ */

export const fasihi: StrandSeed = {
  slug: "fasihi",
  title: "Fasihi",
  subStrands: [
    {
      slug: "ushairi-na-maelezo",
      title: "Ushairi na Maelezo",
      description:
        "Changanua mashairi kwa kutambua mizani, vina, maudhui na mbinu za ushairi.",
      concepts: [
        makeConcept({
          slug: "mizani-vina-na-maudhui-ya-mashairi",
          title: "Mizani, vina na maudhui ya mashairi",
          summary:
            "Tambua mizani na vina katika ushairi na eleza jinsi vinavyosaidia maudhui.",
          lesson: {
            objectives: [
              "Eleza maana ya mzunguko wa silabi (mizani) na vina",
              "Tambua vina tofauti katika mstari wa shairi",
              "Husisha vina na maudhui ya shairi",
            ],
            explanation: [
              "Ushairi ni aina ya fasihi inayotumia lugha ya kishairi, rhythm na vina. Mizani ni idadi ya silabi katika mstari wa shairi; vina ni mzunguko wa sauti unaorudiwa mwishoni mwa mistari.",
              "Kuna vina mbalimbali kama -a-a, -e-e, -i-i, -o-o na -u-u. Kila aina ya kina ina sifa yake ya sauti; vina husaidia kuunda rhythm na kufanya shairi kuwa maridadi na kukumbukwa.",
              "Maudhui ya shairi ni jumla ya mawazo na hisia zinazojitokeza. Vina na mizani husaidia kuendeleza maudhui kwa kuongeza mvuto wa kisanii na kurasa msomaji au msikilizaji.",
              "Wakati wa kuchanganua shairi, tengeneza mfuatano wa mistari, tambua vina, eleza maudhui na uhusishe mbinu za ushairi na athari zake.",
            ],
            keyFacts: [
              {
                title: "Mizani",
                statement: "Idadi ya silabi katika mstari wa shairi.",
              },
              {
                title: "Vina",
                statement: "Mzunguko wa sauti unaorudiwa mwishoni mwa mistari.",
              },
              { title: "Maudhui", statement: "Mawazo na hisia kuu za shairi." },
              {
                title: "Uchanganuzi",
                statement:
                  "Kutambua vina, mizani, maudhui na mbinu za ushairi.",
              },
            ],
            workedExample: {
              problem:
                "Katika mstari 'Baba yangu ni mkweli', tambua aina ya kina.",
              steps: [
                "Tazama silabi za mwisho: -li (kweli).",
                "Vina -i-i kwa sababu silabi ya mwisho ina irabu 'i'.",
                "Kwa hiyo mstari huo una vina vya -i-i.",
              ],
              answer: "Kina cha -i-i",
            },
            commonMistakes: [
              "Kuchanganya mizani na vina",
              "Kutotambua silabi za mwisho kwa usahihi",
              "Kuisahau contribution ya vina kwa maudhui",
            ],
            realLifeLink:
              "Mashairi ya Waswahili kama Shaaban Robert na Euphrase Kezilahabi hutumia vina na mizani katika nyakati na miktadha tofauti.",
            diagrams: [vinaTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Mizani",
              statement: "Idadi ya silabi katika mstari wa shairi.",
            },
            {
              kind: "definition",
              title: "Vina",
              statement: "Mzunguko wa sauti unaorudiwa mwishoni mwa mistari.",
            },
            {
              kind: "principle",
              title: "Uchanganuzi",
              statement: "Changanua vina, mizani, maudhui na mbinu za ushairi.",
            },
          ],
          questions: [
            vq({
              key: "ksw11-fas-1",
              difficulty: "foundation",
              prompt: "Mizani katika ushairi ni:",
              answer: mcq(
                [
                  "Idadi ya mistari",
                  "Idadi ya silabi katika mstari",
                  "Idadi ya vina",
                  "Idadi ya wahusika",
                ],
                1,
              ),
              finalAnswer: "Idadi ya silabi katika mstari",
              steps: [
                s("Mizani ni idadi ya silabi", "Kumbuka ufafanuzi.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-fas-2",
              difficulty: "foundation",
              prompt: "Vina katika ushairi ni:",
              answer: mcq(
                [
                  "Mzunguko wa sauti unaorudiwa mwishoni mwa mistari",
                  "Idadi ya silabi",
                  "Maudhui ya shairi",
                  "Jina la mshairi",
                ],
                0,
              ),
              finalAnswer: "Mzunguko wa sauti unaorudiwa mwishoni mwa mistari",
              steps: [
                s("Vina ni sauti zinazorudiwa", "Kumbuka ufafanuzi.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-fas-3",
              difficulty: "standard",
              prompt:
                "Tambua aina ya kina katika mstari 'Mti ulitoa matunda matamu'.",
              answer: text("-a-a", "kina cha -a-a", "a-a"),
              finalAnswer: "Kina cha -a-a",
              steps: [
                s(
                  "Silabi ya mwisho ni -u (matunda/matamu)",
                  "Angalia mwisho wa mstari.",
                  "M1",
                ),
                s("Kwa hiyo kina ni -a-a", "Tambua vina.", "A1"),
              ],
            }),
            vq({
              key: "ksw11-fas-4",
              difficulty: "standard",
              prompt: "Eleza jukumu moja la vina katika ushairi.",
              answer: text(
                "vina husaidia kuunda rhythm na kufanya shairi kuwa maridadi na kukumbukwa",
                "vina huongeza mvuto wa kisanii",
              ),
              finalAnswer: "Vina huunda rhythm na kuongeza mvuto wa kisanii",
              steps: [
                s("Taja jukumu la vina", "Rhythm au mvuto.", "B1"),
                s("Eleza athari", "Maridadi na kukumbukwa.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-fas-5",
              difficulty: "advanced",
              prompt:
                "Changanua shairi lifuatalo: 'Upande wa mlima kuna kijiji / watu wake wanaishi kwa amani / wanapenda kazi na umoja / ndiyo wanaendesha maendeleo'. Tambua vina na maudhui.",
              answer: text(
                "vina -i-i na -a-a; maudhui ni amani, kazi, umoja na maendeleo",
                "vina na maudhui sahihi",
              ),
              finalAnswer:
                "Vina -i-i na -a-a; maudhui ni amani, kazi, umoja na maendeleo",
              steps: [
                s(
                  "Tambua vina kwa kuangalia mwisho wa mistari",
                  "Changanua vina.",
                  "M1",
                ),
                s("Eleza maudhui kuu", "Amani, kazi, umoja, maendeleo.", "A1"),
              ],
              notes: ["Kubali majibu yanayoonyesha uelewa wa vina na maudhui."],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Sarufi                                                       */
/* ------------------------------------------------------------------ */

export const sarufi: StrandSeed = {
  slug: "sarufi",
  title: "Sarufi",
  subStrands: [
    {
      slug: "nyakati-na-hali-za-vitenzi",
      title: "Nyakati na Hali za Vitenzi",
      description:
        "Tambua na tumia nyakati na hali mbalimbali za vitenzi katika sentensi.",
      concepts: [
        makeConcept({
          slug: "nyakati-na-hali-za-vitenzi",
          title: "Nyakati na hali za vitenzi",
          summary:
            "Tambua nyakati (sasa, zamani, tena) na hali (tendeko, hali ya kudumu) za vitenzi.",
          lesson: {
            objectives: [
              "Eleza maana ya nyakati za vitenzi",
              "Tambua nyakati katika sentensi",
              "Eleza tofauti kati ya wakati na hali",
            ],
            explanation: [
              "Vitenzi katika Kiswahili hubadilika kulingana na wakati na hali. Nyakati kuu ni sasa (-na-), zamani (-li-) na tena (-ta-). Hali ni jinsi kitendo kinavyofanyika, kama kutendeka au kutendeka kwa makini.",
              "Sasa hutumia kiambishi -na-: 'Anasoma' (anasoma sasa). Zamani hutumia -li-: 'Alisoma' (alisoma zamani). Tena hutumia -ta-: 'Atasoma' (atasoma baadaye). Hali ya kudumu hutumia -a-: 'Husoma' (husoma kila mara).",
              "Kutofautisha wakati na hali ni muhimu; wakati huonyesha lini kitendo kinafanyika, hali huonyesha jinsi au mara ngapi.",
              "Mifano mingine ya hali ni kauli halisi, kauli ya kutenda, kauli ya kutendeka, na kauli ya kutendwa.",
            ],
            keyFacts: [
              { title: "Sasa", statement: "Kiambishi -na-; k.m. Anasoma" },
              { title: "Zamani", statement: "Kiambishi -li-; k.m. Alisoma" },
              { title: "Tena", statement: "Kiambishi -ta-; k.m. Atasoma" },
              {
                title: "Hali ya kudumu",
                statement: "Kiambishi -a-; k.m. Husoma",
              },
            ],
            workedExample: {
              problem:
                "Badilisha kitenzi 'soma' kuwa wakati wa zamani kwa mtindo wa mtu wa tatu.",
              steps: [
                "Chukua mzizi 'som-'.",
                "Ongeza kiambishi -li- na kiambishi cha mtindo 'a-'.",
                "Matokeo ni 'alisoma'.",
              ],
              answer: "Alisoma",
            },
            commonMistakes: [
              "Kuchanganya kiambishi cha wakati na mtindo",
              "Kutotambua tofauti kati ya wakati na hali",
              "Kusahau kuunganisha viambishi kwa mpangilio sahihi",
            ],
            realLifeLink:
              "Nyakati na hali za vitenzi hutumika katika hotuba, maandishi ya habari na mazungumzo ya kila siku.",
            diagrams: [nyakatiTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Wakati",
              statement: "Lini kitendo kinafanyika (sasa, zamani, tena).",
            },
            {
              kind: "definition",
              title: "Hali",
              statement: "Jinsi kitendo kinavyofanyika (k.m. tendeko, kudumu).",
            },
            {
              kind: "principle",
              title: "Viambishi",
              statement:
                "Nyakati hutumia -na-, -li-, -ta-; hali hutumia viambishi tofauti.",
            },
          ],
          questions: [
            vq({
              key: "ksw11-sar-1",
              difficulty: "foundation",
              prompt: "Wakati wa sasa kwa kitenzi 'soma' katika umoja ni:",
              answer: mcq(["Anasoma", "Alisoma", "Atasoma", "Husoma"], 0),
              finalAnswer: "Anasoma",
              steps: [s("Sasa hutumia -na-", "Kumbuka kiambishi.", "B1")],
            }),
            vq({
              key: "ksw11-sar-2",
              difficulty: "foundation",
              prompt: "Kiambishi cha wakati wa zamani ni:",
              answer: mcq(["-na-", "-li-", "-ta-", "-a-"], 1),
              finalAnswer: "-li-",
              steps: [s("Zamani hutumia -li-", "Kumbuka kiambishi.", "B1")],
            }),
            vq({
              key: "ksw11-sar-3",
              difficulty: "standard",
              prompt: "Badilisha 'Anasoma' kuwa wakati wa tena.",
              answer: text("Atasoma", "atasoma"),
              finalAnswer: "Atasoma",
              steps: [
                s("Badilisha -na- kuwa -ta-", "Badilisha kiambishi.", "M1"),
                s("Matokeo ni Atasoma", "Andika upya.", "A1"),
              ],
            }),
            vq({
              key: "ksw11-sar-4",
              difficulty: "standard",
              prompt: "Eleza tofauti kati ya wakati na hali ya kitenzi.",
              answer: text(
                "wakati huonyesha lini kitendo kinafanyika; hali huonyesha jinsi kitendo kinavyofanyika",
                "wakati ni lini, hali ni jinsi",
              ),
              finalAnswer:
                "Wakati ni lini kitendo kinafanyika; hali ni jinsi kinavyofanyika",
              steps: [
                s("Eleza maana ya wakati", "Lini.", "B1"),
                s("Eleza maana ya hali", "Jinsi.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-sar-5",
              difficulty: "advanced",
              prompt:
                "Andika sentensi mbili zinazotumia vitenzi katika nyakati tofauti: moja ya sasa na moja ya zamani.",
              answer: text(
                "Mfano: Anasoma kitabu sasa; Alisoma kitabu jana.",
                "sentensi mbili sahihi",
              ),
              finalAnswer:
                "Sentensi mbili zinazotumia nyakati sahihi (sasa na zamani)",
              steps: [
                s("Andika sentensi ya sasa", "K.m. Anasoma.", "M1"),
                s("Andika sentensi ya zamani", "K.m. Alisoma.", "A1"),
              ],
              notes: ["Kubali sentensi yoyote sahihi inayotumia nyakati."],
            }),
          ],
        }),
      ],
    },
  ],
};
