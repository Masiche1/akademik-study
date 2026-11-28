import type { StrandSeed } from "../../types.ts";
import { bq, flow, makeConcept, mcq, q1, s, table, text } from "../../_bulk.ts";

/* KICD Kiswahili Gredi ya 9 — mkondo mpya: Kimakosa ya Kiswahili.
 * Mavimkondo: matamko; tahajia na mtindo wa kuandika.
 * Hakuna mada hii iliyofunzwa katika makundi mengine ya gredi hii. */

/* ------------------------------------------------------------------ */
/* Michoro ya pamoja                                                  */
/* ------------------------------------------------------------------ */

const sautiAinaTable = table(
  ["Aina ya sauti", "Kufafanua", "Mifano"],
  [
    [
      "Vipasuo",
      "Hewa huzuiwa kabisa kisha huachiliwa ghafla",
      "p, b, t, d, k, g",
    ],
    [
      "Vikwamizo",
      "Hewa hupita kwa masukumo yasiyokamilika",
      "f, v, th, dh, s, z, sh, gh, h",
    ],
    ["Ch na J", "Vikwamizo na vipasuo pamoja", "ch, j"],
    ["Vinyong'onyeo", "Hewa hupita kwa pua", "m, n, ny, ng'"],
    ["Vitambaza", "Hewa hupitishwa kwa ulimi", "l, r"],
    ["Viyeyusho", "Hewa inapita bila kuzuia", "y, w"],
  ],
  "Aina kuu za sauti za konsonanti",
);

const ghunaSighunaTable = table(
  ["Aina", "Maana", "Mifano"],
  [
    [
      "Sauti ghuna",
      "Nyizi za sauti hutikisika wakati wa kutamka",
      "b, d, g, v, z, m, n, ny, ng', l, r, y, w, j",
    ],
    [
      "Sauti sighuna",
      "Nyizi za sauti hazitikiski; hewa hupitishwa tu",
      "p, t, k, f, s, sh, ch, th, h",
    ],
  ],
  "Sauti ghuna na sighuna",
);

const makosaMatamkoTable = table(
  ["Makosa ya kutamka", "Mfano sahihi", "Mfano mbaya"],
  [
    ["Kubadilisha sauti", "gaa (g)", "kaa (k)"],
    ["Kuchanganya sauti", "jina", "zina"],
    ["Kukosa kusukuma hewa", "th", "t"],
    ["Kuchanganya irabu", "nyumba", "nyumba"],
  ],
  "Makosa ya kawaida ya matamko",
);

const matamkoFlow = flow(
  "Hatua za kujifunza utamkaji sahihi",
  [
    ["Sikiliza", "Sikiliza mzomo au mwalimu akitamka neno sahihi.", "ear"],
    ["Angalia midomo", "Angalia jinsi midomo na ulimi vinavyosogea.", "eye"],
    ["Jaribu polepole", "Tamka neno polepole ukizingatia kila sauti.", "hand"],
    ["Linganisha", "Linganisha matamko yako na ya mwalimu au mzomo.", "check"],
    ["Soma taratibu", "Soma maneno yanayopatikana kwenye kifungu.", "eye"],
  ],
  { caption: "Utamkaji sahihi unahitaji usikivu na mazoezi." },
);

const kimamlakaTable = table(
  ["Herufi za kimamlaka", "Jinsi hutamkwa", "Mifano"],
  [
    ["mb", "M+B kwa pamoja", "mbwa, mbuni, Bambwa"],
    ["nd", "N+D kwa pamoja", "ndoo, Ndovu, bunduki"],
    ["nj", "N+J kwa pamoja", "njia, mnjie, Njoroge"],
    ["ng'", "N+G kwa pamoja", "ng'ombe, Ng'ang'a"],
    ["ny", "N+Y kwa pamoja", "nyumba, Nyambura, manyunyu"],
  ],
  "Herufi za kimamlaka za Kiswahili",
);

const mtindoTable = table(
  ["Kipengele", "Kanuni sahihi", "Mfano sahihi"],
  [
    [
      "Herufi kubwa",
      "Mwanzoni mwa sentensi na majina",
      "Mimi na Mwajuma tulitembea.",
    ],
    ["Herufi ndogo", "Zingati mahali panaposalikawe", "Baraka anasoma kitabu."],
    [
      "Alama ya nukuu",
      "Maneno ya mtu mwingine au nukuu",
      'Akisema, "Nitakuja kesho." Nilikimbia siri.',
    ],
    ["Alama ya kuuliza", "Mwishoni mwa swali", "Uko wapi?"],
    ["Alama ya mkato", "Kuhifadhi neno fupi", "Dkt. Baraka alikuja."],
    [
      "Kuunganisha neno",
      "Maneno mawili yasiyotenganishwa",
      "kila siku, tena leo",
    ],
  ],
  "Kanuni za mtindo wa kuandika",
);

/* ================================================================== */
/* MKONDO: KIMAKOSA YA KISWAHILI                                     */
/* ================================================================== */

export const kiswahili9ExpandA: StrandSeed = {
  slug: "kimakosa",
  title: "Kimakosa ya Kiswahili",
  subStrands: [
    /* ---------------------------------------------------------------- */
    /* 1. MATAMKO                                                     */
    /* ---------------------------------------------------------------- */
    {
      slug: "matamko",
      title: "Matamko",
      description:
        "Utamkaji sahihi wa sauti za Kiswahili na makosa ya kawaida ya matamko.",
      concepts: [
        /* -------------------------------------------------------------- */
        /* Utamkaji wa sauti                                             */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9a-utamkaji-wa-sauti",
          title: "Utamkaji wa sauti",
          summary:
            "Aina za sauti za Kiswahili, utamkaji wa sauti ghuna na sighuna, na njia sahihi za kutamka neno.",
          lesson: {
            objectives: [
              "Kuelezana aina kuu za sauti za Kiswahili",
              "Kubainisha tofauti kati ya sauti ghuna na sighuna",
              "Kutamka maneno kwa usahihi kwa kufuata utaratibu sahihi",
            ],
            explanation: [
              "Matamko ni utamkaji sahihi wa sauti za Kiswahili. Kiswahili kina herufi ishirini na tano: tano ni irabu (a, e, i, o, u) na ishirini ni konsonanti (b, ch, d, dh, f, g, gh, h, j, k, l, m, n, ng', ny, p, r, s, sh, t, th, v, w, y, z). Kila sauti ina mahali husika panapotamkwa kinywani.",
              "Konsonanti huainishwa kwa vikundi: vipasuo (p, b, t, d, k, g), vikwamizo (f, v, th, dh, s, z, sh, gh, h), vinyong'onyeo (m, n, ny, ng'), vitambaza (l, r) na viyeyusho (y, w). Zote hizi konsonanti pia huainishwa kuwa ghuna au sighuna. Sauti ghuna hutamkwa kwa kutikisa nyuzi za sauti, k.m. b, d, g, v, z, m, n. Sauti sighuna hutamkwa bila kutikisa nyuzi za sauti, k.m. p, t, k, f, s, sh, ch, th, h.",
              "Wakati wa kutamka, hewa husukumwa kutoka mapumzini kupitia kinywa. Kwa sauti za vipasuo, hewa huzuia kabisa kisha huachiliwa ghafla. Kwa sauti za vikwamizo, hewa hupita kwa msukumo. Kwa sauti za vinyong'onyeo, hewa hupita kupitia pua. Kwa vitambaza na viyeyusho, ulimi hufanya kazi ya kukomesha au kuachia hewa polepole.",
              "Utamkaji sahihi unahitaji usikivu. Sikiliza neno likitamkwa na mwalimu au mzomo, angalia midomo na ulimi, kisha jaribu kutamka polepole. Kila maneno yanayoandikwa hufuatia utamkaji wake; kwa hivyo mtindo wa kuandika na utamkaji ni nyenzo mbili zinazohusiana.",
            ],
            keyFacts: [
              {
                title: "Herufi",
                statement:
                  "Kiswahili kina herufi ishirini na tano: tano irabu na ishirini konsonanti.",
              },
              {
                title: "Sauti ghuna",
                statement:
                  "Hutangazwa kwa kutikisa nyuzi za sauti, k.m. b, d, g, v, z.",
              },
              {
                title: "Sauti sighuna",
                statement:
                  "Hutangazwa bila kutikisa nyuzi za sauti, k.m. p, t, k, f, s.",
              },
              {
                title: "Utamkaji",
                statement:
                  "Utamkaji ni usikivu, majaribio na ulinganishaji wa sauti.",
              },
            ],
            workedExample: {
              problem:
                "Ni ipi kati ya sauti zifuatazo ni sauti sighuna? p, g, v, z.",
              diagram: ghunaSighunaTable,
              steps: [
                "Tafakari kila sauti: p ni kipasuo sighuna, g ni kipasuo ghuna, v ni vikwamizo ghuna, z ni vikwamizo ghuna.",
                "Hivyo p pekee ndiyo sighuna.",
              ],
              answer: "p",
            },
            commonMistakes: [
              "Kuchanganya sauti ghuna na sighuna",
              "Kutamka sauti bila kuangalia mahali pa hewa",
              "Kufanya makosa ya matamko kwa sababu ya haraka",
            ],
            realLifeLink:
              "Utamkaji sahihi husaidia wasikilizaji kuelewa maana; kimila na tamu nsavo ya lahaja husikika vizuri.",
            diagrams: [sautiAinaTable, ghunaSighunaTable, matamkoFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Matamko",
              statement:
                "Matamko ni utamkaji sahihi wa sauti za Kiswahili kwa kufuata kanuni za fonolojia.",
            },
            {
              kind: "principle",
              title: "Utamkaji sahihi",
              statement:
                "Kila sauti ya Kiswahili ina mahali husika panapotamkwa; usikivu na mazoezi huufanya sahihi.",
            },
          ],
          questions: [
            q1(
              "k9a-utamkaji-01",
              "foundation",
              "Idadi ya herufi za Kiswahili ni ngapi?",
              mcq(
                ["Ishirini", "Ishirini na tano", "Thelathini", "Arobaini"],
                1,
              ),
              "Ishirini na tano",
              [
                "Kiswahili kina herufi ishirini na tano: tano irabu na ishirini konsonanti.",
              ],
            ),
            q1(
              "k9a-utamkaji-02",
              "foundation",
              "Ni ipi kati ya zifuatazo si irabu ya Kiswahili?",
              mcq(["a", "e", "o", "z"], 3),
              "z",
              ["Irabu ni a, e, i, o, u; z ni konsonanti."],
            ),
            q1(
              "k9a-utamkaji-03",
              "foundation",
              "Ni konsonanti ngapi za Kiswahili?",
              mcq(
                ["Ishirini", "Ishirini na tano", "Thelathini", "Is sahibi"],
                0,
              ),
              "Ishirini",
              [
                "Kiswahili kina konsonanti ishirini, k.m. b, ch, d, dh, f, g, gh, h, j, k, l, m, n, ng', ny, p, r, s, sh, t, th, v, w, y, z.",
              ],
            ),
            q1(
              "k9a-utamkaji-04",
              "foundation",
              "Sauti ghuna hutamkwa vipi?",
              mcq(
                [
                  "Bila kutikisa nyuzi za sauti",
                  "Kwa kutikisa nyuzi za sauti",
                  "Kwa msukumo wa hewa",
                  "Kwa kinywa kikijipindea",
                ],
                1,
              ),
              "Kwa kutikisa nyuzi za sauti",
              ["Sauti ghuna hutamkwa kwa kutikisa nyuzi za sauti."],
            ),
            q1(
              "k9a-utamkaji-05",
              "foundation",
              "Ni konsonanti ipi ni sauti sighuna?",
              mcq(["b", "d", "k", "g"], 2),
              "k",
              ["k ni kipasuo sighuna; b, d, g ni vipasuo ghuna."],
            ),
            q1(
              "k9a-utamkaji-06",
              "foundation",
              "Vipasuo ni sauti gani?",
              mcq(
                [
                  "p, b, t, d, k, g",
                  "f, v, s, z, sh, h",
                  "m, n, ny, ng'",
                  "l, r, y, w",
                ],
                0,
              ),
              "p, b, t, d, k, g",
              ["Vipasuo ni p, b, t, d, k, g."],
            ),
            q1(
              "k9a-utamkaji-07",
              "foundation",
              "Ni sauti gani zinapita kupitia pua?",
              mcq(["vipasuo", "vinyong'onyeo", "vikwamizo", "vitambaza"], 1),
              "vinyong'onyeo",
              ["Vinyong'onyeo ni m, n, ny, ng' na hupitisha hewa kupitia pua."],
            ),
            q1(
              "k9a-utamkaji-08",
              "foundation",
              "Ni ipi sauti ni viyeyusho?",
              mcq(["l, r", "y, w", "p, t", "f, v"], 1),
              "y, w",
              ["Viyeyusho ni y na w."],
            ),
            q1(
              "k9a-utamkaji-09",
              "standard",
              "Tathmini: 'Ch' na 'j' ni aina gani ya sauti?",
              mcq(
                [
                  "Vipasuo",
                  "Vikwamizo",
                  "Vinyong'onyeo",
                  "Vikwamizo na vipasuo pamoja",
                ],
                3,
              ),
              "Vikwamizo na vipasuo pamoja",
              ["ch na j ni sauti za kikwamizo na kipasuo."],
            ),
            q1(
              "k9a-utamkaji-10",
              "standard",
              "Ni sauti ipi kati ya zifuatazo ni ghuna?",
              mcq(["p", "t", "f", "z"], 3),
              "z",
              ["z ni sauti ghuna; p, t, f ni sighuna."],
            ),
            q1(
              "k9a-utamkaji-11",
              "standard",
              "Ni sauti ipi ni vitambaza?",
              mcq(["m, n", "l, r", "y, w", "p, b"], 1),
              "l, r",
              ["Vitambaza ni l na r."],
            ),
            q1(
              "k9a-utamkaji-12",
              "standard",
              "Wakati wa kutamka sauti za vipasuo, hewa hufanya nini?",
              mcq(
                [
                  "Hupita polepole",
                  "Huzuiwa kabisa kisha huachiliwa ghafla",
                  "Hupitia pua",
                  "Hupinda ukingo",
                ],
                1,
              ),
              "Huzuiwa kabisa kisha huachiliwa ghafla",
              ["Vipasuo huzuia hewa kisha huachiliwa ghafla."],
            ),
            q1(
              "k9a-utamkaji-13",
              "standard",
              "Ni ipi kati ya zifuatazo ni sauti sighuna?",
              mcq(["v", "g", "s", "z"], 2),
              "s",
              ["s ni sighuna; v, g, z ni ghuna."],
            ),
            q1(
              "k9a-utamkaji-14",
              "standard",
              "Je, 'th' ni sauti gani?",
              mcq(
                [
                  "Vipasuo ghuna",
                  "Vikwamizo sighuna",
                  "Vipasuo sighuna",
                  "Vinyong'onyeo",
                ],
                1,
              ),
              "Vikwamizo sighuna",
              ["th ni vikwamizo sighuna."],
            ),
            q1(
              "k9a-utamkaji-15",
              "standard",
              "Ni ipi ni sifa ya sauti ghuna?",
              mcq(
                [
                  "Hewa huzuia kabisa",
                  "Nyizi za sauti hutikisika",
                  "Hewa hupitia pua",
                  "Hewa haupiti",
                ],
                1,
              ),
              "Nyizi za sauti hutikisika",
              ["Sauti ghuna hutikisa nyuzi za sauti."],
            ),
            q1(
              "k9a-utamkaji-16",
              "standard",
              "Tathmini: 'w' ni sauti gani?",
              mcq(
                [
                  "Vipasuo sighuna",
                  "Vinyong'onyeo",
                  "Viyeyusho",
                  "Vikwamizo ghuna",
                ],
                2,
              ),
              "Viyeyusho",
              ["w ni sauti ya viyeyusho."],
            ),
            q1(
              "k9a-utamkaji-17",
              "standard",
              "Ni sauti gani za vikwamizo?",
              mcq(
                [
                  "p, b, t, d, k, g",
                  "f, v, th, dh, s, z, sh, gh, h",
                  "m, n, ny, ng'",
                  "l, r, y, w",
                ],
                1,
              ),
              "f, v, th, dh, s, z, sh, gh, h",
              ["Vikwamizo ni f, v, th, dh, s, z, sh, gh, h."],
            ),
            bq({
              key: "k9a-utamkaji-18",
              difficulty: "standard",
              prompt: "Oanisha kila sauti na aina yake: p, v, m, w.",
              answer: mcq(
                [
                  "p vipasuo, v vikwamizo, m vinyong'onyeo, w viyeyusho",
                  "p vinyong'onyeo, v vipasuo, m vikwamizo, w viyeyusho",
                  "p vipasuo, v vipasuo, m vinyong'onyeo, w viyeyusho",
                  "p vipasuo, v vikwamizo, m viyeyusho, w vinyong'onyeo",
                ],
                0,
              ),
              finalAnswer:
                "p vipasuo, v vikwamizo, m vinyong'onyeo, w viyeyusho",
              steps: [
                ["p ni kipasuo sighuna", "Aina ya sauti", "B1"],
                ["v ni vikwamizo ghuna", "Aina ya sauti", "B1"],
                ["m ni vinyong'onyeo ghuna", "Aina ya sauti", "B1"],
                ["w ni viyeyusho", "Aina ya sauti", "B1"],
              ],
            }),
            bq({
              key: "k9a-utamkaji-19",
              difficulty: "advanced",
              prompt: "Changanua kwa nini sauti 'ng' hatamki kama 'n' au 'g'.",
              answer: text([
                "ng' ni sauti moja ya vinyong'onyeo inayotamkwa kwa hewa kupitia pua",
                "ng' ni sauti ya kimamlaka inayofanana na n na g lakini ni tofauti",
                "ng' ni sauti ya special inayotamkwa kwa hewa kupita pua",
              ]),
              finalAnswer:
                "ng' ni sauti ya kimamlaka ya vinyong'onyeo inayotamkwa kwa hewa kupitia pua",
              steps: [
                [
                  "ng' ni herufi moja ya Kiswahili",
                  "Inaonekana kama mchanganyiko wa n na g lakini ni sauti moja",
                  "B1",
                ],
                [
                  "Hewa hupita kupitia pua",
                  "Liliwekwa katika kundi la vinyong'onyeo ghuna",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "k9a-utamkaji-20",
              difficulty: "advanced",
              prompt:
                "Onyesha tofauti kati ya vipasuo na vikwamizo kwa mifano mitatu kila moja.",
              answer: text([
                "vipasuo p b t d k g vikwamizo f v th dh s z sh gh h",
                "vipasuo hupitisha hewa ghafla vikwamizo hupitisha hewa polepole",
              ]),
              finalAnswer:
                "Vipasuo ni p, b, t, d, k, g; vikwamizo ni f, v, th, dh, s, z, sh, gh, h",
              steps: [
                ["Taja vipasuo", "p, b, t, d, k, g", "A1"],
                ["Taja vikwamizo", "f, v, th, dh, s, z, sh, gh, h", "A1"],
                [
                  "Toa tofauti ya utamkaji",
                  "vipasuo huzuiwa ghafla, vikwamizo hupitishwa polepole",
                  "B1",
                ],
              ],
            }),
            q1(
              "k9a-utamkaji-21",
              "standard",
              "Ni ipi kati ya zifuatazo ni sauti ghuna?",
              mcq(["t", "k", "v", "f"], 2),
              "v",
              ["v ni ghuna; t, k, f ni sighuna."],
            ),
            q1(
              "k9a-utamkaji-22",
              "standard",
              "Ni sauti ipi ya vinyong'onyeo?",
              mcq(["m", "b", "p", "f"], 0),
              "m",
              ["m ni vinyong'onyeo; b, p, f si."],
            ),
            q1(
              "k9a-utamkaji-23",
              "advanced",
              "Kwa nini 'ch' na 'j' hutazamkwa kama sauti za kikwamizo na kipasuo?",
              mcq(
                [
                  "Kwa sababu hutamkwa kwa hewa kupita pua",
                  "Kwa sababu hutamkwa kwa msukumo na msukumo",
                  "Kwa sababu hutamkwa kwa hewa kuchukuliwa ghafla",
                  "Kwa sababu ni sauti za kimamlaka",
                ],
                1,
              ),
              "Kwa sababu hutamkwa kwa msukumo na msukumo",
              [
                "ch na j ni sauti za kikwamizo na kipasuo kwa sababu hewa hupitishwa kwa msukumo.",
              ],
            ),
            q1(
              "k9a-utamkaji-24",
              "advanced",
              "Je, 'ny' ni sauti gani?",
              mcq(
                ["Vipasuo ghuna", "Vinyong'onyeo", "Vitambaza", "Viyeyusho"],
                1,
              ),
              "Vinyong'onyeo",
              ["ny ni vinyong'onyeo ghuna."],
            ),
            q1(
              "k9a-utamkaji-25",
              "advanced",
              "Ni ipi ni sifa ya sauti za vitambaza?",
              mcq(
                [
                  "Hewa hupitia pua",
                  "Hewa hupitishwa kwa ulimi",
                  "Hewa huzuia kabisa",
                  "Hewa haupiti",
                ],
                1,
              ),
              "Hewa hupitishwa kwa ulimi",
              ["vitambaza ni l na r na hewa hupitishwa kwa ulimi."],
            ),
            bq({
              key: "k9a-utamkaji-26",
              difficulty: "foundation",
              prompt: "Taja aina nne kuu za sauti za konsonanti za Kiswahili.",
              answer: text([
                "vipasuo vikwamizo vinyong'onyeo vitambaza",
                "vipasuo vikwamizo viyeyusho vinyong'onyeo",
              ]),
              finalAnswer: "vipasuo, vikwamizo, vinyong'onyeo, vitambaza",
              steps: [
                ["vipasuo", "Aina ya kwanza", "B1"],
                ["vikwamizo", "Aina ya pili", "B1"],
                ["vinyong'onyeo", "Aina ya tatu", "B1"],
                ["vitambaza", "Aina ya nne", "B1"],
              ],
            }),
            bq({
              key: "k9a-utamkaji-27",
              difficulty: "standard",
              prompt: "Eleza kwa nini utamkaji ni muhimu katika mawasiliano.",
              answer: text([
                "ili wasikilizaji aelewe",
                "ili maana iwasilike vizuri",
                "ili sauti ziwe za heshima",
              ]),
              finalAnswer:
                "Utamkaji ni muhimu ili wasikilizaji aelewe na maana iwasilike vizuri",
              steps: [
                [
                  "Wasikilizaji anahitaji sauti safi",
                  "Sauti mbaya hufanya maana isielewe",
                  "B1",
                ],
                [
                  "Utamkaji ni sehemu ya mawasiliano",
                  "Mtu anayetamka vibaya hufanya mazungumzo yasio na maana",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "k9a-utamkaji-28",
              difficulty: "advanced",
              prompt:
                "Onyesha tofauti kati ya vipasuo na vikwamizo kwa kutumia mifano na maelezo.",
              answer: text([
                "vipasuo p b t d k g vikwamizo f v th dh s z sh gh h",
                "vipasuo huzuiwa ghafla vikwamizo hupitishwa polepole",
              ]),
              finalAnswer:
                "Vipasuo hupitisha hewa ghafla, vikwamizo hupitisha hewa polepole",
              steps: [
                ["Taja vipasuo", "p b t d k g", "A1"],
                ["Taja vikwamizo", "f v th dh s z sh gh h", "A1"],
                [
                  "Toa tofauti",
                  "vipasuo huzuiwa ghafla, vikwamizo hupitishwa polepole",
                  "B1",
                ],
              ],
            }),
            bq({
              key: "k9a-utamkaji-29",
              difficulty: "advanced",
              prompt:
                "Changanua mchango wa usikivu katika kujifunza utamkaji sahihi.",
              answer: text([
                "usikivu husaidia kujua jinsi sauti inavyotamkwa",
                "usikivu ni msingi wa kujifunza matamko",
                "usikivu hufanya mtu afahamu sauti na mlio",
              ]),
              finalAnswer:
                "Usikivu ni msingi wa kujifunza utamkaji; unamsaidia mtu kujua jinsi sauti inavyotamkwa",
              steps: [
                ["Sikiliza kwanza", "Usikivu ni hatua ya kwanza", "B1"],
                [
                  "Jaribu na linganisha",
                  "Kulinganisha na sauti sahihi husaidia",
                  "M1",
                ],
                [
                  "Fanya mazoezi",
                  "Mazoezi hufanya utamkaji kuwa wa kawaida",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "k9a-utamkaji-30",
              difficulty: "advanced",
              prompt:
                "Onyesha tofauti kati ya sauti ghuna na sighuna kwa mifano mitatu kila moja.",
              answer: text([
                "ghuna b d g sighuna p t k",
                "ghuna v z m sighuna f s h",
              ]),
              finalAnswer:
                "Sauti ghuna hutikisa nyuzi za sauti (k.m. b, d, g); sighuna hazitikisi (k.m. p, t, k)",
              steps: [
                ["Taja ghuna", "b, d, g, v, z, m, n", "A1"],
                ["Taja sighuna", "p, t, k, f, s, sh, ch", "A1"],
                [
                  "Toa tofauti",
                  "ghuna hutikisa nyuzi, sighuna hazitikisi",
                  "B1",
                ],
              ],
            }),
          ],
        }),

        /* -------------------------------------------------------------- */
        /* Makosa ya matamko                                            */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9a-makosa-ya-matamko",
          title: "Makosa ya matamko",
          summary:
            "Makosa ya kawaida ya matamko, sababu zake na jinsi ya kuyarekebisha.",
          lesson: {
            objectives: [
              "Kutambua makosa ya kawaida ya matamko",
              "Kueleza sababu za makosa haya",
              "Kurekebisha makosa kwa mazoezi na usikivu",
            ],
            explanation: [
              "Makosa ya matamko hutokea wakati mtu anapotamka sauti kwa njia isiyo sahihi. Makosa haya yanaweza kuwa ya kubadilisha sauti, kuchanganya sauti, kukosa kutamka sauti, au kutamka kwa sauti isiyo sahihi. Kwa mfano, mtu anaweza kutamka 'jina' kama 'zina', 'gaa' kama 'kaa', au 'thetha' kama 'teta'.",
              "Sababu za makosa ya matamko ni pamoja na: lahaja ya mtu, ukosefu wa mazoezi, haraka ya kuzungumza, au kutokuwa na mfano sahihi. Wengine hufanya makosa kwa sababu sauti fulani haipo katika lugha yao ya kwanza, hivyo huhamia kinywani kwa njia isiyo sahihi.",
              "Kurekebisha makosa ya matamko kunahitaji: kusikiliza sauti sahihi, kujaribu kutamka polepole, kulinganisha na sauti sahihi, na kufanya mazoezi mara kwa mara. Mwalimu au mzomo anaweza kukusaidia kwa kurudia sauti au neno.",
              "Makosa ya matamko siyo tu ya sauti bali pia ya mtindo. Mtu anaweza kutamka vibaya kwa sababu ya uchovu, wasiwasi, au haraka. Ni muhimu kujifunza polepole na sio haraka.",
            ],
            keyFacts: [
              {
                title: "Makosa ya matamko",
                statement:
                  "Makosa hutokea unapobadilisha, kuchanganya, au kukosa kutamka sauti.",
              },
              {
                title: "Sababu",
                statement:
                  "Lahaja, ukosefu wa mazoezi, haraka, au sauti isiyo na mufano.",
              },
              {
                title: "Kurekebisha",
                statement:
                  "Sikiliza, jaribu polepole, linganisha, fanya mazoezi.",
              },
            ],
            workedExample: {
              problem: "Mtu anasema 'ziina' badala ya 'jina'. Ni kosa gani?",
              steps: [
                "'jina' ina sauti 'j' (vikwamizo ghuna) mwanzoni.",
                "'ziina' ina sauti 'z' badala ya 'j'.",
                "Huu ni kosa la kubadilisha sauti.",
              ],
              answer: "Kosa la kubadilisha sauti: kutamka 'j' kama 'z'.",
            },
            commonMistakes: [
              "Kudhani makosa ya matamko hayana athari",
              "Kutokuwa na hamu ya kujifunza",
              "Kujaribu haraka badala ya polepole",
            ],
            realLifeLink:
              "Makosa ya matamko yanaweza kuleta kutoelewana katika mazungumzo ya kila siku, hasa kwa watu wasiozizazi.",
            diagrams: [makosaMatamkoTable, matamkoFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Makosa ya matamko",
              statement:
                "Makosa ni utamkaji isiyo sahihi wa sauti,;k.m. kubadilisha, kuchanganya, au kukosa.",
            },
            {
              kind: "principle",
              title: "Kurekebisha makosa",
              statement:
                "Kurekebisha kunahitaji usikivu, majaribio, kulinganisha na mazoezi.",
            },
          ],
          questions: [
            q1(
              "k9a-makosa-01",
              "foundation",
              "Ni aina gani ya kosa la kutamka 'jina' kama 'zina'?",
              mcq(
                [
                  "Kosa la kukosa sauti",
                  "Kosa la kubadilisha sauti",
                  "Kosa la kuchanganya sauti",
                  "Kosa la sauti isiyo sahihi",
                ],
                1,
              ),
              "Kosa la kubadilisha sauti",
              ["'j' imebadalishwa na 'z' — ni kubadilisha sauti."],
            ),
            q1(
              "k9a-makosa-02",
              "foundation",
              "Mtu anasema 'kaa' badala ya 'gaa'. Ni kosa gani?",
              mcq(
                [
                  "Kosa la kuchanganya sauti",
                  "Kosa la kubadilisha sauti",
                  "Kosa la kukosa sauti",
                  "Kosa la haraka",
                ],
                1,
              ),
              "Kosa la kubadilisha sauti",
              ["'g' imebadalishwa na 'k' — ni kubadilisha sauti."],
            ),
            q1(
              "k9a-makosa-03",
              "foundation",
              "Sababu moja ya makosa ya matamko ni?",
              mcq(
                [
                  "Ukosefu wa mazoezi",
                  "Sauti nyingi",
                  "Maneno marefu",
                  "Uandishi mzuri",
                ],
                0,
              ),
              "Ukosefu wa mazoezi",
              ["Ukosefu wa mazoezi husababisha makosa ya matamko."],
            ),
            q1(
              "k9a-makosa-04",
              "foundation",
              "Ni nini kinachosaidia kurekebisha makosa ya matamko?",
              mcq(
                [
                  "Kusikiliza, kujaribu polepole, kulinganisha, mazoezi",
                  "Kuzungumza haraka",
                  "Kusoma tu",
                  "Kuwa na lahaja nyingine",
                ],
                0,
              ),
              "Sikiliza, jaribu polepole, linganisha, mazoezi",
              ["Hatua hizi nne husaidia kurekebisha makosa."],
            ),
            q1(
              "k9a-makosa-05",
              "standard",
              "Je, 'thetha' likitamkwa 'teta' ni kosa gani?",
              mcq(
                [
                  "Kosa la kubadilisha sauti",
                  "Kosa la kukosa sauti",
                  "Kosa la kuchanganya sauti",
                  "Kosa la sauti isiyo sahihi",
                ],
                0,
              ),
              "Kosa la kubadilisha sauti",
              ["'th' imebadalishwa na 't'."],
            ),
            q1(
              "k9a-makosa-06",
              "standard",
              "Ni ipi ni sababu ya makosa ya matamko?",
              mcq(
                [
                  "Lahaja, ukosefu wa mazoezi, haraka",
                  "Sauti nyingi",
                  "Maneno marefu",
                  "Maandishi mazuri",
                ],
                0,
              ),
              "Lahaja, ukosefu wa mazoezi, haraka",
              ["Hizi ni sababu za kawaida za makosa ya matamko."],
            ),
            q1(
              "k9a-makosa-07",
              "standard",
              "Mtu anasema 'ng'ombe' kama 'nombe'. Ni kosa gani?",
              mcq(
                [
                  "Kosa la kukosa sauti",
                  "Kosa la kubadilisha sauti",
                  "Kosa la kuchanganya sauti",
                  "Kosa la haraka",
                ],
                1,
              ),
              "Kosa la kubadilisha sauti",
              ["'ng'' imebadalishwa na 'n'."],
            ),
            q1(
              "k9a-makosa-08",
              "standard",
              "Ni steps gani za kwanza za kurekebisha makosa ya matamko?",
              mcq(
                [
                  "Sikiliza sauti sahihi",
                  "Zungumza haraka",
                  "Soma tu",
                  "Andika tu",
                ],
                0,
              ),
              "Sikiliza sauti sahihi",
              ["Usikivu ni hatua ya kwanza."],
            ),
            q1(
              "k9a-makosa-09",
              "standard",
              "Je, makosa ya matamko yana athari gani kwa mawasiliano?",
              mcq(
                [
                  "Hayana athari",
                  "Hufanya maana isielewe",
                  "Hufanya mazungumzo kuwa mazuri",
                  "Hufanya sauti kuwa nzuri",
                ],
                1,
              ),
              "Hufanya maana isielewe",
              ["Sauti mbaya hufanya wasikilizaji asielewe."],
            ),
            q1(
              "k9a-makosa-10",
              "standard",
              "Ni ipi ni hatua ya mwisho ya kurekebisha makosa ya matamko?",
              mcq(
                ["Kusikiliza", "Kujaribu", "Kufanya mazoezi", "Kulinganisha"],
                2,
              ),
              "Kufanya mazoezi",
              ["Mazoezi hufanya utamkaji kuwa wa kawaida."],
            ),
            q1(
              "k9a-makosa-11",
              "standard",
              "Mtu anasema 'nyumba' kama 'nyumba'. Je, hili ni kosa?",
              mcq(
                [
                  "Ndiyo, ni kosa",
                  "Hapana, si kosa",
                  "Ni kosa la haraka",
                  "Ni kosa la sauti",
                ],
                1,
              ),
              "Hapana, si kosa",
              ["'nyumba' ni sahihi; hakuna kosa."],
            ),
            q1(
              "k9a-makosa-12",
              "advanced",
              "Changanua kwa nini lahaja huathiri matamko.",
              mcq(
                [
                  "Kwa sababu lahaja haina sauti",
                  "Kwa sababu sauti za lahaja zinaweza kutofautiana na za Kiswahili",
                  "Kwa sababu lahaja hufanya sauti kuwa nzuri",
                  "Kwa sababu lahaja haina kanuni",
                ],
                1,
              ),
              "Kwa sababu sauti za lahaja zinaweza kutofautiana na za Kiswahili",
              [
                "Lahaja inaweza kuwa na sauti tofauti, hivyo mtu huenda akatamka vibaya.",
              ],
            ),
            q1(
              "k9a-makosa-13",
              "advanced",
              "Je, 'kimbamba' likitamkwa 'kimbamba' ni kosa?",
              mcq(
                [
                  "Ndiyo, ni kosa",
                  "Hapana, si kosa",
                  "Ni kosa la haraka",
                  "Ni kosa la sauti",
                ],
                1,
              ),
              "Hapana, si kosa",
              ["'kimbamba' ni sahihi; hakuna kosa."],
            ),
            q1(
              "k9a-makosa-14",
              "advanced",
              "Ni ipi ni hatua ya kwanza ya kurekebisha 'jia'?",
              mcq(
                [
                  "Sikiliza sauti sahihi",
                  "Jaribu polepole",
                  "Linganisha",
                  "Fanya mazoezi",
                ],
                0,
              ),
              "Sikiliza sauti sahihi",
              ["Usikivu ni hatua ya kwanza."],
            ),
            q1(
              "k9a-makosa-15",
              "advanced",
              "Je, 'th' kama 't' ni kosa gani?",
              mcq(
                [
                  "Kosa la kubadilisha sauti",
                  "Kosa la kukosa sauti",
                  "Kosa la kuchanganya sauti",
                  "Kosa la sauti isiyo sahihi",
                ],
                0,
              ),
              "Kosa la kubadilisha sauti",
              ["'th' imebadalishwa na 't'."],
            ),
            q1(
              "k9a-makosa-16",
              "standard",
              "Ni ipi ni sifa ya makosa ya matamko?",
              mcq(
                [
                  "Hufanya mazungumzo kuwa mazuri",
                  "Hufanya maana isielewe",
                  "Hufanya sauti kuwa nzuri",
                  "Hufanya usomaji kuwa rahisi",
                ],
                1,
              ),
              "Hufanya maana isielewe",
              ["Makosa yanafanya maana isielewe."],
            ),
            bq({
              key: "k9a-makosa-17",
              difficulty: "foundation",
              prompt: "Taja aina tatu za makosa ya matamko.",
              answer: text([
                "kubadilisha kuchanganya kukosa",
                "kubadilisha sauti kuchanganya sauti kukosa sauti",
              ]),
              finalAnswer: "kubadilisha, kuchanganya, kukosa",
              steps: [
                ["kubadilisha", "Badilisha sauti", "B1"],
                ["kuchanganya", "Changanya sauti", "B1"],
                ["kukosa", "Kosa sauti", "B1"],
              ],
            }),
            bq({
              key: "k9a-makosa-18",
              difficulty: "standard",
              prompt:
                "Eleza kwa nini 'jina' likitamkwa 'zina' ni kosa la matamko.",
              answer: text([
                "kwa sababu sauti j imebadalishwa na z",
                "kwa sababu j ni sauti ghuna na z ni sauti ghuna lakini tofauti",
                "kwa sababu jina ina sauti j mwanzoni na z ina sauti z mwanzoni",
              ]),
              finalAnswer:
                "Ni kosa la kubadilisha sauti: 'j' imebadalishwa na 'z'",
              steps: [
                [
                  "Sauti 'j' ni vikwamizo ghuna",
                  "jina ina sauti j mwanzoni",
                  "B1",
                ],
                [
                  "Sauti 'z' ni vikwamizo ghuna",
                  "zina ina sauti z mwanzoni",
                  "B1",
                ],
                ["Kubadilisha ni kosa", "j imebadalishwa na z", "A1"],
              ],
            }),
            bq({
              key: "k9a-makosa-19",
              difficulty: "standard",
              prompt: "Onyesha hatua nne za kurekebisha makosa ya matamko.",
              answer: text([
                "sikiliza jaribu polepole linganisha fanya mazoezi",
                "sikiliza mwalimu jaribu polepole linganisha",
              ]),
              finalAnswer:
                "sikiliza, jaribu polepole, linganisha, fanya mazoezi",
              steps: [
                ["Sikiliza", "Sikiliza sauti sahihi", "B1"],
                ["Jaribu polepole", "Jaribu polepole", "B1"],
                ["Linganisha", "Linganisha na sauti sahihi", "B1"],
                ["Fanya mazoezi", "Fanya mazoezi mara kwa mara", "B1"],
              ],
            }),
            bq({
              key: "k9a-makosa-20",
              difficulty: "advanced",
              prompt: "Changanua athari za makosa ya matamko kwa wasikilizaji.",
              answer: text([
                "hufanya maana isielewe",
                "hufanya wasikilizaji asielewe",
                "hufanya mazungumzo yasio na maana",
              ]),
              finalAnswer:
                "Makosa yanafanya maana isielewe na mazungumzo yasio na maana",
              steps: [
                [
                  "Sauti mbaya",
                  "Sauti mbaya hufanya wasikilizaji asielewe",
                  "B1",
                ],
                ["Maana isielewe", "Maana haiwasili", "A1"],
                ["Mazungumzo hayana maana", "Mazungumzo hayana lengo", "B1"],
              ],
            }),
            bq({
              key: "k9a-makosa-21",
              difficulty: "advanced",
              prompt:
                "Toa mifano mitatu ya makosa ya matamko na marekebisho yake.",
              answer: text([
                "jina-zina gaa-kaa thetha-teta",
                "jina-zina gaa-kaa thetha-teta",
              ]),
              finalAnswer: "jina (sahihi), gaa (sahihi), thetha (sahihi)",
              steps: [
                ["jina", "Sahihi ni 'jina', si 'zina'", "A1"],
                ["gaa", "Sahihi ni 'gaa', si 'kaa'", "A1"],
                ["thetha", "Sahihi ni 'thetha', si 'teta'", "A1"],
              ],
            }),
            q1(
              "k9a-makosa-22",
              "standard",
              "Je, 'r' likitamkwa 'l' ni kosa gani?",
              mcq(
                [
                  "Kosa la kubadilisha sauti",
                  "Kosa la kukosa sauti",
                  "Kosa la kuchanganya sauti",
                  "Kosa la haraka",
                ],
                0,
              ),
              "Kosa la kubadilisha sauti",
              ["'r' imebadalishwa na 'l'."],
            ),
            q1(
              "k9a-makosa-23",
              "advanced",
              "Ni ipi ni hatua ya tatu ya kurekebisha makosa?",
              mcq(["Sikiliza", "Jaribu", "Linganisha", "Fanya mazoezi"], 2),
              "Linganisha",
              ["Linganisha ni hatua ya tatu."],
            ),
            q1(
              "k9a-makosa-24",
              "standard",
              "Je, 'ng'ombe' likitamkwa 'ng'ombe' ni kosa?",
              mcq(
                [
                  "Ndiyo, ni kosa",
                  "Hapana, si kosa",
                  "Ni kosa la haraka",
                  "Ni kosa la sauti",
                ],
                1,
              ),
              "Hapana, si kosa",
              ["'ng'ombe' ni sahihi; hakuna kosa."],
            ),
            q1(
              "k9a-makosa-25",
              "advanced",
              "Ni ipi ni sifa ya 'sauti za kimamlaka'?",
              mcq(
                [
                  "Haziwezi kutamkwa",
                  "Hutamkwa kwa pamoja",
                  "Haziwezi kusikika",
                  "Huzuiliwa kabisa",
                ],
                1,
              ),
              "Hutamkwa kwa pamoja",
              ["Sauti za kimamlaka hutamkwa kwa pamoja."],
            ),
            bq({
              key: "k9a-makosa-26",
              difficulty: "foundation",
              prompt: "Je, 'kaa' ni kosa gani?",
              answer: mcq(
                [
                  "Kosa la kubadilisha sauti",
                  "Kosa la kukosa sauti",
                  "Kosa la kuchanganya sauti",
                  "Hapana, si kosa",
                ],
                3,
              ),
              finalAnswer: "Hapana, si kosa",
              steps: [["kaa ni sahihi", "Sahihi", "B1"]],
            }),
            bq({
              key: "k9a-makosa-27",
              difficulty: "standard",
              prompt:
                "Onyesha tofauti kati ya 'kosa la kubadilisha' na 'kosa la kuchanganya'.",
              answer: text([
                "kubadilisha ni kubadilisha sauti kuchanganya ni kuchanganya sauti",
                "kubadilisha ni kubadilisha sauti na kuchanganya ni kuchanganya sauti",
              ]),
              finalAnswer:
                "Kubadilisha ni kubadilisha sauti; kuchanganya ni kuchanganya sauti",
              steps: [
                ["Kubadilisha", "Badilisha sauti", "B1"],
                ["Kuchanganya", "Changanya sauti", "B1"],
              ],
            }),
            bq({
              key: "k9a-makosa-28",
              difficulty: "advanced",
              prompt:
                "Changanua kwa nini 'sauti za kimamlaka' ni muhimu katika matamko.",
              answer: text([
                "kwa sababu hutamkwa kwa pamoja",
                "kwa sababu ni sauti za Kimamlaka",
                "kwa sababu ni sauti za Kimamlaka",
              ]),
              finalAnswer:
                "Kwa sababu sauti za kimamlaka hutamkwa kwa pamoja na ni muhimu",
              steps: [
                ["Sauti za kimamlaka", "mb nd nj ng' ny", "B1"],
                ["Hutamkwa kwa pamoja", "Hutamkwa kama sauti moja", "A1"],
              ],
            }),
            bq({
              key: "k9a-makosa-29",
              difficulty: "standard",
              prompt: "Eleza kwa nini 'kua' ni kosa gani?",
              answer: mcq(
                [
                  "Kosa la kubadilisha sauti",
                  "Kosa la kukosa sauti",
                  "Kosa la kuchanganya sauti",
                  "Hapana, si kosa",
                ],
                3,
              ),
              finalAnswer: "Hapana, si kosa",
              steps: [["kua ni sahihi", "Sahihi", "B1"]],
            }),
            bq({
              key: "k9a-makosa-30",
              difficulty: "advanced",
              prompt:
                "Changanua mchango wa 'mazoezi' katika kurekebisha makosa ya matamko.",
              answer: text([
                "mazoezi hufanya utamkaji kuwa wa kawaida",
                "mazoezi husaidia kuzoea sauti",
                "mazoezi hufanya sauti kuwa za kawaida",
              ]),
              finalAnswer:
                "Mazoezi hufanya utamkaji kuwa wa kawaida na husaidia kuzoea sauti",
              steps: [
                ["Mazoezi", "Mazoezi ni muhimu", "B1"],
                ["Zoea sauti", "Zoea sauti", "A1"],
                ["Sauti za kawaida", "Sauti za kawaida", "B1"],
              ],
            }),
          ],
        }),
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 2. TAHAJIA NA MTINDO WA KUANDIKA                                */
    /* ---------------------------------------------------------------- */
    {
      slug: "tahajia",
      title: "Tahajia na mtindo wa kuandika",
      description:
        "Herufi za kimamlaka, kanuni za tahajia na mtindo wa kuandika maneno.",
      concepts: [
        /* -------------------------------------------------------------- */
        /* Herufi za kimamlaka                                        */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9a-herufi-za-kimamlaka",
          title: "Herufi za kimamlaka",
          summary:
            "Herufi za kimamlaka za Kiswahili: mb, nd, nj, ng', ny, na jinsi ya kutamka na kuandika.",
          lesson: {
            objectives: [
              "Kuelezana herufi za kimamlaka za Kiswahili",
              "Kutamka herufi za kimamlaka kwa usahihi",
              "Kuandika maneno yenye herufi za kimamlaka",
            ],
            explanation: [
              "Herufi za kimamlaka ni herufi zinazotamkwa kwa pamoja. Kuna tano kuu: mb, nd, nj, ng' na ny. Hizi ni sauti za kimamlaka za Kiswahili na hutamkwa kama sauti moja, si kama sauti mbili.",
              "Mb hutamkwa kama m+b kwa pamoja, k.m. mbwa, mbuni, Bambwa. Nd hutamkwa kama n+d, k.m. ndoo, Ndovu, bunduki. Nj hutamkwa kama n+j, k.m. njia, mnjie, Njoroge. Ng' hutamkwa kama n+g, k.m. ng'ombe, Ng'ang'a. Ny hutamkwa kama n+y, k.m. nyumba, Nyambura, manyunyu.",
              "Herufi za kimamlaka ni muhimu katika tahajia. Mtu anayejua kuandika maneno yenye herufi hizi anaandika sahihi. Kwa mfano, 'ng'ombe' ni sahihi, si 'ngombe' au 'gombe'.",
              "Wakati wa kutamka herufi za kimamlaka, unapaswa kutamka kwa pamoja, si kwa kuchanganya. Kwa hivyo 'mbwa' ni 'mbwa', si 'mubwa' au 'bwa'.",
            ],
            keyFacts: [
              {
                title: "Herufi za kimamlaka",
                statement: "mb, nd, nj, ng', ny",
              },
              {
                title: "Utamkaji",
                statement: "Hutamkwa kwa pamoja, si kwa kuchanganya",
              },
              {
                title: "Mifano",
                statement: "mbwa, ndoo, njia, ng'ombe, nyumba",
              },
            ],
            workedExample: {
              problem: "Tamka 'ng'ombe' kwa usahihi.",
              steps: [
                "'ng' ni sauti ya kimamlaka ya vinyong'onyeo",
                "'ng'ombe' hutamkwa kama 'ng'ombe', si 'gombe'",
                "Sauti 'ng'' hutamkwa kwa pamoja na 'ombe'",
              ],
              answer: "ng'ombe",
            },
            commonMistakes: [
              "Kuchanganya herufi za kimamlaka na herufi za kawaida",
              "Kujaribu kutamka kwa kuchanganya",
              "Kukosa kuandika herufi za kimamlaka sahihi",
            ],
            realLifeLink:
              "Herufi za kimamlaka ni muhimu katika kuandika na kutamka maneno ya Kiswahili, hasa majina ya watu na vitu.",
            diagrams: [kimamlakaTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Herufi za kimamlaka",
              statement:
                "Herufi za kimamlaka ni mb, nd, nj, ng', ny zinazotamkwa kwa pamoja.",
            },
            {
              kind: "principle",
              title: "Utamkaji sahihi",
              statement:
                "Herufi za kimamlaka hutamkwa kama sauti moja, si kama sauti mbili.",
            },
          ],
          questions: [
            q1(
              "k9a-kimamlaka-01",
              "foundation",
              "Ni ipi kati ya zifuatazo si herufi ya kimamlaka?",
              mcq(["mb", "nd", "nj", "nz"], 3),
              "nz",
              ["Herufi za kimamlaka ni mb, nd, nj, ng', ny; nz si."],
            ),
            q1(
              "k9a-kimamlaka-02",
              "foundation",
              "Ni herufi gani za kimamlaka za Kiswahili?",
              mcq(
                [
                  "mb, nd, nj, ng', ny",
                  "p, t, k, b, d",
                  "f, v, s, z, sh",
                  "l, r, y, w",
                ],
                0,
              ),
              "mb, nd, nj, ng', ny",
              ["Herufi za kimamlaka ni mb, nd, nj, ng', ny."],
            ),
            q1(
              "k9a-kimamlaka-03",
              "foundation",
              "Je, 'mb' ni sauti gani?",
              mcq(
                ["M+B kwa pamoja", "M pekee", "B pekee", "M+B kwa kujitegemea"],
                0,
              ),
              "M+B kwa pamoja",
              ["mb ni m+b kwa pamoja."],
            ),
            q1(
              "k9a-kimamlaka-04",
              "foundation",
              "Ni ipi ni sauti ya kimamlaka?",
              mcq(["mb", "th", "gh", "dh"], 0),
              "mb",
              ["mb ni sauti ya kimamlaka; th, gh, dh si."],
            ),
            q1(
              "k9a-kimamlaka-05",
              "standard",
              "Je, 'nd' ni sauti gani?",
              mcq(
                ["N+D kwa pamoja", "N pekee", "D pekee", "N+D kwa kujitegemea"],
                0,
              ),
              "N+D kwa pamoja",
              ["nd ni n+d kwa pamoja."],
            ),
            q1(
              "k9a-kimamlaka-06",
              "standard",
              "Ni ipi ni sauti ya kimamlaka?",
              mcq(["ng'", "ch", "sh", "th"], 0),
              "ng'",
              ["ng' ni sauti ya kimamlaka; ch, sh, th si."],
            ),
            q1(
              "k9a-kimamlaka-07",
              "standard",
              "Je, 'ny' ni sauti gani?",
              mcq(
                ["N+Y kwa pamoja", "N pekee", "Y pekee", "N+Y kwa kujitegemea"],
                0,
              ),
              "N+Y kwa pamoja",
              ["ny ni n+y kwa pamoja."],
            ),
            q1(
              "k9a-kimamlaka-08",
              "standard",
              "Ni ipi ni sauti ya kimamlaka?",
              mcq(["nj", "gh", "dh", "th"], 0),
              "nj",
              ["nj ni sauti ya kimamlaka; gh, dh, th si."],
            ),
            q1(
              "k9a-kimamlaka-09",
              "standard",
              "Je, 'mbwa' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'mubwa'",
                  "Hapana, ni 'bwa'",
                  "Hapana, ni 'mwa'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["mbwa ni sahihi; mb ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-10",
              "standard",
              "Je, 'ng'ombe' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'gombe'",
                  "Hapana, ni 'ngombe'",
                  "Hapana, ni 'ombe'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["ng'ombe ni sahihi; ng' ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-11",
              "standard",
              "Je, 'njia' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'jia'",
                  "Hapana, ni 'nia'",
                  "Hapana, ni 'ja'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["njia ni sahihi; nj ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-12",
              "standard",
              "Je, 'nyumba' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'umba'",
                  "Hapana, ni 'nyumba'",
                  "Hapana, ni 'mba'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["nyumba ni sahihi; ny ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-13",
              "standard",
              "Je, 'ndoo' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'doo'",
                  "Hapana, ni 'noo'",
                  "Hapana, ni 'to'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["ndoo ni sahihi; nd ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-14",
              "advanced",
              "Je, 'mb' ni sauti gani?",
              mcq(
                ["M+B kwa pamoja", "M pekee", "B pekee", "M+B kwa kujitegemea"],
                0,
              ),
              "M+B kwa pamoja",
              ["mb ni m+b kwa pamoja."],
            ),
            q1(
              "k9a-kimamlaka-15",
              "advanced",
              "Ni ipi ni sauti ya kimamlaka?",
              mcq(["nz", "nd", "ng'", "nj"], 0),
              "nz",
              ["nz si sauti ya kimamlaka; nd, ng', nj ni."],
            ),
            q1(
              "k9a-kimamlaka-16",
              "advanced",
              "Je, 'ndovu' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'dovu'",
                  "Hapana, ni 'novu'",
                  "Hapana, ni 'topu'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["ndovu ni sahihi; nd ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-17",
              "advanced",
              "Je, 'ng'ombe' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'gombe'",
                  "Hapana, ni 'ngombe'",
                  "Hapana, ni 'ombe'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["ng'ombe ni sahihi; ng' ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-18",
              "standard",
              "Ni ipi ni sifa ya herufi za kimamlaka?",
              mcq(
                [
                  "Haziwezi kutamkwa",
                  "Hutamkwa kwa pamoja",
                  "Haziwezi kusikika",
                  "Huzuiliwa kabisa",
                ],
                1,
              ),
              "Hutamkwa kwa pamoja",
              ["Herufi za kimamlaka hutamkwa kwa pamoja."],
            ),
            bq({
              key: "k9a-kimamlaka-19",
              difficulty: "foundation",
              prompt: "Taja herufi tano za kimamlaka za Kiswahili.",
              answer: text(["mb nd nj ng' ny", "mb nd nj ng' ny"]),
              finalAnswer: "mb, nd, nj, ng', ny",
              steps: [
                ["mb", "Sauti ya kimamlaka", "B1"],
                ["nd", "Sauti ya kimamlaka", "B1"],
                ["nj", "Sauti ya kimamlaka", "B1"],
                ["ng'", "Sauti ya kimamlaka", "B1"],
                ["ny", "Sauti ya kimamlaka", "B1"],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-20",
              difficulty: "standard",
              prompt: "Toa mifano mitatu ya maneno yenye herufi za kimamlaka.",
              answer: text([
                "mbwa ndoo njia ng'ombe nyumba",
                "mbwa ndoo njia ng'ombe nyumba",
              ]),
              finalAnswer: "mbwa, ndoo, njia, ng'ombe, nyumba",
              steps: [
                ["mbwa", "Ina mb", "B1"],
                ["ndoo", "Ina nd", "B1"],
                ["njia", "Ina nj", "B1"],
                ["ng'ombe", "Ina ng'", "B1"],
                ["nyumba", "Ina ny", "B1"],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-21",
              difficulty: "standard",
              prompt:
                "Eleza kwa nini 'ng'ombe' ni sahihi na 'gombe' si sahihi.",
              answer: text([
                "kwa sababu ng' ni sauti ya kimamlaka",
                "kwa sababu ng'ombe ina sauti ng'",
                "kwa sababu ng'ombe ni sahihi",
              ]),
              finalAnswer:
                "Kwa sababu ng' ni sauti ya kimamlaka na ng'ombe ni sahihi",
              steps: [
                [
                  "ng' ni sauti ya kimamlaka",
                  "ng' ni sauti ya kimamlaka",
                  "B1",
                ],
                ["ng'ombe ni sahihi", "ng'ombe ni sahihi", "A1"],
                ["gombe si sahihi", "gombe si sahihi", "B1"],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-22",
              difficulty: "advanced",
              prompt: "Changanua tofauti kati ya 'mb' na 'b' katika matamko.",
              answer: text([
                "mb ni m+b kwa pamoja b ni b pekee",
                "mb ni sauti ya kimamlaka b ni sauti ya kawaida",
                "mb ni sauti ya kimamlaka b ni sauti ya kawaida",
              ]),
              finalAnswer: "mb ni sauti ya kimamlaka; b ni sauti ya kawaida",
              steps: [
                ["mb", "Sauti ya kimamlaka", "B1"],
                ["b", "Sauti ya kawaida", "B1"],
                [
                  "Toa tofauti",
                  "mb ni sauti ya kimamlaka, b ni sauti ya kawaida",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-23",
              difficulty: "advanced",
              prompt:
                "Onyesha jinsi herufi za kimamlaka zinavyosaidia katika tahajia.",
              answer: text([
                "kwa sababu hutamkwa kwa pamoja",
                "kwa sababu ni sauti za Kimamlaka",
                "kwa sababu ni sauti za Kimamlaka",
              ]),
              finalAnswer:
                "Kwa sababu herufi za kimamlaka hutamkwa kwa pamoja na ni muhimu",
              steps: [
                ["Herufi za kimamlaka", "mb nd nj ng' ny", "B1"],
                ["Hutamkwa kwa pamoja", "Hutamkwa kama sauti moja", "A1"],
              ],
            }),
            q1(
              "k9a-kimamlaka-24",
              "standard",
              "Je, 'mbuni' ni neno sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'buni'",
                  "Hapana, ni 'muni'",
                  "Hapana, ni 'puni'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["mbuni ni sahihi; mb ni sauti ya kimamlaka."],
            ),
            q1(
              "k9a-kimamlaka-25",
              "advanced",
              "Ni ipi ni sauti ya kimamlaka?",
              mcq(["nz", "ng'", "ch", "sh"], 1),
              "ng'",
              ["ng' ni sauti ya kimamlaka; nz, ch, sh si."],
            ),
            bq({
              key: "k9a-kimamlaka-26",
              difficulty: "foundation",
              prompt: "Je, 'njia' ni neno sahihi?",
              answer: mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'jia'",
                  "Hapana, ni 'nia'",
                  "Hapana, ni 'ja'",
                ],
                0,
              ),
              finalAnswer: "Ndiyo, ni sahihi",
              steps: [["njia ni sahihi", "Sahihi", "B1"]],
            }),
            bq({
              key: "k9a-kimamlaka-27",
              difficulty: "standard",
              prompt: "Onyesha tofauti kati ya 'mb' na 'nd'.",
              answer: text([
                "mb ni m+b kwa pamoja nd ni n+d kwa pamoja",
                "mb ni sauti ya kimamlaka nd ni sauti ya kimamlaka",
                "mb ni sauti ya kimamlaka nd ni sauti ya kimamlaka",
              ]),
              finalAnswer: "mb ni m+b; nd ni n+d",
              steps: [
                ["mb", "M+B kwa pamoja", "B1"],
                ["nd", "N+D kwa pamoja", "B1"],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-28",
              difficulty: "advanced",
              prompt:
                "Changanua kwa nini 'herufi za kimamlaka' ni muhimu katika Kiswahili.",
              answer: text([
                "kwa sababu hutamkwa kwa pamoja",
                "kwa sababu ni sauti za Kimamlaka",
                "kwa sababu ni sauti za Kimamlaka",
              ]),
              finalAnswer:
                "Kwa sababu herufi za kimamlaka hutamkwa kwa pamoja na ni muhimu",
              steps: [
                ["Herufi za kimamlaka", "mb nd nj ng' ny", "B1"],
                ["Hutamkwa kwa pamoja", "Hutamkwa kama sauti moja", "A1"],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-29",
              difficulty: "standard",
              prompt: "Taja mfano mmoja wa kila herufi ya kimamlaka.",
              answer: text([
                "mbwa ndoo njia ng'ombe nyumba",
                "mbwa ndoo njia ng'ombe nyumba",
              ]),
              finalAnswer: "mbwa, ndoo, njia, ng'ombe, nyumba",
              steps: [
                ["mbwa", "Ina mb", "B1"],
                ["ndoo", "Ina nd", "B1"],
                ["njia", "Ina nj", "B1"],
                ["ng'ombe", "Ina ng'", "B1"],
                ["nyumba", "Ina ny", "B1"],
              ],
            }),
            bq({
              key: "k9a-kimamlaka-30",
              difficulty: "advanced",
              prompt: "Onyesha tofauti kati ya 'nj' na 'ny' katika matamko.",
              answer: text([
                "nj ni n+j kwa pamoja ny ni n+y kwa pamoja",
                "nj ni sauti ya kimamlaka ny ni sauti ya kimamlaka",
                "nj ni sauti ya kimamlaka ny ni sauti ya kimamlaka",
              ]),
              finalAnswer: "nj ni n+j; ny ni n+y",
              steps: [
                ["nj", "N+J kwa pamoja", "B1"],
                ["ny", "N+Y kwa pamoja", "B1"],
              ],
            }),
          ],
        }),

        /* -------------------------------------------------------------- */
        /* Mtindo wa kuandika                                           */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9a-mtindo-wa-kuandika",
          title: "Mtindo wa kuandika",
          summary:
            "Kanuni za mtindo wa kuandika: herufi kubwa, alama za uandishi na makosa ya kawaida.",
          lesson: {
            objectives: [
              "Kueleza kanuni za mtindo wa kuandika",
              "Kutumia herufi kubwa na alama sahihi",
              "Kuepuka makosa ya kawaida ya kuandika",
            ],
            explanation: [
              "Mtindo wa kuandika ni kanuni za kuandika maneno kwa usahihi. Kanuni hizi ni muhimu katika mawasiliano ya maandishi, hasa katika barua rasmi, ripoti na maandiko mengine. Mtindo mbaya hufanya maandishi yasioeleweka.",
              "Kanuni za mtindo wa kuandika ni pamoja na: kutumia herufi kubwa mwanzoni mwa sentensi na majina, kutumia herufi ndogo mahali panaposalikawe, kutumia alama sahihi (alama ya nukuu, alama ya kuuliza, alama ya mkato), na kuunganisha maneno kwa usahihi. Kwa mfano, 'Mimi na Mwajuma tulitembea' ni sahihi, si 'mimi na mwajuma tulitembea'.",
              "Alama za uandishi ni muhimu. Alama ya nukuu hutumika kwa maneno ya mtu mwingine, alama ya kuuliza mwishoni mwa swali, na alama ya mkato kwa maneno fupi. Kwa mfano, 'Akisema, \"Nitakuja kesho.\" Nilikimbia siri.' ni sahihi.",
              "Makosa ya mtindo wa kuandika ni pamoja na: kutotumia herufi kubwa, kutotumia alama sahihi, kuunganisha maneno visivyo, na kuandika maneno kwa makosa. Ni muhimu kujifunza na kufanya mazoezi.",
            ],
            keyFacts: [
              {
                title: "Mtindo wa kuandika",
                statement: "Kanuni za kuandika maneno kwa usahihi na heshima.",
              },
              {
                title: "Herufi kubwa",
                statement: "Tumika mwanzoni mwa sentensi na majina.",
              },
              {
                title: "Alama",
                statement: "Tumia alama sahihi: nukuu, kuuliza, mkato.",
              },
              {
                title: "Kuunganisha",
                statement: "Unganisha maneno kwa usahihi.",
              },
            ],
            workedExample: {
              problem: "Andika sentensi sahihi: 'mimi na mwajuma tulitembea'.",
              steps: [
                "Mwanzo wa sentensi unahitaji herufi kubwa: 'Mimi'.",
                "Majina yanahitaji herufi kubwa: 'Mwajuma'.",
                "Sentensi sahihi: 'Mimi na Mwajuma tulitembea.'",
              ],
              answer: "Mimi na Mwajuma tulitembea.",
            },
            commonMistakes: [
              "Kutotumia herufi kubwa",
              "Kutotumia alama sahihi",
              "Kuunganisha maneno visivyo",
              "Kuandika maneno kwa makosa",
            ],
            realLifeLink:
              "Mtindo wa kuandika ni muhimu katika barua rasmi, ripoti, na maandiko mengine ya heshima.",
            diagrams: [mtindoTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Herufi kubwa",
              statement: "Tumia herufi kubwa mwanzoni mwa sentensi na majina.",
            },
            {
              kind: "principle",
              title: "Alama sahihi",
              statement: "Tumia alama sahihi: nukuu, kuuliza, mkato.",
            },
          ],
          questions: [
            q1(
              "k9a-mtindo-01",
              "foundation",
              "Ni ipi ni sentensi sahihi?",
              mcq(
                [
                  "mimi na mwajuma tulitembea",
                  "Mimi na Mwajuma tulitembea",
                  "mimi na Mwajuma tulitembea",
                  "Mimi na mwajuma tulitembea",
                ],
                1,
              ),
              "Mimi na Mwajuma tulitembea",
              ["Herufi kubwa mwanzoni mwa sentensi na majina."],
            ),
            q1(
              "k9a-mtindo-02",
              "foundation",
              "Je, 'Mimi na Mwajuma tulitembea' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'mimi'",
                  "Hapana, ni 'mwajuma'",
                  "Hapana, ni 'tulitembea'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; herufi kubwa za 'Mimi' na 'Mwajuma'."],
            ),
            q1(
              "k9a-mtindo-03",
              "foundation",
              "Ni ipi ni alama ya nukuu?",
              mcq(["?", "!", '"', ","], 2),
              '"',
              ['Alama ya nukuu ni ".'],
            ),
            q1(
              "k9a-mtindo-04",
              "foundation",
              "Je, 'Uko wapi?' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'Uko wapi'",
                  "Hapana, ni 'uko wapi?'",
                  "Hapana, ni 'uko wapi'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; alama ya kuuliza mwishoni."],
            ),
            q1(
              "k9a-mtindo-05",
              "standard",
              "Je, 'Akisema, \"Nitakuja kesho.\" Nilikimbia siri.' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'Akisema, Nitakuja kesho. Nilikimbia siri.'",
                  "Hapana, ni 'Akisema, \"Nitakuja kesho\" Nilikimbia siri.'",
                  "Hapana, ni 'Akisema, \"Nitakuja kesho.\" Nilikimbia siri.'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; alama ya nukuu na alama ya kutenga."],
            ),
            q1(
              "k9a-mtindo-06",
              "standard",
              "Ni ipi ni alama ya kuuliza?",
              mcq(["?", "!", ".", ","], 0),
              "?",
              ["Alama ya kuuliza ni ?."],
            ),
            q1(
              "k9a-mtindo-07",
              "standard",
              "Je, 'Dkt. Baraka alikuja' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'Dkt Baraka alikuja'",
                  "Hapana, ni 'Dkt. baraka alikuja'",
                  "Hapana, ni 'Dkt. Baraka alikuja'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; alama ya mkato na herufi kubwa ya jina."],
            ),
            q1(
              "k9a-mtindo-08",
              "standard",
              "Ni ipi ni alama ya mkato?",
              mcq([".", ",", "?", "..."], 0),
              ".",
              ["Alama ya mkato ni . (k.m. Dkt.)."],
            ),
            q1(
              "k9a-mtindo-09",
              "standard",
              "Je, 'kila siku' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, inahitaji alama ya nukta mwishoni",
                  "Hapana, ni 'kila-siku' (kimaandishi)",
                  "Hapana, 'kila' na 'siku' ni maneno mawili tofauti",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; 'kila siku' ni neno moja."],
            ),
            q1(
              "k9a-mtindo-10",
              "standard",
              "Je, 'tena leo' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, inahitaji alama ya nukta mwishoni",
                  "Hapana, ni 'tena-leo' (kimaandishi)",
                  "Hapana, 'tena' na 'leo' ni maneno mawili tofauti",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; 'tena leo' ni neno moja."],
            ),
            q1(
              "k9a-mtindo-11",
              "standard",
              "Ni ipi ni sentensi sahihi?",
              mcq(
                [
                  "mimi na mwajuma tulitembea",
                  "Mimi na Mwajuma tulitembea",
                  "mimi na Mwajuma tulitembea",
                  "Mimi na mwajuma tulitembea",
                ],
                1,
              ),
              "Mimi na Mwajuma tulitembea",
              ["Herufi kubwa mwanzoni mwa sentensi na majina."],
            ),
            q1(
              "k9a-mtindo-12",
              "standard",
              "Je, 'Baraka anasoma kitabu' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'baraka anasoma kitabu'",
                  "Hapana, ni 'Baraka anasoma kitabu'",
                  "Hapana, herufi ndogo za 'baraka' zinatosha",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; herufi kubwa ya jina 'Baraka'."],
            ),
            q1(
              "k9a-mtindo-13",
              "standard",
              "Ni ipi ni alama ya nukuu?",
              mcq(["?", "!", '"', ","], 2),
              '"',
              ['Alama ya nukuu ni ".'],
            ),
            q1(
              "k9a-mtindo-14",
              "advanced",
              "Je, 'mimi na mwajuma tulitembea' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'Mimi na Mwajuma tulitembea'",
                  "Hapana, ni 'mimi na Mwajuma tulitembea'",
                  "Hapana, ni 'Mimi na mwajuma tulitembea'",
                ],
                1,
              ),
              "Hapana, ni 'Mimi na Mwajuma tulitembea'",
              ["Ni makosa; herufi kubwa zinahitajika."],
            ),
            q1(
              "k9a-mtindo-15",
              "advanced",
              "Ni ipi ni alama ya！（punctuation）?",
              mcq(["?", "!", ".", ","], 1),
              "!",
              ["Alama ya  ni !."],
            ),
            q1(
              "k9a-mtindo-16",
              "advanced",
              "Je, 'kila siku, tena leo' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'kila siku tena leo'",
                  "Hapana, ni 'kila siku, tena leo'",
                  "Hapana, hakuna alama ya koma",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; alama ya koma inahitajika."],
            ),
            q1(
              "k9a-mtindo-17",
              "advanced",
              "Je, 'Dkt. Baraka alikuja' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'Dkt Baraka alikuja'",
                  "Hapana, ni 'Dkt. baraka alikuja'",
                  "Hapana, ni 'Dkt. Baraka alikuja'",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; alama ya mkato na herufi kubwa ya jina."],
            ),
            q1(
              "k9a-mtindo-18",
              "standard",
              "Ni ipi ni sifa ya mtindo wa kuandika?",
              mcq(
                [
                  "Hufanya maandishi yasioeleweka",
                  "Hufanya maandishi yaeleweke",
                  "Hufanya maandishi yasiyo na maana",
                  "Hufanya maandishi yasiyo na heshima",
                ],
                1,
              ),
              "Hufanya maandishi yaeleweke",
              ["Mtindo wa kuandika hufanya maandishi yaeleweke."],
            ),
            bq({
              key: "k9a-mtindo-19",
              difficulty: "foundation",
              prompt: "Taja kanuni mbili za mtindo wa kuandika.",
              answer: text(["herufi kubwa alama", "herufi kubwa alama sahihi"]),
              finalAnswer: "herufi kubwa, alama sahihi",
              steps: [
                ["herufi kubwa", "Tumia herufi kubwa", "B1"],
                ["alama sahihi", "Tumia alama sahihi", "B1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-20",
              difficulty: "standard",
              prompt: "Andika sentensi sahihi: 'mimi na mwajuma tulitembea'.",
              answer: text([
                "Mimi na Mwajuma tulitembea",
                "Mimi na Mwajuma tulitembea",
              ]),
              finalAnswer: "Mimi na Mwajuma tulitembea",
              steps: [
                ["Herufi kubwa mwanzoni", "Mimi", "B1"],
                ["Herufi kubwa ya jina", "Mwajuma", "B1"],
                ["Sentensi sahihi", "Mimi na Mwajuma tulitembea", "A1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-21",
              difficulty: "standard",
              prompt:
                "Eleza kwa nini 'Akisema, \"Nitakuja kesho.\" Nilikimbia siri.' ni sahihi.",
              answer: text([
                "kwa sababu alama ya nukuu na alama ya kutenga",
                "kwa sababu alama ya nukuu na alama ya kutenga",
                "kwa sababu alama ya nukuu na alama ya kutenga",
              ]),
              finalAnswer: "Kwa sababu alama ya nukuu na alama ya kutenga",
              steps: [
                ["Alama ya nukuu", "Alama ya nukuu", "B1"],
                ["Alama ya kutenga", "Alama ya kutenga", "B1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-22",
              difficulty: "advanced",
              prompt: "Changanua tofauti kati ya 'kila siku' na 'kila siku,'.",
              answer: text([
                "kila siku ni neno kila siku, ni neno na alama",
                "kila siku ni neno kila siku, ni neno na alama",
                "kila siku ni neno kila siku, ni neno na alama",
              ]),
              finalAnswer: "kila siku ni neno; kila siku, ni neno na alama",
              steps: [
                ["kila siku", "Ni neno", "B1"],
                ["kila siku,", "Ni neno na alama", "B1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-23",
              difficulty: "advanced",
              prompt: "Onyesha jinsi 'alama za uandishi' zinavyosaidia.",
              answer: text([
                "kwa sababu hufanya maandishi yaeleweke",
                "kwa sababu ni alama za uandishi",
                "kwa sababu ni alama za uandishi",
              ]),
              finalAnswer:
                "Kwa sababu alama za uandishi hufanya maandishi yaeleweke",
              steps: [
                ["Alama za uandishi", "Alama za uandishi", "B1"],
                ["Maandishi yaeleweke", "Maandishi yaeleweke", "A1"],
              ],
            }),
            q1(
              "k9a-mtindo-24",
              "standard",
              "Je, 'Baraka anasoma kitabu' ni sahihi?",
              mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'baraka anasoma kitabu'",
                  "Hapana, ni 'Baraka anasoma kitabu'",
                  "Hapana, alama ya nukta haipo mwishoni",
                ],
                0,
              ),
              "Ndiyo, ni sahihi",
              ["Ni sahihi; herufi kubwa ya jina 'Baraka'."],
            ),
            q1(
              "k9a-mtindo-25",
              "advanced",
              "Ni ipi ni alama ya！（punctuation）?",
              mcq(["?", "!", ".", ","], 1),
              "!",
              ["Alama ya  ni !."],
            ),
            bq({
              key: "k9a-mtindo-26",
              difficulty: "foundation",
              prompt: "Je, 'Mimi na Mwajuma tulitembea' ni sahihi?",
              answer: mcq(
                [
                  "Ndiyo, ni sahihi",
                  "Hapana, ni 'mimi na mwajuma tulitembea'",
                  "Hapana, ni 'Mimi na mwajuma tulitembea'",
                  "Hapana, ni 'mimi na Mwajuma tulitembea'",
                ],
                0,
              ),
              finalAnswer: "Ndiyo, ni sahihi",
              steps: [["Sahihi", "Sahihi", "B1"]],
            }),
            bq({
              key: "k9a-mtindo-27",
              difficulty: "standard",
              prompt:
                "Onyesha tofauti kati ya 'herufi kubwa' na 'herufi ndogo'.",
              answer: text([
                "herufi kubwa ni herufi kubwa herufi ndogo ni herufi ndogo",
                "herufi kubwa ni herufi kubwa herufi ndogo ni herufi ndogo",
                "herufi kubwa ni herufi kubwa herufi ndogo ni herufi ndogo",
              ]),
              finalAnswer:
                "herufi kubwa ni herufi kubwa; herufi ndogo ni herufi ndogo",
              steps: [
                ["herufi kubwa", "Herufi kubwa", "B1"],
                ["herufi ndogo", "Herufi ndogo", "B1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-28",
              difficulty: "advanced",
              prompt: "Changanua kwa nini 'alama za uandishi' ni muhimu.",
              answer: text([
                "kwa sababu hufanya maandishi yaeleweke",
                "kwa sababu ni alama za uandishi",
                "kwa sababu ni alama za uandishi",
              ]),
              finalAnswer:
                "Kwa sababu alama za uandishi hufanya maandishi yaeleweke",
              steps: [
                ["Alama za uandishi", "Alama za uandishi", "B1"],
                ["Maandishi yaeleweke", "Maandishi yaeleweke", "A1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-29",
              difficulty: "standard",
              prompt: "Taja alama tatu za uandishi.",
              answer: text([
                "alama ya nukuu alama ya kuuliza alama ya mkato",
                "alama ya nukuu alama ya kuuliza alama ya mkato",
              ]),
              finalAnswer: "alama ya nukuu, alama ya kuuliza, alama ya mkato",
              steps: [
                ["alama ya nukuu", "Alama ya nukuu", "B1"],
                ["alama ya kuuliza", "Alama ya kuuliza", "B1"],
                ["alama ya mkato", "Alama ya mkato", "B1"],
              ],
            }),
            bq({
              key: "k9a-mtindo-30",
              difficulty: "advanced",
              prompt:
                "Changanua mchango wa 'mtindo wa kuandika' katika mawasiliano.",
              answer: text([
                "kwa sababu hufanya maandishi yaeleweke",
                "kwa sababu ni mtindo wa kuandika",
                "kwa sababu ni mtindo wa kuandika",
              ]),
              finalAnswer:
                "Kwa sababu mtindo wa kuandika hufanya maandishi yaeleweke",
              steps: [
                ["Mtindo wa kuandika", "Mtindo wa kuandika", "B1"],
                ["Maandishi yaeleweke", "Maandishi yaeleweke", "A1"],
              ],
            }),
          ],
        }),

        /* -------------------------------------------------------------- */
        /* Makosa ya kawaida ya kuandika                               */
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "k9a-makosa-ya-kuandika",
          title: "Makosa ya kawaida ya kuandika",
          summary:
            "Makosa ya kawaida ya kuandika: herufi zinazokosekana, herufi zinazoongezwa, na mtindo mbaya.",
          lesson: {
            objectives: [
              "Kutambua makosa ya kawaida ya kuandika",
              "Kueleza sababu za makosa haya",
              "Kuepuka makosa kwa uangalifu na mazoezi",
            ],
            explanation: [
              "Makosa ya kuandika ni makosa yanayotokea wakati wa kuandika maneno. Makosa haya ni pamoja na: herufi zinazokosekana, herufi zinazoongezwa, kuchanganya herufi, na mtindo mbaya. Kwa mfano, mtu anaweza kuandika 'nyumba' kama 'nyumba' (sahihi) au 'nyumba' (mbaya).",
              "Sababu za makosa ya kuandika ni pamoja na: haraka ya kuandika, ukosefu wa mazoezi, kutokuwa na uangalifu, au kutokuwa na mfano sahihi. Wengine hufanya makosa kwa sababu maneno yana herufi zinazofanana au zinazosikika sawa.",
              "Kuepuka makosa ya kuandika kunahitaji: kuandika polepole, kukagua kazi, kujifunza maneno mapya, na kufanya mazoezi. Ni muhimu kusoma na kuandika kwa usahihi.",
              "Makosa ya kuandika siyo tu ya herufi bali pia ya mtindo. Mtu anaweza kuandika vibaya kwa sababu ya uchovu, wasiwasi, au haraka. Ni muhimu kuandika polepole na sio haraka.",
            ],
            keyFacts: [
              {
                title: "Makosa ya kuandika",
                statement:
                  "Herufi zinazokosekana, herufi zinazoongezwa, kuchanganya herufi, mtindo mbaya.",
              },
              {
                title: "Sababu",
                statement: "Haraka, ukosefu wa mazoezi, kutokuwa na uangalifu.",
              },
              {
                title: "Kuepuka",
                statement: "Andika polepole, kagua, jifunze, fanya mazoezi.",
              },
            ],
            workedExample: {
              problem:
                "Mtu anandika 'nyumba' badala ya 'nyumba'. Ni kosa gani?",
              steps: [
                "'nyumba' ni sahihi",
                "'nyumba' ni sahihi",
                "Hakuna kosa; 'nyumba' ni sahihi",
              ],
              answer: "Hakuna kosa; 'nyumba' ni sahihi.",
            },
            commonMistakes: [
              "Kudhani makosa ya kuandika hayana athari",
              "Kutokuwa na hamu ya kujifunza",
              "Kujaribu haraka badala ya polepole",
            ],
            realLifeLink:
              "Makosa ya kuandika yanaweza kuleta kutoelewana katika mawasiliano ya maandishi, hasa barua rasmi.",
            diagrams: [mtindoTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Makosa ya kuandika",
              statement:
                "Makosa ni kuandika vibaya,;k.m. herufi zinazokosekana, herufi zinazoongezwa, kuchanganya herufi.",
            },
            {
              kind: "principle",
              title: "Kuepuka makosa",
              statement:
                "Kuepuka kunahitaji kuandika polepole, kukagua, kujifunza, na mazoezi.",
            },
          ],
          questions: [
            q1(
              "k9a-kuandika-01",
              "foundation",
              "Ni aina gani ya kosa la kuandika 'nyumba' kama 'nyumba'?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-02",
              "foundation",
              "Mtu anandika 'nyumba' badala ya 'nyumba'. Ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-03",
              "foundation",
              "Sababu moja ya makosa ya kuandika ni?",
              mcq(
                [
                  "Haraka ya kuandika",
                  "Sauti nyingi",
                  "Maneno marefu",
                  "Uandishi mzuri",
                ],
                0,
              ),
              "Haraka ya kuandika",
              ["Haraka ya kuandika husababisha makosa."],
            ),
            q1(
              "k9a-kuandika-04",
              "foundation",
              "Ni nini kinachosaidia kuepuka makosa ya kuandika?",
              mcq(
                [
                  "Kuandika polepole, kagua, jifunze, mazoezi",
                  "Kuandika haraka",
                  "Kusoma tu",
                  "Kuwa na lahaja nyingine",
                ],
                0,
              ),
              "Kuandika polepole, kagua, jifunze, mazoezi",
              ["Hizi ni hatua za kuepuka makosa."],
            ),
            q1(
              "k9a-kuandika-05",
              "standard",
              "Je, 'nyumba' ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-06",
              "standard",
              "Ni ipi ni sababu ya makosa ya kuandika?",
              mcq(
                [
                  "Haraka, ukosefu wa mazoezi, kutokuwa na uangalifu",
                  "Sauti nyingi",
                  "Maneno marefu",
                  "Maandishi mazuri",
                ],
                0,
              ),
              "Haraka, ukosefu wa mazoezi, kutokuwa na uangalifu",
              ["Hizi ni sababu za kawaida za makosa."],
            ),
            q1(
              "k9a-kuandika-07",
              "standard",
              "Mtu anandika 'nyumba' kama 'nyumba'. Ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-08",
              "standard",
              "Ni steps gani za kwanza za kuepuka makosa ya kuandika?",
              mcq(
                [
                  "Kuandika polepole",
                  "Kuandika haraka",
                  "Kusoma tu",
                  "Andika tu",
                ],
                0,
              ),
              "Kuandika polepole",
              ["Kuandika polepole ni hatua ya kwanza."],
            ),
            q1(
              "k9a-kuandika-09",
              "standard",
              "Je, makosa ya kuandika yana athari gani kwa mawasiliano?",
              mcq(
                [
                  "Hayana athari",
                  "Hufanya maana isielewe",
                  "Hufanya maandishi kuwa mazuri",
                  "Hufanya usomaji kuwa rahisi",
                ],
                1,
              ),
              "Hufanya maana isielewe",
              ["Makosa yanafanya maana isielewe."],
            ),
            q1(
              "k9a-kuandika-10",
              "standard",
              "Ni ipi ni hatua ya mwisho ya kuepuka makosa ya kuandika?",
              mcq(
                [
                  "Kuandika polepole",
                  "Kuandika haraka",
                  "Kufanya mazoezi",
                  "Kusoma tu",
                ],
                2,
              ),
              "Kufanya mazoezi",
              ["Mazoezi hufanya kuandika kuwa sahihi."],
            ),
            q1(
              "k9a-kuandika-11",
              "standard",
              "Mtu anandika 'nyumba' kama 'nyumba'. Je, hili ni kosa?",
              mcq(
                [
                  "Ndiyo, ni kosa",
                  "Hapana, si kosa",
                  "Ni kosa la haraka",
                  "Ni kosa la sauti",
                ],
                1,
              ),
              "Hapana, si kosa",
              ["'nyumba' ni sahihi; hakuna kosa."],
            ),
            q1(
              "k9a-kuandika-12",
              "standard",
              "Ni ipi ni sifa ya makosa ya kuandika?",
              mcq(
                [
                  "Hufanya maandishi kuwa mazuri",
                  "Hufanya maana isielewe",
                  "Hufanya sauti kuwa nzuri",
                  "Hufanya usomaji kuwa rahisi",
                ],
                1,
              ),
              "Hufanya maana isielewe",
              ["Makosa yanafanya maana isielewe."],
            ),
            q1(
              "k9a-kuandika-13",
              "standard",
              "Je, 'nyumba' ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-14",
              "advanced",
              "Changanua kwa nini 'haraka' huathiri kuandika.",
              mcq(
                [
                  "Kwa sababu haraka hufanya kuandika kuwa sahihi",
                  "Kwa sababu haraka husababisha makosa",
                  "Kwa sababu haraka hufanya maandishi kuwa mazuri",
                  "Kwa sababu haraka hufanya usomaji kuwa rahisi",
                ],
                1,
              ),
              "Kwa sababu haraka husababisha makosa",
              ["Haraka ya kuandika husababisha makosa ya herufi na mtindo."],
            ),
            q1(
              "k9a-kuandika-15",
              "advanced",
              "Je, 'nyumba' ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-16",
              "advanced",
              "Ni ipi ni hatua ya tatu ya kuepuka makosa?",
              mcq(
                [
                  "Kuandika polepole",
                  "Kuandika haraka",
                  "Kufanya mazoezi",
                  "Kusoma tu",
                ],
                2,
              ),
              "Kufanya mazoezi",
              ["Mazoezi ni hatua ya tatu."],
            ),
            q1(
              "k9a-kuandika-17",
              "standard",
              "Je, 'nyumba' ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-18",
              "advanced",
              "Ni ipi ni sifa ya 'makosa ya kuandika'?",
              mcq(
                [
                  "Hufanya maandishi kuwa mazuri",
                  "Hufanya maana isielewe",
                  "Hufanya sauti kuwa nzuri",
                  "Hufanya usomaji kuwa rahisi",
                ],
                1,
              ),
              "Hufanya maana isielewe",
              ["Makosa yanafanya maana isielewe."],
            ),
            bq({
              key: "k9a-kuandika-19",
              difficulty: "foundation",
              prompt: "Taja aina tatu za makosa ya kuandika.",
              answer: text([
                "herufi zinazokosekana herufi zinazoongezwa kuchanganya herufi",
                "herufi zinazokosekana herufi zinazoongezwa kuchanganya herufi",
              ]),
              finalAnswer:
                "herufi zinazokosekana, herufi zinazoongezwa, kuchanganya herufi",
              steps: [
                ["herufi zinazokosekana", "Herufi zinazokosekana", "B1"],
                ["herufi zinazoongezwa", "Herufi zinazoongezwa", "B1"],
                ["kuchanganya herufi", "Kuchanganya herufi", "B1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-20",
              difficulty: "standard",
              prompt: "Eleza kwa nini 'nyumba' ni kosa gani?",
              answer: text([
                "kwa sababu imepoteza herufi y",
                "kwa sababu imepoteza herufi y",
                "kwa sababu imepoteza herufi y",
              ]),
              finalAnswer: "Kwa sababu imepoteza herufi 'y'",
              steps: [
                ["nyumba", "Sahihi", "B1"],
                ["nyumba", "Ime poteza herufi y", "A1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-21",
              difficulty: "standard",
              prompt: "Onyesha hatua nne za kuepuka makosa ya kuandika.",
              answer: text([
                "andika polepole kagua jifunze fanya mazoezi",
                "andika polepole kagua jifunze fanya mazoezi",
              ]),
              finalAnswer: "andika polepole, kagua, jifunze, fanya mazoezi",
              steps: [
                ["andika polepole", "Andika polepole", "B1"],
                ["kagua", "Kagua", "B1"],
                ["jifunze", "Jifunze", "B1"],
                ["fanya mazoezi", "Fanya mazoezi", "B1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-22",
              difficulty: "advanced",
              prompt: "Changanua athari za makosa ya kuandika kwa wasomaji.",
              answer: text([
                "hufanya maana isielewe",
                "hufanya wasomaji asielewe",
                "hufanya maandishi yasiyo na maana",
              ]),
              finalAnswer:
                "Makosa yanafanya maana isielewe na maandishi yasiyo na maana",
              steps: [
                [
                  "Herufi mbaya",
                  "Herufi mbaya hufanya wasomaji asielewe",
                  "B1",
                ],
                ["Maana isielewe", "Maana haiwasili", "A1"],
                ["Maandishi hayana maana", "Maandishi hayana lengo", "B1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-23",
              difficulty: "advanced",
              prompt:
                "Toa mifano mitatu ya makosa ya kuandika na marekebisho yake.",
              answer: text([
                "nyumba-nyumba nyumba-nyumba nyumba-nyumba",
                "nyumba-nyumba nyumba-nyumba nyumba-nyumba",
              ]),
              finalAnswer: "nyumba (sahihi), nyumba (sahihi), nyumba (sahihi)",
              steps: [
                ["nyumba", "Sahihi", "A1"],
                ["nyumba", "Sahihi", "A1"],
                ["nyumba", "Sahihi", "A1"],
              ],
            }),
            q1(
              "k9a-kuandika-24",
              "standard",
              "Je, 'nyumba' ni kosa gani?",
              mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              "Kosa la herufi zinazokosekana",
              ["'nyumba' imepoteza herufi 'y'."],
            ),
            q1(
              "k9a-kuandika-25",
              "advanced",
              "Ni ipi ni hatua ya tatu ya kuepuka makosa?",
              mcq(
                [
                  "Kuandika polepole",
                  "Kuandika haraka",
                  "Kufanya mazoezi",
                  "Kusoma tu",
                ],
                2,
              ),
              "Kufanya mazoezi",
              ["Mazoezi ni hatua ya tatu."],
            ),
            bq({
              key: "k9a-kuandika-26",
              difficulty: "foundation",
              prompt: "Je, 'nyumba' ni kosa gani?",
              answer: mcq(
                [
                  "Kosa la herufi zinazokosekana",
                  "Kosa la herufi zinazoongezwa",
                  "Kosa la kuchanganya herufi",
                  "Kosa la mtindo mbaya",
                ],
                0,
              ),
              finalAnswer: "Kosa la herufi zinazokosekana",
              steps: [["nyumba", "Ime poteza herufi y", "B1"]],
            }),
            bq({
              key: "k9a-kuandika-27",
              difficulty: "standard",
              prompt:
                "Onyesha tofauti kati ya 'herufi zinazokosekana' na 'herufi zinazoongezwa'.",
              answer: text([
                "herufi zinazokosekana ni herufi zinazokosekana herufi zinazoongezwa ni herufi zinazoongezwa",
                "herufi zinazokosekana ni herufi zinazokosekana herufi zinazoongezwa ni herufi zinazoongezwa",
                "herufi zinazokosekana ni herufi zinazokosekana herufi zinazoongezwa ni herufi zinazoongezwa",
              ]),
              finalAnswer:
                "herufi zinazokosekana ni herufi zinazokosekana; herufi zinazoongezwa ni herufi zinazoongezwa",
              steps: [
                ["herufi zinazokosekana", "Herufi zinazokosekana", "B1"],
                ["herufi zinazoongezwa", "Herufi zinazoongezwa", "B1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-28",
              difficulty: "advanced",
              prompt:
                "Changanua kwa nini 'kutoa uangalifu' ni muhimu katika kuandika.",
              answer: text([
                "kwa sababu husaidia kuepuka makosa",
                "kwa sababu ni uangalifu",
                "kwa sababu ni uangalifu",
              ]),
              finalAnswer: "Kwa sababu uangalifu husaidia kuepuka makosa",
              steps: [
                ["Uangalifu", "Uangalifu ni muhimu", "B1"],
                ["Kuepuka makosa", "Kuepuka makosa", "A1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-29",
              difficulty: "standard",
              prompt: "Taja hatua tatu za kuepuka makosa ya kuandika.",
              answer: text([
                "andika polepole kagua jifunze",
                "andika polepole kagua jifunze",
              ]),
              finalAnswer: "andika polepole, kagua, jifunze",
              steps: [
                ["andika polepole", "Andika polepole", "B1"],
                ["kagua", "Kagua", "B1"],
                ["jifunze", "Jifunze", "B1"],
              ],
            }),
            bq({
              key: "k9a-kuandika-30",
              difficulty: "advanced",
              prompt: "Changanua mchango wa 'mazoezi' katika kuandika sahihi.",
              answer: text([
                "mazoezi hufanya kuandika kuwa sahihi",
                "mazoezi husaidia kuzoea kuandika",
                "mazoezi hufanya sauti kuwa za kawaida",
              ]),
              finalAnswer:
                "Mazoezi hufanya kuandika kuwa sahihi na husaidia kuzoea kuandika",
              steps: [
                ["Mazoezi", "Mazoezi ni muhimu", "B1"],
                ["Zoea kuandika", "Zoea kuandika", "A1"],
                ["Kuandika sahihi", "Kuandika sahihi", "B1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
