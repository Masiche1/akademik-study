import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Kiswahili, strand ya nyongeza: Insha. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const inshaTable = table(
  ["Aina ya insha", "Lengo", "Mfano"],
  [
    ["Insha ya hoja", "Kueleza jambo kwa kina", "Maelezo ya sherehe ya shule"],
    [
      "Insha ya simulizi",
      "Kuandika hadithi yenye mtiririko",
      "Hadithi ya msichana aliyefanikiwa",
    ],
    [
      "Insha ya hoja ya hoja",
      "Kutoa hoja na kuyathibitisha",
      "Hoja ya simu mahiri katika elimu",
    ],
    ["Barua rasmi", "Mawasiliano rasmi na mamlaka", "Barua ya maombi ya kazi"],
    [
      "Barua za kirafiki",
      "Mawasiliano ya kirafiki",
      "Barua ya kumwalika rafiki",
    ],
  ],
  "Aina za insha",
);

const inshaSteps = flow(
  "Hatua za kuandika insha",
  [
    ["Changanua mada", "Elewa vizuri mada unayopangiwa."],
    ["Panga mawazo", "Andika pointi kuu unazotaka kujadili."],
    ["Andika utangulizi", "Anza kwa utangulizi unaovutia."],
    ["Endelea kwa mwili", "Eleza hoja kwa mifano na ushahidi."],
    ["Hitimisha", "Toa hitimisho linalofupisha hoja zako."],
  ],
  { caption: "Mpangilio mzuri hufanya insha iwe na mtiririko." },
);

export const insha: StrandSeed = {
  slug: "insha",
  title: "Insha",
  subStrands: [
    {
      slug: "aina-na-miundo-ya-insha",
      title: "Aina na Miundo ya Insha",
      description:
        "Tambua aina na miundo tofauti ya insha na jinsi ya kuandika kila moja.",
      concepts: [
        makeConcept({
          slug: "aina-za-insha",
          title: "Aina za insha",
          summary:
            "Tambua aina za insha kama za hoja, simulizi, hoja za hoja na barua.",
          lesson: {
            objectives: [
              "Kutambua aina za insha",
              "Kueleza tofauti kati ya aina hizo",
              "Kuchagua aina sahihi kwa mada",
            ],
            explanation: [
              "Insha ni maandishi ya kuandika kwa lengo fulani. Kuna aina kadhaa za insha: za hoja (expository), simulizi (narrative), hoja za hoja (argumentative), na barua (rasmi na kirafiki).",
              "Insha ya hoja inalenga kueleza jambo kwa kina na uwazi. Inashughulikia mada kwa sehemu: utangulizi, mwili na hitimisho. Mfano: maelezo ya matukio ya shule.",
              "Insha ya simulizi inasimulia hadithi yenye wahusika, mandhari na matukio yanayofuatana. Inahitaji mtiririko wa matukio na maelezo ya hisia za wahusika.",
              "Insha ya hoja za hoja huweka hoja fulani na kuipa ushahidi. Huuliza swali na kujibu kwa hoja na mifano. Barua za rasmi zinatumika kwa mawasiliano na mamlaka, ilhali barua za kirafiki ni za kirafiki.",
            ],
            keyFacts: [
              { title: "Insha ya hoja", statement: "Inaeleza jambo kwa kina." },
              {
                title: "Insha ya simulizi",
                statement: "Inasimulia hadithi yenye wahusika na matukio.",
              },
              {
                title: "Insha ya hoja za hoja",
                statement: "Huweka hoja na kuipa ushahidi.",
              },
              {
                title: "Barua rasmi",
                statement: "Mawasiliano rasmi na mamlaka.",
              },
            ],
            workedExample: {
              problem:
                "Unapangiwa kuandika kuhusu 'Faida za mitandao ya kijamii'. Aina gani ya insha itafaa zaidi?",
              steps: [
                "Mada inauliza faida — inahitaji hoja na ushahidi.",
                "Insha ya hoja za hoja au ya hoja itafaa.",
              ],
              answer: "Insha ya hoja ya hoja (au ya hoja)",
            },
            commonMistakes: [
              "Kuchanganya insha ya simulizi na insha ya hoja",
              "Kusahau cheo cha insha (utangulizi, mwili, hitimisho)",
              "Kutoisoma tena kabla ya kuwasilisha",
            ],
            realLifeLink:
              "Mtihani wa KCSE hutoa swali la insha linalotahini uwezo wa kupanga na kueleza mawazo kwa uwazi.",
            diagrams: [inshaTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Insha",
              statement: "Maandishi yanayochapishwa kwa lengo mahususi.",
            },
            {
              kind: "property",
              title: "Muundo",
              statement: "Kila insha ina utangulizi, mwili na hitimisho.",
            },
            {
              kind: "property",
              title: "Aina",
              statement: "Hoja, simulizi, hoja za hoja, barua.",
            },
          ],
          questions: [
            vq({
              key: "ksw11-insha-1",
              difficulty: "foundation",
              prompt:
                "Changanua jedwali. Lipi linakamilisha seli iliyo na alama ya dwariki?",
              diagram: inshaTable,
              answer: mcq(
                [
                  "Inasimulia hadithi",
                  "Huweka hoja",
                  "Inaeleza jambo",
                  "Ni barua",
                ],
                1,
              ),
              finalAnswer: "Huweka hoja",
              steps: [
                s(
                  "Insha ya hoja za hoja huweka hoja",
                  "Kumbuka aina za insha.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ksw11-insha-2",
              difficulty: "foundation",
              prompt:
                "Tofauti gani kati ya insha ya simulizi na insha ya hoja?",
              answer: mcq(
                [
                  "Hakuna tofauti",
                  "Simulizi inasimulia hadithi; hoja inaeleza jambo",
                  "Hoja ni fupi kuliko simulizi",
                  "Simulizi ni ya ushairi kila wakati",
                ],
                1,
              ),
              finalAnswer: "Simulizi inasimulia hadithi; hoja inaeleza jambo",
              steps: [
                s(
                  "Simulizi = simulizi; hoja = maelezo",
                  "Tofautisha aina.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ksw11-insha-3",
              difficulty: "standard",
              prompt: "Taja sehemu tatu muhimu za kila insha.",
              answer: text(
                "utangulizi, mwili na hitimisho",
                "intro, mwili na hitimisho",
              ),
              finalAnswer: "Utan­gulizi, mwili na hitimisho",
              steps: [
                s("Utangulizi", "Utangulizi.", "B1"),
                s("Mwili na hitimisho", "Mwili na hitimisho.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-insha-4",
              difficulty: "standard",
              prompt: "Kwa nini insha ya hoja za hoja inahitaji ushahidi?",
              answer: text(
                "kwa sababu lengo ni kumshawishi msomaji; ushahidi huimarisha hoja",
                "kumshawishi msomaji kwa ushahidi",
              ),
              finalAnswer: "Kumshawishi msomaji kwa ushahidi",
              steps: [
                s("Lengo la hoja", "Kumshawishi.", "M1"),
                s("Jukumu la ushahidi", "Kuhimiza hoja.", "A1"),
              ],
            }),
            vq({
              key: "ksw11-insha-5",
              difficulty: "advanced",
              prompt:
                "Unaandika barua ya maombi ya kazi. Aina gani ya barua utatumia na kwa nini?",
              answer: text(
                "barua rasmi — kwa sababu mawasiliano na mwajiri yanahitaji toni rasmi na mpangilio",
                "barua rasmi kwa toni rasmi",
              ),
              finalAnswer:
                "Barua rasmi — toni rasmi inahitajika kwa mawasiliano rasmi",
              steps: [
                s("Tambua muktadha", "Mawasiliano na mwajiri.", "M1"),
                s("Chagua aina", "Barua rasmi.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "miundo-ya-insha",
          title: "Miundo ya Insha",
          summary: "Eleza miundo muhimu na jinsi ya kupanga insha vizuri.",
          lesson: {
            objectives: [
              "Eleza muundo wa insha",
              "Eleza jukumu la kila sehemu",
              "Tumia muundo kwenye insha",
            ],
            explanation: [
              "Kila insha nzuri hufuata muundo wazi: utangulizi, mwili na hitimisho. Utangulizi huwasilisha mada na hoja kuu; mwili huendeleza mawazo kwa mifano; hitimisho hufupisha na kufunga.",
              "Utangulizi lazima uvutie msomaji — swali, nukuu au ukweli wa kuvutia. Pia lazima uonyeshe mpango wa insha ili kumwongoza msomaji.",
              "Mwili una aya za kuendeleza. Kila aya inashughulikia wazo moja kuu na mifano na maelezo. Viongezi kati ya aya huhakikisha mtiririko.",
              "Hitimisho halipaswi kurudia utangulizi neno kwa neno. Inapaswa kufupisha pointi kuu na kuacha hisia imara — tafakari, pendekezo au kufungua.",
            ],
            keyFacts: [
              {
                title: "Utangulizi",
                statement: "Huanzisha mada na hoja; huvutia.",
              },
              {
                title: "Mwili",
                statement: "Huendeleza mawazo kwa mifano na maelezo.",
              },
              {
                title: "Hitimisho",
                statement: "Hufupisha na kufunga; halirudi utangulizi.",
              },
              {
                title: "Viongezi",
                statement:
                  "Maneno yanayounganisha aya (kwanza, kisha, hatimaye).",
              },
            ],
            workedExample: {
              problem: "Andika utangulizi wa insha kuhusu 'Umuhimu wa elimu'.",
              steps: [
                "Vutia: 'Elimu ni ufunguo wa maendeleo.'",
                "Weka hoja: 'Bila elimu, maendeleo hayawezekani.'",
              ],
              answer: "Utangulizi wenye kuvutia + hoja",
            },
            commonMistakes: [
              "Utangulizi mrefu — lazima uwe mfupi",
              "Mwili bila mifano — mawazo lazima yaelezwe",
              "Hitimisho linalorudia utangulizi — lazima lifupishe",
            ],
            realLifeLink:
              "Walimu husahihisha insha kwa kuangalia muundo — insha iliyoanda vizuri hupata alama bora kila wakati.",
            diagrams: [inshaSteps, inshaTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Muundo",
              statement: "Utangulizi, mwili na hitimisho ni lazima.",
            },
            {
              kind: "principle",
              title: "Ushirikiano",
              statement: "Aya lazima zifuate kimantiki kwa viongezi.",
            },
            {
              kind: "property",
              title: "Uwazi",
              statement: "Kila aya inashughulikia wazo moja kuu.",
            },
          ],
          questions: [
            vq({
              key: "ksw11-miundo-1",
              difficulty: "foundation",
              prompt: "Jukumu kuu la utangulizi katika insha ni:",
              answer: mcq(
                [
                  "Kufupisha yote",
                  "Kuwasilisha mada na hoja",
                  "Kutoa mifano",
                  "Kufunga maandishi",
                ],
                1,
              ),
              finalAnswer: "Kuwasilisha mada na hoja",
              steps: [
                s("Utangulizi huanzisha na kutangaza", "Kumbuka jukumu.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-miundo-2",
              difficulty: "foundation",
              prompt: "Hitimisho la insha linapaswa:",
              answer: mcq(
                [
                  "Kurudia utangulizi neno kwa neno",
                  "Kufupisha pointi kuu na kufunga",
                  "Kuongeza mawazo mapya",
                  "Kusahihisha makosa",
                ],
                1,
              ),
              finalAnswer: "Kufupisha pointi kuu na kufunga",
              steps: [
                s("Hitimisho hufupisha, halirudi", "Kumbuka jukumu.", "B1"),
              ],
            }),
            vq({
              key: "ksw11-miundo-3",
              difficulty: "standard",
              prompt:
                "Eleza kwa nini viongezi ni muhimu katika mwili wa insha.",
              answer: text(
                "huunganisha mawazo na kuhakikisha mtiririko; bila vyovyote maandishi yanaonekana kutenganishwa",
                "huunganisha mawazo na kuhakikisha mtiririko",
              ),
              finalAnswer:
                "Viongezi huunganisha mawazo na kuhakikisha mtiririko",
              steps: [
                s("Jukumu la viongezi", "Kuunganisha mawazo.", "M1"),
                s(
                  "Matokeo bila vyovyote",
                  "Maandishi yanayotenganishwa.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ksw11-miundo-4",
              difficulty: "standard",
              prompt: "Aya ya mwili wa insha inapaswa kushughulikia:",
              answer: mcq(
                [
                  "Mawazo mengi yasiyohusiana",
                  "Wazo moja kuu na mifano",
                  "Nukuu pekee",
                  "Hitimisho la maandishi",
                ],
                1,
              ),
              finalAnswer: "Wazo moja kuu na mifano",
              steps: [s("Aya moja = wazo moja", "Kumbuka kanuni.", "B1")],
            }),
            vq({
              key: "ksw11-miundo-5",
              difficulty: "advanced",
              prompt:
                "Linganisha insha ya hoja na insha ya simulizi kwa muundo.",
              answer: text(
                "hoja hufuata utangulizi-mwili-hitimisho na maelezo; simulizi hufuata mtiririko wa matukio na wahusika",
                "hoja: muundo wa mantiki; simulizi: mtiririko wa hadithi",
              ),
              finalAnswer:
                "Hoja: muundo wa mantiki; simulizi: mtiririko wa hadithi na wahusika",
              steps: [
                s("Muundo wa hoja", "Kueleza na mantiki.", "M1"),
                s("Muundo wa simulizi", "Simulizi na wahusika.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
